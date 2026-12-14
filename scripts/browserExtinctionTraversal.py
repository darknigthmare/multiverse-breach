#!/usr/bin/env python3
"""Traverse the arena through real controls. The game state is read-only."""
import argparse
from pathlib import Path

from playwright.sync_api import sync_playwright
from browserCityExtinction import check, in_view, load_scene
from browserSceneServices import REPLAY_EPOCH, REPLAY_START, scenario_seed


def observe(page):
    return page.evaluate("""() => {
      const {t,px,py,jumpHeight,clearedPads,armor}=window.__sceneQA.state();
      return {t,px,py,jumpHeight,clearedPads,armor};
    }""")


def traverse(page, args):
    load_scene(page, 'fps', 'fr', args)
    page.clock.install(time=REPLAY_EPOCH)
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(resolve))')
    page.clock.pause_at(REPLAY_START)
    page.evaluate('seed => window.__sceneQA.prepareReplay(seed)', scenario_seed('extraction'))
    page.get_by_role('button', name='DEMARRER RUN', exact=True).click()
    canvas = page.locator('.fps-royale-canvas')
    canvas.focus()
    page.clock.run_for(80)

    def open_map(target):
        page.locator('.extinction-intel-button').click()
        page.clock.run_for(120)
        check(page.locator('[data-route-target]').get_attribute('data-route-target') == target, f'route to {target}')

    def resume():
        page.keyboard.press('Escape')
        canvas.focus()
        page.clock.run_for(64)

    before = observe(page)
    open_map('beacon-1')
    for choice, target in [('aid', 'heal-1'), ('off', None), ('east', 'east')]:
        button = page.locator(f'[data-guide="{choice}"]')
        button.tap()
        page.clock.run_for(96)
        check(button.get_attribute('aria-pressed') == 'true', 'guide selection lost')
        route = page.locator('[data-route-target]')
        check(route.get_attribute('data-route-target') == target if target else not route.count(), choice)
    check(observe(page) == before, 'route changes advanced the run')
    page.screenshot(path=str(args.evidence / 'fps-guide-map.png'))
    resume()

    def move(key, duration):
        page.keyboard.down(key)
        page.clock.run_for(duration)
        page.keyboard.up(key)
        page.clock.run_for(200)
        return observe(page)

    move('d', 315)
    page.screenshot(path=str(args.evidence / 'fps-guide-takeoff.png'))
    page.keyboard.down('w')
    page.clock.run_for(250)
    takeoff = observe(page)
    check(takeoff['jumpHeight'] > 0.45 and not takeoff['clearedPads'], f'east takeoff: {takeoff}')
    page.locator('#qa-pause').click()
    page.clock.run_for(180)
    check(observe(page) == takeoff, 'paused traversal changed position or circuit')
    page.keyboard.up('w')
    page.locator('#qa-pause').click()
    canvas.focus()
    east = move('w', 265)
    check(east['clearedPads'] == ['east'], f'east rail: {east}')
    open_map('west')
    check(page.locator('[data-guide="east"]').is_disabled(), 'completed pad still pinnable')
    resume()
    page.keyboard.press('j')
    move('s', 645)
    move('q', 635)
    west = move('z', 555)
    check(west['clearedPads'] == ['east', 'west'], f'west rail: {west}')
    move('d', 315)
    bridge = move('w', 570)
    check(bridge['clearedPads'] == ['east', 'west', 'bridge'], f'bridge rail: {bridge}')
    check('3/3' in page.locator('[data-fps-jump]').inner_text(), 'missing circuit result')
    open_map('beacon-1')
    check(page.locator('[data-guide="mission"]').get_attribute('aria-pressed') == 'true', 'mission not restored')
    resume()
    terrace = move('w', 475)
    check(18.7 < terrace['py'] < 19.3, f'walked through the terrace: {terrace}')
    page.locator('[data-fps-jump]').tap()
    canvas.focus()
    crossed = move('w', 450)
    check(crossed['py'] > 21 and crossed['jumpHeight'] == 0, f'touch jump: {crossed}')
    for width, height in [(1280, 900), (390, 844), (844, 390)]:
        page.set_viewport_size({'width': width, 'height': height})
        page.clock.run_for(120)
        in_view(page, '.extinction-hud-dock button, .extinction-intel-button')
        box = page.locator('[data-fps-jump]').bounding_box()
        check(box['width'] >= 43.5 and box['height'] >= (43.5 if width < 900 else 39.5), f'jump target: {box}')
        page.screenshot(path=str(args.evidence / f'fps-traversal-{width}x{height}.png'))
    print('Circuit, pause, keyboard and touch traversal passed', crossed)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4173')
    parser.add_argument('--offline-dir')
    parser.add_argument('--evidence', type=Path, default=Path('/tmp/fps-traversal'))
    parser.add_argument('--executable')
    parser.add_argument('--require-art', action='store_true')
    args = parser.parse_args()
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, executable_path=args.executable)
        page = browser.new_page(viewport={'width': 1280, 'height': 900}, has_touch=True)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        traverse(page, args)
        check(not errors, errors)
        browser.close()


if __name__ == '__main__':
    main()
