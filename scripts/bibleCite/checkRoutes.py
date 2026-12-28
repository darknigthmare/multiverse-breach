"""Exercise the travel selector and return links using only local Bible files."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit, parse_qs, unquote
from shutil import which
from playwright.sync_api import sync_playwright,expect

args=argparse.ArgumentParser(description=__doc__)
args.add_argument('--out',type=Path)
args.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]/'docs/bible')
args.add_argument('--all',action='store_true',help='Render all 525 destinations and both suits of each pilot.')
opt=args.parse_args()
root=opt.root.resolve()
if opt.out:
    opt.out.mkdir(exist_ok=True,parents=True)
base='http://127.0.0.1/'
errors=[]

def serve(route):
    url=route.request.url
    path=(root/unquote(urlsplit(url).path[1:])).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        errors.append('Unexpected resource '+url)
        route.abort()

def checks(page):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),page.url
    assert not errors,errors[:3]

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for width,height in [(1280,790),(844,390),(390,844),(320,620)]:
        p=browser.new_page(viewport=dict(width=width,height=height),has_touch=True,reduced_motion='reduce')
        p.set_default_timeout(12000)
        p.route('**/*',serve)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(base+'index.html#escale')
        def item(key):
            return p.locator('#route-'+key)
        def value(key):
            return item(key).input_value()
        def screen(name):
            if opt.out:
                p.locator('#escale').screenshot(path=opt.out/f'{name}-{width}.png')
        expect(item('world').locator('option')).to_have_count(525)
        expect(item('driver').locator('option')).to_have_count(81)
        checks(p)
        screen('depart')
        if width==1280 and opt.all:
            result=p.evaluate("""() => {
              const get=id=>document.getElementById('route-'+id);
              const list=get('world'),pilot=get('driver'),suit=get('suit'),canvas=get('view');
              const b=document.createElement('canvas');b.width=44;b.height=24;
              const c=b.getContext('2d');
              const sample=()=>{
                c.drawImage(canvas,0,0,44,24);
                return b.toDataURL();
              };
              function update(el,i){
                el.selectedIndex=i;
                el.dispatchEvent(new Event('change'));
              }
              const postcards=new Set();
              for(let k=0;k<list.length;k++){
                update(list,k);
                const w=list.value;
                if(!get('caption').textContent)throw new Error(w);
                for(const key of ['lanes','lookout','heights','vigies','post','race','coach','tournee','register','patterns','volume','fps','glove','pilot','wardrobe','enamel','sun']){
                  const fields=new URL(get(key).href).searchParams;
                  if(fields.get('world')!==w||fields.get('driver')!==pilot.value)throw new Error(w+' · '+key);
                }
                if(decodeURIComponent(get('card').hash.slice(1))!==w)throw new Error(w+' · map');
                postcards.add(sample());
              }
              for(let k=0;k<pilot.length;k++){
                update(pilot,k);
                update(suit,0);const a=sample();
                update(suit,1);
                if(get('pilot').hash!=='#'+pilot.value||sample()===a)throw new Error('Pilot '+k);
              }
              return postcards.size;
            }""")
            assert result==525,result
            print('525 distinct views and links, 162 field suits',flush=True)
        item('search').fill('zz-no-station-001')
        expect(item('world')).to_be_disabled()
        expect(item('next')).to_be_disabled()
        item('search').fill('mnemi')
        assert value('world')=='Thalassa Mnémique'
        item('search').fill('')
        item('next').tap()
        assert value('world')=='Méridien Creux'
        item('prev').tap()
        assert value('world')=='Thalassa Mnémique'
        item('driver').select_option('arca_mirelle')
        item('native').tap()
        assert value('driver')=='neris_vale'
        item('suit').select_option('cross')
        item('lang').select_option('en')
        item('world').select_option('Meridian Clockwork')
        target={k:value(k) for k in ['world','driver','suit','lang']}
        screen('croisee')
        checks(p)
        p.reload()
        checks(p)
        activities=['lanes','lookout','heights','vigies','post','race','coach','tournee','register','patterns','volume','fps','pilot','wardrobe','glove','enamel','sun']
        for key in activities if width in (320,1280) else ['lookout','post','pilot']:
            assert {k:value(k) for k in target}==target
            item(key).tap()
            p.wait_for_url(lambda url:'index.html' not in url)
            if key=='lanes':
                expect(p.locator('.mb-arcades')).to_be_visible()
                expect(p.locator('[data-lane-go]')).to_be_visible()
                p.keyboard.press('Escape')
                p.keyboard.press('Escape')
                expect(p.locator('.mb-arcades')).to_have_count(0)
            elif key=='lookout':
                assert target['world'] in p.locator('.hb-controls select').first.locator('option:checked').inner_text()
            elif key=='heights':
                assert target['world']==p.locator('#hike-world').input_value()
                expect(p.locator('[data-ridge-map]')).to_be_visible()
            elif key=='vigies':
                expect(p.locator('#watch-world')).to_have_value(target['world'])
                expect(p.locator('#watch')).to_have_attribute('data-panel','walk')
                expect(p.locator('.vig-scene canvas')).to_be_visible()
            elif key=='post':
                assert target['world']==p.locator('#hike-world').input_value()
                expect(p.locator('.post-run')).to_have_attribute('data-post-state','ready')
                expect(p.locator('.post-run')).to_have_attribute('data-post-world',target['world'])
                p.keyboard.press('y')
                expect(p.locator('.post-run')).to_have_attribute('data-post-west','true')
            elif key=='volume':
                expect(p.locator('#member')).to_have_value(target['driver'])
                expect(p.locator('#cross')).to_have_attribute('aria-pressed','true')
                expect(p.locator('html')).to_have_attribute('lang','en')
            elif key=='patterns':
                expect(p.locator('#driver')).to_have_value(target['driver'])
                expect(p.locator('#cross')).to_have_attribute('aria-pressed','true')
                expect(p.locator('html')).to_have_attribute('lang','en')
            elif key=='register':
                expect(p.locator('#district')).to_have_text(target['world'])
                expect(p.locator('#world option')).to_have_count(525)
                expect(p.locator('html')).to_have_attribute('lang','en')
                for name in ['hall','floor','lane','walk','kart']:
                    p.locator('[data-map="'+name+'"]').tap()
                    expect(p.locator('#plate svg')).to_be_visible()
                    expect(p.locator('#points button').first).to_be_visible()
                p.locator('#find').fill(target['world'])
                expect(p.locator('#world option')).to_have_count(1)
                p.locator('#find').fill('')
            elif key=='tournee':
                expect(p.locator('#ride')).to_have_attribute('data-phase','ready')
                expect(p.locator('html')).to_have_attribute('lang','en')
                p.locator('#pit').tap()
                for name in ['world','driver','suit']:
                    expect(p.locator('#'+name)).to_have_value(target[name])
                p.locator('#cancel').tap()
            elif key=='coach':
                expect(p.locator('#driver')).to_have_value(target['driver'])
                expect(p.locator('#suit')).to_have_value(target['suit'])
                expect(p.locator('#compass button')).to_have_count(8)
                expect(p.locator('html')).to_have_attribute('lang','en')
            elif key=='race':
                assert target['world'] in p.locator('#school-course option:checked').inner_text()
                assert p.locator('#school-gear').input_value().endswith(':neris_vale:cross')
            elif key=='fps':
                assert p.locator('#enemy-world').input_value()==target['world']
            elif key=='sun':
                expect(p.locator('#street-light')).to_have_attribute('data-world',target['world'])
                expect(p.locator('#street-light')).to_have_attribute('data-minute','1110')
            elif key=='enamel':
                expect(p.locator('#workshop')).to_have_attribute('open','')
                expect(p.locator('#panelLabel')).to_have_text(target['world'])
            else:
                assert p.locator('#layer').input_value()==dict(pilot='pilot',wardrobe='all',glove='bracer')[key]
                assert p.locator('#pick').input_value()==target['driver']
            checks(p)
            link=p.locator('a[href^="index.html?"]').first
            q=parse_qs(urlsplit(link.get_attribute('href')).query)
            assert all(q.get(k)==[v] for k,v in target.items()),(key,q)
            link.tap()
            expect(item('world')).to_have_value(target['world'])
            assert {k:value(k) for k in target}==target
            checks(p)
        p.close()
        print(width,'menu, search, driver, language, travel and return OK',flush=True)
    browser.close()
