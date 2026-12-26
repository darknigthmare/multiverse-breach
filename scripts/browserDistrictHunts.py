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
parser.add_argument('--advanced',action='store_true',help='Start with earlier local clearances and play Veteran and Nightmare')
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
        tier=(1 if width<640 else 2) if opts.advanced else 0
        if tier:
            # Only seed prerequisites. The tested difficulty must be won via gameplay.
            ids=json.loads((Path(__file__).resolve().parents[1]/'src/game/districtHunts.json').read_text())
            prior=dict(id=ids[world],grade='A',blocks=5)
            save['activityProgress'].update(huntCompanion=world,districtHunts={world:prior})
            if tier==2:save['activityProgress']['huntChallenges']={world:{1:dict(**prior,time=1800,tier=1)}}
        p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(save))})')
        errors=[]
        p.on('pageerror',lambda e: errors.append(e.stack[:400]))
        p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(opts.url).netloc else r.abort())
        def shot(name):
            if opts.output:p.screenshot(path=opts.output/f'{width}-{tier}-{name}.png')
        def press(selector):
            button=p.locator(selector).first
            button.tap() if width<640 else button.click()
        def finish_trace(first=False):
            orders=p.locator('.hunt-orders')
            expect(orders).to_have_attribute('data-hunt-step','trace')
            turn=orders.get_attribute('data-hunt-orders')
            keys=orders.locator('.ho-pattern b').all_inner_texts()
            assert 1+tier<=len(keys)<=3+tier
            for number in keys:
                if width<640:press(f'[data-hunt-pad="{int(number)-1}"]')
                else:p.keyboard.press(number)
            if tier:
                expect(orders).to_have_attribute('data-hunt-step','choice')
                if first:
                    shot('choice')
                    assert orders.evaluate('el=>el.scrollWidth<=el.clientWidth+1')
                if width<640:
                    press('[data-hunt-pad="1"]')
                else:
                    p.keyboard.press('3')
                    expect(orders).to_have_attribute('data-hunt-step','risk')
                    turn=orders.get_attribute('data-hunt-orders')
                    for number in orders.locator('.ho-pattern b').all_inner_texts():
                        p.keyboard.press(number)
            if first:expect(orders).to_have_attribute('data-rest','true')
            else:
                # A finishing blow can replace all pads with the next form's
                # signal in a single frame, without hiding the HUD in between.
                p.wait_for_function('''turn=>{
                  const el=document.querySelector('[data-hunt-orders]');
                  return !el || el.dataset.rest==='true' || el.dataset.huntOrders!==turn;
                }''',arg=turn)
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
            expect(board.locator('[data-hunt-wear]')).to_have_count(1 if tier else 0)
            if tier<2:
                press(f'[data-hunt-tier="{tier+1}"]')
                expect(board.locator('[data-hunt-launch]')).to_be_disabled()
            press(f'[data-hunt-tier="{tier}"]')
            expect(board.locator('[data-hunt-launch]')).to_be_enabled()
            press('.hb-beast button:last-child')
            board.evaluate("el=>el.scrollIntoView({block:'start'})")
            assert board.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            shot('dossier')
            if tier:
                press('.hb-practice summary')
                desk=board.locator('.hb-practice')
                current=desk.locator('b[aria-current=step]')
                wrong=int(current.inner_text())%3+1
                press(f'[data-practice-key="{wrong}"]')
                expect(desk.locator('em')).to_be_visible()
                desk.scroll_into_view_if_needed()
                shot('practice')
                for _ in range(3+tier+1+tier+1):
                    number=current.inner_text()
                    if width<640:press(f'[data-practice-key="{number}"]')
                    else:p.keyboard.press(number)
                expect(desk.locator('[data-echo-done=true]')).to_be_visible()
                assert not p.evaluate('([w,t])=>'+read+'.activityProgress.huntChallenges?.[w]?.[t]',[world,tier])
                press('.hb-practice summary')
            before=p.evaluate(read+'.completedStages')
            press('[data-hunt-launch]')
            press('.narrative-button')
            sig=p.locator('.ho-pattern [aria-current=step]')
            sig.or_(p.locator('.battle-screen details summary')).first.wait_for()
            assert not p.locator('.battle-screen details summary').count(),p.locator('.battle-screen details p').all_text_contents()
            shot('orders')
            assert p.locator('.ho-pads').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
            finish_trace(first=True)
            shot('parry')
            print(width,'parry resolved',flush=True)
            if width<640:p.locator('button').filter(has_text='AUTO').first.tap()
            if tier!=2:p.locator('button').filter(has_text='×1').first.tap()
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
                    finish_trace()
                assert last_phase
                result.wait_for(timeout=30000)
            title=['City companion' if lang=='en' else 'Compagnon de la Cité','Veteran','Cauchemar'][tier]
            expect(p.locator('.battle-screen')).to_contain_text(title)
            if tier:expect(p.locator('.battle-screen')).to_contain_text(f'{tier*3}/{tier*3}')
            expect(p.locator('.battle-screen')).to_contain_text('maximum rank A' if width<640 else 'Rang S')
            shot('result')
            result.click()
            press('.narrative-button')
            p.wait_for_function('w=>'+read+'.activityProgress.districtHunts?.[w]?.grade',arg=world)
            if tier:
                p.wait_for_function('([w,t])=>'+read+'.activityProgress.huntChallenges?.[w]?.[t]?.grade',arg=[world,tier])
                assert p.evaluate('w=>'+read+'.activityProgress.districtHunts[w]',world)==prior
            assert p.evaluate(read+'.completedStages')==before
            assert p.evaluate(read+'.activityProgress.huntCompanion')==world
            p.reload(wait_until='domcontentloaded')
            board=hub()
            expect(board.locator(f'[data-hunt-tier="{tier}"]')).to_have_attribute('aria-pressed','true')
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
            if tier==2:
                press('[data-glass-book] summary')
                panel=p.locator('[data-glass-world]')
                expect(panel).to_have_attribute('data-glass-world',world)
                gold=panel.locator('.gl-tools button[aria-pressed]')
                gold.click()
                expect(gold).to_have_attribute('aria-pressed','true')
                panel.scroll_into_view_if_needed()
                shot('gold')
            p.wait_for_function('w=>'+read+'.activityProgress.huntCompanion===w',arg=world)
            p.reload(wait_until='domcontentloaded')
            press('[data-action=modes]')
            press('[data-mode=city]')
            expect(p.locator('.mosaic-rpg-canvas')).to_have_attribute('data-hunt-companion',world)
            p.wait_for_timeout(650)
            shot('companion')
            assert not errors,errors[:3]
            print(width,lang,world,tier,'victory, unchanged story clears, reload, dismiss and equip OK',flush=True)
        except Exception:
            shot('failure')
            print(errors[:3],p.locator('body').inner_text()[:750],flush=True)
            raise
        finally:
            p.close()
    browser.close()
