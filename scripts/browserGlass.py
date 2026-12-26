"""Glass restoration guide, result filters and setup hand-offs with a local test save."""
import argparse
import json
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5173/index.html')
parser.add_argument('--output',type=Path)
parser.add_argument('--width',type=int)
args=parser.parse_args()
if urlsplit(args.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Local builds only')
if args.output:args.output.mkdir(exist_ok=True,parents=True)
key='multiverse_breach_save_v2'
ids=json.loads((Path(__file__).resolve().parents[1]/'src/game/districtHunts.json').read_text())
nexus='Nexus de Convergence'
roster=['player_anchor','arca_mirelle','arca_bastion']
hunt=lambda w:dict(id=ids[w],grade='A',blocks=8)
progress=dict(districtHunts={w:hunt(w) for w in [nexus,'Halo','Neon Requiem']},
              districtGlass={nexus:dict(id=ids[nexus],mask=7),'Halo':dict(id=ids['Halo'],mask=2)},
              huntChallenges={nexus:{i:dict(**hunt(nexus),tier=i,time=2200) for i in [1,2]}},
              lastHunt=nexus,mosaicTutorial=dict(welcomeSeen=True,status='skipped'))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for width,height,lang in [(390,844,'fr'),(1280,860,'en')]:
        if args.width and width!=args.width:continue
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda e: errors.append(e.stack[:400]))
        p.set_default_timeout(20000)
        save=dict(saveVersion=7,lang=lang,completedStages=[8801],hiddenUniverses=[],
            onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
            unlockedHeroes=roster+['masterchief'],activeTeam=roster,activityProgress=progress)
        p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(save))})')
        p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(args.url).netloc else r.abort())
        def shot(name):
            if args.output:p.screenshot(path=args.output/f'{width}-{name}.png')
        def press(selector):
            button=p.locator(selector).first
            button.tap() if width<640 else button.click()
        def mode(target):
            p.goto(args.url,wait_until='domcontentloaded')
            press('[data-action=modes]')
            press(f'[data-mode={target}]')
        def support(mode,value):
            badge=p.locator(f'[data-glass-brief="{mode}"]')
            expect(badge).to_contain_text('+'+str(value),timeout=12000)
            badge.evaluate('el=>el.scrollIntoView({block:"center"})')
            shot(mode)
            print(width,mode,value,flush=True)
        try:
            mode('rpg')
            press('.mission-view-hero-content button')
            press('[data-glass-book] summary')
            select=p.locator('[data-glass-select]')
            expect(select.locator('option')).to_have_count(2)
            expect(p.locator('.gl-work [data-done=true]')).to_have_count(3)
            book=p.locator('[data-glass-book]')
            assert book.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            press('.gl-tools button:first-child')
            with p.expect_download() as info:press('[data-glass-export]')
            png=Path(info.value.path()).read_bytes()
            assert png.startswith(b'\x89PNG') and 'or' in info.value.suggested_filename
            p.locator('.gl-work').evaluate('el=>el.scrollIntoView({block:"center"})')
            shot('gold')
            p.locator('[data-glass-filter]').select_option('race')
            expect(select).to_have_value('Halo')
            expect(p.locator('.gl-work [data-done=true]')).to_have_count(1)
            expect(p.locator('[data-glass-export]')).to_have_count(0)
            p.locator('.gl-work').evaluate('el=>el.scrollIntoView({block:"center"})')
            shot('in-progress')
            press('.gl-opt input')
            p.wait_for_function('key=>JSON.parse(localStorage.getItem(key)).activityProgress.glassSupports===true',arg=key)
            print(width,'gold download, partial, filtered, saved support OK',flush=True)
            mode('kart')
            p.locator('select[aria-label="Univers des circuits"],select[aria-label="Track universe"]').select_option(nexus)
            press('[data-track-id^="kart-nexus-de-convergence-"]')
            support('race',7)
            press('[name=kart-event][value=trial]')
            expect(p.locator('[data-glass-brief]')).to_have_count(0)
            mode('fps')
            press('[data-fps-layout=resonance]')
            p.locator('[data-fps-destination]').select_option(nexus)
            support('fps',25)
            mode('custom')
            p.locator('.custom-mode-options button').nth(1).click()
            p.locator('.custom-lobby-steps button').nth(2).click()
            p.locator('#custom-tactics-terrain').select_option('nexus_highgrass_pass')
            support('tactics',20)
            assert not errors,errors[:3]
        except Exception:
            shot('failure')
            print(errors[:3],p.locator('body').inner_text()[:660],flush=True)
            raise
        finally:p.close()
    browser.close()
