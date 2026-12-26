"""Export independent RPG backdrops, three-phase sentinels and Suture targets."""
import argparse
import base64
import csv
import io
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('destination',type=Path)
opts=parser.parse_args()
path=Path(__file__).resolve().parents[2]/'docs/bible/terrains.html'
manifest=io.StringIO()
index=csv.writer(manifest,delimiter=';')
index.writerow(['Univers','Dossier','Panorama','Sentinelle','Suture','Mission','Traque'])
seen=set()
with sync_playwright() as pw, ZipFile(opts.destination,'w',compression=ZIP_DEFLATED) as out:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(offline=True)
    p.route('http://localhost/terrains.html*',lambda r:r.fulfill(body=path.read_bytes(),content_type='text/html'))
    p.goto('http://localhost/terrains.html')
    for i in range(0,525,15):
        batch=p.evaluate("""start=>atlas.slice(start,start+15).map(({world,id,rpg})=>{
            const png=c=>c.toDataURL().split(',')[1];
            const sky=document.createElement('canvas');
            sky.width=432;sky.height=144;
            DistrictSprites.paintDistrictSky(sky.getContext('2d'),rpg.sky);
            const layers={sky:png(sky)};
            for(const type of rpg.suture?['warden','shards','hunt']:['warden','hunt']){
                const c=DistrictSprites.sheet(rpg.sky,type),{width:w,height:h}=c;
                const pixels=c.getContext('2d').getImageData(0,0,w,h).data;
                const cols=type==='shards'?4:3,cw=w/cols,counts=Array(cols).fill(0);
                for(let y=0;y<h;y++)for(let x=0;x<w;x++){
                    if(!pixels[(y*w+x)*4+3])continue;
                    if(y===0||y===h-1||x%cw===0||x%cw===cw-1)throw Error(world+' / '+type+' cropped');
                    counts[Math.floor(x/cw)]++;
                }
                if(counts.some(n=>n<100))throw Error(world+' empty frame');
                layers[type]=png(c);
            }
            return {world,id,layers,mission:rpg.suture?.id};
        })""",i)
        for data in batch:
            key=data['id']
            assert key not in seen and '/' not in key and '..' not in key
            seen.add(key)
            for name,png in data['layers'].items():
                out.writestr(key+'/'+name+'.png',base64.b64decode(png))
            index.writerow([data['world'],key,'sky.png','warden.png','shards.png' if data.get('mission') else '',data.get('mission',''),'hunt.png'])
    browser.close()
    assert len(seen)==525
    out.writestr('index.csv',manifest.getvalue().encode('utf-8-sig'))
    out.writestr('README.txt',"""Multiverse Breach · Calques des quartiers

Chaque dossier correspond à un univers de l’index.
sky.png · décor opaque de 432 × 144 px, sans le sol.
warden.png · 3 poses de 160 × 40 px, pivot de l’œil à 80, 20.
shards.png · 4 cases de 128 × 128 px, trois éclats puis le cœur de la faille.
hunt.png · 3 métamorphoses de 160 × 160 px, pivot à 80, 140.
Les trois planches ont un fond transparent. Les phases se lisent de gauche à droite.
Seuls les quartiers avec mission Suture comportent la planche shards.png.
""")
with ZipFile(opts.destination) as archive:
    assert archive.testzip() is None
    assert len(archive.namelist())==1863
    print(len(seen),'districts, 1861 PNGs, 4294 transparent frames OK')
