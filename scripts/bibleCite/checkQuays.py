"""Light, focus, camera, movement and exports of the offline streets."""
from pathlib import Path
from urllib.parse import urlencode
import argparse, json, subprocess
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path,default=Path('/tmp/mb-quays'))
parser.add_argument('--guide',type=Path,default=root/'docs/bible/interieurs.html')
args=parser.parse_args()
args.out.mkdir(parents=True,exist_ok=True)
data=subprocess.check_output(['node','--input-type=module','-e',"""
import {interiorFor} from './src/game/mosaicInterior.js';
import {arcadePlan} from './src/game/mosaicArcades.js';
import {lanesFor,laneTile,lanePath,enterLanes} from './src/game/mosaicLanes.js';
import {laneWorks} from './src/game/mosaicLanesStories.js';
import {route} from './scripts/fixtures/mosaicLaneRoute.mjs';
import {tramLine} from './src/game/mosaicLaneTransit.js';
const lanes={},styles={},paths={};
for(const world of Object.keys(laneWorks)){
  const p=lanesFor(arcadePlan(interiorFor(world)));
  const line=tramLine(p);
  lanes[world]={world,runs:[route(p,0,1),route(p,1,2)],service:line.trips[0].code};
  const b=p.buildings[1];
  paths[world]=lanePath(p,enterLanes(p,3),laneTile(b.x,b.y-4));
  styles[p.biome]??=world;
}
console.log(JSON.stringify({lanes,styles,paths}));
"""],text=True,cwd=root)
meta=json.loads(data)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=browser.new_page(viewport={'width':1360,'height':830},has_touch=True,reduced_motion='reduce')
    p.set_default_timeout(4300)
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.route('**/*',lambda r:r.fulfill(path=args.guide.resolve(),content_type='text/html; charset=utf-8'))
    p.add_init_script('localStorage.setItem("mb-bible-venelles-1",'+json.dumps(json.dumps(meta['lanes']))+')')
    scene=p.locator('.lane-scene')
    fabric=p.locator('[data-lane-map]')
    def pixels():
        return fabric.evaluate("""b=>{
          const c=b.getContext('2d'),v=c.getImageData(0,0,b.width,b.height).data;
          let total=0,r=0;
          for(let j=0;j<v.length;j+=32) {
            total+=v[j]+v[j+1]+v[j+2];
            if(v[j+3]===255)r++;
          }
          if(r*32<v.length-32)throw Error('floor not opaque');
          return total;
        }""")
    def capture(name):
        p.screenshot(path=args.out/(name+'.png'))
    for i,world in enumerate(meta['lanes']):
        p.goto('http://127.0.0.1/interieurs.html?'+urlencode(dict(world=world,arcades=1,venelles=1)))
        expect(scene).to_have_attribute('data-lane-traffic','true')
        expect(scene).to_have_attribute('data-lane-sky','1')
        expect(scene).to_have_attribute('data-lane-effects','15')
        new=pixels()
        p.locator('[data-lane-cinema]').tap()
        expect(scene).to_have_attribute('data-lane-effects','0')
        assert pixels()!=new,world
        if i in (0,1,4,8,12,14,23):
            capture(f'{i:02}-standard')
        p.locator('[data-lane-cinema]').tap()
        assert pixels()==new,world
        values=[new]
        for j,name in enumerate(['jour','soir','nuit','aube']):
            if j:
                p.locator('[data-lane-hour]').tap()
                expect(scene).to_have_attribute('data-lane-sky',str((1+j)%4))
                values.append(pixels())
            if i in (0,1,4,8,12,14,23):
                capture(f'{i:02}-'+name)
        assert len(set(values))==4,(world,values)
        p.locator('[data-lane-hour]').tap()
        assert pixels()==new
        if i==1:
            for d in meta['paths'][world]:
                p.keyboard.press(dict(U='ArrowUp',L='ArrowLeft',R='ArrowRight',D='ArrowDown')[d])
            p.locator('[data-lane-zoom]').tap()
            capture('passage')
            p.emulate_media(reduced_motion='no-preference')
            p.wait_for_timeout(175)
            a=pixels()
            p.wait_for_timeout(151)
            assert a!=pixels()
            p.emulate_media(reduced_motion='reduce')
            p.wait_for_timeout(150)
            a=pixels()
            p.wait_for_timeout(100)
            assert a==pixels()
    assert not errors,errors
    print(len(meta['lanes']),'clock, weather, shuttle and four-phase checks passed',len(meta['styles']),'biomes')
    browser.close()
