import { findInteriorRoute } from './fixtures/mosaicInteriorRoute.mjs';
import { clearInterior, enterInterior, interiorFor, moveInside, threatened } from '../src/game/mosaicInterior.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { cartWarning, readGrid, traceLight } from '../src/game/mosaicStationPuzzles.js';
import { advanceWorkshop, armGoals, atCup, beatSlot, createWorkshop, operateWorkshop, workshopSolved } from '../src/game/mosaicWorkshop.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles, advanceMosaicPlayer, planMosaicPath, isMosaicPositionBlocked } from '../src/game/mosaicCityRuntime.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { calibratedStations, districtTrial, districtTrialStride, interactDistrictTrial, openArch, revisitInterior, startDistrictTrial,
  stepDistrictTrial, trialPoint, trialRecord, trialReading } from '../src/game/mosaicDistrictTrials.js';

const make = (name, open = false) => {
  const d = districts.find(d => d.universe === name);
  const layout = getMosaicCityLayout(d, {cityRelays:{[d.id]:{A:open,B:open}}});
  const obstacles = [...getMosaicLayoutObstacles(layout), ...getMosaicSceneObstacles(d, d.zones)];
  const trial = districtTrial(d,layout,scenicStops(d,layout,obstacles,open ? 'en':'fr'));
  return {d, trial, obstacles};
};

const seed = {cityPhotos:{other:['sign']}, districtTrials:{future:{version:5}}, cityFlows:{track:{out:{ms:100,chain:1}}}};
function solve(station,stage) {
  let m=createWorkshop(station,stage);
  const act=verb=>{m=operateWorkshop(m,verb);};
  if (station==='optics' || station==='grid') {
    const mask=(station==='optics' ? [2,10,57] : [10,22,77])[stage];
    for(let i=0;i<7 && !m.done;i++) {
      if(mask & (1<<i)) act('flip');
      if(!m.done) act('right');
    }
  } else if (station==='cart') {
    for(let i=0;i<1250 && !m.done;i++) {
      if(m.drive===0) act('right');
      if(cartWarning(m)) act('brake');
      m=advanceWorkshop(m,20);
    }
  } else if(station==='arms'){
    for(let j=0;j<(stage===2?2:1);j++){
      const i=m.selected;
      const diff=armGoals[stage][i]-m.arms[i];
      for(let k=0;k<Math.abs(diff);k++) act(diff>0?'right':'left');
      if(j===0 && stage===2) act('select');
    }
    act('lock');
  } else if (station==='pulse') {
    for(let i=0;i<500 && !m.done;i++) {
      m=advanceWorkshop(m,25);
      if(beatSlot(m)===3) act('hit');
    }
  } else {
    act(stage===1?'left':'right');
    for(let i=0;i<300 && !m.done;i++) {
      m=advanceWorkshop(m,20);
      if(m.slope && atCup(m)) act('brake');
    }
  }
  assert.ok(workshopSolved(m,station,stage),station+' '+stage);
  return m;
}

test('station controls protect old errand records and require the right solution at the actual prop',()=>{
  for (const name of ['BIT.TRIP','The Ball','Chappie','R.E.P.O.','The Da Vinci Code','Sanctum']) {
    const {d,trial,obstacles}=make(name);
    assert.ok(trial.workshop);
    const saved=next=>({districtTrials:{[d.id]:{id:'errand',next,complete:next===3}}});
    for(let n=0;n<3;n++) {
      const run=startDistrictTrial(trial,d.id,saved(n));
      assert.equal(run.next,n);
      assert.deepEqual([...calibratedStations(d,saved(n))],trial.points.slice(0,n).map(p=>p.id));
      const point=trialPoint(run);
      const attempt=(solution,p=point)=>interactDistrictTrial(run,saved(n),d.id,p,obstacles,solution);
      assert.equal(attempt(),null);
      assert.equal(attempt({...createWorkshop(trial.workshop,n),done:true}),null);
      assert.equal(attempt(solve(trial.workshop,(n+1)%3)),null);
      const win=solve(trial.workshop,n);
      assert.equal(attempt(win,{x:-100,y:-100}),null);
      assert.deepEqual(attempt(win).progress,saved(n+1));
    }
    const replay=startDistrictTrial(trial,d.id,saved(3));
    assert.deepEqual([...calibratedStations(d,saved(3))],trial.points.map(p=>p.id));
    assert.equal(replay.next,0);
    assert.equal(interactDistrictTrial(replay,saved(3),d.id,trialPoint(replay),obstacles,solve(trial.workshop,0)).progress,undefined);
    assert.equal(trialRecord(saved(3),d.id,trial).complete,true);
  }
});

