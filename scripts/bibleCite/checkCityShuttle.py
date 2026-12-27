"""Exercise the same shuttle in the offline atlas, without a campaign save."""
import argparse
from json import loads
from pathlib import Path
from shutil import which

from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
args=parser.parse_args()
if args.out:args.out.mkdir(parents=True,exist_ok=True)
base='http://127.0.0.1/cite.html'
errors=[]
def local(route):
    if route.request.url.split('?')[0]==base:
        route.fulfill(path=root/'docs/bible/cite.html',content_type='text/html; charset=utf-8')
    else:
        errors.append(route.request.url)
        route.abort()

def exercise(browser,w,h):
    p=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
    p.route('**/*',local)
    p.on('pageerror',lambda e: errors.append(e.stack[:420]))
    p.goto(base+'?line=1&hour=18:30#universe-thalassa-mn-mique')
    ui=p.locator('#line-book')
    stage=p.locator('#line-stage')
    expect(p.locator('#line-name')).to_have_text('Le Bathyphone')
    expect(p.locator('#line-marks button')).to_have_count(6)
    expect(stage).to_have_attribute('data-stop','D')
    assert ui.evaluate('b=>b.scrollWidth<=b.clientWidth+1')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    p.locator('#line-full').tap()
    expect(stage).to_have_attribute('data-stop','A')
    p.locator('#line-pause').tap()
    expect(stage).to_have_attribute('data-state','paused')
    if args.out:
        ui.screenshot(path=args.out/f'visite-{w}.png')
    before=stage.evaluate('el=>el.toDataURL()')
    p.wait_for_timeout(130)
    assert before==stage.evaluate('el=>el.toDataURL()')
    p.locator('#line-pause').click()
    expect(stage).to_have_attribute('data-state','riding')
    if w==1280:
        for code in ('B','P1','P2','P3','D'):
            expect(stage).to_have_attribute('data-stop',code,timeout=40000)
        expect(stage).to_have_attribute('data-state','arrived',timeout=20000)
    p.locator('#open').click()
    expect(stage).to_have_attribute('data-state','arrived')
    p.locator('#line-marks [value=P2]').tap()
    expect(stage).to_have_attribute('data-stop','P2')
    expect(stage).to_have_attribute('data-state','arrived',timeout=30000)
    assert 'interrompu' not in p.locator('#line-reading').inner_text()
    for button,label in [('line-frame','navette.png'),('line-stops','arrets.png'),('line-desc','ligne.json')]:
        with p.expect_download(timeout=20000) as waiting:
            p.locator('#'+button).click()
        item=waiting.value
        assert item.suggested_filename=='universe-thalassa-mn-mique-'+label,item.suggested_filename
        if label.endswith('.json'):
            sheet=loads(item.path().read_bytes())
            assert sheet['columns']==['A','B','P1','P2','P3','D']
            assert sheet['cell']==[288,256] and sheet['anchor']==[128,196]
            continue
        with Image.open(item.path()) as image:
            if label=='navette.png':
                assert image.size==((1000,500) if w>560 else (540,376))
                continue
            assert image.size==(1728,1024)
            cells=set()
            for u in range(6):
                for v in range(4):
                    c=image.crop((288*u,256*v,288*(u+1),256*(v+1)))
                    x,y,r,b=c.getchannel('A').getbbox()
                    assert min(x,y,288-r,256-b)>12
                    cells.add(c.tobytes())
            assert len(cells)==24
    p.locator('#line-full').click()
    p.evaluate("location.hash='universe-ado'")
    expect(stage).to_have_attribute('data-state','arrived')
    expect(stage).to_have_attribute('data-stop','D')
    assert p.locator('#line-name').inner_text()!='Le Bathyphone'
    p.close()
    print(w,h,'PASS · two districts, tour, direct trip, pause, gate and exports')

with sync_playwright() as pw:
    chrome=pw.chromium.launch(executable_path=which('chromium'))
    for width,height in [(1280,844),(844,390),(390,844),(320,640)]:exercise(chrome,width,height)
    chrome.close()
    assert not errors,errors[:5]
