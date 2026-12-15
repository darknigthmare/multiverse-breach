"""Follow eight Journal shortcuts in the app on independent disposable profiles."""
import argparse
import json
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright, expect


def circuit_save():
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
        import { RACE_TRACKS } from './src/game/engineRace.js';
        import { visibleRaceTracks } from './src/game/kart/visibleRaceTracks.js';
        const ids = visibleRaceTracks(RACE_TRACKS, new Set()).filter(t => t.objective).map(t => t.id);
        console.log(JSON.stringify([ids.pop(),Object.fromEntries(ids.map(id => [id, true]))]));
    """], cwd=Path(__file__).resolve().parents[1], text=True))


def outfit_save():
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
        import { PERMANENT_OC_BOOSTERS } from './src/game/portalBoosterCatalog.js';
        import { getWardrobeBoosterPool } from './src/game/wardrobeBoosterRewards.js';
        const banner = PERMANENT_OC_BOOSTERS[0];
        const pool = getWardrobeBoosterPool({banner, visibleUniverses:[banner.universe]});
        console.log(JSON.stringify(pool.slice(0, -1).map(item => item.id)));
    """], cwd=Path(__file__).resolve().parents[1], text=True))


def finish_last_race(page, output, track_id, total):
    """Run a stock, assisted time-limit objective without manipulating the simulation."""
    page.locator('[data-pilot-id=arca_mirelle]').click()
    page.locator('.race-preflight-launch button').click()
    page.locator('canvas.race-mode-canvas').focus()
    result = page.locator('.race-result-banner')
    result.wait_for(timeout=150000)
    expect(result).not_to_have_attribute('role', 'alert')
    page.screenshot(path=output / 'kart-finish.png')
    page.wait_for_function(
        'id => JSON.parse(localStorage.multiverse_breach_save_v2).portalCollection.raceCareer.completedObjectives[id] === true',
        arg=track_id)
    page.reload(wait_until='domcontentloaded')
    page.locator('[data-action=progress]').click()
    page.locator('.trace-view button').filter(has_text='Modes').click()
    card = page.locator('.trace-mode[data-destination=kart]')
    expect(card).to_have_attribute('data-complete', 'true', timeout=25000)
    expect(card).to_contain_text(f'{total} / {total}')
    expect(page.locator('[data-trace-goal]')).to_have_attribute('data-trace-goal', 'story')
    card.scroll_into_view_if_needed()
    page.screenshot(path=output / 'kart-reloaded.png')
    print(f'{track_id} · {total}/{total} after reload · story next', flush=True)


