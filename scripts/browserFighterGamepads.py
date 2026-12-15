"""Standard controller transitions on the real FighterMode, using two simulated browser pads."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def play(browser, args, width, height, lang):
    page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion='reduce')
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("""window.pads = [0,1].map(index => ({
        id:'QA standard pad '+index, index, mapping:'standard', connected:true, axes:[0,0],
        buttons:Array.from({length:16}, () => ({pressed:false, value:0}))
      }));
      Object.defineProperty(navigator,'getGamepads',{configurable:true, value:() => pads});""")

    def capture(name):
        page.screenshot(path=args.output / f'{width}-{name}.png')

    def frame(script):
        page.evaluate('() => { ' + script + '; return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))) }')

    try:
        page.goto(args.url.rstrip('/') + '/scripts/fixtures/fighter-lifecycle.html?scenario=rhythm&lang=' + lang,
                  wait_until='domcontentloaded')
        page.wait_for_function('window.__fighterLifecycle?.engine?.getActive("player")')
        frame('window.e=__fighterLifecycle.engine; __fighterLifecycle.prepare()')
        frame('pads[0].buttons[6].pressed=true; pads[1].buttons[13].pressed=true')
        page.wait_for_function('e.getActive("player").guarding && e.getActive("cpu").crouching')
        expect(page.locator('.duel-side[data-gamepad=true]')).to_have_count(2)
        capture('guard')
        frame('pads[1].buttons[9].pressed=true')
        expect(page.locator('dialog[open] [data-kit-side]')).to_have_count(2)
        frame('pads[1].buttons[9].pressed=false')
        frame('pads[1].buttons[5].pressed=true')
        expect(page.locator('dialog[open] .fighter-pad-guide')).to_be_visible()
        frame('pads[1].buttons[5].pressed=false')
        frame('pads[1].buttons[7].pressed=true')
        page.wait_for_function('document.querySelector(".fighter-pause-body").scrollTop>0')
        frame('pads[1].buttons[7].pressed=false')
        page.wait_for_function('e.paused')
        capture('start')
        frame('pads[1].buttons[9].pressed=false')
        frame('pads[0].buttons[9].pressed=true')
        page.wait_for_function('!e.paused')
        frame('pads[0].buttons[9].pressed=false')
        assert page.evaluate('!e.inputs.player.guard && !e.inputs.cpu.down')
        frame('pads[0].buttons[6].pressed=false; pads[1].buttons[13].pressed=false; __fighterLifecycle.prepare()')
        frame('pads[0].buttons[2].pressed=true')
        link = page.locator('.duel-side[data-side=player][data-phase=chain]')
        expect(link).to_contain_text('SUITE' if lang == 'fr' else 'LINK')
        expect(link.locator('kbd')).to_have_count(0)
        capture('chain')
        frame('pads[0].buttons[3].pressed=true')
        page.wait_for_function('e.getActive("player").action?.type === "heavy"')
        frame('pads[0].buttons[2].pressed=false; pads[0].buttons[3].pressed=false')
        page.wait_for_function('e.canTag("cpu",1)')
        frame('pads[1].buttons[5].pressed=true')
        page.wait_for_function('e.getTeam("cpu").activeIndex === 1')
        frame('pads[1].buttons[5].pressed=false; pads[1].axes[0]=1; pads[0]=null')
        page.wait_for_function('e.inputs.cpu.right && !e.inputs.player.right')
        expect(page.locator('.duel-side[data-side=player][data-gamepad=false]')).to_have_count(1)
        frame('Object.defineProperty(navigator,"getGamepads",{value:()=>{throw new Error("blocked")}})')
        page.keyboard.down('q')
        page.wait_for_function('!e.inputs.cpu.right && e.inputs.player.left')
        page.keyboard.up('q')
        assert not errors, errors
        print(width, height, lang, 'PASS P1 + P2, pause, neutral resume, link, tag, disconnect, keyboard', flush=True)
    except Exception:
        capture('error')
        print(width, errors, page.evaluate('window.e?.inputs'), flush=True)
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4552')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/relai-combat-shots'))
    options = parser.parse_args()
    options.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=options.chromium)
        for profile in [(390, 844, 'fr'), (1440, 900, 'en'), (320, 640, 'en'), (844, 390, 'fr')]:
            play(browser, options, *profile)
        browser.close()
