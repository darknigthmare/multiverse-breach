"""Open every published OC illustration in a fresh, local Chromium profile."""
import argparse
import json
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def original_series():
    """Use the production matrix as the expectation, independently of the UI."""
    bible = json.loads((ROOT / 'docs/cg/roster-fidelity-bible-2026-10-18.json').read_text())
    ids = {s['characterId'] for s in bible['subjects']
           if s['incarnation']['status'] == 'original-project-canon'}
    plan = json.loads((ROOT / 'docs/cg/roster-production-2026-10-18.json').read_text())
    assets = {e['id']: e['currentAssets'] for e in plan['entries'] if e['characterId'] in ids}
    series = {}
    for subject in plan['subjects']:
        hero = subject['characterId']
        if hero not in ids:
            continue
        series[hero] = {
            slot: {kind: assets[cell['entryId']][kind]['path'] for kind in ('master', 'thumbnail')}
            for slot, cell in sorted(subject['matrix'].items())
            if not cell['status'].startswith('not-applicable-')
        }
    assert ids and set(series) == ids
    assert sum(map(len, series.values())) == len(assets)
    return series


def play(browser, url, series, width, height, lang):
    page = browser.new_page(viewport={'width': width, 'height': height},
                            has_touch=width < 900, reduced_motion='reduce')
    page.set_default_timeout(16000)
    failures = []
    page.on('pageerror', lambda err: failures.append(str(err)))
    page.on('response', lambda r: failures.append((r.status, r.url))
            if r.status >= 400 and r.url.startswith(url) else None)
    profile = {
        'saveVersion': 7, 'lang': lang, 'completedStages': [8801], 'hiddenUniverses': [],
        'onboarding': {'profileCreated': True, 'prologueCompleted': True,
                       'prologueStep': 5, 'introSeen': True},
        'unlockedHeroes': list(series)
    }
    page.add_init_script("localStorage.setItem('multiverse_breach_save_v2', JSON.stringify("
                         + json.dumps(profile) + "));")
    page.goto(url, wait_until='domcontentloaded', timeout=60000)
    page.locator('[data-action=progress]').click()
    page.locator('.trace-stats button').click()
    gallery = page.locator('.cg-gallery')
    drawer = gallery.locator('.cg-gallery__filter-drawer summary')
    picker = gallery.locator('select:has(option[value="player_anchor"])')
    shortcut = gallery.locator('.cg-gallery__series')
    viewer = page.locator('.cg-lightbox')
    seen = set()
    for hero, expected in series.items():
        drawer.click()
        picker.select_option(hero)
        drawer.click()
        expect(gallery.locator('.cg-gallery-card').first).to_have_attribute('data-cg-character', hero)
        expect(shortcut).to_contain_text(str(len(expected)))
        shortcut.click()
        strip = viewer.locator('.cg-lightbox__filmstrip button')
        expect(strip).to_have_count(len(expected))
        # Activate the same buttons the player uses. Wait for the new image
        # before decoding it so a previous frame cannot pass in its place.
        actual = viewer.evaluate("""async panel => {
          const rows = [];
          for (const button of panel.querySelectorAll('.cg-lightbox__filmstrip button')) {
            const thumb = button.querySelector('img');
            thumb.loading = 'eager';
            button.click();
            await new Promise(requestAnimationFrame);
            if (button.getAttribute('aria-pressed') !== 'true') throw Error('Inactive thumbnail');
            const master = panel.querySelector('.cg-lightbox__viewport > img');
            await Promise.all([master.decode(), thumb.decode()]);
            if (master.naturalWidth !== 1536 || master.naturalHeight !== 2048 ||
                thumb.naturalWidth !== 384 || thumb.naturalHeight !== 512) throw Error(master.src);
            rows.push([button.querySelector('span').textContent,
              {master: new URL(master.src).pathname, thumbnail: new URL(thumb.src).pathname}]);
          }
          return rows;
        }""")
        assert [slot for slot, _ in actual] == list(expected), (hero, actual)
        for slot, paths in actual:
            assert paths == expected[slot], (hero, slot, paths, expected[slot])
            assert paths['master'] not in seen
            seen.add(paths['master'])
        page.keyboard.press('Escape')
        expect(shortcut).to_be_focused()
        assert not failures, failures
        print(width, lang, hero, len(actual), len(seen), flush=True)
    assert len(seen) == sum(map(len, series.values()))
    print('OK', width, lang, len(series), 'series,', len(seen), 'masters and thumbnails', flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4294/')
    parser.add_argument('--chromium')
    args = parser.parse_args()
    entries = original_series()
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for screen in [(1440, 900, 'fr'), (390, 844, 'en')]:
            play(chromium, args.url, entries, *screen)
        chromium.close()
