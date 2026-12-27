"""Training from the game's briefing and from the offline bestiary."""
import argparse
from pathlib import Path
from shutil import which
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect

arg=argparse.ArgumentParser(description=__doc__)
arg.add_argument('--url')
arg.add_argument('--output',type=Path)
opts=arg.parse_args()
if opts.output:opts.output.mkdir(exist_ok=True,parents=True)
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for width,height,lang in [(1280,920,'fr'),(844,390,'en'),(390,844,'fr'),(320,688,'en')]:
        page=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,
                              reduced_motion='reduce' if width<400 else 'no-preference')
        page.set_default_timeout(12000)
        errors=[]
        def report(error):
            errors.append(error.stack)
            print('Scene error',error.stack[:340],flush=True)
        page.on('pageerror',report)
        requests=[]
        if opts.url:
            source='briefing'
            page.route('**/*',lambda r:r.continue_() if urlparse(r.request.url).hostname in ['localhost','127.0.0.1'] else r.abort())
            page.goto(opts.url.rstrip('/')+'/scripts/fixtures/city-extinction.html?mode=fps&catalog=full&lang='+lang,wait_until='domcontentloaded')
            page.locator('select.nexus-select[aria-label*="ignature"]').first.select_option('neris_vale')
            page.locator('.ed-open').tap()
        else:
            source='manuel'
            def serve(route):
                if urlparse(route.request.url).path=='/bestiary.html':
                    route.fulfill(path=root/'docs/bible/bestiaire.html',content_type='text/html; charset=utf-8')
                else:
                    requests.append(route.request.url)
                    route.abort()
            page.route('**/*',serve)
            page.goto('http://127.0.0.1/bestiary.html?world=Thalassa%20Mn%C3%A9mique&lang='+lang)
        panel=page.locator('.ed-range')
        def check(value):
            expect(panel).to_have_attribute('data-state',value)
            assert not errors,errors[:1]
            sizes=panel.evaluate('e=>[e.scrollWidth-e.clientWidth,document.documentElement.scrollWidth-innerWidth]')
            assert max(sizes)<=1,sizes
        def grab(tag):
            if opts.output:panel.screenshot(path=opts.output/(source+'-'+str(width)+'-'+tag+'.png'))
        check('ready')
        expect(panel.locator('select option')).to_have_count(9)
        page.wait_for_timeout(275)
        grab('entree')
        panel.locator('[data-go]').tap()
        check('dodge')
        page.evaluate("window.dispatchEvent(new Event('blur'))")
        check('pause')
        before=panel.locator('.ed-banner').inner_text()
        page.wait_for_timeout(185)
        assert before==panel.locator('.ed-banner').inner_text()
        page.keyboard.press('p')
        check('result')
        assert panel.get_attribute('data-pass')=='hit'
        grab('impact')
        panel.locator('[data-reset]').click()
        check('ready')
        panel.locator('select').select_option('drain')
        expect(panel).to_have_attribute('data-practice','drain')
        expect(panel).to_have_attribute('data-danger','true')
        check('ready')
        panel.focus()
        page.keyboard.down('ArrowDown')
        check('dodge')
        expect(panel).to_have_attribute('data-danger','false')
        page.keyboard.up('ArrowDown')
        check('counter')
        panel.locator('[data-move=fire]').tap()
        check('result')
        assert panel.get_attribute('data-pass')=='clear'
        grab('riposte')
        assert panel.locator('.ed-count').inner_text().strip()=='1 / 9'
        panel.locator('.ed-tabs button').last.tap()
        check('ready')
        expect(panel).to_have_attribute('data-level','veteran')
        assert panel.locator('.ed-count').inner_text().strip()=='0 / 9'
        panel.locator('select').select_option('extraction')
        expect(panel).to_have_attribute('data-danger','true')
        grab('couronne')
        if opts.url:
            page.keyboard.press('Escape')
            expect(panel).to_have_count(0)
            assert page.evaluate('window.__sceneQA.state().phase')=='ready'
            page.locator('.ed-open').click()
            check('ready')
            assert panel.locator('.ed-count').inner_text().strip()=='1 / 9'
            panel.locator('.ed-exit').click()
            expect(panel).to_have_count(0)
        else:
            assert not requests,requests[:2]
        print(source,width,lang,'pause, damage, dodge, counter, records and exit OK',flush=True)
        page.close()
    browser.close()
