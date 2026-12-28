"""Confirm production worker handoff, visible pixels and settings on real canvases."""
from argparse import ArgumentParser
from pathlib import Path
from shutil import which
from urllib.parse import urlencode, urlsplit

from playwright.sync_api import sync_playwright, expect


parser = ArgumentParser()
parser.add_argument('--url', default='http://127.0.0.1:4173')
parser.add_argument('--out', type=Path)
opts = parser.parse_args()
if opts.out:
    opts.out.mkdir(exist_ok=True, parents=True)

# Observe the native queues. No fake messages or worker implementations.
probe = """(() => {
  const put=CanvasRenderingContext2D.prototype.putImageData;
  const draw=CanvasRenderingContext2D.prototype.drawImage;
  const post=Worker.prototype.postMessage;
  const stop=Worker.prototype.terminate;
  const jobs=new WeakMap(),volume=new WeakSet();
  const q=window.workLog={sent:0,received:0,bad:0,workers:0,stops:0,sets:[],sky:[],
    painted:0,classic:0,last:'',poses:0,bank:0};
  // Attach before the production onmessage handler can post the next job.
  window.Worker=new Proxy(Worker,{
    construct(target,args,prototype){
      const worker=Reflect.construct(target,args,prototype);
      worker.addEventListener('message',e=>{
        const active=jobs.get(worker);
        if(!active)return;
        const {serial,image,pixels}=e.data;
        q.received++;
        if(!active.delete(serial)||
           !(image instanceof ImageData||pixels instanceof Uint8ClampedArray&&pixels.length===320*280*4))q.bad++;
      });
      return worker;
    }
  });
  Worker.prototype.postMessage=function(data,...options){
    if(data?.serial&&('index' in data||'finish' in data)){
      if(!jobs.has(this)){
        jobs.set(this,new Set());
        q.workers++;
      }
      const waiting=jobs.get(this);
      if(waiting.size)q.bad++;
      waiting.add(data.serial);
      if(data.spec)q.sets.push([data.spec.item.id,data.spec.amount,data.spec.sky,data.spec.smooth,data.spec.mask]);
      if(data.settings)q.sky.push(data.settings.sky);
      q.sent++;
    }
    return post.call(this,data,...options);
  };
  Worker.prototype.terminate=function(){
    if(jobs.has(this))q.stops++;
    return stop.call(this);
  };
  CanvasRenderingContext2D.prototype.putImageData=function(image,...rest){
    if(image.width===320&&image.height===280){
      q.bank++;
      volume.add(this.canvas);
    }
    if(this.canvas.closest('.crossing-silhouette')){
      this.canvas.dataset.painted=String(++q.poses);
    }
    return put.call(this,image,...rest);
  };
  CanvasRenderingContext2D.prototype.drawImage=function(image,x,y,w,h,...rest){
    if(this.canvas.classList.contains('fps-royale-canvas')&&image?.width===320&&image?.height===280&&w===160&&h===140){
      const ctx=this.getTransform();
      q.bounds=[ctx.e,ctx.f,w*ctx.a,h*ctx.d,this.canvas.width,this.canvas.height];
      if(volume.has(image)){q.painted++;q.last='lit';}
      else{q.classic++;q.last='classic';}
    }
    return draw.apply(this,arguments);
  };
  window.adjust=values=>{
    Object.assign(document.documentElement.dataset,values);
    window.dispatchEvent(new CustomEvent('multiverse:display-preferences'));
  };
})()"""


def fixture(browser, w, h, path, query, reduced=False):
    page = browser.new_page(viewport=dict(width=w, height=h), has_touch=True,
                            reduced_motion='reduce' if reduced else 'no-preference')
    errors = []
    page.on('pageerror', lambda e: errors.append(e.stack[:420]))
    page.set_default_timeout(60000)
    page.add_init_script(probe)
    host = urlsplit(opts.url).netloc
    page.route('**/*', lambda r: r.continue_() if urlsplit(r.request.url).netloc == host else r.abort())
    url = opts.url.rstrip('/')+'/scripts/fixtures/'+path+'.html?'+urlencode(query)
    page.goto(url, wait_until='domcontentloaded')
    assert not errors, errors[:2]
    page.evaluate("""adjust({gameEffects:'15',gameSky:'day',gameEdges:'1',gameQuality:'quality',
                           gameSuits:'0',gameGauntlets:'0'})""")
    return page, errors


def snapshot(page, target, name):
    if opts.out:
        target.screenshot(path=opts.out/(name+'.png'), style='.combat-qa-toolbar{visibility:hidden!important}')


