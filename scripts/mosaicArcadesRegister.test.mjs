import test from 'node:test';
import assert from 'node:assert/strict';
import { registerData } from './bibleCite/registerData.js';
import { glassPlate,registerPlan,lightFrame } from './bibleCite/registerArt.js';
import { courtGlass } from '../src/game/mosaicCourtGlass.js';
import { ridgePlan } from '../src/game/mosaicRidges.js';
import { watchPlan,watchStart,watchStep,watchTarget } from '../src/game/watch/round.js';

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

test('The register replays every lamplighter move, switch, dial click and final seal from a valid game record',t=>{
  const {rows,summary}=registerData();
  const routes=new Set(),places=new Set();
  let moves=0,calls=0,flips=0,readings=0;
  for(const row of rows){
    const w=row.lanterns,plan=watchPlan(row.name,'lanterns'),street=plan.street;
    assert.equal(w.walk.length,plan.par);
    assert.deepEqual(w.switches,plan.switches);
    assert.equal(w.steps,street.tiles.length);
    assert.equal(w.gates.length,street.bridges.length);
    for(const [a,i,h,floor] of w.gates){
      assert.equal(street.gates[a],plan.posts[i].index+1);
      assert.equal(street.height[a],h);
      assert.equal(street.floor[a],floor);
    }
    const grid=w.grid.replace(/_(\d+);/g,(_run,n)=>'.'.repeat(Number(n)));
    for(let i=0;i<grid.length;i++){
      const expected=street.gates[i]?'*':street.floor[i]===0?'.':
        (1+street.height[i]+7*(street.floor[i]-1)).toString(36);
      assert.equal(grid[i],expected,row.name);
    }
    assert.equal(grid.length,street.floor.length);
    for(const [i,p] of plan.posts.entries()){
      assert.equal(row.walk.posts[i].code,p.code);
      assert.deepEqual(row.walk.posts[i].name,p.name);
      assert.equal(w.posts[i].centre,p.centre);
      assert.equal(w.posts[i].at,p.at);
      assert.equal(w.posts[i].phase,p.phase);
      assert.equal(w.posts[i].needles.length,p.length+1);
    }
    let player=watchStart(plan),recorded=[];
    for(let i=0;i<=w.walk.length;i++){
      const frame=lightFrame(row,i),key=w.walk[i];
      for(const field of ['index','at','phase','inside','finish','dials'])assert.equal(frame[field],player[field],field);
      assert.equal(frame.next,key||'');
      assert.equal(frame.route.at(-1),watchTarget(plan,player));
      if(player.inside){
        readings++;
        assert.equal(frame.goal,plan.posts[player.index].goal);
      }
      if(!key)break;
      const next=watchStep(plan,player,key);
      assert.ok(next,row.name);
      if(next.phase!==player.phase)flips++;
      if(!player.inside&&key==='E'){
        const j=w.switches.indexOf(player.at);
        recorded.push([i,j>=0?'ABC'[j]:next.finish?'D':String(player.index+1)]);
        calls++;
      }
      moves++;
      player=next;
    }
    assert.equal(player.finish,true);
    assert.deepEqual(w.calls,recorded);
    const start=registerPlan(row,'lanterns'),end=registerPlan(row,'lanterns',-1,w.walk.length);
    assert.notEqual(start,end);
    assert.equal(start.split('<text ').length-1,plan.posts.length+4);
    assert.ok(!/NaN|undefined|<script|\son[a-z]+=/.test(start+end));
    routes.add(w.walk);places.add(w.grid);
  }
  assert.equal(places.size,525);
  assert.equal(routes.size,525);
  assert.equal(moves,67349);
  assert.equal(flips,945);
  assert.equal(moves,summary.actions);
  t.diagnostic(JSON.stringify({moves,calls,flips,readings}));
});
