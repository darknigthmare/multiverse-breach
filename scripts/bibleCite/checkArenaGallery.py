"""Exercise the local FPS comparison page at four viewport sizes."""
from argparse import ArgumentParser
import json
from pathlib import Path
from shutil import which
from urllib.parse import urlparse, parse_qs

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[2] / 'docs/bible/terrasses/arene'


def check_view(browser, data, size, folder):
    w, h = size
    page = browser.new_page(viewport={'width': w, 'height': h}, has_touch=True)
    problems = []
    page.on('pageerror', lambda e: problems.append(str(e)))
    page.on('requestfailed', lambda r: problems.append(r.url) if r.failure != 'net::ERR_ABORTED' else None)
    page.set_default_timeout(10000)
    def local(route):
        path = urlparse(route.request.url).path
        file = (ROOT/path.lstrip('/')).resolve()
        if file.parent == ROOT and file.is_file():
            route.fulfill(path=file)
        else:
            route.abort()
    page.route('**/*', local)
    page.goto('http://127.0.0.1/index.html?vue=tide-night&mode=both')
    bank = page.locator('#place')
    assert bank.input_value() == 'tide-night'
    assert page.get_by_role('button', name='Moteurs').get_attribute('aria-pressed') == 'true'
    assert page.locator('#district').inner_text() == 'Thalassa Mnémique'
    if folder:
        page.screenshot(full_page=True, path=folder/f'arene-{w}.png')
    page.locator('#prev').click()
    assert bank.input_value() == 'tide-day'
    page.locator('#next').tap()
    assert bank.input_value() == 'tide-night'
    page.locator('#wide').tap()
    page.locator('#focus').wait_for()
    page.locator('#focus-next').tap()
    assert bank.input_value() == 'bank-dusk'
    page.locator('#focus-prev').tap()
    page.evaluate("Promise.all(Array.from(document.images,im=>im.decode()))")
    if folder:
        page.screenshot(path=folder/f'arene-grand-{w}.png')
    box = page.locator('#glass').bounding_box()
    assert box['x']>=0 and box['x']+box['width']<=w+1 and box['y']>=0 and box['y']+box['height']<=h+1,box
    assert abs(box['width']/box['height']-840/430)<.002,box
    x,y = box['x'],box['y']+box['height']*.36
    page.mouse.move(x+box['width']*.95,y)
    page.mouse.down()
    page.mouse.move(x+box['width']*.18,y,steps=4)
    page.mouse.up()
    assert 17 <= int(page.locator('#cut').input_value()) <= 19
    if w >= 800:
        page.keyboard.press('Escape')
    else:
        page.locator('#focus-close').tap()
    page.locator('#frame #glass').wait_for()
    assert page.locator('#wide').evaluate('el=>el===document.activeElement')
    page.locator('[data-cut="50"]').tap()
    page.locator('#cut').press('ArrowRight')
    assert page.locator('#cut').input_value() == '51'
    for mode in ['cpu', 'gl', 'both']:
        page.locator('[data-pair="'+mode+'"]').tap()
        for row in data['photographs']['shots']:
            key = row['key']+'-'+row['sky']
            bank.select_option(key)
            status = page.evaluate("""async() => {
              const images=Array.from(document.querySelectorAll('#glass img'));
              await Promise.all(images.map(im=>im.decode()));
              return [document.documentElement.scrollWidth,
                document.querySelector('#district').textContent,
                document.querySelector('#addresses').href,
                ...images.map(im=>[im.src.split('/').pop(),im.naturalWidth,im.naturalHeight])];
            }""")
            scroll,name,link,right,left = status
            assert name == row['world']
            query = parse_qs(urlparse(link).query)
            assert query['world']==[name] and query['sky']==[row['sky']] and query['lot']==['1']
            assert scroll <= w+1,(w,scroll,key)
            assert left == [key+('-cpu.png' if mode=='both' else '-'+mode+'-old.png'),840,430]
            assert right == [key+('-gl.png' if mode=='both' else '-'+mode+'.png'),840,430]
    page.locator('#next').click()
    assert bank.input_value() == 'nexus-dawn'
    page.locator('#prev').click()
    assert bank.input_value() == 'barque-dawn'
    assert not problems, problems
    page.close()
    print(w,h,'30 pairs',flush=True)


if __name__ == '__main__':
    args=ArgumentParser(description=__doc__)
    args.add_argument('--out',type=Path)
    opt=args.parse_args()
    if opt.out:
        opt.out.mkdir(exist_ok=True,parents=True)
    report=json.loads((ROOT/'rapport.json').read_text(encoding='utf-8'))
    with sync_playwright() as sync:
        b=sync.chromium.launch(executable_path=which('chromium'))
        for size in [(1280,920),(390,844),(844,390),(320,620)]:
            check_view(b,report,size,opt.out)
        b.close()
