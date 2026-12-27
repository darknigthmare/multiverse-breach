import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { arcadePlan, arcadeStep, arcadeRecord, enterArcade, transactArcade, arcLimit } from '../src/game/mosaicArcades.js';
import { arcadeStation, departureIn } from '../src/game/mosaicArcadesStation.js';
import { scenicPlan, canSwitch, lastSpan, lineProgress, carFor } from '../src/game/mosaicArcadesLine.js';
import { districtSeal, lineCanopy } from '../src/game/mosaicArcadesSign.js';
import { cabNames } from '../src/game/mosaicArcadesLineArt.js';
import { counterOutfit } from '../src/game/mosaicCounter.js';
import { worksiteFilter } from '../src/game/mosaicCityAtlas.js';
import { allLensPath, arcadeStationRoute } from './fixtures/arcadeStationRoute.mjs';

const worlds=Object.keys(interiorPlans);

test('All 6 scenic routes in each district respect the timetable and reach the intended dock via three lenses',t=>{
  const unique=new Set();
  let rides=0;
  for(const world of worlds){
    const plan=arcadePlan(interiorFor(world)),{stops}=arcadeStation(plan);
    for(const start of stops)for(const dest of stops){
      const base={...enterArcade(plan,0),at:start.dock,level:'platform',ticket:true};
      const key=String(dest.k+4);
      const closed={...base,ticket:false};
      assert.equal(arcadeStep(plan,closed,key),closed);
      for(let turn=0;turn<8;turn++){
        const s={...base,turn};
        assert.equal(!!arcadeStep(plan,s,key).cab,dest!==start && !departureIn(start,s));
      }
      if(start===dest)continue;
      let s=arcadeStep(plan,{...base,beam:true},key);
      const route=scenicPlan(plan,start.k,dest.k);
      assert.equal(s.cab.route,route);
      unique.add(JSON.stringify(route.track));
      const path=allLensPath(s.cab);
      assert.equal(path?.length,lastSpan,world);
      for(const move of path){
        const blocked=['U','R','D'].find(k=>!canSwitch(s.cab,k));
        if(blocked)assert.equal(arcadeStep(plan,s,blocked),s);
        assert.equal(arcadeStep(plan,s,'1'),s);
        assert.equal(arcadeStep(plan,s,'N'),s);
        s=arcadeStep(plan,s,move);
      }
      assert.equal(s.at,dest.dock);
      assert.equal(s.stop,dest.k);
      assert.equal(s.cab,null);
      assert.equal(s.turn,lastSpan+1);
      assert.ok(s.scenic);
      rides++;
    }
  }
  t.diagnostic(rides+' scenic arrivals, '+unique.size+' distinct sequences of barriers and lenses');
  assert.equal(rides,3150);
  assert.equal(unique.size,rides);
});

test('Switch reversal releases the lens, abort returns to the departure, wrong lane cannot claim a perfect ride',()=>{
  const plan=arcadePlan(interiorFor('Neon Requiem'));
  const start={...enterArcade(plan,0),at:arcadeStation(plan).stops[0].dock,level:'platform',ticket:true,beam:true};
  const boarding=arcadeStep(plan,start,'5');
  assert.equal(arcadeStep(plan,boarding,'L'),boarding);
  const journey=allLensPath(boarding.cab);
  const play=(initial,moves)=>[...moves].reduce((s,k)=>arcadeStep(plan,s,k),initial);
  const first=play(boarding,journey.slice(0,3));
  assert.equal(lineProgress(first.cab).lenses,1);
  const previous=arcadeStep(plan,first,'L');
  assert.equal(lineProgress(previous.cab).lenses,0);
  const cancelled=arcadeStep(plan,previous,'C');
  assert.equal(cancelled.at,start.at);
  assert.equal(cancelled.stop,undefined);
  assert.equal(cancelled.turn,6);
  assert.equal(cancelled.cab,null);
  assert.equal(arcadeStep(plan,{...previous,turn:arcLimit},'C').turn,arcLimit);
  const wrong=['U','R','D'].filter(k=>k!==journey[2] && canSwitch(previous.cab,k))
    .map(k=>arcadeStep(plan,previous,k)).find(s=>allLensPath(s.cab));
  assert.ok(wrong);
  const done=play(wrong,allLensPath(wrong.cab));
  assert.equal(done.scenic,false);
  assert.equal(done.stop,1);
});

