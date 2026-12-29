#!/usr/bin/env python3
"""Prepare separately reviewable prop isolation studies from existing OC art."""
import argparse,hashlib,json,re,subprocess
from pathlib import Path
from PIL import Image
from proceduralLedger import GALLERY,sha
ROOT=GALLERY.parents[2];JOURNAL=GALLERY/'continuous/oc-props.json'
SOURCE=Path('/workspace/multiverse-latest')
inventory=json.loads((GALLERY/'continuous/source/original-props.json').read_text())
if JOURNAL.exists():data=json.loads(JOURNAL.read_text())
else:
    entries=[]
    for item in inventory['inventory']:
        if not item['eligiblePhysicalObject']:continue
        entries.append({'id':'oc-prop-'+item['itemId'],'actorKey':'original-item:'+item['itemId'],'itemId':item['itemId'],'universe':item['universe'],'category':'prop','title':item['name'],'continuity':'Exact projectV2 original item illustration','classification':item['classification'],'sourcePath':item['sourcePath'],'old':None,'references':[],'candidate':None,'layout':{'columns':1,'rows':1,'frames':1},'generation':{'status':'not-started','attempts':0,'tool':'image_gen.imagegen','prompt':''},'review':{'status':'native-source-review-pending'},'canonicalFidelityApproved':False,'runtimeIntegrated':False})
    data={'lane':'oc-props','sourceCommit':inventory['sourceCommit'],'scope':inventory['scope'],'inventory':{'src':'continuous/source/original-props.json','sha256':sha((GALLERY/'continuous/source/original-props.json').read_bytes())},'entries':entries}
p=argparse.ArgumentParser(description=__doc__);p.add_argument('ids',nargs='*');args=p.parse_args()
notes={
'neon_nullchip':'Black rectangular module, diagonal source view, magenta translucent corner blocks, central circular magenta chip motif and visible gold connector fingers. Preserve exact visible finger count and placement.',
'neon_trauma_gel':'One cylindrical magenta-gel medical canister, diagonal source view, two dark segmented endcaps, long side braces, upper rectangular carry handle and lower rectangular side control housing. Keep all integral fittings.',
'neon_emp_capsule':'One cylindrical energy capsule in its diagonal source view, magenta glass core, embedded lightning motif, dark segmented circular endcaps and metal side rail braces. Lightning stays INSIDE the glass; no emitted effect.'}
for identity in args.ids:
    row=next(r for r in data['entries'] if r['itemId']==identity)
    if row['generation']['attempts']:raise ValueError('Already attempted: '+identity)
    item=next(i for i in inventory['inventory'] if i['itemId']==identity);raw=(SOURCE/item['sourcePath']).read_bytes()
    pointer=subprocess.check_output(['git','show',inventory['sourceCommit']+':'+item['sourcePath']],cwd=ROOT)
    match=re.fullmatch(rb'version https://git-lfs.github.com/spec/v1\noid sha256:([a-f0-9]{64})\nsize (\d+)\n?',pointer)
    if not match or sha(raw)!=match[1].decode() or len(raw)!=int(match[2]):raise ValueError('Source LFS bytes differ')
    src='assets/continuous/oc-props/sources/'+item['worldKey']+'/'+identity+'.png';dest=GALLERY/src;dest.parent.mkdir(parents=True,exist_ok=True)
    if dest.exists() and dest.read_bytes()!=raw:raise ValueError('Immutable source changed')
    dest.write_bytes(raw)
    with Image.open(dest) as im:im.load();width,height=im.size
    source={'src':src,'sha256':sha(raw),'width':width,'height':height,'sourcePath':item['sourcePath'],'sourceCommit':inventory['sourceCommit'],'gitLfs':{'oid':'sha256:'+match[1].decode(),'size':int(match[2]),'pointerSha256':sha(pointer)}}
    row['old']=source;row['references']=[{**source,'role':'exact-original-project-V2-source-authority'}]
    prompt='Create ONE isolated2D game pickup/equipment sprite of '+item['name']+' from '+item['universe']+'. The supplied exact projectV2 illustration is the authority for this existing object. '+notes.get(identity,'Preserve the exact object geometry, visible view, materials, integral fittings and palette shown in the reference.')+' Keep the original crisp pixel-art clusters, thin dark contours, palette and near-orthographic source angle. Remove all background, display pedestal, cyan ring, floor, scenery and cast shadow. Render ONLY the named complete object; do not remove integral handles, cables, glass or connectors. Do not copy scenery or invent hidden back surfaces. No wearer, hand, mannequin, character, duplicate, text, label, border or UI. Whole object in central68percent,16percent truly empty zero-alpha margin on each side. Genuine transparentPNG1024x1024. This is a separate prop proposal, not a new character, new illustration scene or functional engineering diagram.'
    row['generation'].update(prompt=prompt,promptSha256=sha(prompt.encode()),transparentBackgroundRequested=True,toolInput={'prompt':prompt,'referenced_image_paths':[str(dest)],'transparent_background':True},inputReferenceHashes=[source['sha256']])
    row['review']={'status':'source-copy-awaiting-native-view','nativeViewed':False,'notes':['Exact original V2 source copied and hash-checked; visual inspection is still required before call. External geometry only; no1:1 approval, attachment or main-game integration. Original opaque illustration retained.']}
JOURNAL.parent.mkdir(exist_ok=True)
import os,tempfile
with tempfile.NamedTemporaryFile(dir=JOURNAL.parent,delete=False) as f:f.write((json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode());temporary=f.name
os.replace(temporary,JOURNAL)
print(json.dumps({'plannedPhysicalProps':len(data['entries']),'prepared':args.ids}))
