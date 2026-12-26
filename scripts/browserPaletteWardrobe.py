"""Use HubScreen's real roster, spending controls, equipped slot and wardrobe."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def verify(browser, args, hero, width, lang):
    page = browser.new_page(viewport=dict(width=width, height=900), has_touch=width < 700, reduced_motion='reduce')
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    try:
        page.goto(args.url.rstrip('/') + f'/scripts/fixtures/hub-workspaces.html?tab=roster&palette={hero}&lang={lang}',
                  wait_until='domcontentloaded')
        detail = page.locator(f'details[data-hero="{hero}"]')
        detail.locator('summary').first.click()
        palette = detail.locator('.palette-wardrobe')
        equip = palette.locator('.palette-wardrobe__apply button')
        red = palette.locator('[data-palette="enamel-v1:ember"]')
        expect(palette.locator('[data-provisional]')).to_have_count(1 if hero in ('harry', 'batman_tdk') else 0)
        red.click()
        expect(equip).to_be_disabled()
        before = page.evaluate('window.__hubQA.model')
        assert not before['heroPalettes']
        page.locator('.hub-command-training-options button').first.click()
        page.wait_for_function('id => window.__hubQA.model.heroLevels[id] === 2', arg=hero)
        expect(equip).to_be_enabled()
        palette.locator('[data-palette="enamel-v1:cobalt"]').click()
        equip.click()
        page.wait_for_function("id => window.__hubQA.model.heroPalettes[id] === 'enamel-v1:cobalt'", arg=hero)
        for context in ('rpg', 'melee', 'tactics', 'nexus'):
            mode = palette.locator(f'[data-palette-mode="{context}"]')
            mode.click()
            expect(mode).to_have_attribute('aria-pressed', 'true')
            page.wait_for_function("""() => {
                const images = [...document.querySelectorAll('.palette-wardrobe canvas')].map(c =>
                  c.getContext('2d').getImageData(0,0,c.width,c.height).data);
                return images.length === 2 && images[0].some((v,i)=>v!==images[1][i])
                  && images[0].every((v,i)=>i%4!==3 || v===images[1][i]);
            }""")
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if width < 700:
            palette.locator('figure').first.evaluate("el => el.scrollIntoView({block:'center'})")
            page.screenshot(path=args.output / f'{hero}-{width}-palette.png')
        else:
            palette.screenshot(path=args.output / f'{hero}-{width}-palette.png')
        if hero == 'masterchief':
            palette.locator('[data-palette="char_masterchief_atrium"]').click()
            equip.click()
            page.wait_for_function("window.__hubQA.model.heroPalettes.masterchief === 'char_masterchief_atrium'")
        palette.locator('[data-palette="default"]').click()
        equip.click()
        after = page.evaluate('window.__hubQA.model')
        assert after['heroPalettes'][hero] is None
        assert before['inventory'] == after['inventory'] and before['heroSkins'] == after['heroSkins']
        assert after['gold'] < before['gold'] and after['breachShards'] == before['breachShards']
        assert not errors, errors
        print(hero, width, 'unlock, compare, equip and restore OK', flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:5173')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for entry in [('arca_nova', 1366, 'fr'), ('masterchief', 390, 'fr'), ('nyra_vale', 320, 'en'), ('harry', 390, 'fr'), ('batman_tdk', 320, 'en')]:
            verify(browser, args, *entry)
        browser.close()
