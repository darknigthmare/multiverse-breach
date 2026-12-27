import test from 'node:test';
import assert from 'node:assert/strict';
import contracts from '../src/game/districtHunts.json' with {type:'json'};
import { DistrictHunt, huntBrief, huntPlan, huntRecord, huntReward, huntStage } from '../src/game/districtHunts.js';
import { getExtinctionArena } from '../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { callOperator, createOperator, operate, operatorReport, operatorView, tickOperator } from '../src/game/extinctionDuo.js';
import { applyExtinctionReport } from '../src/game/immersiveHubState.js';
import { EngineRace } from '../src/game/engineRace.js';
import { getKartUniverseTracks } from '../src/game/kart/kartTracks.js';
import { rivalItem, rivalPlan } from '../src/game/kart/kartRivals.js';

const worlds=Object.keys(contracts);
const nexus='Nexus de Convergence';

function runEscort(stage, assisted=false) {
  const hunt=new DistrictHunt(huntPlan(stage));
  const e={autoBattle:assisted,heroes:[{maxHp:100,currentHp:100,specialCharge:0,atb:0}],
    enemies:[],terrain:{claimed:new Set()},playSfx(){},applyHealing(){},applyDamage(){}};
  for(let phase=1;phase<=3;phase++){
    e.wave=phase;
    const boss={huntPhase:phase,maxHp:100,currentHp:100};
    e.enemies=[boss];
    hunt.beginPhase(e);
    if(!assisted){
      // Strike alone must never skip the guard or the closing echo.
      if(phase!==2){
        for(let i=0;i<stage.huntTier;i++){
          for(const k of hunt.order)assert.ok(hunt.pick(e,k));
          assert.ok(hunt.pick(e,0));
          while(hunt.rest)hunt.tick(e);
        }
        assert.equal(hunt.armor,0);
        assert.equal(hunt.hpFloor(boss),1);
        boss.currentHp=0;
        hunt.tick(e);
        assert.equal(boss.currentHp,1);
      }
      while(hunt.escortOrder||hunt.armor){
        while(hunt.rest)hunt.tick(e);
        const turn=hunt.turn;
        for(const k of hunt.order)assert.ok(hunt.pick(e,k));
        assert.equal(hunt.pick(e,0,turn),false);
        assert.ok(hunt.pick(e,hunt.escortOrder?.pad??0));
        if(hunt.step==='risk')for(const k of hunt.order)assert.ok(hunt.pick(e,k));
      }
    }else{
      for(let t=0;t<2000&&(hunt.escortOrder||hunt.armor);t++)hunt.tick(e);
    }
    assert.equal(hunt.hpFloor(boss),0);
    assert.equal(hunt.escorted,phase);
    hunt.tick(e);
  }
  return hunt.summary(stage.id);
}

test('archive escort works on both advanced tiers in all 525 districts and preserves the best manual record',()=>{
  assert.equal(worlds.length,525);
  for(const world of worlds){
    let progress={districtHunts:{[world]:{id:contracts[world],grade:'B',blocks:3}}};
    assert.equal(huntStage(world,progress,2,true),null);
    assert.equal(huntPlan(huntStage(world,progress,0,true)).escort,false);
    for(const tier of [1,2]){
      const stage=huntStage(world,progress,tier,true);
      for(const lang of ['fr','en'])assert.ok(huntBrief(huntPlan(stage),lang).every(s=>s&&!s.includes('undefined')));
      const proof=runEscort(stage);
      assert.equal(huntReward(progress,stage,'victory',{...proof,escorted:2}),progress);
      assert.equal(huntReward(progress,stage,'defeat',proof),progress);
      const old=progress;
      progress=huntReward(old,stage,'victory',proof);
      assert.equal(huntRecord(progress,world,tier)?.escort,'manual');
      const auto=runEscort(stage,true);
      assert.equal(auto.escorted,3);
      assert.equal(huntRecord(huntReward(old,stage,'victory',auto),world,tier).escort,'assisted');
      assert.equal(huntRecord(huntReward(progress,stage,'victory',auto),world,tier).escort,'manual');
      const {escorted,...standard}=proof;
      assert.equal(escorted,3);
      const replay=huntReward(progress,huntStage(world,progress,tier),'victory',standard);
      assert.equal(huntRecord(replay,world,tier).escort,'manual');
      assert.equal(huntRecord(replay,world,tier).grade,'S');
    }
  }
});

function extraction(world=nexus) {
  const arena=createExtinctionResonance(getExtinctionArena('extraction'),world);
  assert.equal(arena.universe,world);
  const state={arena,runMode:'extraction',phase:'running',t:0,hp:100,scan:0,armor:8,turret:0,
    px:1,py:2,wave:1,beaconsStabilized:0,loot:[1,2,3].map(wave=>({id:'beacon-'+wave,type:'beacon',wx:1,wy:2,wave}))};
  state.operator=createOperator(state,true);
  return state;
}
const command=(s,key)=>operate(s,key,s.operator.revision);

