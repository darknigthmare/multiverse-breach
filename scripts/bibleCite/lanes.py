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
    p=browser.new_page(viewport={'width':1360,'height':830}, reduced_motion='reduce',has_touch=True)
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
    def traverse(name):
        p.keyboard.press('c')
        ui=p.locator('.post-run')
        expect(ui).to_have_attribute('data-post-state','ready')
        p.keyboard.down('ArrowLeft')
        p.wait_for_function("document.querySelector('.post-run').dataset.postTick>10")
        p.keyboard.press('p')
        p.keyboard.up('ArrowLeft')
        expect(ui).to_be_hidden()
        p.keyboard.press('p')
        p.keyboard.press('r')
        expect(ui).to_have_attribute('data-post-state','ready')
        drive="""()=>{
          const panel=document.querySelector('.post-run');
          let jumped=false;
          function act(){
            if(!panel.isConnected||panel.dataset.postState==='done')return;
            if(panel.dataset.postCue==='perfect'&&!jumped){
              for(const type of ['keydown','keyup'])
                panel.dispatchEvent(new KeyboardEvent(type,{bubbles:true,key:' ',code:'Space'}));
              jumped=true;
            }else if(panel.dataset.postCue!=='perfect')jumped=false;
            requestAnimationFrame(act);
          }
          requestAnimationFrame(act);
        }"""
        p.evaluate(drive)
        p.keyboard.down('ArrowRight')
        expect(ui).to_have_attribute('data-post-state','done',timeout=20000)
        p.keyboard.up('ArrowRight')
        expect(ui).to_have_attribute('data-post-seals','7')
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        ticks=int(ui.get_attribute('data-post-tick'))
        p.wait_for_function('t=>__sceneQA.characterMissions.cityLanes[__sceneQA.saved.districtId].traverse?.ticks===t',arg=ticks)
        p.screenshot(path=args.out/(name+'.png'))
        p.keyboard.press('b')
        p.locator('[data-lane-traverse]').tap()
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        p.keyboard.press('b')
        p.keyboard.press('c')
        p.keyboard.press('y')
        expect(ui).to_have_attribute('data-post-west','true')
        expect(p.locator('[data-post-ghost]')).to_have_count(0)
        p.evaluate(drive)
        p.keyboard.down('ArrowLeft')
        expect(ui).to_have_attribute('data-post-state','done',timeout=20000)
        p.keyboard.up('ArrowLeft')
        expect(ui).to_have_attribute('data-post-seals','7')
        west=int(ui.get_attribute('data-post-tick'))
        p.wait_for_function('t=>__sceneQA.characterMissions.cityLanes[__sceneQA.saved.districtId].back?.ticks===t',arg=west)
        p.screenshot(path=args.out/(name+'-retour.png'))
        p.keyboard.press('y')
        expect(ui).to_have_attribute('data-post-west','false')
        expect(p.locator('[data-post-ghost]')).to_be_visible()
        p.keyboard.press('b')
        print(name,ticks,west,'ticks · both records retained in the city',flush=True)
    def hike(name):
        p.keyboard.press('j')
        ui=p.locator('[data-ridge]')
        p.wait_for_timeout(160)
        assert not errors,errors[:2]
        expect(ui).to_be_visible()
        def value(field):
            return ui.get_attribute('data-ridge-'+field)
        def walk():
            expect(ui).to_have_attribute('data-ridge-walking','false',timeout=15000)
        p.keyboard.press('g')
        walk()
        assert value('ready')=='true' and int(value('turn'))>0
        turn=value('turn')
        p.keyboard.press('p')
        expect(ui).to_be_hidden()
        p.keyboard.press('p')
        assert value('turn')==turn
        p.keyboard.press('b')
        p.locator('[data-lane-hike]').tap()
        expect(ui).to_have_attribute('data-ridge-turn',turn)
        for k in range(19):
            if value('finished')=='true':break
            if value('ready')=='true':
                p.locator('[data-ridge-confirm]').tap()
            else:
                p.keyboard.press('g')
                walk()
                assert value('ready')=='true'
        assert value('best')==value('par')==value('turn') and value('finished')=='true'
        p.screenshot(path=args.out/(name+'.png'))
        best=value('best')
        p.keyboard.press('b')
        expect(panel).to_be_visible()
        return int(best)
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
    def tram(name,animated=False):
        p.locator('[data-lane-service]').tap()
        ui=p.locator('[data-tram]')
        expect(ui).to_have_attribute('data-tram','edit')
        expect(p.locator('[data-tram-call]:enabled')).to_have_count(3)
        p.screenshot(path=args.out/(name+'-depart.png'))
        code=''
        for stop in range(6):
            p.keyboard.press('g')
            n=ui.get_attribute('data-hint')
            assert n in '123456'
            pins=p.locator(f'[data-tram-stop="{n}"]')
            expect(pins).to_be_enabled()
            if stop==1:
                p.keyboard.press(n)
                p.keyboard.press('x')
                expect(ui).to_have_attribute('data-trip',code)
                p.locator('[data-tram-hint]').tap()
            if stop%2:
                p.locator(f'[data-tram-call="{n}"]').tap()
            else:
                pins.tap()
            code+=n
            expect(ui).to_have_attribute('data-trip',code)
            if stop==2:
                p.screenshot(path=args.out/(name+'-trajet.png'))
        p.locator('[data-tram-go]').tap()
        if animated:
            expect(ui).to_have_attribute('data-tram','run')
            p.wait_for_function("document.querySelector('[data-tram]').dataset.distance>5")
            p.keyboard.press('p')
            distance=ui.get_attribute('data-distance')
            p.wait_for_timeout(250)
            assert distance==ui.get_attribute('data-distance')
            p.keyboard.press('p')
            p.keyboard.press('e')
        expect(ui).to_have_attribute('data-tram','end')
        assert ui.get_attribute('data-best')==ui.get_attribute('data-target')==ui.get_attribute('data-distance')
        p.screenshot(path=args.out/(name+'-arrivee.png'))
        p.keyboard.press('r')
        expect(ui).to_have_attribute('data-trip','')
        p.keyboard.press('l')
        expect(ui).to_have_attribute('data-trip',code)
        p.keyboard.press('b')
        expect(panel).to_be_visible()
        return code
    sea='Thalassa Mnémique'
    open_lane(sea,direct=False)
    check_layout('thalassa')
    p.locator('.lane-exports summary').click()
    for target in ['facade-A','C-architecture','plan','navette','navette-places','ligne']:
        p.locator('[data-lane-file]').select_option(target)
        with p.expect_download() as info:
            p.locator('[data-lane-download]').click()
        data=info.value.path().read_bytes()
        if target=='ligne':
            assert b'"stops"' in data and b'"legs"' in data
        elif target=='plan':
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
    code=tram('navette',True)
    p.emulate_media(reduced_motion='reduce')
    hike('hauts-chemins')
    for w,h in [(844,390),(390,844),(320,640)]:
        open_lane(sea,'en',2,(w,h))
        p.keyboard.press('j')
        ridge=p.locator('[data-ridge]')
        assert ridge.get_attribute('data-ridge-par')==ridge.get_attribute('data-ridge-best')
        assert p.locator('.mb-arcades').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
        p.screenshot(path=args.out/f'hauts-chemins-{w}.png')
        p.keyboard.press('b')
        p.keyboard.press('t')
        ui=p.locator('[data-tram]')
        p.locator('[data-tram-best]').tap()
        expect(ui).to_have_attribute('data-trip',code)
        assert p.locator('.mb-arcades').evaluate('d=>d.scrollWidth<=d.clientWidth+1')
        p.keyboard.press('r')
        p.keyboard.press('b')
        assert tram('navette-'+str(w))==code
    open_lane(sea)
    p.keyboard.press('h')
    survey=p.locator('[data-horizon="tide"]')
    expect(survey).to_have_attribute('data-horizon-count','0')
    def find_point(x,y,count):
        view=survey.locator('canvas')
        view.scroll_into_view_if_needed()
        box=view.bounding_box()
        p.touchscreen.tap(box['x']+box['width']*x/864,box['y']+box['height']*y/288)
        expect(survey).to_have_attribute('data-horizon-count',str(count))
    find_point(400,135,0)
    find_point(224,77,1)
    p.keyboard.press('p')
    expect(survey).to_be_hidden()
    p.keyboard.press('p')
    p.keyboard.press('b')
    expect(panel).to_be_visible()
    open_lane(sea,'en',2,(390,844))
    p.locator('[data-lane-horizon]').tap()
    expect(survey).to_have_attribute('data-horizon-count','1')
    find_point(655,78,2)
    find_point(758,130,3)
    p.screenshot(path=args.out/'belvedere-mobile.png')
    p.keyboard.press('v')
    open_lane(sea)
    p.keyboard.press('h')
    expect(survey).to_have_attribute('data-horizon-count','3')
    expect(survey.locator('.survey-journal>div')).to_have_count(3)
    p.screenshot(path=args.out/'belvedere.png')
    p.keyboard.press('b')
    print('Lookout observations persist across reload, language, pause and entrances',flush=True)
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
        p=browser.new_page(viewport={'width':1360,'height':830}, reduced_motion='reduce',has_touch=True)
        p.on('pageerror',lambda e: errors.append(e.stack))
        origin=urlsplit(args.city).netloc
        p.route('**/*',lambda r:r.continue_() if urlsplit(r.request.url).netloc==origin else r.abort())
        p.add_init_script('''{
          const raf=window.requestAnimationFrame.bind(window);
          let clock=performance.now(),last;
          window.requestAnimationFrame=f=>raf(t=>{if(t!==last){clock+=50;last=t;}f(clock);});
        }''')
        for world,slug,key,prefix,marks in [
            (sea,'thalassa','tide','cite-',[(224,77),(655,78),(758,130)]),
            ('Ado','universe-ado','universe-ado','cite-ado-',[(753,81),(165,92),(416,80)])
        ]:
            p.goto(args.city+'?'+urlencode(dict(mode='city',lang='fr',catalog='full',district=world)),wait_until='domcontentloaded')
            p.wait_for_function('window.__sceneQA?.saved?.districtId?.includes("'+slug+'") && __sceneQA.snapshot()?.t>12')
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
            check_layout(prefix+'arrivee')
            advance()
            vote(1,1)
            p.wait_for_function('__sceneQA.characterMissions?.cityLanes?.[__sceneQA.saved.districtId]?.runs?.length===1')
            p.keyboard.press('v')
            expect(p.locator('[data-arcade-key="V"]')).to_contain_text('1/2')
            p.keyboard.press('Escape')
            expect(p.locator('.mb-arcades')).to_have_count(0)
            p.keyboard.press('m')
            expect(p.locator('[data-lane-walk]')).to_contain_text('1/2')
            expect(p.locator('.mosaic-shuttle')).to_contain_text('Travaux en cours')
            expect(p.locator('[data-transit-stop]')).to_have_count(0)
            p.screenshot(path=args.out/'cite-progression.png')
            p.locator('[data-lane-walk]').click()
            p.wait_for_function('!__sceneQA.state().destination && __sceneQA.state().trialRun?.openLane')
            p.keyboard.press('e')
            expect(panel).to_be_visible()
            advance()
            vote(2,3)
            p.keyboard.press('h')
            survey=p.locator(f'[data-horizon="{key}"]')
            expect(survey).to_have_attribute('data-horizon-count','0')
            for n,(x,y) in enumerate(marks):
                find_point(x,y,n+1)
            p.wait_for_function('__sceneQA.characterMissions?.cityLanes?.[__sceneQA.saved.districtId]?.observations?.length===3')
            p.screenshot(path=args.out/(prefix+'belvedere.png'))
            p.keyboard.press('b')
            code=tram(prefix+'navette')
            p.wait_for_function('code=>__sceneQA.characterMissions.cityLanes[__sceneQA.saved.districtId].service===code',arg=code)
            best=hike(prefix+'promenade')
            traverse(prefix+'traversee')
            p.wait_for_function('n=>__sceneQA.characterMissions.cityLanes[__sceneQA.saved.districtId].hike?.best?.length===n',arg=best)
            p.keyboard.press('v')
            p.keyboard.press('Escape')
            expect(p.locator('.mb-arcades')).to_have_count(0)
            p.keyboard.press('m')
            expect(p.locator('[data-lane-walk]')).to_contain_text('3/3')
            p.screenshot(path=args.out/(prefix+'releve.png'))
            ticket=p.locator('.mosaic-shuttle')
            expect(ticket).to_be_visible()
            expect(p.locator('[data-transit-stop]')).to_have_count(7)
            p.locator('[data-transit-stop=tour]').scroll_into_view_if_needed()
            ticket.screenshot(path=args.out/(prefix+'ligne.png'))
            proofs='''()=>{
              const s=__sceneQA.characterMissions;
              return [s.cityPromenades,s.cityViews,s.cityLanes,s.cityRelays,s.records];
            }'''
            progress=p.evaluate(proofs)
            p.locator('[data-transit-stop=tour]').click()
            canvas=p.locator('canvas[data-city-shuttle=tour]')
            expect(canvas).to_be_visible()
            expect(canvas).to_have_attribute('data-city-stop','A')
            for n,code in enumerate(['B','P1','P2','P3','D'],2):
                expect(canvas).to_have_attribute('data-city-stop',code,timeout=30000)
                assert canvas.get_attribute('data-city-leg')==str(n)
                if code=='P1':
                    p.wait_for_function('__sceneQA.state().destination?.ride?.wait===0')
                    p.screenshot(path=args.out/(prefix+'a-bord.png'))
            expect(canvas).to_have_count(0,timeout=30000)
            pos=p.evaluate('()=>{const {x,y}=__sceneQA.state().player;return [x,y]}')
            assert abs(pos[0]-820)+abs(pos[1]-760)<2,pos
            assert p.evaluate(proofs)==progress,'riding earned a walking objective'
            p.keyboard.press('m')
            if world!=sea:
                p.set_viewport_size(dict(width=390,height=844))
                p.locator('[data-transit-stop=P2]').scroll_into_view_if_needed()
                assert ticket.evaluate('e=>e.scrollWidth<=e.clientWidth+1')
                p.screenshot(path=args.out/(prefix+'ligne-390.png'))
            p.locator('[data-transit-stop=P2]').tap()
            expect(p.locator('canvas[data-city-shuttle=P2]')).to_be_visible()
            p.keyboard.press('e')
            expect(p.locator('canvas[data-city-shuttle]')).to_have_count(0)
            p.keyboard.press('m')
            p.locator('[data-transit-stop=B]').tap()
            expect(p.locator('canvas[data-city-shuttle=B]')).to_be_visible()
            p.keyboard.press('ArrowDown')
            expect(p.locator('canvas[data-city-shuttle]')).to_have_count(0)
            assert not p.evaluate('()=>!!__sceneQA.state().destination')
            print(world,'PASS: physical entry, two projects, three observations, six shuttle stops and both manual exits')
    assert not errors,errors
    print('PASS: both projects, parked visit, both wings, pause, instructions in FR/EN, touch, 320 to 1360 px')
    browser.close()
