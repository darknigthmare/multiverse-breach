#!/usr/bin/env python3
"""Write bounded progress from an immutable production checkpoint."""
import argparse, json
from pathlib import Path
from urllib.parse import quote
GALLERY=Path(__file__).resolve().parents[2]/'docs/dev/art-review'
def rate(done,total): return f'{done}/{total} — {100*done/total:.2f} %' if total else 'Sans objet'
def cell(s): return str(s).replace('|','/').replace('\n',' ')
def run(identity,bible_only=False):
    folder=GALLERY/'continuous/checkpoints'/identity
    data=json.loads((folder/'production.json').read_text())
    rows=data['entries']; available=[r for r in rows if r.get('candidate')]
    missing=[r for r in available if r.get('classification')=='verified-missing-resolved-raster-combat-stance']
    original=[r for r in available if r.get('classification')=='existing-raster-combat-pose-study']
    original_plan=json.loads((GALLERY/'continuous/checkpoints/checkpoint-0001/combat-families.json').read_text())
    original_ids={r['actorId'] for r in original_plan['entries']}
    sequences=[r for r in available if r['lane']=='combat-families' and r['category']=='sprite' and r.get('actorId') in original_ids and r['id'].endswith('-primary-sequence')]
    defenses={r['actorId'] for r in available if r['lane']=='combat-families' and r.get('actorId') in original_ids and r['id'].endswith('-defense-sequence')}
    props=[r for r in available if r['lane']=='combat-families' and r['category']=='prop' and r.get('actorId') in original_ids]
    pairs=len({r['actorId'] for r in sequences}&{r['actorId'] for r in props if r['id'].endswith('-primary-equipment')})
    stage=[r for r in available if r['lane']=='stages']
    floors=[r for r in stage if r.get('candidateGeometry',{}).get('supportPolygon')]
    technical=[r for r in available if r.get('technical',{}).get('trueAlphaPassed') is False]
    stats=[('Registre des acteurs runtime',4937,4937),('Registre des quartiers',525,525),('Gardes candidates pour les rasters absents',len(missing),1469),('Menaces originales avec nouvelle garde',len(original),180),('Héros originaux avec séquence primaire candidate',len(sequences),60),('Équipements séparés produits',len(props),sum(r['lane']=='combat-families' and r['category']=='prop' and r.get('actorId') in original_ids for r in rows)),('Couches candidates des familles en file',len(stage),sum(r['lane']=='stages' for r in rows)),('Quartiers avec fidélité entière approuvée',0,525)]
    stats.insert(5,('Héros originaux avec planche et équipement primaire',pairs,60))
    stats.insert(6,('Héros originaux avec séquence de défense candidate',len(defenses),60))
    stats[-1]=('Quartiers entiers approuvés dans ce chantier',0,525)
    props_plan=[r for r in rows if r['lane']=='oc-props']
    if props_plan:
        stats.insert(-1,('Objets physiques originaux séparés',sum(bool(r.get('candidate')) for r in props_plan),len(props_plan)))
        stats.insert(-1,('Objets raccordés au rendu de terrain',sum(r.get('runtimeIntegrated') is True for r in props_plan),len(props_plan)))
    actors=json.loads((GALLERY/'continuous/source/actors.json').read_text())
    index={a['actorKey']:a for a in actors}
    worlds={r['universe'] for r in original_plan['entries']}
    for kind,label in [('enemy','Ennemis'),('boss','Boss'),('worldBoss','Grands boss')]:
        for selected,target,title in [(missing,[a for a in actors if a['missingRasterPaths']],label+' externes avec raster absent'),(original,[a for a in actors if a['universe'] in worlds and a['kind']!='hero'],label+' originaux avec nouvelle garde')]:
            total=sum(a['kind']==kind for a in target)
            done=sum(index[r['actorKey']]['kind']==kind for r in selected)
            stats.insert(-1,(title,done,total))
    if bible_only:
        write_bible(data,stats)
        return
    text=[f'# Production continue — {identity}','',f'Source du jeu : `{data["sourceCommit"]}`. Les copies de ce checkpoint restent figées pendant que les journaux de travail avancent.','','[Banc de revue](../../../production.html) · [Manifest complet](production.json) · [Couverture globale](coverage.json)','','| Périmètre précis | Avancement |','| --- | --- |']
    text += [f'| {name} | {rate(done,total)} |' for name,done,total in stats]
    write_details(text,data,available,floors,technical)
    report=folder/'progress.md'
    if report.exists(): raise ValueError('Report already exists; preserve the immutable checkpoint.')
    report.write_text('\n'.join(text)+'\n');print(report)
    write_bible(data,stats)

