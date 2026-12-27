"""Drive from the visible landing cue. The classroom demonstration must never be scored."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlencode
from shutil import which
from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path,default=Path('/tmp/mb-post'))
args=parser.parse_args()
args.out.mkdir(parents=True,exist_ok=True)
base='http://127.0.0.1/promenades.html'
errors=[]
def local(route):
    if route.request.url.split('?')[0]==base:
        route.fulfill(path=root/'docs/bible/promenades.html',content_type='text/html; charset=utf-8')
    else:
        errors.append(route.request.url);route.abort()

def drive(p,keys=True,west=False):
    # This player knows only the cue above the road. It sends a normal jump
    # gesture on a centre landing prediction, not a stored solution.
    p.evaluate("""(keys)=>{
      const panel=document.querySelector('.post-run');
      const jump=panel.querySelector('[data-post-key=jump]');
      let begin=false;
      window.presses=[];
      function act(){
        if(panel.dataset.postState==='done'||!panel.isConnected)return;
        if(panel.dataset.postCue==='perfect'&&!begin){
          window.presses.push(panel.dataset.postTick);
          if(keys){
            for(const type of ['keydown','keyup'])
              panel.dispatchEvent(new KeyboardEvent(type,{bubbles:true,key:' ',code:'Space'}));
          }else jump.click();
          begin=true;
        }else if(panel.dataset.postCue!=='perfect')begin=false;
        requestAnimationFrame(act);
      }
      requestAnimationFrame(act);
    }""",keys)
    button=p.locator('[data-post-key=left]' if west else '[data-post-key=right]')
    arrow='ArrowLeft' if west else 'ArrowRight'
    if keys:p.keyboard.down(arrow)
    else:
        xy=button.bounding_box()
        p.mouse.move(xy['x']+16,xy['y']+16)
        p.mouse.down()
    p.wait_for_function("document.querySelector('.post-run').dataset.postState==='done'",timeout=35000)
    if keys:p.keyboard.up(arrow)
    else:p.mouse.up()
    assert len(p.evaluate('window.presses'))==3,p.evaluate('window.presses')

def check(p,w):
    dims=p.evaluate("""()=>{
      const panel=document.querySelector('.post-run'),canvas=panel.querySelector('canvas'),keys=panel.querySelector('.post-pad');
      return [document.documentElement.scrollWidth-innerWidth,canvas.getBoundingClientRect().top,
        canvas.getBoundingClientRect().bottom-innerHeight,keys.getBoundingClientRect().bottom-innerHeight,
        [...panel.querySelectorAll('button')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44),
        [...panel.querySelectorAll('.post-hud>div,.post-route span')].every(e=>e.scrollWidth<=e.clientWidth+1)];
    }""")
    assert dims[0]<=1 and dims[1]>=0 and max(dims[2:4])<=1 and all(dims[4:]),(w,dims)
    assert not errors,errors[:2]

def exports(p):
    p.locator('.ridge-export summary').click()
    for part,size in [('backdrop',(1620,540)),('fronts',(3888,540)),('walkway',(3888,540)),('car',(166,154))]:
        with p.expect_download() as grab:
            p.locator('[data-post-layer='+part+']').click()
        with Image.open(grab.value.path()) as img:
            assert img.size==size,(part,img.size)
            if part!='backdrop':assert img.getchannel('A').getextrema()==(0,255)
        grab.value.delete()
    with p.expect_download() as grab:p.locator('[data-post-json]').click()
    plan=json.loads(grab.value.path().read_text())
    assert len(plan['blocks'])==9 and len(plan['works'])==2 and len(plan['tram']['passengers'])==3
    assert [b['bit'] for b in plan['blocks'] if b['bit']]==[1,2,4]
    grab.value.delete()
    p.locator('.ridge-export summary').click()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for width,height,world,lang in [
        (1280,790,'Thalassa Mnémique','fr'),(844,390,'Ado','en'),
        (390,844,'Yomi no Kage','fr'),(320,620,'28 Days Later','en')]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,
            reduced_motion='reduce' if width==320 else 'no-preference')
        p.set_default_timeout(8400)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.route('**/*',local)
        p.add_init_script('''{
          const raf=requestAnimationFrame.bind(window);
          let clock=performance.now(),last;
          window.requestAnimationFrame=f=>raf(t=>{if(t!==last){clock+=16.66666667;last=t;}f(clock);});
        }''')
        p.goto(base+'?'+urlencode(dict(world=world,driver='neris_vale',suit='cross',traverse=1,lang=lang)))
        ui=p.locator('.post-run')
        expect(ui).to_have_attribute('data-post-state','ready')
        check(p,width)
        p.screenshot(path=args.out/f'traversee-{width}.png')
        p.keyboard.down('ArrowLeft')
        p.wait_for_function("document.querySelector('.post-run').dataset.postTick>10")
        p.keyboard.press('p')
        p.keyboard.up('ArrowLeft')
        expect(p.locator('.ridge-playable')).to_have_attribute('inert','')
        tick=ui.get_attribute('data-post-tick')
        p.wait_for_timeout(200)
        assert tick==ui.get_attribute('data-post-tick')
        p.keyboard.press('p')
        p.keyboard.press('r')
        expect(ui).to_have_attribute('data-post-state','ready')
        if width==1280:
            p.locator('[data-post-demo]').tap()
            expect(ui).to_have_attribute('data-post-state','demo')
            p.wait_for_function("document.querySelector('.post-run').dataset.postTick>172")
            p.locator('.post-screen').screenshot(path=args.out/'courrier-au-vol.png')
            expect(ui).to_have_attribute('data-post-state','done',timeout=46000)
            expect(ui).to_have_attribute('data-post-seals','7')
            expect(p.locator('[data-post-ghost]')).to_have_count(0)
            assert not p.evaluate("localStorage.getItem('multiverse-bible-traverse-v1')")
            p.keyboard.press('r')
            expect(ui).to_have_attribute('data-post-state','ready')
        drive(p,width in (1280,844))
        expect(ui).to_have_attribute('data-post-seals','7')
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        p.screenshot(path=args.out/f'chronometre-{width}.png')
        expect(ui.locator('.post-hud strong').first).to_contain_text('✓')
        info=p.evaluate("w=>JSON.parse(localStorage.getItem('multiverse-bible-traverse-v1'))[w]",world)
        assert info['perfect']==7 and 470<info['ticks']<680,info
        if width>800:p.keyboard.press('y')
        else:p.locator('[data-post-turn]').tap()
        expect(ui).to_have_attribute('data-post-west','true')
        expect(p.locator('[data-post-ghost]')).to_have_count(0)
        assert 'west=1' in p.url
        p.evaluate('window.scrollTo(0,0)')
        check(p,width)
        drive(p,width in (844,1280),True)
        expect(ui).to_have_attribute('data-post-seals','7')
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        p.screenshot(path=args.out/f'retour-{width}.png')
        back=p.evaluate("w=>JSON.parse(localStorage.getItem('multiverse-bible-traverse-v1-back'))[w]",world)
        assert back['perfect']==7 and 470<back['ticks']<680 and info['street']!=back['street'],back
        p.reload()
        expect(ui).to_have_attribute('data-post-west','true')
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        p.keyboard.press('y')
        expect(ui).to_have_attribute('data-post-west','false')
        assert 'west=1' not in p.url
        p.reload()
        expect(p.locator('[data-post-ghost]')).to_have_attribute('aria-pressed','true')
        p.locator('[data-post-ghost]').tap()
        expect(p.locator('[data-post-ghost]')).to_have_attribute('aria-pressed','false')
        p.keyboard.press('f')
        expect(p.locator('[data-post-guide]')).to_have_attribute('aria-pressed','false')
        p.locator('[data-post-cycle]').click()
        p.locator('[data-post-cycle]').click()
        expect(p.locator('[data-post-cycle]')).to_contain_text('Nuit' if lang=='fr' else 'Night')
        p.evaluate('window.scrollTo(0,0)')
        p.screenshot(path=args.out/f'quart-de-nuit-{width}.png')
        if width==1280:exports(p)
        p.keyboard.press('b')
        expect(p.locator('.ridge')).to_be_visible()
        assert 'traverse=' not in p.url
        p.locator('[data-hike-switch]').tap()
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        print(width,lang,world,info['ticks'],'FR/EN, six letters both ways, pause, replay, reload, settings and return OK',flush=True)
        assert not errors,errors[:2]
        p.close()
    browser.close()
