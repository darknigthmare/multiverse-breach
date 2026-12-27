"""Run the watch in Chromium with WebGL, the CPU fallback and an optional live city fixture."""
from argparse import ArgumentParser
from pathlib import Path
from shutil import which
from tempfile import TemporaryDirectory
from urllib.parse import urlencode, urlsplit

from PIL import Image
from playwright.sync_api import sync_playwright, expect

parser=ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
parser.add_argument('--city',help='URL of the city-extinction fixture')
args=parser.parse_args()
if args.out:
    args.out.mkdir(exist_ok=True,parents=True)
base='http://127.0.0.1/vigies.html'
file=Path(__file__).resolve().parents[2]/'docs/bible/vigies.html'
errors=[]
sea='Thalassa Mnémique'

def serve(route):
    if route.request.url.split('?')[0]==base:
        route.fulfill(path=file,content_type='text/html; charset=utf-8')
    else:
        errors.append(route.request.url)
        route.abort()

def prepare(p):
    p.set_default_timeout(18000)
    p.on('pageerror',lambda e: errors.append(e.stack[:420]))
    p.add_init_script("""{
      const raf=window.requestAnimationFrame.bind(window);
      let clock=performance.now(),last;
      window.requestAnimationFrame=f=>raf(t=>{if(last!==t){clock+=110;last=t;}f(clock);});
    }""")

def screen(p,name):
    assert not errors,errors[:2]
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    assert p.locator('.vigies').evaluate("""e=>[e,...e.querySelectorAll('.vig-sheet,.vig-dial,.vig-walk,.vig-dock')]
      .filter(x=>x.offsetWidth>0).every(x=>x.clientWidth+1>=x.scrollWidth)"""),name
    if args.out:
        p.screenshot(path=args.out/(name+'.png'))

def round_trip(p,prefix,live=False,full=False):
    ui=p.locator('.vigies')
    canvas=p.locator('.vig-scene canvas')
    scene=p.locator('.vig-scene')
    def key(name):
        p.keyboard.press(name)
    def button(name):
        return ui.locator('button[data-via="'+name+'"]:visible').first
    def get(mark):
        return ui.get_attribute('data-'+mark)
    expect(canvas).to_be_visible(timeout=30000)
    assert get('actions')=='0'
    expect(ui).to_have_attribute('data-panel','walk')
    screen(p,prefix+'-entree')
    button('map').tap()
    expect(ui).to_have_attribute('data-panel','map')
    screen(p,prefix+'-plan')
    p.locator('[data-destination]').first.tap()
    expect(ui).to_have_attribute('data-ready','true',timeout=65000)
    button('use').tap()
    expect(ui).to_have_attribute('data-panel','mechanism')
    button('guide').tap()
    button(get('hint')).tap()
    saved=[get(k) for k in ['at','actions','dials']]
    screen(p,prefix+'-poste')
    if live:
        key('b')
        expect(ui).to_have_count(0)
        expect(p.locator('[data-watch-walk]')).to_be_focused()
        p.locator('[data-watch-walk]').press('Enter')
    else:
        p.reload()
    expect(ui).to_have_attribute('data-panel','mechanism',timeout=30000)
    assert saved==[get(k) for k in ['at','actions','dials']]
    if not full:
        key('Escape')
        expect(ui).to_have_attribute('data-panel','walk')
        key('p')
        expect(ui).to_have_attribute('data-panel','pause')
        screen(p,prefix+'-aide')
        key('Escape')
        return
    for _ in range(5):
        if get('panel')=='complete':
            break
        for _ in range(6):
            if button('use').get_attribute('data-ready')=='true':
                break
            key('g')
            hint=get('hint')
            assert hint and hint in 'abcABC'
            button(hint).tap()
        expect(button('use')).to_have_attribute('data-ready','true')
        key('e')
        expect(ui).to_have_attribute('data-panel','walk')
        key('g')
        expect(ui).to_have_attribute('data-ready','true',timeout=65000)
        key('e')
    expect(ui).to_have_attribute('data-panel','complete')
    assert get('par')==get('actions')==get('best')
    screen(p,prefix+'-retour')
    with TemporaryDirectory() as work:
        with p.expect_download() as save:
            button('photo').tap()
        name=Path(work)/'watch.png'
        save.value.save_as(name)
        with Image.open(name) as photo:
            assert min(photo.size)>180 and len(set(photo.convert('RGB').resize((41,28)).getdata()))>90
    if live:
        key('b')
        expect(ui).to_have_count(0)
        assert p.evaluate('()=>!!__sceneQA.characterMissions.cityWatches?.[__sceneQA.saved.districtId]?.best')
    else:
        key('r')
        expect(ui).to_have_attribute('data-actions','0')
        assert get('best')==get('par')
        p.locator('#options').click()
        p.locator('#mirror').uncheck()
        p.locator('#apply').click()
        expect(scene).to_have_attribute('data-mirror','0')
        assert not errors,errors

