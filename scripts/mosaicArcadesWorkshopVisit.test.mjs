import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan,watchStart,watchStep,watchRoute,watchTarget,watchSolution } from '../src/game/watch/round.js';
import { watchSession } from '../src/game/watch/session.js';
import { roomNotebook } from '../src/game/watch/roomNotebook.js';
import { roomPlan,roomZ,roomX } from '../src/game/watch/roomPlans.js';
import { tourGuide,tourSave } from '../src/game/watch/roomTour.js';
import { roomEye } from '../src/game/watch/roomView.js';

function local(){
  const data=new Map();
  return {localStorage:{getItem:key=>data.get(key),setItem:(key,val)=>data.set(key,val)},data};
}
function settle(session,still){
  for(let n=0;n<211;n++){
    const snap=session.snapshot();
    if(!snap.queue&&!snap.moving)return snap.station.visit;
    session.tick(91,still);
    const {eye,yaw,pitch}=session.camera();
    assert.ok(eye.every(Number.isFinite)&&Number.isFinite(yaw+pitch));
    assert.ok(Math.max(Math.abs(eye[0]),Math.abs(eye[2]))<=7.001);
  }
  throw Error('Gallery guide failed to stop');
}

test('Both walks can inspect every room. Visits, interruption and replay never change the street log or repair',t=>{
  let visited=0,stops=0,reloads=0,moves=0;
  for(const world of Object.keys(routes)){
    const win=local(),notebook=roomNotebook(win);
    for(const mode of ['watch','lanterns']){
      const plan=watchPlan(world,mode);
      let walk='',s=watchStart(plan);
      function take(actions){
        for(const key of actions){s=watchStep(plan,s,key);walk+=key;}
      }
      while(s.index<plan.posts.length){
        const post=plan.posts[s.index];
        const target=watchTarget(plan,s);
        take(watchRoute(plan,s,target));take('E');
        if(!s.inside)continue;
        const entry={world,version:plan.version,best:'',walk};
        const open=()=>watchSession(plan,entry,{notebook,save(){assert.fail('street changed');}});
        let c=open();
        const {room,par,best}=c.snapshot().station;
        const solution=tourGuide(room);
        assert.equal(par,solution.length);
        assert.equal(best,mode==='watch'?0:par);
        c.send('aim');
        for(let i=0;i<4;i++){
          c.send('guide');
          let v=settle(c,visited%2===0);
          assert.equal(v.panel,'gallery');
          assert.equal(c.snapshot().walk,walk);
          assert.ok(v.action>=0);
          assert.equal(v.walk,solution.slice(0,v.walk.length));
          assert.deepEqual(c.camera().eye,roomEye(room,v.state.at));
          if(i===1){
            c.freeze(true);c.send('use');c.send('cancel');c.send('undo');
            assert.equal(c.snapshot().station.visit.walk,v.walk);
            c.dispose();c=open();
            assert.equal(c.snapshot().station.resume,v.walk.length);
            c.send('aim');
            const back=c.snapshot().station.visit;
            assert.equal(back.walk,v.walk);assert.deepEqual(back.state,v.state);reloads++;
          }
          c.send('use');
          v=settle(c,false);
          assert.equal(v.walk,solution.slice(0,v.walk.length));
          if(i<3){
            assert.equal(v.plaque,v.nearby);
            stops++;
          }else{
            assert.equal(v.state.finish,true);
            assert.equal(v.walk,solution);
            assert.equal(c.snapshot().station.solved,true);
            assert.equal(c.snapshot().station.best,par);
            moves+=par;
          }
        }
        c.send('use');
        assert.equal(c.snapshot().panel,'mechanism');
        assert.deepEqual(c.snapshot().s,s);
        assert.equal(notebook.read(room).best,solution);
        assert.equal(notebook.read(room).walk,'');
        c.dispose();
        take(watchSolution(post.code,s.dials,post.goal));take('E');
        visited++;
      }
    }
    assert.equal(win.data.size,watchPlan(world).posts.length);
  }
  t.diagnostic(JSON.stringify({visited,stops,reloads,moves}));
  assert.deepEqual([visited,stops,reloads,moves],[3176,9528,3176,109772]);
});

test('Notebook keeps a newer walk, imports a better result independently and isolates the offline guide',()=>{
  const plan=watchPlan('Thalassa Mnémique');
  const room=roomPlan(plan,plan.posts[0]);
  const win=local(),a=roomNotebook(win),b=roomNotebook(win),book=roomNotebook(win,true);
  const path=tourGuide(room);
  const first=a.save(room,null,tourSave(room,null,path.slice(0,4)));
  assert.equal(first.walk.length,4);
  assert.equal(b.save(room,null,tourSave(room,null,path.slice(0,2))),false);
  assert.equal(book.read(room),null);
  const better=b.save(room,null,tourSave(room,null,path));
  assert.equal(better.best,path);
  assert.equal(better.walk,first.walk);
  assert.equal(a.save(room,first,tourSave(room,first,path.slice(0,7))).best,path);
  assert.equal(book.save(room,null,tourSave(room,null,path.slice(0,3))).walk.length,3);
  assert.equal(b.read(room).walk.length,7);
  assert.equal(win.data.size,2);
  assert.equal(book.save(room,null,{...better,lot:92}),false);
  const denied=roomNotebook({get localStorage(){throw Error('disabled');}});
  assert.equal(denied.read(room),null);
  assert.equal(denied.save(room,null,better),false);
  for(const key of win.data.keys())win.data.set(key,'{"x":');
  assert.equal(a.read(room),null);
  assert.equal(book.read(room),null);
});

test('Walking on a picked floor, inspection, undo, restart, blocked writes and pause are contained in the gallery',()=>{
  const plan=watchPlan('Thalassa Mnémique'),walk=watchRoute(plan,watchStart(plan))+'E';
  const record={world:plan.world,version:1,walk,best:''};
  const c=watchSession(plan,record,{notebook:roomNotebook(null)});
  c.send('map');
  const {room}=c.snapshot().station;
  assert.equal(c.snapshot().panel,'floor');
  c.guide(room.stops[2]);
  c.tick(67);
  c.send('pause');
  const before=c.snapshot().station.visit.walk;
  c.tick(90);
  assert.equal(c.snapshot().queue,'');
  assert.equal(before,c.snapshot().station.visit.walk);
  c.send('resume');
  c.send('map');
  c.guide(room.stops[2]);
  let v=settle(c,false);
  assert.equal(v.nearby,2);
  c.send('use');
  v=settle(c,false);
  assert.equal(v.plaque,2);assert.ok(v.unsaved);
  assert.equal(v.state.lit,4);
  c.send('undo');
  assert.equal(c.snapshot().station.seen,0);
  c.send('reset');
  assert.equal(c.snapshot().panel,'retryTour');
  c.send('newTour');
  v=c.snapshot().station.visit;
  assert.equal(v.walk,'');
  assert.equal(v.state.at,room.start);
  c.send('map');
  const floor=room.tiles.find(n=>room.map[n]==='+');
  c.guide(floor);settle(c,true);
  const a=c.camera().eye;
  assert.equal(a[0],roomX(floor));assert.equal(a[2],roomZ(floor));
  assert.ok(a[1]>2);
  c.send('aim');
  assert.equal(c.snapshot().panel,'mechanism');
  assert.equal(c.snapshot().walk,walk);
  c.dispose();
});
