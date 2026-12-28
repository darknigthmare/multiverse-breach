"""Exercise the stand-alone neighbourhood register without a network server."""
import csv
import json
from argparse import ArgumentParser
from pathlib import Path
from shutil import which
from tempfile import TemporaryDirectory
from urllib.parse import urlencode
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright

parser=ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
output=parser.parse_args().out
page_url='http://127.0.0.1/progression.html'
source=Path(__file__).resolve().parents[2]/'docs/bible/progression.html'

def run(browser,width,height,lang):
    page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True)
    faults=[]
    page.on('pageerror',lambda e:faults.append(e.message))
    def serve(route):
        if route.request.url.split('?')[0]==page_url:
            route.fulfill(path=source,content_type='text/html; charset=utf-8')
        else:
            faults.append(route.request.url)
            route.abort()
    page.route('**/*',serve)
    get=lambda key:page.locator('#'+key)
    def screen(name):
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        assert get('plate').locator('svg').is_visible()
        assert not faults,faults[:2]
        if output:
            output.mkdir(exist_ok=True,parents=True)
            page.screenshot(path=output/(str(width)+'-'+name+'.png'))
    def download(key):
        with page.expect_download() as save:
            get(key).tap()
        with TemporaryDirectory() as folder:
            file=Path(folder)/save.value.suggested_filename
            save.value.save_as(file)
            return file.read_text(encoding='utf-8-sig')

    try:
        page.goto(page_url+'?'+urlencode(dict(world='Thalassa Mnémique',lang=lang,map='lanterns',step=12)))
        expect(get('world').locator('option')).to_have_count(525)
        expect(get('points').locator('button')).to_have_count(8)
        expect(get('lamp-step')).to_have_value('12')
        expect(get('position')).to_have_attribute('data-tone','0')
        get('step-forward').tap()
        expect(get('position')).to_have_attribute('data-tone','1')
        screen('feu')
        get('after-call').tap()
        expect(get('lamp-step')).to_have_value('47')
        get('step-forward').tap()
        expect(get('compass')).to_be_visible()
        assert 'step=48' in page.url
        page.reload()
        expect(get('lamp-step')).to_have_value('48')
        get('lang').select_option('fr' if lang=='en' else 'en')
        expect(get('lamp-step')).to_have_value('48')
        screen('aiguilles')
        assert 'lanterns=1' in get('play').get_attribute('href')
        svg=ElementTree.fromstring(download('save'))
        assert svg.get('viewBox')=='0 0 960 640'
        assert {'leviers','lanterne','vigies','passages'}<={e.get('id') for e in svg.iter()}
        raw=json.loads(download('raw'))
        assert len(raw['lanterns']['walk'])==184
        get('points').locator('button').last.tap()
        get('step-forward').tap()
        expect(get('lamp-step')).to_have_value('184')
        expect(get('after-call')).to_be_disabled()
        expect(get('step-forward')).to_be_disabled()
        for tab in ['hall','floor','lane','kart','walk','lanterns']:
            page.locator('[data-map="'+tab+'"]').tap()
            screen(tab)
        page.locator('[data-map="rooms"]').tap()
        expect(get('workshop').locator('option')).to_have_count(4)
        get('workshop').select_option('2')
        expect(get('visit')).to_have_attribute('max','34')
        get('points').locator('button').first.tap()
        assert 'vitrine=2' in get('extra').get_attribute('href')
        get('visit-next').tap()
        get('click-next').tap()
        expect(get('visit')).to_have_value('6')
        expect(get('setting')).to_have_value('1')
        target=get('play').get_attribute('href')
        assert 'atelier=2' in target and 'visite=6' in target and 'cran=1' in target
        assert 'step=6' in page.url
        get('plate').scroll_into_view_if_needed()
        screen('atelier')
        svg=ElementTree.fromstring(download('save'))
        assert {'atelier-2','mobilier','vitrines','axe-3','visiteur','vitrail'}<={e.get('id') for e in svg.iter()}
        page.reload()
        expect(get('workshop')).to_have_value('2')
        expect(get('visit')).to_have_value('6')
        expect(get('setting')).to_have_value('1')
        get('points').locator('button').last.tap()
        get('visit-next').tap()
        expect(get('visit')).to_have_value('34')
        expect(get('visit-next')).to_be_disabled()
        get('workshop').select_option('3')
        expect(get('visit')).to_have_value('0')
        expect(get('setting')).to_have_value('0')
        page.locator('[data-map="artisans"]').tap()
        expect(get('points').locator('button')).to_have_count(5)
        get('workshop').select_option('2')
        expect(get('visit')).to_have_attribute('max','57')
        expect(get('setting')).to_have_attribute('max','3')
        get('plate').locator('[data-bench="1"]').tap()
        step=str(next(n for n,station in raw['rooms'][1]['artisans']['calls'] if station==0))
        expect(get('visit')).to_have_value(step)
        get('click-back').tap()
        expect(get('setting')).to_have_value('3')
        get('click-next').tap()
        get('click-next').tap()
        expect(get('setting')).to_have_value('1')
        expect(get('reading')).to_contain_text('Motifs identiques' if lang=='en' else 'Exact match')
        assert 'artisan=1&face=2' in get('extra').get_attribute('href')
        assert 'artisan=libre&pas='+step in get('play').get_attribute('href')
        assert 'atelier=2' in page.url and 'pas='+step in page.url and 'face=2' in page.url
        for side,box in [('all','0 0 960 640'),('floor','20 20 600 600'),('glass','622 19 316 602')]:
            get('bench-zoom').locator('[data-view="'+side+'"]').tap()
            expect(get('plate').locator('svg')).to_have_attribute('viewBox',box)
            get('plate').scroll_into_view_if_needed()
            frame=get('plate').locator('svg').bounding_box()
            _,_,w,h=map(float,box.split())
            assert abs(frame['width']*h/w-frame['height'])<1,(frame,box)
            if side=='glass':
                pane=get('plate').locator('#face').bounding_box()
                assert pane['width']>frame['width']*.4,(frame,pane)
            screen('artisans-'+side)
        page.reload()
        expect(get('plate')).to_have_attribute('data-view','glass')
        expect(get('visit')).to_have_value(step)
        expect(get('setting')).to_have_value('1')
        expect(get('points').locator('button').first).to_have_attribute('aria-pressed','true')
        svg=ElementTree.fromstring(download('save'))
        assert svg.get('viewBox')=='0 0 960 640'
        get('lang').select_option(lang)
        expect(get('points').locator('button').first).to_have_attribute('aria-pressed','true')
        page.goto(page_url+'?'+urlencode(dict(world='Thalassa Mnémique',lang=lang,map='artisans',atelier=2,artisan=1,face=2)))
        expect(get('visit')).to_have_value(step)
        expect(get('setting')).to_have_value('1')
        assert {'artisans-2','etabli-1','etabli-4','verres','modele','face','visiteur','vitrail'}<={e.get('id') for e in svg.iter()}
        get('points').locator('button').last.tap()
        get('visit-next').tap()
        expect(get('visit')).to_have_value('57')
        expect(get('visit-next')).to_be_disabled()
        expect(get('reading')).to_contain_text('4 / 4')
        get('workshop').select_option('3')
        expect(get('visit')).to_have_value('0')
        expect(get('setting')).to_have_value('0')
        page.locator('[data-map="arena"]').tap()
        expect(get('points').locator('button')).to_have_count(14)
        expect(get('field-mission').locator('option')).to_have_count(4)
        expect(get('field-goal').locator('option')).to_have_count(4)
        expect(get('field-lot')).to_have_value('1')
        get('field-mission').select_option('3')
        get('field-goal').select_option('4')
        get('field-end').tap()
        expect(get('field-distance')).to_have_value('100')
        get('plate').locator('#adresse-10').tap()
        expect(get('field-lot')).to_have_value('10')
        assert 'mission=hunt&lot=10' in get('field-link').get_attribute('href')
        assert 'mission=hunt&walk=4' in get('field-walk').get_attribute('href')
        assert 'at=100' in page.url
        get('points').locator('button').last.tap()
        expect(get('field-lot')).to_have_value('14')
        get('field-distance').press('ArrowLeft')
        expect(get('field-distance')).to_have_value('99')
        get('field-lot').select_option('7')
        expect(get('points').locator('button').nth(6)).to_have_attribute('aria-pressed','true')
        for side,box in [('street','0 0 565 640'),('floor','565 0 395 640'),('all','0 0 960 640')]:
            page.locator('[data-side="'+side+'"]').tap()
            expect(get('plate').locator('svg')).to_have_attribute('viewBox',box)
            get('plate').scroll_into_view_if_needed()
            screen('fps-'+side)
        page.reload()
        expect(get('field-mission')).to_have_value('3')
        expect(get('field-goal')).to_have_value('4')
        expect(get('field-lot')).to_have_value('7')
        expect(get('field-distance')).to_have_value('99')
        get('field-start').tap()
        expect(get('field-distance')).to_have_value('0')
        svg=ElementTree.fromstring(download('save'))
        assert {'quartier','terrain','adresses','terrain-marcheur','rue-approche','terrain-tremplins'}<={e.get('id') for e in svg.iter()}
        get('field-mission').select_option('2')
        assert 'mission=infestation&walk=4' in get('field-walk').get_attribute('href')
        get('find').fill('mnemique')
        expect(get('world').locator('option')).to_have_count(1)
        data=list(csv.reader(download('download').splitlines(),delimiter=';'))
        assert len(data)==2 and len(data[0])==len(data[1]) and '184' in data[1]
        get('find').fill('no_neighbourhood_3820')
        expect(get('empty')).to_be_visible()
        expect(get('download')).to_be_disabled()
        assert not faults,faults[:2]
    finally:
        page.close()

