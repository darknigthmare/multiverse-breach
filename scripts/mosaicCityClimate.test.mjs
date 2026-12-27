import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { cityClock, cityPhases, cityTime, localClimate, localConditions, ticksPerMinute, waitForShift } from '../src/game/mosaicCityClimate.js';
import { getMosaicCityLayout,getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { isMosaicPositionBlocked,isMosaicSegmentClear,advanceMosaicPlayer,getMosaicSceneObstacles } from '../src/game/mosaicCityRuntime.js';
import { residentSchedule,residentStep } from '../src/game/mosaicResidentSchedule.js';
import { mosaicResidentArrivals } from '../src/game/mosaicStreetResidents.js';
import { scenicStops } from '../src/game/mosaicLocalMap.js';
import { weatherPatrol } from '../src/game/mosaicWeatherPatrol.js';
import { startDistrictTrial,stepDistrictTrial,interactDistrictTrial } from '../src/game/mosaicDistrictTrials.js';

const worlds=districts.filter(d=>d.universe);
const district=name=>worlds.find(d=>d.universe===name);
function streets(d,open=false){
  const layout=getMosaicCityLayout(d,{cityRelays:{[d.id]:{A:open,B:open}}});
  return {layout,obstacles:[...getMosaicLayoutObstacles(layout),...getMosaicSceneObstacles(d,d.zones)]};
}

test('the City clock follows active ticks through portals and waits only outside runs',()=>{
  const state={t:0};
  const home=district('Naruto'),deck=district('Halo');
  assert.equal(cityClock(state,districts[0]),null);
  const a=state.climate=cityClock(state,home);
  assert.equal(cityTime(a.minute),'07:15');
  assert.equal(cityClock(state,home),a);
  state.t+=ticksPerMinute*1440;
  const b=cityClock(state,deck);
  assert.equal(b.day,2);
  assert.equal(b.minute,a.minute);
  for(const key of ['relayRun','flowRun','trialRun']){
    assert.equal(waitForShift({...state,[key]:{}},deck),false);
  }
  for(const phase of [1,2,3,0]){
    assert.equal(waitForShift(state,deck),true);
    assert.equal(state.climate.phase,phase);
    assert.equal(cityTime(state.climate.minute),cityTime(cityPhases[phase].at));
    assert.equal(cityClock(state,home).minute,state.climate.minute);
  }
  assert.equal(state.climate.day,3);
  assert.equal(state.t,1440*ticksPerMinute);
});

test('each local forecast matches the next two-hour window, independent of language',t=>{
  const biomes=new Set(),families=new Set(),skies=new Set();
  for(const d of worlds){
    const conditions=new Set();
    biomes.add(d.place.biome);
    for(let i=0;i<24;i++){
      const c=localClimate(d,i*120+119);
      assert.equal(c.forecast,localClimate(d,c.absolute+1).weather);
      assert.ok(localConditions[c.weather].every(Boolean));
      if(['orbital','lab','manor','arena','stage','cavern','underwater','foundry','dream','board'].includes(c.profile.family)){
        assert.ok(!['rain','snow','ice','salt'].includes(c.weather),d.universe+' '+c.weather);
      }
      conditions.add(c.weather);
      families.add(c.profile.family);
      skies.add(c.weather);
    }
    assert.ok(conditions.size>=3,d.universe);
  }
  assert.deepEqual([...skies].sort(),Object.keys(localConditions).sort());
  assert.equal(localClimate(district('BioShock'),0).profile.family,'underwater');
  assert.equal(localClimate(district('Halo'),0).profile.family,'orbital');
  assert.equal(localClimate(district('Pingu'),0).profile.family,'frost');
  t.diagnostic(worlds.length+' districts, '+biomes.size+' biomes, '+families.size+' climates, '+skies.size+' conditions');
});

test('residents walk the existing paths, wait for a meeting and return to their own address',t=>{
  let trips=0,steps=0;
  for(const d of worlds){
    const name=d.universe;
    const {layout,obstacles}=streets(d);
    const hero=HEROES_DB.find(entry=>entry.universe===name);
    assert.ok(hero,name);
    const [spot]=mosaicResidentArrivals({district:d,layout,residents:[hero],zones:d.zones,obstacles});
    const npc={...spot,baseX:spot.x,baseY:spot.y,hero};
    const state={npcs:[npc],player:{x:-100,y:-100},t:0};
    for(const minute of [425,710,1130,1360]){
      state.climate=localClimate(d,minute);
      const schedule=residentSchedule(npc,layout,state.climate);
      assert.equal(schedule.stop.id==='home',minute===1360);
      assert.ok(schedule.stop.en && schedule.stop.fr && schedule.next.en && schedule.next.fr,name);

      assert.equal(residentStep(npc,state,layout,d,d.zones,obstacles,0),npc);
      state.pendingInteraction={type:'npc',id:hero.id};
      assert.equal(residentStep(npc,state,layout,d,d.zones,obstacles,50),npc);
      state.pendingInteraction=null;
      for(let n=0;n<2300;n++){
        state.t+=3;
        const p=residentStep(npc,state,layout,d,d.zones,obstacles,50);
        assert.ok(!isMosaicPositionBlocked(p,obstacles) && isMosaicSegmentClear(npc,p,obstacles),name);
        assert.ok(Math.hypot(p.x-npc.x,p.y-npc.y)<=3.5);
        Object.assign(npc,p);
        steps++;
        if(npc.trip?.index===npc.trip?.points.length && npc.trip)break;
      }
      assert.ok(npc.trip && npc.trip.index===npc.trip.points.length,name+' '+minute);
      trips++;
    }
    assert.ok(Math.hypot(npc.x-spot.x,npc.y-spot.y)<.02,name);
  }
  t.diagnostic(trips+' walks and '+steps+' collision checks');
});

test('mixed weather patrols can finish on both sides of each gate and retain earlier seals',t=>{
  let tours=0,visits=0;
  for(const d of worlds)for(const open of [false,true]){
    const {layout,obstacles}=streets(d,open);
    const stops=scenicStops(d,layout,obstacles,open?'fr':'en');
    const visited=new Set();
    for(let slot=0;slot<12;slot++){
      const c=localClimate(d,slot*120);
      const patrol=weatherPatrol(d,stops,c);
      assert.ok(patrol,d.universe);
      assert.ok(patrol.points.some(p=>p.hold) && patrol.points.some(p=>p.interact));
      assert.equal(new Set(patrol.points.map(p=>p.id)).size,3);
      if(visited.has(c.phase))continue;
      visited.add(c.phase);
      const marker=1<<((patrol.variant+1)%3);
      const progress={streetEvents:{[d.id]:marker},districtTrials:{[d.id]:{complete:true,bestTurns:19}}};
      const state={player:{...d.spawn},obstacles,keys:{},npcs:[]};
      let run=startDistrictTrial(patrol,d.id,progress),saved,steps=0;
      while(run){
        const index=run.next,p=patrol.points[index];
        state.destination=p;
        visits++;
        do {
          assert.ok(++steps<3300,d.universe+' '+p.id);
          const from={...state.player};
          advanceMosaicPlayer(state,d,50);
          let outcome=stepDistrictTrial(run,progress,{districtId:d.id,elapsedMs:50,from,to:state.player,obstacles});
          if(!state.destination && p.interact){
            outcome=interactDistrictTrial(outcome?.run||run,progress,d.id,state.player,obstacles)||outcome;
          }
          if(outcome){
            run=outcome.run;
            if(outcome.progress)saved=outcome.progress;
          }
        }while(run && run.next===index);
      }
      assert.equal(saved.streetEvents[d.id],marker|(1<<patrol.variant));
      assert.deepEqual(saved.districtTrials,progress.districtTrials);
      tours++;
    }
    assert.equal(visited.size,4);
  }
  t.diagnostic(tours+' outings, '+visits+' physical stops');
});

test('neighbours yield to each other, to a player in conversation range and to a requested meeting',()=>{
  const d=district('Halo');
  const residents=HEROES_DB.filter(h=>h.universe===d.universe).slice(0,8);
  const {layout,obstacles}=streets(d);
  const arrivals=mosaicResidentArrivals({district:d,layout,residents,zones:d.zones,obstacles});
  const npcs=arrivals.map((p,i)=>({...p,hero:residents[i],baseX:p.x,baseY:p.y}));
  assert.ok(npcs.length>=3);
  const state={npcs,t:0,climate:localClimate(d,700),player:{x:npcs[0].x+34,y:npcs[0].y},
    pendingInteraction:{type:'npc',id:npcs[1].hero.id}};
  for(let n=0;n<550;n++){
    state.t+=3;
    for(const npc of npcs){
      const p=residentStep(npc,state,layout,d,d.zones,obstacles,50);
      assert.ok(npcs.every(o=>o===npc || Math.hypot(o.x-p.x,o.y-p.y)>=62));
      assert.ok(isMosaicSegmentClear(npc,p,obstacles));
      Object.assign(npc,p);
    }
  }
  for(const npc of npcs.slice(0,2))assert.equal(Math.hypot(npc.x-npc.baseX,npc.y-npc.baseY),0);
  assert.ok(npcs.slice(2).some(npc=>Math.hypot(npc.x-npc.baseX,npc.y-npc.baseY)>200));
});

test('every atmospheric layer uses finite coordinates and remains still under reduced motion',async()=>{
  const {drawCitySky}=await import('../src/game/mosaicWeatherArt.js');
  const d=district('Pingu'),base=localClimate(d,1300);
  const {layout}=streets(d);
  function paint(weather,time,still,enabled=true){
    const ops=[];
    const ctx={canvas:{width:520,height:320},save(){ops.push('save');},restore(){ops.push('restore');}};
    for(const method of ['beginPath','moveTo','lineTo','fill','stroke','ellipse','arc','fillRect','createLinearGradient','createRadialGradient']){
      ctx[method]=(...args)=>{
        assert.ok(args.every(Number.isFinite),method);
        ops.push([method,...args]);
        return {addColorStop(at,color){ops.push([at,color]);}};
      };
    }
    drawCitySky(ctx,{...base,weather},{x:350,y:550},layout,time,still,enabled);
    assert.deepEqual([ops[0],ops.at(-1)],['save','restore']);
    return ops;
  }
  for(const weather of Object.keys(localConditions)){
    assert.deepEqual(paint(weather,0,true),paint(weather,30,true),weather);
    paint(weather,30,false);
    assert.deepEqual(paint(weather,30,false,false),paint('clear',0,true,false),weather);
  }
  assert.notDeepEqual(paint('rain',2,false),paint('rain',8,false));
});
