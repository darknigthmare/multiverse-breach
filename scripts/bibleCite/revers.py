"""Exercise real buttons and keys in the guide and the compiled game. Only the RAF clock is stepped."""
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
parser.add_argument('--all-tickets',action='store_true')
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
seed['book']['nightTrain']={e['id']:{b:{**wins,'latest':'C'} for b,wins in e['paths'].items()} for e in events}
files={'/docs/bible/courrier.html':root/'docs/bible/courrier.html'}
files.update({'/public/'+event['image']:args.public/event['image'] for event in events if event['image']})
class Preview(SimpleHTTPRequestHandler):
    def translate_path(self,path):return str(files.get(urlsplit(path).path,root/'__not_available__'))
    def log_message(self,*args):pass

routes=json.loads(subprocess.check_output(['node','scripts/fixtures/sealRoutes.mjs'],cwd=root))
for case in solutions:
    seed['book'].setdefault('dawnLine',{}).setdefault(case['id'],{})[case['box']+case['fork']]=case['routes']

# Use normal RAF up to the briefing. During a fight send inputs through
# browser events, advancing time one 60 Hz frame after each input change.
clock="""config=>{
  const queue=new Map(), codes={left:'ArrowLeft',right:'ArrowRight',jump:'ArrowUp',strike:'f',guard:'g',burst:'x'};
  let id=1000000,t=0,last=0;
  const cancel=window.cancelAnimationFrame.bind(window);
  window.requestAnimationFrame=fn=>{queue.set(++id,fn);return id};
  window.cancelAnimationFrame=k=>{if(!queue.delete(k))cancel(k)};
  function frame(delta=1){
    const ids=[...queue.keys()];
    for(const k of ids){const fn=queue.get(k);queue.delete(k);if(fn)fn(t*1000/60);}
    t+=delta;
  }
  window.stepSeal=path=>{
    if(path===null){last=0;frame();return;}
    for(let i=0;i<path.length;i++){
      const c=path[i];
      const mask=config.inputs.indexOf(c);
      for(const [name,bit] of Object.entries(config.keys)){
        if(!((last^mask)&bit))continue;
        if(config.touch){
          const button=document.querySelector('[data-seal-key='+name+']');
          if(button)button.dispatchEvent(new PointerEvent(mask&bit?'pointerdown':'pointerup',{pointerId:bit+10,pointerType:'touch',bubbles:true,button:0}));
        }else document.dispatchEvent(new KeyboardEvent(mask&bit?'keydown':'keyup',{key:codes[name],bubbles:true}));
      }
      last=mask;
      let count=1;
      while(count<5&&path[i+1]===c){count++;i++;}
      t+=count-1;
      frame();
    }
  };
}"""

def prepare_game(p,key,lang):
    data={**seed['book'],'mosaicTutorial':dict(welcomeSeen=True,status='skipped')}
    roster=['player_anchor','arca_mirelle','arca_bastion']
    data=dict(saveVersion=7,lang=lang,completedStages=[8801],hiddenUniverses=[],
        onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
        unlockedHeroes=roster,activeTeam=roster,activityProgress=data)
    p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps(data))})')

def sweep(browser,local,game):
    p=browser.new_page(viewport=dict(width=1170,height=804))
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    key='multiverse_breach_save_v2' if game else 'mb-bible-seal-sampler-v1'
    url=args.url if game else local+'/docs/bible/courrier.html?essai=revers'
    if game:prepare_game(p,key,'fr')
    p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(url).netloc else r.abort())
    def enter():
        p.goto(url,wait_until='domcontentloaded')
        if game:
            for css in ['[data-action=modes]','[data-mode=rpg]','.mission-view-hero-content button','[data-po-open]']:
                p.locator(css).first.click()
        else:p.locator('select').wait_for()
        p.evaluate(clock,dict(keys=routes['keys'],inputs=routes['inputs'],touch=False))
    def click(selector):
        p.locator(selector).evaluate('e=>e.click()')
    enter()
    for n,case in enumerate(solutions):
        slot=case['box']+case['fork']
        paths=routes['data'][case['id']+slot]
        if game:
            click('[data-seal-album]')
            click('[data-seal-route="'+case['id']+'-'+slot+'"]')
        else:
            p.evaluate('''id=>{
              const el=document.querySelector('select');el.value=id;
              el.dispatchEvent(new Event('change',{bubbles:true}));
            }''',case['id'])
            click('[data-sample='+slot+']')
        for mode,path in paths.items():
            click('[data-seal-select='+mode+']')
            click('[data-seal-go]')
            p.locator('[data-seal-stage=play]').wait_for()
            p.evaluate('p=>{stepSeal(null);stepSeal(p)}',path)
            p.locator('[data-seal-stage=won]').wait_for()
            click('[data-seal-done]')
        assert p.locator('[data-seal-equip]').count()==2
        click('[data-seal-exit]')
        if game:click('[data-dawn-return]')
        if n%4==3:print('Game' if game else 'Guide',n+1,'tickets ·',case['id'],flush=True)
        if n%20==19 or n==83:
            p.wait_for_function('''([key,count])=>{
                const data=JSON.parse(localStorage.getItem(key));
                return Object.values(data?.activityProgress?.sealLine||data||{})
                  .flatMap(row=>Object.values(row)).filter(r=>r.duel&&r.anchor&&r.relay).length===count;
            }''',arg=[key,n+1],polling=100)
            enter()
    if game:
        click('[data-seal-album]')
        expect(p.locator('[data-seal-earned]')).to_have_attribute('data-seal-earned','42')
        if args.output:
            p.locator('[data-seal-earned]').evaluate('e=>e.scrollIntoView()')
            p.screenshot(path=args.output/'album.png')
    assert not errors,errors[:3]
    p.close()