def write_bible(data,stats):
    folder=GALLERY.parents[1]/'bible';folder.mkdir(exist_ok=True)
    checkpoint=data['checkpoint'];base=f'../dev/art-review/continuous/checkpoints/{checkpoint}/'
    text=['# Production visuelle continue','','Les mesures ci-dessous portent sur ce chantier et son commit source épinglé. Elles ne remplacent pas les relevés historiques de la Cité, du gameplay ou les validations d’assets antérieures. Le registre distingue un acteur, une forme, un équipement et une couche de décor.','','[Banc de revue](../dev/art-review/production.html) · [Journal détaillé de ce checkpoint]('+base+'progress.md) · [Prompts et références des décors]('+base+'stages.json) · [Couverture de tous les acteurs]('+base+'coverage.json)','','| Périmètre | Production mesurée |','| --- | --- |']
    text += [f'| {name} | {rate(done,total)} |' for name,done,total in stats]
    procedural=[r for r in data['entries'] if r.get('rosterScope')=='additional-procedural']
    if procedural:text.append('| Formes des11 modèles procéduraux Nexus | '+rate(sum(bool(r.get('candidate')) for r in procedural),len(procedural))+' |')
    text += ['',f'Checkpoint `{checkpoint}` ; source `{data["sourceCommit"]}`. Les copies figées conservent les PNG natifs, consignes exactes, sources et tentatives. Une correction reste liée à la même cible. La file peut grandir quand de nouveaux lieux sont qualifiés ; son dénominateur est affiché explicitement.','','Les gardes conservent la morphologie de leur source : quadrupèdes, volants, essaims, objets et machines ne reçoivent pas arbitrairement un corps humain. Les incarnations ambiguës ou références insuffisantes restent en recherche. Un refus ferme le sujet concerné sans relance ni variante de contournement.','','Les quatre phases natives d’une séquence sont garde, anticipation, action et récupération. Leur cadence et leurs appuis se testent au banc ; ils ne constituent pas un moveset entier validé. Les armes et accessoires possèdent leurs PNG indépendants.','','Chaque famille de décor possède ses plans séparés, son prompt exact et ses vues de référence dans le journal. Le sol mesuré est lié à l’empreinte de sa PNG actuelle. Les placements de prototype, espaces masqués et topologie hors champ ne sont pas déclarés canoniques. Les anciennes tentatives se comparent sans leur attribuer les collisions du nouveau sol.','','Aucun de ces compteurs de production ne vaut approbation automatique en fidélité1:1 ni intégration dans le jeu principal.']
    (folder/'PRODUCTION_VISUELLE_CONTINUE.md').write_text('\n'.join(text)+'\n')

def write_details(text,data,available,floors,technical):
    totals=data['totals']
    text += ['',f'{totals["distinctRawOutputs"]} PNG bruts issus de {totals["successfulCalls"]} appels réussis ; {totals["currentCandidates"]} propositions courantes, {totals["refusedCalls"]} refus effectifs, {totals.get("technicalFailedCalls",0)} erreurs techniques sans refus, {totals["inFlightCalls"]} appels encore en cours lors de la copie. Les corrections restent liées à leur cible. Un équipement séparé ne devient pas un personnage supplémentaire.','',f'{len(technical)} images courantes échouent au contrôle de présence d’alpha zéro. {len(floors)} sols ont un polygone mesuré sur leur PNG actuel ; ce contrôle porte sur l’appui du prototype, sans métriques, géométrie invisible ni validation de carte complète.','','Les 525 noyaux Canvas présents dans le code ne constituent pas 525 quartiers approuvés en fidélité 1:1. L’ancien indicateur des quartiers conçus manuellement ne change pas de définition. Une séquence de quatre poses ne constitue pas un moveset entier.','','Les 2 719 rencontres procédurales additionnelles sont regroupées en 19 archétypes partagés. Les six scènes source et leurs compagnons non combattants sont recensés séparément ; aucune arme ou fonction de combat n’est inventée pour les y faire entrer.','','## Familles de décors et consignes de génération','','| Lieu / continuité | Plans produits | Sol candidat mesuré | Consigne exacte et sources |','| --- | --- | --- | --- |']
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
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--checkpoint',required=True);p.add_argument('--bible-only',action='store_true')
    args=p.parse_args();run(args.checkpoint,args.bible_only)
