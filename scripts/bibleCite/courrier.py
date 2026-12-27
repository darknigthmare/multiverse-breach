"""Walk two delivery paths in every district, and exercise game save/reload on the opening flight."""
import argparse
from pathlib import Path
import json
from shutil import which
import subprocess
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser()
parser.add_argument('--url')
parser.add_argument('--public',type=Path,default=root/'public')
parser.add_argument('--output',type=Path)
args=parser.parse_args()
if args.output:args.output.mkdir(parents=True,exist_ok=True)
if args.url and urlsplit(args.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Local builds only')
js="""
import {posts} from './src/game/swallowLetters.js';
import {flightRoute, launch} from './src/game/swallows.js';
console.log(JSON.stringify(posts.map(({id,field,image})=>[id,image,...['A','B'].map(b=>flightRoute(field,launch(field),b))])));
"""
posts=json.loads(subprocess.check_output(['node','--input-type=module','-e',js],cwd=root))
wires=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {posts} from './src/game/swallowLetters.js';
import {wireRoute,startWire} from './src/game/copperLine.js';
console.log(JSON.stringify(Object.fromEntries(posts.map(({id,field})=>[id,
    Object.fromEntries(['A','B'].map(b=>[b,wireRoute(field,startWire(field,b))]))]))));
"""],cwd=root))
buttons={'U':'ArrowUp','D':'ArrowDown','R':'ArrowRight','L':'ArrowLeft'}
files={'/docs/bible/courrier.html':root/'docs/bible/courrier.html'}
files.update({'/public/'+img:args.public/img for _,img,*_ in posts if img})
class Preview(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        return str(files.get(urlsplit(path).path,root/'__not_available__'))
    def log_message(self,*args):pass
with ThreadingHTTPServer(('127.0.0.1',0),Preview) as http, sync_playwright() as pw:
    Thread(target=http.serve_forever,daemon=True).start()
    local='http://127.0.0.1:'+str(http.server_port)
    b=pw.chromium.launch(executable_path=which('chromium'))
    for width,height,lang,game in [(390,844,'fr',True),(1280,860,'en',True),(320,620,'en',False),(1280,880,'fr',False)]:
        if game and not args.url:continue
        p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(12000)
        if game:
            url=args.url
            roster=['player_anchor','arca_mirelle','arca_bastion']
            save=dict(saveVersion=7,lang=lang,completedStages=[8801],hiddenUniverses=[],
                onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
                unlockedHeroes=roster,activeTeam=roster,activityProgress=dict(mosaicTutorial=dict(welcomeSeen=True,status='skipped')))
            key='multiverse_breach_save_v2'
            p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(save))})')
            p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(url).netloc else r.abort())
        else:
            url=local+'/docs/bible/courrier.html?lang='+lang
            key='mb-bible-post-v1'
        def click(css):
            el=p.locator(css).first
            el.tap() if width<640 else el.click()
        def visit():
            p.goto(url,wait_until='domcontentloaded')
            if game:
                for s in ['[data-action=modes]','[data-mode=rpg]','.mission-view-hero-content button','[data-po-open]']:click(s)
            expect(p.locator('.po-window')).to_be_visible(timeout=20000)
            assert p.locator('[data-po-select] option').count()==21
        def screen(label):
            if p.locator('.po-scene img').count():p.locator('.po-scene img').evaluate('el=>el.decode()')
            assert p.locator('.po-window').evaluate('el=>el.scrollWidth<=el.clientWidth+1'),label
            if args.output:p.screenshot(path=args.output/f'{"game" if game else "guide"}-{width}-{label}.png')
        def fly(path):
            for d in path:
                if width<640:click(f'[data-po-dir={d}]')
                else:p.keyboard.press(buttons[d])
        def walk(path):
            for d in path:
                if width<640:click(f'[data-wire-dir={d}]')
                else:p.keyboard.press(buttons[d])
        def stored(expr):
            p.wait_for_function('k=>{let s=JSON.parse(localStorage.getItem(k));return ('+expr+')(s.activityProgress||s)}',arg=key)
        try:
            visit()
            screen('desk')
            click('[data-po-start]')
            click('[data-po-hint=A]')
            expect(p.locator('.po-call')).to_contain_text('←')
            fly('L')
            click('[data-po-undo]')
            fly('LL')
            screen('route')
            p.keyboard.press('p')
            expect(p.locator('[data-po-dir]')).to_have_count(0)
            click('[data-po-save]')
            stored('s=>s.mailDraft?.path==="LL"')
            visit()
            click('[data-po-start]')
            fly(posts[0][2][2:])
            expect(p.locator('[data-po-ending=A]')).to_be_visible()
            stored('s=>s.postOffice?.neon_requiem?.last==="A"')
            screen('receipt')
            with p.expect_download() as downloaded:click('.po-actions a')
            assert downloaded.value.path().read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
            click('[data-wire-start=A]')
            click('[data-wire-hint]')
            first=wires['neon_requiem']['A']
            walk(first[:3])
            click('[data-wire-undo]')
            stored('s=>s.copperLine?.neon_requiem?.A==="UU"')
            assert p.locator('.wire-map > svg').evaluate('el=>el.getBoundingClientRect().width>=el.parentNode.clientWidth-2')
            screen('wire')
            visit()
            p.locator('[data-po-select]').select_option('neon_requiem')
            click('[data-wire-start=A]')
            walk(first[2:])
            expect(p.locator('[data-wire-done=A]')).to_be_visible()
            screen('telegraph')
            click('.po-scene')
            with p.expect_download() as artwork:click('.po-actions a')
            assert artwork.value.path().read_bytes()==(root/'src/assets/fil-de-cuivre.png').read_bytes()
            click('[data-po-back]')
            click('[data-po-start]')
            fly(posts[0][3])
            expect(p.locator('[data-po-ending=B]')).to_be_visible()
            click('[data-wire-start=B]')
            walk(wires['neon_requiem']['B'])
            expect(p.locator('[data-wire-done=B]')).to_be_visible()
            click('[data-po-back]')
            click('.po-actions button')
            expect(p.locator('[data-po-ending=A]')).to_be_visible()
            stored('s=>s.postOffice?.neon_requiem?.last==="B"')
            visit()
            p.locator('[data-po-select]').select_option('neon_requiem')
            expect(p.locator('[data-po-ending=B]')).to_be_visible()
            click('.po-album summary')
            expect(p.locator('[data-po-stamp=neon_requiem]')).to_have_attribute('data-earned','2')
            click('[data-po-stamp=aether_crown]')
            expect(p.locator('[data-po-select]')).to_have_value('aether_crown')
            click('.po-album summary')
            if game:
                click('[data-po-back]')
                expect(p.locator('[data-po-open]')).to_be_focused()
                assert p.evaluate('k=>JSON.parse(localStorage.getItem(k)).completedStages',key)==[8801]
            elif width>640:
                for uid,img,a,bpath in posts[1:]:
                    p.locator('[data-po-select]').select_option(uid)
                    for choice,path in [('A',a),('B',bpath)]:
                        click('[data-po-start]')
                        if uid=='quai_zero' and choice=='A':screen('press')
                        fly(path)
                        expect(p.locator('[data-po-ending='+choice+']')).to_be_visible()
                        if img:
                            assert p.locator('.po-scene img').evaluate('e=>e.src').endswith(img)
                            p.locator('.po-scene img').evaluate('el=>el.decode()')
                        click(f'[data-wire-start={choice}]')
                        walk(wires[uid][choice])
                        expect(p.locator(f'[data-wire-done={choice}]')).to_be_visible()
                        if uid=='quai_zero':
                            expect(p.locator('[data-wire-finale]')).to_be_visible()
                            if choice=='B':
                                expect(p.locator('[data-wire-both]')).to_be_visible()
                                screen('last-wire')
                        click('[data-po-back]')
                stored('s=>Object.keys(s.copperLine).length===21&&Object.values(s.copperLine).every(row=>row.A&&row.B)')
                print('All 42 ground routes and both copper endings OK',flush=True)
                stored('s=>Object.keys(s.postOffice).length===21&&Object.values(s.postOffice).every(row=>row.A&&row.B)')
                screen('final')
                click('.po-album summary')
                expect(p.locator('[data-po-stamp][data-earned="2"]')).to_have_count(21)
                screen('stamps')
                # Change the active branch without discarding either best route.
                for n,(uid,img,a,bpath) in enumerate(posts[:11],1):
                    p.locator('[data-po-select]').select_option(uid)
                    click('[data-po-start]')
                    fly(a)
                    if n>=10:
                        p.locator('[data-po-select]').select_option('quai_zero')
                        expect(p.locator('.po-note')).to_contain_text('À chaque nom' if n==10 else 'Au matin')
                print('All three epilogues and the full album OK',flush=True)
                print('All 42 responses and 21 illustrations OK',flush=True)
            assert not errors,errors[:3]
            print(width,lang,'game' if game else 'guide','save, hint, undo, flights, replies, artwork and reload OK',flush=True)
        except Exception:
            if args.output:p.screenshot(path=args.output/f'{width}-failure.png')
            print(errors,p.locator('dialog').inner_text()[:320] if p.locator('dialog').count() else p.title(),flush=True)
            raise
        finally:p.close()
    b.close()
    http.shutdown()
