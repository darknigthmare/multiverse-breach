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

import {holdTicks,circleHint,laneHint,glassPaths} from '../src/game/glassChallenges.js';

function driveThrough(engine,pair,side,vehicle=engine.player){
  const gate=engine.track.routeChoices.find(p=>p.pair===pair && p.side===side);
  const dx=Math.cos(gate.angle),dy=Math.sin(gate.angle);
  Object.assign(vehicle,{routeSegment:gate.roadAnchor,x:gate.x+dx,y:gate.y+dy,speed:210});
  engine.applyRouteChoices(vehicle,gate.x-dx,gate.y-dy);
}

test('two side challenges per circuit and two relay orders per FPS layout across all 525 restored windows',()=>{
  let progress={...profile,districtGlass:Object.fromEntries(worlds.map(w=>[w,{id:base(w).id,mask:7}]))};
  let crossings=0,loops=0;
  for(const path of glassPaths){
    progress={...progress,glassPath:path};
    for(const world of worlds){
      const state=glassState(progress,world);
      const track=tracks[getKartUniverseTrackId(world)];
      const race=glassRace(state,track);
      const side=path==='dawn'?-1:1;
      const engine=new EngineRace(960,540,()=>{},track.id,{},null,null,{scouting:true,glass:race});
      try{
        engine.countdown=0;
        engine.player.rank=3;
        assert.match(laneHint(engine,'fr'),/0\/2/);
        driveThrough(engine,0,side);
        assert.equal(engine.getRaceSummary().glassSeal,undefined);
        assert.match(laneHint(engine,'fr'),/1\/2/);
        driveThrough(engine,1,side);
        assert.equal(engine.getRaceSummary().glassSeal,path,world);
        assert.match(laneHint(engine,'fr'),/2\/2/);
        assert.equal(finishGlass(race,'completed',engine.getRaceSummary()),null);
        const fragment=engine.track.fragmentPickups[0];
        Object.assign(engine.player,{x:fragment.x,y:fragment.y});
        engine.collectTrackFragments(engine.player);
        const report=engine.getRaceSummary();
        assert.equal(finishGlass(race,'completed',{...report,rank:4}),null);
        assert.equal(finishGlass(race,'abandoned',report),null);
        const receipt=finishGlass(race,'completed',report);
        assert.equal(receipt?.path,path,world);
        progress=restorePane(progress,receipt);
        assert.equal(restorePane(progress,receipt),progress);
        assert.equal(glassRace(glassState(progress,world),track).earned,path);
        crossings+=2;
      }finally{engine.dispose?.();}
      for(const mode of ['extraction','hunt','last_signal','infestation']){
        const arena=createExtinctionResonance(getExtinctionArena(mode),world);
        const fps=glassFps(state,arena);
        const s=run(arena,fps);
        const order=path==='dawn'?[0,1,0]:[1,0,1];
        assert.match(circleHint(s,'fr'),/0\/3/);
        for(const [i,n] of order.entries()){
          const circle=arena.circles[n];
          visit(s,circle);s.paused=true;visit(s,circle);s.paused=false;
          assert.equal(fps.hold,1);
          s.jumpHeight=2;visit(s,circle);s.jumpHeight=0;
          assert.equal(fps.hold,0);
          for(let tick=0;tick<holdTicks-1;tick++)visit(s,circle);
          assert.equal(fps.count,i);
          assert.equal(finishGlass(fps,'victory',s),null);
          visit(s,circle);
          assert.equal(fps.count,i+1,world);
        }
        assert.match(circleHint(s,'en'),/3\/3/);
        assert.equal(finishGlass(fps,'defeat',s),null);
        const receipt=finishGlass(fps,'victory',s);
        assert.equal(receipt?.path,path,world);
        progress=restorePane(progress,receipt);
        loops++;
      }
      const updated=glassState(progress,world);
      assert.equal(updated[path],3);
      progress=restorePane(progress,{world,id:updated.id,mode:'tactics',path});
    }
    progress=JSON.parse(JSON.stringify(progress));
    for(const w of worlds)assert.equal(glassState(progress,w)[path],7);
  }
  assert.equal(loops,4200);
  assert.equal(crossings,2100);
  assert.equal(progress.completedStages,undefined);
  console.info(crossings+' physical lane crossings, '+loops+' timed relay sequences');
});

test('wrong side, lap split, opponent, other venue and non-race modes cannot forge a lane seal',()=>{
  const world=worlds[0],track=tracks[getKartUniverseTrackId(world)],id=base(world).id;
  const receipt={mode:'race',world,id,path:'dawn'};
  const partial={...profile,glassPath:'dawn',districtGlass:{[world]:{id,mask:5,dawn:7}}};
  assert.equal(restorePane(partial,receipt),partial);
  assert.equal(glassState(partial,world).dawn,0);
  const full={...partial,districtGlass:{[world]:{id,mask:7,dusk:19,dawn:-1}}};
  const state=glassState(full,world);
  assert.equal(state.dusk,0);assert.equal(state.dawn,0);
  assert.equal(restorePane(full,{...receipt,path:'dusk'}),full);
  assert.equal(restorePane(full,{...receipt,path:'invalid'}),full);
  assert.equal(restorePane(full,receipt,'fps'),full);
  assert.equal(glassRace({...state,path:null},track).path,null);
  const race=glassRace(state,track);
  for(const args of [{timeTrial:true},{rally:true},{}]){
    const e=new EngineRace(960,540,()=>{},track.id,{},null,null,{scouting:true,glass:race,...args});
    try{
      if(args.timeTrial || args.rally){assert.equal(e.glassLanes,null);continue;}
      e.countdown=0;
      driveThrough(e,0,-1,e.opponents[0]);
      assert.equal(e.glassLanes.count,0);
      driveThrough(e,0,-1);
      e.player.lap++;
      driveThrough(e,1,-1);
      assert.equal(e.glassLanes.count,0);
      e.player.lap++;
      driveThrough(e,0,1);driveThrough(e,1,-1);
      assert.equal(e.getRaceSummary().glassSeal,undefined);
      e.reset();
      assert.equal(e.glassLanes.count,0);
      e.setTrack(getKartUniverseTrackId(worlds[1]));
      assert.equal(e.glassLanes,null);
    }finally{e.dispose?.();}
  }
});
