"""Check the real PortalScreen with temporary local fixture inventories and a Vite server."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def exercise(browser, config, width, height, lang, last):
    page = browser.new_page(viewport={'width': width, 'height': height},
                            has_touch=width < 900, reduced_motion='reduce')
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    fixture = 'wardrobe-boosters-r8.html?scenario=last' if last else 'portal-dense-catalogs.html?surface=portal'
    page.goto(f"{config.url.rstrip('/')}/scripts/fixtures/{fixture}&lang={lang}", wait_until='domcontentloaded')
    dialog = page.locator('.booster-dossier-dialog')

    def check(name):
        page.wait_for_timeout(300)
        page.screenshot(path=config.output / f'{width}-{name}.png')
        assert not errors, errors
        if dialog.count():
            assert dialog.locator('.booster-dossier-content').evaluate('e => e.scrollWidth <= e.clientWidth + 1')

    page.locator('.booster-outfit-link').wait_for()
    if last:
        expect(page.locator('.booster-outfit-link')).to_contain_text('7/8')
        page.locator('.booster-outfit-link').click()
        odds = dialog.locator('[data-outfit-remaining]')
        expect(odds).to_contain_text('1/1 · 100%')
        expect(dialog.locator('[data-outfit]')).to_have_count(1)
        check('last')
        page.keyboard.press('Escape')
        expect(page.locator('.booster-outfit-link')).to_be_focused()
        page.locator('.booster-open-button').click()
        page.locator('.booster-reveal-all').click()
        expect(page.locator('aside.wardrobe-booster')).to_contain_text('8/8 · 100 %')
        expect(page.locator('.booster-outfit-link')).to_contain_text('8/8')
        check('complete')
        assert page.evaluate('window.__r8Probe.rights.length') == 8
        assert page.evaluate('window.__r8Probe.stats.packsOpened') == 1
        print(width, '7/8 -> 8/8, one transaction', flush=True)
    else:
        page.locator('[data-open-booster-catalog]').click()
        root = page.locator('.portal-catalog-drawer')
        root.get_by_role('combobox', name='Collection', exact=True).select_option('outfits')
        root.locator('.portal-catalog-scope select').first.select_option('all')
        expect(root.locator('.portal-catalog-results')).to_contain_text('530')
        pack = root.locator('[data-preview-booster="oc:keepers-of-name"]')
        expect(pack.locator('.booster-outfit-progress')).to_contain_text('0/8')
        pack.click()
        expect(dialog.locator('[data-outfit]')).to_have_count(8)
        row = dialog.locator('[data-outfit]').first
        identifier = row.get_attribute('data-outfit')
        row.locator('.wardrobe-booster__routes summary').click()
        route = row.locator('[data-outfit-route="multi"]')
        expect(route).to_contain_text('1/20157')
        route.scroll_into_view_if_needed()
        check('compare')
        route.click()
        expect(dialog.locator('[data-target=true]')).to_have_attribute('data-outfit', identifier)
        field = dialog.locator('.wardrobe-booster__filters input[type=search]')
        field.fill('Aevum')
        expect(dialog.locator('[data-outfit]').first).to_contain_text('Aevum')
        expect(dialog.locator('[data-outfit-remaining]')).to_contain_text('1/20157')
        check('multiverse')
        assert page.evaluate('window.__portalCatalogQA.state.breachShards') == 1234
        assert page.evaluate('window.__portalCatalogQA.state.inventory') == []
        print(width, '530 offers, OC -> Multiverse, no charge', flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4346')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/relai-boost-proof'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=args.chromium)
        exercise(chromium, args, 390, 844, 'fr', True)
        exercise(chromium, args, 1365, 900, 'en', False)
        exercise(chromium, args, 320, 620, 'fr', False)
        chromium.close()
