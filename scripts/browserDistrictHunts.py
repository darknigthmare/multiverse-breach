"""Play a hunt from the title in isolated browser profiles, through reload and equipment."""
import argparse
import json
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect

key='multiverse_breach_save_v2'
parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5173/index.html')
parser.add_argument('--output',type=Path)
parser.add_argument('--width',type=int)
opts=parser.parse_args()
if urlsplit(opts.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Run on a local copy')
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
expect.set_options(timeout=18000)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for width,height,lang,world in [(390,844,'en','Halo'),(1280,860,'fr','Nexus de Convergence')]:
        if opts.width and opts.width!=width:continue
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(25000)
        team=['player_anchor','arca_mirelle','arca_bastion']
        save=dict(saveVersion=7,lang=lang,completedStages=[8801],hiddenUniverses=[],
          onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
          unlockedHeroes=team+['masterchief'],activeTeam=team,
          activityProgress=dict(mosaicTutorial=dict(welcomeSeen=True,status='skipped')))
        p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(save))})')
        errors=[]
        p.on('pageerror',lambda e: errors.append(e.stack[:400]))
        p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(opts.url).netloc else r.abort())
        def shot(name):
            if opts.output:p.screenshot(path=opts.output/f'{width}-{name}.png')
        def press(selector):
            button=p.locator(selector).first
            button.tap() if width<640 else button.click()
        def hub():
            press('[data-action=modes]')
            press('[data-mode=rpg]')
            press('.mission-view-hero-content button')
            press('[data-hunt-board] summary')
            select=p.locator('[data-hunt-world]')
            select.select_option(world)
            return p.locator('[data-hunt-board]')
        read='JSON.parse(localStorage.getItem("'+key+'"))'
        try:
            p.goto(opts.url,wait_until='domcontentloaded')
            board=hub()
            print(width,world,'opened',flush=True)
            expect(board.locator('[data-hunt-wear]')).to_have_count(0)
            press('.hb-beast button:last-child')
            board.evaluate("el=>el.scrollIntoView({block:'start'})")
            assert board.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            shot('dossier')
            before=p.evaluate(read+'.completedStages')
            press('[data-hunt-launch]')
            press('.narrative-button')
            sig=p.locator('.ho-pattern [aria-current=step]')
            sig.or_(p.locator('.battle-screen details summary')).first.wait_for()
            assert not p.locator('.battle-screen details summary').count(),p.locator('.battle-screen details p').all_text_contents()
            n=int(sig.inner_text())-1
            shot('orders')
            assert p.locator('.ho-pads').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
            if width<640:press(f'[data-hunt-pad="{n}"]')
            else:p.keyboard.press(str(n+1))
            expect(p.locator('.hunt-orders')).to_have_attribute('data-rest','true')
            shot('parry')
            print(width,'parry resolved',flush=True)
            if width<640:p.locator('button').filter(has_text='AUTO').first.tap()
            p.locator('button').filter(has_text='×1').first.tap()
            result=p.locator('.battle-screen button[title^="Valide le resultat"],.battle-screen button[title^="Confirm the combat"]')
            if width<640:
                expect(p.locator('.suture-core-health strong')).to_contain_text('Phase 3',timeout=120000)
                shot('final')
                result.wait_for(timeout=120000)
            else:
                # Win with the keyboard alone. Counter damage is enough to complete all three phases.
                last_phase=False
                for _ in range(60):
                    sig.or_(result).first.wait_for(timeout=30000)
                    if result.is_visible():break
                    orders=p.locator('.hunt-orders')
                    if not last_phase and 'Phase 3' in p.locator('.suture-core-health strong').inner_text():
                        last_phase=True
                        shot('final')
                    expect(orders.locator('.ho-pads button').first).to_be_enabled()
                    for keycode in orders.locator('.ho-pattern b').all_inner_texts():
                        p.keyboard.press(keycode)
                    sig.wait_for(state='hidden')
                assert last_phase
                result.wait_for(timeout=30000)
            expect(p.locator('.battle-screen')).to_contain_text('City companion' if lang=='en' else 'Compagnon de la Cité')
            expect(p.locator('.battle-screen')).to_contain_text('maximum rank A' if width<640 else 'Rang S')
            shot('result')
            result.click()
            press('.narrative-button')
            p.wait_for_function('w=>'+read+'.activityProgress.districtHunts?.[w]?.grade',arg=world)
            assert p.evaluate(read+'.completedStages')==before
            assert p.evaluate(read+'.activityProgress.huntCompanion')==world
            p.reload(wait_until='domcontentloaded')
            board=hub()
            ranks=board.locator('select').last
            ranks.select_option('improve' if width>=640 else 'perfect')
            expect(board.locator('[data-hunt-wear]')).to_have_count(0)
            ranks.select_option('perfect' if width>=640 else 'improve')
            expect(board.locator('[data-hunt-world]')).to_have_value(world)
            equip=board.locator('[data-hunt-wear]')
            expect(equip).to_have_attribute('aria-pressed','true')
            equip.click()
            expect(equip).to_have_attribute('aria-pressed','false')
            equip.click()
            expect(equip).to_have_attribute('aria-pressed','true')
            shot('reward')
            p.wait_for_function('w=>'+read+'.activityProgress.huntCompanion===w',arg=world)
            p.reload(wait_until='domcontentloaded')
            press('[data-action=modes]')
            press('[data-mode=city]')
            expect(p.locator('.mosaic-rpg-canvas')).to_have_attribute('data-hunt-companion',world)
            p.wait_for_timeout(650)
            shot('companion')
            assert not errors,errors[:3]
            print(width,lang,world,'victory, unchanged story clears, reload, dismiss and equip OK',flush=True)
        except Exception:
            shot('failure')
            print(errors[:3],p.locator('body').inner_text()[:750],flush=True)
            raise
        finally:
            p.close()
    browser.close()
