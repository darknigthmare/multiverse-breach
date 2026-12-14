"""Use a synthetic local Trace to test journal math, navigation and delivered pictures."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

def journal(browser, config, w, h):
    page = browser.new_page(viewport={'width': w, 'height': h}, has_touch=w < 900, reduced_motion='reduce')
    page.set_default_timeout(18000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append((r.url, r.status)) if r.url.startswith(config.url) and r.status >= 400 else None)
    page.add_init_script("""if(!localStorage.getItem('multiverse_breach_save_v2')) {
        localStorage.setItem('multiverse_breach_save_v2', JSON.stringify({
          onboarding:{profileCreated:true,prologueCompleted:true,prologueStep:5,introSeen:true},
          activityProgress:{mosaicCharacterMissions:{
              cityAtlas:{atrium:['water','watch','awnings'],archives:['reading']},
              activeId:'city-anchor-signature-v1',
              records:{'city-anchor-signature-v1':{heroId:'player_anchor',universe:'Nexus de Convergence',
                  districtId:'universe-nexus-de-convergence',completedStepIds:[]}}
          }},
          completedStages:[8801,8802,8803,8804],
          unlockedHeroes:['player_anchor','arca_mirelle','arca_bastion','ixo_9','brokk_embervein','korr_venn','mj_performer'],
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
    progress.click()
    panel.locator('.trace-stats button').click()
    gallery = page.locator('.cg-gallery')
    gallery.wait_for()
    print(w, gallery.locator('header').inner_text()[:200],flush=True)
    gallery.locator('.cg-gallery__filter-drawer summary').click()
    search = gallery.locator('input[type=search]')
    for query, hero in [('Ixo', 'ixo_9'), ('Brokk', 'brokk_embervein'),
                        ('Korr', 'korr_venn'), ('King of Pop', 'mj_performer')]:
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
        assert len(images) == 15, (query, len(images))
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
    config = parser.parse_args()
    config.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=config.chromium, args=['--disable-dev-shm-usage'])
        for size in [(1440,900),(390,844)]:
            journal(browser, config, *size)
        browser.close()
