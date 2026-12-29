#!/usr/bin/env python3
"""Record tested field bindings without approving1:1 art."""
import json
from pathlib import Path
from PIL import Image
import proceduralLedger as ledger
p=ledger.GALLERY;j=p/'continuous/oc-props.json';d=json.loads(j.read_text())
proof=p/'verification/original-pickups-0002/pickup-renderer.json';raw=proof.read_bytes();r=json.loads(raw)
assert r['complete'] and all(v['passed'] for v in r['viewports'])
tested={item['id'] for view in r['viewports'] for item in view['measurements']}
for row in d['entries']:
    if not row['candidate'] or row['itemId'] not in tested:continue
    a=row['candidate'];target=Path('public/sprites/original-items/v2/neon-requiem')/(row['itemId']+'.png')
    assert ledger.sha(target.read_bytes())==a['sha256']
    for name,digest in r['codeSha256'].items():assert ledger.sha(Path(name).read_bytes())==digest
    with Image.open(target) as im:
        bounds=im.convert('RGBA').getchannel('A').point(lambda x:255 if x>=128 else 0).getbbox()
        padding=[bounds[0]/im.width,bounds[1]/im.height,1-bounds[2]/im.width,1-bounds[3]/im.height]
    row['runtimeIntegrated']=True
    row['runtimeIntegration']={'kind':'field-item-sprite','itemId':row['itemId'],'runtimeAssetPath':target.as_posix(),'codeSha256':r['codeSha256'],'rendererVerification':{'src':str(proof.relative_to(p)),'sha256':ledger.sha(raw)},'scope':r['scope'],'acceptedLimits':['Initial16percent padding request not met on every side. Native silhouette remains complete and is drawn untrimmed at36/72logical pixels. No general atlas or1:1 approval.']}
    row['review']={'status':'reviewed-with-limits','nativeViewed':True,'visualFit':'observed-with-limits','corePaddingRatios':padding,'initial16PercentPaddingPassed':min(padding)>=.16,'notes':['Object identity, source angle and palette visually compared against original projectV2. Zero-alpha background, native byte copy and real drawItemIcon rendering verified. Generic menu resolver returns original illustration; field resolver selects separated object. No formal1:1 approval.']}
ledger.JOURNAL=j;ledger.save(d)
print({'fieldBindings':sum(r['runtimeIntegrated'] for r in d['entries']),'formal1to1Approvals':0})
