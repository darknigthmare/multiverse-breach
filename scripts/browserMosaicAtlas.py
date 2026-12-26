#!/usr/bin/env python3
"""Exercise the city atlas against the city-extinction.html fixture with full ownership.

Walk to an unvisited world on a later Gallery page, recover from manual
interruption and finish all three lookouts. No location or discovery injection.
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect


def play(browser, args, lang, width, height):
    mobile = width < 800
    page = browser.new_page(viewport={'width': width, 'height': height}, has_touch=mobile,
                            reduced_motion='reduce' if mobile else 'no-preference')
    page.set_default_timeout(45000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    qa = 'window.__sceneQA'
    world = 'universe-viridienne-ultime'
    # Keep one ordinary 50 ms city step per frame even on fast headless browsers.
    page.add_init_script("""{
      const raf = window.requestAnimationFrame.bind(window);
      let clock = performance.now(), last;
      window.requestAnimationFrame = f => raf(t => {
        if (t !== last) { clock += 50; last = t; }
        f(clock);
      });
    }""")

    def capture(name):
        page.screenshot(path=args.output / f'atlas-{lang}-{width}-{name}.png')

    def click(selector):
        item = page.locator(selector)
        item.tap() if mobile else item.click()

    def atlas():
        click('.mosaic-compass')
        page.wait_for_function('document.activeElement?.dataset.vista')
        expect(page.locator('.mosaic-atlas button[data-vista]')).to_have_count(3)

    def choose():
        click('.mosaic-atlas-index summary')
        expect(page.locator('[data-trial-count]')).to_contain_text('0/525')
        filters = page.locator('.mosaic-atlas-filters select')
        search = page.locator('.mosaic-atlas-filters input')
        filters.select_option('counters')
        expect(page.locator('[data-guardian-total]')).to_contain_text('0/1575')
        expect(page.locator('[data-guardian-label]')).to_have_count(0)
        filters.select_option('guardians')
        expect(page.locator('[data-guardian-total]')).to_contain_text('0/1050')
        search.fill('Sceau de cire' if lang == 'fr' else 'Wax Seal')
        expect(page.locator('[data-guardian-label]').first).to_be_visible()
        search.fill('')
        filters.select_option('seals')
        expect(page.locator('[data-seal-total]')).to_contain_text('0/1575')
        filters.select_option('interiors')
        expect(page.locator('[data-room-total]')).to_contain_text('0/525')
        search.fill('defense quai ouest' if lang == 'fr' else 'defence west pier')
        expect(page.locator('[data-atlas-district="universe-halo"] [data-room-label]')).to_have_count(1)
        filters.select_option('unvisitedRooms')
        search.fill('archives infiltration' if lang == 'fr' else 'mission office infiltration')
        expect(page.locator('[data-atlas-district="universe-naruto"]')).to_have_count(1)
        search.fill('')
        filters.select_option('workshops')
        expect(page.locator('[data-workshop-total]')).to_contain_text('0/18')
        expect(page.locator('[data-workshop-label]')).to_have_count(6)
        search.fill('miroirs' if lang == 'fr' else 'mirror puzzle')
        expect(page.locator('[data-atlas-district="universe-the-da-vinci-code"]')).to_have_count(1)
        search.fill('reseau electrique' if lang == 'fr' else 'power grid')
        expect(page.locator('[data-atlas-district="universe-sanctum"]')).to_have_count(1)
        search.fill('')
        filters.select_option('challenges')
        search.fill('decontamination')
        expect(page.locator('[data-atlas-district="universe-gtfo"]')).to_contain_text('0/4')
        filters.select_option('unfinishedTrials')
        search.fill('motorball')
        expect(page.locator('[data-atlas-district="universe-gunnm"]')).to_contain_text('0/16')
        search.fill('sept sceaux' if lang == 'fr' else 'seven seals')
        expect(page.locator('[data-atlas-district="universe-hexen"]')).to_contain_text('0/7')
        page.locator('.mosaic-atlas-filters select').select_option('original')
        page.locator('.mosaic-atlas-filters input').fill('Neon Requiem')
        expect(page.locator('[data-atlas-district="universe-neon-requiem"]')).to_have_count(1)
        page.locator('.mosaic-atlas-filters input').fill('Konoha')
        expect(page.locator('[data-atlas-district]')).to_have_count(0)
        page.locator('.mosaic-atlas-filters select').select_option('custom')
        page.locator('.mosaic-atlas-filters input').fill('Neon Requiem')
        expect(page.locator('[data-atlas-district="universe-neon-requiem"]')).to_have_count(1)
        page.locator('.mosaic-atlas-filters select').select_option('adapted')
        expect(page.locator('[data-atlas-district]')).to_have_count(0)
        page.locator('.mosaic-atlas-filters input').fill('island monkey')
        expect(page.locator('[data-atlas-district="universe-secret-of-monkey-island"]')).to_have_count(1)
        page.locator('.mosaic-atlas-filters input').fill('zorro')
        expect(page.locator('[data-atlas-district="universe-zorro"]')).to_have_count(1)
        search.fill('asmrz')
        expect(page.locator('[data-atlas-district="universe-asmrz"]')).to_have_count(1)
        search.fill('unknown district 526')
        expect(page.locator('[data-atlas-district]')).to_have_count(0)
        page.locator('.mosaic-atlas-filters select').select_option('stories')
        search.fill('')
        arrivals = page.locator('canvas[data-arrival][data-ready=true]')
        expect(arrivals).to_have_count(6, timeout=16000)
        assert arrivals.evaluate_all('''cards => {
            const unique = new Set(cards.map(c => c.toDataURL()));
            return unique.size === 6 && cards.every(c =>
                c.dataset.arrival === c.closest('section').dataset.atlasDistrict &&
                c.getContext('2d').getImageData(300,175,1,1).data[3] === 255);
        }''')
        page.locator('.mosaic-atlas-filters').evaluate("e => e.scrollIntoView({block:'start'})")
        capture('arrivals')
        click('.mosaic-atlas-index summary')
        expect(arrivals).to_have_count(0)
        click('.mosaic-atlas-index summary')
        search.fill('chicken run')
        expect(arrivals).to_have_count(1)
        expect(arrivals).to_have_attribute('data-arrival', 'universe-chicken-run')
        expect(page.locator('.mosaic-arrival-story')).to_have_count(0)
        expect(page.locator('[data-atlas-district="universe-chicken-run"]')).to_have_count(1)
        page.locator('.mosaic-atlas-filters input').fill('Neon Requiem')
        expect(page.locator('[data-atlas-district]')).to_have_count(0)
        page.locator('.mosaic-atlas-filters select').select_option('new')
        page.locator('.mosaic-atlas-filters input').fill('viridienne')
        destination = f'[data-atlas-district="{world}"]'
        expect(page.locator(destination + ' [data-discovered=false]')).to_have_count(3)
        page.locator('.mosaic-atlas-filters').evaluate("e => e.scrollIntoView({block:'start'})")
        assert page.locator('.mosaic-atlas').evaluate('e => e.scrollWidth <= e.clientWidth+1')
        capture('plan')
        click(destination + ' [data-atlas-vista="residents"]')
        page.wait_for_function(qa + ".state()?.pendingInteraction?.vistaId === 'residents'")

    def wait_for_view(view):
        page.wait_for_function(f"{qa}.characterMissions?.cityAtlas?.['{world}']?.includes('{view}')")
        page.wait_for_function(qa + '.state()?.destination === null')

    try:
        page.goto(f'{args.url}?mode=city&lang={lang}&catalog=full')
        page.get_by_role('button', name='Plus tard' if lang == 'fr' else 'Later', exact=True).click()
        atlas()
        choose()
        page.keyboard.press('ArrowDown')
        assert page.evaluate(qa + '.state().pendingInteraction === null && !' + qa + '.state().destination')
        assert not page.evaluate(qa + '.characterMissions?.cityAtlas')
        atlas()
        choose()
        page.wait_for_selector('[data-guidance="crossing"]')
        capture('portal')
        page.wait_for_selector('[data-guidance="atlas"]')
        capture('path')
        wait_for_view('residents')
        atlas()
        click('[data-vista="horizon"]')
        wait_for_view('horizon')
        atlas()
        click('.mosaic-postcards summary')
        expect(page.locator('[data-postcard]')).to_have_count(0)
        expect(page.locator('.mosaic-postcards summary')).to_contain_text('0/')
        click('.mosaic-postcards summary')
        expect(page.locator('[data-next-vista]')).to_have_attribute('data-next-vista', 'showcase')
        click('[data-next-vista]')
        wait_for_view('showcase')
        expect(page.locator('.mosaic-compass')).to_contain_text('100')
        capture('mapped')
        atlas()
        expect(page.locator('[data-survey-count="3"]')).to_contain_text('100')
        capture('complete')
        click('.mosaic-postcards summary')
        postcard = page.locator('[data-postcard="bronze"]')
        expect(postcard).to_be_visible()
        expect(page.locator('.mosaic-postcards select')).to_have_value(world)
        assert page.locator('.mosaic-postcards').evaluate('e => e.scrollWidth <= e.clientWidth+1')
        postcard.evaluate("e => e.scrollIntoView({block:'center'})")
        capture('postcard')
        with page.expect_download() as save:
            click('[data-print-save]')
        image = save.value
        assert image.suggested_filename == world + '-bronze.png'
        output = args.output / f'postcard-{lang}.png'
        image.save_as(output)
        header = output.read_bytes()[:24]
        assert header[:4] == b'\x89PNG'
        assert (int.from_bytes(header[16:20], 'big'), int.from_bytes(header[20:24], 'big')) == (1200, 840)
        click('.mosaic-postcards summary')
        expect(postcard).to_have_count(0)
        click('.mosaic-atlas-index summary')
        page.locator('.mosaic-atlas-filters select').select_option('complete')
        expect(page.locator(f'[data-atlas-district="{world}"] [data-discovered=true]')).to_have_count(3)
        assert page.evaluate(f"{qa}.characterMissions.cityAtlas['{world}'].length") == 3
        assert page.evaluate(qa + '.services.length + ' + qa + '.reports.length') == 0
        assert not errors, errors
        print(lang, width, '3/3', page.evaluate(qa + '.characterMissions.cityAtlas'), flush=True)
    finally:
        if errors:
            print(errors)
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', required=True, help='Full URL of the city-extinction.html fixture')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/mosaic-atlas'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for screen in [('fr', 1440, 900), ('en', 390, 844)]:
            play(browser, args, *screen)
        browser.close()
