import test from 'node:test';
import assert from 'node:assert/strict';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';
import { watchPlan,watchStart,watchStep,watchRoute,watchTarget,watchSolution } from '../src/game/watch/round.js';
import { watchSession,watchKey } from '../src/game/watch/session.js';
import { glassNotebook,roomNotebook } from '../src/game/watch/roomNotebook.js';
import { standBudget } from '../src/game/watch/standBudget.js';
import { glassGuide } from '../src/game/watch/glassTour.js';

function settle(c,still){
  for(let i=0;i<249;i++){
    const snap=c.snapshot();
    if(!snap.queue&&!snap.moving)return snap.station.visit;
    c.tick(109,still);
  }
  throw Error('Route did not end');
}

test('Both rounds can restore every panel by hand. Guidance never selects or installs a plate',t=>{
  let count=0,moves=0,restored=0,resumed=0;
  assert.equal(watchKey({key:'T'},true),'artisans');
  assert.equal(watchKey({key:'T'},false),'');
  for(const world of horizonWorlds()){
    const data=new Map(),win={localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}};
    const notebook=roomNotebook(win),artisanBook=glassNotebook(win);
    for(const mode of ['watch','lanterns']){
      const plan=watchPlan(world,mode);
      let walk='',s=watchStart(plan);
      function take(actions){
        for(const key of actions){s=watchStep(plan,s,key);walk+=key;}
      }
      while(s.index<plan.posts.length){
        const post=plan.posts[s.index],target=watchTarget(plan,s);
        take(watchRoute(plan,s,target));take('E');
        if(!s.inside)continue;
        const entry={world,version:plan.version,best:'',walk};
        const open=()=>watchSession(plan,entry,{notebook,artisanBook,save(){assert.fail('street changed');}});
        let c=open();
        const {room,glass}=c.snapshot().station;
        const guide=glassGuide(room);
        assert.equal(glass.par,guide.length);
        assert.equal(glass.best,mode==='watch'?0:glass.par);
        c.send('artisans');
        const view=()=>c.snapshot().station.visit;
        assert.ok(view().craft);
        for(let i=0;i<5;i++){
          c.send('guide');
          let v=settle(c,count%2===0);
          assert.equal(v.panel,'gallery');
          assert.equal(v.walk,guide.slice(0,v.walk.length));
          assert.ok(v.action>=0);
          if(i===4){
            assert.equal(v.action,4);c.send('use');
            assert.ok(view().state.finish);assert.equal(view().walk,guide);
            restored++;moves+=guide.length;break;
          }
          c.send('use');v=settle(c,false);
          assert.equal(v.panel,'exhibit');
          assert.equal(v.plaque,v.action);
          assert.equal(c.camera().orbit.index,3+v.plaque);
          assert.equal(v.face,0);
          const target=v.pieces.panels[v.plaque];
          c.send('guide');
          assert.equal(view().feedback,'compare');
          assert.equal(view().walk,v.walk);
          if(i===1){
            const wrong=(target.face+1)%4;
            for(let j=0;j<wrong;j++)c.send('turnRight');
            c.send('use');
            assert.equal(view().feedback,'miss');
            assert.equal(view().state.misses,1);
            assert.equal(view().state.lit,v.state.lit);
            c.freeze(true);c.send('undo');c.send('use');
            assert.equal(view().state.misses,1);
            c.dispose();c=open();
            c.send('artisans');assert.equal(view().state.misses,1);
            c.send('undo');c.send('use');resumed++;
            assert.equal(view().walk,v.walk);
          }
          c.send('centre');
          for(let j=0;j<target.face;j++)c.send('right');
          assert.equal(view().face,target.face);
          c.send('use');
          assert.equal(view().feedback,'right');
          assert.equal(view().action,-1);
          assert.equal(view().walk,guide.slice(0,view().walk.length));
          count++;
        }
        assert.equal(c.snapshot().station.best,0);
        assert.equal(c.snapshot().station.glass.best,guide.length);
        c.send('use');c.send('aim');
        assert.equal(view().walk,'');
        assert.equal(view().craft,false);
        c.send('aim');
        assert.equal(c.snapshot().panel,'mechanism');
        assert.deepEqual(c.snapshot().s,s);
        assert.equal(c.snapshot().walk,walk);
        assert.equal(notebook.read(room),null);
        assert.equal(artisanBook.read(room).best,guide);
        c.dispose();
        take(watchSolution(post.code,s.dials,post.goal));take('E');
      }
    }
  }
  t.diagnostic(JSON.stringify({restored,count,resumed,moves}));
  assert.deepEqual([restored,count,resumed,moves],[3176,12704,3176,136064]);
});

test('The inspection reacts to consecutive stalls only in Auto and resets between visits',()=>{
  const budget=standBudget();
  const tier=(ms,gameQuality='auto')=>budget.observe(ms,{gameQuality}).name;
  assert.equal(tier(0),'quality');
  assert.equal(tier(172),'quality');
  assert.equal(tier(188),'quality');
  assert.equal(tier(359),'quality');
  assert.equal(tier(522),'performance');
  assert.equal(tier(530),'performance');
  assert.equal(tier(4040),'quality');
  assert.equal(tier(9600),'quality');
  assert.equal(tier(11000),'quality');
  assert.equal(tier(12800),'performance');
  budget.reset();
  assert.equal(tier(12801),'quality');
  for(const manual of ['quality','performance','balanced']){
    for(const now of [13201,13501,15601])assert.equal(tier(now,manual),manual);
    assert.equal(tier(15610),'quality');
  }
});
