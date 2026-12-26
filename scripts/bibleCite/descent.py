"""Replay a descent per district, then check touch and pause in three small viewports."""
import json
from pathlib import Path
from shutil import which
import subprocess
import sys

from playwright.sync_api import sync_playwright, expect

repo = Path(__file__).resolve().parents[2]
html = (repo / 'docs/bible/interieurs.html').read_text(encoding='utf-8')
script = """
  import { descentRoute } from './scripts/fixtures/descentRoute.mjs';
  import { interiorFor } from './src/game/mosaicInterior.js';
  import { interiorPlans } from './src/game/mosaicInteriorPlans.js';
  console.log(JSON.stringify(Object.fromEntries(Object.keys(interiorPlans).map((w,i)=>
    [w,descentRoute(interiorFor(w),i%3,i%2===0)]))));
"""
routes = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=repo))
assert len(routes) == 525 and all(routes.values())

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    errors = []
    page = browser.new_page(offline=True, viewport=dict(width=1280, height=800), reduced_motion='reduce')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: errors.append(r.url))
    page.set_content(html)
    cleared = page.evaluate("""async paths => {
      const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      const select=s=>document.querySelector(s);
      let total=0;
      while(true){
        for(const card of document.querySelectorAll('[data-depths]')){
          const world=card.dataset.depths, moves=paths[world];
          const click=async selector=>{
            const button=select(selector);
            if(!button || button.disabled)throw Error(world+' unavailable '+selector);
            button.click();
            await Promise.resolve();
          };
          card.click();
          await tick();
          if(!select('dialog[open] [data-depth-undo]:disabled'))throw Error(world+' initial state');
          for(const step of moves)await click('[data-depth-action='+step+']');
          if(+select('dialog').dataset.depthTurn!==moves.length)throw Error(world+' turns');
          await click('[data-depth-claim]');
          await click('[data-depth-suit]');
          await click('[data-depth-suit]');
          await click('[data-depth-done]');
          if(!card.textContent.includes('★ '+moves.length) || select('dialog'))throw Error(world+' record');
          total++;
        }
        if(select('.practice-pages button:last-child').disabled)break;
        select('.practice-pages button:last-child').click();
        await tick();
      }
      return total;
    }""", routes)
    assert cleared == len(routes)
    print(cleared, 'districts cleared', flush=True)
    page.close()
    for width, height in [(320, 620), (390, 844), (844, 390)]:
        page = browser.new_page(offline=True, has_touch=True, viewport=dict(width=width, height=height),
                                reduced_motion='reduce')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('http://localhost/interieurs.html*', lambda r: r.fulfill(body=html, content_type='text/html'))
        page.goto('http://localhost/interieurs.html?world=Halo&depths=1')
        dialog = page.locator('dialog[open]')
        expect(dialog).to_be_visible()
        dialog.locator('[data-depth-action=W]').tap()
        dialog.locator('[data-depth-pause]').tap()
        page.keyboard.press('t')
        expect(dialog).to_have_attribute('data-depth-turn', '1')
        dialog.locator('[data-depth-pause]').tap()
        dialog.locator('[data-depth-undo]').tap()
        expect(dialog).to_have_attribute('data-depth-turn', '0')
        seen = set()
        for step in routes['Halo']:
            level = dialog.get_attribute('data-depth')
            if level not in seen:
                assert dialog.evaluate('d => d.scrollWidth <= d.clientWidth+1')
                if len(sys.argv) > 1:
                    page.screenshot(path=f'{sys.argv[1]}-{width}-{level}.png')
                seen.add(level)
            dialog.locator('[data-depth-action='+step+']').tap()
        dialog.locator('[data-depth-claim]').tap()
        expect(dialog.locator('[data-depth-suit]')).to_contain_text('Retirer')
        dialog.locator('[data-depth-done]').tap()
        expect(dialog).to_have_count(0)
        assert len(seen) == 3
        page.close()
    browser.close()
    assert not errors, errors[:4]
    print('Touch, undo, pause, vault and equipment OK')
