"""On the very first frame hold each atlas, then release the original images."""
import argparse
import base64
from pathlib import Path
from shutil import which
from urllib.parse import unquote,urlsplit
from playwright.sync_api import sync_playwright
from kartBrowserFixture import build_race_fixture, root

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--driver-assets',type=Path,default=root/'public')
parser.add_argument('--out',type=Path)
args=parser.parse_args()
public=args.driver_assets.resolve()
bundle=build_race_fixture()
if args.out:
    args.out.mkdir(exist_ok=True,parents=True)

def capture(name):
    if args.out:
        encoded=page.evaluate("screenCanvas.toDataURL('image/png').split(',')[1]")
        (args.out/(name+'.png')).write_bytes(base64.b64decode(encoded))

def real_file(route):
    path=(public/unquote(urlsplit(route.request.url).path).lstrip('/')).resolve()
    if path.is_relative_to(public) and path.is_file():
        route.fulfill(path=path)
    else:
        route.fulfill(status=404,body='')

with sync_playwright() as pw:
    chrome=pw.chromium.launch(executable_path=which('chromium'),
        args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=chrome.new_page(viewport=dict(width=800,height=450))
    faults=[]
    queue=[]
    page.on('pageerror',lambda e:faults.append(e.message))
    def route(req):
        path=urlsplit(req.request.url).path
        if path=='/':
            req.fulfill(content_type='text/html',body='<canvas width="800" height="450"></canvas>')
        elif path=='/fixture.js':
            req.fulfill(content_type='application/javascript; charset=utf-8',body=bundle)
        elif path.startswith('/sprites/'):
            if delay:
                queue.append(req)
            elif fail:
                req.fulfill(status=404,body='')
            else:
                real_file(req)
        else:
            req.fulfill(status=404,body='')
    delay=True
    fail=False
    page.route('**/*',route)
    page.goto('http://127.0.0.1/')
    page.add_script_tag(type='module',url='http://127.0.0.1/fixture.js')
    page.wait_for_function('!!window.Fixture')
    page.evaluate("""()=>{
      const {EngineRace,KartRenderer3D,getKartUniverseTrackId,equipCircuit}=Fixture;
      window.screenCanvas=document.querySelector('canvas');
      window.gl=screenCanvas.getContext('webgl',{preserveDrawingBuffer:true,alpha:false,antialias:true});
      const camera=()=>new KartRenderer3D(screenCanvas);
      window.launch=()=>{
        window.race=new EngineRace(960,540,()=>{},getKartUniverseTrackId('The Crownless Sea'));
        equipCircuit(race);
        race.time=1.5;
        Object.assign(document.documentElement.dataset,{gameQuality:'quality',gameSky:'cycle',
          gameWeather:'1',gameEdges:'0',gameMotion:'reduced',gameEffects:'15'});
        window.renderer=camera();
        window.photo=()=>{
          renderer.draw(race,0);
          const pixel=new Uint8Array(4);
          gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
          if(gl.getError())throw Error('WebGL error');
          return renderer.getTelemetry().drivers;
        };
      };
      launch();
    }""")
    first=page.evaluate("photo()")
    assert len(first)==4 and all(s['preview'] and s['status']=='loading' and not s['source'] for s in first),first
    assert not page.evaluate('renderer.getTelemetry().seatedPilots')
    capture('chargement')
    # The race also preloads shared road and effect sheets.
    assert len(queue)>=4,len(queue)
    print('PASS four pilots before any source decoded',flush=True)
    lost=page.evaluate("""()=>{
      window.lose=gl.getExtension('WEBGL_lose_context');
      if(!lose)return false;
      lose.loseContext();
      return true;
    }""")
    if lost:
        page.wait_for_function('renderer.contextLost')
        page.evaluate('lose.restoreContext()')
        page.wait_for_function('!renderer.contextLost')
        restored=page.evaluate('photo()')
        assert restored==first
    delay=False
    for request in queue:
        real_file(request)
    queue.clear()
    page.wait_for_function("renderer.getTelemetry().drivers.every(s=>s.status!=='loading')",timeout=60000)
    final=page.evaluate("photo()")
    assert [s['heroId'] for s in final]==[s['heroId'] for s in first]
    assert all(not s['preview'] and s['status']=='ready' and s['source'] for s in final),final
    seats=page.evaluate('renderer.getTelemetry().seatedPilots')
    # The right-hand driver is seen from the rear three-quarter angle.
    assert [s['heading'] for s in seats]==[0,7,0] and all(s['opacity']==1 for s in seats),seats
    assert {s['heroId'] for s in seats}==set(page.evaluate('race.opponents.map(c=>c.kartSpec.heroId)'))
    assert page.evaluate('renderer.pilotMeshes.size')==3
    capture('grille')
    page.evaluate("""()=>{
      window.fullGrid=screenCanvas.toDataURL();
      window.record=JSON.stringify([race.player,race.opponents,race.time]);
      document.documentElement.dataset.gameGridRivals='0';
      photo();
    }""")
    capture('portraits')
    assert not page.evaluate('renderer.getTelemetry().seatedPilots')
    assert page.evaluate("fullGrid!==screenCanvas.toDataURL()")
    page.evaluate("document.documentElement.dataset.gameGridRivals='1';photo()")
    assert page.evaluate("fullGrid===screenCanvas.toDataURL()")
    assert page.evaluate("record===JSON.stringify([race.player,race.opponents,race.time])")
    if lost:
        page.evaluate('lose.loseContext()')
        page.wait_for_function('renderer.contextLost')
        assert page.evaluate('renderer.pilotMeshes.size')==0
        page.evaluate('lose.restoreContext()')
        page.wait_for_function('!renderer.contextLost')
        page.evaluate('photo()')
        assert page.evaluate("renderer.getTelemetry().seatedPilots")==seats
        assert page.evaluate("fullGrid===screenCanvas.toDataURL()")
    print('PASS three original rival suits, equal after off/on and GPU recovery',flush=True)
    print('PASS four original sheets after delivery, context loss',lost,flush=True)
    page.evaluate('renderer.dispose()')
    count=page.evaluate("""()=>{
      const {KART_ROSTER,seatedDriver,loadingSuit}=Fixture;
      const result={drivers:0,angles:0,closed:0};
      const images=new Map(),cache=new Map();
      const test={driverBusts:cache,driverImages:images,
        getCharacterImage(db,src){if(!db.has(src))db.set(src,{complete:false});return null;},
        getCharacterDriverBust(){throw Error('unresolved');}};
      for(const spec of KART_ROSTER){
        if(!loadingSuit(spec)){result.closed++;continue;}
        result.drivers++;
        images.clear();
        for(let angle=0;angle<8;angle++){
          const seat=seatedDriver(test,document,{},spec,angle);
          if(!seat?.helmet||seat.width!==176||seat.height!==164)throw Error(spec.heroId);
          const ctx=seat.image.getContext('2d');
          const data=ctx.getImageData(0,0,seat.width,seat.height).data;
          let lit=0;
          for(let n=3;n<data.length;n+=4)if(data[n]>32)lit++;
          if(lit<300||cache.size>64)throw Error('invalid pose');
          result.angles++;
        }
        for(const entry of images.values())entry.complete=true;
        if(seatedDriver(test,document,{},spec,0))throw Error('failed sources');
      }
      return result;
    }""")
    assert count==dict(drivers=81,angles=648,closed=1831),count
    print('PASS 2D temporary angles and final missing policy',count,flush=True)
    fail=True
    delay=True
    first=page.evaluate('launch();photo()')
    assert all(s['preview'] for s in first),first
    delay=False
    for request in queue:
        request.fulfill(status=404,body='')
    page.wait_for_function("renderer.getTelemetry().drivers.every(s=>s.status!=='loading')",timeout=60000)
    empty=page.evaluate('photo()')
    assert not page.evaluate('renderer.getTelemetry().seatedPilots')
    assert all(s['status']=='missing' and not s['preview'] and not s['source'] for s in empty),empty
    page.evaluate('renderer.dispose()')
    assert not faults, faults[:2]
    print('PASS missing sources clear temporary textures')
    chrome.close()
