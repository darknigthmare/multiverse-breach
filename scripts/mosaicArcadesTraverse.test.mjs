import test from 'node:test';
import { createHash } from 'node:crypto';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import assert from 'node:assert/strict';
import { streetPlate,frontageBrief } from './bibleCite/streetBrief.js';
import { streetLift } from '../src/game/mosaicTraverseArt.js';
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
import { ridgePlan,ridgeRoute,ridgeStart,previousRidgeTerraces } from '../src/game/mosaicRidges.js';
import { transitStory } from '../src/game/mosaicLaneTransitStories.js';
import { traversePlan,traverseStart,runTraverse,jumpPreview,streetY,traverseKey,traverseLimit,
  packTraverse,replayTraverse,checkedTraverse } from '../src/game/mosaicTraverse.js';

const worlds=Object.keys({...firstStreets,...dispatches});
const scenarios=new Map();
function race(world,west=false){
  const scenario=String(west)+world;
  if(scenarios.has(scenario))return scenarios.get(scenario);
  const plan=traversePlan(world,west),keys=[];
  let s=traverseStart(plan);
  while(!s.finish&&s.tick<700){
    const jump=jumpPreview(plan,s,plan.dir)?.perfect;
    const input=traverseKey(plan.dir,jump);
    keys.push(input);
    s=runTraverse(plan,s,input);
    assert.ok(s.y<=streetY(plan,s.x)+1e-6&&s.y>=0,world);
    assert.ok(s.y+streetLift(s.y)>=159&&359+streetLift(s.y)<540,world);
  }
  assert.ok(s.finish,world+' · '+plan.code+' · '+s.mask);
  assert.equal(s.perfect,7);
  const code=packTraverse(keys);
  const result={plan,code,s,keys};
  scenarios.set(scenario,result);
  return result;
}

test('Each local crossing has three stops, two works, a crew, and both endings in both languages',()=>{
  assert.deepEqual([...worlds].sort(),Object.keys(routes).sort());
  assert.equal(worlds.length,Object.keys(firstStreets).length+Object.keys(dispatches).length);
  const seen=new Set();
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
    for(const [kind,texts] of Object.entries({name:tram.name,coda:tram.coda,summit:walk.title,final:walk.final})){
      for(const [k,text] of texts.entries()){
        const key=kind+'-'+k+'-'+text.normalize('NFC').toLowerCase();
        assert.ok(!seen.has(key),world+' repeats '+text);
        seen.add(key);
      }
    }
    for(const text of [lane.incident,...lane.options,tram.name,...tram.passengers,tram.coda,walk.title,walk.final]){
      assert.equal(text.length,2);
      assert.ok(text.every(label=>label?.trim()===label&&label.length>1),world);
    }
    const p=traversePlan(world);
    assert.ok(!seen.has(p.code.toLowerCase()),world+' repeats a street');
    seen.add(p.code.toLowerCase());
    assert.match(p.code,/^(?:[a-zA-Z][0-5]){9}$/);
    assert.deepEqual(p.stops.map(b=>b.bit),[1,2,4]);
    const q=traversePlan(world,true);
    assert.deepEqual(q.stops.map(b=>b.bit),[1,2,4]);
    assert.equal(q.startX,p.endX);
    assert.equal(q.endX,p.startX);
    assert.equal(q.code.toLowerCase(),p.code.toLowerCase());
    assert.equal(new Set([...p.stops,...q.stops].map(b=>b.i)).size,6,world);
  }
});

