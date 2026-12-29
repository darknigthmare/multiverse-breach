#!/usr/bin/env python3
"""Validate an immutable checkpoint while independent art workers keep running."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import time
from datetime import datetime
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
GALLERY = ROOT / 'docs/dev/art-review'
LANES = ('missing-actors', 'combat-families', 'stages', 'procedural-actors', 'oc-props')


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def encode(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode()


def atomic(path, raw):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as stream:
        stream.write(raw)
        temporary = stream.name
    os.replace(temporary, path)


def read_live(path):
    for _ in range(20):
        raw = path.read_bytes()
        try:
            return raw, json.loads(raw)
        except json.JSONDecodeError:
            time.sleep(.05)
    raise ValueError('Worker journal was not readable: ' + str(path))


def events(row):
    history = row.get('generationEvents') or row.get('attempts') or row['generation'].get('events') or []
    if history:
        receipts = list(history)
    # Stage journals retain prior native attempts separately from the current one.
    elif row.get('candidateHistory'):
        receipts = [*row['candidateHistory'], {'generation': row['generation'], 'candidate': row.get('candidate')}]
    else:
        receipts = [{'generation': row['generation'], 'candidate': row.get('candidate')}]
    # Input-read failures have their own stage history and produce no PNG.
    # Count them as finished calls even when an exact technical retry succeeds.
    def key(event):
        g = event.get('generation') or event
        return (g.get('status'), g.get('startedAtUtc') or g.get('startedAt'), g.get('completedAtUtc') or g.get('completedAt'))
    seen = {key(event) for event in receipts}
    for event in row.get('technicalAttemptHistory', []):
        if key(event) not in seen:
            receipts.append(event)
            seen.add(key(event))
    return receipts


def generation(event):
    return event.get('generation') or event

def assert_refusal_closures(rows):
    def timestamp(value):
        return datetime.fromisoformat(value.replace('Z','+00:00')).timestamp() if value else None
    closures={}
    for row in rows:
        for event in events(row):
            g=generation(event)
            if g.get('status')=='blocked' and row.get('actorKey'):
                ended=timestamp(g.get('completedAtUtc') or g.get('completedAt'))
                if ended is not None:closures[row['actorKey']]=min(closures.get(row['actorKey'],ended),ended)
    for row in rows:
        closed=closures.get(row.get('actorKey'))
        if closed is None:continue
        for event in events(row):
            g=generation(event);started=timestamp(g.get('startedAtUtc') or g.get('startedAt'))
            if started is not None and started>=closed:
                raise ValueError('A further subject call followed a provider refusal: '+row['id'])


def totals(rows):
    receipts = [event for row in rows for event in events(row)]
    outputs = {asset['sha256'] for event in receipts if (asset := event.get('candidate'))}
    calls = sum(row['generation'].get('attempts', 0) for row in rows)
    success = sum(generation(event).get('status') == 'generated' for event in receipts)
    # A refused body can close an uncalled prop. That closure is not another call.
    def attempted(row, event):
        return generation(event).get('attempts', row['generation'].get('attempts', 0)) > 0
    def refused(row, event):
        return generation(event).get('status') == 'blocked' and attempted(row, event)
    blocked = sum(refused(row, event) for row in rows for event in events(row))
    failed = sum(generation(event).get('status') == 'technical-failure' and attempted(row, event) for row in rows for event in events(row))
    refused_rows = [row for row in rows if any(refused(row, event) for event in events(row))]
    return {'plannedOutputs': len(rows), 'currentCandidates': sum(bool(row.get('candidate')) for row in rows),
            'callsStarted': calls, 'successfulCalls': success, 'distinctRawOutputs': len(outputs),
            'refusedCalls': blocked, 'technicalFailedCalls': failed, 'inFlightCalls': max(0, calls - success - blocked - failed),
            'refusedTargets': len(refused_rows),
            'refusedSubjects': len({row.get('actorKey') or row.get('id') or 'row:'+str(index) for index,row in enumerate(refused_rows)}),
            'closedTargetsWithoutCall': sum(row['generation'].get('attempts', 0) == 0 and row['generation']['status'] in ('blocked', 'deferred-subject-closure') for row in rows),
            'visualFailures': sum(str(row.get('review', {}).get('visualFit', '')).startswith('failed') or 'correction-required' in row.get('review', {}).get('status', '') for row in rows),
            'technicalFailures': sum(row.get('technical', {}).get('trueAlphaPassed') is False for row in rows),
            'sourceReviewedCandidates': sum(bool(row.get('candidate')) and row.get('review', {}).get('status') == 'reviewed-with-limits' for row in rows),
            'canonicalApproved': sum(row.get('canonicalFidelityApproved') is True for row in rows),
            'runtimeIntegrated': sum(row.get('runtimeIntegrated') is True for row in rows)}


def build(identity):
    if not re.fullmatch(r'checkpoint-\d{4}', identity):
        raise ValueError('Expected checkpoint-NNNN')
    destination = GALLERY / 'continuous/checkpoints' / identity
    if destination.exists():
        raise ValueError('A checkpoint is immutable; choose the next number.')
    journals = {lane: read_live(GALLERY / 'continuous' / (lane + '.json')) for lane in LANES
                if lane not in ('procedural-actors','oc-props') or (GALLERY / 'continuous' / (lane + '.json')).exists()}
    source_commits = {doc['sourceCommit'] for _, doc in journals.values()}
    if len(source_commits) != 1:
        raise ValueError('Worker source commits disagree.')
    cache, git_cache = {}, {}

    def inspect(asset):
        if not isinstance(asset, dict) or not asset.get('src') or not asset.get('sha256'):
            return
        relative = asset['src']
        path = (GALLERY / relative).resolve()
        if not path.is_relative_to(GALLERY.resolve()) or not path.is_file():
            raise ValueError('Missing or external asset: ' + relative)
        if relative not in cache:
            raw = path.read_bytes()
            actual = {'src': relative, 'sha256': sha(raw), 'bytes': len(raw)}
            try:
                with Image.open(path) as image:
                    image.load()
                    actual.update(width=image.width, height=image.height, format=image.format)
                    if image.mode in ('RGBA', 'LA') or 'transparency' in image.info:
                        alpha = image.convert('RGBA').getchannel('A')
                        actual['transparentPixels'] = alpha.histogram()[0]
                        core = alpha.point(lambda a: 255 if a >= 128 else 0).getbbox()
                        actual['coreBounds'] = list(core) if core else None
            except (OSError, ValueError):
                pass
            cache[relative] = actual
        actual = cache[relative]
        if actual['sha256'] != asset['sha256']:
            raise ValueError('Asset changed: ' + relative)
        for field in ('width', 'height'):
            if field in asset and asset[field] != actual.get(field):
                raise ValueError('Wrong dimensions: ' + relative)
        if asset.get('sourcePath') and asset.get('sourceCommit'):
            key = asset['sourceCommit'] + ':' + asset['sourcePath'].lstrip('/')
            if key not in git_cache:
                raw = subprocess.check_output(['git', 'show', key], cwd=ROOT)
                pointer = re.fullmatch(rb'version https://git-lfs.github.com/spec/v1\noid sha256:([a-f0-9]{64})\nsize (\d+)\n?', raw)
                git_cache[key] = {'sha256': pointer[1].decode(), 'size': int(pointer[2]), 'pointerSha256': sha(raw)} if pointer else {'sha256': sha(raw)}
            original = git_cache[key]
            if original['sha256'] != actual['sha256']:
                raise ValueError('Copy differs from pinned Git: ' + relative)
            if 'pointerSha256' in original:
                lfs = asset.get('gitLfs') or {}
                if (lfs.get('oid', '').removeprefix('sha256:') != original['sha256']
                        or lfs.get('size') != original['size'] or actual['bytes'] != original['size']
                        or lfs.get('pointerSha256') != original['pointerSha256']):
                    raise ValueError('Incomplete GitLFS provenance: ' + relative)

    def walk(value):
        if isinstance(value, dict):
            inspect(value)
            for child in value.values():
                walk(child)
        elif isinstance(value, list):
            for child in value:
                walk(child)

    rows, families, lane_info = [], [], []
    for lane, (raw, document) in journals.items():
        walk(document)
        lane_rows = document['entries']
        compiled_lane = []
        for original in lane_rows:
            row = {**original, 'lane': lane}
            if row.get('candidate'):
                image = cache[row['candidate']['src']]
                if image.get('format') != 'PNG':
                    raise ValueError('Candidate is not a native PNG: ' + row['id'])
                transparent_required = row['category'] in ('sprite', 'prop') or row['generation'].get('transparentBackgroundRequested') is True
                row['technical'] = {**image, 'trueAlphaPassed': bool(image.get('transparentPixels')) if transparent_required else None,
                                    'productionApproved': False}
                if row['category'] == 'sprite':
                    layout = row.get('layout') or row['candidate'].get('layout') or {'columns': 1, 'rows': 1}
                    columns, lines = layout.get('columns', 1), layout.get('rows', 1)
                    if not all(isinstance(value, int) and value > 0 for value in (columns, lines)):
                        raise ValueError('Invalid virtual atlas: ' + row['id'])
                    cw, ch = image['width'] / columns, image['height'] / lines
                    frames = []
                    declared = row.get('frameRegistration', [])
                    with Image.open(GALLERY / row['candidate']['src']) as png:
                        alpha = png.convert('RGBA').getchannel('A')
                        for index in range(layout.get('frames', columns * lines)):
                            measured = next((f for f in declared if f['index'] == index), {})
                            rect = measured.get('sourceRect') or {'x': index % columns * cw, 'y': index // columns * ch, 'width': cw, 'height': ch}
                            x, y, w, h = [rect[key] for key in ('x', 'y', 'width', 'height')]
                            if x < 0 or y < 0 or x + w > image['width'] + .01 or y + h > image['height'] + .01:
                                raise ValueError('Virtual frame leaves source PNG: ' + row['id'])
                            bounds = alpha.crop((round(x), round(y), round(x + w), round(y + h))).point(lambda a: 255 if a >= 128 else 0).getbbox()
                            pivot = measured.get('anchorPixels') or {'x': w * .5, 'y': h * .86}
                            frames.append({'index': index, 'sourceRect': rect, 'coreBounds': list(bounds) if bounds else None,
                                           'pivot': pivot, 'verifiedFootAnchor': False,
                                           'touchesCellEdge': bool(bounds and (bounds[0] == 0 or bounds[1] == 0 or bounds[2] >= round(w) or bounds[3] >= round(h)))})
                    row['renderContract'] = {'frames': frames, 'commonBodyHeight': max((f['coreBounds'][3] - f['coreBounds'][1] for f in frames if f['coreBounds']), default=ch),
                                             'normalization': 'Shared scale and one declared pivot; original pixels unchanged. Foot anatomy and motion require review.'}
            if row.get('canonicalFidelityApproved') is not False:
                raise ValueError('No automatic canonical approval in this production queue.')
            if row.get('runtimeIntegrated') is True:
                receipt=row.get('runtimeIntegration') or {}
                public=(ROOT/receipt.get('runtimeAssetPath','')).resolve()
                if (lane!='oc-props' or row['category']!='prop' or receipt.get('kind')!='field-item-sprite'
                    or receipt.get('itemId')!=row.get('itemId') or not row.get('candidate')
                    or not public.is_relative_to((ROOT/'public/sprites/original-items').resolve())
                    or not public.is_file() or sha(public.read_bytes())!=row['candidate']['sha256']
                    or row.get('technical',{}).get('trueAlphaPassed') is not True):
                    raise ValueError('Unverified runtime field-item integration: '+row['id'])
                for source_path,digest in receipt.get('codeSha256',{}).items():
                    path=(ROOT/source_path).resolve()
                    if not path.is_relative_to(ROOT.resolve()) or sha(path.read_bytes())!=digest:
                        raise ValueError('Runtime source changed after renderer verification: '+source_path)
                if not receipt.get('rendererVerification') or not receipt.get('codeSha256'):
                    raise ValueError('Runtime integration needs concrete renderer evidence')
            elif row.get('runtimeIntegrated') is not False:
                raise ValueError('Explicit runtime integration state required')
            rows.append(row)
            compiled_lane.append(row)
        families.extend(document.get('families', []))
        lane_info.append({'id': lane, 'registry': f'continuous/checkpoints/{identity}/{lane}.json',
                          'registrySha256': sha(raw), 'totals': totals(compiled_lane)})
    if len({row['id'] for row in rows}) != len(rows):
        raise ValueError('Duplicate production ID')
    assert_refusal_closures(rows)
    source_file = GALLERY / 'continuous/source/actors.json'
    actors = json.loads(source_file.read_text())
    by_actor = {}
    for row in rows:
        if row.get('category') == 'sprite' and row.get('rosterScope') != 'additional-procedural':
            by_actor.setdefault(row.get('actorKey'), []).append(row)
    historical = json.loads((GALLERY / 'bulk-production.json').read_text())
    blocked_keys = {row.get('actorKey') or row.get('actorId') for row in historical['entries']
                    if any(generation(event).get('status') == 'blocked' for event in events(row))}
    for row in rows:
        if row.get('actorKey') in blocked_keys and row['generation'].get('attempts', 0):
            raise ValueError('Closed provider refusal re-entered production: ' + row['id'])
        closed = False
        for event in events(row):
            status = generation(event).get('status')
            if closed and status in ('generated', 'blocked'):
                raise ValueError('A further call followed a provider refusal: ' + row['id'])
            closed = closed or status == 'blocked'
    # Current refusals close the same identity across subsequent checkpoints.
    current_blocked_keys = {row.get('actorKey') for row in rows
                            if any(generation(event).get('status') == 'blocked' for event in events(row))}
    missing_queue = {row['actorKey']: row for row in journals['missing-actors'][1].get('queueAudit', [])}
    coverage = []
    for actor in actors:
        proposals = by_actor.get(actor['actorKey'], [])
        current = [row for row in proposals if row.get('candidate')]
        coverage.append({'actorKey': actor['actorKey'], 'actorId': actor['actorId'], 'name': actor['actorName'],
                         'universe': actor['universe'], 'kind': actor['kind'], 'sourceScope': actor['sourceScope'],
                         'missingRaster': bool(actor['missingRasterPaths']), 'quarantined': bool(actor['quarantinedRasterPaths']),
                         'status': 'provider-refused' if actor['actorKey'] in blocked_keys | current_blocked_keys else 'combat-candidate' if current else missing_queue.get(actor['actorKey'], {}).get('status', 'source-review-pending'),
                         'candidateIds': [row['id'] for row in current],
                         'canonicalFidelityApproved': False, 'runtimeIntegrated': False})
    unknown = {key for key in by_actor if key not in {actor['actorKey'] for actor in actors}}
    if unknown:
        raise ValueError('Production actor not in pinned runtime roster: ' + str(unknown))
    stages = journals['stages'][1]
    procedural = [row for row in rows if row.get('rosterScope') == 'additional-procedural']
    coverage_doc = {'sourceCommit': next(iter(source_commits)), 'actors': coverage, 'districts': stages.get('queue', []),
                    'additionalProcedural': [{'designKey': key, 'formCandidateIds': [row['id'] for row in procedural if row['actorKey'] == key and row.get('candidate')],
                                               'canonicalFidelityApproved': False, 'runtimeIntegrated': False}
                                              for key in sorted({row['actorKey'] for row in procedural})],
                    'totals': {'actors': len(actors), 'missingRasterActors': sum(row['missingRaster'] for row in coverage),
                               'combatCandidateActors': sum(bool(row['candidateIds']) for row in coverage),
                               'missingActorsWithCandidate': sum(row['missingRaster'] and bool(row['candidateIds']) for row in coverage),
                               'universes': len({row['universe'] for row in coverage}), 'districts': len(stages.get('queue', []))},
                    'scope': 'Pinned runtime actors and declared districts. A candidate is not canonical approval, a completed moveset or main-game integration. Source-pending rows remain unfinished.'}
    coverage_raw = encode(coverage_doc)
    manifest = {'schemaVersion': 1, 'checkpoint': identity, 'sourceCommit': next(iter(source_commits)),
                'scope': 'Continuous production without fixed lot cap. Immutable source journals, original PNGs, bounded reviews and global coverage.',
                'lanes': lane_info, 'totals': totals(rows), 'entries': rows, 'families': families,
                'coverage': {'src': f'continuous/checkpoints/{identity}/coverage.json', 'sha256': sha(coverage_raw), 'totals': coverage_doc['totals']},
                'verification': {'filesVerified': len(cache), 'gitCopiesVerified': len(git_cache), 'lfsCopiesVerified': sum('pointerSha256' in item for item in git_cache.values())},
                'files': sorted(cache.values(), key=lambda item: item['src'])}
    # Journal snapshots and coverage are written first; the live index changes last.
    destination.mkdir(parents=True)
    for lane, (raw, _) in journals.items():
        atomic(destination / (lane + '.json'), raw)
    atomic(destination / 'coverage.json', coverage_raw)
    atomic(destination / 'production.json', encode(manifest))
    atomic(GALLERY / 'continuous-production.json', encode(manifest))
    paths = [str((GALLERY / item['src']).relative_to(ROOT)) for item in cache.values()]
    paths += [str(path.relative_to(ROOT)) for path in destination.iterdir()]
    paths += ['docs/dev/art-review/continuous-production.json']
    atomic(Path('/tmp/mb-continuous-paths.nul'), b''.join((':(literal)' + item).encode() + b'\0' for item in sorted(set(paths))))
    print(json.dumps({'checkpoint': identity, 'totals': manifest['totals'], 'coverage': coverage_doc['totals'], 'verification': manifest['verification'], 'stagingPaths': '/tmp/mb-continuous-paths.nul'}, ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--checkpoint', required=True)
    build(parser.parse_args().checkpoint)
