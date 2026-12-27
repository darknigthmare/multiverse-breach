"""Play both rooftop routes using the real controls and an isolated browser profile."""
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
parser.add_argument('--all',action='store_true')
args=parser.parse_args()
if args.output:args.output.mkdir(parents=True,exist_ok=True)
if args.url and urlsplit(args.url).hostname not in {'localhost','127.0.0.1','::1'}:
    parser.error('Local builds only')

script="""
import {posts} from './src/game/swallowLetters.js';
import {deliveries,startRoof,roofHint} from './src/game/windowRoutes.js';
import {loom,circuit,emptyTurns,turnPiece} from './src/game/windowFestivals.js';
function route(p){
 const board=loom(p),steps=[];
 let turns=emptyTurns;
 while(!circuit(board,turns).done){
   const {hint}=circuit(board,turns);
   if(hint<0||steps.length>60)throw Error('No hint at '+p.id);
   turns=turnPiece(board,turns,hint);
   steps.push(hint);
 }
 return steps;
}
console.log(JSON.stringify(posts.map(p=>({id:p.id,image:p.image,steps:route(p),
 paths:Object.fromEntries(deliveries.map(m=>[m,roofHint(p,m,startRoof(p),true)]))}))));
"""
worlds=json.loads(subprocess.check_output(['node','--input-type=module'],input=script.encode(),cwd=root))
files={'/docs/bible/courrier.html':root/'docs/bible/courrier.html'}
files.update({'/public/'+event['image']:args.public/event['image'] for event in worlds if event['image']})
for img in (root/'public/visuals/nexus/courrier').glob('*.png'):
    files['/'+str(img.relative_to(root))]=img
class Preview(SimpleHTTPRequestHandler):
    def translate_path(self,path):return str(files.get(urlsplit(path).path,root/'__not_available__'))
    def log_message(self,*args):pass

def fixture(name):
    return json.loads(subprocess.check_output(['node','scripts/fixtures/'+name+'Routes.mjs'],cwd=root))
def profile():
    seed=fixture('night')
    solutions=fixture('dawn')
    proofs=fixture('seal')['data']
    book=seed['book']
    book['nightTrain']={e['id']:{b:{**wins,'latest':'C'} for b,wins in e['paths'].items()} for e in seed['events']}
    for case in solutions:
        id=case['id']
        slot=case['box']+case['fork']
        book.setdefault('dawnLine',{}).setdefault(id,{})[slot]=case['routes']
        book.setdefault('sealLine',{}).setdefault(id,{})[slot]=proofs[id+slot]
    book['mosaicTutorial']=dict(welcomeSeen=True,status='skipped')
    roster=['player_anchor','arca_mirelle','arca_bastion']
    return dict(saveVersion=7,lang='fr',completedStages=[8801],hiddenUniverses=[],
        onboarding=dict(profileCreated=True,prologueCompleted=True,prologueStep=5,introSeen=True),
        unlockedHeroes=roster,activeTeam=roster,activityProgress=book)

