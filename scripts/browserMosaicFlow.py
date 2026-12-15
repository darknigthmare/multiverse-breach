"""Enter a crossing from the Journal, walk all five rings and verify the saved result."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

KEY = 'multiverse_breach_save_v2'
HOME = 'universe-nexus-de-convergence'


def play(browser, args, district, reverse, lang, width, height):
    mobile = width < 900
    activity = dict(mosaicCharacterMissions={}, mosaicTutorial=dict(welcomeSeen=True, status='skipped'),
                    mosaicLocation=dict(districtId=district, zoneId=district, player=dict(x=820, y=760)))
    save = dict(saveVersion=7, lang=lang, completedStages=[8801], hiddenUniverses=[],
                onboarding=dict(profileCreated=True, prologueCompleted=True, prologueStep=5, introSeen=True),
                unlockedHeroes=['player_anchor', 'arca_mirelle'], activeTeam=['player_anchor', 'arca_mirelle'],
                activityProgress=activity)
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=mobile,
                            reduced_motion='reduce' if mobile else 'no-preference')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(60000)
    expect.set_options(timeout=45000)
    page.add_init_script(f'if(!localStorage.getItem("{KEY}")) localStorage.setItem("{KEY}",{json.dumps(json.dumps(save))})')
    read = f'JSON.parse(localStorage.getItem("{KEY}")).activityProgress.mosaicCharacterMissions'
    score = read + f'.cityFlows?.["{district}"]'
    direction = 'back' if reverse else 'out'
    compass = page.locator('.mosaic-compass')
    panel = page.locator('.mosaic-flow-panel')

    def press(item):
        item.tap() if mobile else item.click()

    def capture(key):
        page.screenshot(path=args.output / f'{district}-{width}-{key}.png')

    def enter():
        page.locator('[data-action=progress]').click()
        page.locator('.trace-view button').nth(1).click()
        page.locator('.trace-city .trace-story-next button').click()
        expect(compass).to_be_visible()

    def plan():
        press(compass)
        expect(panel).to_be_visible()
        panel.scroll_into_view_if_needed()
        assert panel.evaluate('e => e.scrollWidth <= e.clientWidth + 1')

    try:
        page.goto(args.url, wait_until='domcontentloaded')
        enter()
        plan()
        capture('plan')
        press(panel.locator('[data-flow=' + direction + ']'))
        expect(compass).to_have_attribute('data-guidance', 'flow')
        expect(compass.locator('.mosaic-compass-score')).to_contain_text('1/5')
        assert not page.evaluate(score)
        capture('depart')
        plan()
        press(panel.locator('[data-flow=stop]'))
        expect(compass).not_to_have_attribute('data-guidance', 'flow')
        assert not page.evaluate(score)
        plan()
        press(panel.locator('[data-flow=' + direction + ']'))
        expect(compass.locator('.mosaic-compass-score')).to_contain_text('1/5')
        for ring in range(2, 6):
            if ring == 2 and district == 'atrium' and not reverse:
                page.keyboard.down('ArrowDown')
                expect(compass.locator('.mosaic-compass-score')).to_contain_text('2/5')
                page.keyboard.up('ArrowDown')
            else:
                plan()
                expect(panel.locator('[data-flow=next]')).to_contain_text(str(ring))
                press(panel.locator('[data-flow=next]'))
            if ring < 5:
                expect(compass.locator('.mosaic-compass-score')).to_contain_text(f'{ring}/5')
                if ring == 3:
                    capture('passage')
                assert not page.evaluate(score)
        page.wait_for_function(f'{score}?.{direction}?.ms > 0')
        result = page.evaluate(score)
        assert list(result) == [direction] and result[direction]['chain'] in range(5), result
        page.reload(wait_until='domcontentloaded')
        enter()
        plan()
        expect(panel.locator('[data-flow=' + direction + '] small')).to_contain_text('/4')
        assert page.evaluate(score) == result
        capture('record')
        page.reload(wait_until='domcontentloaded')
        page.locator('[data-action=progress]').click()
        page.locator('.trace-view button').nth(1).click()
        meter = page.locator('.trace-city .trace-meter').filter(has_text='Traversées terminées' if lang == 'fr' else 'Crossings finished')
        expect(meter.locator('span')).to_have_text('1 / 10')
        action = page.locator('.trace-priority [data-trace-goal]')
        for _ in range(8):
            if action.get_attribute('data-trace-goal') == 'crossing':
                break
            press(page.locator('.trace-priority-nav button').last)
        expect(action).to_have_attribute('data-goal-id', 'out' if reverse else 'back')
        capture('journal')
        press(action)
        expect(compass).to_have_attribute('data-guidance', 'flow')
        expect(compass.locator('.mosaic-compass-score')).to_contain_text('1/5')
        assert page.evaluate(score) == result
        assert not errors, errors
        print(district, direction, width, lang, '5/5', result, 'reload OK', flush=True)
    except Exception:
        print('page errors', errors, flush=True)
        capture('failure')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', required=True)
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=['--no-sandbox'])
        for values in [('atrium', False, 'fr', 1365, 850), (HOME, True, 'en', 390, 844),
                       ('forge', False, 'fr', 844, 390), ('archives', True, 'fr', 320, 680),
                       ('threads', False, 'en', 1280, 800)]:
            play(browser, args, *values)
        browser.close()
