"""Drive the booklet with real orders and check purchases across reloads."""
from pathlib import Path
from shutil import which
import json
import subprocess
import sys
from playwright.sync_api import sync_playwright,expect

repo=Path(__file__).resolve().parents[2]
html=(repo/'docs/bible/veilleurs.html').read_bytes()
paths=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {watchRoute} from './scripts/fixtures/watchRoute.mjs';
import {watchPlan} from './src/game/watchCampaign.js';
import {interiorPlans} from './src/game/mosaicInteriorPlans.js';
console.log(JSON.stringify(Object.fromEntries(Object.keys(interiorPlans).map((w,i)=>
 [w,[watchRoute(watchPlan(w),0,null,i%3,true),watchRoute(watchPlan(w),1,null,i%3,false)]]))));
"""], cwd=repo))
assert len(paths)==525
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for width,height,lang in [(390,844,'fr'),(1280,790,'fr'),(320,620,'en'),(844,390,'en')]:
        p=browser.new_page(offline=True,has_touch=True,viewport=dict(width=width,height=height))
        p.on('pageerror',lambda e: (print(e.stack,flush=True),errors.append(str(e))))
        p.set_default_timeout(6000)
        p.route('http://localhost/veilleurs.html*',lambda r:r.fulfill(body=html,content_type='text/html'))
        p.goto(f'http://localhost/veilleurs.html?world=Halo&lang={lang}')
        expect(p.locator('[data-watch-world]')).to_have_value('Halo')
        def shot(name):
            if len(sys.argv)>1:
                p.screenshot(path=f'{sys.argv[1]}-{width}-{name}.png')
            assert p.locator('dialog').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
        shot('lobby')
        p.locator('[data-watch-route="0"]').tap()
        p.keyboard.press('p')
        expect(p.locator('[data-watch-order]')).to_have_count(0)
        p.keyboard.press('p')
        p.keyboard.press('1')
        p.keyboard.press('a')
        p.locator('[data-watch-undo]').tap()
        expect(p.locator('[data-watch-undo]')).to_be_disabled()
        shot('field')
        for action,k in paths['Halo'][0]:
            if k is not None:p.locator(f'[data-watch-marker="{k}"]').tap()
            p.locator(f'[data-watch-order={action}]').tap()
        p.locator('[data-watch-claim]').tap()
        shot('result')
        p.locator('[data-watch-home]').tap()
        piece=p.locator('[data-watch-slot="1"]')
        piece.tap()
        piece.tap()
        p.reload()
        expect(piece).to_have_attribute('aria-pressed','true')
        piece.tap()
        print(width,'touch, undo, victory, purchase and reload',flush=True)
        # Keep access to the second reward as the district drops out of Unfinished.
        p.locator('.wc-search select').first.select_option('open')
        p.locator('[data-watch-route="1"]').tap()
        for action,k in paths['Halo'][1]:
            if k is not None:p.locator(f'[data-watch-marker="{k}"]').tap()
            p.locator(f'[data-watch-order={action}]').tap()
        p.locator('[data-watch-claim]').tap()
        p.locator('[data-watch-home]').tap()
        expect(p.locator('[data-watch-world]')).to_have_value('Halo')
        expect(p.locator('[data-watch-slot="0"]')).to_be_enabled()
        if width==1280:
            # Reload between batches to cap graphics memory on small CI machines
            # and check persisted route totals on the next visit.
            checks=0
            for offset in range(0,len(paths),75):
                subset=dict(list(paths.items())[offset:offset+75])
                p.reload()
                expect(p.locator('[data-watch-world]')).to_be_visible()
                checks+=p.evaluate("""async paths=>{
              const el=s=>document.querySelector(s);
              const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
              const click=async attr=>{
                const b=el('[data-watch-'+attr+']');
                if(!b||b.disabled)throw Error(attr+' not playable on '+el('dialog').innerText.slice(0,200));
                b.click();await Promise.resolve();
              };
              let worlds=0;
              for(const [world,routes] of Object.entries(paths)){
                const d=el('[data-watch-world]');
                d.value=world;d.dispatchEvent(new Event('change',{bubbles:true}));await tick();
                for(const [i,orders] of routes.entries()){
                  await click('route="'+i+'"');
                  for(const [action,k] of orders){
                    if(k!==null)await click('marker="'+k+'"');
                    await click('order='+action);
                  }
                  await click('claim');await click('home');await tick();
                  if(!el('[data-watch-route="'+i+'"]').textContent.includes('★'))throw Error(world);
                }
                worlds++;
              }
              return worlds;
                }""",subset)
                print(checks,'districts played',flush=True)
            p.reload()
            expect(p.locator('.wc-row b').first).to_contain_text('1050/1050')
            assert checks==525
            print('Both branches of 525 watch missions cleared',flush=True)
        p.close()
    assert not errors,errors[:4]
    browser.close()
