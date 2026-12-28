"""Exercise the stand-alone gauntlet workshop, PNG layers and moving GLBs in Chromium."""
from argparse import ArgumentParser
from io import BytesIO
from json import loads
from pathlib import Path
from shutil import which
from struct import unpack_from
from urllib.parse import urlsplit, parse_qs
from zipfile import ZipFile

from PIL import Image
from playwright.sync_api import sync_playwright, expect

parser = ArgumentParser(description=__doc__)
parser.add_argument('--out', type=Path)
config = parser.parse_args()
if config.out:
    config.out.mkdir(parents=True, exist_ok=True)
page_file = Path(__file__).resolve().parents[2] / 'docs/bible/gantelets.html'
base = 'http://127.0.0.1/gantelets.html'
failures = []


def local(route):
    if route.request.url.split('?')[0] == 'http://127.0.0.1/patrons.html':
        route.fulfill(path=page_file.with_name('patrons.html'), content_type='text/html; charset=utf-8')
        return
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


def check_glb(raw, hero, pin=False):
    magic, version, length, size, kind = unpack_from('<5I', raw)
    assert magic == 0x46546C67 and length == len(raw) and version == 2 and kind == 0x4E4F534A
    data = loads(raw[20:20+size])
    assert data['extras']['heroId'] == hero
    assert len(data['meshes']) == (1 if pin else 22)
    assert len(data.get('animations', [])) == (0 if pin else 5)
    assert len(data['images']) == 2
    assert data['extras']['part'] == ('insignia' if pin else 'gauntlet')
    return data, 28 + size


