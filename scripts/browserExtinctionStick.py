"""Exercise FPS thumb, mouse and keyboard layouts on the production game fixture."""
import json
from argparse import ArgumentParser
from datetime import datetime, timedelta, timezone
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, expect


def observe(page):
    return page.evaluate("""() => {
      const {t,px,py,angle,moveKeys,ammo,hp}=window.__sceneQA.state();
      return {t,px,py,angle,ammo,hp,keys:Object.keys(moveKeys).sort()};
    }""")


def geometry(page):
    return page.evaluate("""() => {
      const one=q=>document.querySelector(q);
      const rect=e=>{
        if(!e)return null;
        const {x,y,width,height}=e.getBoundingClientRect();
        return [x,y,width,height].map(n=>Math.round(n*10)/10);
      };
      const buttons=[...document.querySelectorAll('.extinction-hud-dock button')].map(e=>[...rect(e),e.innerText.slice(0,32)]);
      const hud=['.nexus-play-stats','.nexus-play-actions','.extinction-stick','.extinction-objective-strip']
        .map(q=>rect(one('.extinction-panel-active '+q))).filter(Boolean);
      return {size:[innerWidth,innerHeight],buttons,hud,
        area:hud.reduce((a,[x,y,w,h])=>a+w*h,0)/(innerWidth*innerHeight),
        clear:window.__sceneQA.fpsViewLayout()?.lower.length};
    }""")


def verify(s):
    W,H=s['size']
    for x,y,w,h,label in s['buttons']:
        assert w>=43.9 and h>=43.9 and x>=-.1 and y>=-.1 and x+w<=W+.2 and y+h<=H+.2, (W,H,label,x,y,w,h)
    for i,(x,y,w,h) in enumerate(s['hud']):
        assert not (x<W/2<x+w and y<H/2<y+h), s['hud']
        for a,b,c,d in s['hud'][:i]:
            assert x+w<=a+.1 or a+c<=x+.1 or y+h<=b+.1 or b+d<=y+.1,(W,H,s['hud'])
    assert s['clear'] is not None


def exercise(page,joystick):
    touch=page.context.new_cdp_session(page)
    def send(kind,*points):
        touch.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=list(points)))
        page.clock.run_for(48)
        return observe(page)
    def at(id,x,y):
        return dict(id=id,x=x,y=y,radiusX=3,radiusY=3)
    box=joystick.bounding_box()
    X,Y,R=box['x']+box['width']/2,box['y']+box['height']/2,box['width']/2
    center=at(1,X,Y)
    diagonal=at(1,X+.52*R,Y-.58*R)
    assert send('Start',center)['keys']==[]
    move=send('Move',diagonal)
    assert move['keys']==['forward','strafeRight'],move
    w,h=page.viewport_size.values()
    other=at(2,w*.68,h*.49)
    drag=at(2,w*.81,h*.49)
    before=send('Start',diagonal,other)
    changed=send('Move',diagonal,drag)
    assert changed['keys']==move['keys'] and abs(changed['angle']-before['angle'])>.08,(changed,before)
    assert (changed['px'],changed['py'])!=(move['px'],move['py'])
    assert send('End',drag)['keys']==move['keys']
    assert send('End')['keys']==[]
    assert send('Start',diagonal)['keys']==move['keys']
    assert send('Cancel')['keys']==[]
    assert send('Start',diagonal)['keys']==move['keys']
    page.evaluate("window.dispatchEvent(new Event('blur'))")
    assert observe(page)['keys']==[]
    send('End')
    page.keyboard.down('w')
    assert send('Start',diagonal)['keys']==move['keys']
    assert send('End')['keys']==['forward']
    page.keyboard.up('w')
    assert observe(page)['keys']==[]
    joystick.focus()
    page.keyboard.down('ArrowLeft')
    assert observe(page)['keys']==['strafeLeft']
    page.keyboard.up('ArrowLeft')
    assert observe(page)['keys']==[]
    assert send('Start',diagonal)['keys']==move['keys']
    page.locator('#qa-pause').evaluate('(b)=>b.click()')
    page.clock.run_for(64)
    assert observe(page)['keys']==[]
    page.locator('#qa-pause').evaluate('(b)=>b.click()')
    assert send('End')['keys']==[]
    assert send('Start',diagonal)['keys']==move['keys']
    page.set_viewport_size(dict(width=h,height=w))
    page.clock.run_for(96)
    page.wait_for_timeout(40)
    assert send('Move',diagonal)['keys']==[]
    send('End')
    touch.detach()


