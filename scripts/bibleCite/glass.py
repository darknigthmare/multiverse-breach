"""Render glass finishes or validate every image and isolated pane without a ZIP."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from contextlib import nullcontext
from shutil import which
from playwright.sync_api import sync_playwright
import argparse, csv, io, base64

parser=argparse.ArgumentParser()
parser.add_argument('output',type=Path,nargs='?',help='ZIP path, optional with --check-only')
parser.add_argument('--paths',action='store_true',help='Export Dawn and Dusk instead of copper and gold')
parser.add_argument('--check-only',action='store_true',help='Verify all four finishes without writing a ZIP')
parser.add_argument('--shots',type=Path,help='Optional sample PNG folder')
opts=parser.parse_args()
if opts.check_only==bool(opts.output):
    parser.error('Supply a ZIP path or --check-only')
source=Path(__file__).resolve().parents[2]/'docs/bible/terrains.html'
table=io.StringIO()
index=csv.writer(table,delimiter=';')
keys={'copper':'Cuivre','gold':'Or','dawn':'Aube','dusk':'Crépuscule'}
finishes=list(keys) if opts.check_only else list(keys)[2:] if opts.paths else list(keys)[:2]
index.writerow(['Univers','Lieu','Métier','Tour','Halle',*[keys[k] for k in finishes]])
seen=set()
archive=ZipFile(opts.output,'w',compression=ZIP_DEFLATED,compresslevel=1) if opts.output else nullcontext()
with sync_playwright() as pw,archive as out:
    b=pw.chromium.launch(executable_path=which('chromium'))
    p=b.new_page(offline=True)
    p.route('http://localhost/**',lambda r:r.fulfill(body=source.read_bytes(),content_type='text/html'))
    p.goto('http://localhost/terrains.html')
    p.evaluate("""([finishes,verify])=>{
      const c=document.createElement('canvas');
      c.width=900;c.height=540;
      const sizes=[162,450,738],ctx=c.getContext('2d',{willReadFrequently:true});
      window.renderPanel=async i=>{
        const {id,world,rpg}=atlas[i],site=rpg.sky;
        const layers=[];
        for(const finish of finishes){
          const show=n=>DistrictSprites.drawGlass(c,site,7,finish==='gold',n,finish);
          for(let side=0;side<3;side++){
            show(side);
            for(let j=0;j<3;j++){
              const opacity=ctx.getImageData(sizes[j],222,1,1).data[3];
              if(opacity!==(j===side?255:0))throw Error(world+' / pane '+j);
            }
            if(ctx.getImageData(0,0,1,1).data[3])throw Error('opaque background');
          }
          show(-1);
          const pixels=ctx.getImageData(0,0,c.width,c.height).data;
          const checksum=await crypto.subtle.digest('SHA-256',pixels);
          layers.push({checksum:Array.from(new Uint8Array(checksum)).join('-'),
            data:verify?null:c.toDataURL('image/webp',.94).split(',')[1]});
        }
        return {id,world,name:rpg.name[0],job:site.mode,facades:site.architecture,layers};
      };
    }""",[finishes,opts.check_only])
    if opts.shots:
        opts.shots.mkdir(exist_ok=True,parents=True)
        for world in ['Nexus de Convergence','Neon Requiem']:
            p.locator('#world').select_option(world)
            for finish in ['dawn','dusk']:
                p.locator('#'+finish).click()
                for target in ['glass-png','pane0','pane1','pane2']:
                    with p.expect_download() as info:p.locator('#'+target).click()
                    download=info.value
                    assert finish in download.suggested_filename
                    assert Path(download.path()).read_bytes()[16:24]==bytes.fromhex('000005a000000360')
                    if target=='glass-png':download.save_as(opts.shots/download.suggested_filename)
    for i in range(525):
        row=p.evaluate('i=>renderPanel(i)',i)
        refs=[]
        for j,layer in enumerate(row['layers']):
            checksum=layer['checksum']
            assert checksum not in seen,(row['world'],j)
            seen.add(checksum)
            if out:
                binary=base64.b64decode(layer['data'])
                assert binary[8:12]==b'WEBP' and len(binary)>5000
                name=keys[finishes[j]]+'/'+row['id']+'.webp'
                out.writestr(name,binary)
                refs.append(name)
        if out:index.writerow([row['world'],row['name'],row['job'],*row['facades'],*refs])
        if i%50==0:print(i+1,'districts',flush=True)
    if out:
        out.writestr('index.csv',table.getvalue().encode('utf-8-sig'))
        out.writestr('LISEZ-MOI.txt','Multiverse Breach · Vitraux de la Cité\n900 × 540 px, deux finitions par quartier. Dans la Bible, utiliser terrains.html pour les PNG 1 440 × 864 et les trois volets transparents alignés sur le même cadre.\n')
    b.close()
if opts.output:
    with ZipFile(opts.output) as z:
        assert z.testzip() is None and len(z.namelist())==1052
print(len(seen),'distinct images,',len(seen)*3,'pane checks OK')
