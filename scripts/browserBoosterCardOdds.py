"""Follow a missing card from the rotation catalog through a real five-card opening."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def exercise(browser, args, width, height, lang, last):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900, reduced_motion='reduce')
    page.set_default_timeout(45000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    fixture = 'wardrobe-boosters-r8.html?scenario=last-card' if last else 'portal-dense-catalogs.html?surface=portal'
    page.goto(f"{args.url.rstrip('/')}/scripts/fixtures/{fixture}&lang={lang}", wait_until='domcontentloaded')
    panel = page.locator('.booster-dossier-dialog')
    catalog = page.locator('.portal-catalog-drawer')
    gauge = page.locator('.booster-trace .booster-gauge')

    def capture(name):
        page.wait_for_timeout(150)
        page.screenshot(path=args.output / f'{width}-{name}.png')
        assert not errors, errors
        for element in page.locator('.booster-dossier-content, .booster-compare, .booster-track').all():
            assert element.evaluate('e => e.scrollWidth <= e.clientWidth + 1')

    try:
        page.locator('[data-open-booster-catalog]').click()
        filters = catalog.get_by_role('combobox', name='Collection', exact=True)
        if last:
            expect(gauge).to_have_attribute('data-owned', '18')
            filters.select_option('last-outfit')
            pack = catalog.locator('[data-preview-booster="oc:keepers-of-name"]')
            pack.click()
            expect(panel.locator('[data-outfit]')).to_have_count(1)
            page.keyboard.press('Escape')
            filters.select_option('last-card')
            pack.click()
            expect(panel.locator('[data-dossier-card]')).to_have_count(1)
            expect(panel.locator('.booster-discovery strong')).to_contain_text('100')
        else:
            catalog.locator('.portal-catalog-scope select').first.select_option('all')
            expect(catalog.locator('.portal-catalog-results')).to_contain_text('530')
            catalog.locator('[data-preview-booster="oc:keepers-of-name"]').click()
            panel.locator('select:has(option[value="hero"])').select_option('hero')
        origin = panel.locator('.booster-compare-trigger').first
        origin.click()
        compare = panel.locator('.booster-compare')
        expect(compare).to_be_focused()
        offer = compare.locator('[data-card-route="oc:keepers-of-name"]')
        expect(offer).to_be_visible()
        if last:
            expect(offer.locator('b')).to_contain_text('100')
            expect(offer).to_contain_text('0 Fragments')
            assert page.evaluate('window.__r8Probe.stats.packsOpened') == 0
        else:
            expect(compare.locator('[data-card-route="multi"]')).to_have_count(1)
            assert page.evaluate('window.__portalCatalogQA.state.breachShards') == 1234
        capture('comparison')
        compare.locator(':scope > button').click()
        expect(origin).to_be_focused()
        origin.press('Enter')
        route = offer if last else compare.locator('[data-card-route="multi"]')
        expected = route.locator('b').inner_text()
        route.locator('button').click()
        expect(panel).to_have_count(0)
        expect(catalog).to_have_count(0)
        tracked = page.locator('[data-tracked-card]')
        expect(tracked).to_be_focused()
        expect(tracked).to_contain_text(expected)
        capture('tracked')
        if last:
            assert page.evaluate('window.__r8Probe.stats.packsOpened') == 0
            page.locator('.booster-open-button').click()
            expect(tracked).to_have_count(0)
            page.locator('.booster-reveal-all').click()
            expect(tracked).to_have_attribute('data-hit', 'true')
            expect(gauge).to_have_attribute('data-owned', '19')
            expect(gauge).to_have_attribute('data-complete', 'true')
            expect(page.locator('.booster-outfit-link')).to_contain_text('8/8')
            tracked.scroll_into_view_if_needed()
            capture('complete')
            probe = page.evaluate('window.__r8Probe')
            assert probe['shards'] == 10000 and probe['stats']['packsOpened'] == 1
            assert 'arca_mirelle' in probe['heroes'] and len(probe['rights']) == 8
            assert list(probe['collection']['freeBoosterCredits'].values()) == [0]
            page.evaluate('window.__r8Remount()')
            expect(gauge).to_have_attribute('data-complete', 'true')
            expect(page.locator('.booster-outfit-link')).to_contain_text('8/8')
            print(width, '18/19 to 19/19, 7/8 to 8/8, one credit and no shards, remounted', flush=True)
        else:
            tracked.locator('button').click()
            expect(tracked).to_have_count(0)
            page.locator('[data-open-booster-catalog]').click()
            catalog.locator('.portal-catalog-scope select').first.select_option('all')
            off = catalog.locator('[data-preview-booster].unavailable').first
            off_id = off.get_attribute('data-preview-booster')
            off.click()
            panel.locator('select:has(option[value="hero"])').select_option('hero')
            panel.locator('.booster-compare-trigger').first.click()
            inactive = compare.locator('[data-card-route="' + off_id + '"]')
            expect(inactive).to_be_visible()
            expect(inactive.locator('button')).to_have_count(0)
            expect(panel.locator('[data-select-previewed-booster]')).to_be_disabled()
            capture('preview')
            assert page.evaluate('window.__portalCatalogQA.state.breachShards') == 1234
            print(width, '530 packs, Multiverse chance', expected, 'off rotation preview, no purchase', flush=True)
        assert not errors, errors
    except Exception:
        print(width, errors, page.locator('body').inner_text()[-540:], flush=True)
        page.screenshot(path=args.output / f'{width}-failed.png')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4517')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/booster-card-odds'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        exercise(browser, args, 390, 844, 'fr', True)
        exercise(browser, args, 1365, 900, 'en', False)
        exercise(browser, args, 320, 640, 'fr', False)
        browser.close()
