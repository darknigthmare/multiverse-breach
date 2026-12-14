"""Follow the last missing hero from Journal to dossier and back on a throwaway Trace."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def play(browser, args, width, height, lang, metric):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900,
                            reduced_motion='reduce')
    page.set_default_timeout(22000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append([r.url, r.status]) if r.url.startswith(args.url) and r.status >= 400 else None)
    save = dict(saveVersion=7, lang=lang, breachShards=880, completedStages=[8801, 8802, 8803, 8804, 8805, 8806],
                onboarding=dict(profileCreated=True, prologueCompleted=True, introSeen=True, prologueStep=5),
                unlockedHeroes=['player_anchor', 'elise_varenne', 'safiya_nadir'], hiddenUniverses=[])
    page.add_init_script("if (!localStorage.getItem('multiverse_breach_save_v2')) "
                         "localStorage.setItem('multiverse_breach_save_v2', JSON.stringify(" + json.dumps(save) + "))")
    def capture(name):
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(250)
        page.screenshot(path=str(args.output / f'{name}-{width}.png'))
        assert not errors, errors

    def economy():
        return page.evaluate("""() => {
          const s = JSON.parse(localStorage.getItem('multiverse_breach_save_v2'));
          return [s.breachShards, s.unlockedHeroes, s.portalStats?.totalPulls || 0, s.portalStats?.history?.length || 0];
        }""")

    page.goto(args.url, wait_until='domcontentloaded', timeout=60000)
    page.locator('[data-action=progress]').click()
    panel = page.locator('.trace-journal')
    panel.locator('.trace-view button').last.click()
    panel.locator('[data-metric='+metric+']').click()
    count = panel.locator('.trace-world-stat').inner_text()
    panel.locator('[data-filter=last]').click()
    field = panel.locator('input[type=search]')
    field.fill('Tomas Grey')
    hero = panel.locator('[data-recruit=tomas_grey]')
    expect(hero).to_have_count(1)
    expect(panel.locator('.trace-worlds article')).to_have_count(1)
    expect(panel.locator('.trace-worlds article')).to_contain_text('Aevum Fracture')
    expect(panel.locator('.trace-worlds article')).to_contain_text('30 / 45')
    expect(panel.locator('.trace-targets[open]')).to_have_count(1)
    assert panel.evaluate("e => e.scrollWidth <= e.clientWidth+1")
    assert count == panel.locator('.trace-world-stat').inner_text()
    hero.scroll_into_view_if_needed()
    capture('journal')
    before = economy()
    if width < 900:
        hero.tap()
    else:
        hero.press('Enter')
    dossier = page.locator('[data-booster-dossier]')
    expect(dossier).to_be_visible()
    target = dossier.locator('[data-recruit-target=tomas_grey]')
    expect(target).to_be_visible()
    target.scroll_into_view_if_needed()
    capture('dossier')
    page.keyboard.press('Escape')
    expect(dossier).to_have_count(0)
    page.get_by_role('button', name='Retour au Journal' if lang == 'fr' else 'Back to Journal').click()
    expect(hero).to_be_focused()
    expect(field).to_have_value('Tomas Grey')
    expect(panel.locator('[data-filter=last]')).to_have_attribute('aria-pressed', 'true')
    expect(panel.locator('[data-metric='+metric+']')).to_have_attribute('aria-pressed', 'true')
    assert count == panel.locator('.trace-world-stat').inner_text()
    assert before == economy(), (before, economy())
    capture('retour')
    page.keyboard.press('Escape')
    expect(panel).to_have_count(0)
    page.locator('[data-action=progress]').click()
    expect(panel.locator('.trace-overview')).to_be_visible()
    panel.locator('.trace-anchor-link').click()
    expect(page.locator('.anchor-simulator')).to_be_visible()
    page.locator('.anchor-simulator').scroll_into_view_if_needed()
    if width <= 760:
        console = page.locator('.hub-progress-console')
        assert console.evaluate("""el => {
          const box = el.querySelector('summary').getBoundingClientRect();
          const workspace = document.querySelector('.hub-tab-workspace').getBoundingClientRect();
          return box.height >= 44 && box.top >= workspace.bottom && box.bottom <= innerHeight;
        }""")
        console.locator('summary').click()
        expect(console.locator('.hub-command-strip')).to_be_visible()
        console.locator('summary').click()
    capture('ancre')
    print(width, lang, metric, 'OK', before, flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4318/')
    parser.add_argument('--output', type=Path, default=Path('/tmp/trace-recruitment'))
    parser.add_argument('--chromium')
    config = parser.parse_args()
    config.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=config.chromium, args=['--disable-dev-shm-usage'])
        for profile in [(1440, 900, 'fr', 'heroes'), (390, 844, 'en', 'art'), (320, 700, 'fr', 'art')]:
            play(chromium, config, *profile)
        chromium.close()
