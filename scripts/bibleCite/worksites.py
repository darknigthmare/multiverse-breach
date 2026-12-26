"""Play local workshops in the portable City guide and optionally the real City fixture."""
import argparse
import json
from pathlib import Path
from shutil import which
import subprocess
from urllib.parse import urlencode,urlsplit
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',help='Full URL of the city-extinction.html fixture')
parser.add_argument('--output',type=Path)
parser.add_argument('--all',action='store_true',help='Play both ranks of every workshop')
args=parser.parse_args()
if args.output:args.output.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[2]
html=(root/'docs/bible/interieurs.html').read_bytes()
script="""
import {interiorFor} from './src/game/mosaicInterior.js';
import {interiorPlans} from './src/game/mosaicInteriorPlans.js';
import {worksiteFor} from './src/game/mosaicWorksites.js';
import {worksiteRoute} from './scripts/fixtures/worksiteRoute.mjs';
import {getUniverseHubId} from './src/game/mosaicHubId.js';
console.log(JSON.stringify(Object.fromEntries(Object.keys(interiorPlans).map(w=>[w,{
  id:getUniverseHubId(w),
  routes:[0,1].map(wing=>{
    const site=worksiteFor(interiorFor(w),wing);
    return [worksiteRoute(site),worksiteRoute(site,true)];
  })}]))));
"""
paths=json.loads(subprocess.check_output(['node','--input-type=module','-e',script],cwd=root))
assert len(paths)==525
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    base='http://localhost/interieurs.html'
    def create(width,height,city):
        p=browser.new_page(offline=not city,has_touch=width<1000,viewport=dict(width=width,height=height),reduced_motion='reduce')
        p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack[:240],flush=True)))
        p.set_default_timeout(45000 if city else 7000)
        if city:
            p.add_init_script('''{
                const raf=window.requestAnimationFrame.bind(window);
                let clock=performance.now(),last;
                window.requestAnimationFrame=f=>raf(t=>{
                    if(t!==last){clock+=50;last=t;}
                    f(clock);
                });
            }''')
            origin=urlsplit(args.url).netloc
            p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==origin else r.abort())
        else:
            p.route(base+'*',lambda r:r.fulfill(content_type='text/html',body=html))
        return p
    def scenario(world,wing,width,height,lang,city=False):
        p=create(width,height,city)
        mobile=width<1000
        def press(el):
            el.tap() if mobile else el.click()
        def shot(at):
            if args.output:
                p.screenshot(path=args.output/f'{"city" if city else "practice"}-{width}-{at}.png',
                             style='.combat-qa-toolbar{visibility:hidden!important}')
        district=paths[world]['id']
        if city:
            p.goto(args.url+'?'+urlencode(dict(mode='city',lang=lang,catalog='full',district=world)),wait_until='domcontentloaded')
            p.wait_for_function('id=>__sceneQA.saved?.districtId===id && __sceneQA.snapshot()?.t>12',arg=district)
            if mobile:press(p.locator('button.mosaic-compass'))
            else:p.keyboard.press('m')
            plan=p.locator('.mosaic-district-map')
            door=plan.locator(f'[data-worksite-walk="{wing}"]')
            expect(door).to_be_visible()
            assert plan.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            door.scroll_into_view_if_needed()
            shot('map')
            press(door)
            expect(plan).to_be_hidden()
            p.wait_for_function("""wing=>{
                const {trialRun:r,destination,player}=__sceneQA.state();
                if(!r || r.site?.wing!==wing || destination)return false;
                const p=r.trial.points[1];
                return Math.hypot(p.x-player.x,p.y-player.y)<3;
            }""",arg=wing)
            shot('arrival')
            if mobile:press(p.locator('.mosaic-world-controls button').last)
            else:p.keyboard.press('e')
        else:p.goto(base+'?'+urlencode({'world':world,'wing':wing+1,'lang':lang}))
        dialog=p.locator('dialog[data-worksite][open]')
        expect(dialog).to_be_visible()
        expect(p.locator('[data-worksite-rank="1"]')).to_be_disabled()
        def move(key):
            btn=p.locator(f'[data-worksite-move="{key}"]')
            expect(btn).to_be_enabled()
            if mobile:press(btn)
            else:p.keyboard.press(dict(U='ArrowUp',L='ArrowLeft',R='ArrowRight',D='ArrowDown').get(key,key))
        for rank,route in enumerate(paths[world]['routes'][wing]):
            if rank:press(p.locator('[data-worksite-next]'))
            expect(dialog).to_have_attribute('data-worksite-turn','0')
            assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            shot(rank)
            move(route[0])
            press(p.locator('[data-worksite-pause]'))
            p.keyboard.press('r')
            expect(dialog).to_have_attribute('data-worksite-turn','1')
            press(p.locator('[data-worksite-pause]'))
            press(p.locator('[data-worksite-undo]'))
            expect(dialog).to_have_attribute('data-worksite-turn','0')
            for key in route:move(key)
            expect(dialog).to_have_attribute('data-worksite-turn',str(len(route)))
            press(p.locator('[data-worksite-claim]'))
            expect(p.locator('[data-worksite-done]')).to_be_visible()
        pin=p.locator('[data-worksite-wear]')
        press(pin)
        expect(pin).to_have_attribute('aria-pressed','true')
        shot('pin')
        press(p.locator('[data-worksite-done]'))
        expect(dialog).to_have_count(0)
        if city:
            assert p.evaluate("""([id,w])=>{
              const s=__sceneQA.characterMissions;
              return s.cityWorksites[id][w].master && s.cityOutfit.brooch.id===id &&
                !s.districtTrials?.[id] && !__sceneQA.state().trialRun;
            }""",[district,wing])
            if mobile:press(p.locator('button.mosaic-compass'))
            else:p.keyboard.press('m')
            details=p.locator('.mosaic-atlas-index')
            if not details.evaluate('el=>el.open'):press(details.locator('summary'))
            filters=details.locator('.mosaic-atlas-filters select')
            filters.select_option('pins')
            expect(details.locator('[data-wing-total]')).to_contain_text('1/1050')
            earned=details.locator(f'[data-atlas-district="{district}"] [data-wing-label="{wing}"]')
            expect(earned).to_contain_text('★★')
            earned.scroll_into_view_if_needed()
            assert plan.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            shot('atlas')
            filters.select_option('masterWings')
            expect(details.locator('[data-wing-label]')).to_have_count(0)
            filters.select_option('services')
            details.locator('.mosaic-atlas-filters input').fill(world)
            expect(details.locator(f'[data-atlas-district="{district}"] [data-wing-label="{1-wing}"]')).to_have_count(1)
            expect(earned).to_have_count(0)
        print(world,wing,width,'City' if city else 'practice','both ranks and pin OK',flush=True)
        p.close()
    if args.url:
        scenario('Halo',1,1280,800,'fr',True)
        scenario('Naruto',0,390,844,'en',True)
    scenario('Neon Requiem',0,1280,800,'fr')
    scenario('Halo',1,390,844,'fr')
    scenario('Naruto',0,320,620,'en')
    scenario('Resident Evil',1,844,390,'en')
    if args.all:
        # Keep a bounded number of canvases alive in small CI environments.
        worlds=['Aliens','Mass Effect','Pingu','Naruto','Halo','Resident Evil','Buckethead','BioShock','The Matrix']
        worlds+=[w for w in paths if w not in worlds]
        visited=[]
        for offset in range(0,len(paths),45):
            p=create(1280,820,False)
            p.goto(base+'?'+urlencode({'world':worlds[offset],'wing':1}))
            p.locator('[data-worksite-leave]').click()
            batch=p.evaluate("""async paths=>{
                const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
                const el=s=>document.querySelector(s);
                const click=async attr=>{
                    const b=el('[data-worksite-'+attr+']');
                    if(!b||b.disabled)throw Error('Missing '+attr);
                    b.click();await Promise.resolve();
                };
                const cleared=[];
                while(true){
                    for(const card of document.querySelectorAll('[data-worksite-demo]')){
                        const {worksiteDemo:world,wing}=card.dataset;
                        card.click();await tick();
                        for(const [rank,moves] of paths[world].routes[wing].entries()){
                            if(rank)await click('next');
                            for(const key of moves)await click('move="'+key+'"');
                            await click('claim');
                        }
                        await click('wear');await click('done');
                        if(!card.textContent.includes('★★'))throw Error(world);
                        cleared.push(world+' #'+wing);
                    }
                    const next=el('.practice-pages button:last-child');
                    if(next.disabled||cleared.length===90)break;
                    next.click();await tick();
                }
                return cleared;
            }""",paths)
            visited.extend(batch)
            p.close()
            print(len(visited),'workshops, both ranks',flush=True)
        assert len(visited)==len(set(visited))==1050
    assert not errors,errors[:5]
    browser.close()
