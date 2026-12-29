#!/usr/bin/env python3
"""Write bounded progress from an immutable production checkpoint."""
import argparse, json
from pathlib import Path
from urllib.parse import quote
GALLERY=Path(__file__).resolve().parents[2]/'docs/dev/art-review'
def rate(done,total): return f'{done}/{total} — {100*done/total:.2f} %' if total else 'Sans objet'
def cell(s): return str(s).replace('|','/').replace('\n',' ')
def run(identity):
    folder=GALLERY/'continuous/checkpoints'/identity
    data=json.loads((folder/'production.json').read_text())
    rows=data['entries']; available=[r for r in rows if r.get('candidate')]
    missing=[r for r in available if r.get('classification')=='verified-missing-resolved-raster-combat-stance']
    original=[r for r in available if r.get('classification')=='existing-raster-combat-pose-study']
    sequences=[r for r in available if r['lane']=='combat-families' and r['category']=='sprite']
    props=[r for r in available if r['lane']=='combat-families' and r['category']=='prop']
    stage=[r for r in available if r['lane']=='stages']
    floors=[r for r in stage if r.get('candidateGeometry',{}).get('supportPolygon')]
    technical=[r for r in available if r.get('technical',{}).get('trueAlphaPassed') is False]
    stats=[('Registre des acteurs runtime',4937,4937),('Registre des quartiers',525,525),('Gardes candidates pour les rasters absents',len(missing),1469),('Menaces originales avec nouvelle garde',len(original),180),('Héros originaux avec séquence primaire candidate',len(sequences),60),('Équipements séparés produits',len(props),sum(r['lane']=='combat-families' and r['category']=='prop' for r in rows)),('Couches candidates des familles en file',len(stage),sum(r['lane']=='stages' for r in rows)),('Quartiers avec fidélité entière approuvée',0,525)]
    text=[f'# Production continue — {identity}','',f'Source du jeu : `{data["sourceCommit"]}`. Les copies de ce checkpoint restent figées pendant que les journaux de travail avancent.','','[Banc de revue](../../../production.html) · [Manifest complet](production.json) · [Couverture globale](coverage.json)','','| Périmètre précis | Avancement |','| --- | --- |']
    text += [f'| {name} | {rate(done,total)} |' for name,done,total in stats]
    write_details(text,data,available,floors,technical)
    report=folder/'progress.md'
    if report.exists(): raise ValueError('Report already exists; preserve the immutable checkpoint.')
    report.write_text('\n'.join(text)+'\n');print(report)

def write_details(text,data,available,floors,technical):
    totals=data['totals']
    text += ['',f'{totals["distinctRawOutputs"]} PNG bruts issus de {totals["successfulCalls"]} appels réussis ; {totals["currentCandidates"]} propositions courantes, {totals["refusedCalls"]} refus, {totals["inFlightCalls"]} appels encore en cours lors de la copie. Les corrections restent liées à leur cible. Un équipement séparé ne devient pas un personnage supplémentaire.','',f'{len(technical)} images courantes échouent au contrôle de présence d’alpha zéro. {len(floors)} sols ont un polygone mesuré sur leur PNG actuel ; ce contrôle porte sur l’appui du prototype, sans métriques, géométrie invisible ni validation de carte complète.','','Les 525 noyaux Canvas présents dans le code ne constituent pas 525 quartiers approuvés en fidélité 1:1. L’ancien indicateur des quartiers conçus manuellement ne change pas de définition. Une séquence de quatre poses ne constitue pas un moveset entier.','','Les 2 719 rencontres procédurales additionnelles sont regroupées en 19 archétypes partagés. Les six scènes source et leurs compagnons non combattants sont recensés séparément ; aucune arme ou fonction de combat n’est inventée pour les y faire entrer.','','## Familles de décors et consignes de génération','','| Lieu / continuité | Plans produits | Sol candidat mesuré | Consigne exacte et sources |','| --- | --- | --- | --- |']
    for family in data['families']:
        children=[r for r in data['entries'] if r.get('familyId')==family['id']]
        produced=sum(bool(r.get('candidate')) for r in children)
        measured=any(r.get('candidateGeometry',{}).get('supportPolygon') for r in children)
        text.append(f'| {cell(family.get("title",family["id"]))} / {cell(family.get("continuity",""))} | {produced}/{len(children)} | {"Oui, surface visible seulement" if measured else "À mesurer"} | [Registre figé](stages.json) : `{family["id"]}` |')
    text += ['','## Images produites et défauts ouverts','','| Cible | Fichier natif | Contrat et historique |','| --- | --- | --- |']
    for row in available:
        asset=row['candidate']
        issue='Alpha zéro absent ; défaut technique ouvert. ' if row in technical else ''
        issue+=' '.join(row.get('review',{}).get('observedDefects',[]))
        text.append(f'| {cell(row.get("title",row["id"]))} | [PNG](../../../{quote(asset["src"],safe="/")}) | {cell(issue or "Revue détaillée et approbation 1:1 encore nécessaires.")} [Journal]({row["lane"]}.json) : `{row["id"]}` |')
    text += ['','Les journaux contiennent les prompts exacts, les références réellement utilisées, les reçus de génération, les limites de continuité, les anciens fichiers et les tentatives conservées. Un refus ferme le sujet concerné ; les sources non qualifiées restent en attente.']

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--checkpoint',required=True)
    run(p.parse_args().checkpoint)
