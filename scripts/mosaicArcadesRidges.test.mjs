import test from 'node:test';
import assert from 'node:assert/strict';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { arcadePlan,transactArcade,laneSummary } from '../src/game/mosaicArcades.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { laneRecord,lanesFor } from '../src/game/mosaicLanes.js';
import { tramLine } from '../src/game/mosaicLaneTransit.js';
import { districts } from './fixtures/mosaicDistricts.mjs';
import { route } from './fixtures/mosaicLaneRoute.mjs';
import { filterCityAtlas, getCityAtlasIndex } from '../src/game/mosaicCityAtlas.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { observations } from '../src/game/horizonSurvey.js';
import { ridgeWorks } from '../src/game/mosaicRidgeStories.js';
import {
  ridgeStart,ridgePlan,ridgeReplay,ridgeRoute,ridgeStep,ridgeSignal,ridgePar,
  ridgeX,ridgeY,ridgeBlocked,ridgeSteps,checkedRidge,previousRidgeTerraces
} from '../src/game/mosaicRidges.js';

const worlds=Object.keys(interiorPlans);
const plans=world=>lanesFor(arcadePlan(interiorFor(world)));

test('All 525 elevated walks stay connected with every gate closed, both colours and all local monuments',t=>{
  const paths=new Set(),tiles=new Set(),originals=new Set(),turns=[];
  let steps=0,stops=0,gates=0,bridgesUsed=0;
  for(const world of worlds){
    const p=ridgePlan(world),start=ridgeStart(p),path=ridgeRoute(p,start);
    assert.ok(path&&path.length<ridgeSteps,world);
    if(!p.view.room)originals.add(p.view.key);
    turns.push(path.length);
    paths.add(path);tiles.add(p.floor.join(''));
    assert.equal(ridgePar(p),path.length);
    assert.equal(new Set(p.sites.map(s=>s.phase)).size,2);
    assert.ok(p.bridges.length>=4);
    assert.equal(new Set([...p.levers,p.initial,...p.sites.map(s=>s.at)]).size,p.sites.length+4);
    const reached=new Set([p.initial]);
    for(const a of reached)for(let k=0;k<4;k++){
      const b=p.neighbours[a*4+k];
      if(b<0)continue;
      assert.equal(p.neighbours[b*4+(k+2)%4],a);
      assert.equal(Math.abs(ridgeX(a)-ridgeX(b))+Math.abs(ridgeY(a)-ridgeY(b)),1);
      assert.ok(Math.abs(p.height[a]-p.height[b])<=1);
      if(!p.gates[b])reached.add(b);
    }
    assert.equal(reached.size,p.tiles.length-p.bridges.length,world);
    assert.equal(p.tiles.length,p.ground.filter(a=>p.floor[a]!==5).length);
    steps+=p.tiles.length;
    for(const a of p.bridges){
      const site=p.sites[p.gates[a]-1],off={...start,phase:1-site.phase};
      assert.equal(ridgeBlocked(p,off,a),true);
      assert.equal(ridgeRoute(p,off,a),null);
      assert.equal(ridgeBlocked(p,{...off,lit:site.bit},a),false);
      assert.ok(ridgeRoute(p,{...start,phase:site.phase},a));
      gates++;
    }
    for(const site of p.sites){
      assert.ok(site.name[0]&&site.name[1]);
      assert.equal(p.floor[site.centre],5);
      assert.ok(reached.has(site.at));
      const wrong={...start,phase:1-site.phase,at:site.at};
      assert.equal(ridgeSignal(p,wrong),'wrong');
      assert.equal(ridgeStep(p,wrong,'E'),null);
      stops++;
    }
    let s=start;
    for(const c of path){
      assert.equal(s.finish,false);
      s=ridgeStep(p,s,c);
      assert.ok(s&&p.floor[s.at]<5&&!ridgeBlocked(p,s,s.at));
      if(p.gates[s.at])bridgesUsed++;
    }
    assert.equal(s.finish,true);
    assert.equal(s.lit,p.full);
    assert.equal(s.at,p.initial);
    assert.deepEqual(ridgeReplay(p,path),s);
    assert.equal(ridgeStep(p,s,'E'),null);
    assert.equal(ridgeReplay(p,path+'E'),null);
    assert.deepEqual(ridgeReplay(p,'EE'),start);
  }
  assert.deepEqual([...originals].sort(),Object.keys(ridgeWorks).filter(k=>ridgeWorks[k][1]).sort());
  assert.equal(tiles.size,525);assert.equal(paths.size,525);assert.equal(stops,1588);
  assert.ok(bridgesUsed>525);
  t.diagnostic(JSON.stringify({gates,bridgesUsed,steps,stops,min:Math.min(...turns),max:Math.max(...turns)}));
});

