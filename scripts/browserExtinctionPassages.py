#!/usr/bin/env python3
"""Exercise gates and the live map or time a role parry in each FPS arena."""
import argparse
from math import hypot
from pathlib import Path

from playwright.sync_api import sync_playwright
from browserCityExtinction import check, in_view, load_scene
from browserSceneServices import REPLAY_EPOCH, REPLAY_START, aim, scenario_seed


CASES = [
    ('extraction', 'Solo Extraction', 'fr', 1280, 900),
    ('last_signal', 'Last Signal', 'en', 844, 390),
    ('infestation', 'Infestation', 'fr', 390, 844),
    ('hunt', 'Champion Hunt', 'en', 1280, 900),
]


def observe(page):
    return page.evaluate("""() => {
      const {t,px,py,angle,crossings,gateReadyAt,arena}=window.__sceneQA.state();
      return {t,px,py,angle,crossings,gateReadyAt,arena:arena.id,gates:arena.gates};
    }""")


def exercise_parry(page, args, mode, lang, touch):
    def stats():
        return page.evaluate("""() => {
          const {t,hp,armor,skillCooldown,parries}=window.__sceneQA.state();
          return {t,hp,armor,skillCooldown,parries};
        }""")

    meters = {'extraction': 'beacon', 'infestation': 'time', 'last_signal': 'signal', 'hunt': 'trail'}
    check(page.locator(f'[data-fps-meter="{meters[mode]}"]').is_visible(), 'incorrect mission gauge')
    if touch:
        box = page.get_by_role('button', name='AVANT' if lang == 'fr' else 'FORWARD', exact=True).bounding_box()
        point = {'id': 1, 'x': box['x'] + box['width'] / 2, 'y': box['y'] + box['height'] / 2}
        cdp = page.context.new_cdp_session(page)
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [point]})
        page.clock.run_for(465)
        cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        cdp.detach()
    else:
        page.keyboard.down('w')
        page.clock.run_for(465)
        page.keyboard.up('w')
    check(observe(page)['py'] > 5, 'forward control failed')
    role = page.locator('[data-role-skill]')
    for _ in range(40):
        page.clock.run_for(100)
        if role.get_attribute('data-contact') == 'counter':
            break
    check(role.get_attribute('data-contact') == 'counter', 'no counter prompt')
    in_view(page, '.extinction-hud-dock button, .extinction-intel-button')
    before = stats()
    page.screenshot(path=str(args.evidence / f'{mode}-counter.png'))
    if touch:
        role.tap()
    else:
        page.keyboard.press('Shift')
    page.clock.run_for(360)
    after = stats()
    check(after['parries'] == 1 and after['skillCooldown'] > 0 and role.is_disabled(), f'parry failed: {after}')
    check(after['hp'] == before['hp'] and after['armor'] == before['armor'], 'contact dealt damage')
    check(role.get_attribute('data-contact') == 'parried', 'no parry feedback')
    page.screenshot(path=str(args.evidence / f'{mode}-parried.png'))
    print('PASS', mode, 'touch' if touch else 'keyboard', before, after, flush=True)