def artisan_links(browser,width,height,lang):
    """Use the URLs emitted by the register, then read the live simulation."""
    page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True)
    faults=[]
    page.on('pageerror',lambda e:faults.append(e.message))
    def serve(route):
        path=route.request.url.split('?')[0]
        if path==page_url:
            route.fulfill(path=source,content_type='text/html; charset=utf-8')
        elif path==page_url.replace('progression.html','vigies.html'):
            route.fulfill(path=source.with_name('vigies.html'),content_type='text/html; charset=utf-8')
        else:
            faults.append(path)
            route.abort()
    page.route('**/*',serve)
    try:
        page.goto(page_url+'?'+urlencode(dict(world='Thalassa Mnémique',lang=lang,map='artisans',atelier=2)))
        def href(name):
            return page.locator('#'+name).evaluate('a=>a.href')+'&engine=cpu&quality=performance'
        def step():
            return page.locator('#visit').input_value()
        stops=page.locator('#points button')
        expect(stops).to_have_count(5)
        tests=[]
        for i in range(4):
            stops.nth(i).tap()
            page.locator('#click-next').tap()
            tests.append((href('extra'),dict(panel='exhibit',inspection=i,glassFace=(i+1)%4)))
            tests.append((href('play'),dict(panel='gallery',visitCount=step(),tourDone='false')))
        stops.last.tap()
        page.locator('#visit-next').tap()
        tests.append((href('play'),dict(tourDone='true',visitCount=57,seen=15)))
        for link,wanted in tests:
            page.goto(link)
            ui=page.locator('.vigies[data-practice][data-artisans="true"]')
            expect(ui).to_have_count(1,timeout=30000)
            got=ui.evaluate('el=>({...el.dataset})')
            assert all(got.get(k)==str(v) for k,v in wanted.items()),(link,got,wanted)
            assert not page.evaluate('Object.keys(localStorage).some(k=>k.includes("artisans")||k.includes("vigies"))')
            assert not faults,faults[:2]
        print('PASS',width,lang,len(tests),'register links to playable artisan studies without writing a record')
    finally:
        page.close()

with sync_playwright() as pw:
    chrome=pw.chromium.launch(executable_path=which('chromium'))
    for profile in [(1280,800,'fr'),(844,390,'en'),(390,844,'fr'),(320,620,'en')]:
        run(chrome,*profile)
    for profile in [(390,844,'fr'),(844,390,'en')]:
        artisan_links(chrome,*profile)
    chrome.close()
    print('PASS 4 registers, nine maps, artisan workbenches, FPS walks, dials, direct workshops, steps, language, route, SVG, CSV and JSON')
