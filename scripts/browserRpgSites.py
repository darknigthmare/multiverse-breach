"""Exercise campaign orders and saved outfit rights through GameCanvas."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def verify(browser, args, width, lang, mission, outfit):
    page = browser.new_page(viewport=dict(width=width, height=844),
                            has_touch=width < 900, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(20000)
    try:
        page.goto(args.url.rstrip('/') + '/scripts/fixtures/rpg-lifecycle.html'
                  + f'?lang={lang}&mission={mission}&outfit={outfit}', wait_until='domcontentloaded')
        page.wait_for_function('window.__rpgAudit?.engine?.heroes.length === 3')
        # Prepare two ready allies. The normal targeting UI handles both orders.
        skin = page.evaluate("""() => {
            const e = window.__rpgAudit.engine;
            e.enemies.forEach(h => h.atb = 0);
            e.heroes.forEach(h => h.atb = 100);
            e.selectHero(e.heroes[0].id);
            return e.heroes[0].fieldCollection;
        }""")
        assert skin == ('convergence' if outfit == 'owned' else None), (mission, outfit, skin)
        for k in range(2):
            if k:
                page.evaluate('() => { const e = window.__rpgAudit.engine; e.selectHero(e.heroes[1].id); }')
            page.locator('.combat-primary-actions button').first.click()
            targets = page.locator('.rpg-terrain-options button')
            expect(targets).to_have_count(3)
            targets.nth(k).click()
            expect(targets.nth(k)).to_have_attribute('aria-pressed', 'true')
            if k:
                expect(page.locator('.rpg-terrain-order [role=status]')).to_contain_text('Bonus')
            page.screenshot(path=args.output / f'arc-rpg-{width}-{k}.png')
            page.locator('.rpg-commit button').first.click()
            page.wait_for_function('count => window.__rpgAudit.engine.terrain.claimed.size === count', arg=k + 1)
            page.wait_for_function('window.__rpgAudit.engine.heroes.every(h => !h.actionPending)')
        assert page.evaluate('window.__rpgAudit.engine.terrain.linked')
        assert not errors, errors
        print(mission, width, lang, outfit, 'OK', flush=True)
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
        for entry in [(390, 'fr', 'alien_pale_lattice', 'owned'),
                      (1280, 'en', 'neon_omnia_cathedral', 'owned'),
                      (320, 'fr', 'meridian_grand_clock', 'missing')]:
            verify(browser, args, *entry)
        browser.close()
