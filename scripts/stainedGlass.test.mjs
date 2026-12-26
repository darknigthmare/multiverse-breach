import test from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {extname} from 'node:path';
import {glassRace,glassFps,glassTactics,glassIndex,glassState,glassRun,restorePane,
  finishGlass,visitGlassCircle,paneOwned} from '../src/game/stainedGlass.js';
import {huntStage} from '../src/game/districtHunts.js';
import {interiorPlans} from '../src/game/mosaicInteriorPlans.js';
import {getKartUniverseTrackId,getKartUniverseTracks} from '../src/game/kart/kartTracks.js';
import {EngineRace} from '../src/game/engineRace.js';
import {getExtinctionArena} from '../src/game/extinctionArena.js';
import {createExtinctionResonance,getExtinctionCircle} from '../src/game/extinctionResonance.js';
const hook=registerHooks({resolve(s,ctx,next){
  if(!s.startsWith('.'))return next(s,ctx);
  const out=next(extname(s)?s:s+'.js',ctx);
  return s.endsWith('.json')?{...out,importAttributes:{type:'json'}}:out;
}});
const {getUniverseTacticsBattlefield}=await import('../src/game/tacticsBattlefields.js');
hook.deregister();
const worlds=Object.keys(interiorPlans);
const tracks=getKartUniverseTracks();
const base=world=>({id:huntStage(world).id,grade:'A',blocks:2});
const run=(arena,glass)=>({arena,phase:'running',armor:5,hp:100,runMode:arena.id,glass});
const visit=(s,c)=>{s.px=c.wx;s.py=c.wy;visitGlassCircle(s,getExtinctionCircle(s));};
const profile={districtHunts:Object.fromEntries(worlds.map(w=>[w,base(w)])),glassSupports:true};

test('525 world bindings, two grounded FPS circles in all four variants, completed reports, saves and optional boosts',()=>{
  let progress=profile;
  assert.equal(worlds.length,525);
  for(const world of worlds){
    const t=tracks[getKartUniverseTrackId(world)];
    const original=glassState(progress,world);
    assert.ok(original,world);
    const race=glassRace(original,t,false,false);
    assert.equal(race.support,0);
    const summary={mode:'Race',trackId:t.id,rank:3,trackFragments:1};
    const receipt=finishGlass(race,'completed',summary);
    progress=restorePane(progress,receipt);
    assert.equal(restorePane(progress,receipt),progress);
    const one=glassState(progress,world);
    assert.equal(one.mask,1);
    for(const mode of ['extraction','hunt','last_signal','infestation']){
      const arena=createExtinctionResonance(getExtinctionArena(mode),world);
      const fps=glassFps(one,arena);
      assert.equal(fps.support,15);
      const s=run(arena,fps);
      s.paused=true;visit(s,arena.circles[0]);s.paused=false;
      s.jumpHeight=1;visit(s,arena.circles[0]);s.jumpHeight=0;
      assert.equal(s.armor,5);
      visit(s,arena.circles[1]);visit(s,arena.circles[1]);
      assert.equal(finishGlass(fps,'victory',s),null);
      visit(s,arena.circles[0]);
      assert.equal(s.armor,20);
      assert.equal(finishGlass(fps,'defeat',s),null);
      progress=restorePane(progress,finishGlass(fps,'victory',s));
    }
    const two=glassState(progress,world);
    assert.equal(two.mask,3,world);
    const field=getUniverseTacticsBattlefield({universe:world,mode:'Tactics'},{allowDefault:true});
    const stage={mode:'Tactics',isCustomBattle:true,customBattle:{opponentControl:'cpu'},tacticsBattlefieldId:field.id};
    const tac=glassTactics(two,stage,field);
    assert.equal(tac?.support,12,world);
    assert.equal(glassTactics(two,{...stage,customBattle:{opponentControl:'p2'}},field),null);
    const stats={mode:'Tactics',battlefieldId:field.id,survivingHeroes:2};
    assert.equal(finishGlass({...tac,party:3},'victory',stats),null);
    progress=restorePane(progress,finishGlass({...tac,party:2},'victory',stats));
    const full=glassState(progress,world);
    assert.equal(full.mask,7);
    assert.equal(glassRace(full,t,false,false).support,4);
    assert.equal(glassRace({...full,supports:false},t,false,false).support,0);
    assert.equal(glassRace(full,t,true,false),null);
    assert.equal(glassRace(full,t,false,true),null);
    assert.equal(glassFps(full,getExtinctionArena('extraction')),null);
  }
  const reloaded=JSON.parse(JSON.stringify(progress));
  assert.equal(glassIndex(reloaded,worlds.slice(10)).size,515);
  assert.ok([...glassIndex(reloaded,worlds).values()].every(s=>s.mask===7));
  assert.equal(reloaded.completedStages,undefined);
});

test('one protected race start, no support in a ghost challenge or after a change of venue',()=>{
  const id=getKartUniverseTrackId('Nexus de Convergence');
  for(const args of [{},{timeTrial:true},{rally:true}]){
    const e=new EngineRace(960,540,()=>{},id,{},null,null,{...args,glassSupport:7,scouting:true});
    try{
      e.countdown=.01;e.update(1/60);
      assert.equal(e.player.shield>6,!args.timeTrial&&!args.rally);
      e.player.shield=0;
      e.update(1/60);
      assert.equal(e.player.shield,0);
      e.setTrack(getKartUniverseTrackId('Halo'));
      e.countdown=.01;e.update(1/60);
      assert.equal(e.player.shield,0);
    }finally{e.dispose?.();}
  }
});

test('stale proof, hidden world, wrong venue, replay and partial ranks',()=>{
  const world=worlds[0],id=base(world).id;
  const receipt={world,id,mode:'race'};
  const empty={};
  assert.equal(restorePane(empty,receipt),empty);
  assert.equal(restorePane(profile,{...receipt,id:id+1}),profile);
  assert.equal(restorePane(profile,{...receipt,mode:'other'}),profile);
  const state=glassState({...profile,districtGlass:{[world]:{id,mask:15}}},world);
  assert.equal(state.mask,0);
  assert.equal(glassIndex(profile,worlds.slice(1)).get(world),undefined);
  const t=tracks[getKartUniverseTrackId(world)];
  const race=glassRace(state,t);
  const report={mode:'Race',rank:1,trackId:t.id,trackFragments:1};
  assert.equal(finishGlass(race,'aborted',report),null);
  for(const patch of [{mode:'TimeTrial'},{rank:4},{trackId:'other'},{trackFragments:0},{trackFragments:1.2},{trackFragments:'1'}]){
    assert.equal(finishGlass(race,'completed',{...report,...patch}),null);
  }
  const win=restorePane(profile,receipt);
  const veteran=glassState({...win,huntChallenges:{[world]:{1:{...base(world),tier:1,time:200}}}},world);
  assert.ok(paneOwned(veteran,'race'));
  assert.equal(glassRun(veteran,'fps','hunt').support,25);
  assert.equal(finishGlass(glassRace(veteran,t),'completed',report),null);
});
