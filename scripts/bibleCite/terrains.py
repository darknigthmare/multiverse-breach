"""Verify the standalone atlas, rendered geometry, floor filters and marker links."""
from pathlib import Path
from shutil import which
import sys

from playwright.sync_api import sync_playwright, expect

path = Path(__file__).resolve().parents[2] / 'docs/bible/terrains.html'
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    for width, height in [(1370, 980), (390, 844), (320, 620)]:
        page = browser.new_page(offline=True, viewport=dict(width=width, height=height))
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text[:180]) if m.type == 'error' else None)
        page.route('http://localhost/terrains.html*',lambda r:r.fulfill(body=path.read_bytes(),content_type='text/html'))
        page.goto('http://localhost/terrains.html?world=Halo')
        assert not errors, errors[:4]
        expect(page.locator('#world')).to_have_value('Halo')
        expect(page.locator('#world option')).to_have_count(525)
        page.locator('#mission').select_option('3')
        page.locator('#runes button').first.click()
        page.locator('#runes [data-linked=true]').click()
        expect(page.locator('#outcome')).to_contain_text('Liaison gagnée')
        if len(sys.argv)>1:
            page.screenshot(path=f'{sys.argv[1]}-{width}.png',full_page=True)
        page.locator('#language').click()
        page.locator('#search').fill('&&&&')
        expect(page.locator('#none')).to_be_visible()
        page.locator('#search').fill('the thing')
        page.locator('#world').select_option('The Thing')
        page.reload()
        expect(page.locator('#world')).to_have_value('The Thing')
        page.locator('#prev').click()
        page.locator('#next').click()
        expect(page.locator('#world')).to_have_value('The Thing')
        page.locator('#language').click()
        if width==1370:
            checks = page.evaluate("""() => {
              const changed=el=>el.dispatchEvent(new Event('change'));
              let floors=0;
              const world=document.getElementById('world');
              for(const option of world.options){
                world.value=option.value;
                changed(world);
                const layer=document.getElementById('layer');
                const mode=document.getElementById('mission');
                for(const floor of layer.options){
                  layer.value=floor.value;
                  changed(layer);
                  if(!document.querySelector('#tactics svg rect'))throw Error(world.value+' layer');
                  floors++;
                }
                for(let m=0;m<4;m++){
                  mode.value=String(m);
                  changed(mode);
                  if(!document.querySelector('#fps svg rect'))throw Error(world.value+' walls');
                }
                if(document.querySelectorAll('svg').length!==5 || !document.querySelector('#melee svg rect') || !document.querySelector('#duel svg path') || !document.querySelector('#kart polygon') ||
                  document.querySelectorAll('#runes button').length!==3 ||
                  new URL(document.getElementById('depth').href).searchParams.get('world')!==option.value)throw Error(world.value);
              }
              return [world.options.length,floors];
            }""")
            print('Worlds, board projections', checks, flush=True)
        else:
            for world in ['The Thing','Neon Requiem','Halo','Nexus de Convergence']:
                page.locator('#world').select_option(world)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), world
        page.close()
        assert not errors, errors[:6]
    browser.close()
    print('Atlas offline, links, search, FR/EN and marker preview OK')
