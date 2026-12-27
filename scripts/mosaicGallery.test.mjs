import previousRuns from './fixtures/arcadeCourtsV17.json' with {type:'json'};
import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { arcadePlan, arcadeStep, arcadeRecord, enterArcade, transactArcade, arcLimit } from '../src/game/mosaicArcades.js';
import { courtFor, courtPath, courtDoors } from '../src/game/mosaicArcadesCourt.js';
import { galleryStair, galleryGoal, galleryTrades } from '../src/game/mosaicGallery.js';
import { galleryPlans } from '../src/game/mosaicGalleryPlans.js';
import { counterOutfit } from '../src/game/mosaicCounter.js';
import { worksiteFilter } from '../src/game/mosaicCityAtlas.js';
import { arcadeStationRoute } from './fixtures/arcadeStationRoute.mjs';

const worlds=Object.keys(interiorPlans);
test('All upper floors have dedicated drawings, navigable aisles and three staffed counters',t=>{
  const plans=new Set(),masks=new Set(),families=Array(galleryTrades.length).fill(0);
  let count=0;
  assert.deepEqual(Object.keys(galleryPlans).sort(),[...worlds].sort());
  for(const world of worlds){
    const plan=arcadePlan(interiorFor(world)),{gallery:g}=courtFor(plan);
    plans.add(g.grid);families[g.theme]++;
    masks.add(g.cells.map(k=>k==='.'?'1':'0').join(''));
    assert.match(g.grid,/^\w{3}\/\w{3}\/\w{3}$/);
    const seen=new Set([galleryStair]);
    for(const p of seen)for(const d of [1,-1,17,-17])if(g.cells[p+d]==='.')seen.add(p+d);
    assert.equal(seen.size,g.cells.filter(k=>k==='.').length,world);
    for(const k of [0,1,2]){
      const stall=g.stalls[k];
      assert.ok(seen.has(stall.at),world);
      assert.equal(stall.at-stall.actor,17);
      assert.equal(g.cells[stall.actor],'desk');
      assert.ok(stall.job[0]&&stall.job[1]&&stall.place[0]&&stall.place[1]);
    }
    count+=seen.size;
  }
  t.diagnostic(plans.size+' plans · '+masks.size+' collision layouts · '+count+' usable tiles · trades '+families.join(', '));
  assert.equal(plans.size,525);assert.equal(masks.size,525);
});
test('Stairs require awakened glass and physical contact, wrong deliveries are rejected at every bench',t=>{
  let checks=0;
  for(const world of worlds){
    const plan=arcadePlan(interiorFor(world)),room=courtFor(plan);
    const start={...enterArcade(plan,0),court:{at:room.stage,home:1},at:plan.shops[1].till};
    assert.equal(arcadeStep(plan,start,'H'),start);
    const wrong={...start,court:{at:courtDoors[0],home:1},overture:true};
    assert.equal(arcadeStep(plan,wrong,'H'),wrong);
    for(const wing of [0,1]){
      let s=arcadeStep(plan,{...start,wing,overture:true},'H');
      assert.equal(s.court.upper,true);
      assert.equal(arcadeStep(plan,s,'B'),s);
      assert.equal(arcadeStep(plan,s,'E'),s);
      for(const action of ['E','E']){
        for(const key of courtPath(room,s))s=arcadeStep(plan,s,key);
        assert.equal(s.court.at,galleryGoal(room.gallery,s).at);
        s=arcadeStep(plan,s,action);
      }
      assert.equal(s.favor,2);
      assert.equal(arcadeStep(plan,s,'H'),s);
      for(const choice of [0,1,2])if(choice!==s.order){
        assert.equal(arcadeStep(plan,s,String(1+choice)),s);
        checks++;
      }
      const leave={...s,court:{...s.court,at:galleryStair}};
      const back=arcadeStep(plan,leave,'H');
      assert.equal(back.court.at,room.stage);
      assert.equal(arcadeStep(plan,back,'H').order,s.order);
    }
  }
  t.diagnostic(checks+' wrong materials rejected');
});

test('Complete trips with both atrium floors, rooftop beacon, panoramic rail, repairs and gold in each direction',t=>{
  const lengths=[],visits=[];
  for(const world of worlds){
    const room=interiorFor(world),id=getUniverseHubId(world),plan=arcadePlan(room);
    for(const wing of [0,1]){
      const {moves,milestones}=arcadeStationRoute(plan,wing,true,true,true,true);
      const saved=transactArcade({},id,room,wing,{type:'crossArcade',world,wing,moves});
      const receipt=arcadeRecord(saved,id,room,wing);
      for(const k of ['favor','overture','gold','scenic','beacon','station'])assert.equal(receipt?.[k],moves.length,world);
      visits.push(milestones.stairs-milestones.glass);
      lengths.push(moves.length);
    }
  }
  t.diagnostic(lengths.length+' trips · '+Math.min(...lengths)+'–'+Math.max(...lengths)+' turns, including '+Math.min(...visits)+'–'+Math.max(...visits)+' upstairs');
  assert.ok(Math.max(...lengths)<=arcLimit);
});

test('The extra receipt survives normalization and faster ground floor deliveries, never accepts a borrowed proof',()=>{
  const world='The Crownless Sea',room=interiorFor(world),plan=arcadePlan(room),id=getUniverseHubId(world);
  const {moves,milestones}=arcadeStationRoute(plan,0,false,false,true,true);
  const submit=(progress,moves)=>transactArcade(progress,id,room,0,{type:'crossArcade',world,wing:0,moves});
  assert.equal(submit({},moves.slice(0,milestones.filled)),null);
  const plain=arcadeStationRoute(plan,0,false,false,true).moves;
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(submit(submit({},moves),plain))));
  const entry=saved.cityArcades[id][0];
  const matches=k=>worksiteFilter(k)({passage:arcadeRecord(saved,id,room,0)});
  assert.equal(entry.favor,moves);
  assert.equal(entry.best,plain);
  assert.equal(counterOutfit(saved).pennant.favor,true);
  assert.ok(matches('filledOrders'));assert.ok(!matches('orders'));
  entry.favor=plain;
  assert.equal(counterOutfit(saved).pennant.favor,false);
  assert.ok(!matches('filledOrders'));assert.ok(matches('orders'));
});

// Fixed traces captured before replacing the ground floors. They exercise
// the old switches, street, roofs and panoramic controls in both directions.
test('The 24 revised rooms keep their former records alongside new upper floor ones',t=>{
  let preserved=0;
  for(const [world,runs] of Object.entries(previousRuns)){
    const room=interiorFor(world),id=getUniverseHubId(world),plan=arcadePlan(room);
    for(const [wing,moves] of runs.entries()){
      const old={world,best:moves,gold:moves,beacon:moves,scenic:moves,station:moves,overture:moves};
      const saved={cityArcades:{[id]:{[wing]:old}}};
      const read=arcadeRecord(saved,id,room,wing);
      for(const field of ['best','gold','overture','beacon','station','scenic'])assert.equal(read?.[field],moves.length,world);
      const submit=moves=>transactArcade(saved,id,room,wing,{type:'crossArcade',wing,world,moves});
      assert.equal(submit(moves),null,world);
      const next=submit(arcadeStationRoute(plan,wing,false,false,true,true).moves);
      const merged=arcadeRecord(normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(next))),id,room,wing);
      assert.ok(merged.favor);
      assert.equal(merged.beacon,moves.length);
      assert.equal(merged.scenic,moves.length);
      preserved++;
    }
  }
  assert.equal(preserved,48);
  t.diagnostic(preserved+' legacy traces preserved, rejected for new crossings');
});