def exercise(browser,local,width,height,lang,game):
    p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,
                       reduced_motion='no-preference' if width>=800 else 'reduce')
    p.set_default_timeout(30000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    mode='game' if game else 'guide'
    key='multiverse_breach_save_v2' if game else 'mb-bible-seal-sampler-v1'
    if game:prepare_game(p,key,lang)
    url=args.url if game else local+'/docs/bible/courrier.html?essai=revers&lang='+lang
    p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(url).netloc else r.abort())
    scenario=solutions[-1 if width>=800 else 0]
    box,choice,id=scenario['box'],scenario['fork'],scenario['id']
    slot=box+choice
    paths=routes['data'][id+slot]
    def press(css):
        b=p.locator(css).first
        b.evaluate('e=>e.click()') if p.evaluate('!!window.stepSeal') else b.tap() if width<640 else b.click()
    def visit():
        p.goto(url,wait_until='domcontentloaded')
        if game:
            for s in ['[data-action=modes]','[data-mode=rpg]','.mission-view-hero-content button','[data-po-open]']:press(s)
            p.locator('[data-po-select]').select_option(id)
            if box=='A':press('.po-note .po-actions button')
            press('[data-dawn-start='+choice+']')
            press('[data-seal-open]')
        else:
            p.locator('select').select_option(id)
            press('[data-sample='+slot+']')
        expect(p.locator('.sl-window')).to_be_visible()
    def screen(name):
        assert p.locator('.sl-window').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),name
        p.locator('.sl-window img').evaluate_all('els=>Promise.all(els.map(e=>e.decode()))')
        if args.output:p.screenshot(path=args.output/f'{mode}-{width}-{name}.png')
    def stage(name):
        expect(p.locator('.sl-window')).to_have_attribute('data-seal-stage',name)
    def step(path):
        p.evaluate('p=>window.stepSeal(p)',path)
    def launch(bout):
        press('[data-seal-select='+bout+']')
        stage('brief')
        if not p.evaluate('!!window.stepSeal'):
            p.evaluate(clock,dict(keys=routes['keys'],inputs=routes['inputs'],touch=width<640))
        press('[data-seal-go]')
        stage('play')
        step(None)
    def stored(test):
        p.wait_for_function('k=>{let s=JSON.parse(localStorage.getItem(k));return !!s&&('+test+')(s.activityProgress?.sealLine||s)}',arg=key,polling=100)
    try:
        visit()
        screen('map')
        assert p.locator('[data-seal-select=relay]').is_disabled()
        launch('duel')
        step(paths['duel'][:28])
        p.keyboard.press('Escape')
        stage('pause')
        stored('s=>s?.'+id+'?.'+slot+'?.draft?.path.length===28')
        screen('pause')
        visit()
        for n,bout in enumerate(['duel','anchor','relay']):
            path=paths[bout]
            launch(bout)
            start=28 if not n else 0
            assert p.locator('.sl-window').get_attribute('data-seal-tick')==str(start)
            end=[68,81,104][n]
            step(path[start:end])
            screen(bout)
            step(path[end:])
            stage('won')
            stored('s=>s?.'+id+'?.'+slot+'?.'+bout+'?.length==='+str(len(path)))
            if n:screen(bout+'-ending')
            press('[data-seal-done]')
        press('[data-seal-equip=anchor]')
        stored('s=>s?.'+id+'?.'+slot+'?.medal==="anchor"')
        visit()
        expect(p.locator('.sl-window')).to_have_attribute('data-seal-choice','relay')
        expect(p.locator('.sl-window')).to_have_attribute('data-seal-wins','3')
        expect(p.locator('[data-seal-equip=anchor]')).to_have_attribute('aria-pressed','true')
        with p.expect_download() as downloaded:press('.sl-medal')
        assert downloaded.value.suggested_filename==id+'-anchor.svg'
        screen('medals')
        if game:
            press('[data-seal-exit]')
            press('[data-dawn-return]')
            press('[data-seal-album]')
            expect(p.locator('[data-seal-earned]')).to_have_attribute('data-seal-earned','2')
            press('[data-seal-route="'+id+'-'+slot+'"]')
            expect(p.locator('.sl-window')).to_have_attribute('data-seal-wins','3')
        if not game:assert not p.evaluate('localStorage.getItem("mb-bible-post-v1")')
        print(mode,width,id,slot,'duel + anchor + relay, pause/resume, choice, both rewards, export OK',flush=True)
    finally:
        if errors:print(errors[:3],flush=True)
        if args.output and not (args.output/f'{mode}-{width}-medals.png').exists():p.screenshot(path=args.output/f'{mode}-{width}-failure.png')
        p.close()
        assert not errors

with ThreadingHTTPServer(('127.0.0.1',0),Preview) as http,sync_playwright() as pw:
    Thread(target=http.serve_forever,daemon=True).start()
    local='http://127.0.0.1:'+str(http.server_port)
    browser=pw.chromium.launch(executable_path=which('chromium'))
    if args.all_tickets:sweep(browser,local,bool(args.url and not args.sample_only))
    elif not args.game_only:
        exercise(browser,local,320,620,'en',False)
        exercise(browser,local,1280,860,'fr',False)
    if args.url and not args.sample_only and not args.all_tickets:
        exercise(browser,local,390,844,'fr',True)
        exercise(browser,local,1280,860,'en',True)
    browser.close()
    http.shutdown()
