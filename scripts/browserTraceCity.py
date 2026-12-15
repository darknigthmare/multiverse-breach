"""Follow real portal entrances from the Trace and confirm that arrival grants no credit."""
import argparse
import json
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

HOME = 'universe-nexus-de-convergence'
CASE = 'city-anchor-signature-v1'
KEY = 'multiverse_breach_save_v2'


def visit(browser, options, kind, width, height, lang):
    city = {}
    if kind == 'report':
        city.update(activeId=CASE, records={CASE: dict(heroId='player_anchor', universe='Nexus de Convergence',
            districtId=HOME, choiceId='retain-origin', completed=False,
            completedStepIds=['inspect-nexus_anchor_coil', 'inspect-arca_signal_lens', 'resolution'])})
    elif kind == 'trial':
        city['cityRelays'] = {key: dict(A=True, B=True, bestMs=14000)
                              for key in ['atrium', 'threads', 'archives', 'forge', HOME]}
        del city['cityRelays']['atrium']['bestMs']
    elif kind == 'letter':
        city['mirelleJourney'] = dict(first='archives', visits=['greeting', 'archives', 'forge'])
    else:
        city['lanterns'] = dict(activeId=None if kind == 'paused' else 'arca_mirelle', records={'arca_mirelle': dict(
            version=1, heroId='arca_mirelle', universe='Nexus de Convergence', homeId=HOME, met=True,
            route=None, collected=[], turns=[0]*12, installed=False)})
    activity = dict(mosaicCharacterMissions=city)
    if kind in ('lantern', 'paused'):
        activity['mosaicLocation'] = dict(districtId=HOME, zoneId=HOME, player=dict(x=280, y=570))
    save = dict(saveVersion=7, lang=lang, hiddenUniverses=[], completedStages=[8801],
                onboarding=dict(profileCreated=True, prologueCompleted=True, prologueStep=5, introSeen=True),
                unlockedHeroes=['player_anchor', 'arca_mirelle'], activeTeam=['player_anchor', 'arca_mirelle'],
                activityProgress=activity)
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900, reduced_motion='reduce')
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script(f'if(!localStorage.getItem("{KEY}")) localStorage.setItem("{KEY}",{json.dumps(json.dumps(save))})')
    persisted = f'JSON.parse(localStorage.getItem("{KEY}")).activityProgress.mosaicCharacterMissions'

    def capture(name):
        page.screenshot(path=options.output / f'{kind}-{width}-{name}.png')

    def open_city():
        page.locator('[data-action=progress]').click()
        page.locator('.trace-view button').nth(1).click()
        page.locator('.trace-city').wait_for()

    def check_meter(label, ratio):
        meter = page.locator('.trace-city .trace-meter').filter(has_text=label)
        expect(meter.locator('span')).to_have_text(ratio)
        expect(meter.locator('b')).to_have_text('100%')

    try:
        page.goto(options.url, wait_until='domcontentloaded')
        open_city()
        panel = page.locator('.trace-priority')
        button = panel.locator('[data-trace-goal]')
        goal = 'lantern' if kind == 'paused' else kind
        expect(button).to_have_attribute('data-trace-goal', goal)
        ratio = {'report': '3 / 4', 'letter': '3 / 4', 'lantern': '1 / 6', 'trial': '4 / 5'}[goal]
        expect(panel).to_contain_text(ratio)
        assert page.locator('.trace-journal').evaluate('e => e.scrollWidth <= e.clientWidth + 1')
        capture('journal')
        button.click()
        page.locator('canvas.mosaic-rpg-canvas').wait_for(state='attached')
        if kind == 'report':
            reader = page.locator(f'[data-city-contract-reader="{CASE}"]')
            expect(reader).to_be_visible(timeout=70000)
            expect(reader.locator('h4')).to_be_focused()
            expect(reader.locator('[data-city-contract-objective]')).to_have_attribute('data-step', 'report')
            assert not page.evaluate(f'{persisted}.records["{CASE}"].completed')
            capture('dossier')
            reader.locator('[data-city-contract-approach]').click()
            page.wait_for_function(f'{persisted}.records["{CASE}"].completed === true', timeout=35000)
            page.reload(wait_until='domcontentloaded')
            open_city()
            expect(page.locator('.trace-city .trace-stats')).to_contain_text('Dossiers transmis1 /')
            assert page.evaluate(f'{persisted}.records["{CASE}"].completedStepIds.length') == 4
            expect(button).not_to_have_attribute('data-goal-id', CASE)
        elif kind == 'trial':
            expect(page.locator('.gameplay-live-status').filter(has_text='Destination').first).to_be_attached()
            compass = page.locator('.mosaic-compass')
            interact = page.locator('.mosaic-world-controls button').filter(has_text='INTERACT')
            expect(interact).to_have_attribute('title', re.compile('Spring garden'), timeout=25000)
            expect(page.locator('.mosaic-city-guide')).to_be_hidden()
            assert not page.evaluate(f'{persisted}.cityRelays.atrium.bestMs')
            interact.tap()
            expect(compass).to_contain_text('Cross the gate')
            capture('porte')
            compass.tap()
            page.locator('[data-relay=gate]').tap()
            expect(page.locator('.mosaic-rpg-stage .gameplay-live-status').first).to_contain_text('Gate cleared', timeout=20000)
            expect(compass).to_contain_text('Relay B')
            capture('borne')
            compass.tap()
            page.locator('[data-relay=B]').tap()
            expect(interact).to_have_attribute('title', re.compile('Glass market'), timeout=30000)
            interact.tap()
            page.wait_for_function(f'{persisted}.cityRelays.atrium.bestMs > 0')
            page.reload(wait_until='domcontentloaded')
            open_city()
            check_meter('Trials cleared', '5 / 5')
            expect(button).not_to_have_attribute('data-trace-goal', 'trial')
        elif kind == 'letter':
            target = page.locator('[data-letter-visit]')
            expect(target).to_be_focused()
            assert len(page.evaluate(f'{persisted}.mirelleJourney.visits')) == 3
            capture('courrier')
            target.click()
            page.wait_for_function(f'{persisted}.mirelleJourney.visits.length === 4')
            page.reload(wait_until='domcontentloaded')
            open_city()
            check_meter('Mirelle’s letter', '4 / 4')
        else:
            if kind == 'paused':
                choice = page.locator('[data-lantern-resident=arca_mirelle]')
                expect(choice).to_be_focused()
                assert not page.evaluate(f'{persisted}.lanterns.activeId')
                capture('reprise')
                choice.click()
            expect(page.locator('[data-lantern-stage=choose] h4').first).to_be_focused()
            assert page.evaluate(f'{persisted}.lanterns.records.arca_mirelle.route') is None
            capture('choix')
            page.locator('[data-lantern-route=archives]').click()
            expect(page.locator('[data-lantern-stage=trail]')).to_be_visible()
            page.wait_for_function(f'{persisted}.lanterns.records.arca_mirelle.route === "archives"')
        capture('resultat')
        assert not errors, errors
        print(kind, width, lang, 'OK', flush=True)
    except Exception:
        print(kind, errors, page.locator('body').inner_text()[-620:], flush=True)
        capture('failed')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4377/')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/trace-city'))
    parser.add_argument('--only', nargs='*')
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for profile in [('report', 1365, 850, 'fr'), ('letter', 390, 844, 'en'), ('lantern', 844, 390, 'fr'),
                        ('trial', 320, 640, 'en'), ('paused', 390, 844, 'fr')]:
            if not args.only or profile[0] in args.only:
                visit(chromium, args, *profile)
        chromium.close()
