#!/usr/bin/env python3
"""Read-only alpha/registration measurements and comparison sheets."""
import hashlib,json
from pathlib import Path
from PIL import Image,ImageDraw
from proceduralLedger import GALLERY,JOURNAL,save,sha
d=json.loads(JOURNAL.read_text());produced=[r for r in d['entries'] if r.get('candidate')]
identity=sha(''.join(r['candidate']['sha256'] for r in produced).encode())[:12]
path=GALLERY/f'assets/continuous/procedural/qa-{len(produced):04d}-{identity}.png'
sheet=Image.new('RGB',(1400,((len(produced)+3)//4)*360),'#202936');draw=ImageDraw.Draw(sheet)
for n,r in enumerate(produced):
    asset=r['candidate'];native=Image.open(GALLERY/asset['src']).convert('RGBA');alpha=native.getchannel('A')
    core=alpha.point(lambda x:255 if x>=128 else 0).getbbox();old=Image.open(GALLERY/r['old']['src']).convert('RGBA')
    previous=old.getchannel('A').point(lambda x:255 if x>=128 else 0).getbbox()
    h=core[3]-core[1];oldh=previous[3]-previous[1]
    pivot={'x':native.width/2,'y':core[3]+(840-previous[3])*h/oldh}
    r['frameRegistration']=[{'index':0,'state':'guard','sourceRect':{'x':0,'y':0,'width':native.width,'height':native.height},'anchorPixels':pivot,'method':'Approximate source baseline840 mapped by core-alpha silhouette ratio. Hover/feet anatomy still needs manual registration review.'}]
    r['qa']={'zeroAlphaPixels':alpha.histogram()[0],'alphaExtrema':list(alpha.getextrema()),'coreBounds':list(core),'corePaddingRatios':[core[0]/native.width,core[1]/native.height,1-core[2]/native.width,1-core[3]/native.height],'registrationVerified':False}
    x=(n%4)*350;y=(n//4)*360;draw.text((x+8,y+8),r['id'].removeprefix('procedural-'),fill='white')
    for k,(im,bg) in enumerate([(old,'#202936'),(native,'#fff'),(native,'#202936')]):
        qa=Image.new('RGBA',im.size,bg);qa.alpha_composite(im);qa.thumbnail((110,245));sheet.paste(qa.convert('RGB'),(x+k*115,y+36))
    draw.text((x+8,y+300),'SOURCE / WHITE / DARK · NOT APPROVED',fill='#aebdcc')
if not path.exists():sheet.save(path)
d['qaContact']={'src':str(path.relative_to(GALLERY)),'sha256':sha(path.read_bytes()),'method':'Read-only source/native comparison on white and dark; no production PNG edit.'}
for name in ['captures.json','fixtures.json']:
    src='assets/continuous/procedural/'+name
    d.setdefault('captureIndexes',[])
    d['captureIndexes']=[a for a in d['captureIndexes'] if a['src']!=src]+[{'src':src,'sha256':sha((GALLERY/src).read_bytes())}]
save(d);print(json.dumps({'outputs':len(produced),'qa':str(path),'alphaFailures':sum(r['qa']['zeroAlphaPixels']==0 for r in produced)}))
