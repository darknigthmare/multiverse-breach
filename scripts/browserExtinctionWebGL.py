"""Render the production FPS modules with real shaders, including context loss.

Run from the checkout with Python Playwright, Chromium and the Vite dependencies.
No HTTP server, public assets or changes to a saved game are needed.
"""
import argparse
import base64
import subprocess
from pathlib import Path
from shutil import which

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
BUNDLE = """
  import { build } from 'vite';
  const id = process.cwd()+'/extinction-fixture.js';
  const source = `
    import {drawExtinctionWorld} from '/src/game/extinctionWorld.js';
    import {getExtinctionArena} from '/src/game/extinctionArena.js';
    import {createExtinctionResonance} from '/src/game/extinctionResonance.js';
    import {ExtinctionWebGL} from '/src/game/extinctionWebGL.js';
    import {materialTile} from '/src/game/sceneOptics.js';
    import {originalHorizons} from '/src/game/originalHorizons.js';
    globalThis.Fixture={originalHorizons,materialTile,drawExtinctionWorld,getExtinctionArena,createExtinctionResonance,ExtinctionWebGL};`;
  const result = await build({configFile:false,publicDir:false,logLevel:'error',plugins:[{
    name:id, resolveId:key=>key===id?id:null, load:key=>key===id?source:null
  }],build:{write:false,assetsInlineLimit:0,rolldownOptions:{input:id,output:{format:'es'}}}});
  process.stdout.write(result.output.find(chunk=>chunk.isEntry).code);
"""
START = """() => {
  window.canvas=document.querySelector('canvas');
  window.ctx=canvas.getContext('2d');
  window.state={px:0,py:0,t:30,angle:0,jumpHeight:0,phase:'running',muzzle:0,
    loot:[{type:'beacon',color:'#77ffce',wx:1.55,wy:7,label:'Balise',wave:1}],
    clearedPads:[],glitchZones:[{wx:-1.6,wy:9,r:1}],
    enemies:['Traqueur','Sniper','Briseur','Essaim','Drone Protecteur','Champion de Trame'].map((kind,i)=>({
      kind,color:['#ff784f','#ffd666','#ab76ff','#4effae','#88ccff','#ff6f94'][i],hp:24,maxHp:32,
      wx:[-.8,4,0,-3.3,1.8,2.1][i],wy:[5,9,10,7,12,5][i]
    })),arena:Fixture.getExtinctionArena('extraction')};
  window.draw=()=>{
    const before=JSON.stringify(state);
    Fixture.drawExtinctionWorld(ctx,state,null,null,null,'fr',null,window.renderer);
    if(before!==JSON.stringify(state))throw Error('Renderer mutated the simulation');
  };
  window.pixels=()=>ctx.getImageData(0,0,canvas.width,canvas.height).data;
  window.changed=base=>{
    const current=pixels();
    let count=0;
    for(let i=0;i<base.length;i+=4){
      if(Math.abs(current[i]-base[i])+Math.abs(current[i+1]-base[i+1])+Math.abs(current[i+2]-base[i+2])>6)count++;
    }
    return count;
  };
  draw();
  window.classic=pixels();
}"""


