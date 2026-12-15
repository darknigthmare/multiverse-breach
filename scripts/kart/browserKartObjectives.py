"""Inspect five objective types and activate a real slipstream burst in the local kart fixture."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def probe(browser, args, track, w, h, lang, mode, burst):
    page = browser.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce', has_touch=w < 900)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', lambda route: route.continue_() if urlparse(route.request.url).hostname
               in ('localhost', '127.0.0.1') else route.abort())
    try:
        page.goto(args.base + '/scripts/fixtures/race-lifecycle.html?lang=' + lang, wait_until='domcontentloaded')
        if mode == '2d':
            page.get_by_role('radio', name='2D · sprites', exact=True).check()
        page.locator('[data-pilot-id=arca_mirelle]').click()
        page.locator(f'.race-track-option[data-track-id="{track}"]').click()
        page.locator('.race-preflight-launch button').click()
        page.wait_for_function('window.__raceLifecycle?.engine?.keys?.laneAssist')
        # Use the regular fixed step until the first natural window, or until
        # the selected marker comes into range. Freeze to inspect the same tick
        # at every resolution, leaving React's real input dispatch running.
        info = page.evaluate('''burst => {
          window.e = window.__raceLifecycle.engine;
          window.step = e.update.bind(e, 1/60);
          e.update = () => {};
          for (let i = 0; i < 4800 && !e.finished; i++) {
            step();
            if (burst ? e.draftWindow > 0 : e.time > 1.4) break;
          }
          return [e.time, e.getTelemetry().objectiveFocus, e.draftWindow];
        }''', burst)
        assert info[1], info
        expect(page.locator('.gameplay-live-status')).to_contain_text(info[1])
        if mode == '3d':
            page.wait_for_function('e.renderer3D?.getTelemetry().drivers.every(d => d.status === "ready")')
            assert page.evaluate('e.renderer3D.gl.getError()') == 0
            # The map footer, including its active target, is part of the
            # overlay footprint. Verify it after the first HUD layout update.
            page.wait_for_function('''() => {
              const canvas = document.querySelector('canvas.race-mode-canvas').getBoundingClientRect();
              const hud = document.querySelector('.race-world-hud').getBoundingClientRect();
              return e.overlayLayout.minimap.y + canvas.top >= hud.bottom;
            }''')
            assert page.evaluate('''() => {
              const canvas = document.querySelector('canvas.race-mode-canvas').getBoundingClientRect();
              const obstacles = Array.from(document.querySelectorAll('.race-touch-controls, .race-cache-card, .race-world-hud'));
              return [e.overlayLayout.minimap, e.overlayLayout.boost].every(rect => {
                const left = canvas.left + rect.x, top = canvas.top + rect.y;
                return left >= 0 && top >= 0 && left + rect.width <= innerWidth && top + rect.height <= innerHeight
                  && obstacles.every(el => {
                    const box = el.getBoundingClientRect();
                    return left >= box.right || top >= box.bottom || top + rect.height <= box.top || left + rect.width <= box.left;
                  });
              });
            }''')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        name = f'{track}-{mode}-{w}'
        page.screenshot(path=args.evidence / (name + '.jpg'), quality=93)
        if burst:
            acc = page.locator('.race-touch-controls button[data-burst]')
            expect(acc).to_be_visible()
            if w < 900:
                box = acc.bounding_box()
                page.touchscreen.tap(box['x'] + box['width']/2, box['y'] + box['height']/2)
            else:
                page.locator('canvas.race-mode-canvas').focus()
                page.keyboard.down('ArrowUp')
            page.wait_for_function('e.draftTapped || e.keys.up')
            page.evaluate('step()')
            assert page.evaluate('e.draftBursts === 1 && e.draftWindow === 0 && e.player.boost >= .89')
            expect(acc).to_have_count(0)
            if w >= 900:
                page.keyboard.up('ArrowUp')
            page.screenshot(path=args.evidence / (name + '-acc.jpg'), quality=93)
        assert not errors, errors
        print(name, info, 'burst' if burst else 'guide', 'OK', flush=True)
    except Exception:
        print(track, errors, page.locator('body').inner_text()[-300:], flush=True)
        page.screenshot(path=args.evidence.parent / ('etape-kart-error-' + track + '.jpg'))
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base', default='http://127.0.0.1:4173')
    parser.add_argument('--evidence', type=Path, required=True)
    parser.add_argument('--browser-executable')
    options = parser.parse_args()
    assert urlparse(options.base).hostname in ('localhost', '127.0.0.1')
    options.evidence.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=options.browser_executable,
                                     args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for profile in [('nexus_archive_loop', 390, 844, 'fr', '3d', True),
                        ('nexus_suture_eight', 1440, 900, 'en', '3d', True),
                        ('nexus_archive_loop', 1120, 760, 'fr', '2d', True),
                        ('anchor_market_dash', 844, 390, 'en', '3d', False),
                        ('portal_hairpin_ritual', 1365, 860, 'fr', '2d', False),
                        ('fragment_frostway', 320, 640, 'fr', '3d', False)]:
            probe(browser, options, *profile)
        browser.close()
