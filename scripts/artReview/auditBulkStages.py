#!/usr/bin/env python3
"""Pinned inventory of declared decor and stage generation plans; no visual approvals."""
import json, hashlib, subprocess, collections, argparse
from pathlib import Path
parser=argparse.ArgumentParser(description='Reproduce the pinned technical stage inventory without approving visual fidelity.')
parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2])
parser.add_argument('--source-files',type=Path,required=True,help='Complete local asset checkout; every copied byte is checked against the pinned Git tree.')
parser.add_argument('--commit',default='957d0a0f5e17242402f9ac411883cca0b89adc80')
parser.add_argument('--batch',default='wave-05')
parser.add_argument('--check',action='store_true')
args=parser.parse_args()
assert args.batch.startswith('wave-') and args.batch[5:].isdigit(),'Valid wave identity required'
R=args.root.resolve();F=args.source_files.resolve();G=R/'docs/dev/art-review';pin=args.commit
assert len(pin)==40 and all(c in '0123456789abcdef' for c in pin),'Full commit SHA required'
source_changes=subprocess.check_output(['git','diff','--name-only',pin,'--','src/game/stageLoreProfiles.js','DLC/*/data/stageLoreProfiles.js'],cwd=R)
assert not source_changes,'Source profile modules differ from pinned commit'
profile_export="import {pathToFileURL} from 'node:url';const m=await import(pathToFileURL(process.argv[1]).href);process.stdout.write(JSON.stringify({universes:m.STAGE_LORE_PROFILES,arcs:m.STAGE_ARC_LORE_PROFILES}));"
profiles=json.loads(subprocess.check_output(['node','--input-type=module','-e',profile_export,str(R/'src/game/stageLoreProfiles.js')],cwd=R))
def sha(b):return hashlib.sha256(b).hexdigest()
def blob(b):return hashlib.sha1(('blob '+str(len(b))+'\0').encode()+b).hexdigest()
raw=subprocess.check_output(['git','ls-tree','-rz','--full-tree',pin],cwd=R)
tree={}
for rec in raw.split(b'\0'):
 if not rec:continue
 meta,path=rec.split(b'\t',1); bits=meta.split();tree[path.decode()]={'gitBlob':bits[2].decode(),'type':bits[1].decode()}
invp=G/'inventory.json';inv=json.loads(invp.read_text());routesPath='src/game/districtRoutes.json';routesBytes=(R/routesPath).read_bytes();assert blob(routesBytes)==tree[routesPath]['gitBlob'];routes=json.loads(routesBytes)
manifestChecks=[]
for m in inv['manifests']:
 p=F/m['path'];b=p.read_bytes();actual=blob(b);expected=tree.get(m['path'],{}).get('gitBlob');manifestChecks.append({'path':m['path'],'gitBlob':expected,'sha256':sha(b),'matchesPinnedCommit':actual==expected,'matchesInventory':sha(b)==m['sha256']})
assert all(x['matchesPinnedCommit'] and x['matchesInventory'] for x in manifestChecks),'Inventory manifest revision mismatch'
decors=[e for e in inv['entries'] if e['category']=='decor'];decorChecks=[];byPublic=collections.defaultdict(list)
for e in decors:
 p=e['sourcePath'];source=F/p if p else None;t=tree.get(p);exists=bool(source and source.is_file());b=source.read_bytes() if exists else None
 state='tracked-and-verified' if t and exists and blob(b)==t['gitBlob'] else 'tracked-copy-unavailable' if t and not exists else 'tracked-copy-different' if t else 'declared-untracked'
 q={k:e.get(k) for k in ['universe','universes','publicPath','publicPaths','sourcePath','manifestPaths']};q.update({'status':state,'gitBlob':t.get('gitBlob') if t else None,'sha256':sha(b) if b else None,'bytes':len(b) if b else None,'visuallyReviewed':False,'canonicalFidelityApproved':False});decorChecks.append(q)
 for public in e['publicPaths']:byPublic[public].append(q)
def resolve(public):
 manifest=byPublic.get(public,[])
 paths=[x['sourcePath'] for x in manifest if x.get('sourcePath')]
 fallback='public/'+public.lstrip('/')
 if fallback in tree and fallback not in paths:paths.append(fallback)
 paths=[p for p in paths if p in tree]
 return {'publicPath':public,'status':'tracked-source-resolved' if paths else 'planned-path-untracked','resolvedSourcePaths':paths,'gitBlobs':[tree[p]['gitBlob'] for p in paths],'manifestDeclared':bool(manifest),'note':None if paths else 'Chemin prévu par le profil, absent de l’arbre Git; ce profil peut être une intention de génération ou utiliser un fallback. Aucun échec runtime déduit.'}
profileEntries=[];plans=[];pathRefs=[]
for group,items in profiles.items():
 for key,p in items.items():
  pe={k:p.get(k) for k in ['key','slug','canonicalName','referenceUrls','visualAnchor','priority','auditStatus','generationBlocked']};pe.update({'group':group,'modePlans':[],'visuallyReviewed':False,'canonicalFidelityApproved':False})
  for mode,plan in p['modes'].items():
   refs=[resolve(v)|{'role':k} for k,v in plan.items() if k.endswith('Path') and isinstance(v,str)]
   q={'profileKey':key,'profileGroup':group,'mode':mode,'camera':plan.get('camera'),'composition':plan.get('composition'),'assets':refs,'visualFit':'unreviewed'};plans.append(q);pe['modePlans'].append(q);pathRefs.extend(refs)
  profileEntries.append(pe)
