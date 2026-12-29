#!/usr/bin/env python3
"""Export the standalone development gallery and verify the resulting archive."""

import argparse
import hashlib
import json
from pathlib import Path
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile


def archive_gallery(root, output):
    gallery = root / 'docs/dev/art-review'
    catalogue = json.loads((gallery / 'catalogue.json').read_text(encoding='utf-8'))
    generated = [entry for entry in catalogue['entries'] if entry['status'] == 'generated']
    workshop_file = gallery / 'workshop-assets.json'
    workshop = json.loads(workshop_file.read_text(encoding='utf-8')) if workshop_file.is_file() else None
    bulk_file = gallery / 'bulk-production.json'
    bulk = json.loads(bulk_file.read_text(encoding='utf-8')) if bulk_file.is_file() else None
    continuous_file = gallery / 'continuous-production.json'
    continuous = json.loads(continuous_file.read_text()) if continuous_file.is_file() else None
    frozen_assets = set()
    groups = []
    for entry in catalogue['entries']:
        required = [entry.get('old'), entry.get('reference'),
                    *entry.get('historical', []), *entry.get('attempts', []),
                    *entry.get('canonicalReferences', [])]
        if entry['status'] == 'generated':
            required.append(entry.get('candidate'))
        groups.append((entry['id'], required))
    if workshop:
        for entry in workshop['entries']:
            required = [entry.get('source'), *(entry.get('generationBrief') or {}).get('inputReferences', [])]
            if entry['status'] == 'generated':
                required.append(entry)
            groups.append((entry['id'], required))
        provenance = json.loads((gallery / 'runtime/engine-provenance.json').read_text(encoding='utf-8'))
        groups.append(('contrats du moteur', [{'src': 'runtime/' + item['copy'], 'sha256': item['sha256']} for item in provenance['files']]))
    if bulk:
        for entry in bulk['entries']:
            required = [entry.get('old'), entry.get('candidate'), *entry.get('references', []), *entry.get('attempts', []),
                        *[asset for event in entry.get('generationEvents', []) for asset in [event.get('candidate'), *event.get('references', [])]],
                        *[item for item in entry.get('evidence', []) if isinstance(item, dict) and item.get('src')]]
            groups.append((entry['id'], required))
        groups.append(('registres des grands lots', [{'src': lane['registry'], 'sha256': lane['registrySha256']} for lane in bulk['lanes']]))
        groups.append(('audits globaux', bulk.get('globalAudits', [])))
        groups.append(('index des captures source', bulk.get('sourceCaptureIndexes', [])))
        groups.append(('registre de tous les acteurs', [bulk.get('actorBacklog')]))
        groups.append(('suivi des reprises', [bulk.get('retryAudit')]))
    if continuous:
        # Workers can keep writing. Export only assets named by immutable checkpoints.
        for snapshot in (gallery / 'continuous/checkpoints').glob('*/production.json'):
            frozen = json.loads(snapshot.read_text())
            groups.append((snapshot.parent.name, frozen['files']))
            frozen_assets.update(item['src'] for item in frozen['files'])
            groups.append(('registres figés', [{'src': lane['registry'], 'sha256': lane['registrySha256']} for lane in frozen['lanes']]))
            groups.append(('couverture figée', [frozen['coverage']]))
    for identity, required in groups:
        for asset in required:
            if not asset or not asset.get('src'):
                continue
            file = (gallery / asset['src']).resolve()
            if not file.is_relative_to(gallery.resolve()) or not file.is_file():
                raise ValueError(f"Asset absent ou chemin incorrect pour {identity}")
            if hashlib.sha256(file.read_bytes()).hexdigest() != asset['sha256']:
                raise ValueError(f"Empreinte différente pour {identity} et {asset['src']}")

    output = output.resolve()
    def included(file):
        relative = file.relative_to(gallery).as_posix()
        if not file.is_file() or file.resolve() == output:
            return False
        if any(part.endswith('.chunks') or part == '__pycache__' for part in file.relative_to(gallery).parts) or file.suffix in ('.lock', '.tmp'):
            return False
        if continuous and relative.startswith('assets/continuous/'):
            return relative in frozen_assets or file.name == '.gitattributes'
        if continuous and relative.startswith('continuous/'):
            return relative.startswith(('continuous/checkpoints/', 'continuous/source/'))
        return True
    files = sorted(file for file in gallery.rglob('*') if included(file))
    commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=root, text=True).strip()
    dirty = bool(subprocess.check_output(['git', 'status', '--porcelain'], cwd=root, text=True))
    manifest = {'repositoryHead': commit, 'workingTreeDirty': dirty,
                'generated': len(generated), 'entries': len(catalogue['entries']), 'files': []}
    if workshop:
        manifest['workshopAssets'] = {**workshop['totals'], 'sourceManifestSha256': hashlib.sha256(workshop_file.read_bytes()).hexdigest()}
    if bulk:
        manifest['bulkAssets'] = {**bulk['totals'], 'sourceManifestSha256': hashlib.sha256(bulk_file.read_bytes()).hexdigest()}
        manifest['bulkBatches'] = [{'id': batch['id'], 'sourceCommit': batch['sourceCommit'], 'totals': batch['totals']} for batch in bulk.get('batches', [])]
    if continuous:
        manifest['continuousAssets'] = {**continuous['totals'], 'checkpoint': continuous['checkpoint'], 'sourceManifestSha256': hashlib.sha256(continuous_file.read_bytes()).hexdigest()}
    readme = (
        'Atelier visuel de Multiverse Breach\n\n'
        f"Collection historique : {len(generated)} propositions générées pour {len(catalogue['entries'])} entrées.\n"
        'Les anciennes images, références et essais conservés sont inclus.\n'
        'Le catalogue conserve les poses fixes et les anciens atlas.\n'
        'La fidélité absolue 1:1 et une intégration dans le jeu restent à valider.\n\n'
        'Extraire le dossier atelier-visuel puis lancer un serveur HTTP dans ce dossier.\n'
        'Avec Python déjà installé, utiliser la commande suivante.\n'
        'python3 -m http.server 49665 --bind 127.0.0.1\n'
        'Ouvrir ensuite http://127.0.0.1:49665/\n\n'
        'README.md explique la galerie. Les bilans integration*.md et les rapports\n'
        'de revue précisent les résultats et leurs limites. Aucun CDN ni service\n'
        'distant ne sont nécessaires pour consulter les images de cette archive.\n'
    )
    if workshop:
        readme += (
            '\nLe laboratoire jouable se trouve à http://127.0.0.1:49665/workshop.html\n'
            f"{workshop['totals']['generated']} images produites pour {workshop['totals']['planned']} éléments de cet assemblage.\n"
            'Quatre parcours de développement, plans séparés et palettes locales.\n'
            'Les animations disponibles dépendent de leurs contrôles et de leur revue.\n'
            'Les parcours ne remplacent pas les niveaux du jeu ni leurs cartes canoniques.\n'
        )
    if bulk:
        readme += (
            '\nLes grands lots se consultent à http://127.0.0.1:49665/bulk-review.html\n'
            f"Cumul : {bulk['totals']['generated']} images produites pour {bulk['totals']['planned']} cibles.\n"
            'Le sélecteur conserve les compteurs et rapports de chaque vague séparément.\n'
            'L’audit global des fichiers se distingue de la revue visuelle des cibles sélectionnées.\n'
            'Sprites statiques et études de décors restent sans intégration automatique au jeu.\n'
        )
    if continuous:
        readme += ('\nProduction continue : http://127.0.0.1:49665/production.html\n'
                   f"Checkpoint {continuous['checkpoint']} : {continuous['totals']['currentCandidates']} propositions produites.\n"
                   'Journaux figés inclus ; fichiers de travail en mutation exclus.\n'
                   'Les séquences natives et surfaces mesurées restent des candidats de développement.\n')
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(output, 'w', ZIP_DEFLATED, compresslevel=6) as archive:
        archive.writestr('LIRE.txt', readme)
        for file in files:
            data = file.read_bytes()
            name = 'atelier-visuel/' + file.relative_to(gallery).as_posix()
            archive.writestr(name, data)
            manifest['files'].append({'path': name, 'bytes': len(data),
                                      'sha256': hashlib.sha256(data).hexdigest()})
        archive.writestr('fichiers-archive.json', json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    with ZipFile(output) as archive:
        if archive.testzip() is not None or len(archive.namelist()) != len(set(archive.namelist())):
            raise ValueError('Archive invalide ou chemins dupliqués')
        for record in manifest['files']:
            if hashlib.sha256(archive.read(record['path'])).hexdigest() != record['sha256']:
                raise ValueError(f"Contenu incorrect pour {record['path']}")
    return {'path': str(output), 'bytes': output.stat().st_size, 'files': len(files),
            'generated': len(generated), 'crc': 'ok', 'sha256': hashlib.sha256(output.read_bytes()).hexdigest()}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    print(json.dumps(archive_gallery(args.root.resolve(), args.output), ensure_ascii=False))
