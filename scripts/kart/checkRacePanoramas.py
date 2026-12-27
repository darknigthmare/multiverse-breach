"""Check camera continuity in Chromium and export the original transparent race panoramas."""
from base64 import b64decode
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import argparse
import json
from shutil import which
from playwright.sync_api import sync_playwright
from kartBrowserFixture import build_race_fixture

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--shots',type=Path)
parser.add_argument('--archive',type=Path)
parser.add_argument('--all',action='store_true',help='Scan all 525 strips, including visitor events')
args=parser.parse_args()
if args.shots:
    args.shots.mkdir(exist_ok=True,parents=True)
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
      const {getKartUniverseTracks,getKartTrackEnvironment,paintRacePanorama,originalHorizons,EngineRace}=Fixture;
      const tracks=Object.values(getKartUniverseTracks());
      const canvas=document.createElement('canvas'),out=document.createElement('canvas');
      canvas.width=2048;canvas.height=256;out.width=960;out.height=540;
      const g=canvas.getContext('2d',{willReadFrequently:true}),ctx=out.getContext('2d');
      const png=c=>c.toDataURL().split(',')[1];
      window.check=(index,exports)=>{
        const track=tracks[index],env=getKartTrackEnvironment(track);
        const shots={};
        const render=layer=>{
          g.clearRect(0,0,2048,256);
          paintRacePanorama(g,track,env,layer);
          const data=g.getImageData(0,0,2048,256).data;
          let count=0,xmin=2048,ymin=256,xmax=0,ymax=0,hash=1;
          for(let offset=3;offset<data.length;offset+=4){
            if(!data[offset])continue;
            const x=(offset>>>2)%2048,y=offset>>>13;
            count++;hash=Math.imul(hash^(offset+data[offset]),31)>>>0;
            xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);
            ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
          }
          if(count<1400||count>=490000)throw Error('Incorrect layer '+track.universe+' / '+layer+' / '+count);
          if(layer==='monument' && (!xmin||!ymin||xmax===2047||ymax===255))
            throw Error('Clipped artwork '+track.universe+' / '+[xmin,ymin,xmax,ymax].join());
          if(exports)shots[layer]=png(canvas);
          return hash;
        };
        const hash=render('all');
        if(exports)for(const layer of ['clouds','beacons','monument'])render(layer);
        return {hash,shots};
      };
      window.view2D=index=>{
        const track=tracks[index];
        const e=new EngineRace(960,540,()=>{},track.id,{},null,null,{scouting:true});
        const draw=angle=>{
          e.player.angle=angle;
          e.drawUniverseRaceBackdrop(ctx,getKartTrackEnvironment(e.track));
          return png(out);
        };
        const a=draw(e.gridHeading);
        if(!e.panorama2D||draw(e.gridHeading+2*Math.PI)!==a||draw(e.gridHeading+Math.PI)===a)
          throw Error('Unexpected azimuth '+track.universe);
        return a;
      };
      return tracks.map(t=>[t.universe,originalHorizons[t.universe]?.key]);
    }""")
    assert len(worlds)==525
    seen=set()
    out=ZipFile(args.archive,'x',compression=ZIP_DEFLATED,compresslevel=2) if args.archive else None
    if out:
        out.writestr('index.json',json.dumps({w:k for w,k in worlds if k},ensure_ascii=False,indent=2))
        out.writestr('LIRE.txt',"""Multiverse Breach · Couronne des circuits
Ces calques transparents sont posés sur le ciel de la course, derrière le relief en trois dimensions.
Chaque calque mesure 2 048 × 256 pixels. La moitié de la largeur correspond à l’axe de départ.
Superposez clouds, beacons et monument dans cet ordre. Le fichier all contient le résultat.
La bande s’enroule sur 360 degrés. Le moteur double la résolution verticale avant la projection.
""")
    for j,(world,key) in enumerate(worlds):
        if not (key or args.all):
            continue
        result=p.evaluate('([index,local])=>check(index,local)',[j,bool(key)])
        assert result['hash'] not in seen,world
        seen.add(result['hash'])
        if key:
            if out:
                for k,v in result['shots'].items():
                    out.writestr(key+'/'+k+'.png',b64decode(v))
            data=p.evaluate('view2D',j)
            if args.shots and key in ['tide','nexus','bank','barque','parade','rental']:
                (args.shots/f'{key}-fond-2d.png').write_bytes(b64decode(data))
            print(world,'complete turn, 4 RGBA strips',flush=True)
        if len(seen)%100==0:print(len(seen),'checked',flush=True)
    if out:
        out.close()
        with ZipFile(args.archive) as z:
            assert len(z.namelist())==98 and z.testzip() is None
    assert not errors,errors[:2]
    print('Distinct panoramas',len(seen))
    browser.close()
