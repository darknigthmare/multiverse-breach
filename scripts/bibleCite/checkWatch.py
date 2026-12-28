"""Run the watch in Chromium with WebGL, the CPU fallback and an optional live city fixture."""
from argparse import ArgumentParser
from io import BytesIO
from json import loads
from struct import unpack_from
from zipfile import ZipFile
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

def unpack_model(raw):
    magic,version,length,n,tag=unpack_from('<5I',raw)
    assert (magic,version,length,tag)==(0x46546C67,2,len(raw),0x4E4F534A)
    doc=loads(raw[20:20+n])
    assert unpack_from('<2I',raw,20+n)==(len(raw)-28-n,0x004E4942)
    assert doc['scenes'][0]['name']==sea and len(doc['cameras'])==1
    assert {v['name'] for v in doc['images']}=={'albedo','normal','orm','emission'}
    layers={}
    for image in doc['images']:
        v=doc['bufferViews'][image['bufferView']]
        start=28+n+v['byteOffset']
        layers[image['name']+'.png']=raw[start:start+v['byteLength']]
    return doc,layers

def workshop(p,lang):
    with TemporaryDirectory() as work:
        for tool,ext in [('glb','glb'),('kit','zip')]:
            with p.expect_download(timeout=60000) as save:
                p.locator('#'+tool).click()
            assert save.value.suggested_filename.endswith('.'+ext)
            save.value.save_as(Path(work)/('scene.'+ext))
        plain,maps=unpack_model((Path(work)/'scene.glb').read_bytes())
        with ZipFile(Path(work)/'scene.zip') as archive:
            assert archive.testzip() is None
            expected={'plan.png':(1440,1056),'vitrail.png':(520,520),'horizon.png':(2048,256),
                      'vue.png':None,**{key:(1024,512) for key in maps}}
            assert set(archive.namelist())==set(expected)|{'quartier.json','quartier.glb','guide.txt'}
            scene,embedded=unpack_model(archive.read('quartier.glb'))
            assert scene['meshes']==plain['meshes'] and embedded==maps
            for key,shape in expected.items():
                content=archive.read(key)
                if key in maps:
                    assert content==maps[key],key
                with Image.open(BytesIO(content)) as layer:
                    assert (layer.size==shape if shape else min(layer.size)>180)
                    assert any(lo!=hi for lo,hi in layer.convert('RGB').getextrema()),key
                    layer.load()
            survey=loads(archive.read('quartier.json'))
            assert survey['world']==sea and len(survey['street'])==575
            assert len(survey['models'])==len(scene['meshes'])
            if survey.get('mode')=='lanterns':
                assert survey['phase']==1 and len(survey['switches'])==3
                assert survey['bridges']==scene['scenes'][0]['extras']['bridges']
                assert any(g['closed'] for g in survey['bridges'])
                assert 'handle-1' in {m['name'] for m in survey['models']}
            assert all(len(s['neighbours'])==4 for s in survey['street'])
            assert survey['title'][lang] in archive.read('guide.txt').decode()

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
        workshop(p,1 if p.locator('#lang').input_value()=='en' else 0)
        p.locator('#mirror').uncheck()
        p.locator('#apply').click()
        expect(scene).to_have_attribute('data-mirror','0')
        assert not errors,errors