test('Gold, repairs and panoramic driving in both directions fit the turn budget with and without rooftop beacon',t=>{
  for(const beacon of [false,true]){
    const lengths=[];
    for(const world of worlds){
      const room=interiorFor(world),id=getUniverseHubId(world),plan=arcadePlan(room);
      for(const wing of [0,1]){
        const {moves}=arcadeStationRoute(plan,wing,beacon,true);
        const saved=transactArcade({},id,room,wing,{type:'crossArcade',world,wing,moves});
        const receipt=arcadeRecord(saved,id,room,wing);
        assert.equal(receipt?.scenic,moves.length,world);
        assert.equal(receipt.station,moves.length);
        assert.equal(receipt.gold,moves.length);
        assert.equal(Boolean(receipt.beacon),beacon);
        lengths.push(moves.length);
      }
    }
    t.diagnostic(lengths.length+' deliveries, rooftop '+beacon+' · '+Math.min(...lengths)+'–'+Math.max(...lengths)+' turns');
  }
});

test('An ordinary shuttle, a fabricated receipt or an unfinished delivery cannot grant the lenses',()=>{
  const world='The Crownless Sea',id=getUniverseHubId(world),room=interiorFor(world),plan=arcadePlan(room);
  const submit=(progress,moves)=>transactArcade(progress,id,room,0,{world,wing:0,type:'crossArcade',moves});
  const plain=arcadeStationRoute(plan,0).moves;
  const {moves,milestones}=arcadeStationRoute(plan,0,false,true);
  assert.equal(submit({},moves.slice(0,milestones.ride)),null);
  const base=submit({},plain);
  assert.ok(!arcadeRecord(base,id,room,0).scenic);
  const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(submit(submit(base,moves),plain))));
  const entry=saved.cityArcades[id][0];
  const matches=key=>worksiteFilter(key)({passage:arcadeRecord(saved,id,room,0)});
  assert.equal(entry.scenic,moves);
  assert.equal(entry.station,plain);
  assert.equal(counterOutfit(saved).pennant.scenic,true);
  assert.ok(matches('driven'));assert.ok(!matches('scenic'));
  entry.scenic=plain;
  assert.equal(counterOutfit(saved).pennant.scenic,false);
  assert.ok(matches('scenic'));assert.ok(!matches('driven'));
});

test('Each arch carries a distinct local relief and shares its vehicle with the panoramic line',t=>{
  const reliefs=new Set(),biomes=new Set(),cars=new Set();
  for(const world of worlds){
    const plan=arcadePlan(interiorFor(world)),seal=districtSeal(world);
    assert.equal(seal.kind,carFor(plan));
    assert.equal(cabNames[seal.kind].length,2);
    assert.equal(seal.nodes.length,5);
    reliefs.add(JSON.stringify(seal.nodes));
    cars.add(seal.kind);biomes.add(plan.biome);
    for(const wing of [0,1]){
      const ctx={fillRect(x,y,w,h){
        assert.ok(x>=-52 && x+w<=53 && y>=-116 && y+h<=-50,world+' · '+[x,y,w,h]);
        assert.ok(this.fillStyle && w>0 && h>0);
      }};
      lineCanopy(ctx,seal,wing);
    }
  }
  assert.equal(reliefs.size,worlds.length);
  assert.equal(cars.size,9);
  assert.equal(biomes.size,24);
  t.diagnostic(reliefs.size+' reliefs on '+(worlds.length*2)+' arches · '+biomes.size+' biomes · '+cars.size+' vehicles');
});