def exercise_doors(page, args, mode, touch, plan):
    def snapshot():
        return page.evaluate("""() => {
          const {arena,routeChoice,t,px,py}=window.__sceneQA.state();
          return {mask:arena.mask, walls:arena.obstacles.length,routeChoice,t,px,py};
        }""")

    def select_switch(number):
        page.locator('.extinction-intel-button').click()
        page.clock.run_for(96)
        target = plan.locator(f'[data-guide="switch-{number}"]')
        if touch:
            target.tap()
        else:
            target.focus()
            page.keyboard.press('Enter')
        page.clock.run_for(48)
        check(plan.locator(f'[data-route-target="switch-{number}"]').count() == 1, 'no switch route')
        check(plan.locator(f'[data-map-switch="{number}"][data-open=false]').count() == 1, 'wrong switch state')

    def close_map():
        page.keyboard.press('Escape')
        page.locator('.fps-royale-canvas').focus()
        page.clock.run_for(64)

    start = snapshot()
    check(start['mask'] == 0, 'doors must start closed')
    page.screenshot(path=str(args.evidence / f'{mode}-doors.png'))
    select_switch(1)
    check(snapshot()['t'] == start['t'], 'map consumed play time')
    close_map()
    page.keyboard.down('w')
    page.clock.run_for(296)
    page.keyboard.up('w')
    page.clock.run_for(240)
    button = page.locator('[data-fps-switch="1"]')
    check(button.is_visible() and button.is_enabled(), f'no door prompt {snapshot()}')
    in_view(page, '.extinction-hud-dock button, .extinction-intel-button')
    page.screenshot(path=str(args.evidence / f'{mode}-switch.png'))
    if touch:
        button.tap()
    else:
        page.keyboard.press('e')
    page.clock.run_for(64)
    opened = snapshot()
    check(opened['mask'] == 1 and opened['walls'] == start['walls'] - 1, f'closed door {opened}')
    check(opened['routeChoice'] == 'mission' and not button.is_visible(), 'stale prompt or route')
    page.screenshot(path=str(args.evidence / f'{mode}-opened.png'))
    select_switch(2)
    check(plan.locator('[data-map-switch="1"][data-open=true]').count() == 1, 'map did not update')
    check(plan.locator('[data-guide="switch-1"]').is_disabled(), 'used switch can still be pinned')
    page.keyboard.press('e')
    page.clock.run_for(96)
    check(snapshot()['mask'] == 1 and snapshot()['t'] == opened['t'], 'interaction in pause')
    plan.locator('svg').scroll_into_view_if_needed()
    page.screenshot(path=str(args.evidence / f'{mode}-map.png'))
    close_map()
    # Leave clearance for inertia at the first doorway and the bridge rail.
    bends = {'extraction': [(0, 7.35)], 'last_signal': [(-2.6, 11.3), (-2.6, 14.3)]}
    target = page.evaluate('() => window.__sceneQA.state().arena.controls[1]')
    for x, y in [*bends.get(mode, []), (target['wx'], target['wy'])]:
        position = observe(page)
        aim(page, position, x, y)
        page.keyboard.down('w')
        page.clock.run_for(round(64 * hypot(x - position['px'], y - position['py'])))
        page.keyboard.up('w')
        page.clock.run_for(240)
    second = page.locator('[data-fps-switch="2"]')
    check(second.is_visible() and second.is_enabled(), f'no second prompt {snapshot()}')
    if touch:
        second.tap()
    else:
        page.keyboard.press('e')
    page.clock.run_for(64)
    both = snapshot()
    check(both['mask'] == 3 and both['walls'] == start['walls'] - 2, f'second door {both}')
    check(both['routeChoice'] == 'mission' and not second.is_visible(), 'second pin or prompt still active')
    page.screenshot(path=str(args.evidence / f'{mode}-both.png'))
    print('PASS', mode, 'touch' if touch else 'keyboard', snapshot(), flush=True)


