import {before,after,test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './fixtures/ssrTestServer.mjs';
import {interiorPlans} from '../src/game/mosaicInteriorPlans.js';
import {getUniverseHubId} from '../src/game/mosaicHubId.js';
import {huntPlan,huntStage,huntBrief,huntReward,huntRecord,huntCompanion,toggleCompanion} from '../src/game/districtHunts.js';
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
