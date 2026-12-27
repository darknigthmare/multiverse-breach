"""Verify the assembled offline equipment guide, including real transparent downloads."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import argparse
import struct
import tempfile

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium',default='/usr/bin/chromium')
parser.add_argument('--output',type=Path)
opts=parser.parse_args()
root=Path(__file__).resolve().parents[2]/'docs/bible'
if opts.output:
    opts.output.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw,tempfile.TemporaryDirectory() as temp:
    browser=pw.chromium.launch(executable_path=opts.chromium)
    for width in [1280,844,390,320]:
        errors=[]
        p=browser.new_page(viewport={'width':width,'height':942},has_touch=True,
                           reduced_motion='reduce' if width==320 else 'no-preference')
        p.set_default_timeout(10000)
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.route('**/*',lambda r:r.fulfill(path=root/'passeurs.html',content_type='text/html; charset=utf-8'))
        p.goto('http://127.0.0.1/passeurs.html#neris_vale')
        assert not errors,errors[:3]
        expect(p.locator('#book')).to_have_attribute('href','costumes.html#neris_vale')
        assert p.locator('#pick option').count()==1912
        assert p.locator('#world option').count()==526
        def layout():
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
            assert p.evaluate("""Array.from(document.querySelectorAll('button,select,input')).filter(el=>el.offsetWidth)
                .every(e=>e.getBoundingClientRect().right<=innerWidth)""")
        layout()
        p.locator('#collection').select_option('oc')
        assert p.locator('#pick option').count()==81
        p.locator('#q').fill('zzzz-test-none')
        expect(p.locator('#zero')).to_be_visible()
        p.locator('#reset').tap()
        p.locator('#q').fill('Neris')
        assert p.locator('#pick option').count()>0
        p.locator('#reset').tap()
        p.locator('#next').tap()
        assert p.locator('#book').get_attribute('href')!='costumes.html#neris_vale'
        p.locator('#prev').tap()
        expect(p.locator('#record')).to_have_attribute('href','costumes.html#neris_vale')
        p.locator('#pose').select_option('4')
        def view():
            return p.locator('article canvas').first.evaluate('c=>c.toDataURL()')
        before=view()
        p.locator('#colour').select_option('2')
        assert before!=view()
        if width==320:
            expect(p.locator('#play')).to_be_hidden()
        else:
            p.locator('#play').tap()
            p.wait_for_function('previous=>document.querySelector("canvas").toDataURL()!==previous',arg=view())
            p.locator('#play').tap()
        p.locator('#frame').evaluate("e=>{e.value=4;e.dispatchEvent(new Event('input'))}")
        layout()
        if opts.output:
            p.evaluate('scrollTo(0,0)')
            p.screenshot(path=opts.output/f'atelier-{width}.png',full_page=True)
        for k,layer in enumerate(['mask','frame','tool','wake','all','pilot']):
            p.locator('#layer').select_option(layer)
            assert p.locator('#pose').is_disabled()==(layer=='pilot')
            if layer=='pilot':
                assert p.locator('#pilotAction option').count()==9
                states=set()
                for action in range(9):
                    p.locator('#pilotAction').select_option(str(action))
                    states.add(view())
                assert len(states)==9
                arms=set()
                for part in ('seat','helmet','grip','all'):
                    p.locator('#pilotLayer').select_option(part)
                    arms.add(view())
                assert len(arms)==4
                assert 'driver=neris_vale' in p.locator('#lesson').get_attribute('href')
            layout()
            if width==1280 or layer=='pilot':
                with p.expect_download() as save:
                    p.locator('article button').nth(k%2).tap()
                item=save.value
                assert layer in item.suggested_filename
                target=Path(temp)/item.suggested_filename
                item.save_as(target)
                data=target.read_bytes()
                assert struct.unpack('>II',data[16:24])==((1408,1476) if layer=='pilot' else (1792,1600))
                assert data[25]==6 and len(data)>10000
        assert not errors,errors[:3]
        p.goto(p.url.split('#')[0]+'?pilot#neris_vale')
        expect(p.locator('#pilotControls')).to_be_visible()
        assert not errors,errors[:3]
        print(width,'links, filters, motion, six layers, transparent exports OK',flush=True)
        p.close()
    browser.close()
