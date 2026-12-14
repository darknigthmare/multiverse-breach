"""Follow a missing recruit from the journal through a paid booster in an isolated local save."""
import argparse
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


def counts(page):
    return page.locator('.booster-trace .booster-gauge').evaluate(
        'el => [Number(el.dataset.owned), Number(el.dataset.total)]')


def check_catalogue(page):
    page.locator('[data-open-booster-catalog]').click()
    drawer = page.locator('.portal-catalog-drawer')
    drawer.locator('select:has(option[value="available"])').select_option('all')
    groups = drawer.locator('details[data-booster-group]')
    expect(groups).to_have_count(2)
    seen = set()
    for group in groups.all():
        summary = group.locator('summary')
        expected = int(summary.inner_text().split('·')[-1])
        if not group.evaluate('el => el.open'):
            summary.click()
        start = len(seen)
        while True:
            cards = group.locator('[data-preview-booster]')
            rows = cards.evaluate_all("""cards => cards.map(card => {
                const gauge = card.querySelector('.booster-gauge');
                return [card.dataset.previewBooster, Number(gauge.dataset.owned),
                    Number(gauge.dataset.total), gauge.offsetWidth];
            })""")
            for key, owned, total, width in rows:
                assert key not in seen and 0 <= owned <= total and total > 0 and width > 0, (key, owned, total, width)
                seen.add(key)
            forward = group.locator('button[aria-label="Page suivante"]').first
            if not forward.count() or forward.is_disabled():
                break
            forward.click()
            expect(cards.first).not_to_have_attribute('data-preview-booster', rows[0][0])
        assert len(seen) - start == expected
    assert 'multi' in seen and len(seen) >= 530
    print(len(seen), 'distinct pack gauges across all pages', flush=True)
    page.keyboard.press('Escape')
    expect(drawer).to_have_count(0)


def probe(browser, config, width, height):
    page = browser.new_page(viewport={'width': width, 'height': height},
                            has_touch=width < 900, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.set_default_timeout(40000)
    page.add_init_script("""localStorage.setItem('multiverse_breach_save_v2', JSON.stringify({
        saveVersion:7,onboarding:{profileCreated:true,prologueCompleted:true,prologueStep:5,introSeen:true},
        completedStages:[8801,8802,8803,8804,8805,8806],breachShards:1234,portalStats:{duplicateStreak:6},
        unlockedHeroes:['player_anchor','arca_mirelle','tomas_grey'],activeTeam:['player_anchor','arca_mirelle'],
        hiddenUniverses:[]
    }));""")

    def capture(name):
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(450)
        page.screenshot(path=config.output / f'{width}-{name}.png')
        assert not errors, errors

    page.goto(config.url, wait_until='domcontentloaded')
    page.locator('[data-action=progress]').click()
    panel = page.locator('.trace-journal')
    panel.locator('.trace-view button').last.click()
    panel.locator('input').fill('Aevum')
    panel.locator('details.trace-targets summary').first.click()
    panel.locator('[data-recruit=elise_varenne]').click()
    page.locator('[data-recruit-target=elise_varenne]').wait_for()
    capture('journal')
    page.keyboard.press('Escape')
    expect(page.locator('.booster-dossier-dialog')).to_have_count(0)
    capture('pack')
    stage = page.locator('.booster-universe-stage').bounding_box()
    assert stage['height'] > 125, stage
    before, total = counts(page)
    assert 0 < before < total
    if width == 1365:
        check_catalogue(page)
        assert counts(page) == [before, total]
    page.locator('.booster-trace-missing').click()
    selector = page.locator('.booster-dossier-dialog select').first
    expect(selector).to_have_value('missing')
    expect(selector.locator('option[value="missing"]')).to_contain_text(f'({total - before})')
    capture('missing')
    page.keyboard.press('Escape')
    expect(page.locator('.booster-trace-missing')).to_be_focused()
    page.locator('.booster-open-button').click()
    page.locator('.booster-reveal-all').click()
    receipt = page.locator('.booster-trace-receipt')
    receipt.wait_for()
    capture('opening')
    after, current_total = counts(page)
    assert current_total == total and before <= after <= min(total, before + 5)
    expect(receipt).to_contain_text(f'{before} → {after} / {total}')
    expect(receipt).to_contain_text(f'{after - before} inédite')
    expect(receipt).to_contain_text(f'{5 - after + before} écho')
    print(width, stage['height'], receipt.inner_text(), flush=True)
    page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4318')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/booster-proof'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=args.chromium)
        for w, h in [(390, 844), (1365, 900), (844, 390), (320, 620)]:
            probe(chromium, args, w, h)
        chromium.close()
