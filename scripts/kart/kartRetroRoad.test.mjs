import test from 'node:test';
import assert from 'node:assert/strict';
import {EngineRace} from '../../src/game/engineRace.js';
import {getKartUniverseTracks} from '../../src/game/kart/kartTracks.js';
import {paintRetroSky,relativeDistance,retroAir} from '../../src/game/kart/kartRetroRoad.js';
import {KartLesson} from '../../src/game/kart/kartSchool.js';
import {kartTopography} from '../../src/game/kart/kartTopography.js';
import {AIR} from '../../src/game/sceneOptics.js';

globalThis.Image=class {complete=false;naturalWidth=0;};
const tracks=Object.values(getKartUniverseTracks());
function mock(){
  const lengths=new Map();
  const context=new Proxy({canvas:{width:960,height:540},globalAlpha:1},{
    get(obj,key){
      if(key in obj)return obj[key];
      if(key==='createRadialGradient'||key==='createLinearGradient')return ()=>({addColorStop(){}});
      return obj[key]=(...args)=>{
        for(const arg of args)if(typeof arg==='number'&&!Number.isFinite(arg))throw Error(key+' '+arg);
        lengths.set(key,(lengths.get(key)||0)+1);
      };
    }
  });
  return {context,lengths};
}

test('A continuous surface reaches the horizon, with exactly the same deck, tunnel and kerb positions as the model',t=>{
  const bridges=new Set(),bores=new Set(),plants=new Set();
  let passed=0,painted=0;
  const {context,lengths}=mock();
  for(const raw of tracks){
    const engine=new EngineRace(960,540,()=>{},raw.id);
    const plan=kartTopography(engine.track);
    plants.add(plan.planting);
    bridges.add(plan.bridge.kind);bores.add(plan.tunnel.kind);
    for(const gate of [plan.bridge,plan.tunnel]){
      const {x,z:y,index,tx,tz}=gate;
      Object.assign(engine.player,{x,y,angle:Math.atan2(tz,tx)});
      engine.reanchorKartRoute(engine.player,{segment:index});
      const before=JSON.stringify(engine.player);
      const {strips,covered,ornaments}=engine.getProjectedTrackSegments();
      assert.equal(covered,gate===plan.tunnel,raw.universe);
      assert.ok(strips.length>=36);
      assert.ok(Math.abs(strips[0].a.y-engine.getRaceCameraHorizon())<1e-6);
      assert.ok(strips.at(-1).b.y>=engine.height);
      assert.ok(ornaments.some(r=>r.span?.site===gate));
      let span=0;
      for(let i=0;i<strips.length;i++){
        const {a,b,span:entry}=strips[i];
        if(entry?.site===gate)span+=a.gap-b.gap;
        if(i>0)assert.equal(a,strips[i-1].b);
        assert.ok(a.y<=b.y&&b.w>=a.w&&a.w>0);
      }
      const backRange=-strips.at(-1).b.gap;
      assert.ok(Math.abs(span-(gate.span*.5+Math.min(gate.span*.5,backRange)))<1e-4);
      const mark=engine.projectRoadObject({x,y},index);
      assert.ok(Math.abs(mark.y-(engine.height-92))<1e-6);
      engine.drawRearRoad(context);
      engine.drawProjectedRaceObjects(context,null);
      assert.equal(JSON.stringify(engine.player),before);
      passed++;
    }
    for(const pad of engine.track.routeChoices){
      const angle=pad.angle;
      Object.assign(engine.player,{x:pad.x,y:pad.y,angle});
      engine.reanchorKartRoute(engine.player,{segment:pad.roadAnchor});
      const p=engine.projectRoadObject(pad);
      const center=engine.projectRallyRoad(0,0);
      assert.ok(Math.abs(p.y-center.y)<.001);
      assert.ok(Math.abs(p.x-center.x)<engine.getRearRoadHalfWidth(p.t));
      assert.equal(Math.sign(p.x-center.x),pad.side);
      painted++;
    }
    engine.dispose();
  }
  assert.equal(passed,1050);
  assert.equal(painted,2100);
  assert.equal(bridges.size,4);assert.equal(bores.size,9);
  assert.equal(lengths.get('save'),lengths.get('restore'));
  t.diagnostic(JSON.stringify({passed,painted,bridges:bridges.size,tunnels:bores.size,plants:plants.size}));
});

test('Retro views follow frame time and ground anchors on both sides of the lap seam',()=>{
  assert.equal(relativeDistance(1200,5,1215),-20);
  assert.equal(relativeDistance(5,1200,1215),20);
  const run=new KartLesson(tracks[0].id);
  run.start();
  while(run.phase==='drive')run.step({laneAssist:true});
  for(let i=0;i<run.samples.length;i++){
    const image=run.stateAt(i);
    const road=image.getPlayerRoadAnchor();
    assert.equal(image.player.routeSegment,road.segment);
    assert.ok(Math.abs(image.player.routeProgress-image.getRouteProgress(road))<.00001);
  }
  run.dispose();
});

test('The atmosphere switch covers the 2D weather while reduced motion and tunnel roofs suppress it',()=>{
  const game=new KartLesson(tracks.find(t=>t.universe==='Thalassa Mnémique').id);
  const engine=game.engine;
  const config={dataset:{gameEffects:'0',gameSky:'night',gameWeather:'1'}};
  assert.equal(retroAir(engine,config),null);
  config.dataset.gameEffects=String(AIR);
  const light=retroAir(engine,config);
  assert.equal(light.weather,'plankton');
  assert.equal(light.night,1);
  const {context,lengths}=mock();
  paintRetroSky(context,engine,{covered:true},light);
  assert.equal(lengths.get('ellipse'),undefined);
  paintRetroSky(context,engine,{covered:false},light);
  assert.ok(lengths.get('ellipse')>30);
  config.dataset.gameMotion='reduced';
  assert.equal(retroAir(engine,config).weather,null);
  config.dataset.gameMotion='full';
  config.dataset.gameWeather='0';
  assert.equal(retroAir(engine,config).weather,null);
  game.dispose();
});
