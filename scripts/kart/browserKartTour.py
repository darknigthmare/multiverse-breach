"""Reproducible WebGL scenes. The sampled time includes a blocking pixel read.
It is an offscreen workload on the chosen Chromium renderer, not player FPS.
"""
import argparse
import base64
import json
from pathlib import Path
from urllib.parse import unquote, urlsplit
from statistics import median
from playwright.sync_api import sync_playwright
from kartBrowserFixture import build_race_fixture

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', type=Path, required=True)
parser.add_argument('--driver-assets', type=Path, help='Local public directory for the playable driver sprites')
parser.add_argument('--chromium', default='/usr/bin/chromium')
parser.add_argument('--compare-batches',action='store_true',
                    help='Compare every stored image with the same draw without WEBGL_multi_draw')
parser.add_argument('--samples', type=int, default=8)
parser.add_argument('--width', type=int, default=800)
parser.add_argument('--height', type=int, default=450)
args = parser.parse_args()
args.output.mkdir(exist_ok=True, parents=True)
bundle = build_race_fixture()
worlds = {'nexus':'Nexus de Convergence','sea':'The Crownless Sea','grove':'Viridienne Ultime',
          'reef':'Thalassa Mnémique','desert':'Kemet: The Devoured Sun','rail':'Iron Tempest',
          'meridian':'Meridian Clockwork','neon':'Neon Requiem'}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=args.chromium,
        args=['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width':args.width, 'height':args.height})
    errors=[]
    page.on('pageerror', lambda e: errors.append(e.stack))
    page.route('**/*',lambda route: route.fulfill(content_type='text/html',body='<html></html>'))
    if args.driver_assets:
        public=args.driver_assets.resolve()
        def local_asset(route):
            file=(public/unquote(urlsplit(route.request.url).path).lstrip('/')).resolve()
            if file.is_relative_to(public) and file.is_file():
                route.fulfill(path=file)
            else:
                route.fulfill(status=404,body='')
        page.route('**/sprites/**',local_asset)
    page.goto('http://127.0.0.1/')
    page.set_content(f'<style>body{{margin:0}}canvas{{width:100vw;height:100vh}}</style><canvas width="{args.width}" height="{args.height}"></canvas>')
    page.route('**/fixture.js', lambda route: route.fulfill(content_type='application/javascript; charset=utf-8', body=bundle))
    page.add_script_tag(type='module',url='http://127.0.0.1/fixture.js')
    page.wait_for_function('!!window.Fixture')
    page.evaluate("""() => {
      const {EngineRace,KartRenderer3D,getKartUniverseTrackId}=Fixture;
      window.canvas=document.querySelector('canvas');
      window.gl=canvas.getContext('webgl',{preserveDrawingBuffer:true,alpha:false, antialias:true});
      window.renderer=new KartRenderer3D(canvas);
      window.loadWorld=world=>{
        window.race=new EngineRace(960,540,()=>{},getKartUniverseTrackId(world),{},null,null,{scouting:true});
        if(race.track.universe!==world)throw Error('Incorrect selection '+world);
        Fixture.equipCircuit(race);
        race.time=1.5;
        for(const driver of [race.player,...race.opponents])driver.kartSpec={...driver.kartSpec,driverSprite:null};
        race.player.speed=184;
      };
      window.position=(s,t=0)=>{
        const points=race.track.waypoints;
        const a=points[s],b=points[(s+1)%points.length];
        Object.assign(race.player,{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,angle:Math.atan2(b.y-a.y,b.x-a.x),_roadAnchor:null});
        renderer.camera=null;
      };
      const pixel=new Uint8Array(4);
      window.sample=()=>{
        const t=performance.now();
        renderer.draw(race);
        const cpu=performance.now();
        gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
        const end=performance.now();
        const error=gl.getError();
        if(error)throw Error('OpenGL '+error);
        return [cpu-t,end-t];
      };
    }""")
    compared={}
    def compare(name):
        # Both views use a frozen simulation. Keep readback and the
        # reference path entirely outside the measured frame series.
        result=page.evaluate("""()=>{
         const target=renderer.batches;
         if(!target)throw Error('Missing WEBGL_multi_draw');
         const draw=batch=>{
           renderer.batches=batch;
           renderer.camera=null;
           const timing=sample();
           const bytes=new Uint8Array(canvas.width*canvas.height*4);
           gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
           const {drawCalls,triangles,culledTriangles,batchRanges,qualityFallback}=renderer.getTelemetry();
           if(qualityFallback)throw Error(qualityFallback);
           return {drawCalls,triangles,culledTriangles,batchRanges,bytes,timing};
         };
         const old=draw(null),now=draw(target);
         let diff=0,peak=0;
         for(let i=0;i<old.bytes.length;i++){
            const d=Math.abs(now.bytes[i]-old.bytes[i]);
            if(d){diff++;peak=Math.max(peak,d);}
         }
         delete old.bytes; delete now.bytes;
         if(now.triangles+now.culledTriangles!==old.triangles)throw Error(JSON.stringify({old,now}));
         if(now.drawCalls>old.drawCalls)throw Error(JSON.stringify({old,now}));
         return {old,now,diff,peak};
        }""")
        assert result['diff']==0,(name,result)
        compared[name]=result

    def capture(name):
        if not args.driver_assets:
            name+='-scene'
        data=page.evaluate("canvas.toDataURL()")
        (args.output/(name+'.png')).write_bytes(base64.b64decode(data.split(',')[1]))
        if args.compare_batches:
            compare(name)
    def measure(name,mask,settings=None):
        page.evaluate('([mask,settings])=>Object.assign(document.documentElement.dataset,{gameEffects:mask},settings)',[mask,settings or {}])
        data=page.evaluate("""n=>{
          sample();sample();sample();
          return {times:Array.from({length:n},()=>sample()),stats:renderer.getTelemetry()};
        }""",args.samples)
        assert not data['stats']['qualityFallback'],data['stats']
        assert data['stats']['streetSectors']==9,data['stats']
        data.update(submit=median(t[0] for t in data['times']),sync=median(t[1] for t in data['times']))
        # Timings retain the driver-free fixture across revisions. With
        # --driver-assets those shots never masquerade as gameplay.
        data['drivers']=False
        capture(name+'-scene' if args.driver_assets else name)
        print(name,data['stats']['drawCalls'],data['stats']['triangles'],round(data['submit'],2),round(data['sync'],2),flush=True)
        return data
    report={}
    for key,world in worlds.items():
        page.evaluate('loadWorld',world)
        page.evaluate("Object.assign(document.documentElement.dataset,{gameQuality:'quality',gameSky:'cycle',gameWeather:'1',gameEdges:'0',gameMotion:'system'})")
        if key in ['nexus','sea']:
            report[key+'-standard']=measure(key+'-standard',0)
            report[key+'-max']=measure(key+'-max',15)
            if key=='sea':
                assert report[key+'-max']['stats']['reflectionWidth']==args.width//2
            for profile in ['balanced','performance']:
                data=measure(key+'-'+profile,15,dict(gameQuality=profile,gameEdges='1'))
                report[key+'-'+profile]=data
                assert data['stats']['profile']==profile and data['stats']['backingWidth']<args.width
                assert data['stats']['shadowSize']==(512 if profile=='performance' else 768)
            page.evaluate("document.documentElement.dataset.gameQuality='quality'")
        else:
            page.evaluate("document.documentElement.dataset.gameEffects='15';sample()")
            capture(key+('-max-scene' if args.driver_assets else '-max'))
        if args.driver_assets:
            page.evaluate("""world=>{
              race=new Fixture.EngineRace(960,540,()=>{},Fixture.getKartUniverseTrackId(world));
              Fixture.equipCircuit(race);
              race.time=1.5;race.player.speed=184;
              if(!race.passages)throw Error('Missing passage challenge');
              Object.assign(document.documentElement.dataset,{gameQuality:'quality',gameSky:'cycle',
                gameWeather:'1',gameEdges:'0',gameEffects:'15'});
              renderer.camera=null;
              sample();
            }""",world)
            page.wait_for_function("""()=>{
              const entries=renderer.getTelemetry().drivers;
              return [race.player,...race.opponents].every(racer=>entries.some(d=>
                d.status==='ready'&&!d.preview&&d.heroId===racer.kartSpec.heroId));
            }""",timeout=60000)
            profiles=[('standard',0,'quality'),('max',15,'quality'),
                      ('balanced',15,'balanced'),('performance',15,'performance')]
            for label,mask,tier in (profiles if key in ['nexus','sea'] else profiles[1:2]):
                page.evaluate("""([mask,tier])=>{
                  Object.assign(document.documentElement.dataset,
                    {gameQuality:tier,gameEdges:tier==='quality'?'0':'1',gameEffects:mask});
                  renderer.camera=null;sample();
                }""",[mask,tier])
                capture(key+'-'+label)
            page.evaluate("""()=>{
              Object.assign(document.documentElement.dataset,{gameQuality:'quality',gameEdges:'1'});
              race.countdown=0;position(0,0);sample();
            }""")
            capture(key+'-grid')
            page.evaluate("""()=>{
              for(const gate of race.passages.gates){
                Object.assign(race.player,{x:gate.x-gate.tx,y:gate.y-gate.tz,routeSegment:gate.index,
                  angle:gate.angle,speed:180,_roadAnchor:null});
                race.updateKart(race.player,1/60);
              }
              if(race.getRaceSummary().precision!==100 || !race.getTelemetry().passage.includes('100/100'))throw Error('Gate crossing');
              race.reset();race.time=1.5;race.player.speed=184;
              if(race.passages.best||race.passages.seen)throw Error('Reset failed');
            }""")
        page.evaluate("position(4,.3);sample()")
        assert page.evaluate('renderer.getTelemetry().streetSectors')==9
        capture(key+'-bend')
        if key in ['nexus','sea','grove','rail','reef','neon']:
            for scene,sky in [('bridge','day'),('tunnel','dusk')]:
                for position in ['enter','mid','jump','exit']:
                    stats=page.evaluate('''([scene,sky,stage])=>{
                      const b=renderer.scene.terrain.plan[scene];
                      const u={enter:-b.span/2-61,mid:0,jump:12,exit:b.span/2+50}[stage];
                      Object.assign(race.player,{x:b.x+b.tx*u,y:b.z+b.tz*u,angle:Math.atan2(b.tz,b.tx),air:stage==='jump'?.28:0});
                      Object.assign(document.documentElement.dataset,{gameSky:sky,gameEdges:'1'});
                      renderer.camera=null;
                      const prev=JSON.stringify([race.player.x,race.player.y,race.time,race.player.air,race.player.lap]);
                      sample();
                      if(prev!==JSON.stringify([race.player.x,race.player.y,race.time,race.player.air,race.player.lap]))throw Error('Draw mutated race');
                      return renderer.getTelemetry();
                    }''',[scene,sky,position])
                    assert stats['wind'] and stats['weatherCount'] and not stats['qualityFallback'],stats
                    capture('-'.join([key,scene,position]))
            page.evaluate("renderer.setCameraMode('overview');sample()")
            capture(key+'-map')
            page.evaluate("renderer.setCameraMode('chase');position(0,0)")
            for sky in ['dawn','day','dusk','night']:
                page.evaluate("sky=>{document.documentElement.dataset.gameSky=sky;renderer.camera=null;sample()}",sky)
                capture(key+'-'+sky)
            page.evaluate("document.documentElement.dataset.gameWeather='0';sample()")
            assert page.evaluate('!renderer.getTelemetry().weatherCount && renderer.getTelemetry().wind===0')
            page.evaluate("Object.assign(document.documentElement.dataset,{gameWeather:'1',gameMotion:'reduced',gameSky:'cycle'});sample()")
            assert page.evaluate('!renderer.getTelemetry().weatherCount && renderer.getTelemetry().wind===0')
            assert page.evaluate('renderer.getTelemetry().solarHour')==7
            page.evaluate("document.documentElement.dataset.gameEffects='0';sample()")
            assert page.evaluate('!renderer.sea && renderer.getTelemetry().solarHour===null')

    assert not errors,errors
    page.evaluate('renderer.dispose()')
    browser.close()
    if args.compare_batches:
        assert compared and any(r['now']['culledTriangles'] for r in compared.values())
        (args.output/'comparisons.json').write_text(json.dumps(compared,indent=2))
    (args.output/'report.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
