"""Exercise the clock on the offline city atlas and inspect its exported plates."""
import argparse
from base64 import b64decode
from hashlib import sha256
from pathlib import Path
from shutil import which

from PIL import Image
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--out',type=Path)
parser.add_argument('--all',action='store_true',help='visit all 525 lit plans')
args=parser.parse_args()
if args.out:args.out.mkdir(parents=True,exist_ok=True)
base='http://127.0.0.1/cite.html'
errors=[]
def local(route):
    if route.request.url.split('?')[0]==base:
        route.fulfill(path=root/'docs/bible/cite.html',content_type='text/html; charset=utf-8')
    else:
        errors.append(route.request.url);route.abort()

def preview(page,name=None):
    data=b64decode(page.eval_on_selector('#plan',"""(plan,full)=>{
      const copy=document.createElement('canvas');
      copy.width=full?1080:288;copy.height=full?573:180;
      const brush=copy.getContext('2d');
      if(full)brush.drawImage(plan,-282,-145);
      else brush.drawImage(plan,0,0,288,180);
      return copy.toDataURL().split(',')[1];
    }""",bool(name)))
    assert len(data)>2500,len(data)
    if name and args.out:(args.out/(name+'.png')).write_bytes(data)
    return sha256(data).hexdigest()

def plates(page):
    proofs=set()
    for key,label in [('scene','lumiere'),('shadows','ombres'),('mirrors','reflets'),
                      ('caustics','caustiques'),('buildings','facades')]:
        with page.expect_download(timeout=25000) as waiting:
            page.locator(f'[data-plate="{key}"]').click()
        item=waiting.value
        assert item.suggested_filename==f'universe-thalassa-mn-mique-{label}-22h15.png',item.suggested_filename
        with Image.open(item.path()) as image:
            assert image.size==(2880,1800)
            alpha=image.convert('RGBA').getchannel('A')
            low,high=alpha.getextrema()
            if key=='scene':assert low==255,(key,low)
            else:
                assert low==0 and high>10,(key,low,high)
                if key!='buildings':assert high<255,(key,high)
                bounds=alpha.getbbox()
                assert bounds[2]-bounds[0]>1250 and bounds[3]-bounds[1]>960,bounds
            proofs.add(sha256(alpha.tobytes()).hexdigest())
            print(key,'opacity',low,high,flush=True)
        item.delete()
    assert len(proofs)==5

def test_controls(page,width,height):
    page.set_viewport_size(dict(width=width,height=height))
    page.goto(base+f'?hour=23:59&w={width}#universe-thalassa-mn-mique')
    ui=page.locator('#street-light')
    expect(ui).to_have_attribute('data-minute','1439')
    expect(page.locator('#local-hour')).to_have_attribute('aria-valuetext','23:59')
    expect(ui).to_have_attribute('data-world','Thalassa Mnémique')
    page.locator('#local-hour').press('Home')
    expect(ui).to_have_attribute('data-minute','0')
    page.locator('#local-hour').press('ArrowRight')
    expect(ui).to_have_attribute('data-minute','1')
    page.locator('#local-hour').press('End')
    expect(ui).to_have_attribute('data-minute','1439')
    views=set()
    for minute,name in [(390,'aube'),(750,'midi'),(1110,'soir'),(1335,'nuit')]:
        button=ui.locator(f'[data-time="{minute}"]')
        button.click()
        expect(ui).to_have_attribute('data-minute',str(minute))
        expect(button).to_have_attribute('aria-pressed','true')
        views.add(preview(page))
        if width==1280:preview(page,'thalassa-'+name)
    assert len(views)==4
    if args.out:ui.screenshot(path=args.out/f'horloge-{width}.png')
    overflows=ui.evaluate("""node=>[...node.querySelectorAll('button,input,summary')].filter(e=>{
      const r=e.getBoundingClientRect();
      return r.x<0||r.right>innerWidth+1||e.scrollWidth>e.clientWidth+2;
    }).map(e=>e.outerHTML)""")
    assert not overflows,(width,overflows)
    mask=15
    full=preview(page)
    edits={full}
    for bit in (1,2,4,8):
        mask^=bit
        ui.locator(f'[data-optic="{bit}"]').click()
        expect(ui).to_have_attribute('data-effects',str(mask))
        edits.add(preview(page))
    assert len(edits)==5,len(edits)
    for bit in (1,2,4,8):ui.locator(f'[data-optic="{bit}"]').click()
    expect(ui).to_have_attribute('data-effects','15')
    assert full==preview(page),'repeated still should be stable'
    ui.locator('#street-weather').click()
    expect(ui).to_have_attribute('data-weather','false')
    if width==1280:plates(page)
    page.evaluate("location.hash='universe-neon-requiem'")
    expect(ui).to_have_attribute('data-world','Neon Requiem')
    expect(ui).to_have_attribute('data-minute','1335')
    expect(ui.locator('[data-plate="mirrors"]')).to_be_visible()
    expect(ui.locator('[data-plate="caustics"]')).to_be_hidden()
    if args.out and width==1280:preview(page,'neon-nuit')
    ui.locator('summary').click()
    expect(ui).not_to_have_attribute('open','')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    print(width,'clock, four hours, four effects, weather and district change',flush=True)

def tour(page):
    page.goto(base+'?hour=18:30#universe-thalassa-mn-mique')
    ui=page.locator('#street-light')
    expect(ui).to_have_attribute('data-minute','1110')
    rooms=page.eval_on_selector_all('#picker option','nodes=>nodes.slice(1).map(n=>[n.value,n.text])')
    assert len(rooms)==525,len(rooms)
    studies=water=mirrors=0
    views=set()
    for i,(ident,name) in enumerate(rooms,1):
        page.evaluate('id=>{location.hash=id;}',ident)
        page.wait_for_function("name=>document.querySelector('#street-light').dataset.world===name",
                               arg=name,timeout=14000)
        data=ui.evaluate("""n=>[Number(n.dataset.studies),n.querySelector('[data-plate="caustics"]').hidden,
                              n.querySelector('[data-plate="mirrors"]').hidden]""")
        assert 0<data[0]<=41,(name,data)
        studies+=data[0]
        water+=int(not data[1])
        mirrors+=int(not data[2])
        views.add(preview(page))
        if i%50==0:print(i,name,studies,flush=True)
    # Of 18,202 candidates, 330 are terrain-only footprints. The other
    # 590 entries in the layout are gates, backdrop walls and small decals.
    assert (len(views),studies,water,mirrors)==(525,17872,35,254),(len(views),studies,water,mirrors)
    print(len(views),'maps,',studies,'projected props,',water,'water and',mirrors,'reflective at 18:30',flush=True)

with sync_playwright() as pw:
    chrome=pw.chromium.launch(executable_path=which('chromium'))
    p=chrome.new_page()
    p.route('**/*',local)
    p.on('pageerror',lambda e: errors.append(e.stack[:420]))
    for w,h in [(1280,844),(844,390),(390,844),(320,640)]:test_controls(p,w,h)
    if args.all:tour(p)
    chrome.close()
    assert not errors,errors[:5]
