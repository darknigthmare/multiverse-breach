"""Use the System menu on a local game build. Never touch an existing browser profile."""
import argparse
import json
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',required=True)
parser.add_argument('--output',type=Path)
args=parser.parse_args()
if urlsplit(args.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Local builds only')
if args.output:args.output.mkdir(parents=True,exist_ok=True)

def exercise(browser,w,h,lang):
    p=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
    p.set_default_timeout(30000)
    p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(args.url).netloc else r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    roster=['player_anchor','arca_mirelle','arca_bastion']
    save=dict(saveVersion=7,lang=lang,completedStages=[8801],hiddenUniverses=[],
        onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
        unlockedHeroes=roster,activeTeam=roster,
        activityProgress=dict(mosaicTutorial=dict(welcomeSeen=True,status='skipped')))
    key='multiverse_breach_save_v2'
    p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(save))})')
    def shot(name):
        if args.output:p.screenshot(path=args.output/f'{name}-{w}.png')
    def press(css):
        b=p.locator(css).first
        b.tap() if w<640 else b.click()
    def check(n):
        expect(p.locator('html')).to_have_attribute('data-game-effects',str(n))
    def enter():
        p.goto(args.url,wait_until='domcontentloaded')
        p.locator('[data-action=modes]').wait_for()
    def city(name):
        press('[data-action=modes]')
        press('[data-mode=city]')
        p.locator('.mosaic-rpg-canvas').wait_for()
        p.wait_for_timeout(900)
        assert not p.locator('.mosaic-rpg-panel details pre').count()
        shot(name)
    try:
        enter()
        check(0)
        city('city-normal')
        enter()
        press('.game-system-trigger')
        press('[data-enhanced]')
        check(15)
        expect(p.locator('[data-effect]')).to_have_count(4)
        p.locator('[data-graphics-profile]').select_option('balanced')
        p.locator('[data-graphics-sky]').select_option('dusk')
        press('[data-graphics-weather]')
        press('[data-graphics-edges]')
        expect(p.locator('html')).to_have_attribute('data-game-fps-controls','buttons')
        expect(p.locator('html')).to_have_attribute('data-game-grid-rivals','1')
        press('[data-graphics-rivals]')
        expect(p.locator('html')).to_have_attribute('data-game-grid-rivals','0')
        expect(p.locator('html')).to_have_attribute('data-game-fps-quarters','1')
        press('[data-graphics-fps-quarters]')
        expect(p.locator('html')).to_have_attribute('data-game-fps-quarters','0')
        expect(p.locator('html')).to_have_attribute('data-game-quarters','1')
        press('[data-fps-controls="stick"]')
        expect(p.locator('html')).to_have_attribute('data-game-fps-controls','stick')
        press('[data-graphics-suits]')
        expect(p.locator('html')).to_have_attribute('data-game-suits','0')
        press('[data-effect="1"]')
        expect(p.locator('[data-graphics-suits]')).to_be_disabled()
        press('[data-effect="1"]')
        press('[data-effect="2"]')
        check(13)
        press('[data-enhanced]')
        check(0)
        enter()
        press('.game-system-trigger')
        press('[data-enhanced]')
        check(13)
        expect(p.locator('[data-graphics-profile]')).to_have_value('balanced')
        expect(p.locator('[data-graphics-sky]')).to_have_value('dusk')
        expect(p.locator('html')).to_have_attribute('data-game-fps-controls','stick')
        expect(p.locator('[data-fps-controls="stick"]')).to_have_attribute('aria-pressed','true')
        expect(p.locator('html')).to_have_attribute('data-game-grid-rivals','0')
        press('[data-graphics-rivals]')
        expect(p.locator('html')).to_have_attribute('data-game-grid-rivals','1')
        expect(p.locator('html')).to_have_attribute('data-game-fps-quarters','0')
        press('[data-graphics-fps-quarters]')
        expect(p.locator('html')).to_have_attribute('data-game-fps-quarters','1')
        press('[data-fps-controls="keyboard"]')
        expect(p.locator('html')).to_have_attribute('data-game-fps-controls','keyboard')
        expect(p.locator('html')).to_have_attribute('data-game-weather','0')
        expect(p.locator('html')).to_have_attribute('data-game-edges','0')
        expect(p.locator('html')).to_have_attribute('data-game-suits','0')
        press('[data-graphics-suits]')
        expect(p.locator('html')).to_have_attribute('data-game-suits','1')
        press('[data-graphics-weather]')
        press('[data-graphics-edges]')
        press('[data-effect="2"]')
        check(15)
        p.locator('.game-lighting').evaluate('e=>e.scrollIntoView({block:"center"})')
        assert p.locator('.game-lighting').evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        shot('options')
        enter()
        check(15)
        city('city-advanced')
        enter()
        press('.game-system-trigger')
        press('.game-display-settings>button')
        check(0)
        expect(p.locator('html')).to_have_attribute('data-game-fps-controls','buttons')
        assert not errors,errors[:3]
        print(w,lang,'system, controls, persistence, city and reset passed',flush=True)
    except Exception:
        shot('failure')
        print(errors[:3],p.locator('body').inner_text()[:460],flush=True)
        raise
    finally:
        p.close()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    exercise(browser,1280,820,'fr')
    exercise(browser,360,760,'en')
    browser.close()
