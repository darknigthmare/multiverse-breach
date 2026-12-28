"""Exercise both FPS renderers across a change of home, context loss and camera pose."""
import argparse
import base64
import json
import subprocess
from pathlib import Path
from shutil import which

from playwright.sync_api import sync_playwright
from browserExtinctionWebGL import START, BUNDLE, ROOT


PREPARE = """() => {
  const renderer=new Fixture.ExtinctionWebGL(),flags=document.documentElement.dataset;
  Object.assign(flags,{gameEffects:'15',gameMotion:'system',gameWeather:'1',gameQuality:'quality',
                      gameEdges:'1',gameSky:'day',gameFpsQuarters:'1'});
  window.renderer=renderer;
  window.flags=flags;
  window.homes=Object.keys(Fixture.originalHorizons);
  Object.assign(state,{enemies:[],loot:[],glitchZones:[],phase:'ready',angle:0});
  window.view=(gpu=true,home)=>{
    const original=JSON.stringify(state);
    Fixture.drawExtinctionWorld(ctx,state,null,null,null,'fr',null,gpu?renderer:null,home);
    if(JSON.stringify(state)!==original)throw Error('state');
    if(gpu&&renderer.status!=='lost'&&(renderer.status!=='ready'||renderer.gl.getError()))
      throw Error(renderer.status+' '+renderer.message);
  };
  window.local=name=>state.arena=Fixture.createExtinctionResonance(Fixture.getExtinctionArena('extraction'),name);
  window.move=(x,y,a,lift=0)=>Object.assign(state,{px:x,py:y,angle:a,jumpHeight:lift});
  window.capture=()=>canvas.toDataURL('image/png').split(',')[1];
}"""


def photograph(page, out, file):
    (out / (file+'.png')).write_bytes(base64.b64decode(page.evaluate('capture()')))


