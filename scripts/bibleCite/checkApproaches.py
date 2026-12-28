"""Exercise the same first-person walking school in the guide and game."""
from argparse import ArgumentParser
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit, urlencode

from playwright.sync_api import sync_playwright, expect


BOOK = Path(__file__).resolve().parents[2] / 'docs/bible/extinction.html'
SITE = 'http://127.0.0.1/extinction.html'


def open_lesson(browser, opt, width, height, lang, gl):
    page=browser.new_page(viewport={'width':width,'height':height},has_touch=True,reduced_motion='reduce')
    page.set_default_timeout(30000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack[:420]))
    root=page.locator('dialog.pa-approach')
    button=lambda tag:root.locator('[data-do="'+tag+'"]')
    field=lambda tag:root.locator('[data-pa="'+tag+'"]')
    def phase(value):
        expect(root).to_have_attribute('data-phase',value,timeout=90000)
    def photo(mode):
        assert not errors,errors[:2]
        assert root.evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        if opt.out:
            page.screenshot(path=opt.out/f'{width}-{mode}.png')

    def check_controls():
        r=root.evaluate("""el=>{
          const rect=n=>n.getBoundingClientRect();
          const keys=Array.from(el.querySelectorAll('button,select')).filter(b=>b.offsetWidth);
          const over=keys.filter(b=>rect(b).width<43.95||rect(b).height<43.95||
            rect(b).left<-.1||rect(b).right>innerWidth+.1);
          const focus=el.querySelector('.pa-sight');
          const boxes=[...keys,...el.querySelectorAll('.pa-plot,.pa-heading,.pa-watch,.pa-head,.pa-controls')].filter(b=>b.offsetWidth);
          const sight=!focus.offsetWidth?[]:boxes.filter(b=>rect(b).right>innerWidth/2-19&&rect(b).left<innerWidth/2+19&&
            rect(b).top<innerHeight/2+19&&rect(b).bottom>innerHeight/2-19);
          const plot=rect(el.querySelector('.pa-plot'));
          const blocked=keys.filter(b=>
            rect(b).right>plot.left&&rect(b).left<plot.right&&rect(b).top<plot.bottom&&rect(b).bottom>plot.top);
          return [keys.length,[...over,...blocked].map(b=>b.outerHTML.slice(0,86)),sight.map(b=>b.className)];
        }""")
        assert r[0] and not r[1] and not r[2],(width,height,r)

    if opt.url:
        host=urlsplit(opt.url).netloc
        page.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==host else r.abort())
        page.goto(opt.url.rstrip('/')+'/scripts/fixtures/city-extinction.html?mode=fps&catalog=full&lang='+lang,wait_until='domcontentloaded')
        page.locator('select.nexus-select[aria-label*="ignature"]').first.select_option('neris_vale')
        opener=page.locator('[data-approach-door]').first
        opener.click()
        phase('ready')
        expect(root).to_have_attribute('data-world','Thalassa Mnémique')
        if not gl:
            button('engine').click()
        button('goal-2').click()
    else:
        page.route('**/*',lambda r:r.fulfill(path=BOOK,content_type='text/html') if r.request.url.startswith(SITE) else r.abort())
        args={'world':'Thalassa Mnémique','mission':'extraction','walk':3,'engine':'gl' if gl else 'cpu','lang':lang,'sky':'dusk'}
        page.goto(SITE+'?'+urlencode(args),wait_until='domcontentloaded')
        opener=page.locator('#approaches')
        phase('ready')
        expect(page.locator('#pause')).to_contain_text('Reprendre')
    expect(root).to_have_attribute('data-engine','webgl' if gl else 'canvas',timeout=30000)
    expect(root).to_have_attribute('data-goal','A')
    expect(field('world').locator('option')).to_have_count(525)
    expect(field('mission').locator('option')).to_have_count(4)
    check_controls()
    for i in range(4):
        assert button('goal-'+str(i)).evaluate('(el)=>{const b=el.getBoundingClientRect();return document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===el;}')
    photo('depart')
    if opt.preview:
        page.close()
        print('PREVIEW',width,height,lang,flush=True)
        return

    if gl:
        button('engine').click()
        expect(root).to_have_attribute('data-engine','canvas')
    button('run').tap()
    phase('run')
    check_controls()
    photo('courir')
    page.keyboard.press('p')
    phase('pause')
    check_controls()
    photo('pause')
    tick=root.get_attribute('data-tick')
    page.wait_for_timeout(140)
    assert tick==root.get_attribute('data-tick')
    button('resume').tap()
    phase('run')
    # Gate A lies on the right, clear of the launch pads when strafing.
    if width>600:
        page.keyboard.down('d')
        phase('finish')
        page.keyboard.up('d')
    else:
        touch=page.context.new_cdp_session(page)
        east=root.locator('[data-hold="east"]').bounding_box()
        xy={'x':east['x']+east['width']/2,'y':east['y']+east['height']/2}
        touch.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[xy]})
        phase('finish')
        touch.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    phase('finish')
    expect(button('review')).to_be_visible()
    expect(button('review')).to_be_enabled()
    best=field('best').inner_text()
    assert '★' in best and 'm' in best,best
    photo('arrivee')
    button('review').tap()
    phase('finish')
    assert field('best').inner_text()==best
    field('mission').select_option('infestation')
    expect(root).to_have_attribute('data-mission','infestation')
    expect(button('review')).to_be_disabled()
    button('goal-3').tap()
    button('demo').tap()
    phase('demo')
    check_controls()
    button('take').tap()
    phase('run')
    expect(root).to_have_attribute('data-assisted','1')
    page.keyboard.press('Escape')
    phase('pause')
    button('back').tap()
    phase('ready')
    expect(button('review')).to_be_disabled()
    # Each press crosses a real polling boundary. A button already down
    # when connecting must not start a run until the pad returns to neutral.
    if width==568:
        page.evaluate("""() => {
          window.pad={connected:true,axes:[0,0,0,0],buttons:Array.from({length:16},(_,i)=>({pressed:i===0}))};
          Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[window.pad]});
        }""")
        def pad(index=None,axis=0):
            page.evaluate("""async ([j,x])=>{
              pad.axes[0]=x;
              pad.buttons.forEach((b,i)=>b.pressed=i===j);
              await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
            }""",[index,axis])
        page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))')
        phase('ready')
        pad()
        pad(4)
        expect(root).to_have_attribute('data-goal','A')
        field('mission').select_option('extraction')
        pad()
        pad(0)
        phase('run')
        pad()
        pad(9)
        phase('pause')
        pad(9)
        phase('pause')
        pad()
        pad(0)
        phase('run')
        pad()
        pad(axis=1)
        phase('finish')
        pad()
        expect(button('review')).to_be_enabled()
        page.evaluate('()=>{delete navigator.getGamepads;delete window.pad;}')
    field('world').select_option('Nexus de Convergence')
    expect(root).to_have_attribute('data-world','Nexus de Convergence')
    button('goal-0').tap()
    expect(field('title')).to_have_text('Rampe du relais' if lang=='fr' else 'Relay ramp')
    button('exit').tap()
    expect(root).to_have_count(0)
    assert opener.evaluate('el=>document.activeElement===el')
    if not opt.url:
        expect(page.locator('#pause')).to_contain_text('Reprendre')
    opener.click()
    phase('ready')
    button('goal-2').tap()
    expect(button('review')).to_be_enabled()
    if width==568:
        assert '★' in field('best').inner_text()
    else:
        assert field('best').inner_text()==best
    page.keyboard.press('Escape')
    expect(root).to_have_count(0)
    assert not errors,errors[:3]
    page.close()
    print('PASS',width,height,lang,'GL' if gl else 'CPU',best,flush=True)


if __name__=='__main__':
    args=ArgumentParser(description=__doc__)
    args.add_argument('--url')
    args.add_argument('--out',type=Path)
    args.add_argument('--preview',action='store_true')
    args.add_argument('--quick',action='store_true')
    args.add_argument('--cpu',action='store_true')
    opt=args.parse_args()
    if opt.out:
        opt.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=which('chromium'),
            args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
        modes=[(320,568,'fr'),(1280,920,'fr'),(568,320,'en'),(390,844,'en'),(844,390,'fr')]
        for w,h,lang in modes[:2] if opt.quick else modes:
            open_lesson(browser,opt,w,h,lang,w==1280 and not opt.cpu)
        browser.close()
