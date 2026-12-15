"""Nexus terrain choices on real campaign stages in the RPG lifecycle fixture."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def visit(browser, args, stage, width, height, lang, index, count):
    touch = width < 1000
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch, reduced_motion='reduce')
    page.set_default_timeout(20000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(f'{args.url}/scripts/fixtures/rpg-lifecycle.html?lang={lang}&mission={stage}',
              wait_until='domcontentloaded', timeout=60000)
    page.wait_for_function('window.__rpgAudit?.engine?.terrain && !window.__rpgAudit.engine.disposed')
    page.wait_for_timeout(350)
    tag = f'{stage}-{width}-{lang}'

    def capture(step):
        page.screenshot(path=args.output / f'{tag}-{step}.png')

    def prepare():
        # Only the readiness and enemy clocks are controlled. All choices,
        # confirmations, rendering and mission effects use the live handlers.
        page.evaluate('''() => {
          const e = window.__rpgAudit.engine;
          const h = e.heroes[0];
          h.atb = 100;
          e.enemyGlobalRecovery = 600;
          if (!e.beginTargeting(h,'simple')) throw Error('Cannot select');
        }''')

    def activate(button):
        if touch:
            button.tap()
        else:
            button.focus()
            page.keyboard.press('Enter')

    panel = page.locator(f'.rpg-terrain-order[data-site="{stage}"]')
    options = panel.locator('button')
    button = options.nth(index)
    capture('arena')
    for cancel in (True, False):
        prepare()
        expect(options).to_have_count(count)
        activate(button)
        expect(button).to_have_attribute('aria-pressed', 'true')
        assert page.evaluate('''() => {
          const e = window.__rpgAudit.engine;
          return e.terrain.claimed.size === 0 && !e.terrain.holds.size && e.heroes[0].atb === 100;
        }''')
        assert panel.evaluate('''el => [el, ...el.querySelectorAll('button'), el.closest('.combat-targeting-overlay')]
            .every(n => n.scrollWidth <= n.clientWidth + 1 && n.getBoundingClientRect().width > 0)''')
        if cancel:
            capture('choix')
        activate(page.locator('.rpg-commit > button').nth(int(cancel)))
        expect(panel).to_have_count(0)
        if cancel:
            assert page.evaluate('''() => {
              const e = window.__rpgAudit.engine;
              return !e.targeting && !e.terrain.claimed.size && !e.terrain.holds.size && e.heroes[0].atb === 100;
            }''')
    if stage == 8807:
        page.wait_for_function('i => window.__rpgAudit.engine.terrain.holds.get(i)?.ticks > 3', arg=index)
        capture('borne')
    page.wait_for_function('i => window.__rpgAudit.engine.terrain.claimed.has(i)', arg=index)
    if stage == 8809:
        assert page.evaluate('window.__rpgAudit.engine.terrain.shield === 80')
    page.wait_for_timeout(400)
    capture('effet')
    assert not errors, errors
    print(tag, 'touch' if touch else 'keyboard', 'preview, cancel, confirm and effect OK', flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4379')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/niv-rpg-shots'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as library:
        browser = library.chromium.launch(executable_path=args.chromium)
        for stage, index, count in [(8801, 2, 3), (8804, 0, 4), (8807, 1, 4), (8809, 1, 3)]:
            for width, height, lang in [(1365, 900, 'fr'), (390, 844, 'en'), (844, 390, 'fr')]:
                visit(browser, args, stage, width, height, lang, index, count)
        browser.close()
