"""Play, park, reload and export High Walks. Optional tour of every destination."""
import argparse
import base64
import hashlib
import io
import json
from pathlib import Path
from shutil import which
import zipfile
from PIL import Image
from playwright.sync_api import sync_playwright,expect

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--guide',type=Path,default=Path(__file__).resolve().parents[2]/'docs/bible/promenades.html')
parser.add_argument('--out',type=Path,default=Path('/tmp/mb-ridges'))
parser.add_argument('--archive',type=Path,help='525 routes and previews plus six HD sheets per original district')
parser.add_argument('--all',action='store_true')
args=parser.parse_args()
args.out.mkdir(parents=True,exist_ok=True)
base='http://127.0.0.1/promenades.html'
errors=[]
layers=['sky','ground','plants','landmarks','signals','full']

def serve(request):
    if request.request.url.split('?')[0]==base:
        request.fulfill(path=args.guide.resolve(),content_type='text/html; charset=utf-8')
    else:
        errors.append(request.request.url)
        request.abort()

def check(p):
    assert not errors,errors[:4]
    assert p.evaluate('''() => document.documentElement.scrollWidth<=innerWidth+1&&
      [...document.querySelectorAll('.ridge button')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)''')

def shot(p,name):
    p.locator('.ridge').screenshot(path=args.out/(name+'.png'))

def fetch(p,selector):
    with p.expect_download() as info:
        p.locator(selector).click()
    data=info.value.path().read_bytes()
    info.value.delete()
    return data

def png(p,layer):
    data=fetch(p,'[data-ridge-sheet='+layer+']')
    img=Image.open(io.BytesIO(data))
    assert img.format=='PNG' and img.size==(2512,1648)
    if layer not in ['full','sky']:
        assert img.mode=='RGBA' and img.getchannel('A').getextrema()==(0,255)
    return data

def tour(p,book):
    options=p.locator('#hike-world option').evaluate_all('list=>list.map(e=>e.value)')
    assert len(set(options))==525
    p.locator('.ridge-export summary').click()
    seen=set()
    worlds=[]
    total=0
    for i,world in enumerate(options):
        label=f'{i+1:03}'
        p.locator('#hike-world').select_option(world)
        expect(p.locator('.ridge')).to_have_attribute('data-ridge',world)
        preview=p.evaluate("""() => {
            const c=document.createElement('canvas');
            c.width=1008;c.height=672;
            c.getContext('2d').drawImage(document.querySelector('[data-ridge-map]'),0,0,c.width,c.height);
            return c.toDataURL('image/webp',.94).split(',')[1];
        }""")
        data=base64.b64decode(preview)
        digest=hashlib.sha256(data).hexdigest()
        assert digest not in seen and len(data)>8000,world
        seen.add(digest)
        raw=fetch(p,'[data-hike-json]')
        plan=json.loads(raw)
        assert plan['world']==world and len(plan['sites']) in (3,4)
        assert len(plan['tiles'])>430 and plan['par']>0
        total+=len(plan['sites'])
        worlds.append(dict(no=label,world=world,title=plan['title'],sites=len(plan['sites']),par=plan['par']))
        if book:
            book.writestr(label+'/carte.webp',data)
            book.writestr(label+'/plan.json',raw,compress_type=zipfile.ZIP_DEFLATED)
        if i<24:
            shot(p,'carte-'+label)
            for layer in layers:
                data=png(p,layer)
                if book:
                    book.writestr(label+'/'+layer+'.png',data)
        elif i in [31,57,110,123,164,215,295,390,472,518]:
            shot(p,'carte-'+label)
        check(p)
        if (i+1)%25==0:print('Tour',i+1,flush=True)
    assert total==1588
    if book:
        book.writestr('index.json',json.dumps(worlds,ensure_ascii=False,indent=2))
        book.writestr('LIRE.txt',"""Multiverse Breach • Les hauts chemins
Chaque quartier a un plan jouable (JSON) et une vue de jour (WebP 1008 × 672). L’ordre est celui de la Bible.
Les 24 quartiers originaux ont aussi six images PNG 2512 × 1648. Les cinq études isolent le ciel, les sols, les abords, les repères et les balises. La vue complète ajoute les socles, la lumière, les ombres et les reflets des zones d’eau. Les études ne sont pas un découpage sans perte de la vue complète.
Le fichier promenades.html de la Bible permet de jouer et de produire les mêmes calques pour les autres destinations.
Chaque case a pour identifiant a = x + 45 × y. L’axe y part du haut. Le centre projeté est dans pixel. La bibliothèque des types de sol se trouve dans legend. Les socles 5 sont solides. requires correspond à l’index du repère dont la couleur autorise le passage. Une fois le repère allumé, les deux couleurs passent. Le départ sert aussi de commutateur. Le coût optimal par comprend les déplacements et les actions manuelles.
""")
    print(len(seen),'distinct views,',total,'stops,',len(layers)*24,'HD layers')

