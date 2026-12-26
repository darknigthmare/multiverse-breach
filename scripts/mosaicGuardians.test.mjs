import test from 'node:test';
import assert from 'node:assert/strict';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { findGuardianRoute } from './fixtures/mosaicGuardianRoute.mjs';
import { getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getMosaicSceneObstacles } from '../src/game/mosaicCityRuntime.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { districtTrial, visitCounter, commandCounter, interactDistrictTrial, trialPoint } from '../src/game/mosaicDistrictTrials.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { counterOutfit, counterRecord, guildFor, guildColors, transactCounter } from '../src/game/mosaicCounter.js';
import { counterStory } from '../src/game/mosaicCounterStories.js';
import { guardianArena, guardianMove, startGuardian, verifyGuardian } from '../src/game/mosaicGuardians.js';

function win(room,expert=false,stance='ward'){
  return {type:'victory',proof:{world:room.world,expert,stance,moves:findGuardianRoute(room,expert,stance)}};
}
const buy=slot=>({type:'buy',slot}),wear=slot=>({type:'wear',slot});

test('each of 525 guild counters has a local story, a palette and both winnable duels with either perk',()=>{
  const inks=new Set(),names=new Set(),memories=new Set(),modes=new Set();
  for(const {universe:world} of districts.filter(d=>d.universe)){
    const room=interiorFor(world),arena=guardianArena(room);
    assert.ok(arena.floor[97] && !arena.floor[58]);
    assert.equal(arena,guardianArena(room));
    inks.add(JSON.stringify(guildColors(room)));
    modes.add(room.mode);
    for(const lang of ['fr','en']){
      const {name,material}=guildFor(room,lang);
      assert.ok(name && material,world);
      if(lang==='fr')names.add(name);
      const story=counterStory(room,lang);
      for(const field of ['role','name','remark','cue','memory','tactic'])assert.ok(story[field]?.trim(),world+' '+lang+' '+field);
      memories.add(story.memory);
    }
    for(const expert of [true,false])for(const stance of ['ward','spark']){
      const {proof}=win(room,expert,stance);
      assert.equal(verifyGuardian(room,proof),true,JSON.stringify(proof));
      assert.equal(verifyGuardian(room,{...proof,moves:proof.moves+'E'}),false);
      assert.equal(verifyGuardian(room,{...proof,moves:proof.moves.slice(0,-1)}),false);
    }
  }
  assert.deepEqual([inks.size,names.size,memories.size,modes.size],[525,37,1050,9]);
});

test('a visit is locked behind both the itinerary and its interior and requires physical presence',()=>{
  for(const world of ['Aliens','Halo','Gunnm','The Ball','Hexen','GTFO']){
    const d=districts.find(x=>x.universe===world),id=d.id;
    const layout=getMosaicCityLayout(d,{});
    const obstacles=[...getMosaicLayoutObstacles(layout),...getMosaicSceneObstacles(d,d.zones)];
    const trial=districtTrial(d,layout,scenicStops(d,layout,obstacles,'fr'));
    const record={id:trial.id,complete:true,next:trial.points.length,splits:[15,30,45]};
    const save={districtTrials:{[id]:record}};
    assert.equal(visitCounter(trial,id,save),null);
    record.bestTurns=44;
    assert.equal(visitCounter(trial,id,{districtTrials:{[id]:{bestTurns:44}}}),null);
    const run=visitCounter(trial,id,save),p=trialPoint(run);
    assert.equal(run.next,1);
    const command=win(run.trial.interior);
    assert.equal(commandCounter(run,save,'bad',p,obstacles,command),null);
    assert.equal(commandCounter(run,save,id,{x:0,y:0},obstacles,command),null);
    assert.equal(commandCounter(run,{},id,p,obstacles,command),null);
    assert.equal(commandCounter({...run,counter:false},save,id,p,obstacles,command),null);
    assert.equal(interactDistrictTrial(run,save,id,p,obstacles),null);
    const earned=commandCounter(run,save,id,p,obstacles,command);
    assert.equal(earned?.cityCounters[id].normal,command.proof.moves.length,world);
    assert.deepEqual(earned.districtTrials,save.districtTrials);
    assert.equal(save.cityCounters,undefined);
  }
});

test('purchases use local milestones once, persist through reload and compose across districts',()=>{
  let progress={};
  const [a,b]=districts.filter(d=>d.universe);
  for(const {id,universe} of [a,b]){
    const room=interiorFor(universe);
    const act=cmd=>transactCounter(progress,id,room,cmd);
    const funds=()=>counterRecord(progress,id,room).balance;
    const normal=win(room),elite=win(room,true,'spark');
    assert.equal(funds(),1);
    assert.equal(act(elite),null);
    assert.equal(act(buy('coat')),null);
    assert.equal(act(wear('scarf')),null);
    assert.equal(act(buy('__proto__')),null);
    progress=act(normal);
    assert.equal(funds(),4);
    progress=act(buy('scarf'));
    assert.equal(act(buy('scarf')),null);
    progress=act(buy('coat'));
    assert.equal(act(normal),progress);
    assert.equal(funds(),0);
    progress=act(elite);
    assert.equal(act(buy('orbit')),null);
    progress={...progress,streetEvents:{...progress.streetEvents,[id]:7}};
    assert.equal(funds(),6);
    progress=act(buy('orbit'));
    assert.equal(act(elite),progress);
    assert.equal(funds(),0);
    progress=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(progress)));
    assert.deepEqual(counterOutfit(progress),guildColors(room));
    progress=act(wear('coat'));
    assert.equal(counterOutfit(progress).coat,undefined);
    progress=act(wear('coat'));
  }
  progress=transactCounter(progress,a.id,interiorFor(a.universe),wear('orbit'));
  assert.equal(counterOutfit(progress).orbit,guildColors(interiorFor(a.universe)).orbit);
  assert.equal(counterOutfit(progress).coat,guildColors(interiorFor(b.universe)).coat);
});

test('invalid replays, malformed saves and impossible purchases are inert',()=>{
  const room=interiorFor('Aliens'),arena=guardianArena(room);
  const state=startGuardian(arena);
  for(const action of ['D','?','constructor'])assert.equal(guardianMove(arena,state,action),state);
  const {proof}=win(room);
  for(const bad of [{world:'Halo'},{stance:'fast'},{expert:1},{moves:[]},{moves:'D'+proof.moves},{moves:'E'}]){
    assert.equal(verifyGuardian(room,{...proof,...bad}),false);
  }
  const save={cityCounters:{a:{world:'Aliens',normal:-1,expert:3,owned:4}},cityOutfit:{orbit:'a'}};
  assert.deepEqual(counterOutfit(save),{});
  assert.equal(counterRecord(save,'a',room).expert,null);
  assert.equal(counterRecord(save,'a',room).balance,1);
});
