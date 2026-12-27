"""Real roster, independent equipment slots, and the offline costume workshop."""
import argparse
from pathlib import Path
from shutil import which

from playwright.sync_api import expect, sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:5173')
parser.add_argument('--output', type=Path)
parser.add_argument('--guide', type=Path, default=Path('docs/bible/costumes.html'))
args = parser.parse_args()
if args.output:
    args.output.mkdir(exist_ok=True, parents=True)
errors = []


def screenshot(locator, name):
    if args.output:
        locator.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        locator.screenshot(path=args.output / (name + '.png'))


def verify_roster(browser, hero, width, lang):
    page = browser.new_page(viewport=dict(width=width, height=920), has_touch=True, reduced_motion='reduce')
    page.on('pageerror', lambda e: errors.append(e.stack[:300]))
    page.set_default_timeout(35000)
    print(hero, 'loading roster', flush=True)
    page.goto(args.url.rstrip('/') + '/scripts/fixtures/hub-workspaces.html?tab=roster&trim=expedition&level=5&palette='
              + hero + '&lang=' + lang, wait_until='domcontentloaded')
    print(hero, 'roster loaded', flush=True)
    detail = page.locator('details[data-hero="' + hero + '"]')
    detail.locator('summary').first.tap()
    detail.locator('.character-wardrobe summary').first.tap()
    card = detail.locator('.character-wardrobe__card').filter(has=page.locator('img[src*="/veille/"]'))
    before = page.evaluate('window.__hubQA.model')
    card.scroll_into_view_if_needed()
    card.locator('img').evaluate('async e=>{await e.decode(); if(e.naturalWidth!==240) throw Error(e.src)}')
    button = card.locator('button').last
    button.tap()
    expect(button).to_have_attribute('aria-pressed', 'true')
    screenshot(card, hero + '-watch')
    room = detail.locator('.gear-bench')
    room.locator('summary').tap()
    beacon, wake = [room.locator('[data-slot=' + key + ']') for key in ('beacon', 'wake')]
    read = lambda: page.evaluate('id=>window.__hubQA.model.heroSkins[id]', hero)
    outfit = 'nexus-outfit-v1:watch-' + hero
    assert read() == outfit
    # Locked samples remain previews. Only the expedition right is in the inventory.
    beacon.locator('select').select_option(index=3)
    expect(beacon.locator('.gear-apply')).to_have_count(0)
    assert read() == outfit
    for slot, i in [(beacon, 4), (wake, 2)]:
        slot.locator('select').select_option(index=i)
        slot.locator('.gear-apply').tap()
        expect(slot.locator('button')).to_have_count(1)
    assert ':inlay-expedition' in read() and ':inlay-cross' in read() and outfit in read()
    palette = detail.locator('.palette-wardrobe')
    palette.locator('[data-palette="enamel-v1:cobalt"]').tap()
    palette.locator('.palette-wardrobe__apply button').tap()
    page.wait_for_function("id=>window.__hubQA.model.heroPalettes[id]==='enamel-v1:cobalt'", arg=hero)
    page.wait_for_function("""() => {
      const canvas=document.querySelector('.gear-bench canvas');
      if(!canvas)return false;
      const ctx=canvas.getContext('2d');
      const count=(x,y,w,h)=>ctx.getImageData(x,y,w,h).data.filter((v,i)=>i%4===3 && v>0).length;
      return count(12,21,32,32)>130 && count(21,160,20,20)>20 && count(56,44,74,100)>600;
    }""")
    assert room.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    screenshot(room, hero + '-accessories')
    # A new outfit does not clear either accessory. Removing the last piece
    # restores the native scalar ID for an old save reader.
    base = detail.locator('.character-wardrobe__card').filter(has=page.locator('img[src*="/tides/"]'))
    base.locator('button').last.tap()
    assert ':inlay-expedition' in read() and ':inlay-cross' in read() and ':tides-' in read()
    beacon.locator('button').tap()
    assert ':inlay-expedition' not in read() and ':inlay-cross' in read()
    wake.locator('button').tap()
    assert read() == 'nexus-outfit-v1:tides-' + hero
    after = page.evaluate('window.__hubQA.model')
    for key in before.keys() - {'heroPalettes', 'heroSkins'}:
        assert before[key] == after[key], key
    assert not errors, errors[:2]
    page.close()
    print(hero, lang, width, 'equipment and palette OK', flush=True)


