"""Use the unlocked custom-lobby fixture with window.qaSmash on the real engine.
Skip the countdown, place the test actor on the lit pad and exercise the
engine input frame. Only the lobby selection uses DOM input.
"""
from pathlib import Path
from shutil import which
import argparse

from playwright.sync_api import sync_playwright, expect


def run(browser, options, lang, width, height, world, mode):
    touch = width < 600
    page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch,
                            reduced_motion='reduce')
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))

    def capture(step):
        page.screenshot(path=options.output / f'smash-{lang}-{width}-{step}.png')

    try:
        page.goto(options.url.rstrip('/') + '/scripts/fixtures/custom-battle-lobby.html?mode=Smash&lang=' + lang,
                  wait_until='domcontentloaded')
        steps = page.locator('.custom-lobby-steps button')
        steps.nth(2).click()
        selector = page.locator('[data-smash-district]')
        selector.select_option(world)
        expect(selector).to_have_value(world)
        capture('lobby')
        steps.nth(3).click()
        page.locator('.custom-lobby-actions button').last.click()
        page.wait_for_function('window.qaSmash && !qaSmash.disposed && qaSmash.getActiveHero()')
        assert page.evaluate('qaSmash.stage.universe') == world
        assert page.evaluate('qaSmash.arena.realm.mode') == mode
        page.evaluate('qaSmash.syncPreMatchFromServer(3000)')
        page.wait_for_function('!qaSmash.isPreMatchLocked() && !qaSmash.isMeleeIntroActive() && qaSmash.preMatchReleaseCueMs<=0')
        capture('before')
        proof = page.evaluate("""() => {
            const e = qaSmash, f=e.realmFlow, a=e.getActiveHero(), b=e.getActiveOpponent();
            const p=f.marks[f.lit];
            Object.assign(a,{x:p.x,y:p.y,vx:0,vy:0,state:'idle',guardMeter:35,specialCharge:0});
            b.x=e.width*.5;
            const before=f.pulses;
            for(let i=0;i<42 && !f.hits.has(a);i++){
                e.update(f.realm.mode==='defense'?{guard:true}:{jump:i===0});
            }
            const summary=e.getCombatSummary();
            const success=f.hits.has(a) && summary.arenaPulses>before && a.specialCharge>0;
            e.setPaused(true);
            const t=f.phase;
            e.update({right:true});
            const paused=f.phase===t;
            e.setPaused(false);
            return {success,paused,rule:summary.arenaRule,pulses:summary.arenaPulses,charge:a.specialCharge};
        }""")
        assert proof['success'] and proof['paused'], proof
        page.wait_for_timeout(120)
        capture('claimed')
        assert not errors, errors[:4]
        print(world, lang, width, proof, flush=True)
    except Exception:
        capture('error')
        print(world, errors[:4], flush=True)
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4826')
    parser.add_argument('--output', type=Path, default=Path('/tmp/MB1000-melee'))
    parser.add_argument('--chromium', default=which('chromium'))
    parser.add_argument('--profile', choices=('desktop', 'mobile', 'both'), default='both')
    args = parser.parse_args()
    args.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        app = pw.chromium.launch(executable_path=args.chromium)
        if args.profile != 'mobile':
            run(app, args, 'fr', 1280, 800, 'Halo', 'defense')
        if args.profile != 'desktop':
            run(app, args, 'en', 390, 844, 'Alien: Covenant', 'ascent')
        app.close()
