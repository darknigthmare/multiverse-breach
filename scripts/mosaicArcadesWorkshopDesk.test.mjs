import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan,watchNeedles,watchTurns,watches,watchStep,watchStart,watchRoute } from '../src/game/watch/round.js';
import { watchSession } from '../src/game/watch/session.js';
import { roomDesk } from '../src/game/watch/roomDesk.js';

test('All six gestures drive physical shafts with the signed ratios in the repair manual',t=>{
  let count=0;
  const seen=new Set();
  for(const world of Object.keys(routes)){
    if(seen.size===10)break;
    const plan=watchPlan(world);
    for(const [index,post] of plan.posts.entries()){
      if(seen.has(post.code))continue;
      seen.add(post.code);
      const transmission=watches[post.code].gears;
      for(let dials=0;dials<64;dials++){
        for(const [k,key] of Array.from(watchTurns).entries()){
          const desk=roomDesk(plan,post,dials);
          const s={inside:true,dials,index};
          const next=watchStep(plan,s,key);
          const reverse=watchTurns[(k+3)%6];
          desk.turn(key,next.dials);
          desk.tick(110.5,false);
          assert.deepEqual(desk.snapshot().turns,
            watchNeedles(dials).map((n,i)=>n+(k<3?.5:-.5)*transmission[k%3][i]));
          desk.tick(111,false);
          assert.equal(desk.snapshot().moving,false);
          assert.deepEqual(desk.snapshot().turns,watchNeedles(next.dials));
          desk.turn(reverse,dials);
          desk.tick(64,false);
          desk.turn(key,next.dials);
          desk.tick(221,false);
          assert.deepEqual(desk.snapshot().turns,watchNeedles(next.dials));
          desk.turn(reverse,dials);
          desk.tick(0,true);
          assert.deepEqual(desk.snapshot().turns,watchNeedles(dials));
          count++;
        }
      }
    }
  }
  assert.equal(count,3840);
  t.diagnostic(count+' turns including half turns, wraps, inverse and interruptions');
});

test('The dial log and the displaced indicators agree after interrupting or undoing an animation',()=>{
  const plan=watchPlan('Thalassa Mnémique');
  const walk=watchRoute(plan,watchStart(plan))+'E';
  let entry={world:plan.world,version:1,walk,best:''};
  const run=()=>watchSession(plan,entry,{save:(_before,_walk,next)=>{entry=next;}});
  let session=run();
  const key='A';
  session.send(key);
  session.tick(85);
  assert.ok(session.snapshot().station.moving);
  session.send('pause');
  assert.equal(session.snapshot().station.moving,false);
  assert.deepEqual(session.snapshot().station.turns,watchNeedles(session.snapshot().s.dials));
  session.dispose();
  assert.equal(entry.walk,walk+key);
  session=run();
  session.send('undo');
  assert.equal(session.snapshot().walk,walk);
  assert.deepEqual(session.snapshot().station.turns,watchNeedles(plan.posts[0].start));
  session.send('cancel');
  assert.equal(session.snapshot().panel,'walk');
  assert.equal(session.snapshot().station,undefined);
  assert.equal(entry.walk,walk+'X');
  session.send('use');
  assert.equal(session.snapshot().panel,'mechanism');
  session.send('reset');
  session.send('confirmReset');
  assert.equal(session.snapshot().station,undefined);
  session.dispose();
});
