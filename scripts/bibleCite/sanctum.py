"""Reproduce the sanctum from vault completion through a checkpoint and a diadem."""
from pathlib import Path
from shutil import which
from urllib.parse import urlencode
import argparse
import json
import subprocess
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--output',type=Path)
parser.add_argument('--all',action='store_true')
args=parser.parse_args()
if args.output:args.output.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[2]
html=(root/'docs/bible/interieurs.html').read_bytes()
script="""
import {interiorFor} from './src/game/mosaicInterior.js';
import {interiorPlans} from './src/game/mosaicInteriorPlans.js';
import {descentRoute} from './scripts/fixtures/descentRoute.mjs';
import {sanctumRoute} from './scripts/fixtures/sanctumRoute.mjs';
console.log(JSON.stringify(Object.fromEntries(Object.keys(interiorPlans).map((w,j)=>{
 const r=interiorFor(w);
 return [w,[descentRoute(r),sanctumRoute(r,j%3,j%2===0)]];
}))));
"""
paths=json.loads(subprocess.check_output(['node','--input-type=module','-e',script],cwd=root))
assert len(paths)==525
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    def create(width,height):
        p=browser.new_page(offline=True,has_touch=True,viewport=dict(width=width,height=height))
        p.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack[:240],flush=True)))
        p.set_default_timeout(6000)
        p.route('http://localhost/interieurs.html*',lambda route:route.fulfill(content_type='text/html',body=html))
        return p
    base='http://localhost/interieurs.html'
    for width,height,lang,world in [(1280,800,'fr','Neon Requiem'),(390,844,'fr','Halo'),
                                    (320,620,'en','Aliens'),(844,390,'en','Mythos Primordia')]:
        p=create(width,height)
        p.goto(base+'?'+urlencode({'world':world,'depths':1,'lang':lang}))
        vault,orders=paths[world]
        p.evaluate("""async moves=>{
            for(const step of moves){
                document.querySelector('[data-depth-action='+step+']').click();await Promise.resolve();
            }
        }""",vault)
        p.locator('[data-depth-claim]').tap()
        p.locator('[data-sanctum-open]').tap()
        dialog=p.locator('dialog[open]')
        def shot(at):
            assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth+1')
            if args.output:p.screenshot(path=args.output/f'sanctum-{width}-{at}.png')
        expect(dialog).to_have_attribute('data-sanctum-turn','0')
        step='[data-sanctum-action='
        dialog.locator(step+'G]').tap()
        p.keyboard.press('p')
        p.keyboard.press('g')
        expect(dialog).to_have_attribute('data-sanctum-turn','1')
        p.keyboard.press('p')
        dialog.locator('[data-sanctum-undo]').tap()
        expect(dialog).to_have_attribute('data-sanctum-turn','0')
        seen=set()
        for turn,order in enumerate(orders):
            phase=dialog.get_attribute('data-sanctum')
            if phase not in seen:
                shot(phase)
                seen.add(phase)
            if turn==7:
                dialog.locator('[data-sanctum-pause]').tap()
                dialog.locator('[data-sanctum-camp]').tap()
                expect(dialog).to_have_count(0)
                p.locator(f'[data-depths="{world}"]').tap()
                p.locator('[data-sanctum-open]').tap()
                expect(dialog).to_have_attribute('data-sanctum-turn','7')
            if width==1280:
                p.keyboard.press(dict(U='ArrowUp',L='ArrowLeft',R='ArrowRight',D='ArrowDown').get(order,order.lower()))
            else:dialog.locator(step+order+']').tap()
        assert len(seen)==3
        dialog.locator('[data-sanctum-claim]').tap()
        crest=dialog.locator('[data-sanctum-wear]')
        expect(crest).to_contain_text('Retirer' if lang=='fr' else 'Remove')
        shot('win')
        crest.tap()
        expect(crest).to_contain_text('Porter' if lang=='fr' else 'Wear')
        crest.tap()
        dialog.locator('[data-sanctum-done]').tap()
        expect(dialog).to_have_count(0)
        print(width,lang,world,len(orders),'orders and checkpoint OK',flush=True)
        p.close()
    if args.all:
        # Cap retained canvas memory in long-running headless sessions.
        # Open each group of five catalogue pages via its direct URL.
        worldOrder=['Aliens','Mass Effect','Pingu','Naruto','Halo','Resident Evil','Buckethead','BioShock','The Matrix']
        worldOrder+= [w for w in paths if w not in worldOrder]
        seen=[]
        for offset in range(0,len(paths),45):
            p=create(1280,820)
            p.goto(base+'?'+urlencode({'world':worldOrder[offset],'sanctum':1}))
            p.locator('[data-sanctum-back]').click()
            batch=p.evaluate("""async paths=>{
            const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
            const el=s=>document.querySelector(s);
            const click=async attr=>{
                const b=el('[data-sanctum-'+attr+']');
                if(!b||b.disabled)throw Error('Missing '+attr);
                b.click();await Promise.resolve();
            };
            const cleared=[];
            while(true){
                for(const card of document.querySelectorAll('[data-sanctum-demo]')){
                    const world=card.dataset.sanctumDemo;
                    card.click();await tick();
                    for(const k of paths[world][1])await click('action='+k);
                    await click('claim');await click('done');
                    if(!card.textContent.includes('★'))throw Error(world);
                    cleared.push(world);
                }
                const next=el('.practice-pages button:last-child');
                if(next.disabled||cleared.length===45)break;
                next.click();await tick();
            }
            return cleared;
            }""",paths)
            seen.extend(batch)
            p.close()
            print(len(seen),'sanctums cleared in practice',flush=True)
        assert len(seen)==525 and set(seen)==paths.keys()
    assert not errors,errors[:5]
    browser.close()
