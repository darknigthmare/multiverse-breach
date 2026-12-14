"""Check counters and native destinations using disposable local profiles."""
import argparse
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

def exercise(browser, args, width, height, lang, legacy, full=False):
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=width < 960, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append((r.url, r.status)) if r.url.startswith(args.url) and r.status >= 400 else None)
    page.set_default_timeout(26000)
    # Load actual circuit IDs for a disposable boundary test. Never alter a player profile.
    goals = subprocess.check_output(['node', '--input-type=module', '-e', """
        import { RACE_TRACKS } from './src/game/engineRace.js';
        console.log(JSON.stringify(Object.fromEntries(Object.values(RACE_TRACKS)
          .filter(t=>t.objective).map(t=>[t.id,true]))));
    """], text=True, cwd=Path(__file__).resolve().parents[1]) if full else 'null'
    page.add_init_script("""{
        const save = {
          lang: '%s',
          onboarding:{profileCreated:true,prologueCompleted:true,prologueStep:5,introSeen:true},
          activityProgress:{
            fighterCareer:{wins:2,losses:1,bestCombo:12},
            extinctionCareer:{runs:9, wins:6, receipts:['a','b','c','d'], variantReceipts:{extraction:'a',infestation:'b',hunt:'c',last_signal:'d'}},
            customBattleFormats:['Tactics','Fighter','RPG','Smash'],
            mosaicCharacterMissions:{cityAtlas:{atrium:['water','watch','awnings']}}
          },
          portalCollection:{raceCareer:{completedObjectives:{nexus_archive_loop:true,retired:true}}},
          completedStages:[8801,8802,8803,8804],
          unlockedHeroes:['player_anchor','arca_mirelle','arca_bastion','ixo_9','brokk_embervein','korr_venn'],
          activeTeam:['player_anchor','arca_mirelle'],hiddenUniverses:[]
        };
        if (%s) {
          delete save.activityProgress.customBattleFormats;
          delete save.activityProgress.extinctionCareer.variantReceipts;
          save.activityProgress.extinctionCareer.lastReport = {reason:'completed',result:'victory',runId:'d',mode:'last_signal'};
        }
        const allGoals = %s;
        if (allGoals) {
          save.completedStages = Array.from({length:12},(_,i)=>8801+i);
          save.activityProgress.fighterCareer.losses = 0;
          save.portalCollection.raceCareer.completedObjectives = allGoals;
          const atlas = save.activityProgress.mosaicCharacterMissions.cityAtlas;
          Object.assign(atlas,{forge:['copper','drive','alloy'],threads:['north','axis','south'],archives:['shelves','reading','ink']});
          for (const slug of ['nexus-de-convergence','ilyr-concordat','valedor-the-shattered-crown']) {
            atlas['universe-'+slug]=['horizon','residents','showcase'];
          }
        }
        if(!localStorage.getItem('multiverse_breach_save_v2')) localStorage.setItem('multiverse_breach_save_v2',JSON.stringify(save));
    }""" % (lang, str(legacy).lower(), goals))
    page.goto(args.url, wait_until='domcontentloaded')
    button = page.locator('[data-action=progress]')
    button.click()
    page.locator('.trace-view button').filter(has_text='Modes').click()
    cards = page.locator('.trace-mode')
    expect(cards).to_have_count(8)
    page.evaluate('document.fonts.ready')
    def card(key):
        return page.locator('[data-destination="' + key + '"]')
    if full:
        for item in cards.all():
            print('fixture', item.inner_text().replace('\n',' · '), flush=True)
            expect(item.locator('.trace-score b')).to_have_text('100 %')
        expect(page.locator('.trace-mode[data-complete=true]')).to_have_count(7)
        expect(card('fighter')).to_have_attribute('data-complete', 'false')
    else:
        expect(card('fighter')).to_contain_text('66,7 %' if lang == 'fr' else '66.7%')
        expect(card('kart')).to_contain_text('1 / ')
        expect(card('rpg')).to_contain_text('2 / 4')
    expect(card('fps')).to_contain_text('1 / 4' if legacy else '4 / 4')
    expect(card('custom')).to_contain_text('—' if legacy else '4 / 4')
    assert cards.evaluate_all("""els => els.every(e => e.clientWidth + 1 >= e.scrollWidth &&
        e.getBoundingClientRect().left >= 0 && e.getBoundingClientRect().right <= innerWidth + 1)""")
    await_images = cards.locator('img')
    await_images.evaluate_all('images => Promise.all(images.map(i=>i.decode()))')
    if height < 500:
        card('rpg').scroll_into_view_if_needed()
    page.screenshot(path=str(args.output / f'modes-{width}-{lang}.png'))
    if width <= 480:
        card('custom').scroll_into_view_if_needed()
        page.screenshot(path=str(args.output / f'modes-suite-{width}-{lang}.png'))
    print(width, height, lang, 'full fixture' if full else ('legacy' if legacy else 'new'), [c.inner_text().replace('\n',' · ') for c in cards.all()],flush=True)
    page.keyboard.press('Escape')
    expect(button).to_be_focused()
    button.click()
    page.locator('.trace-view button').filter(has_text='Modes').click()
    if full or legacy or width == 390:
        card('fps').click()
        score = page.locator('.extinction-variant-score')
        expect(score).to_contain_text('1 / 4' if legacy else '4 / 4', timeout=25000)
        options = page.locator('.extinction-mode-options')
        expect(options.locator('[data-won=true]')).to_have_count(1 if legacy else 4)
        options.locator('[data-variant=infestation]').click()
        expect(options.locator('[data-variant=infestation]')).to_have_attribute('aria-pressed', 'true')
        expect(options.locator('[data-won=true]')).to_have_count(1 if legacy else 4)
        score.evaluate("e=>e.scrollIntoView({block:'start'})")
        page.wait_for_timeout(350)
        page.screenshot(path=str(args.output / f'variantes-{width}-{lang}.png'))
    else:
        card('city').click()
        page.locator('canvas.mosaic-rpg-canvas').wait_for()
    if full or width in (390, 844, 1440):
        page.reload(wait_until='domcontentloaded')
        button.click()
        page.locator('.trace-view button').filter(has_text='Modes').click()
        kart_ratio = card('kart').locator('.trace-score span').inner_text()
        card('kart').click()
        goals_display = page.locator('.kart-objective-count')
        expect(goals_display).to_contain_text(kart_ratio, timeout=25000)
        pending = page.locator('.kart-pending-filter')
        field = page.locator('input[aria-label="Rechercher un circuit"], input[aria-label="Search tracks"]')
        groups = page.locator('.kart-series button')
        expect(groups).to_have_count(4)
        nexus = page.locator('.kart-series [data-series=nexus]')
        expect(nexus).to_contain_text('6 / 6' if full else '1 / 6')
        nexus.click()
        expect(page.locator('.race-track-option')).to_have_count(6)
        nexus.click()
        field.fill('Boucle Archive A.R.C.A.')
        expect(page.locator('[data-track-id=nexus_archive_loop] [data-goal=done]')).to_have_count(1)
        pending.click()
        expect(pending).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('.kart-track-empty')).to_be_visible()
        if full:
            expect(page.locator('.kart-track-empty')).to_contain_text('Tous les objectifs')
        else:
            field.fill('')
            expect(page.locator('.race-track-option [data-goal=done]')).to_have_count(0)
            expect(page.locator('.race-track-option [data-goal=pending]')).to_have_count(12)
            page.locator('input[name=kart-event][value=trial]').check()
            page.locator('.kart-goal-race button').click()
            expect(page.locator('input[name=kart-event][value=race]')).to_be_checked()
        goals_display.evaluate("e=>e.scrollIntoView({block:'start'})")
        page.wait_for_timeout(350)
        page.screenshot(path=str(args.output / f'objectifs-{width}-{lang}.png'))
        if full:
            page.locator('.kart-track-empty button').click()
            expect(pending).to_have_attribute('aria-pressed','false')
            expect(page.locator('.race-track-option [data-goal=done]')).to_have_count(12)
        expect(goals_display).to_contain_text(kart_ratio)
        print('Kart', width, kart_ratio, 'OK', flush=True)
    assert not errors, errors
    print(width, 'OK',flush=True)
    page.close()

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://127.0.0.1:4294/')
    parser.add_argument('--output', type=Path, default=Path('/tmp/trace-modes'))
    parser.add_argument('--chromium')
    parser.add_argument('--full-only',action='store_true')
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=args.chromium,args=['--disable-dev-shm-usage'])
        try:
            exercise(b, args, 1365, 900, 'fr', False, True)
            for config in [] if args.full_only else [(1440,900,'fr',False),(390,844,'fr',False),(844,390,'en',True),(320,700,'fr',True)]:
                exercise(b,args,*config)
        finally:
            b.close()
