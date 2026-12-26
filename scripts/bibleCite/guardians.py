"""Exercise both duels and all three purchases at each offline counter."""
import json
from pathlib import Path
from shutil import which
import subprocess

from playwright.sync_api import sync_playwright, expect

repo = Path(__file__).resolve().parents[2]
html = (repo / 'docs/bible/interieurs.html').read_text(encoding='utf-8')
script = """
  import { findGuardianRoute } from './scripts/fixtures/mosaicGuardianRoute.mjs';
  import { interiorFor } from './src/game/mosaicInterior.js';
  import { interiorPlans } from './src/game/mosaicInteriorPlans.js';
  console.log(JSON.stringify(Object.fromEntries(Object.keys(interiorPlans).map(name=>{
    const room=interiorFor(name);
    return [name,[findGuardianRoute(room),findGuardianRoute(room,true,'spark')]];
  }))));
"""
routes = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=repo))
assert len(routes) == 525 and all(all(pair) for pair in routes.values())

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
        for(const card of document.querySelectorAll('[data-keeper]')){
          const world=card.dataset.keeper, pair=paths[world];
          const click=async selector=>{
            const button=select(selector);
            if(!button || button.disabled)throw Error(world+' unavailable '+selector);
            button.click();
            await Promise.resolve();
          };
          const checkMoney=n=>{
            if(!select('[data-mc-coins="'+n+'"]'))throw Error(world+' expected '+n+' coins');
          };
          card.click();
          await tick();
          if(!select('dialog[open] [data-mc-start=expert]:disabled'))throw Error(world+' lock');
          for(const [i,moves] of pair.entries()){
            await click(i?'[data-mc-talk=tactic]':'[data-mc-talk=memory]');
            await click(i?'[data-mc-start=expert]':'[data-mc-start=normal]');
            await tick();
            for(const step of moves)await click('[data-mc-move='+step+']');
            if(+select('dialog').dataset.round!==moves.length)throw Error(world+' turns');
            await click('[data-mc-claim]');
            checkMoney(i?6:7);
            for(const slot of i?['orbit']:['scarf','coat']){
              await click('[data-mc-preview='+slot+']');
              await click('[data-mc-buy='+slot+']');
            }
            checkMoney(i?0:3);
            await click('[data-mc-meet]');
            await tick();
          }
          await click('[data-mc-back]');
          if(!card.textContent.includes('★★') || select('dialog'))throw Error(world+' record');
          total++;
        }
        if(select('.practice-pages button:last-child').disabled)break;
        select('.practice-pages button:last-child').click();
        await tick();
      }
      return total;
    }""", routes)
    assert cleared == len(routes)
    page.close()
    # Direct links must also work in the touch layout, without a game save.
    for width, height in [(320, 620), (390, 844), (844, 390)]:
        page = browser.new_page(offline=True, has_touch=True, viewport=dict(width=width, height=height),
                                reduced_motion='reduce')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('http://localhost/interieurs.html*', lambda r: r.fulfill(body=html, content_type='text/html'))
        page.goto('http://localhost/interieurs.html?world=Halo&counter=1')
        dialog = page.locator('dialog[open]')
        expect(dialog).to_be_visible()
        assert dialog.evaluate('d => d.scrollWidth <= d.clientWidth+1')
        dialog.locator('[data-mc-start=normal]').tap()
        dialog.locator('[data-mc-move=U]').tap()
        expect(dialog).to_have_attribute('data-round', '1')
        dialog.locator('[data-mc-undo]').tap()
        expect(dialog).to_have_attribute('data-round', '0')
        dialog.locator('[data-mc-pause]').tap()
        page.keyboard.press('ArrowUp')
        expect(dialog).to_have_attribute('data-round', '0')
        dialog.locator('[data-mc-pause]').tap()
        dialog.locator('[data-mc-back]').tap()
        dialog.locator('[data-mc-back]').tap()
        expect(dialog).to_have_count(0)
        expect(page.locator('[data-keeper=Halo]')).not_to_contain_text('★')
        page.close()
    assert not errors, errors[:5]
    print(cleared, 'counters,', cleared*2, 'wins,', cleared*3, 'purchases,',
          sum(len(s) for pair in routes.values() for s in pair), 'turns, no network requests')
    browser.close()
