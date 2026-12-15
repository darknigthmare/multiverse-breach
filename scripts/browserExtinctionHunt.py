"""Play the first two waves and verify the moving objective by native inputs."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

from browserCityExtinction import check, in_view, load_scene
from browserExtinctionRosterDirectives import MODES, combat, read, seed_for
from browserResidentViewmodels import prepare_fps_clock
from browserSceneServices import aim


def exercise(page, args, width, lang, touch):
    def capture(name):
        page.screenshot(path=args.evidence / f'hunt-{width}-{name}.png')

    load_scene(page, 'fps', lang, args)
    fr = lang == 'fr'
    page.locator('.extinction-mode-options button').filter(
        has=page.locator('strong', has_text=MODES['hunt'][0 if fr else 1])).click()
    page.locator('[data-field-directive]').check()
    prepare_fps_clock(page)
    page.clock.run_for(32)
    page.evaluate('seed=>window.__sceneQA.prepareReplay(seed)', seed_for('hunt'))
    page.get_by_role('button', name='DEMARRER RUN' if fr else 'START RUN', exact=True).click()
    canvas = page.locator('.fps-royale-canvas')
    canvas.focus()
    page.clock.run_for(350)
    mark = page.locator('[data-hunt-mark]')
    expect(mark).to_be_disabled()
    for _ in range(80):
        current = read(page)
        enemies = [enemy for enemy in current['enemies'] if enemy['hp'] > 0]
        boss = next((enemy for enemy in enemies if enemy['kind'] == 'Champion de Trame'), None)
        if boss:
            break
        if current['skillCooldown'] == 0:
            page.keyboard.press('Shift')
        combat(page, current, enemies)
    check(boss is not None and current['wave'] == 3, 'Champion not reached')
    before = read(page)
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(96)
    check(before["t"] == read(page)["t"], "the map consumed time")
    before = read(page)  # Opening intel intentionally stops movement.
    plan = page.locator('[data-arena-plan="hunt"]')
    expect(plan.locator('[data-route-target="hunt-core"] [data-hunt-sight]')).to_have_count(1)
    for gate in ['A', 'B']:
        plan.locator(f'[data-guide-via="gate-{gate}"]').click()
        expect(plan.locator('[data-route-after="hunt-core"] [data-hunt-sight]')).to_have_count(1)
    plan.locator('[data-guide-via="direct"]').click()
    plan.locator('[data-guide="off"]').click()
    expect(plan.locator('[data-hunt-sight]')).to_have_count(0)
    plan.locator('[data-guide="mission"]').click()
    plan.locator('svg').scroll_into_view_if_needed()
    page.keyboard.press('t')
    page.clock.run_for(560)
    check(before == read(page), 'a map action advanced the run')
    capture('map')
    page.keyboard.press('Escape')
    canvas.focus()
    page.clock.run_for(64)
    current = read(page)
    boss = next(enemy for enemy in current['enemies'] if enemy['kind'] == 'Champion de Trame')
    aim(page, current, boss['wx'] - 5, boss['wy'])
    page.clock.run_for(48)
    check(mark.get_attribute('data-mark-cue') == 'left', 'wrong steering cue')
    expect(mark).to_be_disabled()
    page.keyboard.press('t')
    check(read(page)['directive']['marks'] == 0, 'off-axis mark')
    in_view(page, '.extinction-hud-dock button, .extinction-intel-button')
    capture('turn')
    current = read(page)
    boss = next(enemy for enemy in current['enemies'] if enemy['kind'] == 'Champion de Trame')
    aim(page, current, boss['wx'], boss['wy'])
    page.clock.run_for(48)
    expect(mark).to_have_attribute('data-mark-cue', 'ready')
    expect(mark).to_be_enabled()
    capture('ready')
    if touch:
        mark.tap()
    else:
        page.keyboard.press('t')
    page.clock.run_for(80)
    expect(mark).to_have_attribute('data-mark-cue', 'marked')
    expect(mark).to_be_disabled()
    expect(page.locator('.extinction-objective-strip')).not_to_contain_text('Noyau masqué' if fr else 'Core masked')
    current = read(page)
    check(current['directive']['marks'] == 1, 'expected one mark')
    capture('marked')
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(4100)
    expect(plan.locator('[data-hunt-sight]')).to_have_count(0)
    check(current == read(page), 'mark expired while the map was open')
    page.keyboard.press('Escape')
    canvas.focus()
    page.clock.run_for(4100)
    check(read(page)['directive']['markTicks'] == 0, 'mark did not expire')
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(80)
    expect(plan.locator('[data-route-target="hunt-core"]')).to_have_count(1)
    print('PASS', width, lang, 'touch' if touch else 'keyboard', 'turn, align, mark, freeze, expire, resume', flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4173')
    parser.add_argument('--offline-dir')
    parser.add_argument('--executable')
    parser.add_argument('--require-art', action='store_true')
    parser.add_argument('--evidence', type=Path, default=Path('/tmp/extinction-hunt'))
    args = parser.parse_args()
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.executable)
        for width, height, lang in [(1280, 900, 'en'), (390, 844, 'fr'), (844, 390, 'en')]:
            page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            try:
                exercise(page, args, width, lang, width < 900)
                check(not errors, errors)
            except Exception:
                page.screenshot(path=args.evidence / f'hunt-{width}-failed.png')
                print(width, errors, page.locator('body').inner_text()[-280:], flush=True)
                raise
            finally:
                page.close()
        browser.close()


if __name__ == '__main__':
    main()
