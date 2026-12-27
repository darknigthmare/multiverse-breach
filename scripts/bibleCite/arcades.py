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
parser.add_argument('--roofs',action='store_true',help='Collect the three rooftop lanterns before the street delivery')
parser.add_argument('--station',action='store_true',help='Ride the shuttle, recover the fuse and restore power before delivery')
parser.add_argument('--scenic',action='store_true',help='Pilot the panoramic shuttle before restoring power')
parser.add_argument('--court',action='store_true',help='Awaken the atrium and use its cross-shop shortcut before the station')
parser.add_argument('--gallery',action='store_true',help='Fill an order upstairs before taking the shuttle')
parser.add_argument('--url',help='Local city-extinction.html fixture')
parser.add_argument('--guide',type=Path,default=root/'docs/bible/interieurs.html')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.gallery:opts.court=True
if opts.scenic or opts.court:opts.station=True
if opts.url and urlsplit(opts.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Use a local fixture')
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
script="""
import {arcadePlan} from './src/game/mosaicArcades.js';
import {interiorFor} from './src/game/mosaicInterior.js';
import {arcadeRoofRoute} from './scripts/fixtures/arcadeRoofRoute.mjs';
import {arcadeStationRoute} from './scripts/fixtures/arcadeStationRoute.mjs';
import {arcadeRoute} from './scripts/fixtures/arcadeRoute.mjs';
import {getUniverseHubId} from './src/game/mosaicHubId.js';
const scenic=process.argv[1]==='scenic',court=process.argv[2]==='court',gallery=process.argv[3]==='gallery';
const list=['Halo','Naruto','Neon Requiem','Resident Evil'];
console.log(JSON.stringify(Object.fromEntries(list.map(w=>{
  const plan=arcadePlan(interiorFor(w));
  return [w,{id:getUniverseHubId(w),end:plan.end,station:[0,1].map(wing=>arcadeStationRoute(plan,wing,false,scenic,court,gallery)),full:[0,1].map(wing=>arcadeStationRoute(plan,wing,true,scenic,court,gallery)),roofs:[0,1].map(wing=>arcadeRoofRoute(plan,wing)),paths:[0,1].map(wing=>arcadeRoute(plan,wing))}];
}))));
"""
paths=json.loads(subprocess.check_output(['node','--input-type=module','-e',script,'scenic' if opts.scenic else 'direct','court' if opts.court else 'street','gallery' if opts.gallery else 'ground'],cwd=root))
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
            if name in ['gallery','workbench','filled','atrium','first','glass','arrival','shop','exit','top','talk','relay','beacon','back','hall','down','departure','cab','vista','ride','tool','repair','up','leave']:
                # Detect camera crop or stale transparent rows under the actor.
                assert p.locator('.arc-scene canvas, .arc-ride canvas').first.evaluate('''c=>{
                    const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
                    for(let i=3;i<pixels.length;i+=4)if(pixels[i]!==255)return false;
                    return true;
                }'''),(world,name)
            if name in ['gallery','workbench','filled','atrium','first','glass','arrival','top','talk','beacon','exit','hall','departure','cab','vista','ride','repair'] and mobile:
                # The guide and all directional controls remain visible together.
                assert dialog.evaluate('''d=>{
                    const bounds=d.getBoundingClientRect();
                    const top=d.querySelector('.arc-scene,.arc-ride').getBoundingClientRect().top;
                    const keys=d.querySelector('.arc-keys,.arc-cabin .arc-footer').getBoundingClientRect();
                    return top>=bounds.top-1 && keys.bottom<=bounds.bottom+1;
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
            if opts.station:
                # A guided trip must reach an attendant as their shift changes.
                station_button=p.locator('[data-arcade-key="N"]')
                press('[data-arcade-key="N"]')
                expect(station_button).to_have_attribute('data-ready','true',timeout=12000)
                press('[data-arcade-key="N"]')
                expect(dialog).to_have_attribute('data-arcade-floor','hall')
                press('[data-arcade-go]')
                expect(p.locator('[data-arcade-go]')).to_contain_text(' · E',timeout=12000)
                press('[data-arcade-go]')
                expect(dialog).to_have_attribute('data-arcade-pass','true')
                press('[data-arcade-pause]')
                old=dialog.get_attribute('data-arcade-turn')
                for k in ['n','h','g','1','t']:p.keyboard.press(k)
                expect(dialog).to_have_attribute('data-arcade-turn',old)
                press('[data-arcade-pause]')
                press('[data-arcade-reset]')
                expect(dialog).to_have_attribute('data-arcade-pass','false')
            roof=data['roofs'][wing] if opts.roofs else None
            if roof:
                # The stair guide must stop in the correct shop. The next
                # action changes floors at exactly the same tile.
                press('[data-arcade-key="H"]')
                stair=p.locator('[data-arcade-key="H"]')
                expect(stair).to_have_attribute('data-ready','true')
                at=dialog.get_attribute('data-arcade-pos')
                press('[data-arcade-key="H"]')
                expect(dialog).to_have_attribute('data-arcade-floor','roof')
                expect(dialog).to_have_attribute('data-arcade-pos',at)
                assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
                main=p.locator('[data-arcade-go]')
                if ' · E' not in main.inner_text():press('[data-arcade-go]')
                expect(main).to_contain_text(' · E')
                press('[data-arcade-go]')
                expect(dialog).not_to_have_attribute('data-arcade-lights','0')
                press('[data-arcade-reset]')
                expect(dialog).to_have_attribute('data-arcade-floor','street')
                expect(dialog).to_have_attribute('data-arcade-lights','0')
            station=data['full' if roof else 'station'][wing] if opts.station else None
            route=station or roof
            moves=route['moves'] if route else data['paths'][wing]
            milestones={v:k for k,v in route['milestones'].items()} if route else {}
            for i,k in enumerate(moves):
                if mobile:press('[data-arcade-go]' if k=='E' else f'[data-arcade-key="{k}"]')
                else:p.keyboard.press({'U':'ArrowUp','D':'ArrowDown','L':'ArrowLeft','R':'ArrowRight','W':'t','E':'e','H':'h','N':'n','B':'b','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6'}[k])
                if i+1 in milestones:
                    mark=milestones[i+1]
                    floor='gallery' if mark in ['gallery','order','workbench','prepared','filled'] else 'court' if mark in ['atrium','first','glass','stairs'] else 'street' if mark in ['back','leave','crossing'] else 'hall' if mark in ['hall','ticket','up'] else 'platform' if mark in ['down','departure','cab','vista','ride','tool','repair'] else 'roof'
                    expect(dialog).to_have_attribute('data-arcade-floor',floor)
                    if mark=='workbench':
                        expect(dialog).to_have_attribute('data-arcade-favor','2')
                        expect(p.locator('.arc-supplies button')).to_have_count(3)
                        wrong=int(moves[i+1])%3+1
                        press(f'[data-arcade-key="{wrong}"]')
                        expect(dialog).to_have_attribute('data-arcade-turn',str(i+1))
                    if mark=='filled':expect(dialog).to_have_attribute('data-arcade-favor','4')
                    if mark in ['atrium','gallery']:
                        press('[data-arcade-pause]')
                        for cmd in ['b','ArrowUp','t']:p.keyboard.press(cmd)
                        expect(dialog).to_have_attribute('data-arcade-turn',str(i+1))
                        press('[data-arcade-pause]')
                    if mark=='glass':
                        expect(dialog).to_have_attribute('data-arcade-overture','true')
                        expect(p.locator('[data-arcade-door]')).to_have_count(3)
                    if mark in ['cab','vista']:
                        expect(dialog).to_have_attribute('data-arcade-cab','0' if mark=='cab' else '7')
                        press('[data-arcade-pause]')
                        for cmd in ['c','ArrowRight','ArrowLeft']:p.keyboard.press(cmd)
                        expect(dialog).to_have_attribute('data-arcade-turn',str(i+1))
                        press('[data-arcade-pause]')
                    if opts.scenic and mark=='ride':
                        expect(dialog).to_have_attribute('data-arcade-scenic','true')
                    if mark=='ticket':expect(dialog).to_have_attribute('data-arcade-pass','true')
                    if mark=='repair':expect(dialog).to_have_attribute('data-arcade-repaired','true')
                    if mark=='beacon':
                        expect(dialog).to_have_attribute('data-arcade-lights','7')
                        expect(dialog).to_have_attribute('data-arcade-beacon','true')
                    shot(mark)
                if k=='E' and i==moves.index('E',roof['milestones']['back'] if roof else 0):shot('shop')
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
                if roof:
                    assert p.evaluate('([id,w])=>__sceneQA.characterMissions.cityArcades[id][w].beacon',[data['id'],wing])==moves
                if station:
                    assert p.evaluate('([id,w])=>__sceneQA.characterMissions.cityArcades[id][w].station',[data['id'],wing])==moves
                if opts.scenic:
                    assert p.evaluate('([id,w])=>__sceneQA.characterMissions.cityArcades[id][w].scenic',[data['id'],wing])==moves
                if opts.court:
                    assert p.evaluate('([id,w])=>__sceneQA.characterMissions.cityArcades[id][w].overture',[data['id'],wing])==moves
                if opts.gallery:
                    assert p.evaluate('([id,w])=>__sceneQA.characterMissions.cityArcades[id][w].favor',[data['id'],wing])==moves
                shot('door')
            else:
                button=f'[data-arcade-demo="{world}"][data-arcade-side="{wing}"]'
                expect(p.locator(button)).to_contain_text('★★')
                if roof:expect(p.locator(button)).to_contain_text('✦')
                if station:expect(p.locator(button)).to_contain_text('⚡')
                if opts.gallery:expect(p.locator(button)).to_contain_text('◉')
                if opts.court:expect(p.locator(button)).to_contain_text('♢')
                if opts.scenic:expect(p.locator(button)).to_contain_text('◈')
                press(button)
                equip=p.locator('[data-arcade-equip]')
                expect(equip).to_have_attribute('aria-pressed','true')
                press('[data-arcade-equip]')
                expect(equip).to_have_attribute('aria-pressed','false')
                press('[data-arcade-back]')
            assert not errors,errors[:4]
            print(world,wing,width,'City' if city else 'Guide',len(moves),'moves, gold OK','rooftop star OK' if roof else '', 'station OK' if station else '', 'panorama OK' if opts.scenic else '', 'atrium OK' if opts.court else '', 'gallery OK' if opts.gallery else '',flush=True)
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