def verify_guide(browser):
    page = browser.new_page(offline=True, viewport=dict(width=360, height=940))
    page.on('pageerror', lambda e: errors.append(e.stack[:300]))
    page.route('http://localhost/costumes.html*',
               lambda r: r.fulfill(body=args.guide.read_bytes(), content_type='text/html'))
    for hero in ['neris_vale', 'oryn_pell', 'sio_lume', 'bramm_treize']:
        page.goto('http://localhost/costumes.html#' + hero)
        choice = page.locator('#field-fit option[value="watch"]')
        if hero == 'bramm_treize':
            expect(choice).to_have_count(0)
            break
        expect(choice).to_have_count(1)
        page.locator('#field-fit').select_option('watch')
        with page.expect_download() as downloaded:
            page.locator('#field-download').click()
        assert downloaded.value.suggested_filename == hero + '-veille.svg'
        assert downloaded.value.path().read_bytes() == Path('public/visuals/nexus/veille/' + hero + '.svg').read_bytes()
        panel = page.locator('#accessories')
        for index, filename in enumerate(['balise', 'sillage']):
            panel.locator('select').nth(index).select_option(index=3 + index)
            with page.expect_download() as downloaded:
                panel.locator('button').nth(index).click()
            assert downloaded.value.suggested_filename.startswith(hero + '-' + filename)
            png = downloaded.value.path().read_bytes()
            assert png.startswith(b'\x89PNG')
            assert int.from_bytes(png[16:20], 'big') == 4 * (108 if index else 40)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
        if hero == 'sio_lume':
            screenshot(page.locator('#tides'), 'guide-watch')
            screenshot(panel, 'guide-accessories')
    assert not errors, errors[:2]
    page.close()
    print('Offline SVG plates and separate PNG sheets OK', flush=True)


def verify_patrol(browser, hero, width, reduced=False, series='patrol'):
    page = browser.new_page(viewport=dict(width=width, height=920), has_touch=True,
                            reduced_motion='reduce' if reduced else 'no-preference')
    page.on('pageerror', lambda e: errors.append(e.stack[:300]))
    page.set_default_timeout(45000)
    page.goto(args.url.rstrip('/') + '/scripts/fixtures/hub-workspaces.html?tab=roster&level=5&palette='
              + hero + '&lang=fr', wait_until='domcontentloaded')
    detail = page.locator('details[data-hero="' + hero + '"]')
    detail.locator('summary').first.tap()
    detail.locator('.character-wardrobe summary').first.tap()
    card = detail.locator('.character-wardrobe__card').filter(has=page.locator('.'+series+'-preview'))
    card.scroll_into_view_if_needed()
    card.locator('img').last.evaluate('async e=>{await e.decode(); if(!e.naturalWidth) throw Error(e.src)}')
    button = card.locator('button').last
    button.tap()
    expect(button).to_have_attribute('aria-pressed', 'true')
    chosen = page.evaluate('id=>window.__hubQA.model.heroSkins[id]', hero)
    if series == 'first':
        assert chosen.startswith(('nexus-outfit-v1:field-', 'nexus-outfit-v1:tides-'))
    else:
        assert chosen == 'nexus-outfit-v1:' + series + '-' + hero
    card.locator('.'+series+'-preview select').select_option('run')
    canvas = card.locator('canvas')
    animate = card.locator('.'+series+'-preview button')
    expect(animate).to_have_count(0 if reduced else 1)
    page.wait_for_function("""() => {
      const c=document.querySelector('.outfit-motion canvas');
      return c && c.getContext('2d').getImageData(0,0,c.width,c.height).data.filter((v,i)=>i%4===3 && v>0).length>3000;
    }""")
    if not reduced:
        before = canvas.evaluate('e=>e.toDataURL()')
        animate.tap()
        page.wait_for_function("before=>document.querySelector('.outfit-motion canvas').toDataURL()!==before", arg=before)
        animate.tap()
    card.locator('.'+series+'-preview select').select_option('special')
    assert card.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    screenshot(card, hero + '-' + series)
    assert not errors, errors[:2]
    page.close()
    print(hero, 'Patrol outfit and motion OK', flush=True)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    verify_patrol(browser, 'nyra_vale', 1280, series='first')
    verify_patrol(browser, 'arca_nova', 390, series='first')
    verify_patrol(browser, 'bramm_treize', 390, series='guest')
    verify_patrol(browser, 'bramm_treize', 1280)
    verify_patrol(browser, 'mousse_noeud', 390, True)
    verify_guide(browser)
    for actor, viewport, language in [('neris_vale', 1280, 'fr'), ('oryn_pell', 390, 'en'), ('sio_lume', 320, 'fr')]:
        verify_roster(browser, actor, viewport, language)
    browser.close()
