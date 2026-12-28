import test from 'node:test';
import assert from 'node:assert/strict';
import { registerData } from './bibleCite/registerData.js';
import { glassPlate,registerPlan,lightFrame } from './bibleCite/registerArt.js';
import { approachPoint } from './bibleCite/registerArenaArt.js';
import { getExtinctionArena,hasExtinctionWalkPath,advanceExtinctionPlayer } from '../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { quarterPlan } from '../src/game/extinctionWard/plan.js';
import { briefingStride } from '../src/game/extinctionWard/footpaths.js';
import { benchFrame } from './bibleCite/registerBenchArt.js';
import { craftName } from '../src/game/watch/shopFloor.js';
import { mismatch,glassPieces,restoredGlass } from '../src/game/watch/glassPieces.js';
import { glassGuide,glassStart,glassStep,glassAction } from '../src/game/watch/glassTour.js';
import { roomFrame,dialFrame } from './bibleCite/registerRoomArt.js';
import { roomPlan } from '../src/game/watch/roomPlans.js';
import { tourStart,tourStep } from '../src/game/watch/roomTour.js';
import { watchNeedles } from '../src/game/watch/round.js';
import { courtGlass } from '../src/game/mosaicCourtGlass.js';
import { ridgePlan } from '../src/game/mosaicRidges.js';
import { watchPlan,watchStart,watchStep,watchTarget } from '../src/game/watch/round.js';

let catalogue;
const register=()=>catalogue??=registerData();

function inside(svg){
  return svg.slice(svg.indexOf('</title>')+8,svg.indexOf('</svg>'));
}

