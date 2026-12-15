"""Exercise the four OC routes with QA opponents or eight native boards with their campaign rosters."""
import argparse
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

# Keep the authored positions and terrain. Schedule one agent on successive
# turns to isolate the choice of route from random enemy attacks.
TURN = """() => {
  const e = window.__tacticsAudit.engine;
  e.timers.clear();
  e.turnQueue = [{ unit:e.heroes[0], type:'hero' }];
  e.startTurn();
  e.syncActorsToCamera();
  return e.battlefield.campaignKind;
}"""

ROUTES = {
    8802: ('proof', ['2,1'], 'Preuve A', 'Evidence A'),
    8805: ('gates', ['1,1', '2,1'], 'Sceller', 'Seal'),
    8808: ('relay', ['1,1'], '', ''),
    8811: ('locks', ['2,2', '3,1'], 'Ouvre F2', 'Opens F2')
}


def check(browser, args, mission, width, height, lang):
    kind, route, fr, en = ROUTES[mission]
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(8000)
    name = f'{mission}-{width}'
    try:
        page.goto(args.url.rstrip('/') + f'/scripts/fixtures/tactics-lifecycle.html?campaign={mission}&lang={lang}')
        page.wait_for_function('window.__tacticsAudit?.engine && !window.__tacticsAudit.engine.disposed')
        for index, cell in enumerate(route):
            assert page.evaluate(TURN) == kind
            open_plan = page.locator('[data-campaign-plan]')
            expect(open_plan).to_be_enabled()
            page.wait_for_timeout(250)
            if not index:
                page.screenshot(path=args.output / f'{name}-board.png')
            open_plan.tap() if width < 900 else open_plan.click()
            select = page.locator('.tactics-campaign-plan > select')
            select.select_option(cell)
            if index == len(route) - 1:
                expect(select.locator('option:checked')).to_contain_text(fr if lang == 'fr' else en)
                assert page.locator('.tactics-campaign-plan').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
                page.screenshot(path=args.output / f'{name}-plan.png')
            confirm = page.locator('.tactics-campaign-plan .tactics-confirm-cell')
            confirm.tap() if width < 900 else confirm.click()
            page.wait_for_function("""cell => {
                const h = window.__tacticsAudit.engine.heroes[0];
                return h.gridX+','+h.gridY === cell;
            }""", arg=cell)
            page.get_by_role('button', name='FINIR LE TOUR' if lang == 'fr' else 'END TURN').click()
        state = page.evaluate("""() => {
            const e = window.__tacticsAudit.engine;
            return [e.objectiveProgress, e.escortUnit?.gridX, e.getTileAt(5,1)?.type, e.getTileAt(4,3)?.type];
        }""")
        if kind == 'relay':
            assert state[1] == 2, state
        else:
            assert state[0] == 1, state
        if kind == 'locks':
            assert state[2] == 'lightCover', state
        if kind == 'gates':
            assert state[3] == 'portalSpawn', state
        page.wait_for_timeout(220)
        page.screenshot(path=args.output / f'{name}-arrival.png')
        assert not errors, errors
        print(name, lang, kind, 'OK', state, flush=True)
    except Exception:
        print(errors, page.locator('body').inner_text()[:750], flush=True)
        page.screenshot(path=args.output / f'{name}-failure.png')
        raise
    finally:
        page.close()


# Loading the production component is important here. The engine in isolation
# receives the whole universe pool, while the component also handles fusions.
SECTORS = {
    60011: 'boilers', 60021: 'locks', 60041: 'airlock', 60050: 'scales',
    60060: 'decrees', 60070: 'witnesses', 60081: 'roots', 60141: 'glyphs',
}


def check_sector(browser, args, mission, width, height, lang):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    try:
        page.goto(args.url.rstrip('/') + f'/scripts/fixtures/tactics-lifecycle.html?sector={mission}&lang={lang}',
                  wait_until='domcontentloaded')
        page.wait_for_function('window.__tacticsAudit?.engine && window.__tacticsAudit.updates >= 4')
        state = page.evaluate("""() => {
          const e = window.__tacticsAudit.engine;
          return { id:e.stage.id, rule:e.battlefield.sectorRule, expected:e.stage.bossName,
            team:e.heroes.length, guards:e.enemies.filter(u=>!u.isBoss).length,
            commanders:e.enemies.filter(u=>u.isBoss).map(u=>u.name) };
        }""")
        assert state['id'] == mission and state['rule'] == SECTORS[mission], state
        assert state['team'] == state['guards'] == 3, state
        assert state['expected'] and state['commanders'] == [state['expected']], state
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if width < height:
            expect(page.locator('.combat-boss-hud')).to_be_visible()
            expect(page.locator('.tactics-terrain-dock')).to_be_visible()
            page.wait_for_function("""() => document.querySelector('.combat-boss-hud').getBoundingClientRect().bottom
                <= document.querySelector('.tactics-terrain-dock').getBoundingClientRect().top""")
        page.screenshot(path=args.output / f'{mission}-{width}-sector.png')
        assert not errors, errors
        print('PASS', mission, width, state['expected'], flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4496')
    parser.add_argument('--chromium')
    parser.add_argument('--sectors', action='store_true', help='Check the eight native campaign rosters')
    parser.add_argument('--output', type=Path, default=Path('/tmp/niv-tactique-shots'))
    args = parser.parse_args()
    if urlparse(args.url).hostname not in ('127.0.0.1', 'localhost', '::1'):
        parser.error('Requires a local server')
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for profile in [(1366, 840, 'fr'), (390, 844, 'en')]:
            for mission in (SECTORS if args.sectors else ROUTES):
                run = check_sector if args.sectors else check
                run(browser, args, mission, *profile)
        browser.close()
