"""Use HubScreen's real roster, spending controls, equipped slot and wardrobe."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def verify(browser, args, hero, width, lang, name=None):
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
        expect(palette.locator('[data-provisional]')).to_have_count(1 if name else 0)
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
        if name:
            expect(palette.locator('[data-provisional] strong')).to_have_text(name)
            selector = palette.locator('[data-palette-pose]')
            play = palette.locator('[data-palette-play]')
            canvas = palette.locator('canvas').last
            poses = set()
            for pose in ('idle', 'jump', 'attack', 'special', 'defense', 'hit', 'dead', 'run'):
                selector.select_option(pose)
                poses.add(canvas.evaluate('c => c.toDataURL()'))
            assert len(poses) == 8, (hero, 'duplicated posture')
            play.click()
            page.wait_for_function('previous => document.querySelectorAll(".palette-wardrobe canvas")[1].toDataURL() !== previous',
                                   arg=canvas.evaluate('c => c.toDataURL()'))
            play.click()
            selector.select_option('idle')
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
    parser.add_argument('--all-stand-ins', action='store_true')
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        report = Path(__file__).resolve().parents[1] / 'docs/bible/palettes.json'
        crew = json.loads(report.read_text())['fallback']['standIns']
        entries = [('arca_nova', 1366, 'fr'), ('masterchief', 390, 'fr'), ('nyra_vale', 320, 'en')]
        for i, suit in enumerate(crew):
            if args.all_stand_ins or suit['actor'] in ('harry', 'batman_tdk'):
                entries.append((suit['actor'], (390, 320, 1366)[i % 3], ('fr', 'en')[i % 2], suit['name']))
        for entry in entries:
            verify(browser, args, *entry)
        browser.close()
