import test from 'node:test';
import assert from 'node:assert/strict';
import { kartTopography, project, localWorks, distanceFromTrack } from '../../src/game/kart/kartTopography.js';
import { makePassages, crossPassage, passageHint } from '../../src/game/kart/kartPassages.js';
import { applyRaceResult, normalizeKartCareer } from '../../src/game/kartCareer.js';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { createKartTerrain } from '../../src/game/kart/kart3DMath.js';
import { raceLight, precipitation } from '../../src/game/kart/kartSky.js';

const tracks = Object.values(getKartUniverseTracks());

test('The two works clear every roadway, including hairpins, and the deck stands above the riverbed', () => {
  let coasts = 0, named = 0;
  const bridges = new Set(), tunnels = new Set(), planting = new Set();
  for (const track of tracks) {
    const source = JSON.stringify(track);
    const plan = kartTopography(track), terrain = createKartTerrain(track);
    assert.ok(plan, track.id);
    assert.equal(plan, terrain.plan);
    const {bridge,tunnel,half} = plan;
    bridges.add(bridge.kind);
    tunnels.add(tunnel.kind);
    planting.add(plan.planting);
    assert.notEqual(bridge.index, tunnel.index);
    assert.ok(Math.hypot(bridge.x - tunnel.x, bridge.z - tunnel.z) > 170);
    for (const site of [bridge,tunnel]) {
      assert.ok(site.span >= 44);
      assert.equal(site.name.length, 2);
      for (let u = -site.span / 2; u <= site.span / 2; u++) {
        const [x,z] = project(site,u,0);
        const level = terrain(x,z);
        assert.ok(Number.isFinite(level) && terrain.bed(x,z) < level);
        for (const v of [-site.margin,site.margin]) {
          assert.ok(distanceFromTrack(plan,...project(site,u,v)) > half + 7.99,track.id);
        }
      }
    }
    const bed = terrain.bed(bridge.x,bridge.z);
    assert.ok(bed + 10 < terrain(bridge.x,bridge.z));
    if (plan.coastal) {
      coasts++;
      assert.ok(bed < 0);
      assert.ok(terrain(bridge.x,bridge.z) > 0);
    }
    if (localWorks[track.universe]) {
      named++;
      assert.notEqual(bridge.name[0], 'Pont');
      assert.notEqual(tunnel.name[1], 'Tunnel');
    }
    assert.equal(JSON.stringify(track), source);
  }
  assert.deepEqual([tracks.length,coasts,named,bridges.size,tunnels.size],[525,36,24,4,9]);
  assert.ok(planting.size >= 12);
  assert.equal(kartTopography({waypoints:[]}),null);
});

test('Weather follows the district, stops with reduced motion and loops seamlessly every 144 s', () => {
  const effects = new Set();
  for (const track of tracks) {
    const scene = {environment: track.environment, haze:[.25,.25,.25]};
    const light = (t,still=false,active=true,data={}) => raceLight(scene,track,t,still,active,data);
    const day = light(30), night = light(102);
    assert.equal(day.hour,12);
    assert.equal(night.hour,0);
    assert.ok(day.night < night.night);
    assert.ok(precipitation[day.weather],track.universe);
    effects.add(day.weather);
    assert.deepEqual(light(30+144),day);
    assert.equal(light(30,true).weather,null);
    assert.deepEqual(light(59,true),light(31,true));
    assert.equal(light(0,false,false).hour,null);
    assert.equal(light(0,false,true,{gameWeather:'0'}).weather,null);
    assert.equal(light(72,false,true,{gameSky:'night'}).hour,23);
    for (const t of [66,138]) {
      const a=light(t-.01),b=light(t+.01);
      assert.ok(a.sun.every((v,i)=>Math.abs(v-b.sun[i])<.03));
    }
  }
  assert.equal(effects.size,Object.keys(precipitation).length);
});

function pass(state,gate,lap,offset=0,from=-6,to=5,segment=gate.index) {
  const [x,y] = project(gate,from,offset);
  const [tx,ty] = project(gate,to,offset);
  crossPassage(state,x,y,{x:tx,y:ty,lap},segment,3);
}

test('Precision requires two different forward crossings on the same lap of each of the 525 tracks',()=>{
  for (const track of tracks) {
    const state=makePassages(track),[a,b]=state.gates;
    const [x,y]=project(a,-31,0);
    assert.ok(passageHint(state,{x,y},a.index,0,'en').includes(a.name[1]));
    for(const lang of ['fr','en']){
      const label=passageHint(state,{x,y},a.index,0,lang,true);
      assert.match(label,/^.{1,26} · \d+ m$/u);
    }
    pass(state,a,0,0,6,-6);
    pass(state,a,0,0,-12,35);
    pass(state,a,0,0,-6,5,b.index);
    assert.equal(state.hits,0);
    pass(state,a,0,a.radius*1.1);
    pass(state,a,0);
    pass(state,b,0);
    assert.equal(state.hits,1);
    assert.equal(state.best,0);
    pass(state,a,1,a.radius*.5);
    assert.equal(state.best,0);
    pass(state,b,1);
    assert.equal(state.best,75);
    assert.equal(state.bestLap,2);
    pass(state,b,2);
    pass(state,a,2);
    assert.equal(state.best,100);
    assert.equal(state.bestLap,3);
    assert.ok(passageHint(state,{x,y},a.index,3,'fr').includes('100/100'));
  }
});

test('Only a higher precision score sticks, without changing coins, XP or grade',()=>{
  let career=normalizeKartCareer({xp:4,precision:{a:87,b:101,c:'100',d:-1,e:8.7}});
  assert.deepEqual(career.precision,{a:87});
  for(const precision of [76,NaN,null,102,90.4,90,88])career=applyRaceResult(career,{trackId:'a',precision});
  assert.deepEqual(career.precision,{a:90});
  assert.equal(career.xp,4);
  assert.equal(career.fragments,0);
});
