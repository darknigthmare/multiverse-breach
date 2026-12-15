"""Portal comparison in a local session with one upgraded relic and two owners."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def verify(browser, args, lang, width, height):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=lang == 'fr')
    page.route('**/*', lambda r: r.continue_() if urlparse(r.request.url).hostname
               in ('localhost', '127.0.0.1') else r.abort())
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(25000)

    def state():
        return page.evaluate('window.__portalCatalogQA.state')

    def activate(button):
        if lang == 'fr':
            button.tap()
        else:
            button.press('Enter')

    try:
        page.goto(args.url.rstrip('/') + '/scripts/fixtures/portal-dense-catalogs.html?surface=equipment&lang='
                  + lang, wait_until='domcontentloaded')
        armory = page.locator('.portal-armory')
        open_comparison = page.locator('.portal-armory-link')
        open_comparison.wait_for()
        initial = state()
        activate(open_comparison)
        expect(armory).to_be_focused()
        item = page.locator('[data-portal-item]')
        hero = page.locator('[data-portal-wearer]')
        filters = page.locator('.portal-equipment-filter select')
        chance = armory.locator('.portal-inspection-source strong')
        filters.select_option('hp')
        expect(item).to_be_disabled()
        filters.select_option('atk')
        expect(item).to_have_value('equipment:arca_signal_lens')
        expect(item.locator('option')).to_have_count(1)
        assert page.locator('[data-relic-stat="hp"] td').all_text_contents() == ['+90', '0', '-90']
        assert page.locator('[data-relic-stat="atk"] td').all_text_contents() == ['0', '+7', '+7']
        expect(hero).to_have_value('player_anchor')
        page.screenshot(path=args.output / f'{lang}-gear.png')
        assert armory.evaluate('e => e.scrollWidth <= e.clientWidth + 1')
        filtered_odds = chance.inner_text()
        filters.select_option('all')
        item.select_option('equipment:arca_signal_lens')
        assert chance.inner_text() == filtered_odds
        item.select_option('equipment:origin_shard_guard')
        expect(armory).to_contain_text('Mirelle')
        expect(armory.locator('[data-gear-track]')).to_have_count(0)
        hero.select_option('neris_vale')
        item.select_option('event:evt_nexus_anchor_pulse')
        expect(armory.locator('[data-gear-status=incompatible]')).to_have_count(1)
        expect(page.locator('[data-relic-stat]')).to_have_count(0)
        page.screenshot(path=args.output / f'{lang}-protocol.png')
        activate(armory.locator('[data-match-wearer]'))
        expect(hero).to_have_value('player_anchor')
        expect(armory.locator('[data-gear-status=compatible]')).to_have_count(1)
        page.keyboard.press('Escape')
        armory.wait_for(state='detached')
        assert initial == state()
        activate(open_comparison)
        item.select_option('equipment:arca_signal_lens')
        odds = chance.inner_text().split('%')[0].strip()
        activate(armory.locator('[data-gear-track]'))
        expect(page.locator('[data-tracked-card="equipment:arca_signal_lens"]')).to_contain_text(odds)
        assert initial == state()
        activate(open_comparison)
        expect(item).to_have_value('equipment:arca_signal_lens')
        from_card = page.locator('[data-inspect-equipment="equipment:origin_shard_guard"]')
        for _ in range(2):
            item.select_option('equipment:arca_signal_lens')
            activate(from_card)
            expect(item).to_have_value('equipment:origin_shard_guard')
        activate(armory.locator('.portal-armory-heading button'))
        expect(from_card).to_be_focused()
        page.keyboard.press('Escape')
        assert initial == state()
        assert not errors, errors
        print(lang, 'deltas, compatibility, tracking, focus and read-only state OK')
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:5173')
    parser.add_argument('--output', type=Path, default=Path('/tmp/portal-gear'))
    parser.add_argument('--chromium', default='/usr/bin/chromium')
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium)
        for size in [('fr', 390, 844), ('en', 1280, 800)]:
            verify(browser, args, *size)
        browser.close()