def check_kit(kit, body, still, motion=False):
    with ZipFile(BytesIO(kit)) as archive:
        assert archive.testzip() is None
        assert len(archive.namelist()) == (14 if motion else 23)
        spec = loads(archive.read('pose.json'))
        assert spec['heroId'] == 'neris_vale' and spec['rig'] == '12-04-3'
        assert spec['cell'] == [320, 280] and spec['phase'] == 'reload' and spec['frame'] == 3
        assert spec['columns'] == (8 if motion else 1)
        assert len(spec['rows']) == (5 if motion else 1)
        assert len(spec['layers']) == 8 and len(spec['views']) == (1 if motion else 10)
        assert archive.read('gantelet.glb') == body
        doc, base_offset = check_glb(body, 'neris_vale')
        for image in doc['images']:
            region = doc['bufferViews'][image['bufferView']]
            offset = base_offset + region.get('byteOffset', 0)
            embedded = body[offset:offset+region['byteLength']]
            assert embedded == archive.read('grain-' + image['name'] + '.png')
        view = png(archive.read('lit.png'))
        assert view.size == ((2560, 1400) if motion else (320, 280))
        assert view.tobytes() == still.tobytes()
        assembly = Image.new('RGBA', view.size)
        for key in spec['views']:
            assert png(archive.read(key + '.png')).size == view.size
        for key in spec['layers']:
            part = png(archive.read(key + '.png'))
            assert part.size == view.size
            assembly.alpha_composite(part)
        assert assembly.tobytes() == view.tobytes()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    for width, height in [(1280,790), (844,390), (390,844), (320,620)]:
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True, reduced_motion='reduce')
        page.on('pageerror', lambda e: failures.append(str(e)))
        page.route('**/*', local)
        page.goto(base + '?driver=neris_vale&lang=en&suit=cross&sky=dusk&phase=reload&frame=3&angle=2&rig=12-04-3&aa=0')
        expect(page.locator('#member option')).to_have_count(81)
        expect(page.locator('#style option')).to_have_count(12)
        expect(page.locator('#plate option')).to_have_count(18)
        expect(page.locator('#f3')).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('#turns')).to_be_disabled()
        expect(page.locator('#code')).to_have_text('12-04-3')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if config.out:
            page.screenshot(full_page=True, path=config.out / f'gants-{width}.png')
        if width == 1280:
            still = png(take(page, 'still'))
            glb = take(page, 'glb')
            check_kit(take(page, 'layers'), glb, still)
            strip = png(take(page, 'poses'))
            assert strip.crop((960, 840, 1280, 1120)).tobytes() == still.tobytes()
            check_kit(take(page, 'motion'), glb, strip, True)
        page.locator('#bench').tap()
        expect(page.locator('#angle')).to_have_text('090°')
        page.locator('#view').press('ArrowLeft')
        expect(page.locator('#angle')).to_have_text('045°')
        page.locator('#right').tap()
        if width == 320:
            assert png(take(page, 'turns')).size == (1280, 560)
        page.locator('#insignia').tap()
        expect(page.locator('#heading')).to_have_text('Memory nautilus')
        expect(page.locator('#plate option')).to_have_count(12)
        expect(page.locator('#style')).to_be_disabled()
        page.select_option('#lang', 'fr')
        expect(page.locator('#heading')).to_have_text('Nautile de mémoire')
        if width == 390:
            check_glb(take(page, 'glb'), 'neris_vale', True)
            page.select_option('#lot', 'insignes')
            with ZipFile(BytesIO(take(page, 'crate'))) as archive:
                assert len([n for n in archive.namelist() if n.endswith('.glb')]) == 24
                assert archive.testzip() is None
        page.locator('#fps').tap()
        page.locator('#parts summary').tap()
        page.select_option('#rig0', '5')
        page.select_option('#rig2', '4')
        expect(page.locator('#code')).to_have_text('06-04-5')
        link = page.locator('#share').get_attribute('href')
        assert parse_qs(urlsplit(link).query)['rig'] == ['06-04-5']
        page.select_option('#plate', 'loader')
        page.locator('#f0').tap()
        expect(page.locator('#empty')).to_be_visible()
        expect(page.locator('#still')).to_be_disabled()
        page.locator('#f4').tap()
        expect(page.locator('#empty')).to_be_hidden()
        page.locator('#reset').tap()
        expect(page.locator('#code')).to_have_text('07-09-6')
        page.locator('#find').fill('zz-unavailable-000')
        expect(page.locator('#member')).to_be_disabled()
        page.locator('#find').fill('meridien creux')
        expect(page.locator('#member option')).to_have_count(3)
        page.evaluate("document.getElementById('motion').click(); document.getElementById('cancel').click()")
        expect(page.locator('#status')).to_have_text('Export annulé')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if width in (320, 1280):
            page.goto(base + '?driver=neris_vale&lang=fr&suit=cross&sky=dusk&phase=reload&frame=3&rig=12-04-3&aa=0&ink=f60757&cloth=08131b')
            page.locator('#patterns').tap()
            expect(page.locator('#rig')).to_have_value('12-04-3')
            expect(page.locator('#dye option:checked')).to_have_text('Gantelet')
            expect(page.locator('#pose')).to_have_value('3')
            expect(page.locator('#tick')).to_have_value('3')
            page.locator('#glove-link').tap()
            expect(page.locator('#primary')).to_have_value('#f60757')
            expect(page.locator('#secondary')).to_have_value('#08131b')
            expect(page.locator('#f3')).to_have_attribute('aria-pressed', 'true')
            page.locator('#patterns').tap()
            page.select_option('#dye', '2')
            page.select_option('#pose', '1')
            page.locator('#glove-link').tap()
            expect(page.locator('#primary')).to_have_value('#ff5547')
            expect(page.locator('#secondary')).to_have_value('#4b142a')
            expect(page.locator('#phase')).to_have_value('attack')
            expect(page.locator('#sky')).to_have_value('dusk')
            page.locator('#patterns').tap()
            expect(page.locator('#dye')).to_have_value('2')
            page.locator('#reset').tap()
            expect(page.locator('#dye')).to_have_value('0')
            assert 'ink=' not in page.locator('#glove-link').get_attribute('href')
        page.close()
    browser.close()
assert not failures, failures
print('Gantelets · 4 formats, deux langues, 40 poses, 8 calques et modèles GLB')
