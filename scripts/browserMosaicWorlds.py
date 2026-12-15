"""Walk three live world districts and return to the Gallery through the real portal.

Serve the built scripts/fixtures/city-extinction.html with its public files.
The fixture restores the arrival through a saved location. All subsequent
changes use in-game controls. The QA observer is read-only throughout the walk.
"""
import argparse
from pathlib import Path
from urllib.parse import urlencode, urlsplit

from playwright.sync_api import expect, sync_playwright


WORLDS = [
    ('Naruto', 'universe-naruto', 'village'),
    ('Halo', 'universe-halo', 'orbital'),
    ('Resident Evil', 'universe-resident-evil', 'noir'),
]


def walk(browser, args, world, district, biome, width, height):
    mobile = width < 600
    lang = 'en' if mobile else 'fr'
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=mobile,
                            reduced_motion='reduce' if mobile else 'no-preference')
    page.set_default_timeout(45000)
    origin = urlsplit(args.url).netloc
    page.route('**/*', lambda route: route.continue_() if urlsplit(route.request.url).netloc == origin else route.abort())
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    plan = page.locator('.mosaic-district-map')
    choice = plan.locator('.mosaic-local-routes select')

    def press(control):
        control.tap() if mobile else control.click()

    def capture(step):
        page.screenshot(path=args.output / f'{district}-{width}-{step}.png')

    def here():
        return page.evaluate('''() => {
            const {t, player: {x,y}} = __sceneQA.snapshot();
            return {t, x, y};
        }''')

    def show_map():
        page.keyboard.press('m')
        expect(plan).to_be_visible()
        expect(plan).to_have_attribute('data-map-biome', biome)
        assert plan.evaluate('node => node.scrollWidth <= node.clientWidth + 1')

    def travel(key, x, y):
        show_map()
        before = here()
        gate_closed = page.evaluate('__sceneQA.state().obstacles.some(o => o.id === "landmark-pass")')
        assert gate_closed == key.startswith('relay/'), (key, gate_closed)
        expect(plan.locator('.mosaic-plan-key .open')).to_have_count(0 if gate_closed else 1)
        lines = plan.locator('svg polyline')
        line_count = lines.count()
        if key.startswith('walk/'):
            press(plan.locator('.mosaic-walk-stops button').nth(['cascade','baths','lotus'].index(key.split('/')[1])))
            expect(choice).to_have_value(key)
        else:
            choice.select_option(key)
        go = plan.locator('[data-map-walk="' + key + '"]')
        expect(go).to_be_visible()
        expect(lines).to_have_count(line_count + 2)
        if key == 'relay/relay-B':
            plan.locator('.mosaic-plan-graphic').scroll_into_view_if_needed()
            capture('plan')
        assert here() == before, 'Map did not pause the simulation'
        press(go)
        expect(plan).to_be_hidden()
        page.wait_for_function('''([x,y]) => {
            const state = __sceneQA.snapshot();
            return state?.destination && Math.hypot(state.player.x-x, state.player.y-y) > 30;
        }''', arg=[before['x'], before['y']])
        page.wait_for_function('''([x,y]) => {
            const state = __sceneQA.snapshot();
            return state && !state.destination && Math.hypot(x-state.player.x, y-state.player.y) < 3;
        }''', arg=[x, y])
        after = here()
        assert after['t'] > before['t'] + 100, 'Expected a walk, not a jump to the destination'
        print(world, width, key, 'walked', after, flush=True)

    def interact():
        if mobile:
            press(page.locator('.mosaic-world-controls button').last)
        else:
            page.keyboard.press('e')

    try:
        query = urlencode(dict(mode='city', lang=lang, catalog='full', district=world))
        page.goto(args.url + '?' + query, wait_until='domcontentloaded')
        page.locator('.mosaic-rpg-canvas').wait_for()
        page.wait_for_function('''id => __sceneQA.saved?.districtId === id && __sceneQA.snapshot()?.t > 12''', arg=district)
        initial = here()
        assert (initial['x'], initial['y']) == (820, 760), initial
        capture('arrival')
        # The toolbar toggles the same sessionPaused prop as the parent game.
        pause = page.locator('#qa-pause')
        press(pause)
        page.wait_for_timeout(200)
        frozen = here()
        page.keyboard.down('ArrowLeft')
        page.wait_for_timeout(260)
        page.keyboard.up('ArrowLeft')
        assert here() == frozen
        press(pause)
        page.wait_for_function('t => __sceneQA.snapshot().t > t + 3', arg=frozen['t'])
        assert here()['x'] == initial['x']
        relays = [('B', 2590, 416), ('A', 360, 1525)] if world == 'Naruto' else [('B', 180, 1040), ('A', 1740, 245)]
        for label, x, y in relays:
            travel('relay/relay-' + label, x, y)
            capture('relay-' + label)
            interact()
            page.wait_for_function('''([id,label]) => __sceneQA.characterMissions?.cityRelays?.[id]?.[label] === true''',
                                   arg=[district, label])
        if world == 'Naruto':
            for key, x, y in [('lotus', 1090, 1620), ('baths', 2540, 810), ('cascade', 2225, 416)]:
                travel('walk/' + key, x, y)
                page.wait_for_function('''([id,stop]) => __sceneQA.characterMissions?.cityPromenades?.[id]?.includes(stop)''',
                                       arg=[district, key])
                capture(key)
            show_map()
            expect(plan.locator('.mosaic-walk-stops strong')).to_contain_text('3/3')
            page.keyboard.press('Escape')
            expect(plan).to_be_hidden()
        travel('portal/back-' + district, 820, 910)
        interact()
        page.wait_for_function('''() => __sceneQA.saved?.districtId === 'threads' ''')
        assert (here()['x'], here()['y']) == (220, 700)
        capture('gallery')
        assert not errors, errors
        print(world, width, lang, 'pause, two relays, gate and portal OK', flush=True)
    except Exception:
        print(world, width, errors, page.evaluate('window.__sceneQA?.snapshot()?.player'), flush=True)
        capture('failure')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', required=True, help='Local URL of city-extinction.html without a query')
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    parser.add_argument('--output', type=Path, required=True)
    options = parser.parse_args()
    if urlsplit(options.url).hostname not in {'localhost', '127.0.0.1', '::1'}:
        parser.error('Use a local fixture server')
    options.output.mkdir(exist_ok=True, parents=True)
    expect.set_options(timeout=12000)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=options.chromium)
        for profile in [(1280, 760), (390, 844)]:
            for entry in WORLDS:
                walk(chromium, options, *entry, *profile)
        chromium.close()
