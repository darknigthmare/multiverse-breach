#!/usr/bin/env python3
"""Write a bounded production report after the real browser and file checks."""

import argparse
from decimal import Decimal, ROUND_HALF_UP
import hashlib
import json
from pathlib import Path
import shutil


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def fraction(value, total):
    percent = (Decimal(value) * 100 / Decimal(total) if total else Decimal(0)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)
    return f'{value}/{total} — {percent:.2f} %'.replace('.', ',')


def report(root, batch, baseline_file, browser_dir):
    gallery = root / 'docs/dev/art-review'
    manifest_path = gallery / 'bulk-production.json'
    data = json.loads(manifest_path.read_text())
    selected = next(wave for wave in data['batches'] if wave['id'] == batch)
    entries = [row for row in data['entries'] if row['batch'] == batch]
    if selected['totals']['notStarted']:
        raise ValueError('Le rapport final exige un statut de production pour chaque cible.')
    browser = json.loads((browser_dir / 'bulk-browser.json').read_text())
    if not browser['complete'] or not browser['sourceUnchanged'] or browser['manifestSha256'] != sha(manifest_path):
        raise ValueError('Le contrôle navigateur ne correspond pas au registre final.')
    baseline = json.loads(baseline_file.read_text())
    changes = [row['src'] for row in baseline if not (gallery / row['src']).is_file() or sha(gallery / row['src']) != row['sha256']]
    allowed = {'README.md', 'index.html', 'bulk-production.json', 'bulk-backlog.json', 'bulk-review.html', 'bulk-review.js', 'bulk-review.css'}
    if set(changes) - allowed:
        raise ValueError('Une ressource antérieure a été modifiée : ' + ', '.join(set(changes) - allowed))
    images = [row for row in baseline if Path(row['src']).suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp'}]
    actors = json.loads((gallery / 'bulk' / batch / 'missing-global-audit.json').read_text())
    stages = json.loads((gallery / 'bulk' / batch / 'stage-global-audit.json').read_text())
    aliases = json.loads((gallery / 'bulk' / batch / 'alias-triage.json').read_text())
    margin_summary = json.loads((gallery / 'bulk' / batch / 'missing-qa.json').read_text()).get('summary', {})
    margin_generated = margin_summary.get('generatedTargets', margin_summary.get('generated'))
    missing_count = next(lane['totals']['generated'] for lane in selected['lanes'] if lane['id'] == 'missing-characters')
    if margin_generated != missing_count:
        raise ValueError('Le dénominateur de la QA des sprites absents ne correspond pas au lot final.')
    verification = gallery / 'verification' / ('bulk-' + batch)
    verification.mkdir(parents=True, exist_ok=True)
    for path in browser_dir.iterdir():
        if path.is_file():
            shutil.copyfile(path, verification / path.name)
    shutil.copyfile(baseline_file, verification / ('baseline-before-' + batch + '.json'))
    shutil.copyfile(manifest_path, verification / 'bulk-production-tested.json')
    failures = [{'id': row['id'], 'visualFit': row['review']['visualFit']} for row in entries if str(row.get('review', {}).get('visualFit', '')).startswith('failed')]
    result = {'sourceCommit': selected['sourceCommit'], 'batch': batch, 'totals': selected['totals'],
              'cumulativeTotals': data['totals'], 'lanes': selected['lanes'], 'browser': browser,
              'verification': data['verification'], 'remainingVisualFailures': failures,
              'actorAudit': actors['audit']['summary'], 'stageInventoryCounts': stages['counts'], 'aliasTriage': aliases['counts'],
              'missingSpriteMarginMeasurements': margin_summary,
              'preservation': {'baselineFiles': len(baseline), 'baselineImagesUnchanged': len(images),
                               'changedCommonViewerFiles': changes, 'baselineSha256': baseline},
              'testedUiSources': {name: sha(gallery / name) for name in ['bulk-review.html', 'bulk-review.js', 'bulk-review.css']},
              'scope': 'Static candidate production and development review. No new gameplay, animation, canonical approval or runtime integration is inferred from file checks.'}
    corrections = [row for row in entries if row['generation'].get('attempts', 0) > 1]
    result['targetedCorrections'] = [{'id': row['id'], 'current': row.get('candidate'), 'previous': row.get('attempts', []), 'notes': row.get('review', {}).get('notes', [])} for row in corrections]
    retry = json.loads((gallery / data['retryAudit']['src']).read_text())
    if sha(gallery / data['retryAudit']['src']) != data['retryAudit']['sha256']:
        raise ValueError('Le suivi des reprises ne correspond pas au registre testé.')
    result['qualityRetries'] = {'audit': data['retryAudit'], 'entries': [row for row in entries if row.get('retryOf')]}
    correction_notes = []
    for row in corrections:
        events = row.get('generationEvents', [])
        rejected = any((event.get('generation') or event).get('status') == 'blocked' for event in events[1:])
        correction_notes.append(f"{row['title']} : correction refusée, essai actuel non retenu" if rejected else f"{row['title']} : nouvel essai produit, version initiale conservée et détails à relire")
    review_path = gallery / 'reviews' / ('bulk-' + batch + '.json')
    review_path.parent.mkdir(exist_ok=True)
    review_path.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    names = {'missing-characters': 'Sprites aux chemins absents', 'character-repairs': 'Reprises et variantes de personnages', 'stage-repairs': 'Études de lieux'}
    lines = [f'# Bilan des grands lots — vague {batch[5:]}', '',
             f'[Comparaisons](bulk-review.html?batch={batch}) · [Bible](bible-{batch}.md) · [Données de contrôle](reviews/bulk-{batch}.json)', '',
             f"Source du jeu examinée : `{selected['sourceCommit']}`. Trois agents ont traité **{selected['totals']['planned']} cibles** dans cette vague.", '',
             '| Chantier | Cibles avec PNG courant | Refus | Revues visuelles consignées | Fidélité approuvée | Intégrées au jeu |',
             '| --- | ---: | ---: | ---: | ---: | ---: |']
    for lane in selected['lanes']:
        value = lane['totals']
        lines.append(f"| {names[lane['id']]} | {fraction(value['generated'], value['planned'])} | {value['blocked']} | {value['visualReviewed']}/{value['generated']} produites | {value['canonicalApproved']}/{value['planned']} | {value['runtimeIntegrated']}/{value['planned']} |")
    value = selected['totals']
    lines += ['', f"**{fraction(value['generated'], value['planned'])} cibles avec PNG courant**, {value['blocked']} cibles refusées, {value['notStarted']} cible non exécutée.", '',
              f"**{value['toolCalls']} appels consignés**, **{value['rawOutputs']} PNG de génération conservés**, **{value['blockedEvents']} refus d’appel** avec les corrections. Une cible compte une fois dans la production.", '',
              f"Cumul des grands lots : **{fraction(data['totals']['generated'], data['totals']['planned'])} cibles avec PNG courant**, {data['totals']['rawOutputs']} PNG de génération conservés. Les compteurs de la page respectent la vague choisie, le cumul et les anciens liens.", '',
              'Ces pourcentages mesurent la production de propositions. Une image générée, un fichier contrôlé et une revue visuelle avec limites ne constituent pas une approbation 1:1.', '',
              '## Sources et décisions', '',
              '- Les versions et lieux suivent les vues réellement disponibles. Les choix de production pour une incarnation initialement non spécifiée restent distingués des continuités déclarées du jeu.',
              '- Une tenue d’une autre saison n’est pas déclarée globalement infidèle : les comparaisons de variantes sont bornées à leur version.',
              '- Les références de modèles complets, portraits partiels, vues de lieux et planches canoniques OC internes gardent leur portée propre.',
              '- Les cibles non qualifiées et leurs substitutions avant appel sont documentées dans les registres. Les acteurs remplacés dans le lot ne sont pas déclarés terminés.',
              '- Les demandes refusées ne sont pas relancées. Les prompts et hashes réellement exécutés restent inchangés après revue.',
              '- Les PNG natifs sont conservés sans nettoyage ni modification. Tout défaut de marge, alpha, proportions, costume ou lieu reste dans les observations.', '',
              f"Marge du corps opaque (alpha≥128) d’au moins8 % : **{margin_summary.get('eightPercentCoreMarginAt128', 0)}/{margin_generated}** sprites du lot des chemins absents. Certification sans halo : **{margin_summary.get('haloFreeCertified', 0)}** ; les faibles résidus alpha restent distincts de cette mesure du corps.", '',
              *([f"Bilan des corrections : {' ; '.join(correction_notes)}. Les anciennes sorties et leurs reçus restent conservés ; cela ne relance aucune demande refusée.", ''] if corrections else []),
              '## Audit technique du reliquat', '',
              f"- **{actors['audit']['summary']['actors']} acteurs actifs**, **{actors['audit']['resolvedRasterMissingActors']} acteurs avec chemin de raster absent** et **{actors['audit']['summary']['actorsWithQuarantinedRaster']} quarantaines**. L’absence d’un chemin ne prouve pas l’absence de toute image de l’identité.",
              f"- **{stages['counts']['declaredDecorFilesVerified']}/{stages['counts']['declaredDecorFiles']} fichiers de décor déclarés vérifiés**, {stages['counts']['sourceManifestsVerified']} manifestes et {stages['counts']['districtUniverses']} quartiers recensés.",
              f"- **{stages['counts']['districtsWithoutStageLoreProfile']} quartiers** sans lien à un profil de ce registre ; d’autres systèmes peuvent fournir leurs scènes.",
              f"- **{stages['counts']['plannedImagePathsUntracked']} chemins de génération non suivis** à rapprocher des fallbacks ; aucun crash n’est déduit automatiquement.",
              f"- **{aliases['counts']['reviewedAliasLeads']}/25 homonymes triés** : {aliases['counts']['excludedCrossFranchiseNameMatches']} rapprochements entre franchises écartés, {aliases['counts']['sameFranchiseLeads']} pistes de même franchise encore à vérifier pour identité, édition et grille. Aucune liaison runtime n’a été changée.", '',
              '## Vérifications réellement exécutées', '',
              f"- {data['verification']['uniqueReferencedFiles']} fichiers référencés mesurés et hachés ; {data['verification']['gitCopiesVerified']} copies vérifiées contre Git, dont {data['verification'].get('lfsCopiesVerified', 0)} contenus hydratés validés contre leur pointeur GitLFS.",
              '- Reconstruction reproductible des registres, audits et bible ; consignes exactes conservées en lignes JSON à concaténer.',
              '- Chromium : 1280×920, 390×844, 320×568 et 568×320 ; vagues, cumul, rechargement, anciens liens, filtres, pagination, registre des acteurs, atlas, aperçu 72 px, fonds et téléchargements.',
              '- Toutes les images concernées décodées ; aucune erreur JavaScript, HTTP ou requête externe dans la suite finale.',
              f'- **{len(images)} images antérieures inchangées**. Les données, rapports et assets propres à la vague05 restent conservés.',
              '- La révision testée du registre et les captures sont archivées. Les modes du jeu et sa construction complète ne sont pas revendiqués comme testés par cette suite de documentation.', '',
              '## Travail restant', '',
              'Les nouveaux sprites restent des poses statiques. Les images de lieux ne créent pas de carte jouable : plans séparés, sols, objets, accès, collisions et test par moteur restent nécessaires.', '']
    if failures:
        lines += ['Rejets visuels explicites de cette vague :', ''] + [f"- `{row['id']}` : `{row['visualFit']}`." for row in failures] + ['']
    retry_counts = retry['counts']
    lines += ['## Reprises des essais antérieurs', '',
              f"**{fraction(retry_counts['priorIssuesWithNewProposalThisBatch'], retry_counts['eligiblePriorQualityIssues'])} écarts antérieurs admissibles à l’ouverture de la vague ont une nouvelle proposition dans cette vague.** Ce taux mesure les reprises produites ; il ne signifie pas que les défauts sont résolus ni que les images sont approuvées1:1.", '',
              '| Ancien essai | Nouvelle proposition | Résultat consigné |', '| --- | --- | --- |']
    for row in entries:
        if row.get('retryOf'):
            link = row['retryOf']
            lines.append(f"| [{link['entryId']}](bulk-review.html?item={link['entryId']}) | [{row['title']}](bulk-review.html?item={row['id']}) | {row['generation']['status']} ; {row.get('review', {}).get('visualFit', 'revue limitée, sans approbation')} |")
    unresolved = [row for row in retry['entries'] if row['batch'] < batch and row['retryEligible'] and not any(item['batch'] == batch for item in row['retries'])]
    lines += ['', *[f"- {row['title']} : {row['reason']}. Pas de nouveau PNG revendiqué pour cet écart." for row in unresolved], '',
              f"[Causes, refus et liens exacts entre essais]({data['retryAudit']['src']}). Les refus restent clos ; les mesures d’alpha restent distinctes des erreurs d’identité, de costume, de lieu ou de pose.", '']
    lines += ['Suites prioritaires :', '',
              '1. Terminer les références et détails encore non qualifiés avant de retenir les modèles.',
              '2. Examiner les treize pistes d’assets existants avant toute réparation de liaison.',
              '3. Produire les poses et animations à partir des silhouettes retenues, avec ancrages mesurés.',
              '4. Décomposer les lieux retenus et tester leurs géométries dans les modes concernés.', '']
    (gallery / ('integration-' + batch + '.md')).write_text('\n'.join(lines))
    print(json.dumps({'batch': batch, 'totals': selected['totals'], 'cumulative': data['totals'],
                      'preservedImages': len(images), 'report': str(review_path)}, ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--batch', default='wave-06')
    parser.add_argument('--baseline', type=Path, required=True)
    parser.add_argument('--browser', type=Path, required=True)
    args = parser.parse_args()
    report(args.root.resolve(), args.batch, args.baseline.resolve(), args.browser.resolve())
