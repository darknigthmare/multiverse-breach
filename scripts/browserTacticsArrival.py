"""Plan, cancel, then confirm an attack after walking in a local GameCanvas session."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright

# The engine owns all movement and attack resolution. Only setup uses a prepared position.
SETUP = """side => {
    const e = window.__tacticsAudit.engine;
    e.timers.clear();
    e.obstacles = [];
    e.objective = 'rout';
    const hero = e.heroes[1], foe = e.enemies[0];
    foe.name = 'Écho';
    const place = (unit, x) => {
        Object.assign(unit, {gridX:x,gridY:2,gridZ:0,surfaceId:'ground:'+x+':2',state:'idle',stateTimer:0});
    };
    place(hero, 4); place(foe, 6);
    const [caster,target] = side === 'hero' ? [hero, foe] : [foe, hero];
    caster.secondary = { name:'Prisme', type:'bullet', dmg:1.5, cd:3,
      tacticsProfile:{delivery:'ranged',effect:'damage',shape:'single',range:1,targetSide:'enemy'} };
    caster.cooldown = 0;
    e.turnQueue = [{ type:side, unit:caster }, { type:side === 'hero'?'enemy':'hero', unit:target }];
    e.startTurn();
    e.selectTerrainSurface(caster.surfaceId);
    e.syncActorsToCamera();
    return {hp:target.currentHp, surface:target.surfaceId, turns:e.turnsElapsed};
}"""


def check(browser, args, width, height, side, lang):
    touch = width < 900
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(12000)
    try:
        page.goto(args.url.rstrip('/') + '/scripts/fixtures/tactics-lifecycle.html?arrival&lang=' + lang)
        page.wait_for_function('window.__tacticsAudit?.engine?.verticalTerrain && !window.__tacticsAudit.engine.disposed')
        before = page.evaluate(SETUP, side)
        board = page.locator('canvas[tabindex="0"]').first
        select = page.locator('.tactics-arrival select')
        confirm = page.locator('.tactics-confirm-cell')
        order = 'aim:secondary:' + before['surface']
        if touch:
            point = board.evaluate("""canvas => {
                const e = window.__tacticsAudit.engine;
                const {x, y} = e.gridToScreen(5, 2, true, 'ground:5:2');
                const rect = canvas.getBoundingClientRect();
                const scale = Math.min(rect.width/canvas.width, rect.height/canvas.height);
                return [rect.left + rect.width/2 + (x - canvas.width/2)*scale,
                    rect.top + rect.height/2 + (y - canvas.height/2)*scale];
            }""")
            page.touchscreen.tap(*point)
        else:
            board.press('ArrowRight' if side == 'hero' else 'ArrowLeft')
        select.select_option(order)
        if touch:
            page.locator('.tactics-arrival-summary button').tap()
        else:
            board.press('Backspace')
        expect(select).to_have_value('')
        select.select_option(order)
        expect(confirm).to_contain_text('Avancer et viser' if lang == 'fr' else 'Move and aim')
        state = "window.__tacticsAudit.engine."
        assert page.evaluate(state + 'movementSpent') == 0
        assert page.evaluate(state + 'activeUnit.cooldown') == 0
        assert page.evaluate(state + 'turnsElapsed') == before['turns']
        for control in [select, confirm]:
            assert control.evaluate("""el => {
                const b = el.getBoundingClientRect();
                return b.left >= 0 && b.right <= innerWidth+1 && b.height >= 44 &&
                  el.contains(document.elementFromPoint(b.left+b.width/2, b.top+b.height/2));
            }"""), control
        page.screenshot(path=args.output / f'{width}-{side}-plan.png')
        if touch:
            confirm.tap()
        else:
            board.press('Enter')
        page.wait_for_function(state + "actionPhase === 'action' && " + state + "selectedAction === 'secondary'")
        page.locator('[data-tactics-forecast=action]').wait_for(state='attached')
        assert page.evaluate(state + 'movementSpent') == 1
        assert page.evaluate(state + 'turnsElapsed') == before['turns']
        assert page.evaluate(state + 'activeUnit.cooldown') == 0
        assert page.evaluate(state + 'verticalTerrain.selectedSurfaceId') == before['surface']
        hp = state + ('enemies[0]' if side == 'hero' else 'heroes[1]') + '.currentHp'
        assert page.evaluate(hp) == before['hp']
        page.screenshot(path=args.output / f'{width}-{side}-target.png')
        if touch:
            confirm.tap()
        else:
            board.press('Enter')
        page.wait_for_function('(turns) => window.__tacticsAudit.engine.turnsElapsed === turns + 1', arg=before['turns'])
        assert page.evaluate(hp) < before['hp']
        assert not errors, errors
        print(width, height, lang, side, 'cancel, plan, move, aim, confirm OK', flush=True)
    except Exception:
        print(errors, page.locator('body').inner_text()[:800], flush=True)
        page.screenshot(path=args.output / f'{width}-{side}-failed.png')
        raise
    finally:
        page.close()


def check_campaign(browser, args, mission):
    page = browser.new_page(viewport=dict(width=390, height=844), has_touch=True, reduced_motion='reduce')
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    try:
        page.goto(args.url.rstrip('/') + f'/scripts/fixtures/tactics-lifecycle.html?campaign={mission}')
        page.wait_for_function('window.__tacticsAudit?.engine && !window.__tacticsAudit.engine.disposed')
        before = page.evaluate("""() => {
            const audit = window.__tacticsAudit;
            audit.prepare('move');
            const e = audit.engine;
            const target = e.enemies[0];
            Object.assign(target, {gridX:3, gridY:2, name:'Écho'});
            e.activeUnit.simple = {name:'Prisme', dmg:1.5, type:'bullet',
                tacticsProfile:{effect:'damage', delivery:'ranged', shape:'single', range:1, targetSide:'enemy'}};
            e.calculateMovementRange();
            e.syncActorsToCamera();
            return target.currentHp;
        }""")
        page.locator('[data-campaign-plan]').tap()
        page.locator('.tactics-campaign-plan > select').select_option('2,2')
        page.locator('.tactics-arrival select').select_option('aim:simple:3,2')
        confirm = page.locator('.tactics-campaign-plan .tactics-confirm-cell')
        expect(confirm).to_have_text('Avancer et viser')
        assert page.locator('.tactics-campaign-plan').evaluate(
            'el => el.scrollWidth <= el.clientWidth + 1')
        page.screenshot(path=args.output / f'campaign-{mission}-plan.png')
        confirm.tap()
        expect(confirm).to_have_text('Confirmer la cible')
        hp = 'window.__tacticsAudit.engine.enemies[0].currentHp'
        assert page.evaluate(hp) == before
        assert page.evaluate('window.__tacticsAudit.engine.movementSpent') == 1
        page.screenshot(path=args.output / f'campaign-{mission}-target.png')
        confirm.tap()
        assert page.evaluate(hp) < before
        assert not errors, errors
        print(mission, 'campaign move, aim, confirm OK', flush=True)
    except Exception:
        print(errors, page.locator('body').inner_text()[:800], flush=True)
        page.screenshot(path=args.output / f'campaign-{mission}-failed.png')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4486')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/tactics-arrival'))
    args = parser.parse_args()
    if urlparse(args.url).hostname not in ('127.0.0.1', 'localhost', '::1'):
        parser.error('Requires a local server')
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for mission in [8802, 8805, 8808, 8811]:
            check_campaign(browser, args, mission)
        for profile in [(390, 844, 'hero', 'fr'), (320, 640, 'enemy', 'en'),
                        (844, 390, 'hero', 'en'), (1440, 900, 'enemy', 'fr')]:
            check(browser, args, *profile)
        browser.close()
