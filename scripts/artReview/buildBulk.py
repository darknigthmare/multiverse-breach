#!/usr/bin/env python3
"""Assemble the independent large-batch registries; measure, never approve art."""

import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile

from PIL import Image
from retryBulk import retry_audit


LANES = ('missing-characters', 'character-repairs', 'stage-repairs')


def sha(data):
    return hashlib.sha256(data).hexdigest()


def write_atomic(path, data):
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(dir=path.parent, prefix='.' + path.name + '.', suffix='.tmp', delete=False) as stream:
            temporary = Path(stream.name)
            stream.write(data)
        os.replace(temporary, path)
    finally:
        if temporary and temporary.exists():
            temporary.unlink()


def normalize_attempts(row):
    attempts = row.get('attempts', [])
    if not any(item.get('candidate') or item.get('generation') for item in attempts):
        return
    row['generationEvents'] = attempts
    previous = []
    current_sha = (row.get('candidate') or {}).get('sha256')
    for event in attempts:
        asset = event.get('candidate') or event
        if asset.get('src') and asset.get('sha256') != current_sha:
            previous.append({**asset, 'title': event.get('id', 'Essai précédent'),
                             'notes': event.get('review', {}).get('notes', event.get('notes', [])),
                             'generation': event.get('generation')})
    row['attempts'] = previous


def totals(entries):
    outputs = {asset['sha256'] for row in entries for asset in [row.get('candidate'), *row.get('attempts', [])]
               if asset and asset.get('src') and asset.get('sha256')}
    return {
        'planned': len(entries),
        'toolCalls': sum(int(row['generation'].get('attempts', 0)) for row in entries),
        'blockedEvents': sum(sum((event.get('generation') or event).get('status') == 'blocked' for event in row['generationEvents'])
                             if row.get('generationEvents') else row['generation']['status'] == 'blocked' for row in entries),
        'rawOutputs': len(outputs),
        'generated': sum(row['generation']['status'] == 'generated' for row in entries),
        'blocked': sum(row['generation']['status'] == 'blocked' for row in entries),
        'notStarted': sum(row['generation']['status'] == 'not-started' for row in entries),
        'technicalPassed': sum(row.get('technical', {}).get('passed') is True for row in entries),
        'visualFailures': sum(str(row.get('review', {}).get('visualFit', '')).startswith('failed') for row in entries),
        'visualReviewed': sum(row['generation']['status'] == 'generated' and row.get('review', {}).get('status') == 'reviewed-with-limits' for row in entries),
        'canonicalApproved': sum(row.get('canonicalFidelityApproved') is True for row in entries),
        'runtimeIntegrated': sum(row.get('runtimeIntegrated') is True for row in entries),
    }


