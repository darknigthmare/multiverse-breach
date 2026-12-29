#!/usr/bin/env python3
"""Assemble the independent large-batch registries; measure, never approve art."""

import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess

from PIL import Image


LANES = ('missing-characters', 'character-repairs', 'stage-repairs')


def sha(data):
    return hashlib.sha256(data).hexdigest()


def totals(entries):
    return {
        'planned': len(entries),
        'generated': sum(row['generation']['status'] == 'generated' for row in entries),
        'blocked': sum(row['generation']['status'] == 'blocked' for row in entries),
        'notStarted': sum(row['generation']['status'] == 'not-started' for row in entries),
        'technicalPassed': sum(row.get('technical', {}).get('passed') is True for row in entries),
        'visualFailures': sum(str(row.get('review', {}).get('visualFit', '')).startswith('failed') for row in entries),
        'canonicalApproved': sum(row.get('canonicalFidelityApproved') is True for row in entries),
        'runtimeIntegrated': sum(row.get('runtimeIntegrated') is True for row in entries),
    }


def bible(manifest):
    lines = ['# Bible de production — grands lots, vague 05', '',
             f"Source du jeu examinée : `{manifest['sourceCommit']}`.", '',
             'Les 64 cibles sont réparties entre trois agents. Les compteurs de production',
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
    for row in manifest['entries']:
        lines += [f"## {row['title']} — {row['universe']}", '',
                  f"Identité : `{row['id']}`. Continuité : {row['continuity']}.", '',
                  f"Classement : `{row['classification']}`. Génération : `{row['generation']['status']}`.", '',
                  f"[Comparaison](bulk-review.html?item={row['id']}). Fidélité canonique approuvée : non. Intégration : non.", '']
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
        prompt_lines = row['generation'].get('prompt', '').splitlines(keepends=True)
        lines += ['', '### Consigne exacte — lignes JSON à concaténer', '', '```json',
                  json.dumps(prompt_lines, ensure_ascii=False, indent=2), '```', '']
    return ('\n'.join(lines).rstrip('\n') + '\n').encode()


def actor_backlog(gallery, entries):
    source = gallery / 'bulk/wave-05/missing-global-audit.json'
    raw = source.read_bytes()
    audit = json.loads(raw)
    selected = {}
    for row in entries:
        if row['category'] == 'sprite':
            for identity in (row.get('actorId'), row.get('actorKey')):
                if identity:
                    selected[(row['universe'], identity)] = row
    rows = []
    for actor in audit['actors']:
        candidate = selected.get((actor['universe'], actor['actorKey'])) or selected.get((actor['universe'], actor['actorId']))
        rows.append({'actorKey': actor['actorKey'], 'actorId': actor['actorId'],
                     'name': actor['actorName'], 'universe': actor['universe'], 'kind': actor['kind'],
                     'continuity': actor.get('incarnation', ''),
                     'missingPaths': actor['missingRasterPaths'],
                     'quarantinedPaths': actor['quarantinedRasterPaths'],
                     'selectedCandidate': candidate['id'] if candidate else None,
                     'generationStatus': candidate['generation']['status'] if candidate else None,
                     'canonicalReview': 'not-certified-by-this-audit'})
    summary = audit['audit']['summary']
    if len(rows) != summary['actors'] or len({row['actorKey'] for row in rows}) != len(rows):
        raise ValueError('Inventaire des acteurs incomplet ou identités dupliquées.')
    result = {'sourceCommit': summary['sourceBaseCommit'],
              'source': {'src': 'bulk/wave-05/missing-global-audit.json', 'sha256': sha(raw)},
              'scope': 'Tous les acteurs actifs du résolveur courant. Présence de fichier, quarantaine et sélection de ce lot ; aucune approbation visuelle globale.',
              'totals': {'actors': len(rows), 'missingResolvedRaster': sum(bool(row['missingPaths']) for row in rows),
                         'quarantinedRaster': sum(bool(row['quarantinedPaths']) for row in rows),
                         'selectedThisBatch': sum(bool(row['selectedCandidate']) for row in rows)}, 'entries': rows}
    if result['totals']['missingResolvedRaster'] != summary['actorsWithMissingRaster']:
        raise ValueError('Compteur des chemins absents incohérent.')
    return (json.dumps(result, ensure_ascii=False, indent=2) + '\n').encode()


def build(root, check=False):
    gallery = (root / 'docs/dev/art-review').resolve()
    cache, git_cache, failures = {}, {}, []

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
                git_cache[key] = sha(subprocess.check_output(['git', 'show', key], cwd=root))
            if git_cache[key] != actual['sha256']:
                raise ValueError(f'{entry_id}: copie différente de Git {key}')
        return actual

    registries, entries, sources = [], [], []
    identities, candidate_hashes = set(), {}
    for lane in LANES:
        path = gallery / 'bulk/wave-05' / (lane + '.json')
        raw = path.read_bytes()
        registry = json.loads(raw)
        if registry['lane'] != lane or registry['batch'] != 'wave-05':
            raise ValueError(f'Identité du registre incorrecte: {path.name}')
        lane_entries = []
        for original in registry['entries']:
            row = {**original, 'lane': lane, 'sourceCommit': registry['sourceCommit']}
            if row['id'] in identities:
                raise ValueError(f'Identité dupliquée: {row["id"]}')
            identities.add(row['id'])
            if row['generation']['status'] not in ('generated', 'blocked', 'not-started'):
                raise ValueError(f'Statut inconnu: {row["id"]}')
            for asset in [row.get('old'), *row.get('references', []), *row.get('attempts', []),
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
                        or frames > columns * rows or old['width'] % columns or old['height'] % rows):
                    raise ValueError(f'Grille de comparaison invalide: {row["id"]}')
            candidate = inspect(row.get('candidate'), row['id'])
            checks, warnings = [], []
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
            entries.append(row)
            lane_entries.append(row)
        registries.append({'id': lane, 'scope': registry.get('scope', ''),
                           'audit': registry.get('audit', {}), 'sourceCommit': registry['sourceCommit'],
                           'registry': 'bulk/wave-05/' + path.name, 'registrySha256': sha(raw),
                           'totals': totals(lane_entries)})
        sources.append(registry['sourceCommit'])
    if len(set(sources)) != 1:
        raise ValueError('Les trois audits doivent employer le même état source explicite.')
    global_audits = []
    for name, title in [('missing-global-audit.json', 'l’audit technique des acteurs actifs'),
                        ('stage-global-audit.json', 'l’inventaire technique des décors')]:
        path = gallery / 'bulk/wave-05' / name
        if path.is_file():
            raw = path.read_bytes()
            json.loads(raw)
            global_audits.append({'src': 'bulk/wave-05/' + name, 'sha256': sha(raw), 'title': title})
    manifest = {'schemaVersion': 1, 'batch': 'wave-05', 'sourceCommit': sources[0],
                'scope': 'Production de propositions statiques, répartie entre trois agents. Les dénominateurs sont les cibles de ce lot, pas le jeu entier.',
                'approvalRule': 'La réussite des contrôles de fichier ne valide jamais la fidélité 1:1, un moveset ou un niveau jouable.',
                'lanes': registries, 'globalAudits': global_audits, 'totals': totals(entries), 'entries': entries,
                'verification': {'uniqueReferencedFiles': len(cache), 'gitCopiesVerified': len(git_cache), 'technicalFailures': failures}}
    backlog_bytes = actor_backlog(gallery, entries)
    backlog_output = gallery / 'bulk-backlog.json'
    manifest['actorBacklog'] = {'src': backlog_output.name, 'sha256': sha(backlog_bytes),
                              'totals': json.loads(backlog_bytes)['totals']}
    output = gallery / 'bulk-production.json'
    encoded = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode()
    bible_output = gallery / 'bible-wave-05.md'
    bible_bytes = bible(manifest)
    if check:
        if not output.is_file() or output.read_bytes() != encoded:
            raise ValueError('Le registre fusionné n’est pas à jour ; lancer buildBulk.py.')
        if not bible_output.is_file() or bible_output.read_bytes() != bible_bytes:
            raise ValueError('La bible de production n’est pas à jour.')
        if not backlog_output.is_file() or backlog_output.read_bytes() != backlog_bytes:
            raise ValueError('Le registre des acteurs n’est pas à jour.')
    else:
        output.write_bytes(encoded)
        bible_output.write_bytes(bible_bytes)
        backlog_output.write_bytes(backlog_bytes)
    print(json.dumps({'totals': manifest['totals'], 'verification': manifest['verification'],
                      'manifestSha256': sha(encoded), 'mode': 'check' if check else 'build'}, ensure_ascii=False))
    if failures:
        raise ValueError('Contrôles techniques échoués : ' + ', '.join(failures))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    build(args.root.resolve(), args.check)