test('one strike per cycle, accessible stepping, rebound and brake, arm travel limits',()=>{
  let m=createWorkshop('pulse',2,true);
  assert.equal(advanceWorkshop(m,45),m);
  assert.equal(operateWorkshop(m,'hit').feedback,'early');
  for(let i=0;i<3;i++) m=operateWorkshop(m,'advance');
  m=operateWorkshop(m,'hit');
  assert.equal(m.hits,1);
  assert.equal(operateWorkshop(operateWorkshop(m,'advance'),'hit').hits,1);
  let rail=createWorkshop('jade',0);
  for (const dt of [-1,0,51,NaN]) assert.equal(advanceWorkshop(rail,dt),rail);
  rail=operateWorkshop(rail,'left');
  for(let i=0;i<30 && rail.velocity<=0;i++) rail=advanceWorkshop(rail,50);
  assert.ok(rail.x>=0 && rail.velocity>0 && !rail.done);
  rail=operateWorkshop(rail,'right');
  for(let i=0;i<200;i++)rail=advanceWorkshop(rail,40);
  assert.equal(rail.done,false);
  let arm=createWorkshop('arms',2);
  for(let i=0;i<10;i++) arm=operateWorkshop(arm,'right');
  assert.deepEqual(arm.arms,[5,0]);
  assert.equal(operateWorkshop(arm,'lock').done,false);
});

test('the jade rail leaves time to brake on a delayed touch input at all three slopes',()=>{
  for (const stage of [0,1,2]) for(const dt of [10,25,50]) {
    let m=operateWorkshop(createWorkshop('jade',stage),stage===1?'left':'right');
    for(let i=0;i<500 && !atCup(m);i++) m=advanceWorkshop(m,dt);
    assert.ok(atCup(m));
    for(let t=0;t<300;t+=dt) m=advanceWorkshop(m,dt);
    m=operateWorkshop(m,'brake');
    for(let t=0;t<1000;t+=dt) m=advanceWorkshop(m,dt);
    assert.ok(m.done);
  }
});

function play(world, progress = seed, dt = 25) {
  const {d,trial,obstacles} = world;
  // During a replay the save deliberately keeps the original completion.
  // Only an unfinished first visit resumes at the intermediate checkpoint.
  const replay=trialRecord(progress,d.id,trial).complete;
  let run = startDistrictTrial(trial,d.id,progress);
  const state = {player:{...d.spawn},obstacles,keys:{},npcs:[]};
  let ticks = 0;
  while (run) {
    const current = trialPoint(run);
    const n = run.next;
    state.destination = current;
    assert.ok(!isMosaicPositionBlocked(current,obstacles), d.universe+' '+current.fr);
    assert.ok(planMosaicPath(state.player,current,d,obstacles).length,d.universe+' '+current.fr);
    do {
      assert.ok(++ticks < 5000,d.universe+' stalled at '+current.en);
      const from = {...state.player};
      advanceMosaicPlayer(state,d,dt,districtTrialStride(run,from));
      const change = current.interact
        ? !state.destination && interactDistrictTrial(run,progress,d.id,state.player,obstacles, trial.interior && n===1
          ? {world:d.universe,moves:findInteriorRoute(trial.interior)} : trial.workshop && solve(trial.workshop,n))
        : stepDistrictTrial(run,progress,{districtId:d.id,elapsedMs:dt,from,to:state.player,obstacles});
      if (change) {
        run = change.run;
        if (change.progress) progress = normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(change.progress)));
      }
    } while (run && run.next===n);
    if (run && !replay && trial.id !== 'motorball') {
      const resumed = startDistrictTrial(trial,d.id,progress);
      assert.equal(resumed.next,run.next);
      run = resumed;
    }
  }
  assert.equal(trialRecord(progress,d.id,trial).complete,true);
  for (const key of ['cityPhotos','cityFlows']) assert.deepEqual(progress[key],seed[key]);
  assert.deepEqual(progress.districtTrials.future,seed.districtTrials.future);
  return progress;
}