def scene(browser,opts,lang,hero):
    page=browser.new_page(viewport=dict(width=1280,height=920),has_touch=True,reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.stack[:420]))
    page.set_default_timeout(12000)
    host=urlsplit(opts.url).netloc
    page.route('**/*',lambda r: r.continue_() if urlsplit(r.request.url).netloc==host else r.abort())
    url=opts.url.rstrip('/')+'/scripts/fixtures/city-extinction.html?mode=fps&catalog=full&lang='+lang+'&fieldSuit=nexus-crossing-v1:'+hero+':cross'
    page.goto(url,wait_until='domcontentloaded')
    page.locator('select.nexus-select[aria-label*="ignature"]').first.select_option(hero)
    button=lambda m: page.locator('[data-fps-controls="'+m+'"]').first
    expect(button('buttons')).to_have_attribute('aria-pressed','true')
    button('stick').tap()
    expect(button('stick')).to_have_attribute('aria-pressed','true')
    if opts.large:
        page.evaluate("""() => {let k='multiverse_breach_display_v1';localStorage.setItem(k,JSON.stringify({
          ...JSON.parse(localStorage.getItem(k)),hudScale:1.4,safeArea:32,textScale:1.5,contrast:'high'}))}""")
    page.reload(wait_until='domcontentloaded')
    expect(button('stick')).to_have_attribute('aria-pressed','true')
    page.locator('select.nexus-select[aria-label*="ignature"]').first.select_option(hero)
    if opts.large:
        # The fixture has no global system component. Choose the stick on
        # the map again to apply the complete stored display profile.
        button('stick').tap()
        expect(page.locator('html')).to_have_attribute('data-game-contrast','high')
    epoch=datetime(2020,1,1,tzinfo=timezone.utc)
    page.clock.install(time=epoch)
    page.evaluate('() => new Promise(resolve=>requestAnimationFrame(resolve))')
    page.clock.pause_at(epoch+timedelta(hours=1))
    page.evaluate('window.__sceneQA.prepareReplay(625)')
    page.get_by_role('button',name='DEMARRER RUN' if lang=='fr' else 'START RUN',exact=True).click()
    canvas=page.locator('.fps-royale-canvas')
    joystick=page.locator('.extinction-stick')
    page.clock.run_for(180)
    expect(joystick).to_be_visible()
    records=[]
    def layout(mode,w,h):
        page.set_viewport_size(dict(width=w,height=h))
        page.clock.run_for(52)
        page.evaluate('document.body.offsetWidth')
        page.wait_for_timeout(40)
        boxes=geometry(page)
        print(lang,mode,w,h,boxes['hud'],round(boxes['area']*100,1),flush=True)
        if opts.out:
            canvas.screenshot(path=opts.out/(lang+'-'+mode+'-'+str(w)+'.png'),style='.combat-qa-toolbar{visibility:hidden!important}')
        verify(boxes)
        records.append(dict(language=lang,mode=mode,**boxes))
    sizes=[(1280,920),(1024,680),(844,390),(640,360),(568,320),(390,844),(360,740),(320,568)]
    for w,h in sizes:
        layout('stick',w,h)
    def switch(mode):
        page.locator('.extinction-intel-button').click()
        page.clock.run_for(90)
        before=observe(page)
        button(mode).tap()
        expect(button(mode)).to_have_attribute('aria-pressed','true')
        page.clock.run_for(120)
        assert before==observe(page)
        page.keyboard.press('Escape')
        canvas.focus()
        page.clock.run_for(64)
    switch('keyboard')
    expect(joystick).to_have_count(0)
    expect(page.locator('.extinction-move-action')).to_have_count(0)
    for w,h in reversed(sizes):
        layout('keyboard',w,h)
    switch('buttons')
    expect(page.locator('.extinction-move-action')).to_have_count(6)
    for w,h in sizes:
        layout('buttons',w,h)
    switch('stick')
    expect(joystick).to_be_visible()
    exercise(page,joystick)
    assert not errors,errors[:2]
    page.close()
    return records


if __name__=='__main__':
    parser=ArgumentParser(description=__doc__)
    parser.add_argument('--url',default='http://127.0.0.1:4173')
    parser.add_argument('--out',type=Path)
    parser.add_argument('--large',action='store_true',help='Test maximum HUD, text size and safe areas')
    args=parser.parse_args()
    if args.out:
        args.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        chrome=pw.chromium.launch(executable_path=which('chromium'))
        snapshots=scene(chrome,args,'fr','neris_vale')+scene(chrome,args,'en','eira_solenne')
        if args.out:
            (args.out/'report.json').write_text(json.dumps(snapshots,indent=2))
        chrome.close()
