#!/usr/bin/env python3
"""Re-export active actor paths from the pinned Git tree, without visual approvals."""

import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile


def build(root, complete_source, commit, batch, check=False):
    if len(commit) != 40 or any(char not in '0123456789abcdef' for char in commit):
        raise ValueError('Une révision Git complète est nécessaire.')
    if not batch.startswith('wave-') or not batch[5:].isdigit():
        raise ValueError('Identité de vague incorrecte.')
    changed = subprocess.check_output(['git', 'diff', '--name-only', commit, '--', 'src/game', 'DLC/*/data', 'scripts/exportActorFidelityBacklog.mjs', 'scripts/exportAssetTree.mjs'], cwd=root)
    if changed:
        raise ValueError('Le code de l’export ne correspond pas à la révision déclarée.')
    with tempfile.TemporaryDirectory(prefix='mb-actor-audit-') as directory:
        subprocess.run(['node', 'scripts/exportActorFidelityBacklog.mjs', directory, commit], cwd=root, check=True, capture_output=True)
        exported = json.loads((Path(directory) / 'actors.json').read_text())
        summary = json.loads((Path(directory) / 'summary.json').read_text())
    paths = subprocess.check_output(['git', 'ls-tree', '-r', '--name-only', '-z', commit], cwd=root).decode().split('\0')
    by_name = {}
    for path in paths:
        if path.lower().endswith('.png'):
            by_name.setdefault(Path(path).name, []).append(path)
    missing = [row for row in exported if row['missingRasterPaths']]
    matches = []
    for row in missing:
        alternatives = sorted({path for request in row['missingRasterPaths'] for path in by_name.get(Path(request).name, [])})
        if alternatives:
            matches.append({'actorKey': row['actorKey'], 'paths': row['missingRasterPaths'], 'alternatives': alternatives})
    source_path = 'public/sprites/generated/sprite-availability.json'
    raw_availability = (complete_source / source_path).read_bytes()
    pinned_availability = subprocess.check_output(['git', 'show', commit + ':' + source_path], cwd=root)
    if raw_availability != pinned_availability:
        raise ValueError('Le manifeste de disponibilité ne correspond pas à la révision déclarée.')
    old = json.loads((root / 'docs/dev/art-review/bulk/wave-05/missing-global-audit.json').read_text())
    availability = {**old['audit']['availabilityManifest'], 'sha256': hashlib.sha256(raw_availability).hexdigest()}
    metadata = {
        'method': 'Trusted current exportActorFidelityBacklog.mjs against the complete pinned Git tree, including projected DLC paths. Exact-basename triage is only an alternative-storage lead, not identity or binding approval.',
        'sourceCommit': commit, 'summary': summary, 'availabilityManifest': availability,
        'resolvedRasterMissingActors': len(missing),
        'heroesWithMissingRaster': sum(row['kind'] == 'hero' for row in missing),
        'missingByKind': {kind: sum(row['kind'] == kind for row in missing) for kind in ['enemy', 'boss', 'worldBoss']},
        'sameBasenameElsewhere': len(matches), 'withoutExactBasenameElsewhere': len(missing) - len(matches),
        'verifiedAbsentCharacterIdentities': None,
        'absenceLimit': 'These are absent resolved raster paths, not proof that no image of an identity exists under another name or as an illustration. No runtime failure or canonical fidelity is inferred.',
        'selectedScope': 'New candidate production is recorded separately in this wave’s three registries. No live resolver or animation is modified by this export.',
    }
    fields = ['actorKey', 'actorId', 'actorName', 'universe', 'kind', 'incarnation', 'incarnationEvidence', 'declaredReference', 'visualAnchor', 'rasterPaths', 'missingRasterPaths', 'quarantinedRasterPaths', 'rasterProbes']
    report = {'audit': metadata, 'actors': [{key: row.get(key) for key in fields} for row in exported],
              'aliasTriage': {'missingResolvedCount': len(missing), 'exactBasenameElsewhereCount': len(matches),
                              'noExactBasenameCount': len(missing) - len(matches), 'matched': matches}}
    encoded = (json.dumps(report, ensure_ascii=False, indent=2) + '\n').encode()
    output = root / 'docs/dev/art-review/bulk' / batch / 'missing-global-audit.json'
    if check:
        if output.read_bytes() != encoded:
            raise ValueError('L’audit des acteurs n’est pas à jour.')
    else:
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_bytes(encoded)
    print(json.dumps({'actors': len(exported), 'missingResolvedRaster': len(missing), 'aliasLeads': len(matches),
                      'sourceCommit': commit, 'sha256': hashlib.sha256(encoded).hexdigest(), 'mode': 'check' if check else 'build'}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--source-files', type=Path, required=True)
    parser.add_argument('--commit', required=True)
    parser.add_argument('--batch', default='wave-06')
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    build(args.root.resolve(), args.source_files.resolve(), args.commit, args.batch, args.check)
