"""Play and reload the three-case tour in the offline reader and the city."""
from argparse import ArgumentParser
from json import dumps, loads
from pathlib import Path
from io import BytesIO
from struct import unpack_from
from zipfile import ZipFile
from shutil import which
from subprocess import check_output
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit, urlencode
from PIL import Image
from playwright.sync_api import sync_playwright, expect

parser=ArgumentParser()
parser.add_argument('--out',type=Path)
parser.add_argument('--artisans',action='store_true',help='Check the four benches instead of the three-case visit')
parser.add_argument('--only',help='One format, for example 320 or city')
parser.add_argument('--kits',type=Path,help='Keep workshop archives')
parser.add_argument('--city',help='City fixture URL')
args=parser.parse_args()
if args.out:
    args.out.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[2]
book=root/'docs/bible/vigies.html'
origin='http://127.0.0.1/vigies.html'
sea='Thalassa Mnémique'
# Seed a legal unfinished booth in the offline reader only. The optional
# live test enters via the terminal and walks all the way from the street.
slot,entry=loads(check_output(['node','--input-type=module','-e',"""
import {watchPlan,watchRoute,watchStart} from './src/game/watch/round.js';
const p=watchPlan('Thalassa Mnémique');
const walk=watchRoute(p,watchStart(p))+'E';
console.log(JSON.stringify(['multiverse-bible-vigies-v1.'+p.id,{version:1,walk,best:'',world:p.world}]));
"""],cwd=root))

def export_view(page,target,part,lang):
    name='atelier' if part<0 else 'etabli' if part>=3 else 'vitrine'
    page.locator('#options').tap()
    expect(page.locator('#glb')).to_have_text(('Atelier' if part<0 else 'Établi' if part>=3 else 'Vitrine')+' 3D · GLB' if lang=='fr'
        else ('Workshop' if part<0 else 'Workbench' if part>=3 else 'Display')+' 3D · GLB')
    with TemporaryDirectory() as work:
        for tool,ext in [('glb','glb'),('kit','zip')]:
            with page.expect_download(timeout=60000) as save:
                page.locator('#'+tool).tap()
            filename=save.value.suggested_filename
            assert '-atelier-' in filename and ('-vitrine-' in filename)==(0<=part<3)
            assert ('-etabli-' in filename)==(part>=3)
            save.value.save_as(Path(work)/('scene.'+ext))
        page.locator('#apply').tap()
        with ZipFile(Path(work)/'scene.zip') as archive:
            assert archive.testzip() is None
            assert not any('quartier' in key for key in archive.namelist())
            primary=archive.read(name+'.glb')
            assert primary==(Path(work)/'scene.glb').read_bytes()
            data=loads(archive.read(name+'.json'))
            assert data['world']==sea and data['exhibit']==part and data['machine']['code']=='v'
            assert len(data['grid']['diagram'])==11 and data['tour']['par']==34
            assert len(archive.read('guide.txt').decode())>900
            for key,wh in [('plan',(1056,1056)),('vitrail',(520,520)),('vue',(data['frame']['width'],data['frame']['height']))]:
                with Image.open(BytesIO(archive.read(key+'.png'))) as im:
                    assert im.size==wh
                    assert any(lo!=hi for lo,hi in im.convert('RGB').getextrema())
            assert ('objet.glb' in archive.namelist())==(part>=0)
            n=unpack_from('<I',primary,12)[0]
            g=loads(primary[20:20+n])
            assert g['scenes'][0]['extras']['exhibit']==part
            assert next(node['translation'] for node in g['nodes'] if node.get('camera')==0)==data['frame']['camera']['eye']
            assert len(g['animations'])==(2 if part>=3 else 1 if part>=0 else 7+bool(data['machine']['solution']))
            assert bool(g.get('images'))==data['frontage']
            for im in g.get('images',[]):
                buffer=g['bufferViews'][im['bufferView']]
                start=28+n+buffer['byteOffset']
                assert primary[start:start+buffer['byteLength']]==archive.read(im['name']+'.png')
            if target:
                target.parent.mkdir(parents=True,exist_ok=True)
                target.write_bytes((Path(work)/'scene.zip').read_bytes())

