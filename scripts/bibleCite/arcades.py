"""Walk the arcades in the guide, and optionally from one real district door to the other."""
import argparse
import json
from pathlib import Path
from shutil import which
import subprocess
from urllib.parse import urlencode,urlsplit
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser()
parser.add_argument('--url',help='Local city-extinction.html fixture')
parser.add_argument('--guide',type=Path,default=root/'docs/bible/interieurs.html')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.url and urlsplit(opts.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Use a local fixture')
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
script="""
import {arcadePlan} from './src/game/mosaicArcades.js';
import {interiorFor} from './src/game/mosaicInterior.js';
import {arcadeRoute} from './scripts/fixtures/arcadeRoute.mjs';
import {getUniverseHubId} from './src/game/mosaicHubId.js';
const list=['Halo','Naruto','Neon Requiem','Resident Evil'];
console.log(JSON.stringify(Object.fromEntries(list.map(w=>{
  const plan=arcadePlan(interiorFor(w));
  return [w,{id:getUniverseHubId(w),end:plan.end,paths:[0,1].map(wing=>arcadeRoute(plan,wing))}];
}))));
"""
paths=json.loads(subprocess.check_output(['node','--input-type=module','-e',script],cwd=root))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    def scenario(world,wing,width,height,lang,city=False):
        mobile=width<600
        p=browser.new_page(viewport=dict(width=width,height=height),offline=not city,has_touch=mobile,reduced_motion='reduce')
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(45000 if city else 8000)
        data=paths[world]
        def press(sel):
            el=p.locator(sel)
            el.tap() if mobile else el.click()
        def shot(name):
            if name in ['arrival','shop','exit']:
                # Detect camera crop or stale transparent rows under the actor.
                assert p.locator('.arc-scene canvas').first.evaluate('''c=>{
                    const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
                    for(let i=3;i<pixels.length;i+=4)if(pixels[i]!==255)return false;
                    return true;
                }'''),(world,name)
            if opts.output:p.screenshot(path=opts.output/f'{"city" if city else "practice"}-{width}-{name}.png',
                style='.combat-qa-toolbar{visibility:hidden!important}')
        if city:
            origin=urlsplit(opts.url).netloc
            p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==origin else r.abort())
            p.add_init_script('''{
                const raf=window.requestAnimationFrame.bind(window);
                let clock=performance.now(),last;
                window.requestAnimationFrame=f=>raf(t=>{
                    if(t!==last){clock+=50;last=t;}
                    f(clock);
                });
            }''')
            p.goto(opts.url+'?'+urlencode(dict(mode='city',lang=lang,catalog='full',district=world)),wait_until='domcontentloaded')
            p.wait_for_function('id=>__sceneQA.saved?.districtId===id && __sceneQA.snapshot()?.t>12',arg=data['id'])
            if mobile:press('button.mosaic-compass')
            else:p.keyboard.press('m')
            press(f'[data-arcade-walk="{wing}"]')
            p.wait_for_function("""wing=>{
                const {trialRun:r,destination,player}=__sceneQA.state();
                if(!r?.arcade || r.site.wing!==wing || destination)return false;
                const p=r.trial.points[1];
                return Math.hypot(p.x-player.x,p.y-player.y)<3;
            }""",arg=wing)
            dest=p.evaluate('__sceneQA.state().trialRun.exit')
            if mobile:press('.mosaic-world-controls button:last-child')
            else:p.keyboard.press('e')
        else:
            base='http://localhost/interieurs.html'
            p.route(base+'*',lambda r:r.fulfill(content_type='text/html',body=opts.guide.read_bytes()))
            p.goto(base+'?'+urlencode(dict(world=world,arcades=wing+1,lang=lang)))
        dialog=p.locator('dialog[data-arcade]')
        try:
            expect(dialog).to_be_visible(timeout=10000)
            expect(dialog).to_have_attribute('data-arcade-pos',str(data['end'][wing]))
            assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            shot('arrival')
            press('[data-arcade-go]')
            p.wait_for_function("document.querySelector('[data-arcade-turn]').dataset.arcadeTurn>1")
            press('[data-arcade-pause]')
            old=dialog.get_attribute('data-arcade-turn')
            p.keyboard.press('r')
            p.wait_for_timeout(240)
            expect(dialog).to_have_attribute('data-arcade-turn',old)
            press('[data-arcade-pause]')
            press('[data-arcade-reset]')
            moves=data['paths'][wing]
            for i,k in enumerate(moves):
                if mobile:press('[data-arcade-go]' if k=='E' else f'[data-arcade-key="{k}"]')
                else:p.keyboard.press({'U':'ArrowUp','D':'ArrowDown','L':'ArrowLeft','R':'ArrowRight','W':'t','E':'e'}[k])
                if k=='E' and i==moves.index('E'):shot('shop')
            expect(dialog).to_have_attribute('data-arcade-turn',str(len(moves)))
            expect(dialog).to_have_attribute('data-arcade-pos',str(data['end'][1-wing]))
            expect(dialog).to_have_attribute('data-arcade-glass','7')
            expect(dialog).to_have_attribute('data-arcade-sold','3')
            shot('exit')
            press('[data-arcade-go]')
            expect(dialog).to_have_count(0)
            if city:
                p.wait_for_function("""([id,w,end])=>{
                    const s=__sceneQA.characterMissions,r=__sceneQA.state();
                    return s?.cityArcades?.[id]?.[w]?.gold && s.cityOutfit.pennant.id===id &&
                      !r.trialRun && !s.districtTrials?.[id] && Math.hypot(r.player.x-end.x,r.player.y-end.y)<3;
                }""",arg=[data['id'],wing,dest])
                shot('door')
            else:
                button=f'[data-arcade-demo="{world}"][data-arcade-side="{wing}"]'
                expect(p.locator(button)).to_contain_text('★★')
                press(button)
                equip=p.locator('[data-arcade-equip]')
                expect(equip).to_have_attribute('aria-pressed','true')
                press('[data-arcade-equip]')
                expect(equip).to_have_attribute('aria-pressed','false')
                press('[data-arcade-back]')
            assert not errors,errors[:4]
            print(world,wing,width,'City' if city else 'Guide',len(moves),'moves, gold OK',flush=True)
        except Exception:
            shot('failed')
            print(errors,p.locator('body').inner_text()[:460],flush=True)
            raise
        finally:p.close()
    scenario('Neon Requiem',0,1280,860,'fr')
    scenario('Resident Evil',1,320,620,'en')
    if opts.url:
        scenario('Halo',0,1280,800,'fr',True)
        scenario('Naruto',1,390,844,'en',True)
    browser.close()
