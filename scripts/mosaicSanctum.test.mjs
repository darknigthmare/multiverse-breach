import test from 'node:test';
import assert from 'node:assert/strict';
import { getCityAtlasIndex, filterCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { descentRoute } from './fixtures/descentRoute.mjs';
import { sanctumRoute } from './fixtures/sanctumRoute.mjs';
import { counterOutfit, transactCounter } from '../src/game/mosaicCounter.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles } from '../src/game/mosaicCityRuntime.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { commandCounter, districtTrial, visitDepths, trialPoint } from '../src/game/mosaicDistrictTrials.js';
import {
  enterSanctum, sanctumFor, sanctumLimit, sanctumRecord, sanctumStep, sanctumThreat, sanctumSteps,
  readSanctumRun, equippedCrest, sanctumPractice
} from '../src/game/mosaicSanctum.js';

const worlds=Object.keys(interiorPlans);
function commands(room){
  const world=room.world,moves=sanctumRoute(room);
  return {
    vault:{type:'clearDepths',proof:{world,moves:descentRoute(room)}},
    camp:{type:'campSanctum',proof:{world,moves:moves.slice(0,8)}},
    win:{type:'sealSanctum',proof:{world,moves}},
    wear:{type:'wearCrest'}
  };
}
const reload=progress=>normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(progress)));

test('525 distinct sanctum floors, 6 socket orders each, both with and without burst',t=>{
  const layouts=new Set(),bosses=new Set(),attacks=new Set();
  let shortest=Infinity,longest=0,count=0,steps=0;
  for(const world of worlds){
    const room=interiorFor(world),plan=sanctumFor(room);
    layouts.add(plan.floor.map(Number).join(''));
    bosses.add(plan.boss[0]);
    assert.ok(plan.boss.slice(0,2).every(Boolean));
    assert.equal(new Set([...plan.stones,plan.start]).size,4);
    assert.ok([...plan.stones,plan.start].every(p=>plan.floor[p]));
    for(let k=0;k<3;k++)for(const linked of [true,false])for(const burst of [true,false]){
      const moves=sanctumRoute(room,k,linked,burst);
      const states=readSanctumRun(plan,{world,moves});
      assert.ok(states,world+' '+moves);
      const last=states.at(-1).state;
      assert.equal(last.boss,0);
      assert.equal(last.life,12);
      assert.equal(last.first,k);
      assert.equal(last.second===plan.site.nodes[k].next,linked);
      if(!burst)assert.ok(!moves.includes('F'));
      const phases=new Set();
      for(const {state} of states.slice(0,-1)){
        const threat=sanctumThreat(plan,state);
        attacks.add(threat.key);
        phases.add(threat.phase);
      }
      assert.equal(phases.size,3,world+' '+moves);
      shortest=Math.min(shortest,moves.length);
      longest=Math.max(longest,moves.length);
      steps+=moves.length;
      count++;
    }
  }
  assert.equal(count,6300);
  assert.equal(layouts.size,525);
  assert.equal(bosses.size,9);
  assert.equal(attacks.size,7);
  t.diagnostic(count+' victories, '+steps+' orders, '+shortest+'–'+longest+' turns');
});

test('each warning predicts damage at the destination and an intercepted hit charges guard',t=>{
  let predicted=0,hits=0;
  for(const world of worlds){
    const plan=sanctumFor(interiorFor(world)),start=enterSanctum(plan);
    for(const key of ['E','F','D','W','constructor',null])assert.equal(sanctumStep(plan,start,key),start);
    for(let turn=0;turn<12;turn++){
      const s={...start,turn,...(turn>=4 && {first:0,second:1,weak:2,boss:turn>=8?3:12})};
      const {hit,damage}=sanctumThreat(plan,s);
      const guard=sanctumStep(plan,s,'G');
      assert.equal(guard.energy,+hit[s.at]);
      assert.equal(guard.life,s.life);
      for(const [key,d] of Object.entries(sanctumSteps)){
        const n=sanctumStep(plan,s,key);
        if(n===s){assert.ok(!plan.floor[s.at+d]);continue;}
        assert.equal(n.life,s.life-(hit[n.at]?damage:0));
        if(hit[n.at])hits++;
        predicted++;
      }
    }
  }
  assert.ok(hits>0 && hits<predicted);
  t.diagnostic(predicted+' movement forecasts, '+hits+' hits');
});

test('checkpoint restores undo, replay wins earn one crest, district suit and unrelated records survive',()=>{
  let progress={future:42};
  for(const world of worlds){
    const room=interiorFor(world),id=getUniverseHubId(world);
    const {vault,camp,win,wear}=commands(room);
    const act=(cmd,p=progress)=>transactCounter(p,id,room,cmd);
    for(const cmd of [camp,win,wear])assert.equal(act(cmd),null);
    progress=act(vault);
    const old=progress.cityDepths[id];
    progress=reload(act(camp));
    const {camp:saved}=sanctumRecord(progress,id,room);
    assert.equal(saved.length,9);
    assert.equal(saved.at(-1).state.turn,8);
    assert.equal(saved.map(step=>step.key).join(''),camp.proof.moves);
    assert.equal(act(wear),null);
    progress=act(win);
    assert.deepEqual(progress.cityDepths[id],old);
    assert.equal(progress.cityOutfit.suit,id);
    assert.equal(progress.cityOutfit.crest,id);
    assert.deepEqual(sanctumRecord(progress,id,room),{best:win.proof.moves.length,camp:null});
    assert.equal(counterOutfit(progress).crest.seed,room.seed);
    assert.equal(equippedCrest(act(wear)),null);
    assert.deepEqual(act(win),progress);
    assert.equal(equippedCrest(act(camp)),room);
  }
  assert.equal(progress.future,42);
  assert.equal(Object.keys(progress.citySanctums).length,525);
  assert.equal(equippedCrest(reload(progress)).world,worlds.at(-1));
});

