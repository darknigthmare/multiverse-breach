"""Inspect real stage paint operations after switching graphics on and off in four modes."""
import argparse
import json
from pathlib import Path
from shutil import which
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

# Observe only the actual battle canvas. Count compositor calls on full
# frames and compare pixels immediately across the relief pass, before
# actors can move. No drawing commands, logic or clocks are replaced.
PROBE = """() => {
  const stage = document.querySelector('canvas.combat-stage-canvas');
  const c = stage.getContext('2d');
  const engine = window.__anchorCheck?.engine || window.__fighterLifecycle?.engine;
  const stats = window.traces = {};
  window.setGraphics = mask => {
    document.documentElement.dataset.gameEffects = String(mask);
    stats.active = {mask, frames:0, relief:0, rays:0, shadows:0, reflections:0,
                    changed:0, samples:0, lights:0};
  };
  window.setGraphics(0);
  const pattern = c.createPattern, image = c.drawImage, fill = c.fillRect;
  const gradient = c.createRadialGradient, draw = engine.draw;
  let tile;
  c.createPattern = function(source,...args) {
    const result = pattern.call(this,source,...args);
    if(source.width === 128 && source.height === 128)tile = result;
    return result;
  };
  c.fillRect = function(x,y,w,h) {
    if(!tile || this.fillStyle !== tile || w < 260)return fill.call(this,x,y,w,h);
    const s = stats.active;
    if(s.relief++ || s.mask !== 15)return fill.call(this,x,y,w,h);
    const row = Math.ceil(y);
    const read = () => this.getImageData(0,row,stage.width,Math.min(64,stage.height-row)).data;
    const before = read();
    fill.call(this,x,y,w,h);
    const after = read();
    for(let i=0;i<before.length;i+=4){
      if(before[i]!==after[i] || before[i+1]!==after[i+1] || before[i+2]!==after[i+2])s.changed++;
      s.samples++;
    }
  };
  c.drawImage = function(source,...args){
    if(source instanceof HTMLCanvasElement){
      if(source.width===512 && source.height===256 && this.globalCompositeOperation==='screen')
        stats.active.rays++;
      if(source.width===256 && source.height===168 && args.length===2 && args[1]===-142){
        if(this.getTransform().c>0)stats.active.shadows++;
        else if(this.getTransform().d<0)stats.active.reflections++;
      }
    }
    return image.call(this,source,...args);
  };
  c.createRadialGradient = function(...args) {
    if(this.globalCompositeOperation==='screen' && args[5]===1)stats.active.lights++;
    return gradient.apply(this,args);
  };
  engine.draw = function(...args) {
    const result = draw.apply(this,args);
    if(args[0]===c)stats.active.frames++;
    return result;
  };
}"""


def test(browser, mode, opts):
    page = browser.new_page(viewport=dict(width=1280, height=800), reduced_motion='reduce')
    page.set_default_timeout(90000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))

    origin = urlsplit(opts.url)
    if origin.hostname not in ('localhost', '127.0.0.1', '::1'):
        raise ValueError('Use a local Vite fixture server')
    page.route('**/*', lambda r: r.continue_() if urlsplit(r.request.url).netloc == origin.netloc else r.abort())
    source = 'fighter-lifecycle.html?scenario=rhythm' if mode == 'Combat' else 'anchor-campaign.html?mode=' + mode
    root = opts.url.rstrip('/')
    traces = []
    stem = {'Combat': 'combat', 'Tactics': 'tactique', 'RPG': 'rpg', 'Smash': 'melee'}[mode]
    try:
        page.goto(root + '/scripts/fixtures/' + source, wait_until='domcontentloaded')
        page.wait_for_function('window.__anchorCheck?.engine || window.__fighterLifecycle?.engine')
        page.locator('canvas.combat-stage-canvas').wait_for()
        page.evaluate(PROBE)
        for mask, label in [(0, 'standard'), (15, 'effets'), (0, 'retour')]:
            page.evaluate('mask=>setGraphics(mask)', mask)
            page.wait_for_function('traces.active.frames>=4')
            s = page.evaluate('traces.active')
            traces.append(s)
            print(stem, label, s, flush=True)
            if mask:
                assert s['relief'] and s['rays'] and s['lights'], s
                assert s['changed'] > s['samples'] * 0.1, s
                if mode in ('RPG', 'Tactics'):
                    assert s['shadows'] and s['reflections'], s
            else:
                assert not any(s[k] for k in ('relief', 'rays', 'shadows', 'reflections')), s
            if label != 'retour':
                page.screenshot(path=opts.output / f'{stem}-{label}.png',
                                style='.combat-qa-toolbar{visibility:hidden!important}')
        assert not errors, errors[:3]
        return traces
    except Exception:
        print(mode, errors[:3], page.locator('body').inner_text()[:250], flush=True)
        page.screenshot(path=opts.output / f'{stem}-diagnostic.png')
        raise
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:4173')
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--modes', nargs='+', default=['RPG', 'Combat', 'Smash', 'Tactics'])
    options = parser.parse_args()
    options.output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=which('chromium'))
        results = {mode: test(browser, mode, options) for mode in options.modes}
        (options.output / 'canvas.json').write_text(json.dumps(results, indent=2))
        browser.close()