def bible(manifest):
    lines = [f"# Bible de production — grands lots, vague {manifest['batch'][5:]}", '',
             f"Source du jeu examinée : `{manifest['sourceCommit']}`.", '',
             f"Les {len(manifest['entries'])} cibles sont réparties entre trois agents. Les compteurs de production",
             'ne mesurent ni la fidélité absolue du jeu ni une intégration dans ses modes.',
             'Chaque sprite produit ici est une pose statique. Chaque décor est une étude',
             'visuelle à découper, adapter et tester avant de devenir une carte jouable.', '',
             'Les images originales générées, les anciennes versions et les références sont',
             'conservées sans retouche. La portée de chaque référence est indiquée : une',
             'capture d’ambiance ou une image antérieure du projet ne prouve pas les détails',
             'du modèle canonique ni la topologie exacte d’un lieu.', '',
             'Les consignes exactes sont représentées en listes de lignes JSON à concaténer,',
             'afin de conserver aussi leurs espaces et retours à la ligne originaux.', '',
             '[Ouvrir les comparaisons](bulk-review.html) · [Registre complet](bulk-production.json)', '',
             '| Chantier | Cibles | Produites | Refus | Technique | Fidélité approuvée | Intégrées |',
             '| --- | ---: | ---: | ---: | ---: | ---: | ---: |']
    for lane in manifest['lanes']:
        value = lane['totals']
        lines.append(f"| {lane['id']} | {value['planned']} | {value['generated']} | {value['blocked']} | {value['technicalPassed']} | {value['canonicalApproved']} | {value['runtimeIntegrated']} |")
    lines += ['', '## Critères communs', '',
              '- Verrouiller le personnage, l’opus, l’époque et la tenue avant toute production.',
              '- Lire silhouette, proportions, visage, équipement et matériaux à la taille native puis à 72 px.',
              '- Vérifier alpha réel, cadrage et appui ; produire les animations et ancrages séparément.',
              '- Pour un stage, contrôler architecture, matériaux, sol lisible, itinéraires et zones de combat.',
              '- Mesurer la carte, ses collisions, ses accès et ses performances dans le mode concerné.',
              '- Garder les références partielles et les refus explicites ; aucun changement de fournisseur pour contourner un refus.',
              '- Toute approbation 1:1 et toute intégration nécessitent une revue supplémentaire documentée.', '']
    if manifest['batch'] != 'wave-05':
        lines += [f"Appels consignés : {manifest['totals']['toolCalls']}. PNG de génération conservés, essais compris : {manifest['totals']['rawOutputs']}.", '',
                  'Une cible dotée d’un PNG courant compte une fois dans la production, même si une correction a été nécessaire.', '']
    for audit in manifest.get('globalAudits', []):
        if audit['batch'] == manifest['batch'] and audit['src'].endswith('/reference-deferrals.json'):
            lines += ['## Références encore à qualifier', '',
                      f"[Recherches, sources inaccessibles et motifs de report]({audit['src']}). Une page de référence trouvée sans image exploitable ne produit aucun nouveau PNG et ne termine pas l’écart concerné.", '']
    for row in manifest['entries']:
        lines += [f"## {row['title']} — {row['universe']}", '',
                  f"Identité : `{row['id']}`. Continuité : {row['continuity']}.", '',
                  f"Classement : `{row['classification']}`. Génération : `{row['generation']['status']}`.", '',
                  f"[Comparaison](bulk-review.html?item={row['id']}). Fidélité canonique approuvée : non. Intégration : non.", '']
        if row.get('retryOf'):
            retry = row['retryOf']
            lines += [f"Reprise d’un écart de qualité : [{retry['entryId']}](bulk-review.html?item={retry['entryId']}) ({retry['batch']}).", '',
                      f"Motif : {retry.get('reason', 'Voir la revue antérieure documentée')}. L’ancien PNG reste conservé ; cette nouvelle proposition ne constitue pas une approbation automatique.", '']
        if row.get('old'):
            old = row['old']
            lines += [f"Ancien : [{old['src']}]({old['src']}) — {old.get('width')} × {old.get('height')} — SHA-256 `{old['sha256']}`.", '']
        else:
            lines += ['Aucun ancien raster attribué à cette entrée. Cela ne prouve pas l’absence de toute illustration de cette identité sous un autre nom.', '']
        if row.get('candidate'):
            asset = row['candidate']
            lines += [f"Proposition : [{asset['src']}]({asset['src']}) — {asset['width']} × {asset['height']} — SHA-256 `{asset['sha256']}`.", '']
        lines += ['### Références et limites', '']
        for reference in row.get('references', []):
            location = f"[{reference['src']}]({reference['src']})" if reference.get('src') else reference.get('url', '')
            lines.append(f"- {location} : {reference.get('scope', 'Portée à préciser')}. SHA-256 `{reference.get('sha256', 'aucun fichier local')}`.")
            if reference.get('url'):
                lines.append(f"  Source déclarée : {reference['url']}.")
        if not row.get('references'):
            lines.append('Aucune vue indépendante locale ; détails canoniques à documenter avant approbation.')
        lines += ['', '### Preuves et revue', '']
        for value in [*row.get('evidence', []), *row.get('review', {}).get('notes', []), *row['technical']['warnings']]:
            lines.append('- ' + (value if isinstance(value, str) else json.dumps(value, ensure_ascii=False)))
        if row['generation'].get('reason'):
            lines += ['', 'Motif enregistré :', '', '```text', row['generation']['reason'], '```']
        if manifest['batch'] != 'wave-05' and (row.get('attempts') or row.get('generationEvents')):
            lines += ['', '### Essais conservés', '']
            for attempt in row.get('attempts', []):
                lines += [f"- [{attempt['src']}]({attempt['src']}) — SHA-256 `{attempt['sha256']}`."]
            lines += ['', 'Historique de génération :', '', '```json', json.dumps(row.get('generationEvents', row['generation']), ensure_ascii=False, indent=2), '```']
        prompt_lines = row['generation'].get('prompt', '').splitlines(keepends=True)
        lines += ['', '### Consigne exacte — lignes JSON à concaténer', '', '```json',
                  json.dumps(prompt_lines, ensure_ascii=False, indent=2), '```', '']
    return ('\n'.join(lines).rstrip('\n') + '\n').encode()