test('airlock uses continuous stationary time and ignores invalid or paused steps', () => {
  const world = make('GTFO');
  const {d,trial,obstacles} = world;
  let run = startDistrictTrial(trial,d.id,seed);
  const p = trialPoint(run);
  const step = {districtId:d.id, elapsedMs:50, from:p,to:p,obstacles};
  for (let n=0;n<21;n++) run = stepDistrictTrial(run,seed,step).run;
  assert.equal(run.held,1050);
  assert.match(trialReading(run,p,obstacles,'fr').title,/95 %/);
  for (const bad of [{elapsedMs:0},{elapsedMs:100},{from:d.spawn},{districtId:'elsewhere'}])
    assert.equal(stepDistrictTrial(run,seed,{...step,...bad}),null);
  assert.equal(stepDistrictTrial(run,seed,{...step,to:{...p,x:p.x+1}}).run.held,0);
  assert.equal(stepDistrictTrial(run,seed,step).run.next,1);
  play(world);
  play(make('GTFO',true));
});

test('seven tuned arches require interaction and can only carry a player standing at an unlocked arch', () => {
  const world = make('Hexen');
  const {d,trial,obstacles} = world;
  const run = startDistrictTrial(trial,d.id,seed);
  assert.equal(new Set(trial.points.map(p=>p.color)).size,7);
  const [a,b] = trial.points;
  assert.equal(interactDistrictTrial(run,seed,d.id,b,obstacles),null);
  assert.equal(interactDistrictTrial(run,seed,'other',a,obstacles),null);
  assert.equal(interactDistrictTrial(run,seed,d.id,{x:a.x+42,y:a.y},[{x:a.x+20,y:a.y-10,w:4,h:20}]),null);
  const saved = play(world);
  play(make('Hexen',true));
  const hop = (player,id,status,progress=saved) => openArch(trial,{player,obstacles,...status},d.id,progress,id);
  assert.equal(hop(a,b.id,{},seed),null);
  assert.equal(hop(a,a.id),null);
  assert.equal(hop(d.spawn,b.id),null);
  assert.equal(hop(a,'out-of-map'),null);
  const occupied = {npcs:[{...b,hero:{id:123}}]};
  assert.equal(hop(a,b.id,occupied),null);
  assert.equal(hop(a,b.id,{...occupied,pendingInteraction:{type:'npc',id:123}}),null);
  assert.equal(districtTrial(d,{},[]),null);
  for (const active of ['flowRun','relayRun','trialRun']) assert.equal(hop(a,b.id,{[active]:run}),null);
  for (const src of trial.points) for (const target of trial.points)
    if (src !== target) assert.equal(hop(src,target.id),target);
});

test('Motorball times the complete lap including pit service and keeps all sectors from the fastest attempt', () => {
  const world=make('Gunnm');
  const {trial,d,obstacles}=world;
  assert.equal(trial.points.length,16);
  let run = startDistrictTrial(trial,d.id,seed);
  const start = trialPoint(run);
  const frame = {districtId:d.id, elapsedMs:50, from:start,to:start,obstacles};
  run = stepDistrictTrial(run,seed,frame).run;
  assert.equal(run.next,1);
  assert.equal(stepDistrictTrial(run,seed,frame).run.ms,0);
  assert.ok(districtTrialStride(run,start) > districtTrialStride(run,d.spawn));
  assert.equal(stepDistrictTrial(run,seed,{...frame,to:trial.points[2]}),null);
  const box = trial.points.findIndex(p=>p.hold);
  const pit = {...run,next:box,started:true,ms:10000,held:950};
  const parked = {...frame,from:trialPoint(pit),to:trialPoint(pit)};
  assert.equal(stepDistrictTrial(pit,seed,parked).run.next,box+1);
  assert.equal(stepDistrictTrial(pit,seed,{...parked,to:{...parked.to,x:parked.to.x+2}}).run.held,0);
  const slow = play(world,seed,50);
  const saved = play(make('Gunnm',true),seed,1000/60);
  const lap = trialRecord(saved,d.id,trial);
  assert.ok(lap.splits[0]>0 && lap.splits[1]>lap.splits[0] && lap.bestMs>lap.splits[1]+1000);
  const best = trialRecord(slow,d.id,trial).bestMs < lap.bestMs ? slow : saved;
  const slower = {...run,started:true,ms:90000,next:trial.points.length-1,splits:[14000,25000]};
  const result = stepDistrictTrial(slower,best,{...frame,from:{...start,x:start.x+1}});
  assert.equal(result.event,'finish');
  assert.equal(result.record,false);
  assert.equal(result.progress,undefined);
  assert.deepEqual(trialRecord({districtTrials:{[d.id]:{id:'motorball',splits:[1,3,2]}}},d.id,trial),{next:0});
});

