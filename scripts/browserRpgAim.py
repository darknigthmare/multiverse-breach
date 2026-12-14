"""RPG targeting through the actual GameCanvas keyboard and touch handlers."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def run(browser, args, width, height, lang, mission):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 1000,
                            reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(f'{args.url}/scripts/fixtures/rpg-lifecycle.html?lang={lang}&mission={mission}',
              wait_until='domcontentloaded', timeout=60000)
    page.wait_for_function('window.__rpgAudit?.engine && !window.__rpgAudit.engine.disposed', timeout=50000)
    page.wait_for_timeout(500)
    # Prepare a deterministic area ability and full gauge. The cast, hit lists,
    # input, renderer and resource consumption all go through the live engine.
    slots = page.evaluate("""campaign => {
      const e = window.__rpgAudit.engine;
      const side = campaign ? 'player' : 'enemy';
      const caster = campaign ? e.heroes[0] : e.enemies[0];
      caster.secondary = {name: 'Prisme', type: 'bullet', dmg: 1, rpgProfile: {
        shape: 'area', areaRadius: 115, maxTargets: 2, range: 2000
      }};
      caster.atb = 100;
      e.enemyGlobalRecovery = 0;
      if (!e.beginTargeting(caster, 'secondary', side)) throw Error('Cannot start order');
      window.aimCaster = caster;
      return e.getTargetingState().eligibleTargets.map(u => u.shortcut);
    }""", bool(mission))
    assert len(slots) >= 2, slots
    step = page.locator('.rpg-aim-cycle button[aria-keyshortcuts=ArrowRight]')
    expect(step).to_be_enabled(timeout=10000)
    expect(page.locator('.rpg-aim-count')).to_have_count(len(slots))
    selection = page.locator('.rpg-recipients > button[aria-pressed=true]')
    page.keyboard.press(str(slots[0]))
    expect(selection).to_have_attribute('aria-keyshortcuts', str(slots[0]))
    if width < 1000:
        step.tap()
    else:
        page.keyboard.press('ArrowRight')
    expect(selection).to_have_attribute('aria-keyshortcuts', str(slots[1]))
    assert page.evaluate('window.aimCaster.atb === 100')
    page.screenshot(path=str(args.output / f'rpg-aim-{width}.png'))
    page.keyboard.press('ArrowLeft')
    expect(selection).to_have_attribute('aria-keyshortcuts', str(slots[0]))
    page.keyboard.press('Backspace')
    expect(step).to_have_count(0)
    assert page.evaluate('window.aimCaster.atb === 100')
    page.evaluate('''() => {
      const e = window.__rpgAudit.engine;
      e.beginTargeting(window.aimCaster, 'secondary', e.heroes.includes(window.aimCaster) ? 'player' : 'enemy');
    }''')
    expect(step).to_be_enabled()
    page.keyboard.press(str(slots[1]))
    expect(selection).to_have_attribute('aria-keyshortcuts', str(slots[1]))
    if width < 1000:
        page.locator('.rpg-commit > button').first.tap()
    else:
        page.keyboard.press('Enter')
    expect(step).to_have_count(0)
    assert page.evaluate('window.aimCaster.atb < 100')
    assert not errors, errors
    print(mission or 'P2', width, slots, 'OK', flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4313')
    parser.add_argument('--output', type=Path, default=Path('/tmp/rpg-aim'))
    parser.add_argument('--chromium')
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as lib:
        b = lib.chromium.launch(executable_path=args.chromium)
        for case in [(1365, 900, 'fr', 'meridian_grand_clock'), (390, 844, 'en', ''),
                     (844, 390, 'en', 'japan_yomi_stair')]:
            run(b, args, *case)
        b.close()