def fps(browser, hero, kind, w, h, reduced):
    label = 'nexus-crossing-v1:'+hero+':'+kind
    page, errors = fixture(browser, w, h, 'city-extinction',
                           dict(mode='fps', catalog='full', lang='fr', fieldSuit=label), reduced)
    try:
        select = page.locator('select.nexus-select[aria-label*="ignature"]').first
        select.select_option(hero)
        expect(page.locator('.extinction-panel')).to_have_attribute('data-fps-bracer', label)
        page.get_by_role('button', name='DEMARRER RUN', exact=True).click()
        canvas = page.locator('.fps-royale-canvas')
        page.wait_for_function('workLog.classic>1')
        assert page.evaluate('workLog.workers') == 0
        snapshot(page, canvas, hero+'-classic')
        page.evaluate("adjust({gameGauntlets:'1'})")
        page.wait_for_function("workLog.painted>2&&workLog.last==='lit'")
        data = page.evaluate('workLog')
        first = data['sets'][0]
        assert first[0] == label and first[1] in ([1, 2] if reduced else [24, 40])
        assert first[2:] == ['day', True, 15]
        assert data['received'] >= first[1] and data['bad'] == 0, data
        x, y, width, height, W, H = data['bounds']
        assert min(x, y) >= -.02 and y > H*.51 and x+width <= W+.02 and y+height <= H+.02
        snapshot(page, canvas, hero+'-day')
        page.evaluate("adjust({gameSky:'night',gameQuality:'performance',gameEffects:'1'})")
        page.wait_for_function("workLog.last==='classic' || workLog.sets.at(-1)?.[2]==='night'")
        page.wait_for_function("workLog.last==='lit' && workLog.sets.at(-1)?.[2]==='night'")
        snapshot(page, canvas, hero+'-night')
        page.evaluate("adjust({gameGauntlets:'0'})")
        page.wait_for_function("workLog.last==='classic' && workLog.stops>0")
        q = page.evaluate('workLog')
        assert q['sets'][-1][2:] == ['night', False, 1]
        assert q['sent'] == q['received'] == q['bank'] and q['bad'] == 0 and not errors, (q, errors)
        print(hero, w, 'FPS', q['sets'], q['painted'], 'lit draws', q['bank'], 'frames, fallbacks OK', flush=True)
    finally:
        if errors:
            print(errors[:2], flush=True)
        page.close()


def wardrobe(browser):
    hero = 'neris_vale'
    page, errors = fixture(browser, 1280, 960, 'hub-workspaces', dict(tab='roster', palette=hero, lang='fr'))
    try:
        detail = page.locator('details[data-hero="'+hero+'"]')
        detail.locator('summary').first.tap()
        detail.locator('.character-wardrobe summary').first.tap()
        desk = detail.locator('[data-crossing-room="'+hero+'"]')
        canvases = desk.locator('.crossing-silhouette canvas')
        expect(canvases).to_have_count(2)
        def pair():
            return canvases.evaluate_all("cc=>cc.map(c=>c.toDataURL())")
        factory = pair()
        assert page.evaluate('workLog.poses') == 0
        page.evaluate("adjust({gameSuits:'1'})")
        page.wait_for_function('workLog.poses>=2')
        day = pair()
        assert all(a != b for a, b in zip(day, factory))
        snapshot(page, desk, 'suited-day')
        page.evaluate("adjust({gameSky:'night'})")
        page.wait_for_function('workLog.poses>=4')
        night = pair()
        assert all(a != b for a, b in zip(day, night))
        snapshot(page, desk, 'suited-night')
        page.evaluate("adjust({gameSuits:'0'})")
        page.wait_for_function("old=>Array.from(document.querySelectorAll('.crossing-silhouette canvas')).some(c=>c.toDataURL()===old)", arg=factory[0])
        assert pair() == factory
        q = page.evaluate('workLog')
        assert q['bad'] == 0 and q['received'] >= 4 and len(set(q['sky'])) >= 2 and not errors
        print(hero, 'both suits, day, night and materials off', q['poses'], 'renders OK', flush=True)
    finally:
        if errors:
            print(errors[:2], flush=True)
        page.close()


with sync_playwright() as pw:
    chrome = pw.chromium.launch(executable_path=which('chromium'))
    wardrobe(chrome)
    fps(chrome, 'eira_solenne', 'home', 390, 844, True)
    fps(chrome, 'neris_vale', 'cross', 1280, 920, False)
    chrome.close()