test('all 522 local itineraries use distinct scenery and resume between every action in both languages', async t => {
  const { localErrands } = await import('../src/game/mosaicLocalErrands.js');
  const { getCityAtlasIndex, filterCityAtlas } = await import('../src/game/mosaicCityAtlas.js');
  const names = Object.keys(localErrands);
  assert.equal(names.length,522);
  let progress = seed;
  for (const name of names) {
    const entry = make(name);
    assert.equal(entry.trial.points.length,3,name);
    assert.equal(new Set(entry.trial.points.map(p=>p.id)).size,3);
    for (const p of entry.trial.points) assert.ok(p.fr && p.en && p.fr!==p.en, name);
    progress = play(entry,progress);
    if(entry.trial.interior)assert.ok(progress.districtTrials[entry.d.id].bestTurns>0,name);
    play(make(name,true));
  }
  const index = getCityAtlasIndex(districts,progress);
  const open = filterCityAtlas(index,{filter:'unfinishedTrials'});
  assert.equal(open.length,3);
  assert.equal(filterCityAtlas(index,{filter:'challenges'}).length,525);
  assert.equal(filterCityAtlas(index,{filter:'challenges',query:'absence en 3-3'})[0].district.universe,'Another');
  assert.equal(filterCityAtlas(getCityAtlasIndex([open[0].district],progress),{filter:'challenges'}).length,1);
  t.diagnostic('1566 actions, closed and open gates, 525 challenges in atlas');
});

test('every mirror is needed for the receiver, every lane must have exactly the requested power',()=>{
  for (let stage=0;stage<3;stage++) {
    for (const kind of ['grid','optics']) {
      const start=createWorkshop(kind,stage);
      const read=kind==='grid'?readGrid:traceLight;
      const count=kind==='grid'?read(start).pins.length:read(start).tiles.length;
      const last=operateWorkshop(start,'left');
      assert.equal(last.selected,count-1);
      assert.deepEqual(operateWorkshop(last,'right'),start);
      assert.equal(read(start).connected,false);
      assert.equal(workshopSolved({...start,done:true},kind,stage),false);
      let valid=0;
      for(let bits=0;bits<2**count;bits++) {
        const view=read({...start,bits});
        if(view.connected) {
          valid++;
          if(kind==='grid') assert.deepEqual(view.power,view.demand);
          else assert.equal(view.lit.size,count);
        }
      }
      assert.equal(valid,kind==='grid'?[3,3,2][stage]:1);
    }
  }
});

test('cart crashes under sustained thrust and is recoverable with a 300 ms reaction at every crest',()=>{
  for(let stage=0;stage<3;stage++)for(const frame of [10,25,50]) {
    const start=operateWorkshop(createWorkshop('cart',stage),'right');
    let crash=start;
    for(let t=0;t<4500;t+=frame) crash=advanceWorkshop(crash,frame);
    assert.ok(crash.broken);
    assert.equal(workshopSolved(crash,'cart',stage),false);
    assert.equal(advanceWorkshop(operateWorkshop(crash,'right'),frame),crash);
    let elapsed=0, m=start;
    for(let t=0;t<24000 && !m.done;t+=frame) {
      if(!m.drive)m=operateWorkshop(m,'right');
      elapsed=cartWarning(m)?elapsed+frame:0;
      if(elapsed>=300)m=operateWorkshop(m,'brake');
      m=advanceWorkshop(m,frame);
    }
    assert.ok(workshopSolved(m,'cart',stage));
    assert.equal(m.crossed,stage+1);
  }
});

test('workshop selection is local to the unlocked districts and finds the next saved operation', async()=>{
  const { getCityAtlasIndex, filterCityAtlas }=await import('../src/game/mosaicCityAtlas.js');
  const {d}=make('Sanctum');
  const other=make('R.E.P.O.').d;
  for (const [lang,query,action] of [['fr','reseau electrique','Alimenter le noyau'],['en','power grid','Power the core']]) {
    const index=getCityAtlasIndex([d,other],{districtTrials:{
      [d.id]:{id:'errand',next:1},[other.id]:{id:'errand',next:3,complete:true}
    }},lang);
    const find=query=>filterCityAtlas(index,{filter:'workshops',query});
    assert.equal(find('').length,2);
    assert.equal(find(query)[0].challenge.next,action);
    assert.equal(find(action)[0].challenge.count,1);
    assert.equal(find('R.E.P.O.')[0].challenge.next,null);
    assert.equal(find('BIT.TRIP').length,0);
  }
});