def actor_backlog(gallery, entries, batch):
    source = gallery / 'bulk' / batch / 'missing-global-audit.json'
    raw = source.read_bytes()
    audit = json.loads(raw)
    selected = {}
    for row in entries:
        if row['category'] == 'sprite':
            for identity in (row.get('actorId'), row.get('actorKey')):
                if identity:
                    selected.setdefault((row['universe'], identity), []).append(row)
    rows = []
    for actor in audit['actors']:
        candidates = selected.get((actor['universe'], actor['actorKey'])) or selected.get((actor['universe'], actor['actorId'])) or []
        candidates = list({row['id']: row for row in candidates}.values())
        candidate = candidates[-1] if candidates else None
        rows.append({'actorKey': actor['actorKey'], 'actorId': actor['actorId'],
                     'name': actor['actorName'], 'universe': actor['universe'], 'kind': actor['kind'],
                     'continuity': actor.get('incarnation', ''),
                     'missingPaths': actor['missingRasterPaths'],
                     'quarantinedPaths': actor['quarantinedRasterPaths'],
                     'selectedCandidate': candidate['id'] if candidate else None,
                     'candidates': [{'id': row['id'], 'batch': row['batch'], 'status': row['generation']['status']} for row in candidates],
                     'generationStatus': candidate['generation']['status'] if candidate else None,
                     'canonicalReview': 'not-certified-by-this-audit'})
    summary = audit['audit']['summary']
    if len(rows) != summary['actors'] or len({row['actorKey'] for row in rows}) != len(rows):
        raise ValueError('Inventaire des acteurs incomplet ou identités dupliquées.')
    result = {'sourceCommit': summary['sourceBaseCommit'],
              'source': {'src': f'bulk/{batch}/missing-global-audit.json', 'sha256': sha(raw)},
              'scope': 'Tous les acteurs actifs du résolveur courant. Présence de fichier, quarantaine et sélection de ce lot ; aucune approbation visuelle globale.',
              'totals': {'actors': len(rows), 'missingResolvedRaster': sum(bool(row['missingPaths']) for row in rows),
                         'quarantinedRaster': sum(bool(row['quarantinedPaths']) for row in rows),
                         'selectedThisBatch': sum(any(candidate['batch'] == batch for candidate in row['candidates']) for row in rows),
                         'selectedAcrossBatches': sum(bool(row['candidates']) for row in rows),
                         'selectedByBatch': {identity: sum(any(candidate['batch'] == identity for candidate in row['candidates']) for row in rows) for identity in sorted({entry['batch'] for entry in entries})}}, 'entries': rows}
    if result['totals']['missingResolvedRaster'] != summary['actorsWithMissingRaster']:
        raise ValueError('Compteur des chemins absents incohérent.')
    return (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()


def build(root, check=False, batches=None):
    gallery = (root / 'docs/dev/art-review').resolve()
    cache, git_cache, failures = {}, {}, []
    capture_sources, capture_indexes = {}, []
    for path in sorted(gallery.glob('assets/bulk-wave-*/**/source-captures.json')):
        raw = path.read_bytes()
        for item in json.loads(raw)['entries']:
            if item['originalSrc'] in capture_sources:
                raise ValueError('Capture source dupliquée.')
            capture_sources[item['originalSrc']] = item
        capture_indexes.append({'src': path.relative_to(gallery).as_posix(), 'sha256': sha(raw)})
    if batches is None:
        batches = [path.name for path in sorted((gallery / 'bulk').glob('wave-*')) if all((path / (lane + '.json')).is_file() for lane in LANES)]
    if not batches or any(not identity.startswith('wave-') or not identity[5:].isdigit() for identity in batches):
        raise ValueError('Au moins une vague complète avec identité valide est nécessaire.')
    batches = sorted(set(batches))

    def captured_asset(asset):
        if not isinstance(asset, dict) or asset.get('src') not in capture_sources:
            return asset
        capture = capture_sources[asset['src']]
        if asset.get('sha256') != capture['sha256']:
            raise ValueError('La capture archivée diffère de la source déclarée.')
        return {**asset, 'src': capture['archivedSrc'], 'capturedOriginalSrc': asset['src'],
                'archivedContentType': 'text/plain'}

    def inspect(asset, entry_id):
        if not asset or not asset.get('src'):
            return None
        file = (gallery / asset['src']).resolve()
        if not file.is_relative_to(gallery) or not file.is_file():
            raise ValueError(f'{entry_id}: fichier absent ou chemin hors galerie: {asset["src"]}')
        if file not in cache:
            raw = file.read_bytes()
            actual = {'src': asset['src'], 'sha256': sha(raw), 'bytes': len(raw)}
            try:
                with Image.open(io.BytesIO(raw)) as image:
                    image.load()
                    alpha = image.convert('RGBA').getchannel('A')
                    extrema = alpha.getextrema()
                    histogram = alpha.histogram()
                    bounds = alpha.point(lambda value: 255 if value > 16 else 0).getbbox()
                    actual.update(width=image.width, height=image.height, format=image.format,
                                  alpha={'minimum': extrema[0], 'maximum': extrema[1],
                                         'transparentPixels': histogram[0],
                                         'translucentPixels': sum(histogram[1:255]),
                                         'bboxThreshold': 16, 'bbox': list(bounds) if bounds else None})
            except Exception as error:
                actual['nonRaster'] = str(error)
            cache[file] = actual
        actual = cache[file]
        if not asset.get('sha256') or actual['sha256'] != asset['sha256']:
            raise ValueError(f'{entry_id}: empreinte non conforme: {asset["src"]}')
        for field in ('width', 'height'):
            if field in asset and asset[field] != actual.get(field):
                raise ValueError(f'{entry_id}: {field} non conforme: {asset["src"]}')
        if asset.get('sourcePath') and asset.get('sourceCommit'):
            key = asset['sourceCommit'] + ':' + asset['sourcePath'].lstrip('/')
            if key not in git_cache:
                original = subprocess.check_output(['git', 'show', key], cwd=root)
                pointer = re.fullmatch(rb'version https://git-lfs.github.com/spec/v1\noid sha256:([a-f0-9]{64})\nsize ([0-9]+)\n?', original)
                git_cache[key] = ({'sha256': pointer[1].decode(), 'bytes': int(pointer[2]),
                                   'pointerSha256': sha(original),
                                   'gitBlob': subprocess.check_output(['git', 'rev-parse', key], cwd=root, text=True).strip()}
                                  if pointer else {'sha256': sha(original)})
            expected = git_cache[key]
            if expected['sha256'] != actual['sha256']:
                raise ValueError(f'{entry_id}: copie différente de Git {key}')
            if 'pointerSha256' in expected:
                declared = asset.get('gitLfs') or {}
                if (actual['bytes'] != expected['bytes'] or str(declared.get('oid', '')).removeprefix('sha256:') != expected['sha256']
                        or declared.get('size') != expected['bytes'] or declared.get('pointerSha256') != expected['pointerSha256']
                        or declared.get('gitBlob') != expected['gitBlob']):
                    raise ValueError(f'{entry_id}: contrat GitLFS incomplet ou non conforme: {asset["src"]}')
        return actual

    registries, entries, sources, waves = [], [], [], []
    identities, candidate_hashes = set(), {}
    for batch in batches:
        start = len(entries)
        lane_start = len(registries)
        source_start = len(sources)
        for lane in LANES:
            path = gallery / 'bulk' / batch / (lane + '.json')
            raw = path.read_bytes()
            registry = json.loads(raw)
            if registry['lane'] != lane or registry['batch'] != batch:
                raise ValueError(f'Identité du registre incorrecte: {path.name}')
            lane_entries = []
            for original in registry['entries']:
                row = {**original, 'lane': lane, 'batch': batch, 'sourceCommit': registry['sourceCommit']}
                normalize_attempts(row)
                row['references'] = [captured_asset(asset) for asset in row.get('references', [])]
                row['evidence'] = [captured_asset(asset) for asset in row.get('evidence', [])]
                if row['id'] in identities:
                    raise ValueError(f'Identité dupliquée: {row["id"]}')
                identities.add(row['id'])
                if row['generation']['status'] not in ('generated', 'blocked', 'not-started'):
                    raise ValueError(f'Statut inconnu: {row["id"]}')
                for asset in [row.get('old'), *row.get('references', []), *row.get('attempts', []),
                              *[asset for event in row.get('generationEvents', []) for asset in [event.get('candidate'), *event.get('references', [])]],
                              *[item for item in row.get('evidence', []) if isinstance(item, dict) and item.get('src')]]:
                    inspect(asset, row['id'])
                generated = row['generation']['status'] == 'generated'
                if generated != bool(row.get('candidate')):
                    raise ValueError(f'Statut et candidat incohérents: {row["id"]}')
                if row.get('canonicalFidelityApproved') is not False or row.get('runtimeIntegrated') is not False:
                    raise ValueError(f'Ce lot doit conserver sa revue/intégration en attente: {row["id"]}')
                old = row.get('old')
                if old and old.get('layout'):
                    layout = old['layout']
                    columns, rows = layout.get('columns', 1), layout.get('rows', 1)
                    frames = layout.get('frames', columns * rows)
                    if (not all(isinstance(value, int) and value > 0 for value in (columns, rows, frames))
                            or frames > columns * rows or old['width'] < columns or old['height'] < rows):
                        raise ValueError(f'Grille de comparaison invalide: {row["id"]}')
                candidate = inspect(row.get('candidate'), row['id'])
                checks, warnings = [], []
                if old and old.get('layout') and (old['width'] % columns or old['height'] % rows):
                    warnings.append('Ancien atlas à cellules fractionnaires : aperçu virtuel suivant le contrat déclaré, sans certification d’extraction ni d’animation.')
                if generated:
                    if candidate['sha256'] in candidate_hashes:
                        raise ValueError(f"PNG candidat dupliqué entre {row['id']} et {candidate_hashes[candidate['sha256']]}")
                    candidate_hashes[candidate['sha256']] = row['id']
                    checks = [
                        {'name': 'PNG original décodable', 'passed': candidate.get('format') == 'PNG'},
                        {'name': 'Dimensions positives', 'passed': candidate.get('width', 0) > 0 and candidate.get('height', 0) > 0},
                        {'name': 'Empreinte du PNG conforme au registre', 'passed': True},
                        {'name': 'Consigne exacte enregistrée', 'passed': bool(row['generation'].get('prompt'))},
                    ]
                    if row['category'] == 'sprite':
                        checks.append({'name': 'Fond réellement transparent', 'passed': candidate.get('alpha', {}).get('transparentPixels', 0) > 0})
                    if not row.get('references'):
                        warnings.append('Aucune référence image locale : identité visuelle à documenter.')
                    bounds = candidate.get('alpha', {}).get('bbox')
                    if bounds and row['category'] == 'sprite' and (bounds[0] == 0 or bounds[1] == 0 or bounds[2] == candidate['width'] or bounds[3] == candidate['height']):
                        warnings.append('Silhouette touchant un bord : cadrage à inspecter.')
                    if not all(item['passed'] for item in checks):
                        failures.append(row['id'])
                row['technical'] = {'passed': bool(checks) and all(item['passed'] for item in checks),
                                    'scope': 'Fichiers, transparence, provenance et dimensions. Aucun verdict de fidélité canonique ni validation de gameplay.',
                                    'checks': checks, 'warnings': warnings, 'candidate': candidate}
                if generated and row['category'] == 'sprite':
                    with Image.open(gallery / row['candidate']['src']) as image:
                        alpha = image.convert('RGBA').getchannel('A')
                        core = alpha.point(lambda value: 255 if value >= 128 else 0).getbbox()
                        nonzero = alpha.getbbox()
                        def margins(bounds):
                            return [bounds[0], bounds[1], image.width - bounds[2], image.height - bounds[3]] if bounds else None
                        core_margins, nonzero_margins = margins(core), margins(nonzero)
                        limits = [image.width * .08, image.height * .08] * 2
                        row['technical']['renderMeasurement'] = {
                            'scope': 'Read-only native measurements. Bottom-center is provisional; not a verified foot anchor, crop instruction, halo certification or runtime integration.',
                            'coreAlphaThreshold': 128, 'coreBounds': list(core) if core else None,
                            'allNonzeroBounds': list(nonzero) if nonzero else None,
                            'coreMargins': core_margins, 'allNonzeroMargins': nonzero_margins,
                            'coreMarginEightPercent': bool(core_margins and all(value >= limit for value, limit in zip(core_margins, limits))),
                            'allNonzeroMarginEightPercent': bool(nonzero_margins and all(value >= limit for value, limit in zip(nonzero_margins, limits))),
                            'provisionalBottomCenter': [(core[0] + core[2]) / 2, core[3]] if core else None,
                            'sourcePngModified': False, 'verifiedGroundAnchor': False}
                entries.append(row)
                lane_entries.append(row)
            registries.append({'id': lane, 'batch': batch, 'scope': registry.get('scope', ''),
                               'audit': registry.get('audit', {}), 'sourceCommit': registry['sourceCommit'],
                               'registry': f'bulk/{batch}/' + path.name, 'registrySha256': sha(raw),
                               'totals': totals(lane_entries)})
            sources.append(registry['sourceCommit'])
        if len(set(sources[source_start:])) != 1:
            raise ValueError('Les trois audits d’une vague doivent employer le même état source explicite.')
        waves.append({'id': batch, 'title': 'Vague ' + batch[5:], 'sourceCommit': sources[-1],
                      'totals': totals(entries[start:]), 'lanes': registries[lane_start:],
                      'bible': f'bible-{batch}.md', 'report': f'integration-{batch}.md'})
    global_audits = []
    for batch in batches:
        for name, title in [('missing-global-audit.json', 'l’audit technique des acteurs actifs'),
                            ('stage-global-audit.json', 'l’inventaire technique des décors'),
                            ('reference-deferrals.json', 'les références encore non qualifiées'),
                            ('alias-triage.json', 'le triage des fichiers homonymes')]:
            path = gallery / 'bulk' / batch / name
            if path.is_file():
                raw = path.read_bytes()
                document = json.loads(raw)
                if name == 'alias-triage.json' and document['sourceAuditSha256'] != sha((gallery / 'bulk' / batch / 'missing-global-audit.json').read_bytes()):
                    raise ValueError('Le triage des homonymes ne correspond plus à son audit source.')
                global_audits.append({'src': f'bulk/{batch}/' + name, 'sha256': sha(raw), 'title': title, 'batch': batch})
    latest = batches[-1]
    retry_document = retry_audit(gallery, entries, latest)
    retry_bytes = (json.dumps(retry_document, ensure_ascii=False, indent=2) + '\n').encode()
    retry_path = gallery / 'bulk' / latest / 'retry-audit.json'
    manifest = {'schemaVersion': 2, 'batch': 'series', 'defaultBatch': latest, 'batches': waves,
                'sourceCommit': waves[-1]['sourceCommit'],
                'scope': 'Propositions statiques suivies par vague de production. Les dénominateurs sont les cibles de l’atelier, pas le jeu entier.',
                'approvalRule': 'La réussite des contrôles de fichier ne valide jamais la fidélité 1:1, un moveset ou un niveau jouable.',
                'lanes': registries, 'globalAudits': global_audits, 'totals': totals(entries), 'entries': entries,
                'sourceCaptureIndexes': capture_indexes,
                'retryAudit': {'src': retry_path.relative_to(gallery).as_posix(), 'sha256': sha(retry_bytes),
                               'counts': retry_document['counts']},
                'verification': {'uniqueReferencedFiles': len(cache), 'gitCopiesVerified': len(git_cache),
                                 'lfsCopiesVerified': sum('pointerSha256' in value for value in git_cache.values()), 'technicalFailures': failures}}
    backlog_bytes = actor_backlog(gallery, entries, latest)
    backlog_output = gallery / 'bulk-backlog.json'
    manifest['actorBacklog'] = {'src': backlog_output.name, 'sha256': sha(backlog_bytes),
                              'totals': json.loads(backlog_bytes)['totals']}
    output = gallery / 'bulk-production.json'
    encoded = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode()
    bible_output = gallery / f'bible-{latest}.md'
    latest_wave = waves[-1]
    bible_bytes = bible({**manifest, 'batch': latest, 'sourceCommit': latest_wave['sourceCommit'],
                         'totals': latest_wave['totals'], 'lanes': latest_wave['lanes'],
                         'entries': [row for row in entries if row['batch'] == latest]})
    if check:
        if not output.is_file() or output.read_bytes() != encoded:
            raise ValueError('Le registre fusionné n’est pas à jour ; lancer buildBulk.py.')
        if not bible_output.is_file() or bible_output.read_bytes() != bible_bytes:
            raise ValueError('La bible de production n’est pas à jour.')
        if not backlog_output.is_file() or backlog_output.read_bytes() != backlog_bytes:
            raise ValueError('Le registre des acteurs n’est pas à jour.')
        if not retry_path.is_file() or retry_path.read_bytes() != retry_bytes:
            raise ValueError('Le suivi des reprises n’est pas à jour.')
    else:
        write_atomic(retry_path, retry_bytes)
        write_atomic(bible_output, bible_bytes)
        write_atomic(backlog_output, backlog_bytes)
        write_atomic(output, encoded)
    print(json.dumps({'totals': manifest['totals'], 'verification': manifest['verification'],
                      'manifestSha256': sha(encoded), 'mode': 'check' if check else 'build'}, ensure_ascii=False))
    if failures:
        raise ValueError('Contrôles techniques échoués : ' + ', '.join(failures))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--batches', nargs='+', help='Vagues complètes à assembler ; toutes par défaut.')
    args = parser.parse_args()
    build(args.root.resolve(), args.check, args.batches)
