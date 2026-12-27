import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { route } from './fixtures/mosaicLaneRoute.mjs';
import { getMosaicCityLayout,getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles,isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { arcadePlan } from '../src/game/mosaicArcades.js';
import { lanesFor } from '../src/game/mosaicLanes.js';
import { tramLine } from '../src/game/mosaicLaneTransit.js';
import { districtShuttle,boardCityShuttle,leaveCityShuttle,stepCityShuttle } from '../src/game/mosaicCityShuttle.js';

const worlds=districts.filter(d=>d.universe);
const district=worlds.find(d=>d.universe==='Thalassa Mnémique');
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function visit(d,opened=false,alternate=false) {
  const plan=lanesFor(arcadePlan(interiorFor(d.universe)));
  const entry={world:d.universe,runs:alternate?[route(plan,0,2),route(plan,2,1)]:[route(plan,0,1),route(plan,1,2)],
    service:tramLine(plan).trips.at(alternate?-1:0).code,edition:plan.edition};
  const progress={cityLanes:{[d.id]:entry},cityRelays:opened?{[d.id]:{A:true,B:true}}:{}};
  const layout=getMosaicCityLayout(d,progress);
  const line=districtShuttle(d,layout,progress);
  const obstacles=[...getMosaicSceneObstacles(d,d.zones),...getMosaicLayoutObstacles(layout)];
  return {line,entry,progress,layout,state:{player:{...d.spawn},keys:{},npcs:[],obstacles}};
}

test('Both votes and a replayable service in the same world are necessary to carry passengers',()=>{
  const {line,entry,layout,progress,state}=visit(district);
  assert.ok(line.open&&line.optimal);
  const check=patch=>districtShuttle(district,layout,{cityLanes:{[district.id]:{...entry,...patch}}});
  assert.equal(check({runs:[]}),null);
  assert.equal(check({world:worlds[0].universe}),null);
  assert.equal(check({runs:entry.runs.slice(0,1)}).open,false);
  assert.equal(check({runs:[entry.runs[0],entry.runs[0]]}).open,false);
  assert.equal(check({service:'111111'}).open,false);
  assert.equal(check({service:undefined}).open,false);
  assert.equal(districtShuttle(districts[0],layout,progress),null);
  assert.equal(boardCityShuttle(state,district,line,'P4'),false);
  assert.equal(boardCityShuttle(state,worlds[0],line,'A'),false);
  assert.equal(state.destination,undefined);
});

function follow(state,d,line,code,interval){
  assert.ok(boardCityShuttle(state,d,line,code),d.universe);
  const seen=[];
  let frame=0;
  while(++frame*interval<60000){
    const from={...state.player};
    const tick=stepCityShuttle(state,d,line,interval);
    assert.ok(tick&&!tick.blocked,d.universe);
    assert.ok(distance(from,state.player)<=interval*.45+1e-6,d.universe);
    assert.ok(!isMosaicPositionBlocked(state.player,state.obstacles),d.universe);
    if(tick.arrival){
      assert.ok(distance(tick.arrival,state.player)<=64,d.universe);
      seen.push(tick.arrival.code);
    }
    if(tick.end)break;
  }
  assert.deepEqual(seen,code==='tour'?['A','B','P1','P2','P3','D']:[code],d.universe);
  assert.equal(state.destination,null);
  assert.equal(state.destinationRoute,null);
  return frame*interval;
}

test('All tours and direct routes obey collisions, with both open and closed gates',t=>{
  const times=[];
  for(const [i,d] of worlds.entries())for(const open of [false,true]){
    const {line,progress,state,layout}=visit(d,open,!open);
    const original=JSON.stringify(progress);
    assert.ok(line.open,d.universe);
    assert.equal(layout.gate.opened,open);
    assert.equal(line.optimal,open);
    assert.ok(line.stops.every(stop=>stop.fr&&stop.en));
    const interval=1000/[20,30,60,120][(i+Number(open))%4];
    times.push(follow(state,d,line,'tour',interval));
    assert.ok(distance(d.spawn,state.player)<=1);
    for(const stop of line.stops){
      state.player={...d.spawn};
      follow(state,d,line,stop.code,50);
    }
    assert.equal(JSON.stringify(progress),original);
  }
  assert.equal(times.length,1050);
  t.diagnostic('6300 tour stops and 6300 express trips · tours '+Math.floor(Math.min(...times))+'–'+Math.ceil(Math.max(...times))+' ms');
});

test('Express trips use the kerb if a resident occupies a platform, even after departure',()=>{
  for(const late of [false,true]){
    const {line,state}=visit(district);
    const terminal=line.stops[0],npc={...terminal};
    if(!late)state.npcs.push(npc);
    assert.ok(boardCityShuttle(state,district,line,'A'));
    for(let i=0;i<500;i++){
      if(i===2&&late)state.npcs.push(npc);
      const tick=stepCityShuttle(state,district,line,32);
      assert.ok(distance(npc,state.player)>=27.9);
      if(tick.end){
        assert.equal(tick.arrival,terminal);
        break;
      }
    }
    assert.equal(state.destination,null);
    assert.deepEqual(npc,terminal);
    assert.ok(distance(npc,state.player)<40);
  }
});

test('Walking input, alighting, a different line and challenges all take precedence',()=>{
  const {line,state}=visit(district);
  for(const key of ['flowRun','trialRun','relayRun']){
    state[key]={};
    assert.equal(boardCityShuttle(state,district,line,'B'),false);
    delete state[key];
  }
  assert.ok(boardCityShuttle(state,district,line,'P1'));
  state.keys={d:true};
  assert.equal(stepCityShuttle(state,district,line,16),null);
  assert.equal(state.destination,null);
  state.keys={};
  assert.ok(boardCityShuttle(state,district,line,'P1'));
  assert.ok(leaveCityShuttle(state));
  assert.equal(leaveCityShuttle(state),false);
  assert.ok(boardCityShuttle(state,district,line,'P2'));
  assert.equal(stepCityShuttle(state,district,null,16),null);
  assert.equal(state.destination,null);
  assert.equal(state.destinationRoute,null);
  assert.deepEqual([state.player.x,state.player.y],[district.spawn.x,district.spawn.y]);
});
