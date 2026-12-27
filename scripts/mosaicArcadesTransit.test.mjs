import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { arcadePlan,transactArcade,laneSummary } from '../src/game/mosaicArcades.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { laneRecord,lanesFor,laneWidth,laneX,laneY } from '../src/game/mosaicLanes.js';
import { laneWorks } from '../src/game/mosaicLanesStories.js';
import { serviceRun,serviceScore,tramLine,tramStep } from '../src/game/mosaicLaneTransit.js';
import { rideFrame,streetPoint } from '../src/game/mosaicTramScene.js';
import { transitStory,lastRuns } from '../src/game/mosaicLaneTransitStories.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { route } from './fixtures/mosaicLaneRoute.mjs';
import { filterCityAtlas, getCityAtlasIndex } from '../src/game/mosaicCityAtlas.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { observations } from '../src/game/horizonSurvey.js';

const worlds=Object.keys(interiorPlans);
const plans=world=>lanesFor(arcadePlan(interiorFor(world)));

test('All 525 timetables follow public streets, cross both restored bridges and carry at most two parties', t=>{
  const paths=new Set(),answers=new Set(),vehicles=new Set(),regions=new Set(),totals=[];
  let longest=0;
  assert.deepEqual(Object.keys(lastRuns).sort(),Object.keys(laneWorks).sort());
  for(const world of worlds){
    const plan=plans(world);
    const line=tramLine(plan),story=transitStory(plan);
    assert.equal(tramLine(plan),line);
    vehicles.add(story.car);
    regions.add(plan.biome);
    assert.equal(story.passengers.length,3);
    for(const text of [story.name,story.coda,...story.passengers,...line.stops.map(s=>s.label)])
      assert.ok(text[0] && text[1],world);
    assert.equal(line.stops.length,7);
    assert.equal(new Set(line.stops.map(s=>s.at)).size,7);
    for(const station of line.stops){
      assert.equal(line.tiles[station.at],'.',world);
      if(!station.id)continue;
      const end=line.stops[station.other];
      assert.equal(end.other,station.id);
      assert.notEqual(station.pickup,end.pickup);
      assert.equal(station.pair,end.pair);
      assert.notEqual(laneY(station.at)<9,laneY(end.at)<9);
    }
    assert.equal(line.trips.length,54,world);
    assert.equal(new Set(line.trips.map(x=>x.code)).size,54);
    totals.push(line.target);
    answers.add(line.trips[0].code);
    paths.add(serviceRun(line,line.trips[0].code).path.join(','));
    for(const {code,cost} of line.trips) {
      const trip=serviceRun(line,code);
      assert.equal(cost,trip.path.length-1);
      assert.equal(trip.closed,true);
      assert.equal(trip.optimal,line.target===cost);
      assert.ok(cost>=line.target);
      assert.equal(trip.visits.length,7);
      assert.equal(trip.path[0],plan.start);
      assert.equal(trip.path.at(-1),plan.start);
      let load=0, mask=0;
      for(const {stop,onboard,distance} of trip.visits) {
        assert.equal(stop.at,trip.path[distance]);
        if(stop.id)load+=stop.pickup?1:-1;
        assert.ok(load>=0 && load<=2);
        assert.equal(onboard.length,load);
      }
      assert.equal(load,0);
      for(let j=1;j<trip.path.length;j++) {
        const a=trip.path[j-1],b=trip.path[j],tile=line.tiles[b];
        assert.equal(Math.abs(laneX(a)-laneX(b))+Math.abs(laneY(a)-laneY(b)),1);
        assert.ok('.12'.includes(tile));
        if(tile!=='.') {
          mask|=Number(tile);
          assert.equal(b-a,laneWidth*line.direction[tile]);
          assert.equal(tramStep(line,b,a),false);
        }
      }
      assert.equal(mask,3);
      longest=Math.max(longest,cost);
    }
    let code='';
    while(code.length<6) {
      const trip=serviceRun(line,code);
      assert.ok(trip.next.includes(trip.hint));
      assert.equal(trip.bound,line.target);
      code+=trip.hint;
    }
    assert.equal(serviceScore(plan,code),line.target);
    const start=serviceRun(line,'');
    assert.equal(start.next.length,3);
    assert.equal(serviceRun(line,start.next.join('')),null);
  }
  t.diagnostic(JSON.stringify({lines:totals.length,uniqueFastestPaths:paths.size,answers:answers.size,
    min:Math.min(...totals),max:Math.max(...totals),longest}));
  assert.equal(vehicles.size,8);
  assert.equal(regions.size,24);
  assert.equal(totals.length,525);
});

