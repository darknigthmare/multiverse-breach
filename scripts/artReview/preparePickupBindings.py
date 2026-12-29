#!/usr/bin/env python3
"""Prepare reviewed physical pickup bindings; native tool PNGs stay unchanged."""
import argparse,json,hashlib,shutil
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[2];GALLERY=ROOT/'docs/dev/art-review'
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--review',type=Path,required=True);p.add_argument('--write',action='store_true');args=p.parse_args()
review=json.loads(args.review.read_text());entries=json.loads((GALLERY/'continuous/oc-props.json').read_text())['entries'];items=json.loads((GALLERY/'continuous/source/original-props.json').read_text())['inventory'];by_id={r['itemId']:r for r in entries};inventory={r['itemId']:r for r in items};assets={}
for identity,accepted in review['items'].items():
    row=by_id[identity];item=inventory[identity]
    if not accepted.get('fieldCandidateAccepted'):continue
    assert item['kind']=='pickup','Only actual catalog pickups, never equipment-only illustrations.'
    assert row['generation']['status']=='generated' and row['candidate']['sha256']==accepted['candidateSha256']
    assert row.get('canonicalFidelityApproved') is False
    raw=(GALLERY/row['candidate']['src']).read_bytes();assert hashlib.sha256(raw).hexdigest()==accepted['candidateSha256']
    im=Image.open(GALLERY/row['candidate']['src']).convert('RGBA');alpha=im.getchannel('A');assert alpha.getextrema()[0]==0
    core=alpha.point(lambda n:255 if n>=128 else 0).getbbox();assert core
    # Runtime frame registration only, never a new trimmed/edited PNG.
    # The reviewed opaque silhouette plus8% of its longest edge is retained.
    padding=round(max(core[2]-core[0],core[3]-core[1])*.08)
    box=[max(0,core[0]-padding),max(0,core[1]-padding),min(im.width,core[2]+padding),min(im.height,core[3]+padding)]
    frame={'x':box[0],'y':box[1],'width':box[2]-box[0],'height':box[3]-box[1]}
    target=ROOT/'public/sprites/original-items/v2'/item['worldKey'].replace('_','-')/(identity+'.png')
    assets[identity]={'universe':item['universe'],'illustration':item['sourcePath'].removeprefix('public'),'sprite':'/'+str(target.relative_to(ROOT/'public')),'sha256':accepted['candidateSha256'],'sourceRect':frame,'sourceWidth':im.width,'sourceHeight':im.height}
    if args.write:
        target.parent.mkdir(parents=True,exist_ok=True)
        if target.exists():assert target.read_bytes()==raw,'Never overwrite native sprite with different art.'
        else:target.write_bytes(raw)
assert assets,'No reviewed native candidates selected'
out=ROOT/'src/game/originalPickupSprites.generated.json';content=(json.dumps(assets,ensure_ascii=False,indent=2)+'\n').encode()
if args.write:out.write_bytes(content)
print(json.dumps({'mode':'write' if args.write else 'dry-run','pickups':len(assets),'output':str(out),'sha256':hashlib.sha256(content).hexdigest(),'scope':'Review-gated candidate registration, source-rect runtime framing only; no1:1 approval, native files unchanged.','assets':assets},ensure_ascii=False))