def exercise(page, args, mode, label, lang, touch):
    load_scene(page, 'fps', lang, args)
    page.clock.install(time=REPLAY_EPOCH)
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(resolve))')
    page.clock.pause_at(REPLAY_START)
    page.locator('.extinction-mode-options button').filter(has=page.locator('strong', has_text=label)).click()
    page.clock.run_for(48)
    plan = page.locator(f'[data-arena-plan="{mode}"]')
    check(plan.is_visible(), 'selected mode lacks a plan')
    if args.doors:
        check(plan.get_attribute('data-arena-layout') == 'classic', 'classic map was not default')
        page.locator('[data-fps-layout="switches"]').click()
        page.clock.run_for(48)
        check(plan.get_attribute('data-arena-layout') == 'switches', 'layout selection failed')
        check(plan.locator('[data-map-switch]').count() == 2, 'missing switches')
        page.locator('.fps-royale-canvas').screenshot(path=str(args.evidence / f'{mode}-preview.png'))
        plan.scroll_into_view_if_needed()
        page.screenshot(path=str(args.evidence / f'{mode}-selection.png'))
    page.evaluate('seed => window.__sceneQA.prepareReplay(seed)', scenario_seed(mode))
    page.get_by_role('button', name='DEMARRER RUN' if lang == 'fr' else 'START RUN', exact=True).click()
    page.locator('.fps-royale-canvas').focus()
    page.clock.run_for(96)
    start = observe(page)
    check(start['arena'] == mode, 'selection and simulation differ')
    if args.parry:
        return exercise_parry(page, args, mode, lang, touch)
    if args.doors:
        return exercise_doors(page, args, mode, touch, plan)
    a, b = start['gates']
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(100)
    options = plan.locator('[data-guide-via]')
    check(options.count() == 3 and options.evaluate_all('''buttons => buttons.every(button => {
        const box = button.getBoundingClientRect();
        return box.width >= 44 && box.height >= 44 && box.left >= 0 && box.right <= innerWidth;
    })'''), 'travel comparison inaccessible')
    plan.locator('[data-guide="aid"]').click()
    via_a = plan.locator('[data-guide-via="gate-A"]')
    if touch:
        via_a.tap()
    else:
        via_a.focus()
        page.keyboard.press('Enter')
    page.clock.run_for(96)
    check(plan.locator('[data-route-target="gate-A"]').count() == 1, 'entry not selected')
    check(plan.locator('[data-route-after="heal-1"]').count() == 1, 'missing exit leg to cache')
    check(start == observe(page), 'an itinerary moved the player')
    page.screenshot(path=str(args.evidence / f'{mode}-itinerary.png'))
    page.keyboard.press('Escape')
    page.locator('.fps-royale-canvas').focus()
    page.clock.run_for(64)
    aim(page, start, a['wx'], a['wy'])
    page.clock.run_for(64)
    page.screenshot(path=str(args.evidence / f'{mode}-entrance.png'))
    page.keyboard.down('w')
    page.clock.run_for(450)
    page.keyboard.up('w')
    page.clock.run_for(220)
    entry = page.locator('[data-fps-passage="B"]')
    check(entry.is_visible() and entry.is_enabled(), f'gate A unavailable: {observe(page)}')
    in_view(page, '.extinction-hud-dock button, .extinction-intel-button')
    if touch:
        entry.tap()
    else:
        page.keyboard.press('e')
    page.clock.run_for(64)
    crossed = observe(page)
    check(crossed['crossings'] == 1 and crossed['px'] == b['wx'] and crossed['py'] == b['wy'], f'exit: {crossed}')
    check(page.locator('[data-fps-passage="A"]').is_disabled(), 'no lockout')
    page.screenshot(path=str(args.evidence / f'{mode}-arrival.png'))
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(160)
    check(plan.is_visible(), 'missing in-game map')
    check(plan.locator('[data-route-target="heal-1"]').count() == 1, 'aid guidance was not restored')
    check(plan.locator('[data-passage-wait]').is_visible(), 'cooldown not shown on map')
    controls = plan.locator('[data-guide]')
    check(controls.count() == 6, 'missing route or pad selection')
    check(controls.evaluate_all('''buttons => buttons.every(button => {
        const box = button.getBoundingClientRect();
        return box.width >= 44 && box.height >= 44 && box.left >= 0 && box.right <= innerWidth;
    })'''), 'small or horizontally clipped route target')
    bridge = plan.locator('[data-guide="bridge"]')
    if touch:
        bridge.tap()
    else:
        bridge.focus()
        page.keyboard.press('Enter')
    page.clock.run_for(100)
    check(bridge.get_attribute('aria-pressed') == 'true', 'jump route not selected')
    check(plan.locator('[data-route-target="bridge"]').count() == 1, 'map did not follow guide')
    plan.locator('[data-guide-via="gate-B"]').click()
    page.clock.run_for(100)
    check(plan.locator('[data-route-target="gate-B"]').count() == 1, 'return route unavailable')
    check(plan.locator('[data-route-after="bridge"]').count() == 1, 'return route lost the pad')
    check(observe(page) == crossed, 'changing the route consumed play time')
    page.screenshot(path=str(args.evidence / f'{mode}-map.png'))
    page.keyboard.press('e')
    page.clock.run_for(4200)
    check(observe(page) == crossed, 'map consumed active time or activated a gate')
    page.keyboard.press('Escape')
    page.clock.run_for(80)
    check(not plan.is_visible(), 'map not closed')
    page.clock.run_for(4020)
    check(page.locator('[data-fps-passage="A"]').is_enabled(), 'return gate still locked')
    if touch:
        page.locator('[data-fps-passage="A"]').tap()
    else:
        page.locator('.fps-royale-canvas').focus()
        page.keyboard.press('e')
    back = observe(page)
    check(back['crossings'] == 2 and back['px'] == a['wx'] and back['py'] == a['wy'], f'return: {back}')
    page.locator('.extinction-intel-button').click()
    page.clock.run_for(100)
    check(plan.locator('[data-route-target="bridge"]').count() == 1, 'pad guidance was not restored')
    print('PASS', mode, 'touch' if touch else 'keyboard', back, flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4173')
    parser.add_argument('--offline-dir')
    parser.add_argument('--evidence', type=Path, default=Path('/tmp/extinction-passages'))
    parser.add_argument('--executable')
    parser.add_argument('--require-art', action='store_true')
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--parry', action='store_true', help='exercise role counter timing instead of gates')
    group.add_argument('--doors', action='store_true', help='exercise the alternate switch-controlled layouts')
    parser.add_argument('--case', choices=[case[0] for case in CASES])
    args = parser.parse_args()
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, executable_path=args.executable)
        for mode, label, lang, width, height in CASES:
            if args.case and args.case != mode:
                continue
            page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=True, is_mobile=width < 900)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            exercise(page, args, mode, label, lang, width < 900)
            check(not errors, errors)
            page.close()
        browser.close()


if __name__ == '__main__':
    main()