def run(browser,w,h,engine,lang,live=False,full=False):
    key='city' if live else engine+'-'+str(w)
    page=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
    page.set_default_timeout(45000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack[:420]))
    page.add_init_script("""{
      const raf=window.requestAnimationFrame.bind(window);
      let clock=performance.now(),last;
      window.requestAnimationFrame=f=>raf(t=>{if(last!==t){clock+=110;last=t;}f(clock);});
      const pad={axes:[0,0,0,0],buttons:Array.from({length:16},()=>({pressed:false})),connected:true};
      Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[pad]});
      window.qaPress=(key,value)=>new Promise(resolve=>requestAnimationFrame(()=>{
        pad.buttons[key].pressed=value;
        requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()));
      }));
    }""")
    def gamepad(k):
        page.evaluate('n=>qaPress(n,true)',k)
        page.evaluate('n=>qaPress(n,false)',k)
    def serve(route):
        if route.request.url.split('?')[0]==origin:
            route.fulfill(path=book,content_type='text/html; charset=utf-8')
        else:
            errors.append(route.request.url)
            route.abort()
    if live:
        host=urlsplit(args.city).netloc
        page.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==host else r.abort())
        page.goto(args.city+'?'+urlencode(dict(mode='city',lang=lang,catalog='full',district=sea)),wait_until='domcontentloaded')
        page.wait_for_function('window.__sceneQA?.saved?.districtId?.includes("thalassa") && __sceneQA.snapshot()?.t>12')
        page.keyboard.press('m')
        page.locator('[data-watch-walk]').click()
    else:
        page.route('**/*',serve)
        page.add_init_script('if(!localStorage.getItem('+dumps(slot)+'))localStorage.setItem('+dumps(slot)+','+dumps(dumps(entry))+')')
        page.goto(origin+'?'+urlencode(dict(engine=engine,lang=lang,sky='dusk',quality='balanced')))
    ui=page.locator('.vigies')
    canvas=ui.locator('.vig-scene')
    def panel(value):
        expect(ui).to_have_attribute('data-panel',value,timeout=30000)
    def button(via):
        return ui.locator('button[data-via="'+via+'"]:visible').first
    def click(via):
        button(via).tap()
    def get(name):
        return ui.get_attribute('data-'+name)
    def rest():
        expect(ui).to_have_attribute('data-remaining','0',timeout=90000)
    def shot(name):
        assert not errors,errors[:1]
        assert ui.evaluate("""u=>[u,...u.querySelectorAll('.vig-sheet,.vig-dial,.vig-walk,.vig-dock')].every(e=>
          e.scrollWidth<=e.clientWidth+1&&(!e.matches('.vig-machine,.vig-floor,.vig-exhibit')||e.scrollHeight<=e.clientHeight+1))"""),(key,name)
        if args.out:
            page.screenshot(path=args.out/(key+'-'+name+'.png'))
    if live:
        panel('walk')
        click('guide')
        expect(ui).to_have_attribute('data-ready','true',timeout=90000)
        click('use')
    panel('mechanism')
    expect(canvas).to_have_attribute('data-interior','v')
    if not live:
        expect(canvas).to_have_attribute('data-backend','software' if engine=='cpu' else 'webgl')
    def kit(prefix,part=-1):
        if not live and full:
            export_view(page,args.kits/(key+'-'+prefix+'.zip') if args.kits else None,part,lang)
    shot('desk')
    kit('desk')
    start=get('dials')
    rect=canvas.bounding_box()
    for i in range(3):
        before=get('dials')
        focus=min(.663*rect['width'],.837*rect['height'])
        x=rect['x']+rect['width']*.5+(i-1)*1.42*focus/3.682
        y=rect['y']+rect['height']*.5+.197*focus
        page.touchscreen.tap(x,y)
        expect(ui).not_to_have_attribute('data-dials',before)
        expect(page.locator('[data-gear="'+str(i)+'"]')).to_have_attribute('data-selected','true')
        click('undo')
        expect(ui).to_have_attribute('data-dials',start)
    click('b')
    dials,score=get('dials'),get('actions')
    if args.artisans:
        if w==320:
            ui.focus()
            gamepad(11)
        else:
            page.keyboard.press('t')
        panel('gallery')
        assert get('artisans')=='true' and get('seen')=='0' and get('tour-par')=='57'
        click('map')
        panel('floor')
        shot('map')
        assert button('bay4').count()==1
        click('guide' if full else 'bay0')
        panel('gallery')
        for n in range(4 if full else 1):
            rest()
            click('use')
            panel('exhibit')
            which=int(get('inspection'))
            expect(canvas).to_have_attribute('data-exhibit',str(3+which))
            expected=[1,2,0,0][which]
            if n==0:
                zoom=ui.locator('[data-watch-ref=zoom]')
                expect(zoom).to_have_text('100 %')
                shot('compare')
                click('forward')
                expect(zoom).to_have_text('113 %')
                click('centre')
                expect(zoom).to_have_text('100 %')
                if not live and full:
                    export_view(page,args.kits/(key+'-bench.zip') if args.kits else None,3+which,lang)
                click('guide')
                expect(ui).to_have_attribute('data-glass-feedback','compare')
                for _ in range((expected+1)%4):
                    click('turnRight')
                click('use')
                expect(ui).to_have_attribute('data-glass-feedback','miss')
                assert get('misses')=='1' and get('seen')=='0'
                shot('miss')
                page.keyboard.press('x')
                panel('gallery')
                assert get('misses')=='0'
                click('use')
                panel('exhibit')
            for _ in range(expected):
                if w==320:
                    ui.focus()
                    gamepad(5)
                else:
                    click('turnRight')
            assert get('glass-face')==str(expected)
            click('use')
            expect(ui).to_have_attribute('data-glass-feedback','right')
            assert int(get('seen')) & (1<<which)
            if n==0:
                shot('right')
                before=[get('seen'),get('visit-count')]
                if live:
                    page.keyboard.press('b')
                    expect(ui).to_have_count(0)
                    page.locator('[data-watch-walk]').click()
                else:
                    page.reload()
                panel('mechanism')
                assert [get('dials'),get('actions')]==[dials,score]
                click('aim')
                assert get('visit-count')=='0' and get('seen')=='0'
                click('aim')
                click('artisans')
                panel('gallery')
                assert [get('seen'),get('visit-count')]==before
            if full:
                click('guide')
                panel('gallery')
        if full:
            rest()
            click('use')
            expect(ui).to_have_attribute('data-tour-done','true')
            assert get('visit-count')==get('visit-best')=='57'
            assert get('seen')=='15'
            shot('restored')
        click('aim')
        panel('mechanism')
        assert [get('dials'),get('actions')]==[dials,score]
        assert not errors,errors[:1]
        page.close()
        print(key,lang,'artisan, recovery, controls and saved book OK · full',full,flush=True)
        return
    if w==320:
        ui.focus()
        gamepad(10)
    else:
        click('aim')
    panel('gallery')
    expect(ui).to_have_attribute('data-seen','0')
    shot('entrance')
    click('map')
    panel('floor')
    shot('floor')
    click('guide' if full else 'bay'+('2' if w==568 else '1'))
    panel('gallery')
    par=int(get('tour-par'))
    seen=set()
    for n in range(3 if full else 1):
        rest()
        click('use')
        panel('exhibit')
        which=get('inspection')
        assert which not in seen and which in '012'
        if not full:
            assert which==('2' if w==568 else '1')
        seen.add(which)
        expect(canvas).to_have_attribute('data-exhibit',which)
        shot('object-'+which)
        kit('object-'+which,int(which))
        moveCount=get('visit-count')
        if not n:
            click('turnLeft')
            click('forward')
            expect(ui.locator('[data-watch-ref=zoom]')).not_to_have_text('100 %')
            click('centre')
            expect(ui.locator('[data-watch-ref=zoom]')).to_have_text('100 %')
            before=page.locator('[data-watch-ref=captionText]').inner_text()
            assert len(before)>25
            if full:
                with TemporaryDirectory() as work:
                    with page.expect_download() as save:
                        click('photo')
                    f=Path(work)/'photo.png'
                    save.value.save_as(f)
                    with Image.open(f) as im:
                        assert min(im.size)>158
                        assert any(lo!=hi for lo,hi in im.convert('RGB').getextrema())
            click('use')
            panel('gallery')
            click('use')
            panel('exhibit')
            assert get('visit-count')==moveCount
            if live:
                page.keyboard.press('b')
                expect(ui).to_have_count(0)
                page.locator('[data-watch-walk]').click()
            else:
                page.reload()
            panel('mechanism')
            assert [get('dials'),get('actions')]==[dials,score]
            click('aim')
            panel('gallery')
            assert get('visit-count')==moveCount
            assert get('seen')==str(1<<int(which))
        if full:
            click('guide')
            panel('gallery')
        else:
            click('aim')
    if full:
        rest()
        click('use')
        expect(ui).to_have_attribute('data-tour-done','true')
        assert len(seen)==3 and int(get('visit-best'))==int(get('visit-count'))==par
        shot('badge')
        kit('badge')
        assert ui.evaluate('u=>u.contains(document.activeElement)')
        assert ui.locator('.vig-end button span').evaluate_all('ss=>ss.every(s=>s.clientHeight<30)')
        page.keyboard.press('e')
    panel('mechanism')
    assert [get('dials'),get('actions')]==[dials,score]
    if full:
        click('aim')
        expect(ui).to_have_attribute('data-visit-best',str(par))
        expect(ui).to_have_attribute('data-seen','0')
        click('aim')
    page.keyboard.press('Escape')
    panel('walk')
    expect(canvas).to_have_attribute('data-interior','')
    assert not errors,errors[:1]
    page.close()
    print(key,lang,'displays',sorted(seen),'par',par,'resume, controls, street and dials OK',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for row in [(320,620,'cpu','fr',True),(568,320,'cpu','en',False),(390,844,'cpu','en',False),
                (844,390,'auto','en',False),(1280,800,'auto','fr',True)]:
        if not args.only or args.only==str(row[0]):
            run(browser,*row[:4],full=row[4])
    if args.city and args.only in (None,'city'):
        run(browser,844,390,'auto','fr',True,True)
    browser.close()
