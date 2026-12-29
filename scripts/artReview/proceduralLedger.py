#!/usr/bin/env python3
"""Ledger for original procedural-model raster studies; PNG bytes stay native."""
import argparse,hashlib,json,os,tempfile
from copy import deepcopy
from datetime import datetime,timezone
from pathlib import Path
from PIL import Image
GALLERY=Path(__file__).resolve().parents[2]/'docs/dev/art-review'
JOURNAL=GALLERY/'continuous/procedural-actors.json'
ASSET_SUBDIR='procedural'
def sha(b): return hashlib.sha256(b).hexdigest()
def save(d):
    with tempfile.NamedTemporaryFile(dir=JOURNAL.parent,delete=False) as f:f.write((json.dumps(d,ensure_ascii=False,indent=2)+'\n').encode());name=f.name
    os.replace(name,JOURNAL)
def now(): return datetime.now(timezone.utc).isoformat()
def init():
    if JOURNAL.exists():raise ValueError('Ledger exists')
    captures=json.loads((GALLERY/'assets/continuous/procedural/captures.json').read_text());rows=[]
    for f in captures['captures']:
        phase=f.get('phase');name=f['name']+(f' — forme {phase}' if phase else '')
        prompt=f'''Produce ONE isolated2D combat game sprite: {name}, the ORIGINAL project Nexus procedural model in the supplied exact engine capture. This is not a licensed franchise character. The reference is the authority for silhouette, symmetry, appendage count, shape of plates, eye placement and palette. Preserve that exact model; improve material readability with crisp restrained hand-painted pixel-art shading and thin dark contours, not a redesign. Model mode {f['model']}, form {phase or 'neutral'}, representative district palette {f['site']['universe']}. District palette is a fixture of the original Nexus creature, never an official creature from that franchise. Keep the same near-orthographic view, with a natural prepared articulation of the existing appendages. No invented torso, face, human hands, arms, boots, legs or held weapons. Preserve flying/hovering morphology and actual ground legs where shown. Phase2 has the source crest additions; phase3 has the source eight-part gold halo. Add neither to phase1. For a suture keep faceted floating double-pyramid core, central diamond aperture, orbiting diamonds and source boss sidefins only if present. No creature parts on a suture. Entire silhouette plus all tips centrally framed with16percent empty zero-alpha margin on all4sides. True transparent background. No floor ellipse, ground, shadow plane, scenery, spray, UI, text, frame, duplicate or attack effects. One static combat-ready sprite, not animation. Do not copy the QA canvas background. Request1024x1024PNG.'''
        rows.append({'id':'procedural-'+f['id'],'actorKey':f['designKey'],'rosterScope':'additional-procedural','universe':'Nexus de Convergence','category':'sprite','title':name,'phase':phase,'classification':'original-procedural-combat-phase-study','continuity':'Exact existing project Canvas model, pinned source; material translation candidate','old':f['reference'],'references':[f['reference']],'candidate':None,'layout':{'columns':1,'rows':1,'frames':1},'generation':{'status':'not-started','attempts':0,'tool':'image_gen.imagegen','prompt':prompt,'promptSha256':sha(prompt.encode()),'transparentBackgroundRequested':True},'review':{'status':'review-required','notes':['11 shared body models,29 form examples. These are not29 unique characters. Articulation and material translation require comparison against the exact renderer capture.']},'canonicalFidelityApproved':False,'runtimeIntegrated':False})
    save({'lane':'procedural-actors','sourceCommit':captures['sourceCommit'],'scope':captures['scope'],'sources':captures['sources'],'entries':rows})