uniqueRefs={r['publicPath']:r for r in pathRefs}
districts=[]
for u in sorted(routes):
 profile=profiles['universes'].get(u);ds=[d for d in decorChecks if u in d.get('universes',[])]
 districts.append({'universe':u,'hasStageLoreProfile':bool(profile),'stageLoreProfileKey':profile.get('key') if profile else None,'declaredDecorFiles':len(ds),'verifiedDecorFiles':sum(x['status']=='tracked-and-verified' for x in ds),'visuallyReviewed':False,'canonicalFidelityApproved':False,'backlog':'review-world-specific-stage-against-authoritative-reference' if ds else 'inspect-other-renderers-and-untracked-generation-plans-before-claiming-missing-stage'})
counts={'districtUniverses':len(routes),'districtsWithStageLoreProfile':sum(x['hasStageLoreProfile'] for x in districts),'districtsWithoutStageLoreProfile':sum(not x['hasStageLoreProfile'] for x in districts),'universeStageLoreProfiles':len(profiles['universes']),'arcStageLoreProfiles':len(profiles['arcs']),'declaredModePlans':len(plans),'uniquePlannedImagePaths':len(uniqueRefs),'plannedImagePathsTracked':sum(r['status']=='tracked-source-resolved' for r in uniqueRefs.values()),'plannedImagePathsUntracked':sum(r['status']=='planned-path-untracked' for r in uniqueRefs.values()),'declaredDecorFiles':len(decorChecks),'declaredDecorFilesVerified':sum(x['status']=='tracked-and-verified' for x in decorChecks),'declaredDecorFilesUntracked':sum(x['status']=='declared-untracked' for x in decorChecks),'declaredDecorCopyUnavailable':sum(x['status']=='tracked-copy-unavailable' for x in decorChecks),'declaredDecorCopyDifferent':sum(x['status']=='tracked-copy-different' for x in decorChecks),'sourceManifestsVerified':len(manifestChecks),'globallyVisuallyReviewedStages':0,'canonicalFidelityApprovedStages':0}
report={'schemaVersion':1,'batch':'wave-05','sourceCommit':pin,'scope':'Audit technique global des 525 entrées de quartier, des profils stageLoreProfiles et des fichiers background déclarés; pas inventaire exhaustif de tous les niveaux jouables.','counts':counts,'units':{'districtUniverses':'Entrées uniques du registre districtRoutes.json.','declaredModePlans':'Un profil de stageLoreProfiles multiplié par ses quatre contrats Combat/Melee/RPG/Tactics, non équivalent à une mission jouable.','declaredDecorFiles':'Fichiers uniques classés /backgrounds/ dans les manifestes, sans déduction de nombre de stages.','uniquePlannedImagePaths':'Chemins de génération du registre stageLoreProfiles, y compris textures et plans séparés.'},'limitations':['Aucune revue visuelle globale; présence d’un fichier ne prouve ni adaptation ni fidélité.','Les chemins planned-path-untracked ne sont pas déclarés comme crashs ni assets de production manquants sans vérifier le fallback du moteur.','Kart, FPS/Extinction, districtRpgSites, géométries de la cité, sourceSceneStages, campagne OC et autres registres ne sont pas tous couverts par stageLoreProfiles. Le nombre de niveaux jouables total n’est pas calculé.','Les labels historiques auditStatus du code sont conservés comme données, pas adoptés comme validation artistique.','Les seize études wave-05 sont un lot séparé; elles ne changent pas ces profils ni les assets runtime.'],'sources':[{'sourcePath':routesPath,'sha256':sha(routesBytes),'gitBlob':tree[routesPath]['gitBlob']},{'sourcePath':'src/game/stageLoreProfiles.js','sha256':sha((R/'src/game/stageLoreProfiles.js').read_bytes()),'gitBlob':tree['src/game/stageLoreProfiles.js']['gitBlob']},{'sourcePath':'docs/dev/art-review/inventory.json','sha256':sha(invp.read_bytes()),'inventoryPinnedCommit':inv['sourceCommit'],'manifestHashesRevalidatedAgainstCurrentPin':True}],'manifestChecks':manifestChecks,'districtBacklog':districts,'decorFileChecks':decorChecks,'profilePlans':profileEntries}
mode_counts={}
for mode in ('Combat','Melee','RPG','Tactics'):
 mode_plans=[p for p in plans if p['mode']==mode]
 refs=[a for p in mode_plans for a in p['assets']]
 mode_counts[mode]={'modePlans':len(mode_plans),'imagePathReferences':len(refs),'trackedImagePathReferences':sum(a['status']=='tracked-source-resolved' for a in refs),'untrackedImagePathReferences':sum(a['status']=='planned-path-untracked' for a in refs)}
report['modeCounts']=mode_counts
report['auditCoverage']={'districtPresencePercent':100 if len(districts)==len(routes) else None,'decorDeclaredFilePresencePercent':(100 if counts['declaredDecorFilesVerified']==counts['declaredDecorFiles'] else round(100*counts['declaredDecorFilesVerified']/counts['declaredDecorFiles'],2)) if counts['declaredDecorFiles'] else None,'globalVisualFidelityPercent':None,'note':'Les deux 100 % mesurent la couverture de l’audit de présence, pas la complétion des illustrations ou du jeu.'}
report['batch']=args.batch
report['limitations']=[text.replace('wave-05',args.batch) for text in report['limitations']]
out=G/'bulk'/args.batch/'stage-global-audit.json';encoded=(json.dumps(report,ensure_ascii=False,indent=2)+'\n').encode()
if args.check:
 assert out.read_bytes()==encoded,'Stage inventory differs from pinned sources'
else:
 out.parent.mkdir(parents=True,exist_ok=True)
 out.write_bytes(encoded)
print(json.dumps({'counts':counts,'sha256':sha(encoded),'mode':'check' if args.check else 'build'},ensure_ascii=False))