def exercise(browser,local,width,height,lang,save=None,sweep=False):
    game=bool(save)
    size=dict(width=width,height=height)
    p=browser.new_page(viewport=size,has_touch=True,reduced_motion='reduce' if width<640 else 'no-preference')
    p.set_default_timeout(30000)
    expect.set_options(timeout=30000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    kind='ville' if game else 'guide'
    key='multiverse_breach_save_v2' if game else 'mb-bible-window-sampler-v1-windows'
    if game:
        p.add_init_script(f'if(!localStorage.getItem("{key}"))localStorage.setItem("{key}",{json.dumps(json.dumps({**save,"lang":lang}))})')
    url=args.url if game else local+'/docs/bible/courrier.html?essai=fenetres&lang='+lang
    p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==urlsplit(url).netloc else r.abort())
    win=p.locator('.wl-window')
    def press(css):
        b=p.locator(css).first
        if sweep:b.evaluate('e=>e.click()')
        elif width<640:b.tap()
        else:b.click()
    def shot(name):
        if sweep:return
        if win.count():assert win.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),name
        if args.output:p.screenshot(path=args.output/f'{kind}-{width}-{name}.png')
    def turn(n):
        expect(p.locator('[data-roof-turn]')).to_have_attribute('data-roof-turn',str(n))
    def visit():
        p.goto(url,wait_until='domcontentloaded')
        if game and sweep:
            for css in ['[data-action=modes]','[data-mode=rpg]','.mission-view-hero-content button','[data-po-open]']:
                press(css)
        elif game:
            press('[data-action=modes]')
            press('[data-mode=city]')
            expect(p.locator('[data-window-city]').first).to_be_visible()
    def enter(world):
        if game and sweep:
            press('[data-roof-album]')
            press('[data-roof-visit='+world['id']+']')
        elif game:press('[data-window-city]')
        else:
            p.locator('select').select_option(world['id'])
            press('[data-sample=AC]')
        expect(win).to_have_attribute('data-window',world['id'])
    def walk(path):
        p.evaluate("""async path=>{
          for(const k of path){
            const button=document.querySelector('[data-roof-move='+k+']');
            if(!button||button.disabled)throw Error('Blocked at '+k);
            button.click();
            await new Promise(resolve=>setTimeout(resolve,0));
          }
        }""",path)
    def saved(world,m,draft):
        p.wait_for_function("""([key,id,m,draft])=>{
          const data=JSON.parse(localStorage.getItem(key));
          const record=(data?.activityProgress?.roofLine||data)?.[id]?.[m];
          return draft?record?.draft?.length===4:!!record?.star;
        }""",arg=[key,world['id'],m,draft],polling=100)
    try:
        visit()
        for world in worlds if sweep else [worlds[-1] if game else worlds[0 if width>=640 else 2]]:
            enter(world)
            shot('carte')
            for m,path in world['paths'].items():
                press('[data-roof-start='+m+']')
                turn(0)
                if not sweep:
                    press('[data-roof-move=W]')
                    turn(1)
                    press('[data-roof-undo]')
                    turn(0)
                    press('[data-roof-hint]')
                    shot(m+'-aide')
                    p.keyboard.press(dict(U='ArrowUp',L='ArrowLeft',R='ArrowRight',D='ArrowDown',W='Space')[path[0]])
                    turn(1)
                    walk(path[1:4])
                    turn(4)
                    saved(world,m,True)
                    visit()
                    enter(world)
                    press('[data-roof-start='+m+']')
                    turn(4)
                    shot(m)
                    path=path[4:]
                walk(path)
                expect(win).to_have_attribute('data-result','won')
                saved(world,m,False)
                p.locator('.wl-print img').evaluate('e=>e.decode()')
                p.locator('.wl-token img').evaluate('e=>e.decode()')
                shot(m+'-fin')
                press('[data-roof-finish]')
                if not sweep:
                    press('[data-roof-read='+m+']')
                    expect(win).to_have_attribute('data-result','won')
                    p.keyboard.press('Escape')
            press('[data-gala-open]')
            for answer in [0,1]:
                if answer:press('[data-gala-again]')
                if not answer and not sweep:
                    press('[data-gala-hint]')
                    shot('circuit')
                p.evaluate('''async steps=>{
                  for(const n of steps){
                    const b=document.querySelector('[data-piece="'+n+'"]');
                    if(!b||b.disabled)throw Error('Blocked piece '+n);
                    b.click();
                    await new Promise(resolve=>setTimeout(resolve,0));
                  }
                }''',world['steps'])
                press('[data-gala-answer="'+str(answer)+'"]')
                expect(p.locator('[data-pin="'+str(answer)+'"]')).to_have_attribute('aria-pressed','true')
                if not sweep:
                    p.locator('.wf-end img').evaluate('e=>e.decode()')
                    shot('badge-'+str(answer))
            press('[data-roof-back]')
            press('[data-roof-back]')
            if game and not sweep:
                visit()
                expect(p.locator('[data-window-city]').first).to_contain_text('2/2')
                expect(p.locator('[data-window-city]').first).to_have_attribute('data-badge','1')
                p.wait_for_timeout(650)
                shot('effets')
            assert not errors,errors[:3]
            print(kind,width,lang,world['id'],'anchor + relay + stars + both vigil replies OK',flush=True)
        if game and sweep:
            visit()
            press('[data-roof-album]')
            expect(p.locator('[data-roof-total]')).to_have_attribute('data-roof-total','42')
            expect(p.locator('.wl-token')).to_have_count(21)
            assert p.evaluate('k=>Object.values(JSON.parse(localStorage.getItem(k)).activityProgress.festivalLine).filter(r=>r.proofs[0]&&r.proofs[1]).length',key)==21
            if args.output:
                p.locator('[data-roof-total]').evaluate('e=>e.scrollIntoView()')
                p.screenshot(path=args.output/'album.png')
            press('[data-seal-album]')
            press('[data-seal-route=neon_requiem-AC]')
            press('[data-roof-open]')
            expect(win).to_have_attribute('data-window','neon_requiem')
            assert not errors,errors[:3]
    except Exception:
        print(errors[:3],p.locator('body').inner_text()[:750],flush=True)
        if args.output:p.screenshot(path=args.output/f'failure-{kind}-{width}.png')
        raise
    finally:p.close()

with ThreadingHTTPServer(('127.0.0.1',0),Preview) as http,sync_playwright() as pw:
    Thread(target=http.serve_forever,daemon=True).start()
    local='http://127.0.0.1:'+str(http.server_port)
    browser=pw.chromium.launch(executable_path=which('chromium'))
    if args.all:exercise(browser,local,1220,820,'fr',profile() if args.url else None,sweep=True)
    elif args.url:
        save=profile()
        exercise(browser,local,1280,860,'fr',save)
        exercise(browser,local,390,844,'en',save)
    else:
        exercise(browser,local,1280,860,'fr')
        exercise(browser,local,320,620,'en')
    browser.close()
    http.shutdown()