def exercise(p,width):
    p.goto(base)
    ui=p.locator('[data-ridge]')
    value=lambda key:ui.get_attribute('data-ridge-'+key)
    def wait():
        expect(ui).to_have_attribute('data-ridge-walking','false',timeout=16000)
    check(p)
    expect(ui).to_have_attribute('data-ridge','Thalassa Mnémique')
    shot(p,'depart-'+str(width))
    p.locator('[data-ridge-zoom]').tap()
    expect(ui).to_have_attribute('data-ridge-zoomed','true')
    p.keyboard.press('m')
    p.locator('[data-ridge-stop="1"]').tap()
    wait()
    assert value('action')=='light'
    p.locator('[data-ridge-confirm]').tap()
    assert value('lit')=='1'
    p.keyboard.press('x')
    assert value('lit')=='0' and value('action')=='light'
    p.keyboard.press('r')
    assert value('turn')=='0'
    p.keyboard.press('g')
    wait()
    assert value('ready')=='true'
    p.locator('[data-ridge-confirm]').tap()
    turn=value('turn')
    p.locator('[data-hike-pause]').tap()
    p.keyboard.press('e')
    assert value('turn')==turn
    p.keyboard.press('p')
    p.reload()
    assert value('turn')==turn
    p.locator('[data-hike-lang]').tap()
    assert p.locator('html').get_attribute('lang')=='en'
    p.locator('[data-ridge-hour]').tap()
    p.locator('[data-ridge-hour]').tap()
    p.keyboard.press('m')
    shot(p,'veille-'+str(width))
    p.locator('[data-hike-effects]').tap()
    check(p)
    if width==1280:
        for i in range(20):
            if value('finished')=='true':break
            key='e' if value('ready')=='true' else 'g'
            if key=='g':p.locator('[data-ridge-guide]').tap()
            else:p.keyboard.press(key)
            wait()
        assert value('finished')=='true'
        assert value('turn')==value('best')==value('par')
        p.keyboard.press('m')
        shot(p,'or')
        p.reload()
        assert value('best')==value('par') and value('turn')=='0'
        p.locator('.ridge-export summary').click()
        for layer in layers:png(p,layer)
    p.locator('#hike-world').select_option('Ado')
    expect(ui).to_have_attribute('data-ridge','Ado')
    check(p)
    print(width,'touch, zoom, controls, pause, undo, recovery, language and travel OK',flush=True)

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    def new(w,h):
        p=browser.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce',has_touch=True)
        p.route('**/*',serve)
        p.on('pageerror',lambda e: errors.append(e.stack))
        p.set_default_timeout(10000)
        return p
    for w,h in [(1280,920),(844,390),(390,844),(320,620)]:
        page=new(w,h)
        exercise(page,w)
        page.close()
    if args.all or args.archive:
        p=new(1280,920)
        p.goto(base)
        if args.archive:
            with zipfile.ZipFile(args.archive,'x',zipfile.ZIP_STORED) as archive:
                tour(p,archive)
            with zipfile.ZipFile(args.archive) as z:
                assert not z.testzip() and len(set(z.namelist()))==1196
        else:tour(p,None)
    browser.close()
