import test from 'node:test';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { arcadePlan, arcadeStep, arcadeRecord, enterArcade, transactArcade, arcLimit } from '../src/game/mosaicArcades.js';
import { courtFor, courtBlueprints, courtPath, courtGoal, previousCourtPlan, courtOpen, courtDoors, courtWidth } from '../src/game/mosaicArcadesCourt.js';
import { courtGlass, glassPatterns, glassMarks } from '../src/game/mosaicCourtGlass.js';
import { counterOutfit } from '../src/game/mosaicCounter.js';
import { worksiteFilter } from '../src/game/mosaicCityAtlas.js';
import { courtVisit } from './fixtures/arcadeCourtRoute.mjs';
import { arcadeStationRoute } from './fixtures/arcadeStationRoute.mjs';

const worlds=Object.keys(interiorPlans);
const street=(plan,k)=>({...enterArcade(plan,0),at:plan.shops[k].till});
test('Every district has its own connected atrium floor and local stained glass',t=>{
  const masks=new Set(),plans=new Set(),paths=new Set(),marks=new Set(),types={hunt:0,beat:0,tide:0};
  let count=0,allBridges=0;
  assert.deepEqual(Object.keys(courtBlueprints).sort(),[...worlds].sort());
  assert.deepEqual(Object.keys(courtBlueprints),Object.keys(glassPatterns));
  for(const world of worlds){
    const plan=arcadePlan(interiorFor(world)),room=courtFor(plan);
    types[room.kind]++;
    plans.add(room.cells.join(''));
    paths.add(room.cells.map(t=>t==='.'?'.':'#').join(''));
    const mark=courtBlueprints[world][4];
    assert.match(room.grid,/^[ABCX#*^~|=.]{5}(\/[ABCX#*^~|=.]{5}){2}$/,world);
    for(const symbol of 'ABCX')assert.equal(room.grid.split(symbol).length,2,world);
    if(mark){
      marks.add(mark);
      assert.deepEqual(courtGlass(world).slice(1,8).map(n=>(n>>2)&31),glassMarks[mark],world);
    }
    masks.add(courtGlass(world).join('.'));
    assert.equal(room.grid.replaceAll('/','').length,15);
    assert.ok(room.title[0]&&room.title[1]);
    const seen=new Set([courtDoors[0]]);
    for(const p of seen)for(const d of [1,-1,courtWidth,-courtWidth]){
      if(room.cells[p+d]==='.')seen.add(p+d);
    }
    assert.equal(seen.size,room.cells.filter(t=>t==='.').length,world);
    for(const p of [...courtDoors,room.stage,...room.sites.flatMap(site=>site.loop)])assert.ok(seen.has(p),world);
    assert.ok(room.bridges.size,world);
    for(const p of room.bridges.keys()){
      const turns=Array.from({length:6},(_,t)=>courtOpen(room,p,t));
      assert.equal(turns.filter(Boolean).length,3);
      assert.ok([1,-1,courtWidth,-courtWidth].some(d=>seen.has(p+d)),world);
      allBridges++;
    }
    count+=seen.size;
  }
  t.diagnostic(plans.size+' floor plans · '+masks.size+' glass patterns · '+count+' permanent tiles · '+allBridges+' timed bridge tiles · '+JSON.stringify(types));
  assert.equal(plans.size,worlds.length);
  assert.equal(masks.size,worlds.length);
  assert.equal(paths.size,worlds.length);
  assert.equal(marks.size,26);
});
test('All entrances allow withdrawal, require the event for a crossing and link all shops on success',t=>{
  let trips=0,max=0;
  for(const world of worlds){
    const plan=arcadePlan(interiorFor(world));
    for(const [k,door] of courtDoors.entries()){
      const start=street(plan,k),s=arcadeStep(plan,start,'B');
      assert.equal(s.court.at,door);
      assert.equal(arcadeStep(plan,s,'B').at,start.at);
      assert.equal(arcadeStep(plan,s,'N'),s);
      assert.equal(arcadeStep(plan,s,'H'),s);
      assert.equal(arcadeStep(plan,s,'E'),s);
      for(const [target,at] of courtDoors.entries())if(k!==target){
        const blocked={...s,court:{...s.court,at}};
        assert.equal(arcadeStep(plan,blocked,'B'),blocked);
        const {s:result}=courtVisit(plan,start,target);
        assert.equal(result.at,plan.shops[target].till);
        assert.equal(result.court,null);
        assert.equal(result.attuned,3);
        assert.equal(result.overture,true);
        assert.equal(result.sold,0);
        max=Math.max(max,result.turn);trips++;
      }
    }
  }
  t.diagnostic(trips+' crossings via the atrium, at most '+max+' turns');
  assert.equal(trips,3150);
});
test('Dynamic events reject premature actions, advance by turn and permit all arrival phases',()=>{
  for(const world of Object.keys(courtBlueprints)){
    const plan=arcadePlan(interiorFor(world)),room=courtFor(plan);
    for(let turn=0;turn<12;turn++){
      const start={...street(plan,0),turn};
      const s=arcadeStep(plan,start,'B');
      const goal=courtGoal(room,s);
      if(room.kind==='beat' && !goal.ready){
        const early={...s,court:{...s.court,at:goal.at}};
        assert.equal(arcadeStep(plan,early,'E'),early);
      }
      if(room.kind==='hunt')assert.notEqual(goal.at,courtGoal(room,s,s.turn+3).at);
      if(room.kind==='tide'){
        let a=s;
        for(const k of courtPath(room,s)+'E')a=arcadeStep(plan,a,k);
        assert.equal(a.carry,true);
        assert.equal(arcadeStep(plan,a,'E'),a);
        assert.equal(courtGoal(room,a).at,room.stage);
      }
      assert.equal(courtVisit(plan,start).s.overture,true);
    }
  }
});
test('Both directions combine gold, atrium, beacon, scenic service and repairs within budget',t=>{
  const lengths=[];
  for(const world of worlds){
    const room=interiorFor(world),id=getUniverseHubId(world),plan=arcadePlan(room);
    for(const wing of [0,1]){
      const {moves}=arcadeStationRoute(plan,wing,true,true,true);
      const saved=transactArcade({},id,room,wing,{type:'crossArcade',world,wing,moves});
      const receipt=arcadeRecord(saved,id,room,wing);
      for(const k of ['overture','gold','scenic','beacon','station'])assert.equal(receipt?.[k],moves.length,world);
      lengths.push(moves.length);
    }
  }
  t.diagnostic(lengths.length+' complete trips · '+Math.min(...lengths)+'–'+Math.max(...lengths)+' turns');
  assert.ok(Math.max(...lengths)<=arcLimit);
});
test('A saved atrium record survives a faster ordinary trip, forged and partial records fail',()=>{
  const world='The Crownless Sea',room=interiorFor(world),plan=arcadePlan(room),id=getUniverseHubId(world);
  const {moves,milestones}=arcadeStationRoute(plan,0,false,false,true);
  const submit=(progress,moves)=>transactArcade(progress,id,room,0,{type:'crossArcade',world,wing:0,moves});
  assert.equal(submit({},moves.slice(0,milestones.glass)),null);
  const plain=arcadeStationRoute(plan,0).moves;
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(submit(submit({},moves),plain))));
  const entry=saved.cityArcades[id][0];
  const matches=k=>worksiteFilter(k)({passage:arcadeRecord(saved,id,room,0)});
  assert.equal(entry.overture,moves);
  assert.equal(entry.best,plain);
  assert.equal(counterOutfit(saved).pennant.overture,true);
  assert.ok(matches('openedCourts'));assert.ok(!matches('courts'));
  entry.overture=plain;
  assert.equal(counterOutfit(saved).pennant.overture,false);
  assert.ok(!matches('openedCourts'));assert.ok(matches('courts'));
});

