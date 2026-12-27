"""Play all four legs of a dawn delivery in Chromium. Local builds only."""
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
parser.add_argument('--game-only',action='store_true')
parser.add_argument('--sample-only',action='store_true')
args=parser.parse_args()
if args.output:args.output.mkdir(parents=True,exist_ok=True)
if args.url and urlsplit(args.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Local builds only')
seed=json.loads(subprocess.check_output(['node','scripts/fixtures/nightRoutes.mjs'],cwd=root))
events=seed['events']
solutions=json.loads(subprocess.check_output(['node','scripts/fixtures/dawnRoutes.mjs'],cwd=root))
# Only the earlier roof fight is seeded. The four new legs start unplayed.
seed['book']['nightTrain']={e['id']:{b:{**wins,'latest':'C'} for b,wins in e['paths'].items()} for e in events}
files={'/docs/bible/courrier.html':root/'docs/bible/courrier.html'}
files.update({'/public/'+event['image']:args.public/event['image'] for event in events if event['image']})
class Preview(SimpleHTTPRequestHandler):
    def translate_path(self,path):return str(files.get(urlsplit(path).path,root/'__not_available__'))
    def log_message(self,*args):pass

def exercise(browser,local,width,height,lang,game):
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
    def visit():
        p.goto(url,wait_until='domcontentloaded')
        if game:
            for s in ['[data-action=modes]','[data-mode=rpg]','.mission-view-hero-content button','[data-po-open]']:press(s)
        expect(p.locator('.po-window')).to_be_visible(timeout=20000)
    def screen(name):
        p.locator('.dl-window').evaluate('e=>e.scrollTop=0')
        assert p.locator('.dl-window').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),name
        p.locator('.dl-window img').evaluate_all('els=>Promise.all(els.map(e=>e.decode()))')
        if args.output:p.screenshot(path=args.output/f'{mode}-{width}-{name}.png')
    def stored(test):
        p.wait_for_function('k=>{let s=JSON.parse(localStorage.getItem(k));return ('+test+')(s.activityProgress||s)}',arg=key)
    scenario=solutions[-1 if width>=800 else 0]
    routes=scenario['routes']
    box,choice,id=scenario['box'],scenario['fork'],scenario['id']
    def board():
        p.locator('[data-po-select]').select_option(id)
        if box=='A':press('.po-note .po-actions button')
        press('[data-dawn-start='+choice+']')
    def leg(m):
        press('[data-dawn-select='+m+']')
        press('[data-dawn-go]')
    def action(k):
        press('[data-dawn-key='+k+']')
    def stage(name):
        expect(p.locator('.dl-window')).to_have_attribute('data-dawn-stage',name,timeout=14000)
    def turn():
        return int(p.locator('.dl-window').get_attribute('data-dawn-turn'))
    def check(n):
        expect(p.locator('.dl-window')).to_have_attribute('data-dawn-count',str(n))
    def wait(n):
        p.wait_for_function("n=>Number(document.querySelector('.dl-window')?.dataset.dawnTurn)>=n",arg=n,timeout=42000)
    try:
        visit()
        board()
        check(0)
        screen('map')
        leg('rpg')
        press('[data-dawn-hint]')
        screen('rpg')
        path=routes['rpg']['path']
        for k in path:action(k)
        stage('won')
        press('[data-dawn-done]')
        check(1)
        leg('tactics')
        screen('tactics')
        for k in routes['tactics']['path']:
            press('[data-dawn-unit="'+('1' if k.isupper() else '2')+'"]')
            action(k.upper())
        stage('won')
        press('[data-dawn-done]')
        check(2)
        leg('kart')
        first=routes['kart']['path'].split(',')[0].split('.')[1]
        action(first)
        wait(8)
        press('[data-dawn-back]')
        stage('pause')
        n=turn()
        p.wait_for_timeout(150)
        assert turn()==n
        stored('s=>s.dawnLine?.'+id+'?.'+box+choice+'?.draft?.tick==='+str(n))
        visit()
        board()
        check(2)
        press('[data-dawn-select=kart]')
        assert turn()==n
        press('[data-dawn-go]')
        screen('kart')
        # Read lane prompts from the actual HUD. Use a button only when the
        # requested lane changes, including while boosted.
        p.evaluate("""() => {
          const btns = k => document.querySelector('[data-dawn-key='+k+']');
          const ctrl=setInterval(()=>{
            if(!btns('L'))return clearInterval(ctrl);
            const cue=document.querySelector('.dl-cue').textContent;
            const key=cue.includes('←')?'L':cue.includes('→')?'R':'C';
            if(btns(key).getAttribute('aria-pressed')!=='true')btns(key).click();
          },80);
        }""")
        wait(routes['kart']['tick']-12)
        stage('won')
        press('[data-dawn-done]')
        check(3)
        leg('fps')
        screen('fps')
        p.evaluate("""() => {
          const btn=k=>document.querySelector('[data-dawn-key='+k+']');
          const ctrl=setInterval(()=>{
            if(!btn('F'))return clearInterval(ctrl);
            if(document.querySelector('.dl-strip span').textContent.startsWith('0 /'))btn('R').click();
            else btn('F').click();
          },110);
        }""")
        expect(p.locator('[data-dawn-done]')).to_be_visible(timeout=50000)
        stage('won')
        screen('win')
        press('[data-dawn-done]')
        check(4)
        screen('ending')
        stored('s=>!!s.dawnLine?.'+id+'?.'+box+choice+'?.fps')
        press('[data-dawn-art]')
        with p.expect_download() as downloaded:press('.nt-gallery a')
        expected='lise-retour.png' if id=='quai_zero' else 'aiguillage.png'
        assert downloaded.value.path().read_bytes()==(root/'src/assets'/expected).read_bytes()
        p.keyboard.press('Escape')
        press('[data-dawn-return]')
        press('.dl-archive summary')
        press('[data-dawn-route="'+id+'-'+box+choice+'"]')
        check(4)
        press('[data-dawn-return]')
        press('[data-dawn-start='+('C' if choice=='V' else 'V')+']')
        check(0)
        if game:assert p.evaluate('k=>JSON.parse(localStorage.getItem(k)).completedStages',key)==[8801]
        assert not errors,errors[:3]
        print(mode,lang,width,id,box+choice,'4 wins, pause, reload, ending, isolated fork OK',flush=True)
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
    if not args.game_only:
        for width,lang in [(320,'en'),(1280,'fr')]:
            tab=browser.new_page(viewport=dict(width=width,height=820))
            errors=[]
            tab.on('pageerror',lambda e:errors.append(str(e)))
            tab.goto(local+'/docs/bible/courrier.html?essai=aube&lang='+lang)
            tab.locator('select').select_option('neon_requiem')
            assert tab.locator('select option').count()==21
            assert tab.evaluate('document.documentElement.scrollWidth<=innerWidth')
            tab.locator('[data-sample=AC]').click()
            tab.locator('[data-dawn-select=rpg]').click()
            tab.locator('[data-dawn-go]').click()
            for k in solutions[0]['routes']['rpg']['path']:tab.keyboard.press(k.lower())
            expect(tab.locator('.dl-window')).to_have_attribute('data-dawn-stage','won')
            tab.reload()
            expect(tab.locator('[data-sample=AC]')).to_contain_text('1/4')
            assert not tab.evaluate('localStorage.getItem("mb-bible-post-v1")')
            if args.output:tab.screenshot(path=args.output/f'sample-{width}.png')
            assert not errors,errors[:3]
            tab.close()
            print('sampler',width,'21 stops, keyboard, separate save OK',flush=True)
    if not args.game_only and not args.sample_only:
        exercise(browser,local,320,620,'en',False)
        exercise(browser,local,1280,860,'fr',False)
    if args.url:
        exercise(browser,local,390,844,'fr',True)
        exercise(browser,local,1280,860,'en',True)
    browser.close()
    http.shutdown()
