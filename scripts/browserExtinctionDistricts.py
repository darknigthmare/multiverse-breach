#!/usr/bin/env python3
"""Read-only observation of a guest route on the real FPS scene."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
from browserSceneServices import REPLAY_EPOCH, REPLAY_START, scenario_seed


def observe(page):
    return page.evaluate("""() => {
        const {t,px,py,hp,heroId,arena,routeChoice,linkArmed,linkReverse,delivery} = window.__sceneQA.state();
        return {t,px,py,hp,heroId,world:arena.universe,routeChoice,linkArmed,linkReverse,
            held:delivery?.held,open:arena.link.open,reward:arena.link.reward};
    }""")


def exercise(page, args, lang):
    fr = lang == 'fr'
    page.goto(args.url + '/scripts/fixtures/city-extinction.html?mode=fps&catalog=full&lang=' + lang,
              wait_until='networkidle')
    page.clock.install(time=REPLAY_EPOCH)
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(resolve))')
    page.clock.pause_at(REPLAY_START)
    page.locator('[data-fps-layout="resonance"]').click()
    selector = page.locator('[data-fps-destination]')
    assert selector.locator('option').count() == 526  # follow fighter + 525 districts
    world = 'Back to the Future'
    selector.select_option(world)
    page.clock.run_for(64)
    task = page.locator('[data-fps-district="defense"]')
    assert task.is_visible()
    task.locator('summary').click()
    for width, height in [(390, 844), (1280, 900)]:
        page.set_viewport_size({'width': width, 'height': height})
        page.clock.run_for(80)
        task.scroll_into_view_if_needed()
        for el in [task, selector]:
            box = el.bounding_box()
            assert box['x'] >= 0 and box['x'] + box['width'] <= width + 1, box
        if width >= 980:
            box = page.locator('.fps-royale-canvas').bounding_box()
            assert box['y'] >= 0 and box['y'] + box['height'] <= height, box
        page.screenshot(path=args.evidence / f'{lang}-plan-{width}.png')
    page.evaluate('seed => window.__sceneQA.prepareReplay(seed)', scenario_seed('extraction'))
    page.get_by_role('button', name='DEMARRER RUN' if fr else 'START RUN', exact=True).click()
    canvas = page.locator('.fps-royale-canvas')
    canvas.focus()
    page.clock.run_for(96)
    start = observe(page)
    assert start['world'] == world and start['heroId'] == 'player_anchor', start
    assert start['routeChoice'] == 'link' and not start['open'], start
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(96)
    assert task.is_visible()
    page.locator('[data-guide="link-reverse"]' if not fr else '[data-guide="link"]').tap()
    page.clock.run_for(80)
    target = 'link-1' if fr else 'link-2'
    assert page.locator('[data-route-target]').get_attribute('data-route-target') == target
    assert observe(page)['t'] == start['t']
    page.keyboard.press('Escape')
    canvas.focus()
    page.clock.run_for(64)

    def move(key, duration):
        page.keyboard.down(key)
        page.clock.run_for(duration)
        page.keyboard.up(key)
        page.clock.run_for(240)
        print(lang, key, observe(page), flush=True)

    move('w', 416)
    move('a' if fr else 'd', 176)
    first = observe(page)
    assert first['linkArmed'] and first['linkReverse'] != fr and not first['open'], first
    page.screenshot(path=args.evidence / f'{lang}-carry.png')
    move('d' if fr else 'a', 352)
    arrival = observe(page)
    assert 0 < arrival['held'] < 60 and not arrival['open'], arrival
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(1200)
    assert observe(page) == arrival
    page.keyboard.press('Escape')
    canvas.focus()
    page.clock.run_for(1100)
    end = observe(page)
    assert end['open'] and end['reward'] == ('armor' if fr else 'heal'), end
    assert end['routeChoice'] == 'mission' and end['hp'] > 0, end
    page.screenshot(path=args.evidence / f'{lang}-open.png')
    print(lang, end, flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4173')
    parser.add_argument('--executable')
    parser.add_argument('--evidence', type=Path, default=Path('/tmp/extinction-districts'))
    args = parser.parse_args()
    args.evidence.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, executable_path=args.executable)
        for lang in ['fr', 'en']:
            page = browser.new_page(viewport={'width': 1280, 'height': 900}, has_touch=True)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            try:
                exercise(page, args, lang)
                assert not errors, errors
            except Exception:
                page.screenshot(path=args.evidence / f'{lang}-failed.png')
                print(errors)
                raise
            finally:
                page.close()
        browser.close()


if __name__ == '__main__':
    main()
