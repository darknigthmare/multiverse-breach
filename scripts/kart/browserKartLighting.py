"""Exercise the actual race renderer in Chromium, including optional WebGL 1 paths."""
import argparse
import base64
import json
from pathlib import Path
from kartBrowserFixture import build_race_fixture
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument('--output', type=Path, default=Path('/tmp/kart-lighting'))
parser.add_argument('--chromium', default='/usr/bin/chromium')
args = parser.parse_args()
args.output.mkdir(exist_ok=True, parents=True)
bundle = build_race_fixture()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium,
        args=['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width':960, 'height':540})
    page.on('pageerror', lambda e: print(e.stack))
    page.route('**/*',lambda route: route.fulfill(content_type='text/html; charset=utf-8',body='<html></html>'))
    page.goto('http://127.0.0.1/')
    page.set_content('<style>body{margin:0}</style><canvas width="960" height="540"></canvas>')
    page.route('**/fixture.js', lambda route: route.fulfill(content_type='application/javascript; charset=utf-8', body=bundle))
    page.add_script_tag(type='module',url='http://127.0.0.1/fixture.js')
    page.evaluate("""() => {
      const {EngineRace,KartRenderer3D,getKartUniverseTrackId}=Fixture;
      window.canvas=document.querySelector('canvas');
      window.gl=canvas.getContext('webgl',{preserveDrawingBuffer:true,alpha:false});
      window.race=new EngineRace(960,540,()=>{},getKartUniverseTrackId('Nexus de Convergence'),{},null,null,{scouting:true});
      const p=race.player;
      for(const driver of [p,...race.opponents])driver.kartSpec={...driver.kartSpec,driverSprite:null};
      race.time=1.5; p.drift=.4; p.speed=184;
      race.particles=Array.from({length:80},(_,i)=>({x:p.x+38*Math.cos(i),y:p.y+38*Math.sin(i),color:'#ffc36c',life:.32}));
      window.renderer=new KartRenderer3D(canvas);
    }""")

    def frame(name):
        stats, data, error = page.evaluate("""() => {
          renderer.draw(race);
          return [renderer.getTelemetry(), canvas.toDataURL(), gl.getError()];
        }""")
        assert not error, error
        assert stats['panoramaWidth']==4096 and not stats['panoramaError'],stats
        assert stats['frontageSize']==1024 and not stats['frontageError'],stats
        (args.output / (name+'.png')).write_bytes(base64.b64decode(data.split(',')[1]))
        print(name, json.dumps(stats))
        return stats

    baseline = frame('baseline')
    # Both programs receive the actual launch colour and lamp count. No
    # mesh or texture upload is necessary when a held input changes.
    def lamps():
        return page.evaluate("""() => {
          const t=race.countdown,armed=race.startBoostWindow,held=race.launchHeld;
          const values=[],scene=renderer.sceneMesh;
          for(const [seconds,acc,boost] of [[2.3,false,false],[1.41,false,false],[.93,false,false],
            [.57,false,false],[.45,true,true],[.45,true,false],[.1,false,false]]){
            race.countdown=seconds;race.startBoostWindow=boost;race.launchHeld=acc;
            renderer.draw(race);
            const shader=renderer.meshProgram;
            values.push(Array.from(gl.getUniform(shader.program,shader.uniforms.uLaunch)));
          }
          race.countdown=t;race.startBoostWindow=armed;race.launchHeld=held;
          if(scene!==renderer.sceneMesh||gl.getError())throw Error('Signal replaced scenery');
          return values;
        }""")
    sequence = lamps()
    assert [v[3] for v in sequence]==[1,2,3,3,3,3,1]
    assert sequence[0][0]>sequence[0][1] and sequence[3][1]>sequence[3][0]
    assert sequence[3]==sequence[4] and sequence[5][0]>sequence[5][1]>.6
    # Exhaust only the frontage allocation. The base geometry must still
    # draw, and the next successful upload must restore exactly the same view.
    no_sheet = page.evaluate("""() => {
      const first=renderer.frontage;
      const create=gl.createTexture.bind(gl);
      try {
        gl.createTexture=()=>null;
        renderer._setFrontage(race.track);
      } finally { gl.createTexture=create; }
      renderer.draw(race);
      const stats=renderer.getTelemetry();
      const freed=!gl.isTexture(first) && !gl.getError();
      renderer._setFrontage(race.track);
      return [stats.frontageSize,!!stats.frontageError,stats.drawCalls,freed];
    }""")
    assert no_sheet == [0,True,baseline['drawCalls']-1,True],no_sheet
    assert frame('facade-return')['drawCalls']==baseline['drawCalls']
    assert (args.output/'baseline.png').read_bytes()==(args.output/'facade-return.png').read_bytes()
    page.evaluate("renderer.setQuality('cinematic')")
    film = frame('cinematic')
    assert baseline['instances'] == 80 and not baseline['shadowDraws']
    assert film['instances'] == 104 and film['spray'] == 24
    assert film['shadowDraws'] == 6 and film['shadowSize'] == 1024
    assert film['drawCalls'] == baseline['drawCalls'] + film['shadowDraws']
    assert film['quality'] == 'cinematic', film.get('qualityFallback')
    assert page.evaluate("""() => {
      const ext=gl.getExtension('ANGLE_instanced_arrays');
      for (let i=0;i<gl.getParameter(gl.MAX_VERTEX_ATTRIBS);i++)
        if (gl.getVertexAttrib(i,ext.VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE)) return false;
      const data=new Uint8Array(1024*1024*4);
      gl.bindFramebuffer(gl.FRAMEBUFFER,renderer.shadow.frame);
      gl.readPixels(0,0,1024,1024,gl.RGBA,gl.UNSIGNED_BYTE,data);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      return data.some((v,i)=>i%4===0 && v<250) && data.some((v,i)=>i%4===0 && v===255);
    }""")
    page.evaluate("""() => {
      renderer.setQuality('standard');
      window.before=JSON.stringify([race.player.x,race.player.y,race.time,race.player.lap]);
    }""")
    assert frame('standard-return')['drawCalls'] == baseline['drawCalls']
    page.evaluate("document.documentElement.dataset.gameEffects='15'")
    enhanced=frame('kart-enhanced')
    assert lamps()==sequence
    # The shadow and colour programs must agree on moving foliage. A render
    # without atmosphere or with reduced motion must retain the fixed trees.
    assert page.evaluate("""() => {
      const flags=document.documentElement.dataset;
      const wind=program=>Array.from(gl.getUniform(program.program,program.uniforms.uWind));
      const first=wind(renderer.detailMesh),depth=wind(renderer.film.depth);
      if(!first[1]||first[0]!==depth[0]||first[1]!==depth[1])return false;
      flags.gameMotion='reduced';renderer.draw(race);
      if(wind(renderer.detailMesh)[1]||wind(renderer.film.depth)[1])return false;
      delete flags.gameMotion;flags.gameEffects='11';renderer.draw(race);
      if(renderer.getTelemetry().wind)return false;
      flags.gameEffects='15';renderer.draw(race);
      return wind(renderer.detailMesh)[1]===first[1] && !gl.getError();
    }""")
    # A rejected allocation must preserve the complete light map. A stable
    # tier never reallocates a second time, even if the previous attempt failed.
    sizes=page.evaluate("""() => {
      const flags=document.documentElement.dataset;
      const start=renderer.shadow;
      const check=gl.checkFramebufferStatus.bind(gl);
      let attempts=0;
      gl.checkFramebufferStatus=()=>{attempts++;return gl.FRAMEBUFFER_UNSUPPORTED;};
      Object.assign(flags,{gameQuality:'performance',gameEffects:'1',gameEdges:'0'});
      renderer.draw(race);renderer.draw(race);
      gl.checkFramebufferStatus=check;
      if(renderer.shadow!==start||!gl.isFramebuffer(start.frame)||attempts!==1)
        throw Error('Rejected target leaked or was retried '+attempts);
      const sizes=[];
      for(const profile of ['balanced','performance','quality']){
        flags.gameQuality=profile;
        const old=renderer.shadow;
        renderer.draw(race);
        const first=renderer.shadow;
        renderer.draw(race);
        if(first!==renderer.shadow || gl.isFramebuffer(old.frame)||gl.isTexture(old.texture)
          ||gl.isRenderbuffer(old.depth)||gl.getError())throw Error('Incorrect shadow lifetime '+profile);
        const stats=renderer.getTelemetry();
        if(canvas.getBoundingClientRect().width!==960
          ||stats.backingWidth!==Math.round(960*renderer.profile.scale))throw Error('Layout drift '+profile);
        sizes.push(stats.shadowSize);
      }
      Object.assign(flags,{gameEffects:'15',gameQuality:'quality'});
      return sizes;
    }""")
    assert sizes==[768,512,1024],sizes
    assert enhanced['effects']==15 and not enhanced['qualityFallback'],enhanced
    page.evaluate("document.documentElement.dataset.gameEffects='0'")
    assert frame('kart-reset')['quality']=='standard'
    assert (args.output/'baseline.png').read_bytes()==(args.output/'kart-reset.png').read_bytes()
    suit=page.evaluate("""() => {
      // Use a mesh-derived, eight-direction chassis to keep the test asset-free.
      window.undressed=race.player.kartSpec;
      const spec=Fixture.getKartForHero('rei_kagetsu');
      const pilot={id:spec.heroId,universe:spec.universe};
      const {id}=Fixture.crossingSuits(pilot)[1];
      const activeSkin={kind:'crossing',id};
      race.player.kartSpec=Fixture.applyDriverPalettes([spec],[{...pilot,activeSkin}])[0];
      return id;
    }""")
    def check_helmet(stats):
        assert len(stats['drivers'])==1 and stats['drivers'][0]['source']==suit,stats['drivers']
        assert stats['drivers'][0]['status']=='ready'
    check_helmet(frame('kart-crossing'))
    atlas=page.evaluate("""() => {
      const sheet=document.createElement('canvas');
      sheet.width=800;sheet.height=340;
      const c=sheet.getContext('2d');
      c.fillStyle='#13233b';c.fillRect(0,0,sheet.width,sheet.height);
      for(let d=0;d<8;d++) {
        if(!race.drawCharacterKart2D(c,race.player,100+200*(d%4),165+170*(d>>2),180,128,d))return null;
      }
      const views=Array.from(race.driverBusts.values(),canvas=>canvas.toDataURL());
      return new Set(views).size===8 && sheet.toDataURL();
    }""")
    assert atlas
    (args.output/'kart-crossing-2d.png').write_bytes(base64.b64decode(atlas.split(',')[1]))
    page.evaluate("""async () => {
      renderer.setQuality('cinematic');
      const ext=gl.getExtension('WEBGL_lose_context');
      await new Promise(resolve=>{
        canvas.addEventListener('webglcontextrestored',resolve,{once:true});
        canvas.addEventListener('webglcontextlost',()=>setTimeout(()=>ext.restoreContext(),50),{once:true});
        ext.loseContext();
      });
    }""")
    restored=frame('restored')
    check_helmet(restored)
    # Rehearse all inputs on the same chassis. The fixture never moves
    # the kart, so the bitmap is the only changing driver component.
    posed=page.evaluate("""()=>{
      renderer.setQuality('standard');
      const p=race.player,initial={...p};
      const clear={steerInput:0,drift:0,boost:0,air:0,spin:0,brakeInput:false};
      const keys=[{},{steerInput:-1},{steerInput:1},{steerInput:-1,drift:.6},{steerInput:1,drift:.6},
        {boost:.7},{brakeInput:true},{air:.5},{spin:.4}];
      const motion=renderer.reducedMotion;
      const user=document.documentElement.dataset.gameMotion;
      renderer.reducedMotion=false;document.documentElement.dataset.gameMotion='system';
      const poses=keys.map(state=>{
        Object.assign(p,clear,state);renderer.draw(race);
        return renderer.getTelemetry().drivers.at(-1).action;
      });
      document.documentElement.dataset.gameMotion='reduced';
      renderer.draw(race);
      const frozen=renderer.getTelemetry().drivers.at(-1).action;
      Object.assign(p,initial);
      renderer.reducedMotion=motion;document.documentElement.dataset.gameMotion=user;
      let total=0;
      for(let d=0;d<8;d++)for(let j=0;j<9;j++){
        const stamp=renderer._driver(p.kartSpec,d,j);
        if(stamp.status==='ready'&&gl.isTexture(stamp.texture))total++;
      }
      return {poses,total,frozen,entries:renderer.driverTextures.size,error:gl.getError()};
    }""")
    assert posed==dict(poses=list(range(9)),total=72,frozen=0,entries=64,error=0),posed
    page.evaluate("race.player.kartSpec=undressed")
    assert restored['shadowDraws'] == 6 and restored['instances'] == 104
    page.evaluate("""() => {
      renderer.dispose();
      const get=gl.getExtension.bind(gl);
      gl.getExtension=n=> n==='ANGLE_instanced_arrays'? null : get(n);
      gl.checkFramebufferStatus=()=>gl.FRAMEBUFFER_UNSUPPORTED;
      window.renderer=new Fixture.KartRenderer3D(canvas,{quality:'cinematic'});
    }""")
    fallback=frame('fallback')
    assert fallback['instances']==0 and fallback['qualityFallback']=='framebuffer'
    assert fallback['drawCalls']==baseline['drawCalls']+79 and fallback['triangles']==baseline['triangles']
    assert page.evaluate("""() => {
      renderer.dispose();
      return before===JSON.stringify([race.player.x,race.player.y,race.time,race.player.lap]) && !gl.getError();
    }""")
    print('ANGLE, depth, quality switch, context restoration and fallback OK')
    browser.close()