def lamplighters(p,prefix,full=False,live=False):
    ui=p.locator('.vigies')
    get=lambda key: ui.get_attribute('data-'+key)
    def action(name):
        return ui.locator('button[data-via="'+name+'"]:visible').first
    def open_mode():
        if live:
            p.locator('[data-watch-lanterns]').click()
        else:
            p.locator('#lamps').tap()
        expect(ui).to_have_attribute('data-round','lanterns')
        expect(ui.locator('.vig-scene canvas')).to_be_visible(timeout=30000)
    old=None if live else [get(k) for k in ['at','index','actions','best']]
    open_mode()
    action('map').tap()
    expect(ui.locator('[data-watch-ref=switches] button')).to_have_count(3)
    screen(p,prefix+'-feux')
    action('guide').tap()
    expect(ui).to_have_attribute('data-ready','true',timeout=65000)
    expect(ui).to_have_attribute('data-switch','A')
    expect(ui).to_have_attribute('data-flame','0')
    action('use').tap()
    expect(ui).to_have_attribute('data-flame','1')
    before=[get(k) for k in ['at','actions','index','flame']]
    screen(p,prefix+'-bleu')
    if live:
        p.keyboard.press('b')
        expect(ui).to_have_count(0)
        expect(p.locator('[data-watch-lanterns]')).to_be_focused()
        expect(p.locator('[data-watch-walk]')).to_contain_text('★')
    else:
        assert 'lanterns=1' in p.url
        p.reload()
        expect(ui).to_have_attribute('data-flame','1',timeout=30000)
        if full:
            p.locator('#options').click()
            workshop(p,1 if p.locator('#lang').input_value()=='en' else 0)
            p.locator('#apply').click()
        p.locator('#lamps').tap()
        expect(ui).to_have_attribute('data-round','watch')
        assert [get(k) for k in ['at','index','actions','best']]==old
    open_mode()
    assert [get(k) for k in ['at','actions','index','flame']]==before
    if full:
        for _ in range(32):
            if get('panel')=='complete':
                break
            if get('panel')=='mechanism':
                if action('use').get_attribute('data-ready')=='true':
                    p.keyboard.press('e')
                else:
                    action('guide').tap()
                    action(get('hint')).tap()
            else:
                p.keyboard.press('g')
                expect(ui).to_have_attribute('data-ready','true',timeout=65000)
                p.keyboard.press('e')
        expect(ui).to_have_attribute('data-panel','complete')
        assert get('actions')==get('best')==get('par')=='184'
        screen(p,prefix+'-allumeurs')
    if live:
        p.keyboard.press('b')
        expect(ui).to_have_count(0)
        expect(p.locator('[data-watch-lanterns]')).to_contain_text('★')
        assert p.evaluate("""()=>['',':lanterns'].every(t=>
          !!__sceneQA.characterMissions.cityWatches[__sceneQA.saved.districtId+t]?.best)""")
    else:
        p.locator('#lamps').tap()
        expect(ui).to_have_attribute('data-round','watch')

def roofs(p,prefix,full=False):
    ui=p.locator('#watch')
    before=[ui.get_attribute('data-'+k) for k in ['at','actions','panel']]
    room=p.locator('#roof-room')
    p.locator('#roofs').tap()
    expect(room).to_be_visible()
    sector=p.locator('#roof-sector')
    expect(sector.locator('option')).to_have_count(9)
    sector.select_option('2')
    p.locator('#roof-sky').select_option('day')
    p.locator('#roof-layer').select_option('balconies')
    p.locator('#roof-next').tap()
    assert 'roof=2' in p.url and 'part=balconies' in p.url
    sector.select_option('1')
    expect(p.locator('#roof-layer')).to_have_value('all')
    expect(p.locator('#roof-layer option')).to_have_count(4)
    sector.select_option('2')
    p.locator('#roof-prev').tap()
    assert room.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
    screen(p,prefix+'-atelier')
    if full:
        with TemporaryDirectory() as work:
            for name in ['png','angles','glb','zip']:
                with p.expect_download(timeout=100000) as download:
                    p.locator('#roof-'+name).tap()
                download.value.save_as(Path(work)/name)
            with ZipFile(Path(work)/'zip') as kit:
                assert kit.testzip() is None and len(kit.namelist())==12
                assert kit.read('secteur-02.glb')==(Path(work)/'glb').read_bytes()
                assert kit.read('secteur-02-all.png')==(Path(work)/'angles').read_bytes()
                info=loads(kit.read('secteur-02.json'))
                assert info['world']==sea and info['block']['sector']==2
                assert info['pin']==[192,305] and len(info['copies'])>0
                assert {q['layer'] for q in info['parts']}=={'structure','windows','balconies','roof'}
                with Image.open(Path(work)/'png') as stamp, Image.open(Path(work)/'angles') as board:
                    assert board.size==(1536,768) and stamp.size==(384,384)
                    n=info['selected']
                    x,y=384*(n%4),384*(n//4)
                    assert stamp.tobytes()==board.crop((x,y,x+384,y+384)).tobytes()
                    for i in range(8):
                        x,y=384*(i%4),384*(i//4)
                        a,b,c,d=board.crop((x,y,x+384,y+384)).getchannel('A').getbbox()
                        assert min(a,b,384-c,384-d)>=14
    p.locator('#roof-district').tap()
    expect(p.locator('#roof-glb')).to_be_disabled()
    p.locator('#roof-close').tap()
    expect(room).to_be_hidden()
    assert [ui.get_attribute('data-'+k) for k in ['at','actions','panel']]==before
    expect(ui).to_be_focused()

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
    roofs(p,prefix,full=w in [1280,320])
    round_trip(p,prefix,full=w in [1280,320])
    lamplighters(p,prefix,full=w in [1280,320])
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
        lamplighters(p,'cite',full=True,live=True)
        p.keyboard.press('Escape')
        expect(p.locator('.mosaic-terminal-drawer')).to_have_count(0)
        p.close()
    assert not errors,errors[:3]
    browser.close()
    print('PASS 4 viewports, graphics fallback and recovery, map, interrupted dials, return seal, photo and records')