// Fingerprint of the 954 real two-floor itineraries produced on debf480b0.
// Rebuild each trace to test replay without shipping 400 KB of input logs.
test('Save compatibility with the last 477 pre-renovation atriums and their upper floors',t=>{
  const traces={};
  let verified=0;
  for(const world of worlds){
    const room=interiorFor(world),id=getUniverseHubId(world),plan=arcadePlan(room),legacy=previousCourtPlan(plan);
    if(legacy?.formerCourt!==18)continue;
    traces[world]=[];
    for(const wing of [0,1]){
      const {moves}=arcadeStationRoute(legacy,wing,true,true,true,true);
      traces[world].push(moves);
      const fields=['best','gold','overture','favor','beacon','station','scenic'];
      const entry={world,...Object.fromEntries(fields.map(key=>[key,moves]))};
      const saved={cityArcades:{[id]:{[wing]:entry}}};
      const read=arcadeRecord(saved,id,room,wing);
      for(const field of fields)assert.equal(read?.[field],moves.length,world);
      assert.equal(transactArcade(saved,id,room,wing,{type:'crossArcade',wing,world,moves}),null,world);
      verified++;
    }
  }
  assert.equal(verified,954);
  assert.equal(createHash('sha256').update(JSON.stringify(traces)+'\n').digest('hex'),
    'f8209c75545600eaa002f68a03d04fe5eda8aa9838bd933f1a396217bb776b35');
  t.diagnostic(verified+' pre-renovation two-floor traces preserved');
});
