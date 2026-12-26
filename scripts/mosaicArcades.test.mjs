import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { arcadeRoute } from './fixtures/arcadeRoute.mjs';
import { getMosaicCityLayout,getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles,isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { commandCounter,districtTrial,trialPoint,trialReading,visitArcade,visitWorksite,trialSummary } from '../src/game/mosaicDistrictTrials.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { counterOutfit } from '../src/game/mosaicCounter.js';
import { filterCityAtlas } from '../src/game/mosaicCityAtlas.js';
import {
  arcLimit,arcadeRecord,arcadePlan,arcadeOpen,arcadeFloor,arcadeStep,arcadePath,atArcadeExit,
  enterArcade,transactArcade,equippedPennant
} from '../src/game/mosaicArcades.js';

const worlds=districts.filter(d=>d.universe);
const cross=(plan,wing,collect=true)=>({type:'crossArcade',wing,world:plan.room.world,moves:arcadeRoute(plan,wing,collect)});

test('both ends, shop interiors and gardens are accessible in all 525 streets',t=>{
  const layouts=new Set(),lengths=[];
  let waits=0,total=0;
  for(const d of worlds){
    const room=interiorFor(d.universe),plan=arcadePlan(room);
    layouts.add(plan.tiles.join(''));
    assert.equal(plan.shops.length,3);
    assert.equal(plan.tokens.length,3);
    assert.equal(plan.bridges.size,4);
    const reachable=new Set([plan.end[0]]);
    for(const p of reachable)for(const step of [-43,-1,1,43]){
      if(arcadeFloor(plan,p+step))reachable.add(p+step);
    }
    assert.equal(reachable.size,plan.tiles.filter((_,p)=>arcadeFloor(plan,p)).length,d.universe);
    total+=reachable.size;
    for(const target of [...plan.end,...plan.tokens,...plan.bridges.keys(),...plan.shops.flatMap(s=>[s.till,...s.door])]){
      assert.ok(arcadeFloor(plan,target));
      assert.notEqual(arcadePath(plan,plan.end[0],target),null,d.universe);
    }
    for(const wing of [0,1]){
      const {moves}=cross(plan,wing);
      let s=enterArcade(plan,wing);
      for(const token of moves){
        const next=arcadeStep(plan,s,token);
        assert.notEqual(next,s);
        if(token==='W')waits++;
        if(s.at!==next.at)assert.ok(arcadeOpen(plan,next.at,s.turn));
        s=next;
      }
      assert.equal(s.at,plan.end[1-wing]);
      assert.equal(s.glass,7);
      assert.ok(atArcadeExit(plan,s));
      lengths.push(s.turn);
    }
  }
  assert.equal(layouts.size,525);assert.equal(lengths.length,1050);
  assert.ok(waits>0);
  t.diagnostic(total+' accessible cells');
  t.diagnostic(lengths.length+' gilded crossings, '+Math.min(...lengths)+'–'+Math.max(...lengths)+' turns, '+waits+' waits');
});

test('workshop doors provide physical entry and a distinct safe exit, both directions, shortcut open and shut',t=>{
  let trips=0;
  for(const d of worlds)for(const open of [false,true]){
    const progress={cityRelays:{[d.id]:{A:open,B:open}}};
    const layout=getMosaicCityLayout(d,progress);
    const obstacles=[...getMosaicSceneObstacles(d,d.zones),...getMosaicLayoutObstacles(layout)];
    const trial=districtTrial(d,layout,scenicStops(d,layout,obstacles,'en'));
    for(const wing of [0,1]){
      const run=visitArcade(trial,d,layout,obstacles,wing);
      const point=trialPoint(run);
      assert.notEqual(point.id,run.exit.id,d.universe);
      assert.equal(isMosaicPositionBlocked(run.exit,obstacles),false);
      assert.ok(trialReading(run,point,obstacles,'en').title.includes('arcades'));
      const task=cross(arcadePlan(run.trial.interior),wing,open);
      assert.equal(commandCounter(run,progress,d.id,d.spawn,obstacles,task),null);
      const stand=visitWorksite(trial,d,layout,obstacles,wing);
      assert.equal(commandCounter(stand,progress,d.id,point,obstacles,task),null);
      assert.equal(commandCounter(run,progress,d.id,point,obstacles,{...task,wing:1-wing}),null);
      const completed=commandCounter(run,progress,d.id,point,obstacles,task);
      assert.equal(completed.cityArcades[d.id][wing].best,task.moves);
      assert.equal(completed.cityRelays,progress.cityRelays);
      assert.equal(completed.districtTrials,undefined);
      assert.equal(completed.cityWorksites,undefined);
      trips++;
    }
  }
  t.diagnostic(trips+' visits');
});

test('a trade needs physical contact, a red light blocks entry and saved proofs cannot forge items',()=>{
  const d=worlds[0],id=d.id,room=interiorFor(d.universe),plan=arcadePlan(room);
  const task=cross(plan,0),s=enterArcade(plan,0);
  assert.equal(arcadeStep(plan,s,'E'),s);
  assert.equal(arcadeStep(plan,s,'L'),s);
  assert.equal(arcadeStep(plan,s,'constructor'),s);
  for(const [p,shift] of plan.bridges){
    const waiting={...s,at:p-1,turn:7-shift};
    assert.equal(arcadeStep(plan,waiting,'R'),waiting);
    assert.equal(arcadeStep(plan,arcadeStep(plan,waiting,'W'),'R').at,p);
  }
  const wear={...task,type:'wearPennant'};
  assert.equal(transactArcade({},id,room,0,wear),null);
  for(const bad of [{world:'other'},{wing:1},{moves:''},{moves:'1'},{moves:'W'.repeat(arcLimit+1)},
    {moves:task.moves.slice(0,-1)},{moves:task.moves.replace('E','')}])
    assert.equal(transactArcade({},id,room,0,{...task,...bad}),null);
  const p=transactArcade({},id,room,0,task);
  assert.equal(equippedPennant(p).gold,true);
  const normal=transactArcade(p,id,room,0,cross(plan,0,false));
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(normal)));
  assert.equal(counterOutfit(saved).pennant.gold,true);
  const removed=transactArcade(saved,id,room,0,wear);
  const other=transactArcade(removed,id,room,1,cross(plan,1));
  assert.equal(equippedPennant(other),null);
  const chosen=transactArcade(other,id,room,0,wear);
  assert.equal(equippedPennant(chosen).wing,0);
  const query=(progress,filter)=>filterCityAtlas({entries:[{district:d,views:[],challenge:trialSummary(d,progress,'fr')}]},{filter}).length;
  assert.equal(query(p,'arcades'),1);assert.equal(query(p,'pennants'),1);assert.equal(query(p,'gilding'),0);
  assert.equal(query(other,'arcades'),0);
  const fake=structuredClone(chosen);
  fake.cityArcades[id][0].gold='E';
  assert.equal(query(fake,'gilding'),1);
  assert.equal(equippedPennant(fake).gold,false);
  fake.cityArcades[id][0].best='E';
  assert.equal(arcadeRecord(fake,id,room,0),null);
  assert.equal(equippedPennant(fake),null);
});