test('All authored streets can be finished with three centre landings and no backtracking, missing one is not a finish',t=>{
  const layouts=new Set(),ticks=[];
  for(const world of worlds)for(const west of [false,true]){
    const {plan,code,s}=race(world,west);
    const frames=[];
    assert.deepEqual(replayTraverse(plan,code,frames),s);
    assert.equal(frames.length,s.tick);
    assert.ok(frames.every((f,k)=>!k||(f.x-frames[k-1].x)*plan.dir>=0));
    for(const stop of plan.stops)assert.ok(frames.some(p=>p.on===stop.i&&p.mask&stop.bit));
    const shape=plan.blocks.map(b=>[b.y,b.rail,b.half,b.address]).join(' ');
    assert.ok(!layouts.has(shape),world+' duplicate layout '+plan.code);
    layouts.add(shape);
    ticks.push(s.tick);
    let walk=traverseStart(plan);
    for(let i=0;i<650;i++)walk=runTraverse(plan,walk,traverseKey(plan.dir,false));
    assert.ok((walk.x-plan.endX)*plan.dir>0&&!walk.finish&&!walk.mask);
  }
  assert.equal(layouts.size,worlds.length*2);
  t.diagnostic(JSON.stringify({legs:layouts.size,landings:worlds.length*6,min:Math.min(...ticks),max:Math.max(...ticks)}));
});

// Each survey remains part of its own saved input replays. A parked step
// from before the edition marker must select the very first floor.
function surveyDigest(previous,relief){
  const layouts=Object.keys(routes).sort().map(world=>{
    const entry=previous?{world,runs:[],parked:'U'}:null;
    const p=lanesFor(arcadePlan(interiorFor(world)),entry),t=tramLine(p),r=ridgePlan(world);
    // The survey redrew the height field on 501 hills. Preserve both
    // earlier digests by substituting only their old height, never the
    // position, bridge or phase that a saved input can observe.
    const before=!relief&&r.view.room?previousRidgeTerraces(r.sites.map(s=>s.prop),r.seed):null;
    return [world,p.order,p.street.tiles.join(''),p.buildings.map(b=>b.at),t.target,
      r.bridges,r.sites.map(({at,h,phase},k)=>[at,before?before[k][2]:h,phase])];
  });
  assert.equal(layouts.length,525);
  return createHash('sha256').update(JSON.stringify(layouts)).digest('hex');
}

test('Pre-edition saves retain all 525 routes, bells, doors, shuttle targets and summit switches',()=>{
  assert.equal(surveyDigest(true,true),'dac2fe1cc8ba81ef1832ca81d1c99d86b59c359b92096808ba631b7fc57002d5');
  assert.equal(surveyDigest(true,false),'d5f54401ef4a29e2d39289e94d7d4221ea4fa49f9b7a6acda906da403a2a2701');
});

test('Fresh streets retain the revised locations, bells, shuttle targets and summit switches',()=>{
  assert.equal(surveyDigest(false,true),'bdc098b77c7c1c39ced2bd91b16713be2b45ab7a84b409d40971612f41e8e58c');
  assert.equal(surveyDigest(false,false),'0a55afdd3426713b56df54a4ca3ceb124d2df21e6248ce88564d7ca601aad078');
});

