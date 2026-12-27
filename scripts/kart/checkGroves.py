"""Check the six independent retro roadside cutouts of each district."""
import argparse
from base64 import b64decode
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile, ZIP_DEFLATED
from kartBrowserFixture import build_race_fixture
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
parser.add_argument('--archive',type=Path)
args=parser.parse_args()
script=build_race_fixture()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(viewport={'width':960,'height':540})
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.route('**/*',lambda route:route.fulfill(content_type='text/html',body='<html></html>'))
    p.route('**/fixture.js',lambda route:route.fulfill(content_type='application/javascript; charset=utf-8',body=script))
    p.goto('http://127.0.0.1/')
    p.add_script_tag(type='module',url='http://127.0.0.1/fixture.js')
    worlds=p.evaluate("""() => {
      const {getKartUniverseTracks,courseArt}=Fixture;
      const tracks=Object.values(getKartUniverseTracks());
      const c=document.createElement('canvas'),g=c.getContext('2d');
      c.width=960;c.height=984;g.fillStyle='#061425';g.fillRect(0,0,c.width,c.height);
      const seen=new Set(),png=c=>c.toDataURL().split(',')[1];
      window.check=(index,save)=>{
        const t=tracks[index],sheet=courseArt.courseGrove(t),kind=courseArt.groveKind(t);
        const bitmap=sheet.getContext('2d').getImageData(0,0,768,512).data;
        const hash=new Set();
        for(let i=0;i<6;i++){
          let value=31,count=0,base=0;
          for(let y=0;y<256;y++)for(let x=0;x<256;x++){
            const start=4*(Math.floor(i/3)*256*768+y*768+i%3*256+x);
            if(!bitmap[start+3])continue;
            if(x<3||x>252||y<3||y>252)throw Error('Clipped '+t.universe+' / '+[x,y]);
            const rgb=(bitmap[start]<<16)+(bitmap[start+1]<<8)+bitmap[start+2];
            base=Math.max(base,y);
            value=Math.imul(value^(rgb+x+y*256),16777619)>>>0;
            count++;
          }
          if(count<560||base<229)throw Error('Missing ground contact '+t.universe+' #'+i+' / '+[count,base]);
          hash.add(value);
        }
        if(hash.size!==6)throw Error('Repeated sprite on '+t.universe);
        if(!seen.has(kind)){
          const x=seen.size%4*240,y=Math.floor(seen.size/4)*328;
          g.fillStyle=seen.size%2?'#203746':'#1c344c';g.fillRect(x+4,y+4,232,320);
          g.drawImage(sheet,0,0,256,256,x+18,y+13,204,204);
          for(let j=0;j<3;j++)g.drawImage(sheet,j*256,256,256,256,x+13+j*72,y+219,70,70);
          g.fillStyle='#ffeca5';g.textAlign='center';g.font='600 17px sans-serif';g.fillText(kind,x+120,y+312);
          seen.add(kind);
        }
        return {kind,key:[...hash].join('/'),png:save?png(sheet):''};
      };
      window.contact=()=>png(c);
      return tracks.map(t=>[t.universe,t.id]);
    }""")
    seen=set()
    kinds=set()
    rows={}
    out=ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else None
    for j,(world,identifier) in enumerate(worlds):
        data=p.evaluate('([idx,save])=>check(idx,save)',[j,bool(out)])
        kind=data['kind']
        kinds.add(kind)
        seen.add(data['key'])
        name=f"{kind}/{j+1:03d}.png"
        rows[world]={'file':name,'course':identifier,'kind':kind}
        if out:
            out.writestr(name,b64decode(data['png']))
        if (j+1)%100==0:print(j+1,'courses checked',flush=True)
    if args.out:
        args.out.mkdir(exist_ok=True,parents=True)
        (args.out/'abords.png').write_bytes(b64decode(p.evaluate('contact()')))
    if out:
        out.writestr('index.json',json.dumps(rows,ensure_ascii=False,indent=2))
        out.writestr('LIRE.txt',"""Multiverse Breach · Bord des pistes
Les 525 planches RGBA mesurent 768 × 512 pixels. Six variantes de 256 × 256
sur 3 colonnes et 2 rangées. Point d’appui au sol (128, 244).
Chaque image utilise les volumes du circuit et la projection rétro. Les ombres
portées au sol sont calculées dans le jeu et restent indépendantes du sprite.
L’index associe chaque univers et chaque identifiant de piste au fichier PNG.
""")
        out.close()
        with ZipFile(args.archive) as z:
            assert z.testzip() is None and len(z.namelist())==527
    assert len(rows)==len(seen)==525 and len(kinds)==12 and not errors,(len(rows),len(seen),kinds,errors)
    print(len(seen),'distinct sheets /',len(rows)*6,'cutouts /',len(kinds),'families / no clipping')
    browser.close()
