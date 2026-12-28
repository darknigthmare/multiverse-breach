import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import { ridgeBlocked } from '../src/game/mosaicRidges.js';
import {
  watchPlan,watchStart,watchStep,watchSolution,watchReplay,watchRoute,watchTarget,
  storeWatch,watchRecord,watchSave,onLever
} from '../src/game/watch/round.js';
import { watchSession } from '../src/game/watch/session.js';

const worlds=Object.keys(KART_CURATED_TRACK_DESIGNS);

// Independent forward search, including manual colour changes.
// Compare with the backward guide even after a detour or an extra flip.
function cost(plan,s){
  const {street}=plan,n=street.floor.length,goal=plan.posts[s.index];
  const lit=plan.posts.slice(0,s.index).reduce((a,p)=>a|p.bit,0);
  const start=s.at+s.phase*n,q=[start],steps=new Int16Array(n*2).fill(-1);
  steps[start]=0;
  for(let k=0;k<q.length;k++){
    const i=q[k],at=i%n,phase=i>=n?1:0;
    if(goal?at===goal.at&&phase===goal.phase:at===street.initial)return steps[i];
    for(let d=0;d<5;d++){
      if(d===4&&!plan.switches.includes(at))continue;
      const to=d===4?at:street.neighbours[at*4+d];
      if(to<0||ridgeBlocked(street,{lit,phase},to))continue;
      const j=to+(d===4?1-phase:phase)*n;
      if(steps[j]!==-1)continue;
      steps[j]=steps[i]+1;q.push(j);
    }
  }
  throw Error(plan.world);
}

function arrive(game,still){
  for(let i=0;i<2000;i++){
    const snap=game.snapshot();
    if(!snap.queue&&!snap.moving)return snap;
    game.tick(85,still);
  }
  throw Error('Guide did not stop');
}

test('All 525 lamplighters can resume at the switches, restore every post and seal a shortest walk',t=>{
  const paths=new Set(),pads=new Set(),slots=new Set(),used=[0,0,0];
  let moves=0,stops=0,levers=0,bridges=0;
  for(const [k,world] of worlds.entries()){
    const plan=watchPlan(world,'lanterns'),base=watchPlan(world);
    slots.add(plan.slot);slots.add(base.slot);
    assert.equal(plan.id,base.id);
    assert.equal(plan.version,2);
    assert.equal(plan.switches.length,3);
    pads.add([...plan.switches].sort((a,b)=>a-b).join());
    assert.equal(new Set(plan.switches).size,3);
    const start=watchStart(plan);
    for(const a of plan.switches){
      assert.ok(watchRoute(plan,start,a));
      assert.ok(watchRoute(plan,{...start,phase:1},a));
      assert.ok(!plan.street.gates[a]);
    }
    const original=watchRoute(base,watchStart(base)).slice(0,3);
    let journal=storeWatch({},world,null,original);
    const existing=journal.cityWatches[base.slot];
    assert.equal(watchRecord(plan,existing),null);
    const open=()=>watchSession(plan,journal.cityWatches[plan.slot],{
      save(before,walk,next){
        // Same four arguments as the live city terminal, including
        // the first save, before the second journal has a record.
        assert.equal(before.version,2);
        journal=storeWatch(journal,world,before,walk);
        assert.equal(journal.cityWatches[base.slot],existing);
        assert.deepEqual(journal.cityWatches[plan.slot],next);
        assert.equal(watchRecord(base,next),null);
      }
    });
    let game=open(),minimum=1,changes=0;
    for(const [i,p] of [...plan.posts,null].entries()){
      const begin=game.snapshot(),needed=cost(plan,begin.s);
      minimum+=needed;
      for(let j=0;j<10;j++){
        const snap=game.snapshot();
        assert.equal(snap.s.index,i);
        assert.ok(!snap.route.includes('E'));
        game.send('map');game.send('guide');
        const end=arrive(game,k%2===0);
        assert.equal(end.s.at,watchTarget(plan,snap.s));
        assert.equal(end.s.phase,snap.s.phase);
        assert.ok(end.atTarget);
        assert.equal(end.walk,snap.walk+snap.route);
        if(!onLever(plan,end.s))break;
        game.send('use');
        const flipped=game.snapshot();
        assert.equal(flipped.s.phase,1-end.s.phase);
        assert.equal(flipped.panel,'walk');
        game.send('undo');
        assert.deepEqual(game.snapshot().s,end.s);
        game.send('use');
        game.dispose();
        game=open();
        assert.deepEqual(game.snapshot().s,flipped.s);
        used[plan.switches.indexOf(end.s.at)]++;
        changes++;
      }
      const here=game.snapshot();
      assert.equal(here.walk.length-begin.walk.length,needed);
      assert.equal(here.s.at,p?p.at:plan.street.initial);
      game.send('use');
      if(!p)break;
      assert.equal(here.s.phase,p.phase);
      assert.equal(watchStep(plan,{...here.s,phase:1-p.phase},'E'),null);
      assert.equal(game.snapshot().panel,'mechanism');
      const solution=watchSolution(p.code,p.start,p.goal);
      for(const key of solution)game.send(key);
      game.send('use');
      minimum+=2+solution.length;
      stops++;
    }
    const {walk,s}=game.snapshot();
    assert.ok(s.finish);
    assert.equal(walk.length,minimum);
    assert.equal(minimum,plan.par);
    assert.equal(journal.cityWatches[plan.slot].best,walk);
    assert.equal(journal.cityWatches[plan.slot].walk,'');
    assert.equal(watchReplay(plan,walk+'E'),null);
    assert.ok(changes>0);
    levers+=changes;
    moves+=walk.length;paths.add(walk);
    game.dispose();
    for(const a of plan.street.bridges){
      const site=plan.street.sites[plan.street.gates[a]-1];
      const index=plan.posts.findIndex(p=>p.index===site.index);
      assert.equal(watchRoute(plan,{...start,phase:1-site.phase},a),null);
      assert.ok(watchRoute(plan,{...start,phase:site.phase},a));
      assert.ok(watchRoute(plan,{...start,phase:1-site.phase,index:index+1},a));
      bridges++;
    }
  }
  assert.equal(slots.size,1050);
  assert.equal(paths.size,525);
  assert.equal(pads.size,525);
  assert.equal(stops,1588);
  assert.equal(bridges,3111);
  assert.ok(used.every(n=>n>150));
  t.diagnostic(JSON.stringify({moves,stops,levers,bridges,used}));
});

test('The three street switches also work outside the guide, including an optional detour',()=>{
  const world='Thalassa Mnémique',plan=watchPlan(world,'lanterns');
  assert.equal(watchPlan(world,'other'),null);
  for(const pad of plan.switches){
    const game=watchSession(plan);
    game.guide(pad);
    const at=arrive(game,true);
    assert.equal(at.s.at,pad);
    game.send('use');
    const changed=game.snapshot();
    assert.equal(changed.s.phase,1);
    assert.ok(cost(plan,changed.s)>0);
    game.send('use');
    assert.deepEqual(game.snapshot().s,at.s);
    const before=watchSave(plan,null,changed.walk);
    const latest=storeWatch({},world,null,at.walk,'lanterns');
    assert.equal(storeWatch(latest,world,before,'','lanterns'),latest);
    assert.equal(storeWatch(latest,world,before,changed.walk,'watch'),latest);
    game.dispose();
  }
});