def local_run(browser,w,h,engine):
    p=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
    prepare(p)
    p.route('**/*',serve)
    params=dict(world=sea,lang='en' if w==320 else 'fr',driver='neris_vale',suit='cross',sky='dusk',engine=engine)
    p.goto(base+'?'+urlencode(params))
    expect(p.locator('#watch-world option')).to_have_count(525)
    scene=p.locator('.vig-scene')
    expect(scene.locator('canvas')).to_be_visible()
    if engine=='auto':
        assert scene.get_attribute('data-backend')=='webgl',scene.get_attribute('data-fallback')
        assert int(scene.get_attribute('data-mirror'))>0
        assert int(scene.get_attribute('data-shadow'))>0
        p.evaluate("""()=>{
          const gl=document.querySelector('.vig-scene canvas').getContext('webgl');
          window.lost=gl.getExtension('WEBGL_lose_context');
          window.lost.loseContext();
        }""")
        expect(scene).to_have_attribute('data-backend','software',timeout=18000)
        p.evaluate('lost.restoreContext()')
        expect(scene).to_have_attribute('data-backend','webgl',timeout=18000)
    else:
        expect(scene).to_have_attribute('data-backend','software')
    prefix=engine+'-'+str(w)
    round_trip(p,prefix,full=w in [1280,320])
    p.locator('#watch-world').select_option('Neon Requiem')
    expect(scene.locator('canvas')).to_be_visible()
    expect(scene).to_have_attribute('data-mirror','0')
    p.locator('#options').tap()
    p.locator('#sky').select_option('night')
    p.locator('#apply').tap()
    expect(p.locator('#watch')).to_have_attribute('data-actions','0')
    screen(p,prefix+'-neon')
    p.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for w,h,engine in [(1280,800,'auto'),(844,390,'auto'),(390,844,'cpu'),(320,620,'cpu')]:
        local_run(browser,w,h,engine)
    if args.city:
        p=browser.new_page(viewport=dict(width=1280,height=800),has_touch=True,reduced_motion='reduce')
        prepare(p)
        origin=urlsplit(args.city).netloc
        p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==origin else r.abort())
        p.goto(args.city+'?'+urlencode(dict(mode='city',lang='fr',catalog='full',district=sea)),wait_until='domcontentloaded')
        p.wait_for_function('window.__sceneQA?.saved?.districtId?.includes("thalassa") && __sceneQA.snapshot()?.t>12')
        p.keyboard.press('m')
        p.locator('[data-watch-walk]').click()
        round_trip(p,'cite',live=True,full=True)
        expect(p.locator('[data-watch-walk]')).to_contain_text('★')
        p.keyboard.press('Escape')
        expect(p.locator('.mosaic-terminal-drawer')).to_have_count(0)
        p.close()
    assert not errors,errors[:3]
    browser.close()
    print('PASS 4 viewports, graphics fallback and recovery, map, interrupted dials, return seal, photo and records')
