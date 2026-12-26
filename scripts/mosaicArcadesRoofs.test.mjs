import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { counterOutfit } from '../src/game/mosaicCounter.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { filterCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { trialSummary } from '../src/game/mosaicDistrictTrials.js';
import { arcadeRoute } from './fixtures/arcadeRoute.mjs';
import { arcadeRoofRoute } from './fixtures/arcadeRoofRoute.mjs';
import {
  enterArcade,arcadePlan,arcadeRoofs,arcadeFloor,arcadeStep,arcadeRecord,
  residentAt,roofCalmIn,roofOpen,transactArcade,equippedPennant,atArcadeExit
} from '../src/game/mosaicArcades.js';

const worlds=Object.keys(interiorPlans);
test('525 roof plans have connected decks and all weather bypasses, even if both short bridges swing shut',t=>{
  const layouts=new Set();
  let total=0;
  for(const name of worlds){
    const p=arcadePlan(interiorFor(name)),r=arcadeRoofs(p);
    layouts.add(r.tiles.map(v=>v||' ').join(''));
    assert.equal(r.stairs.length,6);
    assert.equal(r.gusts.size,2);
    assert.equal(r.walkers.length,3);
    const reach=new Set([r.stairs[0]]);
    for(const at of reach)for(const d of [1,-1,43,-43]){
      if(arcadeFloor(p,at+d,true) && !r.gusts.has(at+d))reach.add(at+d);
    }
    assert.equal(reach.size+2,r.tiles.filter(Boolean).length,name);
    total+=reach.size+2;
    for(const at of r.stairs){
      assert.ok(reach.has(at));
      const s={...enterArcade(p,0),at};
      assert.equal(p.tiles[at],'i');
      const up=arcadeStep(p,s,'H');
      assert.ok(up.high);
      assert.deepEqual(arcadeStep(p,up,'H'),{...s,turn:2});
    }
    for(const [at,shift] of r.gusts){
      const s={...enterArcade(p,0),at:at-1,high:true,turn:7-shift};
      assert.equal(arcadeStep(p,s,'R'),s);
      assert.equal(arcadeStep(p,{...s,beam:true},'R').at,at);
      assert.equal(arcadeStep(p,arcadeStep(p,s,'W'),'R').at,at);
    }
    assert.ok(reach.has(r.beacon));
    for(const w of r.walkers){
      const tiles=new Set();
      for(let j=0;j<w.speed*12;j++){
        const pos=residentAt(w,j);
        assert.ok(reach.has(pos));tiles.add(pos);
        assert.ok([0,1,43].includes(Math.abs(pos-residentAt(w,j+1))));
      }
      assert.equal(tiles.size,12);
    }
  }
  assert.equal(layouts.size,525);
  t.diagnostic(total+' walkable tiles upstairs');
});

test('both directions restore all lights, launch the beacon, then deliver with all gems in 525 districts',t=>{
  const totals=[];
  let waits=0,crossings=0,detours=0;
  for(const name of worlds){
    const p=arcadePlan(interiorFor(name)),r=arcadeRoofs(p);
    for(const wing of [0,1]){
      const {moves}=arcadeRoofRoute(p,wing);
      let s=enterArcade(p,wing);
      const spans=new Set();
      for(const key of moves){
        const next=arcadeStep(p,s,key);
        assert.notEqual(s,next);
        if(next.high && [14,28].includes(next.at%43) && next.at!==s.at){
          assert.ok(roofOpen(p,next.at,s));
          spans.add(next.at%43);
          if(!r.gusts.has(next.at))detours++;
        }
        if(key==='W' && s.high)waits++;
        if(next.high)assert.equal(next.glass,0);
        if(!s.beam && next.beam){
          assert.equal(s.lights,7);
          assert.equal(s.at,r.beacon);
          assert.equal(roofCalmIn(p,s),0);
        }
        s=next;
      }
      assert.equal(spans.size,2,name);
      crossings+=spans.size;
      assert.ok(s.beam && !s.high);
      assert.equal(s.glass,7);
      assert.ok(atArcadeExit(p,s));
      const id=getUniverseHubId(name);
      const saved=transactArcade({},id,p.room,wing,{type:'crossArcade',wing,world:name,moves});
      assert.equal(arcadeRecord(saved,id,p.room,wing).beacon,moves.length);
      totals.push(moves.length);
    }
  }
  assert.equal(totals.length,1050);
  t.diagnostic(totals.length+' complete trips, '+Math.min(...totals)+'–'+Math.max(...totals)+' turns, '+waits+' waits, '+crossings+' rail corridors, '+detours+' passes along the eaves');
});

test('street receipts still work, beacon records require the complete roof event and do not overwrite faster street times',()=>{
  const world='Nexus de Convergence',id=getUniverseHubId(world),room=interiorFor(world),p=arcadePlan(room);
  const old=arcadeRoute(p,0),{moves,milestones}=arcadeRoofRoute(p,0);
  const submit=(progress,moves)=>transactArcade(progress,id,room,0,{world,type:'crossArcade',moves,wing:0});
  const first=submit({},old);
  const d={id,universe:world};
  const query=(progress,filter)=>filterCityAtlas({entries:[{district:d,views:[],challenge:trialSummary(d,progress,'fr')}]},{filter}).length;
  assert.equal(query(first,'beacons'),1);
  assert.equal(arcadeRecord(first,id,room,0).beacon,0);
  assert.equal(submit(first,moves.slice(0,milestones.beacon)),null);
  const second=submit(first,moves);
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(submit(second,old))));
  assert.equal(saved.cityArcades[id][0].best,old);
  assert.equal(saved.cityArcades[id][0].gold,old);
  assert.equal(saved.cityArcades[id][0].beacon,moves);
  assert.equal(equippedPennant(saved).beacon,true);
  assert.equal(counterOutfit(saved).pennant.beacon,true);
  assert.equal(query(saved,'litBeacons'),1);
  saved.cityArcades[id][0].beacon=old;
  assert.equal(equippedPennant(saved).beacon,false);
  assert.equal(query(saved,'litBeacons'),0);
  const start=enterArcade(p,0);
  assert.equal(arcadeStep(p,start,'H'),start);
  const before={...start,high:true,at:arcadeRoofs(p).beacon,lights:7,turn:3-(p.stamp%3)};
  for(let turn=0;turn<6;turn++){
    const s={...before,turn};
    assert.equal(!!arcadeStep(p,s,'E').beam,roofCalmIn(p,s)===0);
    assert.equal(arcadeStep(p,{...s,lights:0},'E').beam,false);
  }
  const fake={...start,at:p.end[1],sold:3,high:true};
  assert.equal(atArcadeExit(p,fake),false);
});
