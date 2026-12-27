"""Try on a borrowed city suit, without touching party equipment or a race save."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit,urlencode,parse_qs
from shutil import which
from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path,default=Path('/tmp/mb-releve'))
parser.add_argument('--city',help='Optional built city-extinction.html fixture')
opts=parser.parse_args()
opts.out.mkdir(exist_ok=True,parents=True)
base='http://127.0.0.1/'
sea='Thalassa Mnémique'
slot='multiverse-city-walker-v1'
prefix='nexus-crossing-v1:'
blocked=[]
def serve(route):
    page=urlsplit(route.request.url).path[1:]
    if page in ['interieurs.html','promenades.html']:
        route.fulfill(path=root/'docs/bible'/page,content_type='text/html; charset=utf-8')
    else:
        blocked.append(page)
        route.abort()

def wardrobe(page,name,which='neris_vale',save=False,practice=True):
    trigger=page.locator('.walker-choose')
    trigger.tap()
    panel=page.locator('.walker-room')
    expect(panel).to_be_visible()
    if practice:expect(panel.locator('[data-walk-pilot] option')).to_have_count(1912)
    panel.locator('[data-walk-search]').fill('???')
    expect(panel.locator('[data-walk-fit]')).to_be_disabled()
    panel.locator('[data-walk-search]').fill(which)
    expect(panel.locator('[data-walk-fit]')).to_be_enabled()
    panel.locator('[data-walk-pilot]').select_option(which)
    panel.locator('[data-walk-suit=cross]').tap()
    expect(panel).to_have_attribute('data-walk-look',prefix+which+':cross')
    panel.locator('[data-walk-right]').tap()
    expect(panel).to_have_attribute('data-walk-facing','4')
    panel.locator('[data-walk-left]').tap()
    expect(panel).to_have_attribute('data-walk-facing','3')
    panel.locator('[data-walk-play]').tap()
    page.wait_for_function('document.querySelector(".walker-room").dataset.walkStep>=3')
    panel.locator('[data-walk-action]').select_option('9')
    dims=panel.evaluate("""e=>[e.scrollWidth-e.clientWidth,
      document.documentElement.scrollWidth-innerWidth,
      Math.min(...Array.from(e.querySelectorAll('select,button'),b=>b.offsetHeight))]""")
    assert max(dims[:2])<=1 and dims[2]>=44,dims
    panel.evaluate('e=>e.scrollTop=0')
    panel.screenshot(path=opts.out/(name+'.png'))
    if save:
        for part in ['stride','helm','hand','all']:
            panel.locator('[data-walk-layer]').select_option(part)
            with page.expect_download() as grab:
                panel.locator('[data-walk-save]').click()
            file=grab.value
            assert file.suggested_filename=='releve-'+which+'-cross-'+part+'.png'
            with Image.open(file.path()) as image:
                assert image.size==(1408,2304) and image.getchannel('A').getextrema()==(0,255)
            file.delete()
    panel.locator('[data-walk-fit]').tap()
    expect(panel).to_have_count(0)
    expect(trigger).to_have_attribute('data-walk-current',prefix+which+':cross')

def paint(page,selector):
    return page.locator(selector).evaluate("""e=>{
      const a=e.getContext('2d').getImageData(0,0,e.width,e.height).data;
      let h=0;
      for(let j=0;j<a.length;j+=4)h=Math.imul(h^((a[j]<<16)+(a[j+1]<<8)+a[j+2]),127)>>>0;
      return h;
    }""")

def city(page):
    origin=urlsplit(opts.city).netloc
    page.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==origin else r.abort())
    page.add_init_script('''{
      const raf=window.requestAnimationFrame.bind(window);
      let clock=performance.now(),last;
      window.requestAnimationFrame=f=>raf(t=>{if(t!==last){clock+=50;last=t;}f(clock);});
    }''')
    for visit in range(2):
        page.goto(opts.city+'?'+urlencode(dict(mode='city',lang='fr',catalog='full',district=sea)),wait_until='domcontentloaded')
        page.wait_for_function('window.__sceneQA?.saved?.districtId?.includes("thalassa") && __sceneQA.snapshot()?.t>12')
        field=page.locator('canvas[data-city-walker]')
        expect(field).to_have_attribute('data-city-walker',prefix+'neris_vale:cross' if visit else 'scout')
        if not visit:
            page.locator('.mosaic-world-hud > button').filter(has_text='TERMINAL').click()
            page.locator('[data-city-terminal-tab=journal]').click()
            selector='.walker-journal .walker-choose'
            page.locator(selector).click()
            panel=page.locator('.walker-room')
            expect(panel).to_be_visible()
            page.keyboard.press('Escape')
            expect(panel).to_have_count(0)
            expect(page.locator(selector)).to_be_visible()
            wardrobe(page,'rue-terminal',practice=False)
            expect(field).to_have_attribute('data-city-walker',prefix+'neris_vale:cross')
            page.keyboard.press('Escape')
            expect(page.locator('.mosaic-terminal-drawer')).to_have_count(0)
            page.wait_for_timeout(175)
            field.screenshot(path=opts.out/'promeneur.png')
            page.locator('.mosaic-world-hud > button').filter(has_text='TERMINAL').click()
            page.locator('[data-city-terminal-tab=journal]').click()
            page.locator(selector).click()
            page.locator('[data-walk-default]').click()
            page.keyboard.press('Escape')
            expect(field).to_have_attribute('data-city-walker','scout')
        page.keyboard.press('m')
        page.locator('[data-lane-walk]').click()
        page.wait_for_function('!__sceneQA.state().destination && __sceneQA.state().trialRun?.openLane')
        page.keyboard.press('e')
        view=page.locator('[data-lane-map]')
        expect(view).to_be_visible()
        expect(view).to_have_attribute('data-walker',prefix+'neris_vale:cross' if visit else 'scout')
        if not visit:
            before=paint(page,'[data-lane-map]')
            wardrobe(page,'escale-1280',practice=False)
            expect(view).to_have_attribute('data-walker',prefix+'neris_vale:cross')
            assert before!=paint(page,'[data-lane-map]')
            assert page.evaluate('key=>localStorage.getItem(key)',slot)==prefix+'neris_vale:cross'
            page.locator('[data-lane-go]').click()
            page.wait_for_function('document.querySelector(".lane-panels").dataset.laneTurn>0')
            page.locator('.walker-choose').click()
            current=page.locator('.lane-panels').get_attribute('data-lane-turn')
            page.keyboard.press('ArrowRight')
            page.keyboard.press('p')
            page.keyboard.press('Escape')
            expect(page.locator('.walker-room')).to_have_count(0)
            expect(page.locator('.lane-panels')).to_have_attribute('data-lane-turn',current)
            expect(view).to_be_visible()
            page.locator('.mb-arcades').screenshot(path=opts.out/'rue-jeu.png')
        else:
            page.locator('.walker-choose').click()
            page.locator('[data-walk-default]').click()
            expect(view).to_have_attribute('data-walker','scout')
            assert page.evaluate('key=>localStorage.getItem(key)',slot) is None
    print('City · outer street, journal, real doorway, appearance, stopped assistance, reload and reset OK',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for w,h,lang in [(1280,840,'fr'),(844,390,'en'),(390,844,'fr'),(320,680,'en')]:
        p=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(12000)
        p.on('pageerror',lambda e: errors.append(e.stack))
        p.route('**/*',serve)
        p.add_init_script('localStorage.setItem("'+slot+'","game-unchanged")')
        p.goto(base+'promenades.html?'+urlencode(dict(world=sea,lang=lang,driver='mara_ell',suit='home')))
        ridge=p.locator('[data-ridge-map]')
        expect(ridge).to_have_attribute('data-walker',prefix+'mara_ell:home')
        before=paint(p,'[data-ridge-map]')
        wardrobe(p,'releve-'+str(w),save=w==1280)
        expect(ridge).to_have_attribute('data-walker',prefix+'neris_vale:cross')
        assert paint(p,'[data-ridge-map]')!=before
        assert parse_qs(urlsplit(p.url).query)['driver']==['neris_vale']
        p.reload()
        expect(ridge).to_have_attribute('data-walker',prefix+'neris_vale:cross')
        p.locator('[data-ridge-zoom]').tap()
        p.locator('[data-ridge-guide]').tap()
        p.wait_for_function('document.querySelector(".ridge").dataset.ridgeWalking==="false"&&document.querySelector(".ridge").dataset.ridgeTurn>0')
        p.locator('.ridge').screenshot(path=opts.out/('hike-'+str(w)+'.png'))
        p.locator('a[href^="interieurs.html"]').click()
        lane=p.locator('[data-lane-map]')
        expect(lane).to_have_attribute('data-walker',prefix+'neris_vale:cross')
        wardrobe(p,'rue-'+str(w),'arca_mirelle')
        expect(lane).to_have_attribute('data-walker',prefix+'arca_mirelle:cross')
        p.locator('[data-lane-go]').click()
        p.wait_for_function('document.querySelector(".lane-panels").dataset.laneWalking==="false"&&document.querySelector(".lane-panels").dataset.laneTurn>0')
        p.locator('[data-lane-go]').click()
        expect(p.locator('.lane-panels')).to_have_attribute('data-lane-room','0')
        p.locator('.mb-arcades').screenshot(path=opts.out/('carillon-'+str(w)+'.png'))
        p.locator('.walker-choose').tap()
        p.locator('[data-walk-default]').tap()
        expect(lane).to_have_attribute('data-walker','scout')
        p.reload()
        expect(lane).to_have_attribute('data-walker','scout')
        assert p.evaluate('k=>localStorage.getItem(k)',slot)=='game-unchanged'
        assert not errors,errors[:1]
        assert not blocked,blocked[:2]
        print(w,lang,'OK · offline, choice, gestures, entry, reload and reset',flush=True)
        p.close()
    if opts.city:
        p=browser.new_page(viewport=dict(width=1280,height=850),has_touch=True,reduced_motion='reduce')
        p.on('pageerror',lambda e: errors.append(e.stack))
        city(p)
        assert not errors,errors[:1]
    browser.close()
