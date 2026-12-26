import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { districtMissions, suturePlan, sutureBrief, sutureOpponents } from '../src/game/districtRpgMissions.js';
import { getInstalledDlcUniverseKeys } from '../src/game/dlcInstallation.js';
import { districtRpgSite } from '../src/game/districtRpgSites.js';
import { originalRpgSite } from '../src/game/originalRpgSites.js';
import { nexusSite } from '../src/game/rpgNexusTerrain.js';
import { OC_CAMPAIGN_MISSIONS } from '../src/game/ocCampaign.js';
import { isUniverseCombatMission } from '../src/game/missions/universeMissionCategory.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';

const missions=districtMissions(getInstalledDlcUniverseKeys());
let server,EngineRpg,expanded;
before(async()=>{
  server=await createServer({appType:'custom',logLevel:'silent',server:{middlewareMode:true}});
  ({EngineRpg}=await server.ssrLoadModule('/src/game/engineRpg.js'));
  const {getExpandedStages}=await server.ssrLoadModule('/src/game/expandedUniverses.js');
  expanded=getExpandedStages();
});
after(async()=>{await server.close();});

function launch(stage,results=[]){
  const party=['Anchor','Scout','Scribe'].map((id,i)=>({
    id,name:id,universe:'Nexus de Convergence',
    stats:{hp:150,atk:26,def:5,spd:11+i},
    simple:{name:'Pulse',type:'bullet',dmg:1},
    secondary:{name:'Arc',type:'bullet',dmg:1.55,cd:3}
  }));
  return new EngineRpg(800,420,party,sutureOpponents(suturePlan(stage),'en'),
    {add(){}},()=>{},value=>results.push(value),stage);
}

test('the 286 fixed IDs fill only the gaps in the initial campaign catalogues',()=>{
  const existing=[...expanded,...OC_CAMPAIGN_MISSIONS].filter(stage=>!stage.districtSuture);
  const old=existing.filter(s=>nexusSite(s)||originalRpgSite(s)||districtRpgSite(s));
  assert.equal(old.length,383);
  const worlds=new Set(old.map(s=>s.universe));
  assert.equal(worlds.size,239);
  assert.deepEqual(expanded.filter(s=>s.districtSuture),missions);
  assert.equal(missions.length,286);
  const keys=new Set(existing.map(s=>String(s.id)));
  for(const s of missions){
    assert.ok(!worlds.has(s.universe)&&!keys.has(String(s.id)));
    assert.ok(!s.originalContent && !s.nonCombatTrial && isUniverseCombatMission(s));
    assert.equal(s.countsTowardCampaign,false);
    const plan=suturePlan(s);
    assert.ok(plan.site===districtRpgSite(s));
    assert.equal(suturePlan({...s,mode:'Smash'}),null);
    assert.equal(suturePlan({...s,id:12}),null);
    assert.equal(suturePlan({...s,nonCombat:true}),null);
    assert.deepEqual(districtMissions([s.universe]),[s]);
    for(const lang of ['fr','en']){
      const brief=sutureBrief(plan,lang);
      assert.equal(brief.length,3);
      assert.ok(brief.every(text=>text.length>10&&!text.includes('undefined')));
    }
    worlds.add(s.universe);
    keys.add(String(s.id));
  }
  assert.deepEqual(worlds,new Set(Object.keys(interiorPlans)));
  assert.deepEqual(districtMissions([]),[]);
});

