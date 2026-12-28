"""Run one original racing outfit from its wardrobe to the actual starting grid."""
import argparse
import io
from pathlib import Path
from shutil import which
from urllib.parse import urlparse
from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--base')
parser.add_argument('--out',type=Path)
opts=parser.parse_args()
if opts.out:opts.out.mkdir(exist_ok=True,parents=True)

def export(page,layer,hero):
    page.locator('[data-pilot-layer]').select_option(layer.removeprefix('free-'))
    if layer!='all':
        page.locator('[data-pilot-piece]').set_checked(layer.startswith('free-'))
    with page.expect_download(timeout=60000) as action:
        page.locator('[data-pilot-export]').click()
    item=action.value
    assert item.suggested_filename==hero+'-race-'+layer+'.png'
    data=item.path().read_bytes()
    item.delete()
    with Image.open(io.BytesIO(data)) as img:
        assert img.size==(1536,1728) and img.format=='PNG'
        alpha=img.getchannel('A')
        for i in range(72):
            x=i%8*192
            y=i//8*192
            box=alpha.crop((x,y,x+192,y+192)).getbbox()
            # A wheel can lie entirely behind a rear-facing torso.
            if not box and layer!='all' and not layer.startswith('free-'):
                continue
            assert box and min(*box[:2],192-box[2],192-box[3])>=15,(i,layer,box)
        return img.tobytes()

def record(node,title):
    if opts.out:
        node.screenshot(path=opts.out/(title+'.png'),timeout=45000)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'),
        args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader',
              '--disable-gpu-compositing','--disable-accelerated-2d-canvas'])
    for w,h,lang in [(1280,920,'fr'),(844,390,'en'),(390,844,'fr'),(320,688,'en')]:
        page=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
        page.set_default_timeout(45000)
        failures=[]
        page.on('pageerror',lambda e:failures.append(e.stack))
        mode='3d' if w==1280 else '2d'
        origin='game' if opts.base else 'guide'
        tag=origin+'-'+str(w)
        if opts.base:
            hero='arca_mirelle'
            page.route('**/*',lambda r:r.continue_() if urlparse(r.request.url).hostname in ['localhost','127.0.0.1'] else r.abort())
            page.goto(opts.base+'/scripts/fixtures/race-lifecycle.html?lang='+lang,wait_until='domcontentloaded')
            page.locator('[data-pilot-id="'+hero+'"]').click()
            initial=page.evaluate('JSON.stringify(__raceLifecycle.collection)')
            page.locator('[data-grid-uniform]').select_option('race')
            page.reload(wait_until='domcontentloaded')
            page.locator(f'input[name=kart-render-mode][value="{mode}"]').check()
            page.locator('[data-pilot-id="'+hero+'"]').click()
            expect(page.locator('[data-grid-uniform]')).to_have_value('race')
        else:
            hero='neris_vale'
            def serve(route):
                if urlparse(route.request.url).path=='/pilotage.html':
                    route.fulfill(path=root/'docs/bible/pilotage.html',content_type='text/html; charset=utf-8')
                else:
                    route.abort()
            page.route('**/*',serve)
            page.goto('http://127.0.0.1/pilotage.html?world=Thalassa%20Mn%C3%A9mique&view='+mode+'&lang='+lang+'#combinaison')
            page.locator('#school-gear').select_option('racing:'+hero)
            page.wait_for_function("location.search.includes('suit=race')")
            page.reload()
            expect(page.locator('#school-gear')).to_have_value('racing:'+hero)
        panel=page.locator('[data-driving-suit]')
        expect(panel).to_have_attribute('data-driving-suit','racing:'+hero)
        expect(panel.locator('[data-pilot-layer] option')).to_have_count(5)
        page.locator('[data-pilot-action]').select_option('4')
        record(panel,tag+'-pose')
        assert panel.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
        if w==1280 and not opts.base:
            full=export(page,'all',hero)
            assembly=bytearray(len(full))
            for layer in ['helmet','suit','wheel','sleeves']:
                piece=export(page,layer,hero)
                for k in range(3,len(piece),4):
                    if piece[k]:
                        assert not assembly[k]
                        assembly[k-3:k+1]=piece[k-3:k+1]
            assert full==assembly
            for layer in ['helmet','suit','wheel','sleeves']:
                export(page,'free-'+layer,hero)
            print('PASS 9 PNG, four compositing layers equal 72 poses, four complete parts',flush=True)
        if opts.base:
            page.locator('.kart-catalog-filters input[type=search]').last.fill('Thalassa')
            page.locator('[data-track-id^="kart-thalassa"]').first.click()
            assert page.evaluate('JSON.stringify(__raceLifecycle.collection)')==initial
            page.locator('.race-preflight-launch .btn-retro').click()
            page.wait_for_function('window.__raceLifecycle?.engine?.opponents?.length===3')
            assert page.evaluate("""()=>{
              const e=__raceLifecycle.engine;
              return [e.player,...e.opponents].every(k=>k.kartSpec.gridSuit==='race');
            }""")
            if mode=='3d':
                page.wait_for_function('__raceLifecycle.engine.renderer3D?.getTelemetry().seatedPilots.length===4')
            page.wait_for_function('__raceLifecycle.engine.time>.18')
            expect(page.locator('[data-race-runtime-error]')).to_have_count(0)
            record(page.locator('.race-canvas-panel'),tag+'-race')
        else:
            school=page.locator('.kart-school')
            expect(school).to_have_attribute('data-view','chase' if mode=='3d' else '2d')
            record(school,tag+'-race')
            if mode=='3d':
                school.locator('select').select_option('2d')
                expect(school).to_have_attribute('data-view','2d')
            school.locator('[data-school-start]').tap()
            page.wait_for_function("document.querySelector('.kart-school').dataset.frame>12")
            page.keyboard.press('p')
            expect(school).to_have_attribute('data-phase','pause')
            record(school,tag+'-pause')
        assert not failures,failures[:2]
        print('PASS',tag,lang,mode,'save, preview, mounted race kit',flush=True)
        page.close()
    browser.close()
