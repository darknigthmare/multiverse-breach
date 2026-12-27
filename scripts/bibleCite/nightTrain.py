"""Play postal battles through the real keyboard/tactile controls. Local builds only."""
import argparse
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json
from pathlib import Path
from shutil import which
import subprocess
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser()
parser.add_argument('--url')
parser.add_argument('--public',type=Path,default=root/'public')
parser.add_argument('--output',type=Path)
parser.add_argument('--all',action='store_true',help='Complete all branches in the desktop guide')
args=parser.parse_args()
if args.output:args.output.mkdir(parents=True,exist_ok=True)
if args.url and urlsplit(args.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Local builds only')
seed=json.loads(subprocess.check_output(['node','scripts/fixtures/nightRoutes.mjs'],cwd=root))
events=seed['events']
files={'/docs/bible/courrier.html':root/'docs/bible/courrier.html'}
files.update({'/public/'+event['image']:args.public/event['image'] for event in events if event['image']})
class Preview(SimpleHTTPRequestHandler):
    def translate_path(self,path):return str(files.get(urlsplit(path).path,root/'__not_available__'))
    def log_message(self,*args):pass

def exercise(browser,local,width,height,lang,game,all_paths):
    p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,
                       reduced_motion='no-preference' if width>=800 else 'reduce')
    p.set_default_timeout(22000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    mode='game' if game else 'guide'
    key='multiverse_breach_save_v2' if game else 'mb-bible-post-v1'
    data={**seed['book'],'mosaicTutorial':dict(welcomeSeen=True,status='skipped')}
    if game:
        roster=['player_anchor','arca_mirelle','arca_bastion']
        data=dict(saveVersion=7,lang=lang,completedStages=[8801],hiddenUniverses=[],
            onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
            unlockedHeroes=roster,activeTeam=roster,activityProgress=data)
    url=args.url if game else local+'/docs/bible/courrier.html?lang='+lang
    p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(data))})')
    p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(url).netloc else r.abort())
    def press(css):
        b=p.locator(css).first
        b.tap() if width<640 else b.click()
    def move(path):
        for k in path:
            if width<640:press('[data-night-move='+k+']')
            else:p.keyboard.press({'L':'ArrowLeft','R':'ArrowRight'}.get(k,k.lower()))
    def enter(event,box):
        p.locator('[data-po-select]').select_option(event['id'])
        if box=='A':press('.po-note .po-actions button')
        press('[data-night-start='+box+']')
    def visit():
        p.goto(url,wait_until='domcontentloaded')
        if game:
            for s in ['[data-action=modes]','[data-mode=rpg]','.mission-view-hero-content button','[data-po-open]']:press(s)
        expect(p.locator('.po-window')).to_be_visible(timeout=20000)
    def screen(name):
        p.locator('.nt-window').evaluate('e=>e.scrollTop=0')
        assert p.locator('.nt-window').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),name
        p.locator('.nt-window img').evaluate_all('els=>Promise.all(els.map(e=>e.decode()))')
        if args.output:p.screenshot(path=args.output/f'{mode}-{width}-{name}.png')
    def stored(test):
        p.wait_for_function('k=>{let s=JSON.parse(localStorage.getItem(k));return ('+test+')(s.activityProgress||s)}',arg=key)
    try:
        visit()
        enter(events[-1],'A')
        expect(p.locator('[data-night-lock]')).to_have_count(4)
        press('[data-night-back]')
        enter(events[0],'A')
        screen('brief')
        press('[data-night-board]')
        screen('roof')
        press('[data-night-hint]')
        path=events[0]['paths']['A']['C']
        move(path[0])
        expect(p.locator('[data-night-turn]')).to_have_attribute('data-night-turn','1')
        stored('s=>s.nightTrain?.neon_requiem?.A?.draft?.length===1')
        visit()
        enter(events[0],'A')
        expect(p.locator('[data-night-turn]')).to_have_attribute('data-night-turn','1')
        fork=path.index('C')
        move(path[1:fork])
        screen('fork')
        move(path[fork:])
        expect(p.locator('[data-night-win=C]')).to_be_visible()
        stored('s=>!!s.nightTrain?.neon_requiem?.A?.C')
        screen('win')
        with p.expect_download() as file:
            press('[data-night-ticket=C]')
        ticket=file.value
        assert ticket.suggested_filename=='quai-zero-neon_requiem-A-C.svg'
        content=ticket.path().read_text()
        assert path in content and '<svg' in content and '<script' not in content
        press('[data-night-retry]')
        again=events[0]['paths']['A']['V']
        move(again[:1])
        press('[data-night-brief]')
        press('[data-night-history]')
        expect(p.locator('[data-night-win=C]')).to_be_visible()
        press('[data-night-resume]')
        expect(p.locator('[data-night-turn]')).to_have_attribute('data-night-turn','1')
        move(again[1:])
        expect(p.locator('[data-night-win=V]')).to_be_visible()
        press('[data-night-read=C]')
        expect(p.locator('[data-night-win=C]')).to_be_visible()
        press('[data-night-back]')
        if game:
            press('[data-po-back]')
            expect(p.locator('[data-po-open]')).to_be_focused()
            assert p.evaluate('k=>JSON.parse(localStorage.getItem(k)).completedStages',key)==[8801]
        elif width>=800:
            enter(events[1],'A')
            press('[data-night-board]')
            for _ in range(18):
                state=p.locator('.nt-window').get_attribute('data-night-state')
                if state=='lost':break
                move('C' if state=='fork' else 'F')
            expect(p.locator('.nt-window')).to_have_attribute('data-night-state','lost')
            screen('loss')
            press('[data-night-back]')
            pairs=0
            for n,event in enumerate(events):
                if not all_paths and n not in [4,9,14,19,20]:continue
                for box in (['A','B'] if all_paths else ['B']):
                    if n==0 and box=='A':
                        pairs+=2
                        continue
                    enter(event,box)
                    press('[data-night-retry]' if n==1 and box=='A' else '[data-night-board]')
                    if n in [4,20]:screen('guardian-'+str(n))
                    for choice,path in event['paths'][box].items():
                        if choice=='V':press('[data-night-retry]')
                        move(path)
                        expect(p.locator('[data-night-win='+choice+']')).to_be_visible()
                        pairs+=1
                        if n==20:
                            screen('end-'+choice)
                            if choice=='V':expect(p.locator('[data-night-coda]')).to_be_visible()
                            press('[data-night-art='+choice+']')
                            with p.expect_download() as downloaded:press('.nt-gallery a')
                            expected='train-cloche.png' if choice=='C' else 'train-voile.png'
                            assert downloaded.value.path().read_bytes()==(root/'src/assets'/expected).read_bytes()
                            p.keyboard.press('Escape')
                    press('[data-night-back]')
            if all_paths:
                assert pairs==84
                stored('s=>Object.keys(s.nightTrain).length===21&&Object.values(s.nightTrain).every(e=>e.A.C&&e.A.V&&e.B.C&&e.B.V)')
            print(pairs,'wins with alternate endings and coda OK',flush=True)
        assert not errors,errors[:3]
        print(mode,lang,width,'reload, input, receipt and layout OK',flush=True)
    except Exception:
        if args.output:p.screenshot(path=args.output/f'{mode}-{width}-failure.png')
        print(errors[:3],p.locator('body').inner_text()[:460],flush=True)
        raise
    finally:
        p.close()

with ThreadingHTTPServer(('127.0.0.1',0),Preview) as http,sync_playwright() as pw:
    Thread(target=http.serve_forever,daemon=True).start()
    local='http://127.0.0.1:'+str(http.server_port)
    browser=pw.chromium.launch(executable_path=which('chromium'))
    exercise(browser,local,320,620,'en',False,False)
    exercise(browser,local,1280,860,'fr',False,args.all)
    if args.url:
        exercise(browser,local,390,844,'fr',True,False)
        exercise(browser,local,1280,860,'en',True,False)
    browser.close()
    http.shutdown()