test('A schedule requires the real two deliveries and keeps the best distance, observations and purse',()=>{
  for(const world of worlds){
    const plan=plans(world),room=interiorFor(world),id=getUniverseHubId(world),line=tramLine(plan);
    const input={world,wing:0,type:'operateLane',done:3,service:line.trips[0].code};
    const dispatch=(state,extra={})=>transactArcade(state,id,room,0,{...input,...extra});
    const one=route(plan,0,1),two=route(plan,1,2);
    const initial={tokens:22,cityLanes:{[id]:{world,runs:[one,two]}}};
    const read=progress=>laneRecord(plan,progress.cityLanes[id]);
    for(const runs of [[],[one],[one,one],[two]]) {
      const state={cityLanes:{[id]:{world,runs,service:input.service}}};
      assert.equal(read(state).service,undefined);
      assert.equal(dispatch(state),null);
    }
    for(const service of [undefined,['123456'],123456,'12345','111111','1234567','12A456','',
      line.trips[0].code.split('').reverse().join('')]){
      assert.equal(dispatch(initial,{service}),null);
      assert.equal(laneRecord(plan,{...initial.cityLanes[id],service}).service,undefined);
    }
    for(const extra of [{done:1},{world:'unknown'},{wing:1}])assert.equal(dispatch(initial,extra),null);
    const slow=line.trips.at(-1);
    assert.ok(slow.cost>line.target);
    const opened=dispatch(initial,{service:slow.code});
    assert.equal(read(opened).service,slow.code);
    const {x,y}=observations(world)[0];
    const seen=dispatch(opened,{type:'observeLane',index:0,point:[x,y]});
    assert.equal(read(seen).service,slow.code);
    const best=dispatch(seen,{cost:0});
    const kept=dispatch(best,{service:slow.code});
    const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(kept)));
    assert.equal(saved.tokens,22);
    assert.deepEqual(read(saved).observations,[[x,y]]);
    assert.equal(read(saved).service,input.service);
    const summary=laneSummary(saved,id,room,'fr');
    assert.equal(summary.service,line.target);
    assert.equal(summary.optimal,true);
    assert.equal(initial.cityLanes[id].service,undefined);
  }
});

test('Ready, improvable and optimal shuttle lines are mutually exclusive in the city atlas',()=>{
  const roster=['Thalassa Mnémique','Neon Requiem','Yomi no Kage','Meridian Clockwork'];
  const list=roster.map(world=>districts.find(d=>d.universe===world));
  const cityLanes=Object.fromEntries(list.map(({id,universe:world},k)=>{
    const plan=plans(world),line=tramLine(plan);
    const runs=k===3?[]:[route(plan,0,2),route(plan,2,1)];
    const service=[undefined,line.trips.at(-1).code,line.trips[0].code,line.trips[0].code][k];
    return [id,{world,runs,service}];
  }));
  const index=getCityAtlasIndex(list,{cityLanes},'fr');
  for(const [k,filter] of ['openLines','shorterLines','bestLines'].entries()){
    assert.deepEqual(filterCityAtlas(index,{filter}).map(d=>d.district.universe),[roster[k]]);
  }
});

test('The car stops at all six platforms in order, then returns to the depot on both clocks',()=>{
  const directions=new Set();
  for(const world of worlds){
    const plan=plans(world),line=tramLine(plan),run=serviceRun(line,line.trips[0].code);
    const start=rideFrame(run,0),end=rideFrame(run,Infinity);
    assert.deepEqual([start.x,start.y],streetPoint(plan.start));
    assert.deepEqual([start.x,start.y],[end.x,end.y]);
    assert.deepEqual(end.onboard,[]);
    const visited=new Set();
    let frame;
    for(let time=0;time<=20000;time+=140){
      frame=rideFrame(run,time);
      directions.add(frame.heading);
      if(frame.atStop){
        assert.deepEqual([frame.x,frame.y],streetPoint(frame.next.at));
        assert.deepEqual(frame.onboard,run.visits[frame.passed-1].onboard);
        visited.add(frame.next.id);
      }
      if(frame.done)break;
    }
    assert.equal(Array.from(visited).join(''),line.trips[0].code);
    assert.deepEqual(frame,end);
  }
  assert.equal(directions.size,4);
});
