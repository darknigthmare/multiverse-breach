"""Exercise the campaign puzzle UI against the real GameCanvas on local Vite.

Skip the approach waves and set HP/ATB for each threshold. All choices, retries,
command costs and the victory transition use the production gameplay code.
"""
import argparse
import os
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

# The fourth column is an incorrect attempt. The fifth contains valid choices.
CASES = [
    ('meridian_grand_clock', (1365, 900), 'fr', [2, 11, 5, 8], [[11, 2, 5, 8], [0, 9, 6, 3], [7, 10, 1, 4]]),
    ('japan_yomi_stair', (390, 844), 'fr', [0, 2], [[2, 0], [0, 1], [1, 2, 0]]),
    ('uchronia_one_history_engine', (844, 390), 'en', [1, 0], [[2, 0], [1, 3]]),
]


def play(browser, base, output, mission, viewport, lang, wrong, steps):
    width, height = viewport
    page = browser.new_page(viewport={'width': width, 'height': height}, reduced_motion='reduce')
    errors = []
    # The Vite page loads the full roster as separate modules before the arena.
    page.add_init_script('performance.setResourceTimingBufferSize(10000)')
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', lambda route: route.continue_() if urlparse(route.request.url).netloc == urlparse(base).netloc else route.abort())
    try:
        page.goto(f'{base}/scripts/fixtures/rpg-lifecycle.html?lang={lang}&mission={mission}',
                  wait_until='domcontentloaded', timeout=60000)
        page.wait_for_function('window.__rpgAudit?.engine && !window.__rpgAudit.engine.disposed', timeout=60000)
        page.wait_for_function("""() => {
          const art = window.__rpgAudit.engine.stage.stageArt;
          const paths = performance.getEntriesByType('resource').filter(e => e.decodedBodySize > 0)
            .map(entry => new URL(entry.name).pathname);
          return paths.includes(art) && paths.includes(art.split('/stages/')[0] + '/backdrop.png');
        }""")
        assert page.evaluate("""() => {
          const e = window.__rpgAudit.engine;
          e.enemyGlobalRecovery = 1000000;
          for (let i = 0; i < 3 && !e.getOriginalFinaleState(); i++) {
            e.enemies.forEach(enemy => { enemy.currentHp = 0; });
            e.update();
          }
          return e.getOriginalFinaleState()?.step === 0;
        }""")
        panel = page.locator('.original-finale')
        choices = panel.locator('.original-finale-choices button, .original-finale-dial button')
        submit = panel.locator('.original-finale-commit')
        for step, sequence in enumerate(steps):
            page.evaluate("""() => {
              const e = window.__rpgAudit.engine;
              for (const hero of e.heroes) hero.atb = 100;
              e.applyDamage(e.heroes[0], e.enemies.find(enemy => enemy.isWorldBoss), 1000000);
            }""")
            command = page.locator('.combat-mission-command')
            expect(command).to_be_visible()
            if step == 0:
                # The real canvas, including the closest lane and HP bars,
                # must finish above the controls even on a short landscape phone.
                assert page.evaluate("""() => {
                  const box = selector => document.querySelector(selector).getBoundingClientRect();
                  const arena = box('.combat-stage-canvas'), dock = box('.combat-hud-dock');
                  const boss = box('.combat-boss-hud'), tools = box('.combat-hud-tools');
                  return arena.height > 100 && arena.bottom <= dock.top + 1
                    && boss.top >= tools.bottom && dock.bottom <= innerHeight;
                }"""), (mission, width, height)
                page.screenshot(path=output / f'{mission}-{width}-scene.png')
            command.click()
            expect(panel).to_be_visible()
            if mission == 'meridian_grand_clock':
                expect(panel.get_by_role('timer')).to_be_visible()
            if step == 0:
                for key in wrong:
                    choices.nth(key).click()
                submit.click()
                expect(panel.locator('[aria-live]')).to_contain_text('ATB')
                assert page.evaluate('window.__rpgAudit.engine.getSelectedHero().atb') == 100
                expect(submit).to_be_disabled()
            for key in sequence:
                choices.nth(key).click()
            expect(submit).to_be_enabled()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            if step == 0:
                page.screenshot(path=output / f'{mission}-{width}.png')
            submit.click()
            page.wait_for_function('step => window.__rpgAudit.engine.originalFinale.step === step', arg=step + 1)
        page.wait_for_function('window.__rpgAudit.engine.gameOver')
        assert page.evaluate('window.__rpgAudit.engine.heroes.some(hero => hero.currentHp > 0)')
        assert not errors, errors
        print(f'{mission} {width}x{height} {lang} OK', flush=True)
    finally:
        page.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--base-url', default='http://127.0.0.1:5188')
    parser.add_argument('--evidence', type=Path, default=Path('.tmp/rpg-finale-evidence'))
    args = parser.parse_args()
    if urlparse(args.base_url).hostname not in ('localhost', '127.0.0.1', '::1'):
        raise ValueError('This fixture requires a local Vite server')
    args.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE'))
        for case in CASES:
            play(browser, args.base_url.rstrip('/'), args.evidence, *case)
        browser.close()


if __name__ == '__main__':
    main()
