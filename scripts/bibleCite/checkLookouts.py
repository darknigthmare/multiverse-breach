"""Play all sightings via touchscreen events on the assembled standalone guide."""
import argparse
import json
from pathlib import Path
from shutil import which
import subprocess
from playwright.sync_api import sync_playwright,expect
from struct import unpack

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
opts=parser.parse_args()
if opts.out:
    opts.out.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[2]
views=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {originalHorizons} from './src/game/originalHorizons.js';
import {observations} from './src/game/horizonSurvey.js';
console.log(JSON.stringify(Object.keys(originalHorizons).map(k=>[originalHorizons[k].key,observations(k)])));
"""],text=True,cwd=root))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    p=browser.new_page(has_touch=True,reduced_motion='reduce')
    p.set_default_timeout(4500)
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.route('**/*',lambda r:r.fulfill(path=root/'docs/bible/belvederes.html',content_type='text/html; charset=utf-8'))
    p.goto('http://127.0.0.1/belvederes.html')
    view=p.locator('.mb-survey')
    shot=view.locator('canvas')
    picker=p.locator('.hb-controls select')
    expect(p.locator('.hb-plates button')).to_have_count(24)
    def capture(name):
        if opts.out:
            p.screenshot(path=opts.out/(name+'.png'))
    def check():
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        assert not errors,errors[:2]
    def tap(x,y,n):
        shot.scroll_into_view_if_needed()
        box=shot.bounding_box()
        p.touchscreen.tap(box['x']+box['width']*x/864,box['y']+box['height']*y/288)
        expect(view).to_have_attribute('data-horizon-count',str(n))
    count=0
    for i,(tag,targets) in enumerate(views):
        width,height=[(1280,920),(390,844),(320,740),(844,390)][i%4]
        p.set_viewport_size(dict(width=width,height=height))
        picker.select_option(str(i))
        expect(view).to_have_attribute('data-horizon',tag)
        check()
        if i==0:
            shot.focus()
            p.keyboard.press('ArrowRight')
            p.keyboard.press('g')
            expect(p.locator('[data-horizon-hint]')).to_have_attribute('aria-pressed','true')
            p.keyboard.press('m')
            expect(p.locator('[data-horizon-zoom]')).to_have_attribute('aria-pressed','true')
            p.keyboard.press('m')
            p.keyboard.press('e')
            expect(view).to_have_attribute('data-horizon-count','0')
        for n,target in enumerate(targets):
            tap(target['x'],target['y'],n+1)
            count+=1
            if n==0 and i in [0,1,2,3,14,21]:
                p.evaluate('scrollTo(0,0)')
                capture('visee-'+tag)
        check()
        expect(p.locator('.survey-journal>div')).to_have_count(3)
        if i in [4,9,13,16,19,21]:
            p.evaluate('scrollTo(0,0)')
            capture('carnet-'+tag)
        if i%4==0:
            layer=['all','sky','distance','monument','quay','reflection'][i//4]
            view.locator('select').select_option(layer)
            with p.expect_download() as downloaded:
                p.locator('[data-horizon-png]').tap()
            png=downloaded.value.path().read_bytes()
            assert unpack('>II',png[16:24])==(1728,576) and len(png)>7000
        if i in [9,14]:
            p.locator('nav button').tap()
    assert count==72
    p.reload()
    expect(p.locator('.hb-title small')).to_contain_text('72 / 72')
    p.locator('[data-horizon-reset]').tap()
    expect(p.locator('.hb-title small')).to_contain_text('69 / 72')
    check()
    print('All 72 observations, six exports, 24 notes triplets, reload and reset OK')
    browser.close()
