"""Render both display finishes, check unique windows and isolated transparent panes."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from hashlib import sha256
from shutil import which
from playwright.sync_api import sync_playwright
import argparse, csv, io, base64

parser=argparse.ArgumentParser()
parser.add_argument('output',type=Path)
opts=parser.parse_args()
source=Path(__file__).resolve().parents[2]/'docs/bible/terrains.html'
table=io.StringIO()
index=csv.writer(table,delimiter=';')
index.writerow(['Univers','Lieu','Métier','Tour','Halle','Cuivre','Or de Cauchemar'])
seen=set()
with sync_playwright() as pw,ZipFile(opts.output,'w',compression=ZIP_DEFLATED,compresslevel=1) as out:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(offline=True)
    p.route('http://localhost/**',lambda r:r.fulfill(body=source.read_bytes(),content_type='text/html'))
    p.goto('http://localhost/terrains.html')
    p.evaluate("""()=>{
      const c=document.createElement('canvas');
      c.width=900;c.height=540;
      window.renderPanel=i=>{
        const {id,world,rpg}=atlas[i],site=rpg.sky;
        const show=(gold,n)=>DistrictSprites.drawGlass(c,site,7,gold,n);
        const sizes=[162,450,738],ctx=c.getContext('2d',{willReadFrequently:true});
        for(let side=0;side<3;side++){
          show(false,side);
          for(let j=0;j<3;j++){
            const opacity=ctx.getImageData(sizes[j],222,1,1).data[3];
            if(opacity!==(j===side?255:0))throw Error(world+' / pane '+j);
          }
          if(ctx.getImageData(0,0,1,1).data[3])throw Error('opaque background');
        }
        const layers=[false,true].map(gold=>{
          show(gold,-1);
          return c.toDataURL('image/webp',.94).split(',')[1];
        });
        return {id,world,name:rpg.name[0],job:site.mode,facades:site.architecture,layers};
      };
    }""")
    for i in range(525):
        row=p.evaluate('i=>renderPanel(i)',i)
        refs=[]
        for j,layer in enumerate(row['layers']):
            binary=base64.b64decode(layer)
            assert binary[8:12]==b'WEBP' and len(binary)>5000
            checksum=sha256(binary).hexdigest()
            assert checksum not in seen,(row['world'],j)
            seen.add(checksum)
            name=('Or/' if j else 'Cuivre/')+row['id']+'.webp'
            out.writestr(name,binary)
            refs.append(name)
        index.writerow([row['world'],row['name'],row['job'],*row['facades'],*refs])
        if i%50==0:print(i+1,'districts',flush=True)
    out.writestr('index.csv',table.getvalue().encode('utf-8-sig'))
    out.writestr('LISEZ-MOI.txt','Multiverse Breach · Vitraux de la Cité\n900 × 540 px, deux finitions par quartier. Dans la Bible, utiliser terrains.html pour les PNG 1 440 × 864 et les trois volets transparents alignés sur le même cadre.\n')
    b.close()
with ZipFile(opts.output) as z:
    assert z.testzip() is None and len(z.namelist())==1052
print(len(seen),'distinct images, 1575 pane checks OK')
