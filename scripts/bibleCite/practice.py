"""Play every offline interior through its React controls, without touching saves."""
import json
from pathlib import Path
from shutil import which
import subprocess

from playwright.sync_api import sync_playwright, expect

repo = Path(__file__).resolve().parents[2]
html = (repo / 'docs/bible/interieurs.html').read_text(encoding='utf-8')
script = """
  import { findInteriorRoute } from './scripts/fixtures/mosaicInteriorRoute.mjs';
  import { interiorFor } from './src/game/mosaicInterior.js';
  import { interiorPlans } from './src/game/mosaicInteriorPlans.js';
  console.log(JSON.stringify(Object.fromEntries(
    Object.keys(interiorPlans).map(name=>[name,findInteriorRoute(interiorFor(name))])
  )));
"""
routes = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', script], cwd=repo))
assert len(routes) == 525 and all(routes.values())

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    errors = []
    for width, height in [(320, 620), (390, 844), (844, 390), (1280, 790)]:
        page = browser.new_page(offline=True, viewport=dict(width=width, height=height),
                                has_touch=width < 900, reduced_motion='reduce')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: errors.append(r.url))
        page.set_content(html)
        expect(page.locator('[data-world]')).to_have_count(9)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        if width < 900:
            page.locator('.practice-top button').tap()
            page.locator('select').select_option('outage')
            page.locator('input').fill('evidence room')
            page.locator('[data-world="Resident Evil"]').tap()
            dialog = page.locator('dialog[open]')
            expect(dialog).to_be_visible()
            assert dialog.evaluate('d => d.scrollWidth <= d.clientWidth+1 && d.scrollHeight <= d.clientHeight+1')
            page.locator('[data-move=U]').tap()
            expect(dialog).to_have_attribute('data-turn', '1')
            page.locator('[data-room-op=undo]').tap()
            expect(dialog).to_have_attribute('data-turn', '0')
            page.locator('[data-room-op=leave]').tap()
            expect(dialog).to_have_count(0)
            page.close()
            continue
        # Page through the library, driving the same buttons as the touch
        # controls. The solver runs outside the game and sends moves only.
        cleared = page.evaluate("""async paths => {
          const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve));
          const select=s=>document.querySelector(s);
          let total=0;
          while(true){
            const cards=[...document.querySelectorAll('[data-world]')];
            for(const card of cards){
              const world=card.dataset.world, path=paths[world];
              if(!path)throw Error(world+' missing route');
              card.click();
              await tick();
              for(const move of path){
                const button=select('[data-move='+move+']');
                if(!button || button.disabled)throw Error(world+' stopped at '+select('dialog').dataset.turn);
                button.click();
                await Promise.resolve();
              }
              await tick();
              if(+select('dialog').dataset.turn!==path.length)throw Error(world+' turns');
              const exit=select('[data-room-op=exit]');
              if(!exit)throw Error(world+' exit unavailable');
              exit.click();
              await tick();
              if(!card.textContent.includes('✓ '+path.length+' tours') || select('dialog'))throw Error(world+' record');
              total++;
            }
            if(select('.practice-pages button:last-child').disabled)break;
            select('.practice-pages button:last-child').click();
            await tick();
          }
          return total;
        }""", routes)
        assert cleared == len(routes)
        expect(page.locator('.practice-count b')).to_have_text('525 / 525')
        page.reload()
        page.set_content(html)
        expect(page.locator('.practice-count b')).to_have_text('0 / 525')
        page.close()
    # Open a room from the actual atlas using only the two local files.
    page = browser.new_page(offline=True, viewport=dict(width=390, height=844))
    page.on('pageerror', lambda e: errors.append(str(e)))
    # Serve both documents from memory. Managed browsers can disable file URLs.
    page.route('http://localhost/cite.html*', lambda r: r.fulfill(
        body=(repo / 'docs/bible/cite.html').read_text(encoding='utf-8'), content_type='text/html'))
    page.route('http://localhost/interieurs.html*', lambda r: r.fulfill(body=html, content_type='text/html'))
    page.goto('http://localhost/cite.html#universe-mass-effect')
    expect(page.locator('#practice')).to_have_attribute('href', 'interieurs.html?world=Mass%20Effect')
    page.locator('#practice').click()
    expect(page.locator('dialog[open]')).to_have_attribute('data-interior', 'ascent')
    page.locator('[data-room-op=leave]').click()
    expect(page.locator('[data-world="Mass Effect"]')).to_be_visible()
    page.close()
    assert not errors, errors[:5]
    print(len(routes), 'rooms,', sum(map(len, routes.values())), 'turns, no network requests')
    browser.close()
