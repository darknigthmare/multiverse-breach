"""Exercise the RPG cover control with prepared gauges on real campaign stages."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

def run(browser, args, width, height, lang, mission):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 1000,
                            reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(18000)
    page.goto(f'{args.url}/scripts/fixtures/rpg-lifecycle.html?lang={lang}&mission={mission}',
              wait_until='domcontentloaded', timeout=60000)
    page.wait_for_function('window.__rpgAudit?.engine && !window.__rpgAudit.engine.disposed', timeout=50000)
    page.wait_for_timeout(500)
    page.evaluate("""() => {
      const e = window.__rpgAudit.engine;
      // Keep the same forecast while capturing the two input states on slow CI.
      // Release recovery below and wait for the real attack to consume the order.
      e.enemyGlobalRecovery = 240;
      e.enemies.forEach(unit => { unit.cooldown = 999; unit.atb = 0; });
      e.heroes.forEach(h => { h.atb = 100; });
      const attacker = e.enemies.find(unit => {
        unit.atb = 81;
        if (e.getEnemyIntent()?.cover) return true;
        unit.atb = 0;
        return false;
      });
      if (!attacker) throw new Error('No compatible attack');
      window.guardTest = e.getEnemyIntent().cover;
    }""")
    btn = page.locator('.rpg-interpose')
    expect(btn).to_be_enabled()
    switch = page.locator('.rpg-guard-next')
    expect(switch).to_be_enabled()
    first, second = page.evaluate('() => [window.guardTest.guardId, window.guardTest.next.id]')
    expect(btn).to_have_attribute('data-guard', first)
    if width < 1000:
        switch.tap()
    else:
        switch.press('Enter')
    expect(btn).to_have_attribute('data-guard', second)
    assert page.evaluate('window.__rpgAudit.engine.heroes.every(hero => hero.atb === 100)')
    page.screenshot(path=str(args.output / f'rpg-guard-choice-{width}.png'))
    expect(btn).to_have_attribute('data-guard', second)
    assert btn.evaluate("""el => {
      const box = el.getBoundingClientRect();
      return box.height >= 44 && el.contains(document.elementFromPoint(box.x + box.width/2, box.y + box.height/2));
    }""")
    if width < 1000:
        btn.tap()
    else:
        btn.click()
    expect(btn).to_have_attribute('aria-pressed', 'true')
    expect(switch).to_have_count(0)
    expect(page.locator('[data-threat=guarded]')).to_have_count(1)
    state = page.evaluate("""() => {
      const e = window.__rpgAudit.engine;
      const guard = e.resolveActor(window.guardTest.next.id, 'player');
      if (e.resolveActor(window.guardTest.guardId, 'player').atb !== 100) throw Error('Wrong guard charged');
      return [guard.name,guard.atb, e.getEnemyIntent().cover.percent];
    }""")
    assert 65 <= state[1] < 85 and state[2] >= 65, state
    page.screenshot(path=str(args.output / f'rpg-cover-{width}.png'))
    page.evaluate('window.__rpgAudit.engine.enemyGlobalRecovery = 0')
    page.wait_for_function('!window.__rpgAudit.engine.getEnemyIntent()?.cover?.active')
    assert not errors, errors
    print(mission, width, state, 'OK', flush=True)
    page.close()

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4313')
    parser.add_argument('--output', type=Path, default=Path('/tmp/rpg-cover'))
    parser.add_argument('--chromium')
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as lib:
        b = lib.chromium.launch(executable_path=args.chromium)
        for case in [(1365,900,'fr','meridian_grand_clock'), (390,844,'fr','japan_yomi_stair'),
                     (844,390,'en','uchronia_one_history_engine')]:
            run(b, args, *case)
        b.close()
