"""Exercise the stand, track, controls, ghost, storage and return links in Chromium."""
from argparse import ArgumentParser
from json import loads
from pathlib import Path
from shutil import which
from urllib.parse import parse_qs, urlsplit
from zipfile import ZipFile

from playwright.sync_api import sync_playwright, expect

parser = ArgumentParser(description=__doc__)
parser.add_argument('--out', type=Path)
config = parser.parse_args()
if config.out:
    config.out.mkdir(parents=True, exist_ok=True)
root = Path(__file__).resolve().parents[2] / 'docs/bible'
base = 'http://127.0.0.1/tournee.html'
errors = []


def local(route):
    if route.request.url.split('?')[0] != base:
        errors.append(route.request.url)
        route.abort()
        return
    route.fulfill(path=root/'tournee.html', content_type='text/html; charset=utf-8')


def take(page, name, width):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    if config.out:
        page.screenshot(path=config.out / f'balcons-{name}-{width}.png')


def record(page, button):
    with page.expect_download() as download:
        page.locator(f'[data-bal-run="{button}"]').click()
    return download.value.path().read_bytes()


def exercise(browser, width, height, proof):
    p = browser.new_page(viewport=dict(width=width, height=height), has_touch=True, reduced_motion='reduce')
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.route('**/*', local)
    # The simulation caps catch-up at 100 ms. Accelerate only the browser's
    # frame timestamps so a replay still drives every tick through the loop.
    p.add_init_script("""{
      const native=window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame=cb=>native(t=>cb(t*6));
    }""")
    p.goto(base+'?world=Thalassa%20Mn%C3%A9mique&camera=2d&driver=neris_vale&color=2887c6'
           '&sky=dusk&lang=fr&suit=cross&rig=12-04-3&quality=performance')
    run = p.locator('#ride')

    def phase(value):
        expect(run).to_have_attribute('data-phase', value, timeout=120000)

    def act(key):
        p.locator(f'[data-bal-run="{key}"]').tap()

    phase('ready')
    expect(run).to_have_attribute('data-view', '2d')
    expect(run.locator('[data-bal="flat"]')).to_be_visible()
    take(p, 'depart', width)
    act('post')
    expect(run.locator('[data-bal="challenge"]')).to_contain_text('9/9')
    act('go')
    phase('drive')
    p.wait_for_function("Number(document.querySelector('#ride').dataset.frame)>20")
    take(p, 'quai', width)
    p.locator('#pit').tap()
    phase('pause')
    at = run.get_attribute('data-frame')
    expect(p.locator('#world option')).to_have_count(525)
    expect(p.locator('#driver option')).to_have_count(81)
    expect(p.locator('#code')).to_have_text('12-04-3')
    expect(p.locator('#color')).to_have_value('#2887c6')
    assert p.locator('#garage').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
    take(p, 'stand', width)
    p.fill('#find', 'nom absent de la liste')
    expect(p.locator('#apply')).to_be_disabled()
    p.fill('#find', 'mnemique')
    expect(p.locator('#world option')).to_have_count(1)
    p.select_option('#lang', 'en')
    p.select_option('#driver', 'nyra_vale')
    p.locator('#cancel').tap()
    phase('pause')
    assert run.get_attribute('data-frame') == at
    expect(p.locator('html')).to_have_attribute('lang', 'fr')
    if width == 320:
        assert record(p, 'photo').startswith(b'\x89PNG\r\n\x1a\n')
        act('go')
        phase('finish')
        expect(run).to_have_attribute('data-hits', '3')
        lap = loads(record(p, 'share'))
        assert set(lap) == {'id', 'keys', 'format'} and lap['format'] == 'balcons-v1'
        state = p.evaluate('Object.entries(localStorage)')
        assert len(state) == 1 and state[0][0].startswith('bible.multiverse-balcons-v1.')
        p.reload()
        phase('ready')
        expect(run.locator('[data-bal="best"]')).to_contain_text('3/9')
        p.locator('[data-bal="file"]').set_input_files(dict(name='defi.json', mimeType='application/json', buffer=proof))
        expect(run.locator('[data-bal="challenge"]')).to_contain_text('9/9')
        act('replay')
        phase('finish')
        expect(run).to_have_attribute('data-hits', '9')
        expect(run).to_have_attribute('data-stamps', '0')
        assert state == p.evaluate('Object.entries(localStorage)')
        take(p, 'defi', width)
    p.locator('#pit').tap()
    p.fill('#find', 'neon requ')
    expect(p.locator('#world')).to_have_value('Neon Requiem')
    p.select_option('#lang', 'en')
    p.select_option('#driver', 'nyra_vale')
    p.select_option('#helm', '4')
    p.select_option('#pack', '10')
    p.select_option('#tool', '7')
    p.uncheck('#quarters')
    p.uncheck('#coachwork')
    p.uncheck('#weather')
    p.check('#still')
    p.select_option('#sky', 'night')
    expect(p.locator('#code')).to_have_text('05-11-8')
    href = parse_qs(urlsplit(p.locator('#works').get_attribute('href')).query)
    assert href['rig'] == ['05-11-8'] and href['driver'] == ['nyra_vale']
    p.locator('#apply').tap()
    phase('ready')
    expect(p.locator('html')).to_have_attribute('lang', 'en')
    expect(p.locator('html')).to_have_attribute('data-game-quarters', '0')
    expect(p.locator('html')).to_have_attribute('data-game-coachwork', '0')
    expect(run.locator('[data-bal="venue"]')).to_have_text('Neon Requiem')
    assert parse_qs(urlsplit(p.url).query) == href
    p.reload()
    p.locator('#pit').tap()
    expect(p.locator('#code')).to_have_text('05-11-8')
    p.keyboard.press('Escape')
    expect(p.locator('#garage')).not_to_be_visible()
    assert not errors, errors[:4]
    p.close()
    print(width, 'grid, controls, pit, resume and reload OK', flush=True)


with ZipFile(root/'terrasses/timbres.zip') as archive:
    assert archive.testzip() is None and len(archive.namelist()) == 1052
    thalassa = archive.read(next(n for n in archive.namelist() if n.endswith('-thalassa-mnemique-timbres.json')))

with sync_playwright() as pw:
    chrome = pw.chromium.launch(executable_path=which('chromium'))
    for size in [(1280,790), (844,390), (390,844), (320,620)]:
        exercise(chrome, *size, thalassa)
    chrome.close()