def verify(page, output):
    bundle = subprocess.check_output(['node', '--input-type=module', '-e', BUNDLE], cwd=ROOT, text=True)
    page.route('**/*', lambda r: r.fulfill(content_type='text/html', body='<html></html>'))
    page.goto('http://127.0.0.1/')
    page.set_content('<style>body{margin:0}</style><canvas width="840" height="430"></canvas>')
    page.route('**/fixture.js', lambda r: r.fulfill(content_type='application/javascript; charset=utf-8', body=bundle))
    page.add_script_tag(type='module', url='http://127.0.0.1/fixture.js')
    page.wait_for_function('!!window.Fixture')
    # Export lossless per-channel references, with no alpha premultiplication.
    maps = page.evaluate("""() => {
      const {size,tile}=Fixture.materialTile();
      const plane=document.createElement('canvas');
      plane.width=plane.height=size;
      const ctx=plane.getContext('2d'), pixels=ctx.createImageData(size,size);
      const urls={};
      for(const type of ['normal','ao','height']){
        for(let i=0;i<tile.length;i+=4){
          const x=tile[i]/127.5-1,y=tile[i+1]/127.5-1;
          const z=Math.sqrt(Math.max(0,1-x*x-y*y));
          const value=tile[i+(type==='ao'?2:3)];
          pixels.data.set(type==='normal'?[tile[i],tile[i+1],(1+z)*127.5,255]:[value,value,value,255],i);
        }
        ctx.putImageData(pixels,0,0);
        urls[type]=plane.toDataURL('image/png').split(',')[1];
      }
      return urls;
    }""")
    for kind, data in maps.items():
        (output / f'material-{kind}.png').write_bytes(base64.b64decode(data))
    page.evaluate(START)
    page.screenshot(path=output / 'fps-classic.png')
    page.evaluate('window.renderer=new Fixture.ExtinctionWebGL();draw();window.lit=pixels()')
    assert page.evaluate('renderer.status') == 'ready', page.evaluate('renderer.message')
    assert page.evaluate('changed(classic)') > 20000
    page.screenshot(path=output / 'fps-gl.png')
    for mask in [1,2,4,8,15,0]:
        info = page.evaluate("""mask=>{
          document.documentElement.dataset.gameEffects=String(mask);
          draw();
          return [renderer.status,renderer.opticsError,renderer.bloom?.failed,changed(lit),renderer.message];
        }""",mask)
        print('effects',mask,info,flush=True)
        assert info[:3]==['ready',None,None],info
        assert (info[3]>15 if mask else info[3]==0),info
        if mask==15:page.screenshot(path=output/'fps-enhanced.png')
    assert page.evaluate('renderer.mirror.w===420 && renderer.bloom.ready')
    # Exercise FXAA independently of bloom. The overlay canvas and billboard
    # clipping must retain the full logical resolution.
    page.evaluate("""Object.assign(document.documentElement.dataset,
       {gameEffects:'1',gameEdges:'0',gameQuality:'quality'});draw();window.sharp=pixels();
       document.documentElement.dataset.gameEdges='1';draw();""")
    assert page.evaluate('changed(sharp)>100 && renderer.status==="ready" && !renderer.bloom.failed')
    for profile,width,height in [('performance',512,262),('balanced',680,348),('quality',840,430)]:
        result=page.evaluate("""profile=>{
          Object.assign(document.documentElement.dataset,{gameQuality:profile,gameEffects:'15'});draw();
          return [renderer.canvas.width,renderer.canvas.height,renderer.decals.canvas.width,
            renderer.decals.canvas.height,renderer.status,renderer.gl.getError()];
        }""",profile)
        assert result==[width,height,840,430,'ready',0],result
        page.screenshot(path=output/f'fps-{profile}.png')
    page.evaluate("Object.assign(document.documentElement.dataset,{gameEdges:'0',gameEffects:'0'});draw()")
    assert page.evaluate('changed(lit)===0')
    page.evaluate('state.muzzle=8;draw()')
    flash = page.evaluate('changed(lit)')
    assert flash > 5000, flash
    page.screenshot(path=output / 'fps-gl-fire.png')
    page.emulate_media(reduced_motion='reduce')
    page.evaluate('draw();window.reduced=pixels();state.muzzle=0;draw()')
    assert page.evaluate('changed(reduced)') == 0
    page.emulate_media(reduced_motion='no-preference')
    assert page.evaluate('renderer.bakes') == 1
    page.evaluate('window.loss=renderer.gl.getExtension("WEBGL_lose_context");loss.loseContext()')
    page.wait_for_function("renderer.status==='lost'")
    page.evaluate('draw()')
    assert page.evaluate('changed(classic)') == 0
    page.evaluate('loss.restoreContext()')
    page.wait_for_function("renderer.status==='idle'")
    page.evaluate('draw()')
    assert page.evaluate('[renderer.status,renderer.bakes,changed(lit)]') == ['ready', 2, 0]
    page.evaluate("state.phase='ready';draw();window.previewCount=renderer.frames;draw()")
    assert page.evaluate('renderer.frames===previewCount')
    page.evaluate('canvas.width=390;canvas.height=844;draw()')
    assert page.evaluate('renderer.frames===previewCount+1')
    page.evaluate("document.documentElement.dataset.gameEffects='15'; draw();")
    assert page.evaluate("renderer.frames===previewCount+2 && renderer.mirror.w===195 && !renderer.opticsError")
    page.evaluate("canvas.width=840;canvas.height=430;state.phase='running';state.enemies=[];state.loot=[]")
    counts = page.evaluate("""() => {
      let count=0,closed;
      for(const mode of ['extraction','last_signal','infestation','hunt']){
        const base=Fixture.getExtinctionArena(mode);
        for(const layout of [base,...[0,1,2,3].map(mask=>Fixture.getExtinctionArena(mode,'switches',mask)),
            Fixture.createExtinctionResonance(base,'Nexus de Convergence')]){
          state.arena=layout;
          state.angle=0;state.jumpHeight=0;draw();
          if(mode==='extraction'&&layout===Fixture.getExtinctionArena(mode,'switches',0))closed=pixels();
          if(mode==='extraction'&&layout===Fixture.getExtinctionArena(mode,'switches',3)&&changed(closed)<1200)
            throw Error('Open shutters still visible');
          state.angle=.48;state.jumpHeight=.84;draw();
          if(renderer.status!=='ready'||renderer.gl.getError())throw Error(mode+' '+renderer.message);
          const shutters=layout.obstacles.filter(b=>b.shutter).length;
          if(renderer.ranges.filter(r=>r.key.startsWith('shutter:')).length!==shutters)throw Error('Stale door');
          count++;
        }
      }
      return [count,renderer.bakes,renderer.frames];
    }""")
    page.evaluate("""state.arena=Fixture.getExtinctionArena('extraction','switches',0);
        state.angle=0;state.jumpHeight=0;state.t=70;draw()""")
    page.screenshot(path=output/'fps-water.png')
    # The first layout reuses the already restored extraction geometry.
    assert counts[:2] == [24, 25], counts
    worlds=page.evaluate("Object.entries(Fixture.originalHorizons).map(([name,d])=>[name,d.key])")
    assert len(worlds)==24
    for i,(name,key) in enumerate(worlds):
        clock=['dawn','day','dusk','night'][i%4]
        mode=['extraction','last_signal','infestation','hunt'][i%4]
        result=page.evaluate("""([name,mode,clock])=>{
          const base=Fixture.getExtinctionArena(mode);
          Object.assign(document.documentElement.dataset,
            {gameEffects:'15',gameMotion:'system',gameWeather:'1',gameQuality:'quality',gameSky:clock});
          state.arena=Fixture.createExtinctionResonance(base,name);
          state.angle=0;state.jumpHeight=0;state.t=70;
          draw();window.plate=pixels();
          if(!renderer.weatherCount||renderer.weatherError||!renderer.particles)
            throw Error(name+' weather: '+renderer.weatherError);
          const shadow=renderer.shadowPasses;
          state.angle=2*Math.PI;draw();
          return [renderer.gl.getError(),renderer.status,renderer.shadowHour,
            renderer.shadowPasses-shadow,changed(plate)];
        }""",[name,mode,clock])
        assert result[:4]==[0,'ready',[6.25,12,17.75,23][i%4],0] and result[4]<100,(name,result)
        page.screenshot(path=output/f'fps-terrace-{key}.png')
    cycle=page.evaluate("""() => {
      const flags=document.documentElement.dataset;
      state.arena=Fixture.createExtinctionResonance(Fixture.getExtinctionArena('extraction'),'Neon Requiem');
      Object.assign(flags,{gameWeather:'1',gameSky:'cycle'});
      state.angle=0;state.t=0;
      draw();const first=renderer.shadowPasses,bakes=renderer.bakes;
      const rain=pixels();
      flags.gameWeather='0';draw();
      if(renderer.weatherCount||!changed(rain))throw Error('Missing particle toggle');
      flags.gameWeather='1';state.t=7;draw();
      if(renderer.shadowPasses!==first)throw Error('Unnecessary shadow update');
      state.t=8;draw();
      if(renderer.shadowPasses!==first+1)throw Error('Solar direction unchanged');
      state.t=3600;draw();
      flags.gameMotion='reduced';draw();
      const quiet=pixels(),still=renderer.shadowPasses;
      state.t=1299;draw();
      return [renderer.weatherCount,renderer.shadowHour,renderer.shadowPasses-still,
        renderer.bakes-bakes,renderer.gl.getError(),changed(quiet)];
    }""")
    assert cycle==[0,7,0,0,0,0],cycle
    print('24 original terraces, day/night, stationary previews, particle toggle and moving sun OK')
    page.evaluate("document.documentElement.dataset.gameMotion='system'")
    page.evaluate("""() => {
      renderer.dispose();
      state.arena=Fixture.getExtinctionArena('extraction');
      state.angle=0;state.jumpHeight=0;
      draw();window.reference=pixels();
    }""")
    for failure in ['disabled', 'incomplete']:
        status = page.evaluate("""failure=>{
          const proto=HTMLCanvasElement.prototype;
          const original=proto.getContext;
          proto.getContext=function(type,opts){
            if(type!=='webgl')return original.call(this,type,opts);
            if(failure==='disabled')return null;
            const gl=original.call(this,type,opts);
            gl.checkFramebufferStatus=()=>gl.FRAMEBUFFER_UNSUPPORTED;
            return gl;
          };
          try {
            window.renderer=new Fixture.ExtinctionWebGL();
            draw();draw();
            return [renderer.status,renderer.message,changed(reference)];
          } finally {
            proto.getContext=original;
            renderer.dispose();
          }
        }""", failure)
        assert status == ['failed', 'webgl' if failure == 'disabled' else 'framebuffer', 0], status
    print(f'{counts[0]} layouts, {counts[1]} geometry uploads, {counts[2]} GL frames, {flash} lit pixels')
    print('PASS: context loss and recovery, fallback, reduced motion, resize, caching, doors and jumps')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=Path('/tmp/extinction-webgl'))
    parser.add_argument('--chromium', default=which('chromium'))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=args.chromium,
            args=['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'])
        verify(browser.new_page(viewport={'width': 840, 'height': 430}), args.output)
        browser.close()
