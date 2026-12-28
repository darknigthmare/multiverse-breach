"""Direct workshop links and non-destructive trials in the offline field book."""
from argparse import ArgumentParser
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit, parse_qs, urlencode
from playwright.sync_api import sync_playwright,expect

parser=ArgumentParser()
parser.add_argument('--out',type=Path)
args=parser.parse_args()
if args.out:
    args.out.mkdir(exist_ok=True,parents=True)
base='http://127.0.0.1/vigies.html'
file=Path(__file__).resolve().parents[2]/'docs/bible/vigies.html'
sea='Thalassa Mnémique'

def run(browser,w,h,lang):
    page=browser.new_page(viewport=dict(width=w,height=h),has_touch=True,reduced_motion='reduce')
    page.set_default_timeout(34000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack[:420]))
    def route(r):
        if r.request.url.split('?')[0]==base:
            r.fulfill(path=file,content_type='text/html; charset=utf-8')
        else:
            errors.append(r.request.url)
            r.abort()
    page.route('**/*',route)
    def visit(**keys):
        page.goto(base+'?'+urlencode(dict(world=sea,lang=lang,engine='cpu',sky='night',**keys)))
        assert not errors,errors[:1]
    ui=page.locator('#watch')
    def prop(name,value):
        expect(ui).to_have_attribute('data-'+name,str(value))
    def click(via):
        page.locator('#'+via).tap()
    def button(action):
        ui.locator('button[data-via="'+action+'"]:visible').first.tap()
    def query():
        return {key:values[0] for key,values in parse_qs(urlsplit(page.url).query).items()}
    def screen(s):
        assert not errors,errors[:1]
        assert page.evaluate("""() => ['body','#logbar','#watch','#optics','#workshops'].every(id=>{
          const el=document.querySelector(id); return !el.clientWidth||el.scrollWidth<=el.clientWidth+1;
        })"""),(w,s)
        if args.out:
            page.screenshot(path=args.out/(str(w)+'-'+s+'.png'))
    def saved():
        return page.evaluate('Object.entries(localStorage)')
    visit()
    prop('panel','walk')
    page.keyboard.press('ArrowUp')
    prop('actions',1)
    click('options')
    click('pass-title')
    page.locator('#work-lot').select_option('2')
    page.locator('#work-view').select_option('piece2')
    screen('choose')
    click('try-room')
    prop('panel','exhibit')
    prop('inspection',1)
    first=saved()
    assert first and len(first)==1
    assert query()['atelier']==query()['vitrine']=='2'
    screen('study')
    button('use')
    prop('panel','gallery')
    button('aim')
    prop('panel','mechanism')
    button('b')
    dials=ui.get_attribute('data-dials')
    button('aim')
    prop('seen',2)
    page.select_option('#lang','en' if lang=='fr' else 'fr')
    prop('seen',2)
    prop('dials',dials)
    assert saved()==first
    click('home')
    prop('panel','walk')
    prop('actions',1)
    assert 'atelier' not in query() and saved()==first
    visit(atelier=2,visite=34)
    prop('tour-done','true')
    prop('visit-best',34)
    click('options')
    click('pass-title')
    click('return-round')
    prop('panel','walk')
    prop('actions',1)
    visit(atelier=2,visite='plan',lanterns=1)
    prop('panel','floor')
    prop('round','lanterns')
    screen('plan')
    page.keyboard.press('b')
    prop('panel','walk')
    prop('actions',0)
    assert saved()==first
    visit(atelier=2,visite=7)
    prop('visit-count',7)
    page.reload()
    prop('visit-count',7)
    assert saved()==first
    visit(atelier=3,vitrine=1)
    prop('inspection',0)
    prop('panel','exhibit')
    screen('model')
    assert saved()==first
    assert not errors,errors[:1]
    page.close()
    print(w,h,lang,'trial links, clocks, settings and both notebooks OK',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for size in [(320,620,'fr'),(568,320,'en'),(844,390,'fr'),(1280,800,'fr')]:
        run(browser,*size)
    browser.close()