def verify(page, out, full):
    source = BUNDLE.replace('import {originalHorizons}', '''
      import {horizonWorlds} from '/src/game/architecturalHorizons.js';
      window.wards=horizonWorlds();
      import {originalHorizons}''')
    bundle = subprocess.check_output(['node', '--input-type=module', '-e', source], cwd=ROOT, text=True)
    page.route('**/*', lambda r: r.fulfill(content_type='text/html', body='<html></html>'))
    page.goto('http://127.0.0.1/')
    page.set_content('<style>body{margin:0}</style><canvas width="840" height="430"></canvas>')
    page.route('**/fixture.js', lambda r: r.fulfill(content_type='application/javascript; charset=utf-8', body=bundle))
    page.add_script_tag(type='module',url='http://127.0.0.1/fixture.js')
    page.wait_for_function('!!window.Fixture')
    page.evaluate(START)
    page.evaluate(PREPARE)
    result = page.evaluate("""() => {
      const first=homes[0],second=homes[1],expect=(ok,name)=>{if(!ok)throw Error(name)};
      view(true,first);
      const old=renderer.quarter;
      expect(old.scene.plan.world===first,'first home');
      const p=pixels(),b=renderer.bakes,f=renderer.frames;
      view(true,first);
      expect(renderer.quarter===old&&renderer.frames===f,'repainted preview');
      view(true,second);
      expect(renderer.quarter.scene.plan.world===second&&renderer.bakes===b+1,'second home');
      const homesDelta=changed(p);
      const count=renderer.ranges.at(-1),q=pixels(),atlas=renderer.maps.get('quarter');
      expect(count.key==='quarter'&&count.count===renderer.quarter.scene.count,'triangles');
      flags.gameFpsQuarters='0';view(true,second);
      const legacy=changed(q);
      expect(!renderer.quarter&&!renderer.maps.has('quarter')&&!renderer.gl.isTexture(atlas),'stale geometry');
      expect(renderer.bakes===b+2,'no upload');
      flags.gameFpsQuarters='1';view(true,second);
      expect(!changed(q),'drift on restoring option');
      flags.gameFpsQuarters='0';view(false,second);
      const fallback=pixels();
      flags.gameFpsQuarters='1';view(false,second);
      const software=changed(fallback);
      view(false,first);
      const day=pixels();flags.gameSky='night';view(false,first);
      const night=changed(day),rain=pixels();
      flags.gameWeather='0';view(false,first);
      const flakes=changed(rain);
      flags.gameSky='day';flags.gameWeather='1';
      view(false,first);expect(!changed(day),'restoration');
      local(second);view(true,first);
      expect(renderer.quarter.scene.plan.world===second,'local priority');
      window.cpu=(()=>{view(false);return pixels()})();
      view(true);window.lit=pixels();
      return {homesDelta,legacy,software,night,flakes,triangles:count.count/3};
    }""")
    print(result, flush=True)
    assert min(result[k] for k in ['legacy','homesDelta','software','night'])>3000, result
    assert result['flakes']>10
    page.evaluate('window.lost=renderer.gl.getExtension("WEBGL_lose_context");lost.loseContext()')
    page.wait_for_function('renderer.status==="lost"')
    page.evaluate('view(true)')
    assert page.evaluate('changed(cpu)')==0
    page.evaluate('lost.restoreContext()')
    page.wait_for_function('renderer.status==="idle"')
    page.evaluate('view(true)')
    assert page.evaluate('changed(lit)')==0
    samples = [
        ('nexus','dawn',0,0,0,0),
        ('tide','day',0,0,.235,0),
        ('tide','night',-.27,12.88,1.31,.86),
        ('bank','dusk',.52,0,-.077,0),
        ('seeds','day',0,14.23,-1.47,0),
        ('fleet','dusk',.68,15.2,2.77,.5),
        ('loom','night',0,14.4,-2.262,0),
        ('parade','day',-.32,14.6,.68,.46),
        ('twin','night',.56,12.2,1.34,.53),
        ('barque','dawn',0,13,-1.832,0)]
    for key,sky,x,y,a,h in samples:
        page.evaluate("""([key,light,x,y,a,h])=>{
          state.phase='running';
          local(homes.find(name=>Fixture.originalHorizons[name].key===key));
          flags.gameSky=light;
          state.t=784;
          move(x,y,a,h);
        }""",[key,sky,x,y,a,h])
        for device in ['gl','cpu']:
            name=f'{key}-{sky}-{device}'
            for show in [False,True]:
                delta=page.evaluate("""([gpu,show])=>{
                  flags.gameFpsQuarters=show?'1':'0';
                  view(gpu);
                  if(show)return changed(before);
                  window.before=pixels();
                }""",[device=='gl',show])
                if show:
                    assert delta>3500, (key,device,delta)
                photograph(page,out,name+('' if show else '-old'))
        print(key,sky,flush=True)
    # A full software survey is cheap enough for the catalogue. It exercises
    # the production albedo, normal maps, city horizon, fixture and real canvas.
    names=page.evaluate('wards' if full else 'homes')
    result['shots']=len(samples)*4
    result['worlds']=[]
    page.evaluate("canvas.width=448;canvas.height=266;flags.gameSky='night';flags.gameWeather='0';state.t=187;")
    for first in range(0,len(names),12):
        batch=page.evaluate("""rows=>rows.map((name,i)=>{
          local(name);move(.75,13.43,i%2?1.27:-1.491,.53);
          flags.gameFpsQuarters='0';view(false);
          const base=pixels();
          flags.gameFpsQuarters='1';view(false);
          const delta=changed(base);
          const p=pixels();let transparent=0;
          for(let j=3;j<p.length;j+=4)transparent+=Number(!p[j]);
          return [name,delta,transparent];
        })""",names[first:first+12])
        for row in batch:
            assert row[1]>2000 and row[2]==0,row
        result['worlds'].extend(batch)
        if len(result['worlds'])%120==0:
            print(len(result['worlds']),'complete',flush=True)
    print('survey',len(names),'min changed',min(r[1] for r in result['worlds']))
    page.evaluate('renderer.dispose()')
    (out/'report.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')


if __name__=='__main__':
    args=argparse.ArgumentParser(description=__doc__)
    args.add_argument('--out',type=Path,required=True)
    args.add_argument('--all',action='store_true')
    o=args.parse_args()
    o.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as playwright:
        browser=playwright.chromium.launch(executable_path=which('chromium'),
            args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
        page=browser.new_page(viewport={'width':840,'height':430})
        verify(page,o.out,o.all)
        browser.close()