def exercise(browser, options, goal, width, height, lang, circuit, *, finish=False):
    track_id, cleared = circuit
    if finish:
        # Keep the last-page selection test independent of this time-limit race.
        cleared = {**cleared, track_id: True}
        track_id = 'fragment_frostway'
        del cleared[track_id]
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 900, reduced_motion='reduce')
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    save = {
        'saveVersion': 7, 'lang': lang, 'hiddenUniverses': [],
        'onboarding': {'profileCreated': True, 'prologueCompleted': True, 'prologueStep': 5, 'introSeen': True},
        'completedStages': list(range(8801, 8813 if goal == 'endings' else 8812)),
        'unlockedHeroes': ['player_anchor', 'arca_mirelle', 'arca_bastion'],
        'activeTeam': ['player_anchor', 'arca_mirelle'],
        'portalCollection': {'raceCareer': {'completedObjectives': cleared}},
        'activityProgress': {
            'extinctionCareer': {'runs': 3, 'wins': 3, 'receipts': ['a', 'b', 'c'],
                                 'variantReceipts': {'extraction': 'a', 'last_signal': 'b', 'hunt': 'c'}},
            'customBattleFormats': ['RPG', 'Smash', 'Fighter'],
            'mosaicCharacterMissions': {'cityAtlas': {'atrium': ['water', 'watch']},
                                        'cityRelays': {'atrium': {'A': True}}}
        }
    }
    if goal == 'outfits':
        save.update(inventory=outfit_save(), breachShards=1234, completedStages=[8801, 8802])
        save['portalCollection'] = {}
    page.add_init_script('if (!localStorage.getItem("multiverse_breach_save_v2")) '
                         'localStorage.setItem("multiverse_breach_save_v2",' + json.dumps(json.dumps(save)) + ')')
    page.goto(options.url, wait_until='domcontentloaded')
    try:
        page.locator('[data-action=progress]').click()
        page.locator('.trace-view button').filter(has_text='Modes').click()
        panel = page.locator('.trace-priority')
        button = panel.locator('[data-trace-goal]')
        if goal == 'outfits':
            expect(button).to_have_attribute('data-goal-id', 'oc:keepers-of-name')
            expect(panel).to_contain_text('7 / 8')
        else:
            expect(button).to_have_attribute('data-goal-id', track_id)
            expect(panel).to_contain_text(f'{len(cleared)} / {len(cleared)+1}')
        counter = panel.locator('.trace-priority-nav span')
        goal_count = int(counter.inner_text().split('/')[-1]) if counter.count() else 1
        for _ in range(goal_count):
            if button.get_attribute('data-trace-goal') == goal:
                break
            panel.locator('.trace-priority-nav button').last.click()
        expect(button).to_have_attribute('data-trace-goal', goal)
        assert panel.evaluate('p => p.scrollWidth <= p.clientWidth + 1 && p.getBoundingClientRect().right <= innerWidth')
        page.evaluate('document.fonts.ready')
        page.screenshot(path=options.output / f'{goal}-{width}-journal.png')
        button.click()
        if goal not in ['outfits', 'vista', 'relay'] and width <= 850:
            picker = page.locator('.hub-nav-compact')
            expect(picker).to_be_visible(timeout=25000)
            assert picker.bounding_box()['width'] > 115
            expect(page.locator('.hub-navigation-secondary')).to_be_hidden()
        if goal == 'kart':
            selected = page.locator('.race-track-option[aria-pressed=true]')
            expect(selected).to_have_attribute('data-track-id', track_id)
            expect(page.locator('.kart-pending-filter')).to_have_attribute('aria-pressed', 'true')
            page.locator('.kart-scout button').click()
            expect(page.locator('.kart-scout')).to_have_attribute('data-ready', 'true')
            expect(page.locator('.kart-objective-count')).to_contain_text(f'{len(cleared)} / {len(cleared)+1}')
        elif goal == 'outfits':
            dossier = page.locator('.booster-dossier-dialog')
            expect(dossier.locator('[data-outfit-remaining]')).to_contain_text('1/1 · 100%', timeout=25000)
            expect(dossier.locator('[data-outfit]')).to_have_count(1)
            page.screenshot(path=options.output / 'outfits-dossier.png')
            page.keyboard.press('Escape')
            expect(page.locator('.booster-outfit-link')).to_contain_text('7/8')
            page.locator('.booster-open-button').click()
            page.locator('.booster-reveal-all').click()
            expect(page.locator('.booster-outfit-link')).to_contain_text('8/8')
            page.get_by_role('button', name='Retour au Journal').click()
            selected = page.locator('.trace-return')
            expect(selected).to_contain_text('8/8 · 100 %')
            expect(selected).to_be_focused()
        elif goal == 'fps':
            selected = page.locator('[data-variant=infestation]')
            expect(selected).to_have_attribute('aria-pressed', 'true')
            expect(selected).to_have_attribute('data-won', 'false')
            expect(selected).to_contain_text('Survive the swarms for 60 seconds.')
        elif goal == 'custom':
            selected = page.locator('.custom-mode-options [aria-pressed=true]')
            expect(selected).to_contain_text('TACT')
        elif goal in ['vista', 'relay']:
            selected = page.locator('canvas.mosaic-rpg-canvas')
            selected.wait_for()
            expect(page.locator('.gameplay-live-status').filter(has_text='Destination').first).to_be_attached()
        else:
            selected = page.locator('[data-campaign-resume-stage="8812"]')
            selected.wait_for()
            if goal == 'endings':
                selected.click()
                selected = page.locator('.oc-ending-grid')
                expect(page.locator('.oc-ending-choice')).to_have_count(4)
                expect(page.locator('.oc-ending-choice.seen')).to_have_count(0)
        selected.scroll_into_view_if_needed()
        page.wait_for_timeout(350)
        page.screenshot(path=options.output / f'{goal}-{width}-target.png')
        if finish:
            finish_last_race(page, options.output, track_id, len(cleared) + 1)
        assert not errors, errors
        print(goal, width, lang, 'OK', flush=True)
    except Exception:
        print(goal, errors, page.locator('body').inner_text()[-500:], flush=True)
        page.screenshot(path=options.output / f'{goal}-failed.png')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4377/')
    parser.add_argument('--chromium')
    parser.add_argument('--output', type=Path, default=Path('/tmp/relai-journal'))
    parser.add_argument('--only', nargs='*')
    parser.add_argument('--finish-race', action='store_true',
                        help='Also finish the last kart objective and verify the saved Journal after reload')
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    tracks = circuit_save()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium, args=['--disable-dev-shm-usage'])
        for profile in [('outfits', 390, 844, 'fr'), ('kart', 390, 844, 'fr'), ('endings', 1440, 900, 'fr'), ('fps', 844, 390, 'en'),
                        ('custom', 320, 640, 'fr'), ('vista', 390, 844, 'en'), ('relay', 1440, 900, 'fr'),
                        ('story', 1365, 800, 'en')]:
            if not args.only or profile[0] in args.only:
                exercise(browser, args, *profile, tracks)
        if args.finish_race:
            exercise(browser, args, 'kart', 1100, 760, 'fr', tracks, finish=True)
        browser.close()
