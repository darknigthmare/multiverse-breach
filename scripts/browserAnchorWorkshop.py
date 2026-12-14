"""Test the production Anchor workshop from the Journal in an isolated browser context."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

SAVE = 'multiverse_breach_save_v2'
NEXUS = 'Nexus de Convergence'
HIDDEN = 'Thalassa Mnémique'
SLOTS = {
    'profileBanner': 'profile-banner', 'profileTitle': 'profile-title',
    'portalEffect': 'portal-effect', 'koEffect': 'ko-effect',
    'introPose': 'intro-pose', 'victoryPose': 'victory-pose',
}
ASSIST = 'npc-assist:' + NEXUS


def fixture(lang):
    items = {slot + 's': [prefix + ':' + NEXUS] for slot, prefix in SLOTS.items()}
    items['profileTitles'].extend(['profile-title:oc_keeper_of_names', 'profile-title:' + HIDDEN])
    items['npcAssists'] = [ASSIST]
    items['hudThemes'] = [{'id': 'hud:' + world, 'universe': world} for world in [HIDDEN, NEXUS]]
    return {
        'saveVersion': 9, 'lang': lang, 'portalCollection': items,
        'onboarding': {'profileCreated': True, 'prologueCompleted': True, 'prologueStep': 5, 'introSeen': True},
        'completedStages': [8801], 'hiddenUniverses': [HIDDEN],
        'unlockedHeroes': ['player_anchor', 'arca_mirelle'], 'activeTeam': ['player_anchor', 'arca_mirelle']
    }


def play(browser, args, w, h, lang):
    mobile = w <= 500
    page = browser.new_page(viewport={'width': w, 'height': h}, has_touch=mobile,
                            reduced_motion='reduce' if mobile else 'no-preference')
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append((r.url, r.status)) if r.status >= 400 and r.url.startswith(args.url) else None)
    page.add_init_script(f"if (!localStorage.getItem('{SAVE}')) localStorage.setItem('{SAVE}',JSON.stringify({json.dumps(fixture(lang))}));")
    panel = page.locator('.anchor-customization')
    controls = panel.locator('.anchor-controls button')
    totals = panel.locator('.anchor-customization-summary dd')
    picker = panel.locator('.anchor-slot-picker select')
    trial = panel.locator('.anchor-match button')
    apply = panel.locator('.anchor-apply')
    support = panel.locator('.anchor-customization-support select')

    def visit():
        page.locator('[data-action=progress]').click()
        page.locator('.trace-anchor-link').click()
        expect(panel).to_be_visible(timeout=25000)
        expect(totals.first).to_contain_text('7/7')
        expect(panel.locator('.anchor-match option')).to_have_count(1)

    def capture(label):
        target = panel.locator('.anchor-console') if mobile else panel
        target.evaluate("e => e.scrollIntoView({block:'start'})")
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(300)
        assert panel.evaluate("""el => [el, ...el.querySelectorAll('div, button, p, dd, label')]
            .every(child => !child.clientWidth || child.scrollWidth <= child.clientWidth + 1)""")
        if args.out:
            page.screenshot(path=args.out / f'anchor-{label}-{w}.png')

    page.goto(args.url, wait_until='domcontentloaded')
    visit()
    expect(totals.last).to_contain_text('0/7')
    expect(apply).to_be_disabled()
    trial.click()
    expect(apply).to_contain_text('7')
    expect(panel.locator('.anchor-simulator [data-game-hud-theme]')).to_have_attribute('data-game-hud-theme', 'hud:' + NEXUS)
    for slot in ['hud', *SLOTS]:
        if picker.is_visible():
            picker.select_option(slot)
        else:
            panel.locator(f'[data-anchor-slot="{slot}"]').press('Enter')
        expect(panel.locator('.anchor-simulator')).to_have_attribute('data-preview-kind', slot)
        if slot in ('portalEffect', 'koEffect', 'introPose', 'victoryPose'):
            atlas = panel.locator('.anchor-simulator-atlas')
            expect(atlas).to_be_visible()
            assert atlas.evaluate("""async el => {
                const art = new Image();
                art.src = getComputedStyle(el).backgroundImage.split('"')[1];
                await art.decode();
                return art.naturalWidth > 0;
            }""")
            if mobile:
                assert atlas.evaluate('el => getComputedStyle(el).animationName') == 'none'
            else:
                panel.locator('.anchor-replay').click()
        if slot == 'introPose':
            capture('preview')
    controls.nth(1).click()
    expect(totals.last).to_contain_text('0/7')
    expect(apply).to_be_disabled()
    trial.click()
    support.select_option(ASSIST)
    apply.click()
    expect(totals.last).to_contain_text('7/7')
    page.wait_for_function(f"JSON.parse(localStorage.getItem('{SAVE}')).portalCollection.activeHudTheme === 'hud:{NEXUS}'")
    page.reload(wait_until='domcontentloaded')
    visit()
    expect(totals.last).to_contain_text('7/7')
    expect(support).to_have_value(ASSIST)
    capture('equipped')
    controls.first.click()
    expect(totals.last).to_contain_text('7/7')
    apply.click()
    expect(totals.last).to_contain_text('0/7')
    expect(support).to_have_value(ASSIST)
    assert not errors, errors
    print('OK', w, lang, '7/7 previews, cancel, support, apply, reload, reset', flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4294/')
    parser.add_argument('--chromium')
    parser.add_argument('--out', type=Path)
    config = parser.parse_args()
    if config.out:
        config.out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=config.chromium, args=['--disable-dev-shm-usage'])
        for size in [(1440, 1000, 'fr'), (390, 844, 'en')]:
            play(chromium, config, *size)
        chromium.close()
