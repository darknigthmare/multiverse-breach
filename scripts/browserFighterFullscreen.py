"""Local Fighter viewport and pause navigation on real controls, with no session shell."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def run(browser, args, width, height, lang, touch, solo):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch)
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.route('**/*', lambda route: route.continue_() if urlparse(route.request.url).hostname in
               ('127.0.0.1', 'localhost') else route.abort())
    page.set_default_timeout(25000)
    output = args.output / f'fighter-{width}-{lang}'

    def capture(step):
        page.screenshot(path=f'{output}-{step}.png')

    def inspect_scene():
        assert page.evaluate('''() => {
          const c = document.querySelector('canvas.fighter-mode-canvas');
          const r = c.getBoundingClientRect();
          return r.left === 0 && r.top === 0 && r.width === innerWidth && r.height === innerHeight
            && Math.abs(c.width/c.height - r.width/r.height) < .005
            && !document.querySelector('.combat-scene-fill, .fighter-duel-hud kbd');
        }''')
        expect(page.locator('.duel-pause-button')).to_be_visible()
        if touch:
            expect(page.locator('[data-seat="player"] [data-action="light"] svg')).to_be_visible()
            assert page.evaluate('''() => [...document.querySelectorAll('.fighter-touch-controls button')]
              .every(b => b.getAttribute('aria-label') && b.getBoundingClientRect().width >= 44
              && b.getBoundingClientRect().height >= 44 && b.getBoundingClientRect().right <= innerWidth)''')
        else:
            expect(page.locator('.fighter-touch-controls')).to_be_hidden()

    try:
        page.goto(args.url.rstrip('/') + '/scripts/fixtures/fighter-lifecycle.html?scenario=rhythm&fullscreen=1'
                  + f'&lang={lang}&solo={int(solo)}', wait_until='domcontentloaded')
        page.wait_for_function('window.__fighterLifecycle?.engine?.getActive("player")')
        page.evaluate('''() => {
          window.e = __fighterLifecycle.engine;
          __fighterLifecycle.prepare(); e.announcementTimer = 0;
          Object.assign(e.getActive('player'), {x:328, guard:76, meter:40});
          e.getActive('cpu').x = 610;
        }''')
        page.wait_for_function('e.timer < 98.75')
        inspect_scene()
        capture('game')
        if touch:
            page.locator('.duel-pause-button').tap()
        else:
            page.keyboard.down('d')
            page.keyboard.press('p' if solo else 'Escape')
        page.wait_for_function('e.paused')
        dialog = page.locator('.fighter-pause[open]')
        expect(dialog.locator('[data-kit-side]')).to_have_count(2)
        frozen = page.evaluate('__fighterLifecycle.snapshot()')
        expect(dialog.locator('[data-kit-id="arca_mirelle"] [data-move="special"] strong')).to_contain_text(
            page.evaluate('e.getSnapshot().player.technique.name'))
        assert page.evaluate('''() => [...document.querySelectorAll('.fighter-pause[open], .fighter-pause-body')]
          .every(d=> d.scrollWidth <= d.clientWidth + 1)''')
        capture('moves')
        page.keyboard.press('g')
        dialog.locator('[data-kit-side="player"] button').nth(1).click()
        expect(dialog.locator('[data-kit-id="arca_oryn"]')).to_be_visible()
        assert page.evaluate('__fighterLifecycle.snapshot()') == frozen
        dialog.locator('[data-page="inputs"]').click()
        capture('inputs')
        if touch:
            dialog.locator('.resume-duel').tap()
        else:
            page.keyboard.press('p' if solo else 'Escape')
        page.wait_for_function('!e.paused && e.timer < ' + str(frozen['timer']))
        assert page.evaluate('!e.inputs.player.right && e.getActive("player").id==="arca_mirelle"')
        page.keyboard.up('d')
        page.keyboard.press('2')
        page.wait_for_function('e.getActive("player").id==="arca_oryn"')
        page.keyboard.press('Escape')
        expect(dialog.locator('[data-kit-id="arca_oryn"]')).to_be_visible()
        page.keyboard.press('Escape')
        page.wait_for_function('!e.paused')
        if not solo:
            page.keyboard.press('p')
            page.wait_for_function('e.getActive("cpu").action?.type==="light" && !e.paused')
        assert not errors, errors
        print(width, height, lang, 'PASS full viewport, move sheets, input pause, resume and swap', flush=True)
    except Exception:
        capture('error')
        print(width, errors, flush=True)
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4422')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/fighter-fullscreen'))
    options = parser.parse_args()
    assert urlparse(options.url).hostname in ('localhost', '127.0.0.1')
    options.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=options.chromium)
        for profile in [(1440, 900, 'fr', False, False), (390, 844, 'en', True, False),
                        (844, 390, 'fr', True, False), (320, 640, 'fr', True, False),
                        (1920, 720, 'en', False, True)]:
            run(chromium, options, *profile)
        chromium.close()