test('malformed, unfinished, cross-world and stale orders cannot claim a crest',()=>{
  const room=interiorFor('Halo'),id=getUniverseHubId(room.world);
  const {vault,camp,win,wear}=commands(room);
  const progress=transactCounter({},id,room,vault);
  const act=cmd=>transactCounter(progress,id,room,cmd);
  assert.equal(act({...camp,proof:win.proof}),null);
  for(const moves of [null,1,'',{},[],camp.proof.moves,'?',win.proof.moves+'G','G'.repeat(sanctumLimit+1)]){
    const proof={world:room.world,moves};
    assert.equal(act({...win,proof}),null);
    const tampered={...progress,citySanctums:{[id]:{win:proof}},cityOutfit:{crest:id}};
    assert.equal(equippedCrest(tampered),null);
    assert.equal(transactCounter(tampered,id,room,wear),null);
  }
  assert.equal(act({...win,proof:{...win.proof,world:'Aliens'}}),null);
  assert.equal(act({...camp,proof:{world:room.world,moves:'G'.repeat(sanctumLimit)}}),null);
  const booklet={[sanctumPractice]:true};
  assert.equal(transactCounter(booklet,id,room,win),null);
  assert.equal(transactCounter(reload(booklet),room.world,room,win),null);
  assert.equal(equippedCrest(transactCounter(booklet,room.world,room,win)),room);
});

test('sanctum requests must come from the physical annex, not the regular counter',()=>{
  const d=districts.find(d=>d.universe==='Neon Requiem');
  const layout=getMosaicCityLayout(d,{});
  const obstacles=[...getMosaicLayoutObstacles(layout),...getMosaicSceneObstacles(d,d.zones)];
  const trial=districtTrial(d,layout,scenicStops(d,layout,obstacles,'fr'));
  const run=visitDepths(trial,d.id,{},layout),point=trialPoint(run);
  const {vault,camp,win,wear}=commands(run.trial.interior);
  let progress=commandCounter(run,{},d.id,point,obstacles,vault);
  for(const cmd of [camp,win,wear]){
    assert.equal(commandCounter({...run,depths:false},progress,d.id,point,obstacles,cmd),null);
    assert.equal(commandCounter(run,progress,d.id,d.spawn,obstacles,cmd),null);
    progress=commandCounter(run,progress,d.id,point,obstacles,cmd);
    assert.ok(progress);
  }
});

test('defeat, timeout, the last allowed hit and an unfinished camp have distinct outcomes',()=>{
  const plan=sanctumFor(interiorFor('Halo'));
  const ready={...enterSanctum(plan),first:0,second:1,weak:2,boss:4,life:1,energy:2};
  let fatal;
  for(let turn=0;turn<12 && !fatal;turn++){
    const s={...ready,turn};
    for(const key of Object.keys(sanctumSteps)){
      const n=sanctumStep(plan,s,key);
      if(!n.life){fatal=n;break;}
    }
  }
  assert.equal(fatal.life,0);
  assert.equal(sanctumStep(plan,fatal,'F'),fatal);
  const last={...ready,turn:sanctumLimit-1};
  const expired=sanctumStep(plan,last,'G');
  assert.equal(sanctumStep(plan,expired,'F'),expired);
  const clutch=sanctumStep(plan,last,'F');
  assert.equal(clutch.boss,0);
  assert.equal(clutch.turn,sanctumLimit);
  assert.equal(clutch.life,1);
  assert.equal(sanctumStep(plan,clutch,'G'),clutch);
  const world=plan.room.world,proof={world,moves:'G'.repeat(sanctumLimit-1)};
  assert.equal(readSanctumRun(plan,proof).at(-1).state.turn,sanctumLimit-1);
  assert.equal(readSanctumRun(plan,{world,moves:proof.moves+'G'}),null);
});

test('city atlas finds interrupted runs and counts earned crests even during a replay',()=>{
  const included=districts.filter(d=>['Halo','Neon Requiem','Aliens'].includes(d.universe));
  const [a,b,c]=included;
  let progress={};
  function perform(d,action){
    const room=interiorFor(d.universe);
    progress=transactCounter(progress,d.id,room,commands(room)[action]);
    assert.ok(progress);
  }
  const lookup=(filter,query='',lang='fr',list=included)=>{
    const index=getCityAtlasIndex(list,progress,lang);
    return filterCityAtlas(index,{filter,query,currentId:a.id}).map(e=>e.district.universe);
  };
  assert.deepEqual(lookup('sanctums'),[]);
  perform(a,'vault');
  perform(b,'vault');
  perform(b,'camp');
  assert.deepEqual(lookup('sanctums'),[b.universe,a.universe]);
  assert.deepEqual(lookup('camps'),[b.universe]);
  assert.deepEqual(lookup('crests'),[]);
  const name=sanctumFor(interiorFor(b.universe)).boss[1];
  assert.deepEqual(lookup('camps',name,'en'),[b.universe]);
  perform(b,'win');
  assert.deepEqual(lookup('camps'),[]);
  assert.deepEqual(lookup('crests'),[b.universe]);
  perform(b,'camp');
  progress=reload(progress);
  assert.deepEqual(lookup('sanctums'),[a.universe]);
  assert.deepEqual(lookup('camps'),[b.universe]);
  assert.deepEqual(lookup('crests'),[b.universe]);
  assert.deepEqual(lookup('crests','','fr',[a,c]),[]);
  progress.citySanctums[b.id].win.moves='?';
  assert.deepEqual(lookup('crests'),[]);
  assert.deepEqual(lookup('camps'),[b.universe]);
});
