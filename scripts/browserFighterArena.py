"""Real two-seat Fighter controls, scripted starting positions in the OC duel harness."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def run(browser, args, width, height, lang, side, method):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True, reduced_motion='reduce')
    page.set_default_timeout(20000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    p1 = side == 'player'
    if method == 'pad':
        page.add_init_script("""window.pad = {id:'duel-pad',mapping:'standard',connected:true,index:1,axes:[0,0],
            buttons: Array.from({length:16}, () => ({pressed:false,value:0}))};
            Object.defineProperty(navigator, 'getGamepads', {value:()=>[null, pad]})""")

    def capture(stage):
        page.screenshot(path=args.output / f'{width}-{method}-{stage}.png')

    try:
        page.goto(args.url.rstrip('/') + '/scripts/fixtures/fighter-lifecycle.html?scenario=rhythm&lang=' + lang,
                  wait_until='domcontentloaded')
        page.wait_for_function('window.__fighterLifecycle?.engine?.getActive("player")')
        page.evaluate("""side => {
          window.e = __fighterLifecycle.engine;
          __fighterLifecycle.prepare(); e.announcementTimer = 0;
          window.a = e.getActive(side); window.b = e.getOpponent(side);
          a.x = side === 'player' ? 66 : 894;
          b.x = side === 'player' ? 128 : 832;
        }""", side)
        page.wait_for_function('e.timer < 98.7')
        capture('corner')
        if method == 'keyboard':
            page.keyboard.down('d')
            page.keyboard.press('z')
        elif method == 'pad':
            page.evaluate('pad.axes[0]=-1; pad.buttons[0].pressed = true')
        else:
            scene = page.locator('.fighter-touch-controls')
            direction = 'right' if p1 else 'left'
            hold = scene.locator(f'[data-seat="{side}"] [data-action="{direction}"]')
            jump = scene.locator(f'[data-seat="{side}"] [data-action="jump"]')
            cdp = page.context.new_cdp_session(page)

            def center(button, index):
                box = button.bounding_box()
                return dict(id=index, x=box['x']+box['width']/2, y=box['y']+box['height']/2)

            direction = center(hold, 1)
            cdp.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=[direction]))
            cdp.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=[direction, center(jump, 2)]))
        page.wait_for_function('a.leap?.boosted && a.y < e.groundY-90')
        if method == 'keyboard':
            page.keyboard.up('d')
        elif method == 'pad':
            page.evaluate('pad.axes[0]=0; pad.buttons[0].pressed = false')
        else:
            cdp.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
        capture('vault')
        page.wait_for_function('!a.leap && a.y === e.groundY')
        result = page.evaluate('[a.x, b.x, a.facing, b.facing, e.arena.id]')
        assert (result[0]-result[1]) * (1 if p1 else -1) > 62, result
        assert result[2] == (-1 if p1 else 1) and result[3] == -result[2]
        capture('landing')
        expect(page.locator('[data-landing="suture"]')).to_have_count(2)
        if method == 'keyboard':
            # Aim the inner jump at the central nexus relay, with an empty meter.
            page.evaluate('''() => {
              const lane = e.arena.lanes[2];
              a.x = (lane.left + lane.right) / 2;
              a.meter = 0;
              b.x = 850;
            }''')
            page.keyboard.down('d')
            page.keyboard.press('z')
            page.wait_for_function('a.leap?.targets && a.y < e.groundY - 20')
            page.keyboard.up('d')
            capture('relay')
            page.wait_for_function('e.arena.charges.player.cooldown > 0')
            assert page.evaluate('a.meter') == 10
            bonus = page.locator('.duel-side[data-side="player"] .duel-landing')
            expect(bonus).to_contain_text('Recharge')
            assert bonus.bounding_box()['y'] + bonus.bounding_box()['height'] < page.locator('.fighter-hud-lineups').bounding_box()['y']
            capture('bonus')
        page.locator('.duel-pause-button').click()
        expect(page.locator('dialog[open] [data-kit-side]')).to_have_count(2)
        page.locator('dialog[open] [data-page="arena"]').click()
        expect(page.locator('dialog [data-arena-guide]')).to_be_visible()
        page.wait_for_function('e.paused')
        capture('guide')
        assert not errors, errors
        print(width, lang, method, side, result, 'PASS corner escape, cross, landing, guide', flush=True)
    except Exception:
        capture('error')
        print(width, errors, page.evaluate('[window.a?.leap, window.e?.inputs]'), flush=True)
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4422')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/niv-duel-shots'))
    options = parser.parse_args()
    options.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=options.chromium)
        for profile in [(1440, 900, 'fr', 'player', 'keyboard'), (390, 844, 'en', 'player', 'touch'),
                        (844, 390, 'fr', 'cpu', 'pad'), (320, 640, 'fr', 'cpu', 'touch')]:
            run(chromium, options, *profile)
        chromium.close()
