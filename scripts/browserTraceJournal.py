"""Use a synthetic local Trace to test journal math, navigation and delivered pictures."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

def swipe(page, viewport, direction):
    box = viewport.bounding_box()
    session = page.context.new_cdp_session(page)
    try:
        for i in range(7):
            point = {'x': box['x'] + box['width'] / 2 + direction * (3-i) * 22,
                     'y': box['y'] + box['height'] / 2, 'id': 1}
            session.send('Input.dispatchTouchEvent', {
                'type': 'touchMove' if i else 'touchStart', 'touchPoints': [point]})
        session.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    finally:
        session.detach()

def journal(browser, config, w, h):
    page = browser.new_page(viewport={'width': w, 'height': h}, has_touch=w < 900, reduced_motion='reduce')
    page.set_default_timeout(18000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append((r.url, r.status)) if r.url.startswith(config.url) and r.status >= 400 else None)
    page.add_init_script("""if(!localStorage.getItem('multiverse_breach_save_v2')) {
        localStorage.setItem('multiverse_breach_save_v2', JSON.stringify({
          saveVersion:7,
          onboarding:{profileCreated:true,prologueCompleted:true,prologueStep:5,introSeen:true},
          activityProgress:{mosaicCharacterMissions:{
              cityAtlas:{atrium:['water','watch','awnings'],archives:['reading']},
              activeId:'city-anchor-signature-v1',
              records:{'city-anchor-signature-v1':{heroId:'player_anchor',universe:'Nexus de Convergence',
                  districtId:'universe-nexus-de-convergence',completedStepIds:[]}}
          }},
          completedStages:[8801,8802,8803,8804],
          unlockedHeroes:['player_anchor','arca_mirelle','arca_bastion','ixo_9','brokk_embervein','korr_venn','mj_performer',
            'azael_vorn','stage_light_mj','oryn_pell','sio_lume','bramm_treize','ysolde_quarz',
            'mousse_noeud','cael_rhizome','elise_varenne','tomas_grey','neris_vale','eira_solenne','kael_venn'],
          activeTeam:['player_anchor','arca_mirelle'],hiddenUniverses:[]
        }));
    }""")
    def capture(name):
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(350)
        page.screenshot(path=str(config.output / f'{name}-{w}.png'))
        assert not errors, errors
    page.goto(config.url, wait_until='domcontentloaded', timeout=60000)
    progress = page.locator('[data-action=progress]')
    progress.wait_for()
    capture('titre')
    progress.click()
    panel = page.locator('.trace-journal')
    panel.wait_for()
    print(w, panel.inner_text()[:520],flush=True)
    capture('journal')
    expect(panel.locator('.trace-story-rank')).to_contain_text('4 / 12')
    assert panel.evaluate('e => e.scrollWidth <= e.clientWidth + 1')
    expect(panel.locator('.trace-stats')).to_contain_text('0 / 4')
    panel.locator('.trace-view button').nth(1).click()
    expect(panel.locator('.trace-city')).to_contain_text('Étapes du dossier en cours')
    expect(panel.locator('.trace-city .trace-story-rank')).to_contain_text('4 /')
    capture('atlas')
    panel.locator('.trace-view button').last.click()
    field = panel.locator('input')
    stat = panel.locator('.trace-world-stat')
    counter = stat.inner_text()
    panel.locator('[data-filter=partial]').click()
    expect(panel.locator('.trace-worlds article').first).to_be_visible()
    expect(panel.locator('.trace-worlds article[data-complete=true]')).to_have_count(0)
    panel.locator('.trace-targets summary').first.click()
    expect(panel.locator('.trace-targets[open] li').first).to_be_visible()
    assert stat.inner_text() == counter
    print(w, 'rosters', counter.replace('\n', ' · '), flush=True)
    capture('univers-proches')
    panel.locator('[data-metric=art]').click()
    print(w, 'galleries', stat.inner_text().replace('\n', ' · '), flush=True)
    expect(panel.locator('.trace-worlds article').first).to_be_visible()
    panel.locator('.trace-targets summary').first.click()
    expect(panel.locator('.trace-targets[open] li').first).to_contain_text('illustration')
    assert panel.evaluate('e => e.scrollWidth <= e.clientWidth + 1')
    capture('galeries-proches')
    panel.locator('[data-filter=complete]').click()
    expect(panel.locator('.trace-worlds article[data-complete=true]').first).to_be_visible()
    expect(panel.locator('.trace-targets')).to_have_count(0)
    capture('galeries-completes')
    field.fill('absentxxxx')
    panel.locator('.trace-reset').click()
    expect(field).to_have_value('')
    expect(panel.locator('[data-metric=heroes]')).to_have_attribute('aria-pressed','true')
    field.fill('Ilyr')
    expect(panel.locator('.trace-worlds article')).to_have_count(1)
    expect(panel.locator('.trace-worlds article')).to_contain_text('Ilyr')
    capture('univers')
    field.fill('absentxxxx')
    expect(panel.locator('.trace-worlds article')).to_have_count(0)
    field.fill('')
    panel.locator('.trace-pages button').last.click()
    expect(panel.locator('.trace-pages span')).to_contain_text('2 /')
    page.keyboard.press('Escape')
    expect(progress).to_be_focused()
    if config.worlds_only:
        page.close()
        return
    # Jump to a world with two owned heroes and a third, locked series.
    progress.click()
    panel.locator('.trace-view button').last.click()
    panel.locator('[data-metric=art]').click()
    field.fill('Aevum')
    expect(panel.locator('.trace-open-world')).to_have_count(1)
    capture('journal-aevum')
    panel.locator('.trace-open-world').click()
    gallery = page.locator('.cg-gallery')
    expect(gallery.locator('.cg-gallery__filter-drawer summary')).to_contain_text('Aevum Fracture')
    expect(gallery.locator('[data-cg-unlocked=false]')).to_have_count(0)
    expect(gallery.locator('.cg-gallery-card')).to_have_count(14)
    expect(gallery.locator('[data-cg-character="safiya_nadir"]')).to_have_count(0)
    gallery.locator('.cg-gallery__stage-open img').evaluate('e => e.decode()')
    shortcut = gallery.locator('.cg-gallery__series')
    expect(shortcut).to_contain_text('15')
    capture('galerie-aevum')
    shortcut.click()
    viewport = page.locator('.cg-lightbox__viewport')
    counter = page.locator('.cg-lightbox__toolbar > div:first-child span')
    expect(counter).to_contain_text('CG01 · 1 / 15')
    expect(page.locator('.cg-lightbox__filmstrip button')).to_have_count(15)
    if w < 900:
        swipe(page, viewport, 1)
        expect(counter).to_contain_text('CG02 · 2 / 15')
        swipe(page, viewport, -1)
        expect(counter).to_contain_text('CG01 · 1 / 15')
    page.keyboard.press('ArrowLeft')
    expect(counter).to_contain_text('CG15 · 15 / 15')
    page.keyboard.press('ArrowRight')
    expect(counter).to_contain_text('CG01 · 1 / 15')
    page.locator('.cg-lightbox__filmstrip button').nth(12).click()
    expect(counter).to_contain_text('CG13 · 13 / 15')
    # Chromium can give each text node its own rectangle on the same line.
    lines = counter.locator('.cg-lightbox__position').evaluate(
        'e => Array.from(e.getClientRects(), rect => Math.round(rect.top))')
    assert len(set(lines)) == 1, (w, lines)
    viewport.locator('img').evaluate('e => e.decode()')
    capture('costume-aevum')
    page.keyboard.press('1')
    expect(viewport).to_have_attribute('data-swipe', 'false')
    if w < 900:
        swipe(page, viewport, 1)
        expect(counter).to_contain_text('CG13 · 13 / 15')
    page.keyboard.press('0')
    page.locator('.cg-lightbox__controls button').filter(has_text='CG01').click()
    expect(viewport).to_have_attribute('data-swipe', 'false')
    comparison = page.locator('.cg-lightbox__comparison img')
    expect(comparison).to_have_count(2)
    comparison.evaluate_all('list => Promise.all(list.map(e => e.decode()))')
    capture('comparaison-aevum')
    page.keyboard.press('Escape')
    expect(shortcut).to_be_focused()
    page.reload(wait_until='domcontentloaded')
    progress.click()
    panel.locator('.trace-stats button').click()
    gallery = page.locator('.cg-gallery')
    gallery.wait_for()
    print(w, gallery.locator('header').inner_text()[:200],flush=True)
    gallery.locator('.cg-gallery__filter-drawer summary').click()
    search = gallery.locator('input[type=search]')
    # Check the original portrait and all fourteen new images in each Apogée series.
    series = [
        ('Ixo', 'ixo_9', 15), ('Brokk', 'brokk_embervein', 15),
        ('Korr', 'korr_venn', 15), ('King of Pop', 'mj_performer', 15),
        ('Azael', 'azael_vorn', 15), ('Stage Light', 'stage_light_mj', 15),
        ('Oryn', 'oryn_pell', 15), ('Sio Lume', 'sio_lume', 15), ('Bramm', 'bramm_treize', 15),
        ('Ysolde', 'ysolde_quarz', 15), ('Mousse', 'mousse_noeud', 15), ('Cael Rhizome', 'cael_rhizome', 15),
        ('Varenne', 'elise_varenne', 15), ('Tomas Grey', 'tomas_grey', 15)
    ]
    for query, hero, expected in series:
        search.fill(query)
        images = set()
        for tab in gallery.locator('button[role=tab]').all():
            tab.click()
            cards = gallery.locator(f'[data-cg-character="{hero}"][data-cg-unlocked="true"]')
            for card in cards.all():
                awaitable = card.locator('img').first
                awaitable.scroll_into_view_if_needed()
                awaitable.evaluate('e=>e.decode()')
                card.locator('.cg-gallery-card__open').click()
                expect(card.locator('.cg-gallery-card__open')).to_have_attribute('aria-pressed', 'true')
                preview = gallery.locator('.cg-gallery__stage-open img')
                path, width, height = preview.evaluate('async e=>{await e.decode();return [e.src,e.naturalWidth,e.naturalHeight]}')
                assert (width, height) == (1536, 2048), path
                images.add(path)
            if w > 1000 and cards.count():
                cards.first.locator('button').first.click()
                capture(f'{hero}-{tab.get_attribute("id")}')
        print(w, hero, len(images), 'decoded', flush=True)
        assert len(images) == expected, (query, len(images), expected)
    page.reload(wait_until='domcontentloaded')
    progress.click()
    panel.locator('.trace-story button').click()
    page.locator('.hub-modes-launcher').wait_for()
    capture('campagne')
    page.reload(wait_until='domcontentloaded')
    progress.click()
    panel.locator('.trace-view button').nth(1).click()
    panel.locator('.trace-city button').click()
    page.locator('canvas.mosaic-rpg-canvas').wait_for()
    assert not errors, errors
    print(w, 'OK', errors,flush=True)
    page.close()

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4294/')
    parser.add_argument('--output', type=Path, default=Path('/tmp/trace-journal'))
    parser.add_argument('--chromium')
    parser.add_argument('--worlds-only', action='store_true')
    config = parser.parse_args()
    config.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=config.chromium, args=['--disable-dev-shm-usage'])
        for size in [(1440,900),(390,844)]:
            journal(browser, config, *size)
        browser.close()
