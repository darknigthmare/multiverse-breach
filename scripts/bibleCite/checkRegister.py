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

with sync_playwright() as pw:
    chrome=pw.chromium.launch(executable_path=which('chromium'))
    for profile in [(1280,800,'fr'),(844,390,'en'),(390,844,'fr'),(320,620,'en')]:
        run(chrome,*profile)
    chrome.close()
    print('PASS 4 registers, eight maps, FPS walks, dials, direct workshops, steps, language, route, SVG, CSV and JSON')
