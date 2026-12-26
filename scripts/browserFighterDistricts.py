"""District relay in the unlocked custom-battle lobby fixture.

Serve the output of node scripts/fixtures/buildDistrictLobby.mjs on loopback
(port 4826 by default). This build exposes the engine as window.qaFighter.
The test moves both actors to known positions, silences CPU input and skips
the introductory countdown. Jumps use actual DOM controls and the game clock.
"""
from pathlib import Path
from shutil import which
import argparse

from playwright.sync_api import sync_playwright, expect


def run(browser, options, lang, width, height, world, mode):
    touch = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch,
                            reduced_motion='reduce')
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))

    def capture(step):
        page.screenshot(path=options.output / f'fighter-{lang}-{width}-{step}.png')

    def jump():
        # Both selected worlds send plate A to the right. Recharge and bonus
        # are left unchanged, so the second jump is a genuine continuation.
        page.evaluate("""() => {
            const strip = qaFighter.arena.lanes.find(l => l.pad === 0);
            actor.x=(strip.left+strip.right)/2;
            actor.vx=0;
        }""")
        if touch:
            cdp = page.context.new_cdp_session(page)
            def point(action, index):
                rect = page.locator('.fighter-touch-controls [data-seat=player] [data-action='+action+']').bounding_box()
                return dict(id=index, x=rect['x']+rect['width']/2, y=rect['y']+rect['height']/2)
            move = point('right', 1)
            cdp.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=[move]))
            cdp.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=[move, point('jump', 2)]))
        else:
            page.keyboard.down('d')
            page.keyboard.press('z')
            page.keyboard.down('s')
        page.wait_for_function('actor.leap?.targets && actor.y < qaFighter.groundY - 30')
        if touch:
            cdp.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
            cdp.detach()
        else:
            page.keyboard.up('d')
        page.wait_for_function('!actor.leap && actor.y === qaFighter.groundY')
        if not touch:
            page.keyboard.up('s')

    try:
        page.goto(options.url.rstrip('/') + '/scripts/fixtures/custom-battle-lobby.html?mode=Fighter&lang=' + lang,
                  wait_until='domcontentloaded')
        steps = page.locator('.custom-lobby-steps button')
        steps.nth(2).click()
        selector = page.locator('[data-fighter-district]')
        selector.select_option(world)
        expect(selector).to_have_value(world)
        steps.nth(3).click()
        page.locator('.custom-lobby-actions button').last.click()
        page.wait_for_function('window.qaFighter && !qaFighter.disposed && qaFighter.getActive("player")')
        actual = page.evaluate("""() => {
          const e = qaFighter;
          e.countdown=0;
          e.announcementTimer=0;
          e.opponentControl='p2';
          window.actor=e.getActive('player');
          actor.meter=0;
          actor.guard=10;
          e.getActive('cpu').x=894;
          return e.universe;
        }""")
        assert actual == world, actual
        page.wait_for_function('qaFighter.timer < 98.7')
        hud = page.locator('.duel-side[data-side=player] [data-landing]')
        expect(hud).to_be_visible()
        jump()
        page.wait_for_function('qaFighter.arena.charges.player.follow')
        expect(page.locator('[data-link-target]').first).to_be_visible()
        capture('first')
        page.locator('.duel-pause-button').click()
        page.locator('dialog[open] [data-page=arena]').click()
        expect(page.locator('dialog [data-district-guide]')).to_have_attribute('data-district-guide', mode)
        page.wait_for_function('qaFighter.paused')
        capture('guide')
        page.locator('dialog .resume-duel').click()
        page.wait_for_function('qaFighter.arena.charges.player.cooldown === 0')
        assert page.evaluate('!!qaFighter.arena.charges.player.follow')
        capture('ready')
        jump()
        expect(hud).to_have_attribute('data-linked', 'true')
        capture('linked')
        assert page.evaluate("""() => {
          const f=qaFighter.arena.field;
          return actor.meter===f.district.reward.amount+2*(f.short.resource==='meter'?f.short.amount:f.long.amount);
        }""")
        assert not errors, errors[:4]
        print(world, width, lang, 'relay, controls, pause and bonus OK', flush=True)
    except Exception:
        capture('error')
        print(world, errors[:4], page.evaluate("""()=>[window.actor?.leap,window.qaFighter?.arena.charges,
          window.qaFighter?.arena.field?.district?.mode]"""), flush=True)
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4826')
    parser.add_argument('--output', type=Path, default=Path('/tmp/duel-districts'))
    parser.add_argument('--chromium', default=which('chromium'))
    parser.add_argument('--profile', choices=('desktop', 'mobile', 'both'), default='both')
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        app = pw.chromium.launch(executable_path=args.chromium)
        if args.profile != 'mobile':
            run(app, args, 'fr', 1280, 800, 'Halo', 'defense')
        if args.profile != 'desktop':
            run(app, args, 'en', 390, 844, 'Resident Evil', 'outage')
        app.close()
