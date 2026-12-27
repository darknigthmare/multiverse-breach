"""Play both visits with the published, offline HTML and the real interface."""
from pathlib import Path
from urllib.parse import urlencode,urlsplit
import argparse
from playwright.sync_api import sync_playwright,expect

root=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--city',help='Optional local URL of the built city-extinction.html fixture')
parser.add_argument('--guide',type=Path,default=root/'docs/bible/interieurs.html')
parser.add_argument('--out',type=Path,default=Path('/tmp/mb-lanes'))
parser.add_argument('--chromium',default='/usr/bin/chromium')
args=parser.parse_args()
args.out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=args.chromium)
    p=browser.new_page(viewport={'width':1360,'height':830}, reduced_motion='reduce')
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(e.stack))
    p.route('**/*',lambda r:r.fulfill(path=args.guide.resolve(),content_type='text/html; charset=utf-8'))
    panel=p.locator('.lane-panels')
    def check_layout(name):
        p.wait_for_timeout(160)
        dims=p.evaluate("""()=>{
          const d=document.querySelector('dialog'), keys=d.querySelector('.lane-pad');
          return [d.scrollWidth-d.clientWidth,keys.getBoundingClientRect().bottom,innerHeight,
            [...keys.querySelectorAll('button')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)];
        }""")
        assert dims[0]<=1 and dims[1]<=dims[2]+2 and dims[3],(name,dims)
        p.screenshot(path=args.out/(name+'.png'))
    def open_lane(world,lang='fr',side=1,size=(1360,830),direct=True):
        p.set_viewport_size(dict(width=size[0],height=size[1]))
        url='http://127.0.0.1/interieurs.html?'+urlencode(dict(world=world,arcades=side,lang=lang))
        p.goto(url+('&venelles=1' if direct else ''))
        if not direct:
            p.locator('[data-arcade-key="V"]').click()
        expect(panel).to_be_visible()
    def get(label):
        return panel.get_attribute('data-lane-'+label)
    def stop():
        expect(panel).to_have_attribute('data-lane-walking','false',timeout=8000)
    def advance():
        for j in range(48):
            stop()
            if p.locator('[data-lane-vote]').count():
                return
            assert get('next')!='X'
            p.locator('[data-lane-go]').click()
        raise AssertionError('Could not reach council')
    def vote(bit,total):
        p.locator(f'[data-lane-vote="{bit}"]').click()
        expect(panel).to_have_attribute('data-lane-done',str(total))
    sea='Thalassa Mnémique'
    open_lane(sea,direct=False)
    check_layout('thalassa')
    p.locator('.lane-exports summary').click()
    for target in ['facade-A','C-architecture','plan']:
        p.locator('[data-lane-file]').select_option(target)
        with p.expect_download() as info:
            p.locator('[data-lane-download]').click()
        data=info.value.path().read_bytes()
        if target=='plan':
            assert b'"buildings"' in data
        else:
            assert data.startswith(bytes.fromhex('89504e470d0a1a0a')) and len(data)>1000
    p.locator('.lane-exports summary').click()
    p.keyboard.press('g')
    p.wait_for_function("document.querySelector('.lane-panels').dataset.laneTurn>1")
    p.keyboard.press('p')
    expect(panel).to_be_hidden()
    old=get('tile')
    p.wait_for_timeout(230)
    assert get('tile')==old
    p.keyboard.press('p')
    stop()
    p.keyboard.press('g')
    stop()
    p.keyboard.press('e')
    expect(panel).to_have_attribute('data-lane-room','0')
    check_layout('sondes')
    old=get('turn')
    p.keyboard.press('Escape')
    expect(panel).to_have_count(0)
    p.keyboard.press('v')
    assert get('turn')==old
    for j in range(16):
        stop()
        if get('room')=='1':
            break
        p.locator('[data-lane-go]').click()
    assert get('room')=='1'
    p.locator('[data-lane-reset-box]').click()
    check_layout('contrepoids')
    p.keyboard.press('v')
    p.reload()
    expect(panel).to_have_count(0)
    p.keyboard.press('v')
    expect(panel).to_have_attribute('data-lane-room','1')
    advance()
    check_layout('conseil')
    vote(2,2)
    check_layout('marche')
    open_lane(sea,'en',2,(390,844))
    assert get('done')=='2'
    check_layout('reprise-mobile')
    p.locator('[data-lane-zoom]').click()
    check_layout('plan-mobile')
    advance()
    expect(p.locator('[data-lane-vote="2"]')).to_be_disabled()
    check_layout('conseil-mobile')
    vote(1,3)
    open_lane(sea)
    assert get('done')=='3'
    check_layout('deux-rives')
    p.emulate_media(reduced_motion='no-preference')
    for caption,world in [
        ('viridienne','Viridienne Ultime'),('convergence','Nexus de Convergence'),('neon','Neon Requiem'),
        ('ofuda','Yomi no Kage'),('kemet','Kemet: The Devoured Sun'),('aevum','Aevum Fracture'),
        ('concordat','Ilyr Concordat'),('forge','The Aether Crown'),('gel','Nine Realms: Last Twilight')]:
        open_lane(world)
        assert get('done')=='0'
        check_layout(caption)
    open_lane('Méridien Creux',size=(844,390))
    check_layout('paysage')
    open_lane('Meridian Clockwork',size=(320,658))
    check_layout('etroit')
    p.locator('[data-lane-zoom]').click()
    # Tap a free paving stone next to the spawn (10,21).
    before=int(get('turn'))
    rect=p.locator('[data-lane-map]').bounding_box()
    p.mouse.click(rect['x']+314/1200*rect['width'],rect['y']+565/792*rect['height'])
    expect(panel).to_have_attribute('data-lane-turn',str(before+1))
    if args.city:
        p.close()
        p=browser.new_page(viewport={'width':1360,'height':830}, reduced_motion='reduce')
        p.on('pageerror',lambda e: errors.append(e.stack))
        origin=urlsplit(args.city).netloc
        p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==origin else r.abort())
        p.add_init_script('''{
          const raf=window.requestAnimationFrame.bind(window);
          let clock=performance.now(),last;
          window.requestAnimationFrame=f=>raf(t=>{if(t!==last){clock+=50;last=t;}f(clock);});
        }''')
        p.goto(args.city+'?'+urlencode(dict(mode='city',lang='fr',catalog='full',district=sea)),wait_until='domcontentloaded')
        p.wait_for_function('window.__sceneQA?.saved?.districtId?.includes("thalassa") && __sceneQA.snapshot()?.t>12')
        p.keyboard.press('m')
        p.locator('[data-lane-walk]').click()
        p.wait_for_function("""()=>{
            const {trialRun:r,destination,player}=__sceneQA.state();
            if(!r?.openLane || destination)return false;
            const door=r.trial.points[1];
            return Math.hypot(door.x-player.x,door.y-player.y)<3;
        }""")
        p.keyboard.press('e')
        panel=p.locator('.lane-panels')
        expect(panel).to_be_visible()
        check_layout('cite-arrivee')
        advance()
        vote(1,1)
        p.wait_for_function('__sceneQA.characterMissions?.cityLanes?.[__sceneQA.saved.districtId]?.runs?.length===1')
        p.keyboard.press('v')
        expect(p.locator('[data-arcade-key="V"]')).to_contain_text('1/2')
        p.keyboard.press('Escape')
        expect(p.locator('.mb-arcades')).to_have_count(0)
        p.keyboard.press('m')
        expect(p.locator('[data-lane-walk]')).to_contain_text('1/2')
        p.screenshot(path=args.out/'cite-progression.png')
        print('PASS: walked through the city door, confirmed the project, persisted it in the local map')
    assert not errors,errors
    print('PASS: both projects, parked visit, both wings, pause, instructions in FR/EN, touch, 320 to 1360 px')
    browser.close()
