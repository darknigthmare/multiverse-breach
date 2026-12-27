"""Verify the district gantries, transparent foot and all three starting lamps."""
import argparse
from base64 import b64decode
import hashlib
import json
from pathlib import Path
from shutil import which
from zipfile import ZipFile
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
      const {getKartUniverseTracks,courseArt,originalHorizons}=Fixture;
      const tracks=Object.values(getKartUniverseTracks());
      const c=document.createElement('canvas'),g=c.getContext('2d');
      c.width=1280;c.height=1248;g.fillStyle='#061425';g.fillRect(0,0,c.width,c.height);
      const png=c=>c.toDataURL().split(',')[1];
      const key=Object.keys(originalHorizons);
      window.check=(index)=>{
        const t=tracks[index],sheet=courseArt.courseGate(t);
        const bitmap=sheet.getContext('2d').getImageData(0,0,960,576).data;
        let lo=960,hi=0,top=576,bottom=0,n=0;
        for(let i=3;i<bitmap.length;i+=4){
          if(bitmap[i]<8)continue;
          const x=(i>>2)%960,y=Math.floor(i/3840);
          lo=Math.min(lo,x);hi=Math.max(hi,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
          if(x>274&&x<686&&y>=340)throw Error('Course obstructed '+t.universe);
          n++;
        }
        if(lo<8||hi>951||top<20||bottom!==542||n<31000)
          throw Error(JSON.stringify([t.universe,lo,hi,top,bottom,n]));
        const samples=(surface)=>{
          const pen=surface.getContext('2d');
          return [-1,0,1].map(s=>Array.from(pen.getImageData(480+Math.round(s*11*4.85),300,1,1).data));
        };
        if(!samples(sheet).every(([r,g,b,a])=>g>r&&b>r&&a===255))throw Error('No green signal');
        const i=key.indexOf(t.universe);
        if(i>=0){
          const x=(i%4)*320,y=Math.floor(i/4)*208;
          g.drawImage(sheet,x+6,y+4,308,185);
          g.fillStyle='#cfebef';g.font='600 13px system-ui';g.textAlign='center';
          g.fillText(t.universe,x+160,y+200,302);
          const expected=[1,2,3];
          for(let j=0;j<3;j++){
            const seq=samples(courseArt.courseGate(t,[2.55,1.34,.9][j]));
            if(seq.filter(([r,g])=>r>g).length!==expected[j])throw Error('Wrong order '+t.universe);
          }
        }
        return {png:png(sheet),extent:[lo,top,hi,bottom]};
      };
      window.contact=()=>png(c);
      return tracks.map(t=>[t.universe,t.id]);
    }""")
    records,seen={},set()
    archive=ZipFile(args.archive,'x') if args.archive else None
    try:
        for i,(world,identifier) in enumerate(worlds):
            row=p.evaluate('i=>check(i)',i)
            png=b64decode(row['png'])
            digest=hashlib.sha256(png).hexdigest()
            assert digest not in seen,world
            seen.add(digest)
            name=f'{i+1:03}.png'
            records[world]=dict(file=name,id=identifier,extent=row['extent'])
            if archive:archive.writestr(name,png)
            if (i+1)%100==0:print(i+1,'courses checked',flush=True)
        assert not errors,errors[:3]
        assert len(records)==len(seen)==525
        if args.out:
            args.out.mkdir(exist_ok=True,parents=True)
            (args.out/'portiques.png').write_bytes(b64decode(p.evaluate('contact()')))
        if archive:
            archive.writestr('index.json',json.dumps(records,ensure_ascii=False,indent=2))
            archive.writestr('LIRE.txt',"""Multiverse Breach · Portiques de départ
Chaque fichier PNG transparent mesure 960 × 576 pixels et représente un portique du jeu au moment précis du départ turbo. Le point (480, 543) marque le milieu de la ligne. Les feux sont à 50 unités au-dessus du sol. Une unité vaut 4,85 pixels.
L’index donne les limites visibles de l’entrée de chaque univers. Les formes sont empruntées aux monuments et aux vitraux de la Cité-Mosaïque. L’école de pilotage permet de vérifier en course les différents états du signal.
""")
    finally:
        if archive:archive.close()
    if args.archive:
        with ZipFile(args.archive) as z:
            assert not z.testzip() and len(z.namelist())==527
    print(len(seen),'distinct gates, zero clipped crossings')
    browser.close()
