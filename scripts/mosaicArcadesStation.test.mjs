import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { filterCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { trialSummary } from '../src/game/mosaicDistrictTrials.js';
import { arcadeRoute } from './fixtures/arcadeRoute.mjs';
import { arcadeStationRoute } from './fixtures/arcadeStationRoute.mjs';
import {
  enterArcade,arcadePlan,arcadeStep,arcadeRecord,transactArcade,atArcadeExit
} from '../src/game/mosaicArcades.js';
import { arcadeStation, stationFloor, dutyAt, departureIn } from '../src/game/mosaicArcadesStation.js';

const worlds=Object.keys(interiorPlans);
test('Arcades · all halls and platforms can be crossed on foot, shifts stay on the floor',t=>{
  for(const level of ['hall','platform']){
    const layouts=new Set();
    let total=0;
    for(const world of worlds){
      const p=arcadePlan(interiorFor(world)),st=arcadeStation(p);
      const reachable=new Set([st.stops[0].lift]);
      for(const at of reachable)for(const d of [1,-1,43,-43]){
        if(stationFloor(p,level,at+d))reachable.add(at+d);
      }
      layouts.add(st[level].map((_,at)=>reachable.has(at)?'1':'0').join(''));
      assert.equal(reachable.size,st[level].filter((_,at)=>stationFloor(p,level,at)).length,world+' '+level);
      total+=reachable.size;
      for(const stop of st.stops){
        assert.ok(reachable.has(stop.lift));
        if(level==='hall')assert.ok(reachable.has(stop.door));
        else assert.ok(reachable.has(stop.dock) && reachable.has(stop.relay));
        const worker=stop.staff[level];
        const states=new Set();
        for(let turn=0;turn<worker.period;turn++){
          const {at,duty}=dutyAt(worker,turn);
          assert.ok(reachable.has(at));
          states.add(duty);
          assert.ok([0,1,43].includes(Math.abs(at-dutyAt(worker,turn+1).at)));
        }
        assert.equal(states.size,4);
      }
    }
    t.diagnostic(level+' · '+layouts.size+' layouts, '+total+' walkable tiles');
    assert.equal(layouts.size,525);
  }
});

test('both directions, with and without rooftop signal, earn the repair stamp and gold upon delivery',t=>{
  for(const roof of [false,true]){
    const lengths=[];
    for(const name of worlds){
      const p=arcadePlan(interiorFor(name)),id=getUniverseHubId(name);
      for(const wing of [0,1]){
        const {moves,milestones}=arcadeStationRoute(p,wing,roof);
        assert.equal(moves[milestones.ride-1],'2');
        const progress=transactArcade({},id,p.room,wing,{world:name,wing,moves,type:'crossArcade'});
        const receipt=arcadeRecord(progress,id,p.room,wing);
        assert.equal(receipt?.station,moves.length,name);
        assert.equal(receipt.gold,moves.length);
        assert.equal(Boolean(receipt.beacon),roof);
        lengths.push(moves.length);
      }
    }
    assert.equal(lengths.length,1050);
    t.diagnostic(lengths.length+' trips '+(roof?'with':'without')+' rooftop beacon, '+Math.min(...lengths)+'–'+Math.max(...lengths)+' turns');
  }
});

test('6 train routes per district respect ticket and timetable, the rooftop beacon calls an express',t=>{
  let trips=0;
  for(const world of worlds){
    const p=arcadePlan(interiorFor(world));
    const {stops}=arcadeStation(p);
    for(const from of stops)for(const to of stops){
      if(from===to)continue;
      trips++;
      const key=String(to.k+1);
      const s={...enterArcade(p,0),level:'platform',at:from.dock,ticket:true};
      for(let turn=0;turn<8;turn++){
        const off={...s,turn,ticket:false};
        assert.equal(arcadeStep(p,off,key),off);
        const here={...s,turn};
        assert.equal(arcadeStep(p,here,key).at,departureIn(from,here)?from.dock:to.dock);
        assert.equal(arcadeStep(p,{...here,beam:true},key).at,to.dock);
        assert.equal(arcadeStep(p,here,String(from.k+1)),here);
      }
    }
  }
  t.diagnostic(trips+' routes');
});

test('no premature exits, no forged repairs, independent times survive normalization and replay',()=>{
  const world='Nexus de Convergence',id=getUniverseHubId(world),room=interiorFor(world),p=arcadePlan(room);
  const old=arcadeRoute(p,0),{moves,milestones}=arcadeStationRoute(p,0,true);
  const submit=(progress,moves)=>transactArcade(progress,id,room,0,{world,type:'crossArcade',moves,wing:0});
  const first=submit({},old);
  assert.equal(submit(first,moves.slice(0,milestones.repair)),null);
  const d={id,universe:world};
  const query=(progress,filter)=>filterCityAtlas({entries:[{district:d,views:[],challenge:trialSummary(d,progress,'fr')}]},{filter}).length;
  const second=submit(first,moves);
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(submit(second,old))));
  const entry=saved.cityArcades[id][0];
  assert.equal(entry.best,old);assert.equal(entry.gold,old);
  assert.equal(entry.beacon,moves);assert.equal(entry.station,moves);
  assert.equal(query(saved,'restoredStations'),1);
  entry.station=old;
  assert.equal(arcadeRecord(saved,id,room,0).station,0);
  assert.equal(query(saved,'restoredStations'),0);
  const street=enterArcade(p,0);
  assert.equal(arcadeStep(p,street,'N'),street);
  const invalid={...street,level:'hall',at:p.end[1],sold:3};
  assert.equal(atArcadeExit(p,invalid),false);
  assert.equal(arcadeStep(p,invalid,'constructor'),invalid);
});

test('the station is optional, all six doors round-trip, a repeated ride cannot move the outage',()=>{
  const plan=arcadePlan(interiorFor('Neon Requiem')),station=arcadeStation(plan);
  for(const stop of station.stops){
    const street={...enterArcade(plan,0),at:stop.till};
    const hall=arcadeStep(plan,street,'N');
    assert.equal(hall.at,stop.door);
    assert.equal(hall.level,'hall');
    assert.equal(arcadeStep(plan,hall,'N').at,stop.till);
    const landing={...hall,at:stop.lift};
    const platform=arcadeStep(plan,landing,'H');
    assert.equal(platform.level,'platform');
    assert.equal(arcadeStep(plan,platform,'N'),platform);
    assert.deepEqual(arcadeStep(plan,platform,'H'),{...landing,turn:3});
    assert.equal(arcadeStep(plan,{...platform,at:stop.relay},'E').tool,undefined);
    const ticket={...platform,at:stop.dock,beam:true,ticket:true};
    const dest=(stop.k+1)%3;
    const a=arcadeStep(plan,ticket,String(dest+1));
    const b=arcadeStep(plan,a,String(stop.k+1));
    assert.equal(b.at,stop.dock);
    assert.equal(b.stop,dest);
    assert.ok(!b.repaired);
  }
});
