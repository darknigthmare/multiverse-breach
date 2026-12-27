"""Exercise the stand-alone workshop, layered PNG export and GLB variants in Chromium."""
from argparse import ArgumentParser
from io import BytesIO
from json import loads
from pathlib import Path
from shutil import which
from struct import unpack_from
from urllib.parse import urlsplit, parse_qs
from zipfile import ZipFile

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright, expect

parser = ArgumentParser(description=__doc__)
parser.add_argument('--out', type=Path)
config = parser.parse_args()
if config.out:
    config.out.mkdir(parents=True, exist_ok=True)
page_file = Path(__file__).resolve().parents[2] / 'docs/bible/carrosseries.html'
base = 'http://127.0.0.1/carrosseries.html'
failures = []


def local(route):
    if route.request.url.split('?')[0] != base:
        failures.append(route.request.url)
        route.abort()
        return
    route.fulfill(path=page_file, content_type='text/html; charset=utf-8')


def take(page, button):
    with page.expect_download(timeout=90000) as event:
        page.locator('#' + button).click()
    return event.value.path().read_bytes()


def png(data):
    image = Image.open(BytesIO(data))
    assert image.format == 'PNG' and image.mode == 'RGBA'
    return image


def check_glb(raw, hero):
    magic, version, length, size, kind = unpack_from('<5I', raw)
    assert magic == 0x46546C67 and length == len(raw) and version == 2 and kind == 0x4E4F534A
    data = loads(raw[20:20+size])
    assert data['extras']['heroId'] == hero
    assert len(data['extensions']['KHR_materials_variants']['variants']) == 3
    assert any(node['name'] == 'pilotSeat' for node in data['nodes'])
    return data


def check_kit(kit, body, strip, size):
    with ZipFile(BytesIO(kit)) as archive:
        assert archive.testzip() is None and len(archive.namelist()) == 20
        spec = loads(archive.read('index.json'))
        assert spec['id'] == 'neris_vale' and spec['action'] == 6 and spec['rig'] == '12-04-3'
        assert spec['cell'] == [size, size] and len(spec['columns']) == 8
        assert archive.read(spec['file']) == body
        for key in spec['maps']:
            assert png(archive.read(key)).size == (size*8, size)
        view = png(archive.read('vue.png'))
        assert view.tobytes() == strip.tobytes()
        assembly = Image.new('RGBA', view.size)
        for key, row in spec['actions'][6]['layers']:
            part = png(archive.read(key)).crop((0, row*size, size*8, (row+1)*size))
            assembly.alpha_composite(part)
        for colour in ['black', 'white']:
            pad = Image.new('RGBA', view.size, colour)
            diff = ImageChops.difference(Image.alpha_composite(pad, assembly), Image.alpha_composite(pad, view))
            assert max(high for low, high in diff.getextrema()) <= 4


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    for width, height in [(1280,790), (844,390), (390,844), (320,620)]:
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True, reduced_motion='reduce')
        page.on('pageerror', lambda e: failures.append(str(e)))
        page.route('**/*', local)
        page.goto(base + '?driver=neris_vale&lang=en&suit=cross&sky=dusk&pose=6&rig=12-04-3')
        expect(page.locator('#driver option')).to_have_count(81)
        expect(page.locator('#compass button')).to_have_count(8)
        expect(page.locator('#signature')).to_have_text('Bathyscaphe eye')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if config.out:
            page.screenshot(full_page=True, path=config.out / f'coach-{width}.png')
        if width in (320, 1280):
            size = 256 if width == 320 else 384
            page.select_option('#size', str(size))
            assert png(take(page, 'still')).size == (512, 512)
            strip = png(take(page, 'sheet'))
            assert strip.size == (size*8, size)
            model = take(page, 'glb')
            assert check_glb(model, 'neris_vale')['extras']['signal'] == -1
            check_kit(take(page, 'kit'), model, strip, size)
        page.select_option('#driver', 'rei_kagetsu')
        page.select_option('#lang', 'fr')
        page.select_option('#action', '5')
        page.locator('#next').tap()
        expect(page.locator('#heading')).to_have_text('45°')
        page.locator('#view').press('ArrowRight')
        expect(page.locator('#heading')).to_have_text('52,5°')
        page.select_option('#layer', 'normal')
        page.locator('#color').fill('#26dfbf')
        page.reload()
        expect(page.locator('#driver')).to_have_value('rei_kagetsu')
        expect(page.locator('#layer')).to_have_value('normal')
        expect(page.locator('#color')).to_have_value('#26dfbf')
        target = parse_qs(urlsplit(page.locator('#home').get_attribute('href')).query)
        assert target['driver'] == ['rei_kagetsu'] and target['suit'] == ['cross']
        if width == 1280:
            with ZipFile(BytesIO(take(page, 'fleet'))) as fleet:
                assert fleet.testzip() is None and len(fleet.namelist()) == 83
                for item in loads(fleet.read('index.json')):
                    check_glb(fleet.read(item['file']), item['id'])
        page.locator('#fleet').click()
        page.locator('#cancel').click()
        expect(page.locator('#status')).to_have_text('Export annulé.')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert not failures, failures
        page.close()
        print(width, 'navigation, rotation and exports OK')
    browser.close()
