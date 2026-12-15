"""Step native GameCanvas keyboard controls from a prepared pad in original campaign missions."""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

STATE = """() => {
    const e = window.__meleeCourse.engine;
    const h = e.getActiveHero();
    return {x:h.x, y:h.y, vy:h.vy, airborne:h.airJumps, state:h.state, ground:e.platforms[0].y,
            surface:e.platforms.indexOf(e.isOnGround(h)), realm:e.realmFlow?.rule, taken:e.arena.field?.taken.size};
}"""


def verify(browser, args, mission, width, height, lang):
    errors = []
    page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion='reduce')
    page.set_default_timeout(20000)
    page.on('pageerror', lambda err: errors.append(str(err)))
    prefix = f'{mission}-{width}'

    def advance(count):
        page.evaluate('n => window.__meleeCourse.left = n', count)
        page.wait_for_function('window.__meleeCourse.left === 0')
        return page.evaluate(STATE)

    try:
        page.goto(args.url.rstrip('/') + f'/scripts/fixtures/campaign-platforms.html?mission={mission}&lang={lang}')
        local = isinstance(mission, str)
        page.wait_for_function('window.__meleeCourse?.engine?.' + ('realmFlow' if local else 'arena.field'))
        before = advance(1)
        assert before['surface'] == 0, before
        page.keyboard.down('Space')
        rising = advance(10)
        assert rising['vy'] < 0, rising
        page.keyboard.up('Space')
        if local:
            for _ in range(10):
                top = advance(8)
                if top['surface'] > 0:
                    break
            assert top['realm'] and top['surface'] > 0 and top['y'] < top['ground'], top
            assert not errors, errors
            page.screenshot(path=args.output / f'{prefix}-sommet.png')
            print(prefix, lang, top['realm'], 'top', top['surface'], 'OK', flush=True)
            return
        top = advance(75)
        assert top['surface'] > 0 and top['airborne'] == 1 and top['y'] < 210, top
        page.screenshot(path=args.output / f'{prefix}-sommet.png')
        page.keyboard.down('s')
        page.keyboard.down('Space')
        falling = advance(2)
        assert falling['vy'] > 0 and falling['airborne'] == 1, falling
        page.keyboard.up('Space')
        bottom = advance(32)
        page.keyboard.up('s')
        assert bottom['surface'] >= 0 and bottom['y'] > top['y'], bottom
        assert not errors, errors
        page.screenshot(path=args.output / f'{prefix}-descente.png')
        print(prefix, lang, 'pad', before['surface'], 'top', top['surface'], 'drop', bottom['surface'], 'OK', flush=True)
    except Exception:
        print(prefix, errors, page.locator('body').inner_text()[:280], flush=True)
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4468')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for entry in [(8803, 1440, 900, 'fr'), (8806, 844, 390, 'en'), (8810, 390, 844, 'fr'), (8812, 1365, 768, 'fr'),
                      ('neon_rainline_bazaar', 1366, 768, 'fr'), ('aether_coppermarket', 390, 844, 'en'),
                      ('alien_nym_living_moon', 844, 390, 'fr')]:
            verify(browser, args, *entry)
        browser.close()