def update(identity,action,path=None):
    d=json.loads(JOURNAL.read_text());r=next(r for r in d['entries'] if r['id']==identity);g=r['generation']
    if action=='correct':
        if g['status']!='generated' or any(e['generation']['status']=='blocked' for e in r.get('attempts',[])):raise ValueError('Only a successful non-refused output can receive a quality correction')
        history=r.setdefault('attempts',[])
        if not history:
            previous={k:deepcopy(r.get(k)) for k in ['generation','candidate','references','review','frameRegistration','qa']}
            previous['generation']['attempts']=1
            previous['review']['contactSheet']=deepcopy(d.get('qaContact') or d.get('qa'))
            history.append(previous)
        correction=json.loads(Path(path).read_text());count=g['attempts']+1
        r['references']=correction['references'];r['generation']={'status':'not-started','attempts':count,'tool':'image_gen.imagegen','prompt':correction['prompt'],'promptSha256':sha(correction['prompt'].encode()),'transparentBackgroundRequested':True,'startedAtUtc':now()}
        g=r['generation'];history.append({'generation':{**deepcopy(g),'attempts':1},'candidate':None,'references':deepcopy(r['references'])})
        r['review']={'status':'quality-correction-in-progress','visualFit':'failed-source-detail','notes':[correction['reason']]}
    elif action=='start':
        if g['attempts'] or g['status']=='blocked':raise ValueError('Already attempted; review history before any correction')
        g.update(attempts=1,startedAtUtc=now())
    elif action in ('success','recover'):
        if not g['attempts'] or g['status']=='blocked':raise ValueError('No active allowed call')
        suffix=f'-attempt{g["attempts"]:02d}' if g['attempts']>1 else ''
        raw=Path(path).read_bytes();dest=GALLERY/f'assets/continuous/{ASSET_SUBDIR}'/f'{identity}{suffix}-candidate.png'
        if dest.exists():
            if action!='recover':raise ValueError('Never overwrite native output')
            previous=dest.read_bytes()
            if previous!=raw:
                try:
                    with Image.open(dest) as prior:prior.load()
                except Exception:
                    partial=dest.with_suffix('.partial-'+sha(previous)[:12]+'.bin')
                    if partial.exists():raise ValueError('Partial transfer archive already exists')
                    dest.rename(partial)
                    r.setdefault('transferRecovery',[]).append({'classification':'incomplete-disk-transfer-not-a-generation-result','partial':{'src':str(partial.relative_to(GALLERY)),'sha256':sha(previous),'bytes':len(previous)},'reason':'ENOSPC during native byte transfer; original tool result retained and restored without another image call.'})
                else:raise ValueError('Different complete native PNG already exists; manual review required')
        if not dest.exists():
            with tempfile.NamedTemporaryFile(dir=dest.parent,delete=False) as f:f.write(raw);temporary=f.name
            os.replace(temporary,dest)
        with Image.open(dest) as im:
            im.load();assert im.format=='PNG';a=im.convert('RGBA').getchannel('A')
            r['candidate']={'src':str(dest.relative_to(GALLERY)),'sha256':sha(raw),'bytes':len(raw),'width':im.width,'height':im.height,'alphaExtrema':list(a.getextrema()),'transparentPixels':a.histogram()[0],'originalToolPngPreserved':True}
        g.update(status='generated',completedAtUtc=now(),originalToolPngPreserved=True)
        if r.get('attempts'):
            r['attempts'][-1].update(generation={**deepcopy(g),'attempts':1},candidate=deepcopy(r['candidate']))
    elif action=='refused':
        g.update(status='blocked',completedAtUtc=now(),closure='Provider refusal; no retry or variant request permitted.')
        if path:
            receipt=Path(path);raw=receipt.read_bytes();payload=json.loads(raw)
            r['refusalReceipt']={'src':str(receipt.resolve().relative_to(GALLERY)),'sha256':sha(raw)}
            g['providerResponse']=payload
    elif action=='technical-failure':
        g.update(status='technical-failure',completedAtUtc=now(),providerRefusal=False)
        if path:
            receipt=Path(path);raw=receipt.read_bytes()
            g['technicalResponse']=json.loads(raw)
            r.setdefault('technicalFailureReceipts',[]).append({'src':str(receipt.resolve().relative_to(GALLERY)),'sha256':sha(raw)})
    save(d);print(json.dumps({'id':identity,'status':g['status']}))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('action',choices=['init','start','success','recover','refused','technical-failure','correct']);p.add_argument('identity',nargs='?');p.add_argument('path',nargs='?');p.add_argument('--lane',choices=['procedural-actors','oc-props'],default='procedural-actors');a=p.parse_args()
    JOURNAL=GALLERY/f'continuous/{a.lane}.json'
    ASSET_SUBDIR='oc-props' if a.lane=='oc-props' else 'procedural'
    if a.action=='init' and a.lane=='oc-props':raise ValueError('Prepare this lane from its original item inventory, not from creature captures.')
    if a.action=='init':init()
    else:update(a.identity,a.action,a.path)
