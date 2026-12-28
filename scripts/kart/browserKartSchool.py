"""Practice in the actual pre-race menu or in the portable field guide."""
import argparse
import io
import struct
import json
from PIL import Image
from pathlib import Path
from shutil import which
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect

def check_model(page,panel):
    with page.expect_download() as grab:
        page.locator('#prop-model').click()
    data=grab.value.path().read_bytes()
    assert grab.value.suggested_filename.endswith('.glb')
    magic,version,length,section,kind=struct.unpack_from('<4sIII4s',data)
    assert (magic,version,length,kind)==(b'glTF',2,len(data),b'JSON')
    model=json.loads(data[20:20+section])
    n,kind=struct.unpack_from('<I4s',data,20+section)
    binary=data[28+section:]
    assert n==len(binary) and kind==b'BIN\x00'
    meta=model['nodes'][0]['extras']
    assert meta['world']=='Thalassa Mnémique'
    assert meta['label']==('Sas des Archives de Sel' if panel else 'Corail-mémoire')
    assert len(model.get('images',[]))==(4 if panel else 0)
    for image in model.get('images',[]):
        view=model['bufferViews'][image['bufferView']]
        k=view['byteOffset']
        with Image.open(io.BytesIO(binary[k:k+view['byteLength']])) as png:
            assert png.format=='PNG' and png.size==(1024,512)
            png.verify()
    grab.value.delete()

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--base')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[2]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),
        # SwiftShader runs the 3D classroom. Keep the 2D lesson and its
        # compositor on Skia's CPU path so they do not starve each other.
        args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader',
              '--disable-gpu-compositing','--disable-accelerated-2d-canvas'])
    for width,height,lang,mode in [(1280,920,'fr','3d'),(844,390,'en','2d'),(390,844,'fr','2d'),(320,688,'en','2d')]:
        page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e: errors.append(e.stack))
        page.set_default_timeout(16000)
        fallback=not opts.base and width==320
        if fallback:
            page.add_init_script("""const context=HTMLCanvasElement.prototype.getContext
                HTMLCanvasElement.prototype.getContext=function(k,...args){
                  return k.includes('webgl')?null:context.call(this,k,...args)
                }""")
        if opts.base:
            origin='menu'
            page.route('**/*',lambda r:r.continue_() if urlparse(r.request.url).hostname in ['localhost','127.0.0.1'] else r.abort())
            page.goto(opts.base+'/scripts/fixtures/race-lifecycle.html?lang='+lang,wait_until='domcontentloaded')
            page.locator(f'input[name=kart-render-mode][value="{mode}"]').check()
            page.locator('[data-pilot-id]').first.click()
            outfit=page.locator('[data-grid-uniform]')
            expect(outfit).to_have_value('wardrobe')
            for scheme in ['home','cross','wardrobe','home']:
                outfit.select_option(scheme)
                panel=page.locator('[data-driving-suit]')
                suit=panel.get_attribute('data-driving-suit')
                assert (suit=='wardrobe' if scheme=='wardrobe' else suit.endswith(':'+scheme))
            page.locator('[data-pilot-action]').select_option('4')
            if opts.output:panel.screenshot(path=opts.output/(origin+'-'+str(width)+'-equipage.png'))
            assert panel.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
            page.locator('.kart-catalog-filters input[type=search]').last.fill('Thalassa')
            page.locator('[data-track-id^="kart-thalassa"]').first.click()
            start=page.evaluate('JSON.stringify(__raceLifecycle.collection)')
            if not page.locator('.ks-open').count():
                print(page.locator("body").inner_text()[-790:],errors[:1],flush=True)
            page.locator('.ks-open').tap()
        else:
            origin='guide'
            blocked=[]
            def serve(route):
                if urlparse(route.request.url).path=='/pilotage.html':
                    route.fulfill(path=root/'docs/bible/pilotage.html',content_type='text/html; charset=utf-8')
                else:
                    blocked.append(route.request.url)
                    route.abort()
            page.route('**/*',serve)
            page.goto('http://127.0.0.1/pilotage.html?world=Thalassa%20Mn%C3%A9mique&lang='+lang+'&view='+('3d' if fallback else mode))
        expect(page.locator('.kart-school')).to_be_visible(timeout=18000)
        school=page.locator('.kart-school')
        def check():
            assert not errors,errors[:1]
            sizes=school.evaluate('e=>[e.scrollWidth-e.clientWidth,document.documentElement.scrollWidth-innerWidth]')
            assert max(sizes)<=1,sizes
        def state(phase):
            expect(school).to_have_attribute('data-phase',phase,timeout=14000)
            check()
        def capture(tag):
            if opts.output:
                school.screenshot(path=opts.output/(origin+'-'+str(width)+'-'+tag+'.png'))
        state('ready')
        expect(school).to_have_attribute('data-streets','9')
        expect(school).to_have_attribute('data-coachwork','true')
        if opts.base:
            assert page.evaluate('s=>window.__raceLifecycle.engines.at(-1).player.kartSpec.crossingDriver===s',suit)
        expect(school).to_have_attribute('data-view','chase' if mode=='3d' else '2d')
        page.wait_for_timeout(480)
        if fallback:
            expect(school.locator('select')).to_be_disabled()
            expect(school.locator('p[role=status]')).to_be_visible()
        capture('depart')
        if not opts.base:
            page.locator('#architecture summary').click()
            studio=page.locator('.course-workshop')
            expect(studio).to_be_visible()
            check()
            page.locator('#prop-left').tap()
            expect(page.locator('#prop-view')).to_have_attribute('data-turn','7')
            page.locator('#prop-right').tap()
            expect(page.locator('#prop-view')).to_have_attribute('data-turn','0')
            if width==1280:
                check_model(page,False)
            page.locator('#prop-choice').select_option('1')
            check_model(page,True)
            check()
            if opts.output:studio.screenshot(path=opts.output/(origin+'-'+str(width)+'-architecture.png'))
            if width==1280:
                for control,size in [('#prop-save',(384,384)),('#prop-sheet',(1536,768))]:
                    with page.expect_download() as grab:
                        page.locator(control).click()
                    with Image.open(grab.value.path()) as image:
                        assert image.size==size and image.getchannel('A').getextrema()==(0,255)
                for kind in ['normal','occlusion','emission','grove','gate','albedo']:
                    page.locator('[data-frontage='+kind+']').tap()
                    expect(page.locator('#facade')).to_have_attribute('data-layer',kind)
                    with page.expect_download() as grab:
                        page.locator('#facade-save').click()
                    assert grab.value.suggested_filename.endswith(kind+'.png')
                    with Image.open(grab.value.path()) as image:
                        assert image.size==((768,512) if kind=='grove' else (960,576) if kind=='gate' else (1024,512))
                        if kind in ('grove','gate'):
                            assert image.getchannel('A').getextrema()==(0,255)
                        if kind in ['occlusion','emission']:
                            assert image.getchannel(0).tobytes()==image.getchannel(1).tobytes()
                print('Architecture · solid and textured GLB, both sprite sizes, 4 material PNG, 6 roadside models, turn controls OK',flush=True)
            page.locator('#architecture summary').click()
        if not opts.base and width==1280:
            expect(page.locator('#school-course option')).to_have_count(525)
            expect(page.locator('#school-gear option')).to_have_count(243)
            page.locator('details summary').first.click()
            page.locator('#profile').select_option('performance')
            page.locator('#sky').select_option('night')
            page.locator('#fx-all').click()
            expect(page.locator('html')).to_have_attribute('data-game-effects','15')
            expect(page.locator('html')).to_have_attribute('data-game-quality','performance')
            expect(page.locator('html')).to_have_attribute('data-game-sky','night')
            page.wait_for_timeout(820)
            capture('nuit')
            page.locator('#combinaison summary').click()
            studio=page.locator('[data-driving-suit]')
            for j in range(9):
                page.locator('[data-pilot-action]').select_option(str(j))
                expect(studio.locator('canvas')).to_have_attribute('data-pilot-pose',str(j))
            for layer in ['seat','helmet','grip','all']:
                page.locator('[data-pilot-layer]').select_option(layer)
                with page.expect_download() as grab:
                    page.locator('[data-pilot-export]').click()
                with Image.open(grab.value.path()) as image:
                    assert image.size==(1408,1476)
            if opts.output:studio.screenshot(path=opts.output/(origin+'-'+str(width)+'-equipage.png'))
            page.locator('#combinaison summary').click()
            page.locator('details summary').last.click()
            for layer in ['all','clouds','beacons','monument','plan']:
                page.locator('#race-layer').select_option(layer)
                with page.expect_download() as download:
                    page.locator('#race-save').click()
                path=download.value.path()
                if layer=='plan':
                    doc=json.loads(path.read_text())
                    assert len(doc['gates'])==2 and doc['universe']=='Thalassa Mnémique'
                    assert all(doc['waypoints'][gate['index']] for gate in doc['gates'])
                else:
                    with Image.open(path) as strip:
                        assert strip.size==(2048,256)
                        assert strip.getchannel('A').getextrema()[0]==0 and strip.getbbox(),layer
            gear='nexus-crossing-v1:neris_vale:cross'
            page.locator('#school-gear').select_option(gear)
            page.wait_for_function("location.search.includes('suit=cross')")
            page.reload()
            expect(page.locator('#school-gear')).to_have_value(gear)
            state('ready')
            print('525 circuits · 243 suits · night, 4 PNG and JSON OK',flush=True)
        if mode=='3d':
            school.locator('select').select_option('overview')
            expect(school).to_have_attribute('data-view','overview')
            capture('plan')
            school.locator('select').select_option('2d')
            expect(school).to_have_attribute('data-view','2d')
        school.locator('[data-school-start]').tap()
        state('drive')
        page.wait_for_function("document.querySelector('.kart-school').dataset.frame>5")
        page.evaluate("window.dispatchEvent(new Event('blur'))")
        state('pause')
        before=school.get_attribute('data-frame')
        page.wait_for_timeout(210)
        assert before==school.get_attribute('data-frame')
        page.keyboard.press('p')
        state('result')
        assert school.get_attribute('data-result')=='wide'
        capture('ecart')
        school.locator('[data-school-reset]').tap()
        state('ready')
        school.locator('[data-work="1"]').tap()
        page.wait_for_function("document.querySelector('[data-work=\"1\"]').getAttribute('aria-pressed')==='true'")
        side=school.get_attribute('data-side')
        key='ArrowLeft' if side=='-1' else 'ArrowRight'
        school.focus()
        page.keyboard.down(key)
        state('drive')
        expect(school).to_have_attribute('data-mark','1',timeout=8000)
        page.keyboard.up(key)
        state('result')
        assert school.get_attribute('data-result')=='clear'
        capture('bilan')
        end=school.get_attribute('data-frame')
        school.locator('[data-school-video]').tap()
        page.wait_for_function("document.querySelector('.kart-school').dataset.frame<30")
        page.keyboard.press('v')
        school.locator('input[type=range]').fill('8')
        expect(school).to_have_attribute('data-frame','8')
        if not opts.base:
            settings=page.locator('details').filter(has=page.locator('#school-quarters')).first
            if not settings.evaluate('e=>e.open'):
                settings.locator('summary').click()
            def toggle_visual(name,value):
                option=page.locator('#school-'+name)
                option.click()
                expect(option).to_have_attribute('aria-pressed',str(value).lower())
                page.wait_for_function("""([name,value])=>{
                  const d=document.querySelector('.kart-school').dataset;
                  return (name==='quarters'?Number(d.streets)===9:d.coachwork==='true')===value;
                }""",arg=[name,value])
                expect(school).to_have_attribute('data-frame','8')
                expect(school).to_have_attribute('data-result','clear')
                assert page.evaluate('key=>new URL(location.href).searchParams.get(key)',name)==(None if value else '0')
            # Redraw the same recorded frame with and without each layer.
            # No test gesture seeks to the start, changes track or recomputes a score.
            def snapshot():
                return school.locator('canvas.ks-retro').evaluate('c=>c.toDataURL()')
            shown=snapshot()
            toggle_visual('coachwork',False)
            unpainted=snapshot()
            assert unpainted!=shown
            toggle_visual('quarters',False)
            plain=snapshot()
            assert plain!=unpainted
            capture('sans-quartier')
            toggle_visual('quarters',True)
            toggle_visual('coachwork',True)
            assert snapshot()==shown
            capture('avec-quartier')
            if width==1280:
                school.locator('select').select_option('chase')
                expect(school).to_have_attribute('data-view','chase')
                toggle_visual('coachwork',False)
                toggle_visual('quarters',False)
                toggle_visual('coachwork',True)
                toggle_visual('quarters',True)
                capture('quartier-3d')
                school.locator('select').select_option('2d')
                expect(school).to_have_attribute('data-view','2d')
            settings.locator('summary').click()
            school.focus()
            check()
        school.locator('input[type=range]').fill(end)
        expect(school).to_have_attribute('data-frame',end)
        assert school.get_attribute('data-result')=='clear'
        school.locator('[data-work="2"]').tap()
        state('ready')
        expect(school).to_have_attribute('data-launch','one')
        capture('grille')
        if width==1280:
            school.locator('select').select_option('chase')
            expect(school).to_have_attribute('data-view','chase')
            capture('portique')
            school.locator('select').select_option('2d')
            expect(school).to_have_attribute('data-view','2d')
        if school.locator('[data-school-speed]').get_attribute('aria-pressed')!='true':
            school.locator('[data-school-speed]').tap()
        school.locator('[data-school-start]').tap()
        state('drive')
        page.wait_for_function("document.querySelector('.kart-school').dataset.launch==='go'",timeout=14000)
        page.keyboard.down('ArrowUp')
        expect(school).to_have_attribute('data-launch','hold')
        state('result')
        page.keyboard.up('ArrowUp')
        assert school.get_attribute('data-result')=='launch'
        capture('turbo')
        school.locator('input[type=range]').fill('82')
        expect(school).to_have_attribute('data-launch','two')
        school.locator('input[type=range]').fill('151')
        expect(school).to_have_attribute('data-launch','hold')
        if width in (320,1280):
            school.locator('[data-school-reset]').tap()
            state('ready')
            page.keyboard.down('ArrowUp')
            page.keyboard.press('p')
            state('drive')
            expect(school).to_have_attribute('data-launch','release')
            state('result')
            page.keyboard.up('ArrowUp')
            expect(school).to_have_attribute('data-result','early')
        if opts.base:
            page.keyboard.press('Escape')
            expect(school).to_have_count(0)
            assert page.evaluate('JSON.stringify(__raceLifecycle.collection)')==start
            assert page.evaluate('window.__raceLifecycle.engines.every(e=>e.practice&&!e.finishReported)')
            page.locator('.ks-open').click()
            state('ready')
            school.locator('.ks-leave').click()
            expect(school).to_have_count(0)
        else:
            assert not blocked,blocked[:2]
        print(origin,width,lang,mode,'pause, miss, hit, replay, seek, return OK',flush=True)
        page.close()
    browser.close()