test('all relief surveys preserve former approaches, signal colours, level changes and route lengths',()=>{
  let cells=0,steps=0,revised=0,sum=0;
  const heights=new Set(),machines=new Set(),keys=new Set();
  for(const world of worlds){
    const p=ridgePlan(world),chart=ridgeWorks[p.view.key];
    keys.add(p.view.key);
    assert.ok(chart,world);
    assert.equal(chart[0].length,p.sites.length,world);
    const previous=previousRidgeTerraces(p.sites.map(s=>s.prop),p.seed);
    for(const s of p.sites){
      const k=s.index,[x,y,h,colour,kind]=chart[0][k];
      assert.deepEqual([x,y,h,colour],[ridgeX(s.centre),ridgeY(s.centre),s.h,s.phase]);
      assert.ok(h>=1&&h<=6&&Number.isInteger(h));
      assert.equal(p.height[s.centre],h);
      assert.equal(p.height[s.at],h);
      assert.match(kind,/^[agvhprbmfl]$/);
      machines.add(kind);
      if(p.view.room){
        const [u,v,z,phase]=previous[k];
        assert.deepEqual([x,y,colour],[u,v,phase],world);
        if(h!==z)revised++;
      }
    }
    const pixels=new Set();
    heights.add(p.height.join(''));
    for(const a of p.tiles){
      cells++;
      const x=ridgeX(a),y=ridgeY(a);
      pixels.add([32*(x-y),16*(x+y)-10*p.height[a]].join());
      for(let d=0;d<4;d++){
        const b=p.neighbours[a*4+d];
        if(a<b&&p.height[a]!==p.height[b]){
          assert.equal(Math.abs(p.height[a]-p.height[b]),1,world);
          steps++;
        }
      }
    }
    assert.equal(pixels.size,p.tiles.length,world);
    sum+=ridgePar(p);
  }
  assert.deepEqual([...keys].sort(),Object.keys(ridgeWorks).sort());
  assert.equal(heights.size,525);
  assert.equal(machines.size,10);
  assert.equal(cells,283548);
  assert.equal(steps,115321);
  assert.equal(revised,1258);
  assert.equal(sum,54940);
});

test('Hikes require both real visits. A restart, later return, lookout and shuttle keep the shortest dispatch',()=>{
  for(const world of worlds){
    const p=ridgePlan(world),plan=plans(world),room=interiorFor(world),id=getUniverseHubId(world);
    const moves=ridgeRoute(p,ridgeStart(p));
    const input={world,wing:0,type:'hikeLane',done:3,resume:'',moves};
    const dispatch=(state,extra={})=>transactArcade(state,id,room,0,{...input,...extra});
    const one=route(plan,0,1),two=route(plan,1,2);
    const initial={tokens:22,cityLanes:{[id]:{world,runs:[one,two]}}};
    const read=progress=>laneRecord(plan,progress.cityLanes[id]);
    for(const runs of [[],[one],[one,one],[two]]) {
      const bad={cityLanes:{[id]:{world,runs,hike:{best:moves}}}};
      assert.equal(read(bad).hike,undefined);
      assert.equal(dispatch(bad),null);
    }
    for(const bad of [{moves:[moves]},{moves:moves+'R'},{done:2},{world:''},{wing:1},
      {moves:0},{moves:null},{moves:'Q'},{moves:'E'.repeat(ridgeSteps)},{resume:'E'}]){
      assert.equal(dispatch(initial,bad),null);
    }
    const resume=moves.slice(0,Math.floor(moves.length/2));
    const partial=dispatch(initial,{moves:resume});
    assert.deepEqual(read(partial).hike,{best:'',walk:resume});
    assert.equal(dispatch(partial),null);
    const slower=dispatch(partial,{moves:'EE'+moves,resume});
    assert.deepEqual(read(slower).hike,{best:'EE'+moves,walk:''});
    const service=tramLine(plan).trips[0].code;
    const tram=dispatch(slower,{service,type:'operateLane'});
    const {x,y}=observations(world)[0];
    const seen=dispatch(tram,{type:'observeLane',index:0,point:[x,y]});
    assert.equal(read(seen).hike.best,'EE'+moves);
    const gold=dispatch(seen);
    const kept=dispatch(gold,{moves:'EE'+moves});
    const parked=dispatch(kept,{moves:resume});
    assert.equal(laneSummary(parked,id,room,'fr').hiking,true);
    const clear=dispatch(parked,{moves:'',resume});
    const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(clear)));
    assert.equal(saved.tokens,22);
    assert.deepEqual(read(saved).observations,[[x,y]]);
    assert.equal(read(saved).service,service);
    assert.deepEqual(read(saved).hike,{best:moves,walk:''});
    assert.equal(laneSummary(saved,id,room,'fr').shortest,true);
    assert.equal(initial.cityLanes[id].hike,undefined);
    assert.equal(checkedRidge(world,{best:resume,walk:moves}),null);
  }
});

test('A lane filter distinguishes unfinished, resumable, improvable and gold walks on the atlas',()=>{
  const roster=['Thalassa Mnémique','Neon Requiem','Yomi no Kage','Meridian Clockwork','Aevum Fracture'];
  const list=roster.map(world=>districts.find(d=>d.universe===world));
  const cityLanes=Object.fromEntries(list.map(({id,universe:world},k)=>{
    const plan=plans(world),p=ridgePlan(world),moves=ridgeRoute(p,ridgeStart(p));
    const runs=k===4?[]:[route(plan,0,2),route(plan,2,1)];
    const hike=[undefined,{walk:moves.slice(0,-1)},{best:'EE'+moves},{best:moves},{best:moves}][k];
    return [id,{world,runs,hike}];
  }));
  const index=getCityAtlasIndex(list,{cityLanes},'fr');
  for(const [k,filter] of ['openHikes','resumeHikes','shorterHikes','bestHikes'].entries()){
    assert.deepEqual(filterCityAtlas(index,{filter}).map(d=>d.district.universe),[roster[k]]);
  }
});
