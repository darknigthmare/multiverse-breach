import {before,after,test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './fixtures/ssrTestServer.mjs';
import {interiorPlans} from '../src/game/mosaicInteriorPlans.js';
import {getUniverseHubId} from '../src/game/mosaicHubId.js';
import {huntPlan,huntStage,huntBrief,huntReward,huntRecord,huntTier,huntCompanion,toggleCompanion} from '../src/game/districtHunts.js';
import {watchPlan,transactWatch} from '../src/game/watchCampaign.js';
import {watchTrial} from './fixtures/watchTrial.mjs';
import {descentRoute} from './fixtures/descentRoute.mjs';
import {sanctumRoute} from './fixtures/sanctumRoute.mjs';
import {transactCounter} from '../src/game/mosaicCounter.js';
const worlds=Object.keys(interiorPlans);
let server,EngineRpg,existing;
before(async()=>{
  server=await createServer({appType:'custom',logLevel:'silent',server:{middlewareMode:true}});
  ({EngineRpg}=await server.ssrLoadModule('/src/game/engineRpg.js'));
  existing=new Set((await server.ssrLoadModule('/src/game/expandedUniverses.js')).getExpandedStages().map(s=>s.id));
});
after(async()=>{await server.close();});
function launch(stage,log=[]){
  const party=['Anchor','Scout','Scribe'].map((id,i)=>({
    id,name:id,universe:'Nexus de Convergence',stats:{hp:150,atk:26,def:5,spd:11+i},
    simple:{name:'Pulse',type:'bullet',dmg:1},secondary:{name:'Arc',type:'bullet',dmg:1.55,cd:3}
  }));
  return new EngineRpg(800,420,party,{huntLanguage:'en'},{add(){}},()=>{},(...x)=>log.push(x),stage);
}
test('525 distinct hunts, three transformations, real commands and one portable companion per win',t=>{
  const ids=new Set(),modes=new Set();
  let frames=0,parries=0,progress={untouched:3};
  for(const world of worlds){
    const s=huntStage(world),plan=huntPlan(s);
    assert.ok(!existing.has(s.id));
    assert.ok(huntBrief(plan,'fr').every(a=>a.length && !a.includes('undefined')));
    assert.equal(huntPlan({...s,id:12}),null);
    assert.equal(huntPlan({...s,nonCombat:true}),null);
    assert.equal(huntPlan({...s,customBattle:{}}),null);
    ids.add(s.id);modes.add(plan.site.mode);
    const log=[],e=launch(s,log);
    let wave=0;
    try{
      e.autoBattle=true;
      for(let j=0;j<3900&&!log.length;j++){
        if(e.wave!==wave){
          wave++;
          assert.equal(e.wave,wave);
          assert.equal(e.enemies[0].huntPhase,wave);
          assert.equal(e.enemies[0].name,plan.creature[1]);
          assert.equal(e.hunt.order.length,wave);
          for(const k of e.hunt.order)assert.ok(e.hunt.pick(e,k));
          assert.ok(!e.hunt.pick(e,1));
        }
        e.update();frames++;
      }
      assert.equal(wave,3,world);
      e.update();
      assert.equal(log.length,1,world);
      const [result,data]=log[0];
      assert.equal(result,'victory',world);
      assert.equal(data.stars,3);
      assert.equal(data.misses,0);
      parries+=data.blocks;
      progress=huntReward(progress,s,result,data);
      assert.equal(huntRecord(progress,world).blocks,data.blocks);
      assert.equal(huntCompanion(toggleCompanion({...progress,huntCompanion:null},world,worlds),worlds).universe,world);
    }finally{e.dispose();}
  }
  assert.equal(ids.size,525);assert.equal(modes.size,9);
  assert.equal(progress.untouched,3);
  assert.equal(Object.keys(progress.districtHunts).length,525);
  t.diagnostic(frames+' live frames, '+parries+' parries');
});
test('input, timeouts, attack consequences, frozen targeting, automation, disposal',()=>{
  const exercised=new Set();
  for(const world of worlds){
    const s=huntStage(world),plan=huntPlan(s),kind=plan.site.mode;
    if(exercised.has(kind))continue;
    exercised.add(kind);
    const log=[],e=launch(s,log);
    try{
      const h=e.hunt,c=h.order[0],x=e.enemies[0],a=h.prey;
      const duration=h.ticks;
      e.paused=true;
      assert.equal(h.pick(e,c),false);
      e.update();e.paused=false;
      a.atb=100;
      assert.ok(e.beginTargeting(a,'simple'));
      e.update();
      assert.equal(h.pick(e,c),false);
      assert.equal(h.ticks,duration);
      e.cancelTargeting();
      for(const actor of e.heroes){actor.specialCharge=50;actor.cooldown=120;actor.atb=60;}
      x.atb=10;x.currentHp=20;
      h.ticks=1;h.tick(e);
      assert.equal(h.misses,1);
      assert.ok(a.currentHp<a.maxHp);
      if(kind==='defense')assert.equal(x.rpgGuardTicks,180);
      if(kind==='surge')assert.ok(x.currentHp>20);
      if(kind==='glide')assert.equal(a.atb,42);
      if(kind==='duel')assert.ok(h.second.currentHp<h.second.maxHp);
      if(kind==='signal')assert.equal(x.specialCharge,100);
      if(kind==='stealth')assert.equal(a.atb,15);
      if(kind==='freight')assert.ok(a.specialCharge<50);
      if(kind==='ascent')assert.equal(x.atb,75);
      if(kind==='outage')assert.equal(a.cooldown,240);
      const previous=h.turn;
      for(let j=0;j<150;j++)h.tick(e);
      assert.equal(h.pick(e,c,previous),false);
      assert.ok(h.pick(e,(h.order[0]+1)%3));
      assert.equal(h.misses,2);
      e.autoBattle=true;
      for(let j=0;j<3900&&!log.length;j++)e.update();
      assert.equal(log[0]?.[0],'victory');
      assert.ok(h.assisted);
    }finally{e.dispose();}
    assert.equal(e.hunt.pick(e,2),false);
  }
  assert.equal(exercised.size,9);
});
test('the local vault and guild support a hunt without consuming their records',()=>{
  const world='Halo',p=watchPlan(world),id=getUniverseHubId(world),room=p.room;
  let city={};
  for(const [type,route] of [['clearDepths',descentRoute],['sealSanctum',sanctumRoute]])
    city=transactCounter(city,id,room,{type,proof:{world,moves:route(room)}});
  const profile=transactWatch({mosaicCharacterMissions:city,districtWatch:{Halo:{best:[9,10],owned:[0]}}},world,[world],
    {type:'qualify',slot:0,orders:watchTrial(p,0)});
  assert.deepEqual(huntStage('Aliens',profile).huntSupport,{crest:false,mastery:false});
  const s=huntStage(world,profile);
  assert.deepEqual(s.huntSupport,{crest:true,mastery:true});
  const e=launch(s),base=launch(huntStage(world));
  try{
    assert.equal(e.hunt.duration,base.hunt.duration+60);
    assert.ok(e.hunt.pick(e,(e.hunt.order[0]+1)%3));
    assert.equal(e.hunt.result,'ward');
    assert.equal(e.hunt.ward,false);
    assert.equal(e.hunt.prey.currentHp,e.hunt.prey.maxHp);
  }finally{e.dispose();base.dispose();}
});
test('invalid outcomes, weaker records and reduced profiles never replace ownership or auto-equip a second time',()=>{
  const s=huntStage('Halo');
  const data={mode:'Hunt',id:s.id,phase:3,blocks:4,stars:3,misses:0};
  const p=huntReward({},s,'victory',data);
  assert.equal(huntRecord(p,'Halo').grade,'S');
  assert.equal(huntReward(p,s,'quit',data),p);
  assert.equal(huntReward(p,s,'victory',{...data,phase:2}),p);
  assert.equal(huntReward(p,huntStage('Aliens'),'victory',data),p);
  assert.equal(huntCompanion(p,[]),null);
  assert.equal(toggleCompanion(p,'Halo',[]),p);
  assert.equal(toggleCompanion(p,'Aliens',worlds),p);
  const none=toggleCompanion(p,'Halo',worlds);
  const replay=huntReward(JSON.parse(JSON.stringify(none)),s,'victory',{...data,stars:0});
  assert.equal(huntRecord(replay,'Halo').grade,'S');
  assert.equal(huntCompanion(replay,worlds),null);
});

test('the companion indicates the closest unvisited lookout without awarding a stamp',async()=>{
  const {companionBearing}=await import('../src/game/huntArt.js');
  const player={x:3,y:7};
  const atlas={views:[{x:12,y:14},{x:0,y:8},{x:2,y:7,seen:true}]};
  const original=structuredClone(atlas);
  assert.equal(companionBearing(player,atlas),atlas.views[1]);
  assert.deepEqual(atlas,original);
  atlas.views[1].seen=true;
  assert.equal(companionBearing(player,atlas),atlas.views[0]);
  atlas.views[0].seen=true;
  assert.equal(companionBearing(player,atlas),null);
});

function localWin(world){
  const stage=huntStage(world);
  return huntReward({},stage,'victory',{mode:'Hunt',id:stage.id,phase:3,blocks:4,stars:2,misses:1});
}
function captureSignal(e,index){
  const h=e.hunt;
  assert.equal(h.step,'trace');
  const turn=h.turn;
  for(const k of h.order)assert.equal(h.pick(e,k),true);
  assert.equal(h.step,'choice');
  assert.equal(h.pick(e,index,turn),false);
  assert.ok(h.pick(e,index));
}
function advancedReceipt(world,tier){
  return {mode:'Hunt',id:huntStage(world).id,tier,time:1200,phase:3,stars:3,seals:tier*3,
    blocks:3,breaks:0,rallies:0,risks:3,assisted:false,misses:0};
}

test('Veteran and Nightmare clear three armored phases in all 525 districts',t=>{
  let frames=0,wins=0;
  const patterns=new Set(),attacks=new Set();
  for(const world of worlds){
    let profile=localWin(world);
    for(const tier of [1,2]){
      const stage=huntStage(world,profile,tier),log=[];
      const e=launch(stage,log);
      try{
        const h=e.hunt;
        // Real attack damage from the party runs alongside manual high-risk
        // counters. Every form must lose its seals before its HP can hit zero.
        e.autoBattle=true;
        const phases=new Set();
        for(let j=0;j<3200&&!log.length;j++){
          if(h.active(e)){
            if(!phases.has(e.wave) && e.wave===2){
              const {profile}=e.getActionContext(e.enemies[0],'secondary','enemy');
              attacks.add(profile.name);
              assert.equal(e.getEnemyIntent().abilityName,profile.name);
            }
            if(!phases.has(e.wave) && e.wave===3)assert.equal(e.enemies[0].specialCharge,100);
            phases.add(e.wave);
            assert.equal(h.order.length,e.wave+tier);
            if(tier===2 && e.wave===3){
              const sequence=h.order.map(k=>h.order.indexOf(k)).join('');
              patterns.add(sequence);
            }
            captureSignal(e,2);
            assert.equal(h.step,'risk');
            assert.equal(h.order.length,tier+1);
            for(const k of h.order)assert.ok(h.pick(e,k));
            assert.equal(h.result,'risk');
            assert.equal(h.armor,0);
          }
          e.update();frames++;
        }
        assert.equal(phases.size,3,world);
        assert.equal(log.length,1,world);
        const [result,data]=log[0];
        assert.equal(result,'victory',world);
        assert.equal(data.tier,tier);
        assert.equal(data.seals,tier*3);
        assert.equal(data.stars,3);
        assert.equal(data.misses,0);
        assert.equal(data.assisted,false);
        profile=huntReward(profile,stage,result,data);
        assert.equal(huntTier(profile,world),tier);
        assert.equal(huntRecord(profile,world,tier).grade,'S');
        assert.equal(huntRecord(profile,world,tier).time,data.time);
        assert.equal(huntRecord(profile,world).grade,'A');
        assert.equal(profile.huntCompanion,world);
        wins++;
      }finally{e.dispose();}
    }
  }
  assert.equal(wins,1050);
  assert.equal(patterns.size,9);
  assert.equal(attacks.size,9);
  t.diagnostic(frames+' live ticks for '+wins+' advanced victories, nine phase-three motifs');
});

test('the nine rally effects and HP gates use the current form, target and domain',()=>{
  const exercised=new Set();
  for(const world of worlds){
    const base=localWin(world);
    const profile=huntReward(base,huntStage(world,base,1),'victory',advancedReceipt(world,1));
    const s=huntStage(world,profile,2);
    const kind=huntPlan(s).site.mode;
    if(exercised.has(kind))continue;
    exercised.add(kind);
    const e=launch(s);
    try{
      const h=e.hunt,b=e.enemies[0];
      const half=Math.ceil(b.maxHp*.5);
      assert.equal(h.hpFloor(b),half);
      assert.equal(h.hpFloor(e.heroes[0]),0);
      e.applyDamage(e.heroes[0],b,99999);
      assert.equal(b.currentHp,half);
      b.currentHp=half+1;
      assert.equal(e.applyEncounterDamage(b,7777,{directDamage:true}),true);
      assert.equal(b.currentHp,half);
      const actor=e.heroes[0];
      actor.atb=100;
      assert.ok(e.beginTargeting(actor,'simple'));
      assert.equal(e.getTargetingState().estimates[0]?.blockedByHuntSeal,true);
      e.cancelTargeting();
      b.currentHp=0;b.state='dead';
      e.update();
      assert.equal(b.state,'idle');
      assert.equal(b.currentHp,half);
      assert.equal(e.wave,1);
      const party=e.heroes;
      for(const [j,hero] of party.entries()){
        hero.atb=10+j;
        hero.specialCharge=20+j;
        hero.currentHp=25+j*10;
        hero.cooldown=95;
      }
      b.specialCharge=100;
      captureSignal(e,1);
      assert.equal(h.rallies,1);
      assert.equal(h.seals,1);
      assert.equal(h.hpFloor(b),Math.ceil(b.maxHp*.25));
      assert.equal(b.currentHp,half);
      assert.ok(party.every(hero=>hero.currentHp>=43));
      if(kind==='defense')assert.equal(e.terrain.shield,45);
      if(kind==='surge')assert.equal(party[0].currentHp,73);
      if(kind==='glide')assert.equal(party[0].atb,35);
      if(kind==='duel')assert.equal(h.second.rpgGuardTicks,180);
      if(kind==='signal')assert.equal(b.specialCharge,0);
      if(kind==='stealth')assert.ok(h.prey.atb>=60);
      if(kind==='freight')assert.equal(party[0].specialCharge,55);
      if(kind==='ascent')assert.equal(e.enemyGlobalRecovery,120);
      if(kind==='outage')assert.equal(party[0].cooldown,0);
      while(h.rest)h.tick(e);
      captureSignal(e,0);
      assert.equal(h.breaks,1);
      assert.equal(h.hpFloor(b),0);
      assert.ok(b.currentHp<half);
    }finally{e.dispose();}
  }
  assert.equal(exercised.size,9);
});

test('failed echo, frozen choice, assisted clear and campaign save separation',()=>{
  const world='Halo',base=localWin(world),stage=huntStage(world,base,1);
  const e=launch(stage);
  try{
    const h=e.hunt;
    for(const k of h.order)h.pick(e,k);
    assert.equal(h.step,'choice');
    const duration=h.ticks;
    e.paused=true;h.tick(e);
    assert.equal(h.ticks,duration);
    assert.equal(h.pick(e,1),false);
    e.paused=false;
    const turn=h.turn;
    assert.ok(h.pick(e,2));
    assert.equal(h.pick(e,0,turn),false);
    assert.ok(h.pick(e,(h.order[0]+1)%3));
    assert.equal(h.misses,1);
    assert.equal(h.seals,0);
    assert.equal(h.armor,1);
    while(h.rest)h.tick(e);
    for(const k of h.order)h.pick(e,k);
    h.ticks=1;h.tick(e);
    assert.equal(h.misses,2);
  }finally{e.dispose();}
  const log=[],auto=launch(stage,log);
  try{
    auto.autoBattle=true;
    for(let i=0;i<5600&&!log.length;i++)auto.update();
    assert.equal(log[0]?.[0],'victory');
    const receipt=log[0][1];
    assert.equal(receipt.assisted,true);
    assert.equal(huntRecord(huntReward(base,stage,'victory',receipt),world,1).grade,'A');
  }finally{auto.dispose();}
});

test('difficulty unlocks, locked summary rejection, records and old saves survive a round trip',async()=>{
  const {sanitizeSaveCore}=await import('../src/game/saveValidation.js');
  const world='Halo',base=localWin(world);
  assert.equal(huntTier({},world),-1);
  assert.equal(huntTier(base,world),0);
  assert.equal(huntStage(world,{},1),null);
  assert.equal(huntStage(world,base,2),null);
  assert.equal(huntStage(world,base,3),null);
  const stage=huntStage(world,base,1),receipt=advancedReceipt(world,1);
  for(const corrupt of [{tier:2},{tier:0},{time:0},{seals:0},{blocks:1},{risks:-1},{stars:1}]){
    assert.equal(huntReward(base,stage,'victory',{...receipt,...corrupt}),base);
  }
  assert.equal(huntReward({},stage,'victory',receipt).huntChallenges,undefined);
  assert.equal(huntReward(base,stage,'defeat',receipt),base);
  const win=huntReward({...base,huntCompanion:null},stage,'victory',receipt);
  const better=huntReward(win,stage,'victory',{...receipt,time:1110,misses:2});
  const gold=huntReward(better,huntStage(world,better,2),'victory',advancedReceipt(world,2));
  const saved=sanitizeSaveCore(JSON.parse(JSON.stringify({activityProgress:gold,completedStages:[42]})));
  assert.deepEqual(saved.completedStages,[42]);
  const p=saved.activityProgress;
  assert.equal(huntTier(p,world),2);
  assert.equal(huntRecord(p,world,1).time,1110);
  assert.equal(huntRecord(p,world,1).grade,'S');
  assert.equal(huntRecord(p,world).grade,'A');
  assert.equal(p.huntCompanion,null);
  assert.equal(huntStage('Aliens',p,1),null);
  p.huntChallenges[world][1].tier=2;
  assert.equal(huntRecord(p,world,2),null);
  assert.equal(huntTier(p,world),0);
});
