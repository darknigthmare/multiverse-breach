import test from 'node:test';
import assert from 'node:assert/strict';
import { makeTraverseSession,traverseButton } from '../src/game/mosaicTraverseControl.js';
import { filterCityAtlas, getCityAtlasIndex } from '../src/game/mosaicCityAtlas.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { dispatches,dispatchFor } from '../src/game/districtDispatch/index.js';
import { firstStreets } from '../src/game/districtDispatch/firstStreets.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { arcadePlan,transactArcade,laneSummary } from '../src/game/mosaicArcades.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { laneRecord,lanesFor } from '../src/game/mosaicLanes.js';
import { tramLine } from '../src/game/mosaicLaneTransit.js';
import { route } from './fixtures/mosaicLaneRoute.mjs';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { observations } from '../src/game/horizonSurvey.js';
import { ridgePlan,ridgeRoute,ridgeStart } from '../src/game/mosaicRidges.js';
import { transitStory } from '../src/game/mosaicLaneTransitStories.js';
import { traversePlan,traverseStart,runTraverse,jumpPreview,streetY,exitX,traverseLimit,
  packTraverse,replayTraverse,checkedTraverse } from '../src/game/mosaicTraverse.js';

const worlds=Object.keys({...firstStreets,...dispatches});
const scenarios=new Map();
function race(world){
  if(scenarios.has(world))return scenarios.get(world);
  const plan=traversePlan(world),keys=[];
  let s=traverseStart(plan);
  while(!s.finish&&s.tick<700){
    const jump=jumpPreview(plan,s,1)?.perfect;
    const input=jump?5:2;
    keys.push(input);
    s=runTraverse(plan,s,input);
    assert.ok(s.y<=streetY(plan,s.x)+1e-6&&s.y>70,world);
  }
  assert.ok(s.finish,world+' · '+plan.code+' · '+s.mask);
  assert.equal(s.perfect,7);
  const code=packTraverse(keys);
  const result={plan,code,s,keys};
  scenarios.set(world,result);
  return result;
}

test('Each local crossing has three stops, two works, a crew, and both endings in both languages',()=>{
  assert.equal(worlds.length,Object.keys(firstStreets).length+Object.keys(dispatches).length);
  assert.equal(dispatchFor('__proto__'),null);
  assert.equal(traversePlan('unknown'),null);
  for(const world of worlds){
    assert.ok(Object.hasOwn(interiorPlans,world));
    const lane=lanesFor(arcadePlan(interiorFor(world))),tram=transitStory(lane),walk=ridgePlan(world);
    const story=dispatchFor(world);
    if(story){
      assert.deepEqual(lane.options,story.works);
      assert.equal(tram.passengers,story.riders);
      assert.equal(tram.name,story.line);
      assert.equal(tram.coda,story.coda);
      assert.equal(walk.title,story.summit);
      assert.equal(walk.final,story.final);
    }
    assert.equal(tram.passengers.length,3);
    for(const text of [lane.incident,...lane.options,tram.name,...tram.passengers,tram.coda,walk.title,walk.final]){
      assert.equal(text.length,2);
      assert.ok(text.every(label=>label?.trim()===label&&label.length>1),world);
    }
    const p=traversePlan(world);
    assert.match(p.code,/^(?:[a-zA-Z][0-5]){9}$/);
    assert.deepEqual(p.stops.map(b=>b.bit),[1,2,4]);
  }
});

test('All authored streets can be finished with three centre landings and no backtracking, missing one is not a finish',t=>{
  const layouts=new Set(),ticks=[];
  for(const world of worlds){
    const {plan,code,s}=race(world);
    const frames=[];
    assert.deepEqual(replayTraverse(plan,code,frames),s);
    assert.equal(frames.length,s.tick);
    assert.ok(frames.every((f,k)=>!k||f.x>=frames[k-1].x));
    for(const stop of plan.stops)assert.ok(frames.some(p=>p.on===stop.i&&p.mask&stop.bit));
    layouts.add(plan.blocks.map(b=>[b.y,b.rail,b.half,b.address]).join(' '));
    ticks.push(s.tick);
    let walk=traverseStart(plan);
    for(let i=0;i<650;i++)walk=runTraverse(plan,walk,2);
    assert.ok(walk.x>exitX&&!walk.finish&&!walk.mask);
  }
  assert.equal(layouts.size,worlds.length);
  t.diagnostic(JSON.stringify({streets:layouts.size,landings:worlds.length*3,min:Math.min(...ticks),max:Math.max(...ticks)}));
});

test('A saved time is derived only from a complete replay on this route. Partial and trailing inputs are rejected',()=>{
  const {plan,code,s,keys}=race('Thalassa Mnémique');
  const saved={street:plan.code,code,ticks:1,perfect:0};
  assert.deepEqual(checkedTraverse(plan.world,saved),{street:plan.code,code,ticks:s.tick,perfect:7});
  for(const invalid of ['',null,[],code+'0',code.slice(1)+'#',packTraverse(keys.slice(0,-1)),
    'x'.repeat(traverseLimit),'0'.repeat(traverseLimit+1),packTraverse(keys.map(k=>k===5?2:k))]){
    assert.equal(checkedTraverse(plan.world,{...saved,code:invalid}),null);
  }
  assert.equal(checkedTraverse('Neon Requiem',saved),null);
  let p=traverseStart(plan);
  for(let i=0;i<traverseLimit;i++)p=runTraverse(plan,p,0);
  assert.equal(runTraverse(plan,p,2),p);
});

