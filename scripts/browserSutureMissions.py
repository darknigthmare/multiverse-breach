"""Verify Hub deployment and play the corresponding RPG catalogue entry in GameCanvas."""
import argparse
import json
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5173')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for world,lang,width,height in [('Halo','fr',1280,860),('Resident Evil','en',390,844)]:
        page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        page.on('pageerror',lambda e:(errors.append(str(e)),print(e.stack[:440],flush=True)))
        page.set_default_timeout(16000)
        def shot(name):
            if opts.output:page.screenshot(path=opts.output/f'{lang}-{width}-{name}.png')
        try:
            page.goto(opts.url+'/scripts/fixtures/mission-directory.html?route=originalWorlds&lang='+lang,wait_until='domcontentloaded')
            page.locator('.mission-view-hero-content button').first.click()
            board=page.locator('[data-suture-board]')
            board.locator('summary').tap()
            choose=board.locator('[data-suture-world]')
            expect(choose.locator('option')).to_have_count(286)
            board.locator('input').fill('zznonexistent')
            expect(board.locator('[data-suture-launch]')).to_have_count(0)
            board.locator('input').fill(world)
            choose.select_option(world)
            expect(board.locator('[data-suture-launch]')).to_be_enabled()
            board.evaluate("el=>el.scrollIntoView({block:'start'})")
            assert board.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            shot('brief')
            board.locator('[data-suture-launch]').tap()
            page.wait_for_function('window.__missionDirectoryQA.launches.length===1')
            stage=page.evaluate('window.__missionDirectoryQA.launches[0]')
            assert stage==json.loads((Path(__file__).resolve().parents[1]/'src/game/districtRpgMissions.json').read_text())[world]
            mission='suture-'+str(stage)
            print(world,'launched',mission,flush=True)
            page.goto(opts.url+'/scripts/fixtures/rpg-lifecycle.html?lang='+lang+'&mission='+mission,wait_until='domcontentloaded')
            page.wait_for_function('window.__rpgAudit?.engine?.suture')
            page.locator('.combat-primary-actions .btn-action').first.wait_for()
            page.wait_for_function("!document.querySelector('.combat-primary-actions .btn-action').disabled")
            shot('mission')
            page.locator('.combat-primary-actions .btn-action').first.tap()
            alert=page.locator('[data-alarm=true]')
            expect(alert).to_have_count(1)
            alert.tap()
            shot('target')
            page.locator('.rpg-commit button').first.tap()
            page.wait_for_function('window.__rpgAudit.engine.terrain.claimed.size===1')
            page.locator('.combat-primary-actions .btn-action').first.tap()
            page.locator('.rpg-terrain-order [data-safest=true]:enabled').first.tap()
            page.locator('.rpg-commit button').first.tap()
            page.wait_for_function('window.__rpgAudit.engine.terrain.linked')
            page.locator('button').filter(has_text='AUTO').first.tap()
            page.locator('button').filter(has_text='×1').first.tap()
            page.wait_for_function('window.__rpgAudit.engine.wave===2',timeout=65000)
            assert page.evaluate('window.__rpgAudit.engine.suture.fractured')
            # The HUD is sampled independently of the canvas simulation.
            heading=page.locator('.combat-mission-heading')
            expect(heading).to_contain_text('Vague 2/2' if lang=='fr' else 'Wave 2/2')
            expect(heading.locator('[data-suture-alert]')).not_to_contain_text('Ondes terminées' if lang=='fr' else 'Pulses over')
            health=heading.locator('.suture-core-health')
            expect(health).to_be_visible()
            expect(page.locator('.combat-boss-hud')).to_have_count(0)
            assert health.evaluate('''e=>{
              const a=e.getBoundingClientRect(),b=document.querySelector('.combat-hud-tools').getBoundingClientRect();
              const hp=e.querySelector('progress');
              return hp.value>0 && hp.value<=hp.max*.76 && (a.right<=b.left || a.bottom<=b.top);
            }''')
            shot('core')
            page.wait_for_function('window.__rpgAudit.results.length===1',timeout=80000)
            result=page.evaluate('window.__rpgAudit.results[0][0]')
            print(world,result,flush=True)
            assert result=='victory',result
            assert not errors,errors[:4]
        except Exception:
            shot('issue')
            print(page.locator('body').inner_text()[:720],flush=True)
            raise
        finally:
            page.close()
    browser.close()
