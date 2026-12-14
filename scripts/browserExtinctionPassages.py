#!/usr/bin/env python3
"""Reach a gate in every FPS arena through input and verify the live map."""
import argparse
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


def exercise(page, args, mode, label, lang, touch):
    load_scene(page, 'fps', lang, args)
    page.clock.install(time=REPLAY_EPOCH)
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(resolve))')
    page.clock.pause_at(REPLAY_START)
    page.locator('.extinction-mode-options button').filter(has=page.locator('strong', has_text=label)).click()
    page.clock.run_for(48)
    plan = page.locator(f'[data-arena-plan="{mode}"]')
    check(plan.is_visible(), 'selected mode lacks a plan')
    page.evaluate('seed => window.__sceneQA.prepareReplay(seed)', scenario_seed(mode))
    page.get_by_role('button', name='DEMARRER RUN' if lang == 'fr' else 'START RUN', exact=True).click()
    page.locator('.fps-royale-canvas').focus()
    page.clock.run_for(96)
    start = observe(page)
    check(start['arena'] == mode, 'selection and simulation differ')
    a, b = start['gates']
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
    page.screenshot(path=str(args.evidence / f'{mode}-map.png'))
    page.keyboard.press('e')
    page.clock.run_for(4200)
    check(observe(page) == crossed, 'map consumed active time or activated a gate')
    page.keyboard.press('Escape')
    page.clock.run_for(80)
    check(not plan.is_visible(), 'map not closed')
    if mode == 'extraction':
        page.clock.run_for(4020)
        page.locator('[data-fps-passage="A"]').tap()
        back = observe(page)
        check(back['crossings'] == 2 and back['px'] == a['wx'] and back['py'] == a['wy'], f'return: {back}')
    print('PASS', mode, 'touch' if touch else 'keyboard', crossed, flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4173')
    parser.add_argument('--offline-dir')
    parser.add_argument('--evidence', type=Path, default=Path('/tmp/extinction-passages'))
    parser.add_argument('--executable')
    parser.add_argument('--require-art', action='store_true')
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
