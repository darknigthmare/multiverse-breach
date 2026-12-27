import test from 'node:test';
import assert from 'node:assert/strict';
import { laneCharts } from '../src/game/districtDispatch/charts.js';
import { laneWorks } from '../src/game/mosaicLanesStories.js';
import { interiorFor } from '../src/game/mosaicInterior.js';
import { arcadePlan,laneSummary,transactArcade } from '../src/game/mosaicArcades.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { canalSections } from '../src/game/mosaicQuays.js';
import { laneRecord,lanesFor,replayLane,laneTile } from '../src/game/mosaicLanes.js';
import { tramLine } from '../src/game/mosaicLaneTransit.js';
import { normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { route } from './fixtures/mosaicLaneRoute.mjs';

const worlds=Object.keys(laneCharts);

test('the seven reaches, three thresholds, musical order and incident belong to the same street',t=>{
  assert.equal(worlds.length,501);
  const plans=new Set(),titles=[new Set(),new Set()],incidents=[new Set(),new Set()];
  for(const world of [...Object.keys(laneWorks),...worlds]){
    const room=interiorFor(world),id=getUniverseHubId(world);
    const plan=lanesFor(arcadePlan(room));
    const {title,incident,banks,order,buildings}=plan;
    assert.equal(plan.world,world);
    assert.deepEqual(order.split('').sort(),['1','2','3']);
    for(let i=0;i<2;i++){
      assert.equal(laneSummary({},id,room,['fr','en'][i]).title,title[i]);
      assert.ok(!titles[i].has(title[i]),title[i]);
      assert.ok(!incidents[i].has(incident[i]),incident[i]);
      titles[i].add(title[i]);
      incidents[i].add(incident[i]);
    }
    const coords=buildings.flatMap(b=>[b.x,b.y]);
    if(world in laneCharts){
      assert.equal(plan.edition,2);
      assert.match(banks,/^[012]{7}$/);
      assert.deepEqual([coords,banks,order,title,incident],laneCharts[world]);
    }else{
      assert.equal(plan.edition,1);
      assert.match(banks,/^[012]{5}$/);
    }
    const footprint=[...coords,banks].join('/');
    assert.ok(!plans.has(footprint),world+' repeats a bank and three doors');
    plans.add(footprint);
  }
  assert.equal(plans.size,525);
  t.diagnostic(plans.size+' individually laid out streets');
});

test('restore partial deliveries and running shuttles on their actual survey, including pre-edition saves',t=>{
  let preserved=0;
  for(const world of worlds){
    const room=interiorFor(world),arcade=arcadePlan(room);
    const id=getUniverseHubId(world);
    const first=lanesFor(arcade,{world,runs:[],parked:'U'});
    const fresh=lanesFor(arcade);
    assert.notEqual(first,fresh);
    assert.equal(first.edition,1);
    const edition=2;
    const one=route(first,0,1),two=route(first,1,2),paused=one.slice(0,-1);
    const partial={world,runs:[],parked:paused};
    const resume=lanesFor(arcade,partial);
    assert.equal(resume,first);
    assert.equal(laneRecord(first,partial).parked,paused);
    const progress={tokens:23,cityLanes:{[id]:partial}};
    const deliver=(entry,done,moves,v)=>transactArcade(entry,id,room,0,
      {type:'restoreLane',world,wing:0,done,moves,edition:v});
    assert.equal(deliver(progress,0,route(fresh,0,1),edition),null);
    const restored=deliver(progress,0,one,1);
    assert.equal(restored.cityLanes[id].edition,1);
    const complete=deliver(restored,1,two,1);
    assert.equal(laneRecord(first,complete.cityLanes[id]).done,3);
    const line=tramLine(first);
    const legacy={world,runs:[one,two],service:line.trips[0].code};
    const saved=normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify({...progress,cityLanes:{[id]:legacy}})));
    assert.equal(lanesFor(arcade,saved.cityLanes[id]),first);
    const summary=laneSummary(saved,id,room,'en');
    assert.equal(summary.count,2);
    assert.equal(summary.service,line.target);
    assert.ok(summary.optimal);
    assert.equal(lanesFor(arcade,{world,runs:[],parked:'?'}),fresh);
    assert.equal(lanesFor(arcade,{world,runs:['?']}),fresh);
    const newStart=deliver({tokens:23},0,route(fresh,0,2),edition);
    assert.equal(newStart.cityLanes[id].edition,edition);
    assert.equal(lanesFor(arcade,newStart.cityLanes[id]),fresh);
    assert.equal(laneRecord(first,newStart.cityLanes[id]).done,0);
    assert.equal(laneRecord(fresh,newStart.cityLanes[id]).done,2);
    assert.equal(replayLane(first,one).finish,1);
    assert.equal(newStart.tokens,23);
    preserved++;
  }
  t.diagnostic(preserved+' first editions checked on pause, both votes and best service');
});

test('canal masonry follows every change of direction without replacing any square or bridge',()=>{
  const stepped=new Set(),tiles=new Set(['~','1','2','=']);
  let bends=0,grates=0;
  for(const world of [...Object.keys(laneWorks),...worlds]){
    const plan=lanesFor(arcadePlan(interiorFor(world)));
    const shape=plan.street.tiles.join('');
    const atlas=canalSections(plan);
    assert.equal(canalSections(plan),atlas);
    assert.equal(atlas.channel.length,21);
    for(const {x,y,tile} of atlas.channel){
      assert.ok(tiles.has(tile));
      for(const row of [y,y+1])assert.equal(plan.street.tiles[laneTile(x,row)],tile);
      for(const row of [y-1,y+2])assert.ok(!tiles.has(plan.street.tiles[laneTile(x,row)]));
    }
    for(const {a,b,jump} of atlas.bends){
      assert.equal(a.x+1,b.x);
      assert.equal(b.y-a.y,jump);
      assert.ok(jump && Math.abs(jump)<=2);
      bends++;
      if(Math.abs(jump)===2){stepped.add(world);grates++;}
    }
    assert.equal(plan.street.tiles.join(''),shape);
  }
  assert.deepEqual([bends,grates,stepped.size],[1928,48,44]);
});