test('interiors have distinct layouts, valid rooms and a winning route through every event',t=>{
  const plans=new Set(), encounters={}, actions=[];
  for(const name of Object.keys(interiorPlans)){
    const room=interiorFor(name);
    assert.ok(room.fr && room.en && room.fr!==room.en);
    assert.equal(room.tiles.length,9);
    assert.ok(room.tiles.every(row=>/^#[.#]{11}#$/.test(row)));
    for(const i of [0,8])assert.equal(room.tiles[i],'#############');
    plans.add(room.tiles.join(''));
    assert.equal(room.targets.length,{signal:4,defense:3,outage:3,surge:3,freight:1}[room.mode]??room.targets.length);
    assert.equal(room.guards.length,room.mode==='stealth'?2:0);
    assert.equal(room.gates.length,room.mode==='signal'?2:0);
    assert.equal(room.crate>=0,room.mode==='freight');
    assert.equal(room.pursuer>=0,room.mode==='outage');
    const moves=findInteriorRoute(room);
    assert.ok(moves && clearInterior(room,{world:name,moves}),name);
    assert.equal(clearInterior(room,{world:name,moves:moves.slice(0,-1)}),false);
    assert.equal(clearInterior(room,{world:name,moves:moves+'W'}),false);
    actions.push(moves.length);
    encounters[room.mode]=(encounters[room.mode]||0)+1;
  }
  assert.equal(plans.size,525);
  assert.equal(Object.keys(encounters).length,9);
  assert.equal(interiorFor('constructor'),null);
  t.diagnostic(JSON.stringify({encounters,turns:actions.reduce((a,b)=>a+b),min:Math.min(...actions),max:Math.max(...actions)}));
});

test('return to the correct doorway, preserve old saves and keep only the best confirmed route',async()=>{
  const { getCityAtlasIndex, filterCityAtlas }=await import('../src/game/mosaicCityAtlas.js');
  const {d,trial,obstacles}=make('Halo');
  const room=trial.interior, moves=findInteriorRoute(room), solution={world:'Halo',moves};
  const old={districtTrials:{[d.id]:{id:'errand',complete:true,next:3}}};
  assert.equal(startDistrictTrial(trial,d.id,old).next,0);
  assert.equal(revisitInterior(trial,d.id,{}),null);
  const run=revisitInterior(trial,d.id,old);
  assert.equal(run.next,1);
  const confirm=(record,proof=solution,actor=trialPoint(run))=>interactDistrictTrial(run,record,d.id,actor,obstacles,proof);
  assert.equal(confirm(old,null),null);
  assert.equal(confirm({}),null);
  assert.equal(confirm(old).event,'room');
  assert.equal(confirm(old).run,null);
  assert.equal(confirm(old,{done:true}),null);
  assert.equal(confirm(old,{...solution,world:'Naruto'}),null);
  assert.equal(confirm(old,{...solution,moves:'x'+moves}),null);
  assert.equal(confirm(old,solution,trial.points[2]),null);
  const saved=confirm(old,{...solution,moves:'W'+moves}).progress;
  assert.equal(saved.districtTrials[d.id].complete,true);
  assert.equal(saved.districtTrials[d.id].bestTurns,moves.length+1);
  const improved=confirm(saved).progress;
  assert.equal(improved.districtTrials[d.id].bestTurns,moves.length);
  assert.equal(confirm(improved).progress,undefined);
  for(const lang of ['fr','en']){
    const index=getCityAtlasIndex(districts,improved,lang);
    const filter=(filter,query)=>filterCityAtlas(index,{filter,query});
    assert.equal(filter('interiors').length,525);
    assert.equal(filter('unvisitedRooms').length,524);
    assert.equal(filter('interiors',lang==='fr'?'quai ouest defense':'west pier defence')[0].district.id,d.id);
    assert.equal(filter('interiors','Naruto').some(e=>e.district.universe==='Naruto'),true);
    assert.equal(filterCityAtlas(getCityAtlasIndex([d],old,lang),{filter:'unvisitedRooms'}).length,1);
  }
});

test('walls cost no turns, deadlines and moving threats can cause a loss, gates require their plates',()=>{
  const halo=interiorFor('Halo');
  let s=enterInterior(halo);
  assert.equal(moveInside(halo,s,'D'),s);
  for(let n=0;n<halo.limits[0];n++)s=moveInside(halo,s,'W');
  assert.ok(s.failed);
  assert.equal(moveInside(halo,s,'L'),s);
  for(const mode of ['surge','stealth','signal','outage','freight']){
    const r=Object.keys(interiorPlans).map(interiorFor).find(q=>q.mode===mode);
    const first=enterInterior(r);
    const next=moveInside(r,first,'W');
    if(mode==='surge' || mode==='stealth'){
      const phase=Array.from({length:8},(_,i)=>i+1).find(n=>threatened(r,n).size);
      const at=[...threatened(r,phase)][0];
      assert.ok(moveInside(r,{...first,at,turn:phase-1},'W').failed);
    }
    if(mode==='outage'){
      assert.equal(first.pursuer,next.pursuer);
      assert.notEqual(first.pursuer,moveInside(r,{...first,turn:2},'W').pursuer);
    }
    if(mode==='signal'){
      assert.equal(moveInside(r,{...first,at:r.targets[1]},'W').mask,0);
      assert.equal(moveInside(r,{...first,at:r.targets[0]},'W').mask,1);
    }
    if(mode==='freight')assert.ok(findInteriorRoute(r).split('').reduce((s,c)=>moveInside(r,s,c),first).crate===r.targets[0]);
  }
});

test('bonus interiors unlock after the real trial and preserve splits, calibrated props and completion',()=>{
  for(const name of ['Gunnm','Hexen','GTFO','Sanctum','Chappie','The Ball','The Da Vinci Code','R.E.P.O.','BIT.TRIP']){
    const entry=make(name);
    const {d,trial,obstacles}=entry;
    assert.ok(trial.bonusRoom && !trial.interior);
    assert.equal(revisitInterior(trial,d.id,seed),null);
    const cleared=play(entry);
    const original=cleared.districtTrials[d.id];
    const run=revisitInterior(trial,d.id,cleared);
    assert.equal(run.trial.workshop,null);
    assert.equal(run.trial.interior.world,name);
    assert.equal(districtTrialStride(run,trialPoint(run)),2.35);
    const claim=progress=>interactDistrictTrial(run,progress,d.id,trialPoint(run),obstacles,
      {world:name,moves:findInteriorRoute(trial.bonusRoom)});
    assert.equal(claim(seed),null);
    const {progress,turns,event}=claim(cleared);
    assert.equal(event,'room');
    assert.deepEqual(progress.districtTrials[d.id],{...original,bestTurns:turns});
    assert.deepEqual(calibratedStations(d,progress),calibratedStations(d,cleared));
    assert.deepEqual(trialRecord(progress,d.id,trial),trialRecord(cleared,d.id,trial));
    assert.equal(claim(progress).progress,undefined);
    assert.equal(play(entry,progress).districtTrials[d.id].bestTurns,turns);
  }
});

test('sentries fire after strikes, glide follows a lane and stairs connect distinct floors',()=>{
  const counts={duel:0,glide:0,ascent:0};
  for(const name of Object.keys(interiorPlans)){
    const room=interiorFor(name);
    if(!Object.hasOwn(counts,room.mode))continue;
    counts[room.mode]++;
    const moves=findInteriorRoute(room);
    let s=enterInterior(room),changes=0,strikes=0,longest=0;
    for(const action of moves){
      const n=moveInside(room,s,action);
      if(room.mode==='duel'){
        const danger=threatened(room,n.turn,n.mask);
        assert.equal(n.failed,danger.has(n.at));
        if(n.mask!==s.mask || s.damaged!==n.damaged) {
          assert.equal(action,'W');
          strikes++;
        }
      }
      if(room.mode==='ascent' && (s.at>=117)!==(n.at>=117)){
        changes++;
        assert.ok(room.stairs.includes(n.at%117));
        assert.equal(s.mask,n.mask);
      }
      if(room.mode==='glide'){
        const stride={L:-1,R:1,U:-13,D:13}[action];
        assert.ok(!room.floor[n.at+stride] || room.brakes.includes(n.at) || n.at===room.door);
        longest=Math.max(longest,(n.at-s.at)/stride);
      }
      s=n;
    }
    if(room.mode==='duel')assert.equal(strikes,4);
    if(room.mode==='glide')assert.ok(longest>1);
    if(room.mode==='ascent'){
      assert.ok(changes>=4 && !(changes%2));
      assert.equal(room.upper.length,9);
      assert.ok(room.upper.every(row=>/^#[.#]{11}#$/.test(row)));
      for(const i of [0,8])assert.equal(room.upper[i],'#############');
      assert.equal(room.targets.filter(i=>i>=117).length,2);
    }
    assert.equal(s.done,true);
  }
  assert.deepEqual(counts,{duel:70,glide:45,ascent:63});
});

test('all street routes are walkable with and without shortcuts and their seals coexist with trials',async t=>{
  const {streetTrial,streetSeals,sealCount}=await import('../src/game/mosaicStreetEvents.js');
  const {getCityAtlasIndex,filterCityAtlas}=await import('../src/game/mosaicCityAtlas.js');
  let visits=0;
  for(const open of [false,true]){
    let progress={...seed,streetEvents:{}};
    for(const d of districts.filter(d=>d.universe)){
      const layout=getMosaicCityLayout(d,{cityRelays:{[d.id]:{A:open,B:open}}});
      const obstacles=[...getMosaicLayoutObstacles(layout),...getMosaicSceneObstacles(d,d.zones)];
      const stops=scenicStops(d,layout,obstacles,open?'fr':'en');
      for(const variant of [0,1,2]){
        const trial=streetTrial(d,stops,variant,open);
        assert.ok(trial,d.universe);
        const state={player:{...d.spawn},obstacles,keys:{},npcs:[]};
        let run=startDistrictTrial(trial,d.id,progress),ticks=0;
        while(run){
          const n=run.next, point=trialPoint(run);
          state.destination=point;
          visits++;
          assert.ok(!isMosaicPositionBlocked(point,obstacles));
          assert.ok(planMosaicPath(state.player,point,d,obstacles).length,d.universe);
          do {
            assert.ok(++ticks<3000,d.universe+' '+point.id);
            const from={...state.player};
            advanceMosaicPlayer(state,d,50,districtTrialStride(run,from));
            let update=stepDistrictTrial(run,progress,{districtId:d.id,elapsedMs:50,from,to:state.player,obstacles});
            if(point.interact && !state.destination){
              const pulse=update?.run || run;
              update=interactDistrictTrial(pulse,progress,d.id,state.player,obstacles) || update;
            }
            if(update){
              run=update.run;
              if(update.progress)progress=update.progress;
            }
          } while(run && run.next===n);
        }
        assert.equal(sealCount(progress,d.id),variant+1);
      }
      assert.equal(streetSeals(progress,d.id),7);
    }
    assert.equal(filterCityAtlas(getCityAtlasIndex(districts,progress),{filter:'seals'}).length,0);
    assert.deepEqual(progress.districtTrials,seed.districtTrials);
    assert.deepEqual(normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(progress))).streetEvents,progress.streetEvents);
  }
  assert.equal(visits,9450);
  t.diagnostic(visits+' stops in 3150 full outings');
});

test('a pulse requires proximity and active time, missing one is safe, a double signal requires two windows',async()=>{
  const {streetTrial,streetSeals}=await import('../src/game/mosaicStreetEvents.js');
  const {d,obstacles}=make('Halo');
  const trial=streetTrial(d,scenicStops(d,getMosaicCityLayout(d),obstacles,'fr'),2);
  const start=startDistrictTrial(trial,d.id,seed);
  const p=trialPoint(start);
  const tick=(run,to=p,elapsedMs=50)=>stepDistrictTrial(run,seed,{districtId:d.id,elapsedMs,from:to,to,obstacles});
  const press=run=>interactDistrictTrial(run,seed,d.id,p,obstacles);
  assert.equal(tick(start,p,51),null);
  assert.equal(tick(start,p,0),null);
  assert.equal(press(start).run,start);
  assert.equal(interactDistrictTrial(start,seed,d.id,d.spawn,obstacles),null);
  let live=start;
  for(let i=0;i<32;i++)live=tick(live).run;
  const echo=press(live).run;
  assert.ok(echo.echo);
  assert.equal(press(echo).run,echo);
  assert.equal(tick(echo,d.spawn).run.echo,false);
  for(let i=0;i<20;i++)live=tick(live).run;
  assert.equal(press(live).run,live);
  assert.equal(streetSeals({streetEvents:{[d.id]:42}},d.id),0);
});
