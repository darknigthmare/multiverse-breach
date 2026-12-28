"""Exercise the actual race view at phone, landscape and desktop sizes."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
from shutil import which
import argparse, json

def review(v):
    rects={n:v[n] for n in ('hud','item','buttons')}
    rects.update((n,list(v['layout'][n].values())) for n in ('minimap','boost'))
    w,h=v['size']
    def overlap(a,b):
        x,y,u,f=a
        r,s,m,n=b
        return min(x+u,r+m)-max(x,r)>1 and min(y+f,s+n)-max(y,s)>1
    errors=[]
    for i,(tag,r) in enumerate(rects.items()):
        x,y,u,f=r
        if min(x,y,w-x-u,h-y-f)<-1:errors.append((tag,'edge',r))
        for name,b in list(rects.items())[i+1:]:
            if overlap(r,b):errors.append((tag,name,r,b))
    for x,y,u,f,d in v['pixels']:
        if min(x,y,w-x-u,h-y-f)<-1 or min(u,f)<44 or d>2:errors.append(('key',[x,y,u,f,d]))
    if min(v['alpha'])!=255:errors.append(('alpha',v['alpha']))
    return errors

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--base',default='http://127.0.0.1:4173')
parser.add_argument('--out',type=Path,required=True)
args=parser.parse_args()
args.out.mkdir(exist_ok=True,parents=True)
checks=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),
       args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader',
             '--disable-gpu-compositing','--disable-accelerated-2d-canvas'])
    for mode,lang in [(m,l) for l in ['fr','en'] for m in ['race','rally','trial']]:
        page=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,reduced_motion='reduce')
        page.set_default_timeout(60000)
        failures=[]
        page.on('pageerror',lambda e:failures.append(e.stack))
        page.route('**/*',lambda r:r.continue_() if urlparse(r.request.url).hostname in ['localhost','127.0.0.1'] else r.abort())
        page.goto(args.base+'/scripts/fixtures/race-lifecycle.html?lang='+lang,wait_until='domcontentloaded')
        page.locator('input[name=kart-event][value="'+mode+'"]').check()
        page.locator('input[name=kart-render-mode][value="2d"]').check()
        page.locator('[data-pilot-id="arca_mirelle"]').click()
        page.locator('[data-grid-uniform]').select_option('race')
        if mode=='race':
            page.locator('.kart-catalog-filters input[type=search]').last.fill('Thalassa')
            page.locator('[data-track-id^="kart-thalassa"]').first.click()
        else:
            page.locator('[data-track-id="nexus_archive_loop"]').first.click()
        page.locator('.race-preflight-launch .btn-retro').click()
        page.wait_for_function('window.__raceLifecycle?.engine?.keys?.laneAssist')
        # For a pixel check across orientation changes, keep the same physics tick.
        page.evaluate("""()=>{
          const e=__raceLifecycle.engine;
          const original=e.update;
          e.update=function(dt){
            if(e.time<.80-1e-8)original.call(e,dt);
            else if(!e.trial&&!e.rally)e.player.item='projectile';
          };
          window.physics=original;
        }""")
        page.wait_for_function("!!__raceLifecycle.engine.overlayLayout")
        page.wait_for_function('__raceLifecycle.engine.time>=.80-1e-8')
        position=page.evaluate("__raceLifecycle.snapshot()")
        for w,h in [(390,844),(320,568),(568,320),(640,360),(844,390),(1280,920),(1024,768),(360,740),(740,360),(712,600),(375,812),(480,320),(667,375),(780,360),(896,414),(932,430)]:
            page.set_viewport_size(dict(width=w,height=h))
            page.wait_for_function("""()=>{
              const c=document.querySelector('.race-mode-canvas'),e=__raceLifecycle.engine;
              return Math.abs(e.overlayLayout.width-c.clientWidth)<1&&Math.abs(e.overlayLayout.height-c.clientHeight)<1;
            }""")
            page.wait_for_timeout(360)
            value=page.evaluate("""()=>{
              const c=document.querySelector('.race-mode-canvas'),e=__raceLifecycle.engine;
              const a=c.getBoundingClientRect();
              const rect=s=>{
                const b=document.querySelector(s).getBoundingClientRect();
                return [b.x-a.x,b.y-a.y,b.width,b.height].map(Math.round)
              };
              const ctx=c.getContext('2d');
              const corners=[[0,0],[c.width-1,0],[0,c.height-1],[c.width-1,c.height-1]];
              const alpha=corners.map(([x,y])=>ctx.getImageData(x,y,1,1).data[3]);
              return {width:innerWidth,height:innerHeight,hud:rect('.race-world-hud'),
                item:rect('.race-cache-card'),buttons:rect('.race-touch-controls'),
                size:[a.width,a.height],bitmap:[c.width,c.height],layout:e.overlayLayout,frame:e.time,
                position:[e.player.x,e.player.y,e.player.angle,e.player.speed],alpha,
                pixels: Array.from(document.querySelectorAll('.race-touch-controls button,.race-cache-card button,.race-world-hud .btn-retro'),b=>{
                const r=b.getBoundingClientRect();
                return [r.x-a.x,r.y-a.y,r.width,r.height,b.scrollWidth-b.clientWidth].map(Math.round)
              })};
            }""")
            assert page.evaluate("__raceLifecycle.snapshot()")==position
            value.update(mode=mode,lang=lang)
            errors=review(value)
            if errors:print('FAILED',lang,mode,w,h,errors,flush=True)
            checks.append(value)
            if w in [390,320,568,1280,480,844] or errors:
                page.locator('.race-canvas-panel').screenshot(path=args.out/(mode+'-'+lang+'-'+str(w)+'.png'))
            assert not failures,failures[:2]
        (args.out/'layout.json').write_text(json.dumps(checks))
        # Exercise the actual drawer and restore the live loop after the
        # orientation checks. No change of pilot, field, time or inventory.
        page.locator('.race-world-hud .btn-retro').first.tap()
        page.locator('.immersive-drawer-backdrop').last.wait_for()
        page.evaluate('()=>{const e=__raceLifecycle.engine;e.update=window.physics;}')
        pause=page.evaluate("__raceLifecycle.snapshot()")
        page.wait_for_timeout(240)
        assert page.evaluate("__raceLifecycle.snapshot()")==pause
        page.keyboard.press('Escape')
        page.locator('.immersive-drawer-backdrop').last.wait_for(state='hidden')
        page.wait_for_function("__raceLifecycle.engine.time>.87")
        if mode=='race':
            assert page.evaluate("__raceLifecycle.engine.player.item")== 'projectile'
            page.locator('.kart-pocket button').tap()
            page.wait_for_function("__raceLifecycle.engine.player.item!=='projectile'")
        assert not failures,failures[:2]
        print('Checked',lang,mode,len(checks),flush=True)
        page.close()
    browser.close()
    assert len(checks)==96
    assert not [c for c in checks if review(c)],'HUD layout failure'
