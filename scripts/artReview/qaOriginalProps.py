#!/usr/bin/env python3
"""Read-only comparisons of native OC props. No source/candidate art is altered."""
import argparse,json,hashlib
from pathlib import Path
from PIL import Image,ImageDraw
import proceduralLedger as ledger
parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--read-only',action='store_true');args=parser.parse_args()
p=ledger.GALLERY;j=p/'continuous/oc-props.json';d=json.loads(j.read_text());rows=[r for r in d['entries'] if r.get('candidate')]
digest=hashlib.sha256(''.join(r['candidate']['sha256'] for r in rows).encode()).hexdigest()[:12]
base=p/'assets/continuous/oc-props/qa';base.mkdir(exist_ok=True)
def fit(im,w,h):
    im=im.convert('RGBA');im.thumbnail((w,h),Image.Resampling.NEAREST);return im
files=[];measurements=[]
for start in range(0,len(rows),4):
    part=rows[start:start+4];canvas=Image.new('RGB',(1400,len(part)*350),'#19223b');draw=ImageDraw.Draw(canvas)
    for i,r in enumerate(part):
        y=i*350;draw.text((10,y+7),r['itemId'],fill='white')
        raw=(p/r['candidate']['src']).read_bytes();assert ledger.sha(raw)==r['candidate']['sha256']
        old=Image.open(p/r['old']['src']);new=Image.open(p/r['candidate']['src']).convert('RGBA');a=new.getchannel('A');core=a.point(lambda n:255 if n>=128 else 0).getbbox()
        padding=[core[0]/new.width,core[1]/new.height,1-core[2]/new.width,1-core[3]/new.height] if core else None
        measurements.append({'id':r['id'],'candidateSha256':r['candidate']['sha256'],'alphaExtrema':list(a.getextrema()),'transparentPixels':a.histogram()[0],'coreBounds':list(core) if core else None,'corePaddingRatios':padding,'initial16PercentPaddingPassed':bool(padding and min(padding)>=.16),'canonicalFidelityApproved':False})
        for k,(im,bg,title) in enumerate([(old,'#171c2c','source V2'),(new,'#f3f5ff','PNG sur clair'),(new,'#101722','PNG sur sombre')]):
            x=k*350;draw.text((x+10,y+27),title,fill='white');canvas.paste(Image.new('RGB',(330,290),bg),(x+10,y+50));small=fit(im,320,280);canvas.paste(small,(x+175-small.width//2,y+195-small.height//2),small)
        x=1050;draw.text((x+10,y+27),'36 /72 px — lecture uniquement',fill='white')
        for size,top in [(36,90),(72,195)]:
            image=fit(new,size,size);canvas.paste(image,(x+60, y+top),image)
        draw.text((x+155,y+95),'alpha '+str(a.getextrema()),fill='white');draw.text((x+155,y+120),'marge16% '+str(bool(padding and min(padding)>=.16)),fill='white')
    path=base/f'props-{len(rows):04d}-{digest}-{start//4:02d}.png'
    if path.exists():
        import io
        buf=io.BytesIO();canvas.save(buf,format='PNG');assert path.read_bytes()==buf.getvalue()
    else:canvas.save(path)
    files.append({'src':str(path.relative_to(p)),'sha256':ledger.sha(path.read_bytes())})
report={'scope':'Native byte verification, alpha/core measurements and read-only QA composites; visual match and runtime are separate reviews. No creative pixel change.','candidates':len(rows),'files':files,'measurements':measurements}
path=base/f'props-{len(rows):04d}-{digest}.json';raw=(json.dumps(report,ensure_ascii=False,indent=2)+'\n').encode()
if path.exists():assert path.read_bytes()==raw
else:path.write_bytes(raw)
d['qa']={'src':str(path.relative_to(p)),'sha256':ledger.sha(raw)}
if not args.read_only:
    ledger.JOURNAL=j;ledger.save(d)
print(json.dumps({'report':str(path),'candidates':len(rows),'realAlpha':sum(m['alphaExtrema'][0]==0 for m in measurements),'padding16Passed':sum(m['initial16PercentPaddingPassed'] for m in measurements),'sheets':files}))