test('both waves, orders, gold link, core weakening, cleanup and single victory receipt in all missions',t=>{
  let ticks=0;
  for(const stage of missions){
    const results=[];
    const e=launch(stage,results);
    try{
      assert.ok(e.enemies.every(x=>Number.isInteger(x.sutureShard)&&x.name.startsWith('Shard')));
      assert.equal(e.terrain.site.universe,stage.universe);
      assert.equal(e.maxWaves,2);
      for(const h of e.heroes.slice(0,2)){
        h.atb=100;
        assert.ok(e.beginTargeting(h,'simple'));
        assert.ok(e.selectTerrain(e.terrain.next??e.suture.target));
        assert.ok(e.confirmTargeting());
      }
      assert.equal(e.terrain.linked,true);
      e.autoBattle=true;
      for(let j=0;j<3200&&!results.length;j++){
        const w=e.wave;
        e.update();ticks++;
        if(w===1&&e.wave===2){
          assert.equal(e.enemies.length,1);
          const core=e.enemies[0];
          assert.equal(e.terrain.claimed.size,0);
          assert.equal(core.currentHp,core.maxHp-Math.floor(core.maxHp*.25));
          assert.ok(e.suture.fractured);
        }
      }
      assert.equal(e.wave,2,stage.universe);
      assert.deepEqual(results,['victory'],stage.universe);
      e.update();
      assert.equal(results.length,1);
    }finally{e.dispose();}
  }
  t.diagnostic(missions.length+' missions, '+ticks+' live engine frames');
});

test('all nine pulses affect their intended gauges, guard, healing or cooldown',()=>{
  const exercised=new Set();
  for(const s of missions){
    const plan=suturePlan(s);
    const mode=plan.site.mode;
    if(exercised.has(mode))continue;
    exercised.add(mode);
    const e=launch(s);
    try{
      e.heroes.forEach((h,i)=>{h.atb=60+i;h.specialCharge=50;h.cooldown=120;});
      e.enemies.forEach(x=>{x.atb=0;x.currentHp=20;});
      e.suture.ticks=1;
      e.suture.tick(e);
      assert.equal(e.suture.missed,1);
      const h=e.heroes[0],x=e.enemies[0];
      if(mode==='defense') assert.deepEqual([x.rpgGuardReduce,x.rpgGuardTicks],[.35,180]);
      if(mode==='freight') assert.equal(h.specialCharge,38);
      if(mode==='stealth') assert.equal(h.atb,44);
      if(mode==='ascent') assert.equal(x.specialCharge,35);
      if(mode==='duel') assert.equal(e.enemies.find(a=>a.atb===100).spd,Math.max(...e.enemies.map(a=>a.spd)));
      if(mode==='signal') assert.equal(x.atb,24);
      if(mode==='surge') assert.ok(x.currentHp>20);
      if(mode==='outage') assert.equal(h.cooldown,180);
      if(mode==='glide') assert.equal(e.heroes[2].atb,30);
      const k=e.suture.target;
      e.terrain.commit(e,h,k);
      h.specialCharge=20;
      e.suture.ticks=1;
      e.suture.tick(e);
      assert.deepEqual([e.suture.missed,e.suture.blocked,h.specialCharge],[1,1,32]);
      for(let j=0;j<600;j++)e.suture.tick(e);
      assert.equal(e.suture.remaining,0);
      assert.equal(e.suture.blocked,1);
    }finally{e.dispose();}
  }
  assert.equal(exercised.size,9);
});

test('targeting wait and pause preserve the deadline, a missed link leaves the core intact',()=>{
  const e=launch(missions[0]);
  try{
    const h=e.heroes[0],deadline=e.suture.ticks;
    e.paused=true;e.update();e.paused=false;
    h.atb=100;
    assert.ok(e.beginTargeting(h,'simple'));
    e.update();
    assert.equal(e.suture.ticks,deadline);
    e.cancelTargeting();
    e.update();
    assert.equal(e.suture.ticks,deadline-1);
    e.terrain.commit(e,h,0);
    e.terrain.commit(e,h,3-e.terrain.next);
    e.enemies.forEach(x=>{x.currentHp=0;});
    e.update();
    assert.equal(e.wave,2);
    assert.equal(e.suture.fractured,false);
    assert.equal(e.enemies[0].currentHp,e.enemies[0].maxHp);
    assert.equal(e.suture.ticks,deadline);
    assert.equal(e.terrain.claimed.size,0);
  }finally{e.dispose();}
});
