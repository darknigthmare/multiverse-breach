import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { arcadePlan,transactArcade } from '../src/game/mosaicArcades.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { lanesFor,enterLanes,laneLimit,laneGoal,lanePath,laneStep,laneWalkable,laneRecord,replayLane,laneTile } from '../src/game/mosaicLanes.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { filterCityAtlas, getCityAtlasIndex } from '../src/game/mosaicCityAtlas.js';
import { laneWorks } from '../src/game/mosaicLanesStories.js';

const worlds=Object.keys(interiorPlans);
function route(plan,done,vote) {
  let s=enterLanes(plan,done),moves='';
  while(!s.finish) {
    const {at,action}=laneGoal(plan,s);
    const path=lanePath(plan,s,at);
    assert.notEqual(path,null,[plan.world,s.room,s.at,at].join(' · '));
    assert.notEqual(action,'X',plan.world);
    for(const key of path+(action==='vote'?vote:action)) {
      s=laneStep(plan,s,key);
      moves+=key;
      assert.ok(s,plan.world+' '+moves);
    }
  }
  assert.equal(s.finish,vote);
  assert.deepEqual(replayLane(plan,moves,done),s);
  return moves;
}

test('Both restoration orders, three interiors and two bridge unlocks are playable in every district', t=>{
  const layouts=new Set(),styles=new Set(),orders=new Set();
  let longest=0;
  for(const world of worlds) {
    const arcade=arcadePlan(interiorFor(world)),p=lanesFor(arcade);
    assert.equal(p,lanesFor(arcade));
    const base=enterLanes(p);
    for(const b of p.buildings) {
      styles.add(b.style);
      assert.ok(lanePath(p,base,b.at),world);
    }
    for(const bit of [1,2]) {
      const tiles=p.street.tiles.filter(t=>t===String(bit));
      assert.equal(tiles.length,2,world);
      assert.ok(!laneWalkable(tiles[0],0) && laneWalkable(tiles[0],bit));
      const first=route(p,0,bit),second=route(p,bit,3-bit);
      longest=Math.max(longest,first.length,second.length);
      const record=laneRecord(p,{world,runs:[first,second]});
      assert.equal(record.done,3);
      assert.deepEqual(record.runs,[first,second]);
      assert.equal(laneRecord(p,{world,runs:[first,first]}).done,bit);
    }
    layouts.add(p.street.tiles.join(''));
    orders.add(p.order);
    assert.ok(p.title.every(Boolean) && p.options.flat().every(Boolean));
    assert.ok(p.incident.every(Boolean));
  }
  t.diagnostic(JSON.stringify({streets:layouts.size,facades:styles.size,orders:orders.size,longest}));
  assert.equal(worlds.length,525);
  assert.equal(layouts.size,525);
  assert.equal(styles.size,18);
  assert.equal(orders.size,6);
  assert.equal(Object.keys(laneWorks).length,24);
  assert.ok(longest<laneLimit/2);
});

test('A partial visit survives save normalisation, both entrances share the works, commands never mint benefits', ()=>{
  const world='Thalassa Mnémique',room=interiorFor(world),id=getUniverseHubId(world);
  const p=lanesFor(arcadePlan(room)),moves=route(p,0,1);
  const command={type:'restoreLane',world,wing:0,done:0,moves};
  const progress={tokens:8,cityArcades:{[id]:{0:{world}}}};
  const park={...command,type:'parkLane',moves:moves.slice(0,-1)};
  const stored=transactArcade(progress,id,room,0,park);
  assert.equal(laneRecord(p,stored.cityLanes[id]).parked,park.moves);
  const first=transactArcade(stored,id,room,0,command);
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(first)));
  assert.equal(laneRecord(p,saved.cityLanes[id]).done,1);
  assert.equal(laneRecord(p,saved.cityLanes[id]).parked,'');
  assert.equal(transactArcade(saved,id,room,0,command),null);
  const second=transactArcade(saved,id,room,1,{...command,wing:1,done:1,moves:route(p,1,2)});
  assert.equal(laneRecord(p,second.cityLanes[id]).done,3);
  assert.deepEqual(second.cityArcades,progress.cityArcades);
  assert.equal(second.tokens,8);
  assert.equal(progress.cityLanes,undefined);
  for(const patch of [{moves:'1'},{moves:moves+'D'},{moves:park.moves},{type:'parkLane'}, {done:2},
    {moves:'B'},{moves:[]},{moves:'U'.repeat(laneLimit+1)},{wing:1},{world:'Neon Requiem'}]) {
    assert.equal(transactArcade(progress,id,room,0,{...command,...patch}),null);
  }
  assert.equal(transactArcade(progress,'wrong',room,0,command),null);
  for(const forged of [null,{}, {world,done:3}, {world,runs:[1]}, {world,runs:['1','2']},
    {world:'Iron Tempest',runs:[moves]}, {world,runs:[moves,moves,moves]}]) {
    assert.equal(laneRecord(p,forged).done,0);
  }
});
test('Stuck crates reset locally, wrong notes restart, and residents cannot vote early',()=>{
  const plan=lanesFor(arcadePlan(interiorFor('Neon Requiem')));
  const start=enterLanes(plan);
  const stuck={...start,room:1,at:laneTile(6,7),crate:laneTile(6,6),chimes:3};
  assert.equal(laneGoal(plan,stuck).action,'X');
  assert.equal(laneStep(plan,stuck,'U'),null);
  const reset=laneStep(plan,stuck,'X');
  assert.equal(reset.chimes,3);
  assert.equal(reset.crate,plan.rooms[1].crate);
  assert.equal(laneStep(plan,{...start,room:2,at:plan.rooms[2].dais},'1'),null);
  const wrong=laneStep(plan,{...start,room:0,chimes:1,at:plan.rooms[0].chimes[Number(plan.order[2])-1]},'E');
  assert.equal(wrong.chimes,0);
});

test('The compass counts projects once across both wings and can find a parked visit by title',()=>{
  const roster=['Thalassa Mnémique','Neon Requiem','Yomi no Kage'].map(world=>{
    const district=districts.find(d=>d.universe===world);
    const plan=lanesFor(arcadePlan(interiorFor(world)));
    const full=route(plan,0,1);
    const entry=world==='Yomi no Kage'?{world,runs:[full,route(plan,1,2)]}:
      {world,runs:[],parked:world==='Thalassa Mnémique'?full.slice(0,5):''};
    return {entry,district};
  });
  const cityLanes=Object.fromEntries(roster.map(({entry,district})=>[district.id,entry]));
  const index=getCityAtlasIndex(roster.map(r=>r.district),{cityLanes},'fr');
  const results=(filter,query)=>filterCityAtlas(index,{filter,query}).map(r=>r.district.universe).sort();
  assert.deepEqual(results('lanes'),['Neon Requiem','Thalassa Mnémique']);
  assert.deepEqual(results('parkedLanes','echelle'),['Thalassa Mnémique']);
  assert.deepEqual(results('builtLanes'),['Yomi no Kage']);
});