test('local operator calls require P1 and P2 in order on all 525 resonance maps',()=>{
  for(const world of worlds){
    const s=extraction(world);
    for(const b of s.loot){
      assert.ok(callOperator(s,b));
      assert.ok(callOperator(s,b));
      const view=operatorView(s);
      assert.equal(view.mode,'signal');
      assert.equal(view.keys.length,s.wave+1);
      for(const k of view.keys)assert.ok(command(s,k));
      assert.equal(operatorView(s).mode,'confirm');
      assert.equal(s.beaconsStabilized,s.wave-1);
      assert.equal(command(s,0),false);
      assert.equal(callOperator(s,b),false);
      b.used=true;
      s.beaconsStabilized++;
      s.wave++;
    }
    const proof=operatorReport(s);
    assert.equal(proof.synced,3);
    const report={reason:'completed',runId:'duo',mode:'extraction',result:'victory',duo:proof,rewards:{modeXp:240}};
    const progress=applyExtinctionReport({},report);
    assert.deepEqual(progress.extinctionCareer.lastReport.duo,proof);
    assert.equal(applyExtinctionReport(progress,report),progress);
  }
});

test('operator cooldown, cancelled calls, pauses and old solo runs cannot issue free support',()=>{
  const s=extraction();
  assert.equal(createOperator(s,false),null);
  assert.equal(createOperator({...s,runMode:'hunt'},true),null);
  assert.equal(callOperator({...s,operator:null},s.loot[0]),false);
  assert.equal(command(s,0),'support');
  assert.equal(s.armor,20);
  assert.equal(command(s,1),false);
  const capped={...s,armor:59,operator:createOperator(s,true)};
  assert.equal(command(capped,0),'support');
  assert.equal(capped.armor,60);
  capped.t=600;
  assert.equal(command(capped,0),false);
  assert.equal(command(capped,1),'support');
  const b=s.loot[0];
  callOperator(s,b);
  const k=operatorView(s).keys[0];
  s.paused=true;assert.equal(command(s,k),false);s.paused=false;
  assert.equal(command(s,(k+1)%3),'miss');
  assert.equal(command(s,k),false);
  s.t+=45;
  assert.equal(command(s,k),'note');
  s.px=5;
  assert.equal(tickOperator(s),true);
  assert.equal(operatorView(s).mode,'support');
  s.t=600;
  assert.equal(operate(s,0,0),false);
  assert.equal(command(s,1),'support');
  assert.equal(s.scan,240);
  s.t=1200;
  assert.equal(command(s,2),'support');
  assert.equal(s.turret,180);
  s.t=1800;s.phase='ended';
  assert.equal(command(s,0),false);
});

test('Kart rivals react to connected lanes, moving danger, traffic and projectile heading',()=>{
  const road={angle:0,x:0,y:0};
  const kart={id:'loom',laneOffset:22,speed:210,angle:0,x:0,y:22,shield:0,air:0,hitCooldown:0,item:'shield'};
  const obstacle={r:26,progress:.1,lateralBase:22,phase:0};
  const other={x:38,y:22,speed:138,routeProgress:.04,routeInitialized:true,_roadAnchor:road};
  const race={player:other,opponents:[kart],countdown:0,projectiles:[],hazardTime:Math.PI/2.2-100/210,
    track:{pathMetrics:{totalLength:1000},roadWidth:120,hazards:[obstacle]},getRouteProgress:()=>0};
  kart.rivalPlan=rivalPlan(race,kart,road,0);
  assert.ok(kart.rivalPlan.danger && kart.rivalPlan.target<0);
  assert.ok(rivalItem(race,kart,0,0));
  kart.item='boost';
  assert.equal(rivalItem(race,kart,0,0),false);
  obstacle.progress=.55;
  kart.rivalPlan=rivalPlan(race,kart,road,0);
  assert.ok(!kart.rivalPlan.danger&&kart.rivalPlan.target<0);
  other.finished=true;
  assert.equal(rivalPlan(race,kart,road,0).target,22);
  assert.equal(rivalItem(race,kart,0,1.5),false);
  assert.equal(rivalItem(race,kart,0,.2),true);
  kart.item='shield';
  race.projectiles.push({x:-85,y:22,vx:-400,vy:0,ownerId:'player'});
  assert.equal(rivalItem(race,kart,0,0),false);
  race.projectiles[0].vx=400;
  assert.equal(rivalItem(race,kart,0,0),true);
});

test('all three rivals finish under normal checkpoint, item and hazard rules',t=>{
  globalThis.Image=class {complete=false;naturalWidth=0;};
  let seed=123456;
  t.mock.method(Math,'random',()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296));
  const tracks=process.env.KART_RIVALS_ALL==='1'?Object.keys(getKartUniverseTracks()):['nexus_archive_loop'];
  let arrivals=0;
  for(const id of tracks){
    const race=new EngineRace(960,540,()=>{},id);
    assert.equal(race.track.id,id);
    // Keep the observer on the grid, even when a circuit places a boost
    // under the start. Holding both pedals brakes without engaging reverse.
    race.setInput({up:true,down:true});
    for(let i=0;i<9000&&!race.opponents.every(k=>k.finished);i++)race.update(1/60);
    assert.equal(race.opponents.length,3);
    for(const k of race.opponents){
      assert.ok(k.finished&&k.lap===race.track.laps,id+' · '+k.id);
      arrivals++;
    }
    assert.equal(race.player.lap,0);
  }
  t.diagnostic(arrivals+' AI finishes over '+tracks.length+' tracks');
});
