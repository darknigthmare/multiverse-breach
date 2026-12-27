import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA, getExtinctionArena } from '../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { panelDesign,fieldCrests,carvePanel } from '../src/game/extinctionEnamel.js';
import { extinctionLightProjection,extinctionFace } from '../src/game/extinctionGeometry.js';
import { fieldProfile,fieldLight } from '../src/game/extinctionSky.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { originalHorizons } from '../src/game/originalHorizons.js';
import { precipitation } from '../src/game/sceneDaylight.js';
import { transformPoint4 } from '../src/game/kart/kart3DMath.js';

test('every district uses its own profile in each FPS mode before the home of the selected runner',()=>{
  let inspected=0,painted=0;
  const families=new Set(),air=new Set();
  for(const name of ['extraction','last_signal','infestation','hunt']){
    const base=getExtinctionArena(name);
    assert.equal(fieldProfile(base,'Thalassa Mnémique').design.key,'tide');
    for(const universe of Object.keys(interiorPlans)){
      const arena=createExtinctionResonance(base,universe);
      assert.ok(arena,universe);
      const shelters=arena.obstacles.filter(b=>extinctionFace(b)==='enamel');
      for(const wing of ['west','east'])assert.ok(shelters.some(b=>b.id.endsWith(wing)),universe);
      const panel=panelDesign(universe,arena.accent);
      assert.equal(panel.grid.length,9);
      const p=fieldProfile(arena,'The Aether Crown');
      assert.equal(p.universe,universe);
      assert.ok(p.family,universe);
      assert.ok(precipitation[p.air],universe);
      assert.ok(p.design,universe);
      if(p.design.room){
        assert.equal(p.design.world,universe);
        assert.equal(p.design.room.length,3);
      }else{
        assert.equal(p.design,originalHorizons[universe]);
        assert.equal(panel.symbol,fieldCrests[p.design.key][1]);
        painted++;
      }
      if(p.family==='underwater')assert.equal(p.air,'plankton');
      if(['manor','orbital','lab','stage','board'].includes(p.family))assert.notEqual(p.air,'rain');
      air.add(p.air);families.add(p.family);inspected++;
    }
  }
  assert.equal(air.size,12);
  assert.equal(families.size,27);
  assert.equal(inspected,2100);
  assert.equal(painted,96);
});

test('static skies and reduced motion freeze the sun, a moving cycle reuses the map between light steps',()=>{
  const profile=fieldProfile(EXTINCTION_ARENA,'Neon Requiem');
  const get=(t,still=false,gameSky='cycle',gameWeather='1')=>fieldLight(profile,t,still,{gameSky,gameWeather});
  assert.equal(get(60).weather,'rain');
  assert.equal(get(200,true).weather,null);
  assert.equal(get(200,false,'cycle','0').weather,null);
  assert.deepEqual(get(0,true),get(660,true));
  assert.deepEqual(get(0).sun,get(60*144).sun);
  assert.deepEqual(get(0).sun,get(7).sun);
  assert.notDeepEqual(get(7).sun,get(8).sun);
  assert.equal(get(7).seconds,7/60);
  for(const [preset,expected] of [['dawn',6.25],['day',12],['dusk',17.75],['night',23]]){
    const light=get(359,false,preset);
    assert.equal(light.hour,expected);
    assert.deepEqual(light.sun,get(1867,true,preset).sun);
    assert.ok(light.sun[2]>0);
    const m=extinctionLightProjection(EXTINCTION_ARENA,light.sun);
    const world=[2,18,.5];
    const a=transformPoint4(m,world),b=transformPoint4(m,world.map((v,i)=>v+light.sun[i]));
    for(const i of [0,1])assert.ok(Math.abs(a[i]-b[i])<1e-5);
    assert.ok(b[2]<a[2]);
    for(const x of [-10,10])for(const y of [-3,30]){
      assert.ok(transformPoint4(m,[x,y,4]).slice(0,3).every(v=>Math.abs(v)<1));
    }
  }
});

test('carved normals follow the raised rim, grooves occlude and reflective metal stays independent of colour',()=>{
  const data=new Uint8ClampedArray(5*5*4);
  for(let i=0;i<25;i++){
    const x=i%5;
    data.set([x===2?180:60,x===1?227:0,x===3?210:0,255],i*4);
  }
  const {relief,finish}=carvePanel(data,5,5);
  const x=4*12;
  assert.ok(relief[x-4]<100&&relief[x+4]>155);
  assert.equal(relief[x+2],255);assert.ok(relief[x-2]<255);
  assert.equal(relief[x+3],180);
  assert.ok(finish[x-4]<finish[x]);
  assert.equal(finish[x-3],227);
  assert.equal(finish[x+6],210);
  assert.equal(Object.keys(fieldCrests).length,24);
  assert.equal(new Set(Object.values(fieldCrests).map(([,d])=>d)).size,24);
});
