import test from 'node:test';
import assert from 'node:assert/strict';
import { registerData } from './bibleCite/registerData.js';
import { glassPlate,registerPlan } from './bibleCite/registerArt.js';
import { courtGlass } from '../src/game/mosaicCourtGlass.js';
import { ridgePlan } from '../src/game/mosaicRidges.js';
import { watchPlan } from '../src/game/watch/round.js';

function inside(svg){
  return svg.slice(svg.indexOf('</title>')+8,svg.indexOf('</svg>'));
}

test('the 525 records preserve the glass mask, current terraces, shuttle and timing controls',t=>{
  const {rows,summary}=registerData();
  const names=new Set(),places=new Set(),grids=new Set();
  let lamps=0,swing=0,pins=0,steps=0,rounds=0;
  let clearance=Infinity;
  assert.equal(summary.glassPairs,137550);
  assert.equal(summary.minNewDistance,3);
  assert.equal(summary.couriers,552911);
  for(const row of rows){
    const {name,walk,lower,upper,lanes,course}=row;
    places.add(name);names.add(row.motif);
    for(const floor of [lower,upper])grids.add(floor.grid.replace(/[^.]/g,'#'));
    assert.equal(lower.sites.length,3);
    assert.equal(upper.sites.length,3);
    swing+=lower.pivots.length;
    const open=registerPlan(row,'hall',-1,0),later=registerPlan(row,'hall',-1,3);
    assert.ok(open!==later,name);
    const pieces=['lead','panes','light'].map(k=>inside(glassPlate(row,k)));
    assert.equal(inside(glassPlate(row)),pieces.join(''));
    const marks=courtGlass(name);
    let count=0;
    for(const bits of marks)for(let bit=0;bit<9;bit++)count+=bits>>bit&1;
    lamps+=count;
    assert.equal(pieces[0].split('<rect ').length-1,count);
    assert.equal(lanes.order.join('').split('').sort().join(''),'0123456');
    assert.equal(lanes.path[0],lanes.stops[0][0]);
    assert.equal(lanes.path[0],lanes.path.at(-1));
    for(let i=1;i<lanes.path.length;i++){
      assert.ok([1,23].includes(Math.abs(lanes.path[i]-lanes.path[i-1])));
      assert.ok('.12'.includes(lanes.grid[lanes.path[i]]));
    }
    const grid=walk.grid.replace(/_(\d+);/g,(_run,n)=>'.'.repeat(Number(n)));
    const ground=ridgePlan(name),plan=watchPlan(name);
    assert.equal(grid.length,ground.floor.length);
    assert.equal(walk.round,plan.par);
    assert.deepEqual(walk.posts.map(p=>p.at),plan.posts.map(p=>p.at));
    steps+=walk.steps;
    rounds+=plan.par;
    for(let i=0;i<grid.length;i++){
      const expected=ground.gates[i]?'*':ground.floor[i]===0?'.':
        (1+ground.height[i]+7*(ground.floor[i]-1)).toString(36);
      assert.equal(grid[i],expected,name);
    }
    const [x,y]=course.points[0];
    for(const p of course.sectors)clearance=Math.min(clearance,Math.hypot(p.x-x,p.y-y-91));
    for(const [key,n] of [['lane',11],['hall',4],['floor',4],['walk',walk.posts.length+1],['kart',10]]){
      const svg=registerPlan(row,key,1);
      assert.ok(!/NaN|undefined|<script|\son[a-z]+=/.test(svg));
      assert.equal(svg.split('<text ').length-1,n);
      pins+=n;
    }
  }
  assert.equal(names.size,525);assert.equal(places.size,525);assert.equal(grids.size,1050);
  assert.equal(lamps,18324);assert.equal(swing,2075);
  assert.ok(clearance>54);
  t.diagnostic(JSON.stringify({pins,steps,rounds,clearance}));
});
