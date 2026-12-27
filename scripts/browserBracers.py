"""Launch real prepared FPS sessions with the two closed Crossing suits."""
import argparse
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default='http://127.0.0.1:4173')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for hero,variant,w,h,lang in [
        ('neris_vale','cross',1280,920,'fr'),('arca_mirelle','home',844,390,'en'),
        ('eira_solenne','home',390,844,'fr'),('oryn_pell','cross',1280,920,'en')
    ]:
        label=f'nexus-crossing-v1:{hero}:{variant}'
        errors=[]
        page=browser.new_page(viewport={'width':w,'height':h},
            reduced_motion='reduce' if w<450 else 'no-preference')
        def report(error):
            errors.append(error.stack)
            print('Scene error',error.stack[:340],flush=True)
        page.on('pageerror',report)
        page.set_default_timeout(19000)
        page.add_init_script("""(()=>{
          const method=CanvasRenderingContext2D.prototype.drawImage;
          window.cells=[];
          CanvasRenderingContext2D.prototype.drawImage=function(image,x,y,w,h,...rest){
            if(this.canvas.classList.contains('fps-royale-canvas')&&image?.width===320&&image.height===280&&w===160&&h===140){
              const transform=this.getTransform();
              cells.push([transform.e,transform.f,w*transform.a,h*transform.d]);
              if(cells.length>12)cells.shift();
            }
            return method.apply(this,arguments);
          };
        })()""")
        page.goto(opts.url.rstrip('/')+'/scripts/fixtures/city-extinction.html?mode=fps&catalog=full&lang='+lang+'&fieldSuit='+label,wait_until='domcontentloaded')
        assert not errors,errors[:1]
        select=page.locator('select.nexus-select[aria-label*="ignature"]').first
        if not select.count():
            print(page.locator('body').inner_text()[:520],flush=True)
        select.select_option(hero)
        panel=page.locator('.extinction-panel')
        expect(panel).to_have_attribute('data-fps-bracer',label)
        expect(panel.get_by_text('Gantelet de Passeur' if lang=='fr' else 'Crossing gauntlet',exact=False).first).to_be_visible()
        page.get_by_role('button',name='DEMARRER RUN' if lang=='fr' else 'START RUN',exact=True).click()
        page.wait_for_function('window.__sceneQA.state()?.phase==="running"')
        page.wait_for_function('window.cells.length>1')
        canvas=page.locator('.fps-royale-canvas')
        canvas.focus()
        page.keyboard.press('Space')
        page.keyboard.press('r')
        page.wait_for_function('window.cells.length>4')
        x,y,bw,bh=page.evaluate('cells.at(-1)')
        width,height=canvas.evaluate('e=>[e.width,e.height]')
        assert x>=0 and y>height*.51 and x+bw<=width+.01 and y+bh<=height+.01,(x,y,bw,bh,width,height)
        if opts.output:canvas.screenshot(path=opts.output/(hero+'-fps.png'),
            style='.combat-qa-toolbar{visibility:hidden!important}')
        page.locator('#qa-pause').click()
        page.wait_for_function('window.__sceneQA.state()?.phase==="running"')
        before=page.evaluate('__sceneQA.snapshot()')
        page.locator('#qa-render').click()
        assert before==page.evaluate('__sceneQA.snapshot()')
        assert not errors,errors[:2]
        print(hero,variant,w,'live FPS, equipped, placement, pause OK',flush=True)
        page.close()
    browser.close()
