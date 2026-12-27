import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import { watchPlan,watchReplay,watchSolution,watchTurns,storeWatch } from '../src/game/watch/round.js';
import { watchKey,watchSession } from '../src/game/watch/session.js';
import { cardinal } from '../src/game/watch/view.js';

function reach(c,still,ms){
  for(let n=0;n<2000;n++){
    const snapshot=c.snapshot();
    if(!snapshot.queue&&!snapshot.moving)return snapshot;
    c.tick(ms,still);
  }
  throw Error('stuck');
}

test('525 first-person rounds pause at each real machine. A resumed dial and the return seal cost exactly par',t=>{
  let cases=0,steps=0,changes=0,checks=0;
  for(const world of Object.keys(KART_CURATED_TRACK_DESIGNS)){
    const plan=watchPlan(world);
    let journal={records:{}},latest;
    function open(){
      return watchSession(plan,latest,{save(before,walk,next){
        journal=storeWatch(journal,world,before,walk);
        latest=journal.cityWatches[plan.id];
        assert.deepEqual(next,latest);
        checks++;
      }});
    }
    const still=cases%2===0;
    let c=open();
    for(const [i,p] of [...plan.posts,null].entries()){
      c.send('map');
      assert.equal(c.snapshot().panel,'map');
      c.send('guide');
      const r=reach(c,still,[17,33,66,100][cases%4]);
      assert.equal(r.atTarget,true);
      assert.equal(r.s.index,i);
      assert.ok(!r.s.finish&&!r.s.inside);
      assert.equal(r.s.at,p?p.at:plan.street.initial);
      c.send('use');
      if(!p)break;
      assert.equal(c.snapshot().panel,'mechanism');
      for(const [j,key] of [...watchSolution(p.code,p.start,p.goal)].entries()){
        const before=c.snapshot().walk;
        c.send('guide');
        const q=c.snapshot();
        assert.equal(q.hint,key);
        assert.equal(q.walk,before);
        assert.equal(q.selected,watchTurns.indexOf(key)%3);
        c.send(key===key.toUpperCase()?'back':'forward');
        changes++;
        if(j===0){
          const saved=c.snapshot();
          c.freeze(true);
          c.send('use');c.send('cancel');c.send('undo');c.send('exit');
          assert.equal(c.snapshot().walk,saved.walk);
          c.dispose();
          c=open();
          assert.deepEqual(c.snapshot().s,saved.s);
          assert.equal(c.snapshot().panel,'mechanism');
        }
      }
      assert.equal(c.snapshot().s.dials,p.goal);
      c.send('use');
      assert.equal(c.snapshot().panel,'walk');
    }
    const end=c.snapshot();
    assert.equal(end.panel,'complete');
    assert.equal(end.walk.length,plan.par);
    assert.equal(end.record.best,latest.best);
    assert.equal(latest.walk,'');
    assert.equal(watchReplay(plan,latest.best).finish,true);
    c.send('reset');
    assert.equal(c.snapshot().record.best.length,plan.par);
    assert.equal(c.snapshot().walk,'');
    c.dispose();
    steps+=plan.par;
    cases++;
  }
  assert.equal(cases,525);
  assert.equal(changes,4943);
  assert.equal(steps,60908);
  t.diagnostic(JSON.stringify({cases,steps,changes,checks}));
});

test('Keyboard and camera-relative motion buffer one stride and cancel the guide before changing direction',()=>{
  const plan=watchPlan('Thalassa Mnémique');
  let closed=0;
  const c=watchSession(plan,null,{exit:()=>closed++});
  for(const key of ['w','z','ArrowUp'])assert.equal(watchKey({key},false),'forward');
  for(const key of ['a','q'])assert.equal(watchKey({key},false),'left');
  assert.equal(watchKey({key:'é',code:'Digit2'},true),'b');
  assert.equal(watchKey({key:'3',code:'Digit3',shiftKey:true},true),'C');
  c.send('turnRight');
  c.send('left');
  const moved=reach(c,false,33);
  assert.equal(moved.walk,'U');
  assert.equal(cardinal(c.camera().yaw),1);
  c.send('undo');
  c.look(.6,9);
  assert.ok(c.camera().pitch<=.94);
  c.send('guide');
  c.tick(45);
  assert.ok(c.snapshot().queue);
  c.send('cancel');
  const parked=reach(c,false,11);
  assert.equal(parked.walk,'U');
  c.send('pause');c.send('forward');c.tick(9000);
  assert.equal(c.snapshot().walk,parked.walk);
  c.send('cancel');
  c.send('reset');
  assert.equal(c.snapshot().panel,'reset');
  c.send('cancel');
  assert.equal(c.snapshot().walk,parked.walk);
  c.send('reset');c.send('confirmReset');
  assert.equal(c.snapshot().walk,'');
  c.send('guide');c.tick(11,true);c.freeze(true);
  assert.equal(c.snapshot().queue,'');
  c.freeze(false);
  c.send('exit');c.dispose();
  c.send('exit');
  assert.equal(closed,1);
});