test('No redelivery without two visits. Earlier bells, tickets, sightings and high walks survive faster runs and reload',()=>{
  for(const world of worlds){
    const room=interiorFor(world),id=getUniverseHubId(world),street=lanesFor(arcadePlan(room));
    const input={world,wing:0,type:'traverseLane',done:3};
    const dispatch=(state,extra={})=>transactArcade(state,id,room,0,{...input,...extra});
    const {s,code}=race(world);
    const one=route(street,0,1),two=route(street,1,2);
    const initial={tokens:29,cityLanes:{[id]:{world,runs:[one,two]}}};
    for(const runs of [[],[one],[one,one]])assert.equal(dispatch({cityLanes:{[id]:{world,runs}}},{code}),null);
    for(const bad of [{code:code+'1'},{code,wing:1},{code,done:1},{code,world:'wrong'}])assert.equal(dispatch(initial,bad),null);
    const record=dispatch(initial,{code:'0'+code});
    const p=ridgePlan(world),moves=ridgeRoute(p,ridgeStart(p)).slice(0,20);
    const partial=dispatch(record,{type:'hikeLane',resume:'',moves});
    const service=tramLine(street).trips[0].code;
    const shuttle=dispatch(partial,{type:'operateLane',service});
    const {x,y}=observations(world)[0];
    const seen=dispatch(shuttle,{type:'observeLane',index:0,point:[x,y]});
    assert.equal(seen.cityLanes[id].traverse.ticks,s.tick+1);
    const best=dispatch(seen,{code});
    const kept=dispatch(best,{code:'00'+code});
    const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(kept)));
    assert.equal(saved.tokens,29);
    const book=laneRecord(street,saved.cityLanes[id]);
    assert.deepEqual(book.runs,[one,two]);
    assert.equal(book.service,service);
    assert.deepEqual(book.observations,[[x,y]]);
    assert.equal(book.hike.walk,moves);
    assert.equal(book.traverse.ticks,s.tick);
    assert.equal(laneSummary(saved,id,room,'en').perfectLanding,true);
  }
});

test('The simulation clock ignores idle time, pauses, cancelled presses and demonstration records',()=>{
  const {plan,code,s}=race('Ado'),session=makeTraverseSession(plan,{code});
  for(const key of ['arrowleft','q','a'])assert.equal(traverseButton(key),'left');
  for(const key of ['arrowright','d'])assert.equal(traverseButton(key),'right');
  for(const key of ['arrowup','z','w',' ','e'])assert.equal(traverseButton(key),'jump');
  assert.equal(traverseButton('p'),null);
  for(const t of [0,18,800,23000])assert.equal(session.frame(t),null);
  session.set(72,'right');
  session.frame(23035);
  session.set(42,'jump');
  session.set(42,null);
  session.frame(23055);
  assert.ok(session.view().live.vy<0);
  const old=session.view().live.tick;
  session.release();
  session.frame(87000);
  assert.equal(session.view().live.tick,old);
  session.frame(87070);
  assert.ok(session.view().live.tick-old<6);
  assert.equal(session.view().ghost.tick,session.view().live.tick);
  const show=makeTraverseSession(plan,null,true);
  show.set('key','left');
  for(let n=0;n<600;n++){
    const r=show.frame(n*50);
    if(!r?.ended)continue;
    assert.equal(r.code,null);
    assert.deepEqual(r.live,s);
    return;
  }
  assert.fail('demo still running');
});

test('Atlas separates ready, completed and triple-centre streets, and ignores forged times',()=>{
  const samples=['Ado','Thalassa Mnémique','Neon Requiem','Aevum Fracture'];
  const list=samples.map(world=>districts.find(d=>d.universe===world));
  const cityLanes=Object.fromEntries(list.map(({id,universe:world},k)=>{
    const lane=lanesFor(arcadePlan(interiorFor(world))),{plan,code}=race(world);
    const runs=k===3?[]:[route(lane,0,2),route(lane,2,1)];
    const early=[];
    let current=traverseStart(plan);
    while(!current.finish&&current.tick<700){
      const key=jumpPreview(plan,current,1)?5:2;
      early.push(key);current=runTraverse(plan,current,key);
    }
    const traverse={street:plan.code,code:k===0?'invalid!':k===1?packTraverse(early):code,ticks:2,perfect:7};
    return [id,{world,runs,traverse}];
  }));
  const index=getCityAtlasIndex(list,{cityLanes},'fr');
  for(const [k,filter] of ['openPosts','fasterPosts','starPosts'].entries()){
    assert.deepEqual(filterCityAtlas(index,{filter}).map(d=>d.district.universe),[samples[k]]);
  }
});