test('the 525 records preserve the glass mask, current terraces, shuttle and timing controls',t=>{
  const {rows,summary}=register();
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
  const {rows,summary}=register();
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

test('The workshop register mirrors each stop, raised aisle and coupled adjustment in the playable room',t=>{
  const {rows,summary}=register();
  let rooms=0,stamps=0,actions=0,settings=0,tiles=0;
  for(const row of rows){
    const plan=watchPlan(row.name);
    for(const [j,w] of row.rooms.entries()){
      const post=plan.posts[w.post];
      const room=roomPlan(plan,post);
      assert.equal(post.index+1,j+1);assert.equal(j+1,w.lot);
      assert.equal(w.grid,room.map);
      assert.deepEqual(w.stops,room.stops);
      tiles+=room.tiles.length;
      const start=registerPlan(row,'rooms',-1,0,w.lot,0);
      const end=registerPlan(row,'rooms',3,w.walk.length,w.lot,w.dials.length);
      for(const chart of [start,end]){
        assert.ok(chart.includes('id="atelier-'+(j+1)+'"'));
        assert.ok(chart.includes('id="axe-3"')&&chart.includes('id="vitrines"'));
        const geometry=chart.replace(/aria-label="[^"]*"/g,'').replace(/<title>[^<]*<\/title>/g,'');
        assert.doesNotMatch(geometry,/undefined|NaN|Infinity|<script/);
      }
      assert.notEqual(start,end);
      let s=tourStart(room);
      for(const [i,key] of Array.from(w.walk).entries()){
        const before=roomFrame(w,i);
        assert.equal(before.at,s.at);
        assert.equal(before.lit,s.lit);
        assert.equal(before.next,key);
        assert.equal(before.done,false);
        const turn=w.calls.find(([n])=>n===i);
        if(key==='E'){
          assert.deepEqual(before.route,[s.at]);
          assert.equal(before.target,turn[1]);
          assert.equal(before.target,s.at===room.start?3:room.nearby[s.at]);
          stamps++;
        }else assert.equal(turn,undefined);
        s=tourStep(room,s,key);
        if(key!=='E')assert.equal(s.at,before.route[1]);
        actions++;
      }
      assert.equal(s.finish,true);
      assert.equal(roomFrame(w,100).done,true);
      let entry={at:post.at,index:w.post,inside:true,dials:post.start};
      for(const [i,key] of Array.from(w.dials).entries()){
        const step=dialFrame(w,i);
        assert.deepEqual(step.current,watchNeedles(entry.dials));
        assert.deepEqual(step.goal,watchNeedles(post.goal));
        assert.equal(step.key,key);
        entry=watchStep(plan,entry,step.key);
        assert.deepEqual(step.current.map((v,k)=>(v+step.changes[k])&3),watchNeedles(entry.dials));
        settings++;
      }
      assert.equal(entry.dials,post.goal);
      assert.deepEqual(dialFrame(w,100).current,watchNeedles(post.goal));
      rooms++;
    }
  }
  assert.equal(rooms,summary.workshops);
  assert.equal(tiles,summary.cells);
  assert.equal(actions,summary.inspections);
  assert.equal(stamps,rooms+summary.displays);
  assert.equal(settings,summary.clicks);
  t.diagnostic(JSON.stringify({rooms,tiles,actions,stamps,settings}));
});

test('All four FPS fields draw their own district and 8,400 paths walk to each target with the player controller',t=>{
  const {rows,summary}=register();
  let total=0,samples=0,gates=0,pads=0,steps=0,least=Infinity,longest=0;
  const ids=new Set();
  for(const row of rows){
    const site=row.arena;
    assert.equal(site.lots.length,14);
    assert.deepEqual(site.missions.map(m=>m.id),['extraction','last_signal','infestation','hunt']);
    for(const [k,m] of site.missions.entries()){
      const a=createExtinctionResonance(getExtinctionArena(m.id),row.name);
      const points=[...a.circles,...a.gates];
      assert.deepEqual(site.circles.map(c=>[...c.at,c.radius]),a.circles.map(c=>[c.wx,c.wy,c.radius]));
      assert.deepEqual(site.circles.map(c=>c.call),a.circles.map(c=>[c.call.fr,c.call.en]));
      assert.deepEqual(site.circles.map(c=>c.effect),a.circles.map(c=>[c.label.fr,c.label.en]));
      assert.deepEqual(m.gates,a.gates.map(g=>[g.wx,g.wy]));
      assert.deepEqual(m.pads,a.boostPads.map(p=>[p.x,p.y,p.w,p.h]));
      assert.deepEqual(m.walls,a.obstacles.map(p=>[p.x,p.y,p.w,p.h,p.height,p.shutter?2:p.kind==='barrier'?0:1]));
      const layout=quarterPlan(a,row.name);
      assert.equal(site.lamp,layout.trim);
      assert.deepEqual(site.lots.map(s=>s.centre),layout.lots.map(l=>[l.x,-l.z,l.level]));
      for(const [i,l] of layout.lots.entries()){
        const s=site.lots[i];
        assert.equal(s.camera,i+1);
        assert.equal(s.kind,l.block?'house':l.garden>=0?'garden':'monument');
        assert.equal(s.number,l.block?.sector??1+Math.max(l.monument,l.garden));
        assert.ok(s.title[0]&&s.title[1]);
      }
      const signature=JSON.stringify([site.lots.map(s=>[s.kind,s.number,s.centre]),m.walls]);
      ids.add(signature);
      const svg=registerPlan(row,'arena',k,k,1,77);
      assert.equal((svg.match(/id="adresse-/g)||[]).length,14);
      assert.ok(svg.includes('terrain-marcheur')&&svg.includes('terrain-approche')&&svg.includes('rue-tremplins'));
      assert.doesNotMatch(svg,/\b(?:transform|d|x|y|cx|cy|r|width|height)="[^"]*(?:NaN|undefined|Infinity)/,row.name);
      gates+=m.gates.length;pads+=m.pads.length;
      assert.deepEqual(m.walks.map(w=>w.id),['1','2','A','B']);
      for(const [i,w] of m.walks.entries()){
        const target=points[i],first=approachPoint(w,0),last=approachPoint(w,100);
        assert.deepEqual([first.x,first.y],[0,0]);
        assert.ok(Math.hypot(last.x-target.wx,last.y-target.wy)<1e-8);
        const player={arena:a,px:0,py:0,hp:100,phase:'running',jumpVelocity:0,jumpHeight:0,clearedPads:[]};
        let walked=0;
        for(const [x,y] of w.steps.slice(1)){
          assert.ok(hasExtinctionWalkPath(player,x,y));
          const d=Math.hypot(x-player.px,y-player.py),n=Math.ceil(d/briefingStride);
          const vx=(x-player.px)/n,vy=(y-player.py)/n;
          for(let j=1;j<=n;j++){
            player.vx=vx;player.vy=vy;advanceExtinctionPlayer(player);
            const view=approachPoint(w,100*(walked+d*j/n)/w.distance);
            if(Math.hypot(player.px-view.x,player.py-view.y)>1e-7||player.jumpVelocity||player.jumpHeight)
              assert.fail(row.name+' '+m.id+' '+w.id);
            samples++;
          }
          walked+=d;
          steps++;
        }
        assert.ok(Math.abs(walked-w.distance)<1e-7);
        least=Math.min(least,walked);longest=Math.max(longest,walked);
        total++;
      }
    }
  }
  assert.equal(ids.size,summary.fields);
  assert.deepEqual([total,gates,pads],[8400,4200,6300]);
  assert.equal(total,summary.approaches);
  t.diagnostic(JSON.stringify({fields:ids.size,gates,pads,walks:total,samples,steps,least,longest}));
});

test('The four artisans follow the same 68,032 actions and reconstruct all 1,588 original panes',t=>{
  const {rows,summary}=register();
  let actions=0,benches=0,faces=0,signatures=0;
  const plans=new Set(),paths=new Set();
  for(const row of rows){
    const plan=watchPlan(row.name);
    for(const w of row.rooms){
      const hall=roomPlan(plan,plan.posts[w.post]),craft=w.artisans;
      const {panels}=glassPieces(hall);
      const chart=registerPlan(row,'artisans',-1,0,w.lot,0);
      assert.ok(chart.includes('id="artisans-'+w.lot+'"'));
      assert.equal((chart.match(/data-bench="/g)||[]).length,4);
      assert.equal(craft.calls.length,5);
      assert.equal(craft.walk,glassGuide(hall));
      plans.add(inside(chart));
      paths.add(craft.walk);
      let state=glassStart(hall);
      for(let n=0;n<=craft.walk.length;n++){
        const frame=benchFrame(w,n);
        assert.equal(frame.at,state.at);
        assert.equal(frame.lit,state.lit);
        assert.equal(frame.done,state.finish);
        assert.deepEqual(frame.fitted,restoredGlass(hall,state.lit));
        if(state.finish){assert.deepEqual(frame.fitted,row.glass);signatures++;break;}
        const key=craft.walk[n];
        if('abcd'.includes(key)){
          const k=glassAction(hall,state);
          const b=panels[k];
          assert.equal(frame.index,k);
          assert.equal(state.at,b.at);
          assert.equal(frame.bench.tile,b.tile);
          assert.deepEqual(frame.bench.name,craftName[b.item]);
          assert.equal('abcd'[b.face],key);
          for(let side=0;side<4;side++){
            const picked=benchFrame(w,n,side,k);
            assert.deepEqual(picked.sample,b.sides[side]);
            assert.deepEqual(picked.pattern,b.pattern);
            assert.equal(picked.errors,mismatch(b.pattern,b.sides[side]).length);
            assert.equal(picked.errors===0,side===b.face);
            faces++;
          }
          benches++;
        }
        state=glassStep(hall,state,key);
        actions++;
      }
      assert.equal(state.misses,0);
    }
  }
  assert.equal(benches,summary.benches);
  assert.equal(actions,summary.reassembly);
  assert.equal(faces,summary.impressions);
  assert.equal(signatures,summary.restorations);
  assert.equal(plans.size,1588);assert.equal(paths.size,1588);
  t.diagnostic(JSON.stringify({signatures,actions,benches,faces}));
});
