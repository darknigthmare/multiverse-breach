"""Offline inspection with the same Canvas layers as the City and no asset server."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright,expect

html = (Path(__file__).parents[2] / 'docs/bible/cite.html').read_text(encoding='utf-8')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    p = browser.new_page(offline=True, viewport={'width':1366,'height':920})
    errors = []
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('request',lambda r: errors.append(r.url))
    p.set_content(html)
    assert not errors, errors
    expect(p.locator('#places a')).to_have_count(525)
    expect(p.locator('#type option')).to_have_count(25)
    expect(p.locator('#world')).to_have_text('Halo')
    p.screenshot(path='/tmp/land-guide.png')
    for w in [1366,390,320]:
        p.set_viewport_size({'width':w,'height':820})
        p.locator('#search').fill('raccoon')
        p.locator('#search').press('Enter')
        expect(p.locator('#name')).to_have_text('Raccoon City')
        p.locator('#to').select_option('1')
        expect(p.locator('#route')).to_contain_text('unités')
        p.locator('#course').click()
        expect(p.locator('#route')).to_contain_text('cinq étapes')
        p.locator('#open').click()
        expect(p.locator('#route')).to_contain_text('cinq étapes')
        expect(p.locator('#open')).to_have_attribute('aria-pressed','true')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        p.locator('#zoom').click()
        assert p.evaluate("document.getElementById('field').scrollWidth===1920")
        p.locator('#zoom').click()
        p.get_by_role('link', name='Viridienne',exact=True).click()
        expect(p.locator('#world')).to_have_text('Viridienne Ultime')
        expect(p.locator('#open')).to_have_attribute('aria-pressed','false')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if w==390:
            p.screenshot(path='/tmp/land-guide-390.png', full_page=True)
    assert not errors, errors
    print('3 viewport checks, 525 districts, links, zoom, detours and gate controls OK',flush=True)
    # Force every district through the actual drawing and route handlers.
    total = p.evaluate("""() => {
      const byId = id => document.getElementById(id);
      const canvas = byId('plan'), ctx = canvas.getContext('2d');
      const samples = new Set(), titles = new Set();
      const links = Array.from(byId('places').children);
      for(const a of links) {
        history.replaceState(null,'',a.hash);
        window.onhashchange();
        if(byId('world').textContent !== a.firstChild.textContent) throw Error(a.hash);
        const to=byId('to');
        to.value='0';
        to.onchange({target:to});
        if(!byId('route').textContent.includes('unités')) throw Error(a.hash+' no path');
        byId('course').click();
        if(!byId('route').textContent.includes('cinq étapes')) throw Error(a.hash+' no crossing');
        byId('course').click();
        const thumb = document.createElement('canvas');
        thumb.width=96;thumb.height=59;
        thumb.getContext('2d').drawImage(canvas,0,0,96,59);
        samples.add(thumb.toDataURL());
        titles.add(byId('name').textContent);
        if(ctx.getImageData(960,590,1,1).data[3]!==255) throw Error(a.hash+' alpha');
      }
      return [links.length,samples.size,titles.size];
    }""")
    print('Rendered districts, distinct previews and names',total,flush=True)
    assert total == [525,525,525] and not errors, errors
    browser.close()
