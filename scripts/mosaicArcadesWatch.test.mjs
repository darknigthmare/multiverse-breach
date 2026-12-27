import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import {
  watchPlan,watchRoute,watchTarget,watchStep,watchStart,watchSolution,watchTurns,watches,
  watchLimit,watchSave,watchRecord,watchReplay,storeWatch
} from '../src/game/watch/round.js';

const worlds=Object.keys(KART_CURATED_TRACK_DESIGNS);

test('All ten reversible gearboxes reach all 64 settings from any dial position',()=>{
  const transmissions=new Set();
  for(const [code,{gears}] of Object.entries(watches)){
    transmissions.add(JSON.stringify(gears));
    for(let goal=0;goal<64;goal++){
      const plan={posts:[{code,goal}]};
      for(let dials=0;dials<64;dials++){
        const s={inside:true,index:0,dials},solution=watchSolution(code,dials,goal);
        assert.equal(typeof solution,'string');
        assert.equal(!solution,dials===goal);
        if(!solution)continue;
        const to=watchStep(plan,s,solution[0]);
        assert.equal(watchSolution(code,to.dials,goal),solution.slice(1));
        assert.deepEqual(watchStep(plan,to,watchTurns[(watchTurns.indexOf(solution[0])+3)%6]),s);
      }
    }
  }
  assert.equal(transmissions.size,10);
});

function optimal(plan,check=false){
  let walk='',s=watchStart(plan);
  function go(key){
    const previous=s;
    s=watchStep(plan,s,key);
    assert.ok(s,key);
    walk+=key;
    if(check&&key==='E'&&s.inside){
      assert.equal(watchStep(plan,s,'E'),null);
      assert.equal(watchStep(plan,s,'U'),null);
      assert.deepEqual(watchStep(plan,s,'X'),previous);
    }
  }
  for(const post of [...plan.posts,null]){
    if(check){
      assert.equal(watchStep(plan,s,'E'),null);
      assert.equal(watchStep(plan,s,'c'),null);
    }
    for(const dir of watchRoute(plan,s))go(dir);
    assert.equal(s.at,watchTarget(plan,s));
    go('E');
    if(post){
      const fix=watchSolution(post.code,s.dials,post.goal);
      assert.equal(fix.length,post.length);
      for(const key of fix)go(key);
      if(check){
        const parked=watchSave(plan,null,walk);
        assert.deepEqual(watchReplay(plan,watchRecord(plan,parked).walk),s);
        assert.equal(watchStep(plan,watchStep(plan,s,'X'),'E').dials,post.goal);
      }
      go('E');
    }
  }
  assert.ok(s.finish);
  assert.equal(s.at,plan.street.initial);
  assert.equal(walk.length,plan.par);
  return walk;
}

test('525 complete service walks visit the actual landings, park inside each mechanism and return to the entrance',t=>{
  const paths=new Set(),ids=new Set(),counts={};
  let steps=0,stops=0,adjustments=0;
  for(const world of worlds){
    const plan=watchPlan(world);
    ids.add(plan.id);
    for(const [i,p] of plan.posts.entries()){
      assert.equal(p.at,plan.street.sites[p.index].at);
      assert.equal(plan.street.height[p.at],p.h);
      assert.ok(i===0||p.h<=plan.posts[i-1].h);
      assert.ok(p.start!==p.goal&&p.length>=2&&p.length<=4);
      counts[p.code]=(counts[p.code]||0)+1;
      stops++;
      adjustments+=p.length;
    }
    const walk=optimal(plan,true);
    const saved=watchSave(plan,null,walk);
    assert.deepEqual(watchRecord(plan,saved),{version:1,world,best:walk,walk:''});
    assert.equal(watchReplay(plan,walk+'E'),null);
    assert.equal(watchRecord(plan,{...saved,best:walk.slice(0,-1),walk}),null);
    const longer=walk.replace('E','EaA');
    assert.equal(watchSave(plan,saved,longer).best,walk);
    assert.equal(watchSave(plan,watchSave(plan,null,longer),walk).best,walk);
    paths.add(walk);
    steps+=walk.length;
  }
  assert.equal(paths.size,525);
  assert.equal(ids.size,525);
  assert.equal(stops,1588);
  assert.equal(Object.keys(counts).length,10);
  t.diagnostic(JSON.stringify({steps,stops,adjustments,counts}));
});

test('City journal keeps the strongest score and protects a pending walk from stale terminals, foreign records and illegal input',()=>{
  const plan=watchPlan('Thalassa Mnémique'),{world,id}=plan,walk=optimal(plan);
  const old=Object.freeze({cityLanes:{here:true}});
  const a=storeWatch(old,world,null,walk.slice(0,5)),entry=a.cityWatches[id];
  assert.equal(a.cityLanes,old.cityLanes);
  assert.equal(storeWatch(a,world,null,walk.slice(0,3)),a);
  const b=storeWatch(a,world,null,walk);
  assert.deepEqual(b.cityWatches[id],{version:1,world,walk:entry.walk,best:walk});
  const c=storeWatch(b,world,b.cityWatches[id],'');
  assert.equal(c.cityWatches[id].walk,'');
  assert.equal(c.cityWatches[id].best,walk);
  assert.equal(storeWatch(c,world,null,walk),c);
  for(const invalid of ['E','Q','UP',{},null,walk+' ',walk+'X','X'.repeat(watchLimit+1)]){
    assert.equal(watchSave(plan,entry,invalid),null);
    assert.equal(storeWatch(a,world,entry,invalid),a);
  }
  assert.equal(watchRecord(plan,{...entry,world:world+'2'}),null);
  assert.equal(watchRecord(plan,{...entry,version:2}),null);
  assert.equal(storeWatch(a,'__proto__',null,walk),a);
});
