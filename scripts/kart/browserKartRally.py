"""Drive a rally in the isolated React fixture, checking both cameras and the career boundary."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def probe(browser, args, track, w, h, lang, mode, relay=None):
    page = browser.new_page(viewport={'width': w, 'height': h}, reduced_motion='reduce', has_touch=w < 900)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*', lambda route: route.continue_() if urlparse(route.request.url).hostname
               in ('localhost', '127.0.0.1') else route.abort())
    name = f'{track}-{mode}-{w}'
    try:
        page.goto(args.base + '/scripts/fixtures/race-lifecycle.html?lang=' + lang + ('&palette' if w >= 1000 else ''), wait_until='domcontentloaded')
        page.locator('input[value=rally]').check()
        if mode == '2d':
            page.get_by_role('radio', name='2D · sprites', exact=True).check()
        page.locator('[data-pilot-id=arca_mirelle]').click()
        if relay:
            page.locator('button[data-series=city]').click()
            page.locator('.race-preflight-section:has(.kart-series) input[type=search]').fill(relay)
            expect(page.locator('.race-track-option')).to_have_count(1)
            expect(page.locator('.kart-course-map circle')).to_have_count(2)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.locator('.race-track-option').screenshot(path=args.evidence / (name + '-track.jpg'))
        page.locator(f'.race-track-option[data-track-id="{track}"]').click()
        if relay:
            brief = page.locator('.kart-district-brief')
            expect(brief).to_contain_text('Tour de Westminster' if lang == 'fr' else 'Ridge mast')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('.race-preflight-launch button').click()
        page.wait_for_function('window.__raceLifecycle?.engine?.keys?.laneAssist')
        # Leave React's real input dispatch active and advance the simulation
        # at 60 Hz to capture identical physical positions in each camera.
        page.evaluate('''() => {
          window.audit = window.__raceLifecycle;
          window.before = JSON.stringify(audit.collection.raceCareer);
          window.e = audit.engine;
          window.step = e.update.bind(e, 1/60);
          e.update = () => {};
          for (let i = 0; i < 600 && e.getRouteGuidance()?.type !== "rally"; i++) step();
        }''')
        left = page.locator('button[data-rally=jump]')
        expect(left).to_be_visible()
        if w < 900:
            box = left.bounding_box()
            session = page.context.new_cdp_session(page)
            session.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [
                {'x': box['x'] + box['width']/2, 'y': box['y'] + box['height']/2}]})
        else:
            page.locator('canvas.race-mode-canvas').focus()
            page.keyboard.down('ArrowLeft')
        page.wait_for_function('e.keys.left')
        page.evaluate('''() => {
          for (let i = 0; i < 300 && e.getRouteGuidance()?.gap > 145; i++) step();
        }''')
        if mode == '3d':
            page.wait_for_function('e.renderer3D?.getTelemetry().drivers.every(d => d.status === "ready")')
            assert page.evaluate('e.renderer3D.gl.getError()') == 0
        if w >= 1000:
            page.wait_for_function('''() => {
              const spec = e.player.kartSpec;
              if (!spec.spritePalette) return false;
              const original = {...spec, spritePalette: null};
              const records = e.renderer3D?.driverTextures || e.driverBusts;
              const picked = [...records].find(([key, value]) =>
                key.startsWith(spec.spritePalette.id) && value)?.[1];
              if (!picked) return false;
              const a = picked.bitmap || picked.image;
              const b = e.renderer3D ? e.renderer3D._driver(original).bitmap
                : e.getCharacterDriverBust(original, picked.source, e.driverImages.get(picked.source))?.image;
              if (!b || a.width !== b.width || a.height !== b.height) return false;
              const rgba = canvas => canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
              const first = rgba(a), second = rgba(b);
              return first.every((v, i) => i % 4 !== 3 || v === second[i])
                && first.some((v, i) => v !== second[i]);
            }''')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.wait_for_timeout(220)
        page.screenshot(path=args.evidence / (name + '.jpg'), quality=93)
        assert page.evaluate('''() => {
          for (let i = 0; i < 300 && !e.rally.count; i++) step();
          return e.player.air > 0 && e.rally.seen[0];
        }''')
        if w < 900:
            session.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else:
            page.keyboard.up('ArrowLeft')
        page.wait_for_function('!e.keys.left')
        page.evaluate('''() => {
          for (let i = 0; i < 3600 && !e.finished; i++) {
            const fork = e.getRouteGuidance()?.type === 'rally';
            const right = e.player.lap % 2 === 1;
            e.setInput({autoAccel:true, laneAssist:true, left:fork && !right, right:fork && right});
            step();
          }
        }''')
        expect(page.locator('.race-result-banner')).to_contain_text('4/4')
        result = page.evaluate('''() => [audit.exits.length, audit.exits[0].report.rally.count,
                                  before === JSON.stringify(audit.collection.raceCareer)]''')
        assert result == [1, 4, True], result
        page.screenshot(path=args.evidence / (name + '-result.jpg'), quality=93)
        assert not errors, errors
        print(name, '4/4, career unchanged, OK', flush=True)
    except Exception:
        print(name, errors, page.locator('body').inner_text()[-500:], flush=True)
        page.screenshot(path=args.evidence.parent / ('niv-kart-error-' + name + '.jpg'))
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
        for profile in [('kart-28-days-later-cdc13260', 390, 844, 'fr', '3d', 'extremite du pont'),
                        ('kart-the-thing-c87ba310', 1120, 760, 'en', '2d', 'Ridge mast'),
                        ('nexus_archive_loop', 1440, 900, 'fr', '3d'),
                        ('nexus_archive_loop', 390, 844, 'fr', '3d'),
                        ('fragment_frostway', 844, 390, 'en', '3d'),
                        ('nexus_archive_loop', 1120, 760, 'en', '2d')]:
            probe(browser, options, *profile)
        browser.close()