test('Both sets of drawing notes reproduce all street joints, windows and landing widths',t=>{
  const kinds=new Set();
  for(const w of worlds){
    const street=lanesFor(arcadePlan(interiorFor(w))),plates=streetPlate(w);
    assert.equal(plates.length,9);
    for(const [i,b] of plates.entries()){
      kinds.add(b.kind);
      if(i)assert.equal(plates[i-1].right,b.left);
      assert.equal(b.at,432*i+216);
      for(const west of [false,true]){
        const plan=traversePlan(w,west);
        assert.equal(streetY(plan,432*i),b.left);
        assert.equal(streetY(plan,432*i+432),b.right);
        assert.equal(streetY(plan,432*i+96),b.y);
        assert.equal(streetY(plan,432*i+336),b.y);
        for(const [j,lang] of ['fr','en'].entries()){
          const text=frontageBrief(street,b,lang,west);
          assert.ok(!text.includes('undefined'));
          assert.ok(text.includes(street.incident[j]));
          assert.ok(text.includes('x = '+(216-b.half)+'…'+(216+b.half)));
          assert.equal(text.includes(j?'184 to 248':'184 à 248'),!!plan.blocks[i].bit);
        }
      }
    }
  }
  assert.equal(kinds.size,26);
  t.diagnostic(kinds.size+' types · '+worlds.length*9+' sectors · '+worlds.length*36+' notes');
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
    const reverse=race(world,true);
    assert.equal(dispatch(initial,{code,west:'false'}),null);
    assert.equal(dispatch(initial,{code,west:true}),null);
    assert.equal(dispatch(initial,{code:reverse.code}),null);
    const first=dispatch(initial,{code:reverse.code,west:true});
    const record=dispatch(first,{code:'0'+code});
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
    assert.equal(book.back.ticks,reverse.s.tick);
    assert.equal(laneSummary(saved,id,room,'en').perfectReturn,true);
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

test('Even a coarse display can signal and store three centred jumps on consecutive balconies',t=>{
  let runs=0,forecast=0;
  for(const world of worlds)for(const west of [false,true]){
    const plan=traversePlan(world,west);
    // Exercise every street at 10 fps and sample adjacent stops at 20 fps.
    const chained=plan.stops.some((p,i)=>i&&Math.abs(p.i-plan.stops[i-1].i)===1);
    for(const period of chained?[100,50]:[100]){
      const game=makeTraverseSession(plan,null);
      game.set('arrow',west?'left':'right');
      let last=false,result;
      for(let elapsed=0;elapsed<11000;elapsed+=period){
        result=game.frame(elapsed);
        if(result?.ended)break;
        const cue=game.view().preview;
        if(cue?.perfect&&!last){
          if(cue.wait)forecast++;
          game.set('button','jump');game.set('button',null);
        }
        last=cue?.perfect;
      }
      assert.equal(result?.live.perfect,7,world+' · '+plan.code+' · '+period);
      assert.ok(result?.ended,world+' · '+plan.code+' · '+period);
      assert.deepEqual(replayTraverse(plan,result.code),result.live);
      runs++;
    }
  }
  assert.ok(forecast>0);
  t.diagnostic(runs+' low cadence runs, '+forecast+' jump inputs buffered');
});

test('Turning, stopping, pausing and switching off Aim cancel anticipation without a latent jump',()=>{
  const plan=traversePlan('Thalassa Mnémique');
  for(const action of ['turn','pause','stop','disable','manual','jump']){
    const game=makeTraverseSession(plan,null);
    game.set(1,'right');
    let t=0;
    for(;t<1400;t+=17){
      game.frame(t);
      if(game.view().preview?.wait)break;
    }
    const before=game.view();
    assert.ok(before.preview?.wait>=5);
    if(action==='manual')game.aim(false);
    game.set(2,'jump');game.set(2,null);
    game.frame(t+17);
    if(action==='manual'){
      assert.ok(game.view().live.vy<0);
      continue;
    }
    assert.equal(game.view().live.vy,0);
    if(action==='disable')game.aim(false);
    if(action==='turn')game.set(1,'left');
    if(action==='stop')game.set(1,null);
    if(action==='pause'){game.release();game.set(1,'right');}
    for(let i=2;i<=10;i++)game.frame(t+i*17);
    assert.equal(game.view().live.vy<0,action==='jump',action);
  }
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
    const reverse=race(world,true);
    const back=k?{street:reverse.plan.code,code:reverse.code}:traverse;
    return [id,{world,runs,traverse,back}];
  }));
  const index=getCityAtlasIndex(list,{cityLanes},'fr');
  for(const [filter,wanted] of [['openReturns',[0]],['bothPosts',[1,2]],['sixStars',[2]]]){
    assert.deepEqual(filterCityAtlas(index,{filter}).map(d=>d.district.universe).sort(),wanted.map(k=>samples[k]).sort());
  }
  for(const [k,filter] of ['openPosts','fasterPosts','starPosts'].entries()){
    assert.deepEqual(filterCityAtlas(index,{filter}).map(d=>d.district.universe),[samples[k]]);
  }
});
