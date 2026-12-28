import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan,watchReplay } from '../src/game/watch/round.js';
import { watchSession } from '../src/game/watch/session.js';
import { tourGuide } from '../src/game/watch/roomTour.js';
import { linkPass,passQuery,workshopPass } from './bibleCite/workshopPass.js';

function study(plan,slot){
  const params=new URLSearchParams();
  linkPass(params,slot);
  const read=passQuery(params);
  assert.deepEqual(read,slot);
  const pass=workshopPass(plan,read);
  assert.ok(pass);
  const events=pass.options();
  const session=watchSession(plan,events.record,events);
  pass.show({run:session.send});
  return {pass,session,snap:session.snapshot()};
}

test('Both independent study routes reach every console, floor, exhibit and signature',t=>{
  let trips=0,labels=0;
  for(const world of Object.keys(routes))for(const mode of ['watch','lanterns']){
    const plan=watchPlan(world,mode);
    for(const [index,post] of plan.posts.entries()){
      const lot=post.index+1;
      const desk=study(plan,{lot,view:'desk'});
      const {room}=desk.pass;
      assert.equal(desk.snap.panel,'mechanism');
      assert.equal(desk.snap.s.index,index);
      assert.equal(desk.snap.s.at,post.at);
      assert.equal(desk.snap.s.dials,post.start);
      assert.equal(watchReplay(plan,desk.snap.walk).inside,true);
      assert.equal(desk.snap.station.room.post,post);
      assert.equal(desk.snap.record.best,'');
      assert.equal(desk.snap.station.best,0);
      assert.equal(study(plan,{lot,view:'plan'}).snap.panel,'floor');
      assert.equal(study(plan,{lot,view:'libre'}).snap.panel,'gallery');
      for(let i=0;i<3;i++){
        const {snap}=study(plan,{lot,view:'piece'+(i+1)});
        assert.equal(snap.panel,'exhibit');
        assert.equal(snap.station.visit.plaque,i);
        assert.equal(snap.station.seen,1<<i);
        assert.equal(snap.walk,desk.snap.walk);
        labels++;
      }
      const guide=tourGuide(room);
      const n=1+(trips%(guide.length-1));
      const step=study(plan,{lot,view:'step',step:n});
      assert.equal(step.snap.station.visit.walk,guide.slice(0,n));
      for(let setting=1;setting<=post.length;setting++){
        const turn=study(plan,{lot,view:'desk',setting});
        assert.equal(turn.snap.walk.length,desk.snap.walk.length+setting);
        assert.equal(turn.snap.s.dials===post.goal,setting===post.length);
      }
      const end=study(plan,{lot,view:'step',step:guide.length});
      assert.equal(end.snap.station.visit.walk,guide);
      assert.equal(end.snap.station.visit.state.finish,true);
      assert.equal(end.snap.station.best,guide.length);
      assert.equal(end.snap.s.dials,post.start);
      assert.equal(desk.pass.options().notebook.read(room).best,'');
      trips++;
    }
  }
  assert.equal(trips,3176);
  assert.equal(labels,9528);
  t.diagnostic(JSON.stringify({trips,labels}));
});

test('Switching language or renderer keeps the trial in memory and rejects invalid addresses',()=>{
  const plan=watchPlan('Thalassa Mnémique');
  const lot=plan.posts[0].index+1;
  const {pass,session}=study(plan,{lot,view:'desk'});
  session.send('a');
  session.send('aim');
  session.send('guide');
  for(let n=0;n<100;n++)session.tick(104,true);
  session.send('use');
  const before=session.snapshot();
  assert.equal(before.panel,'exhibit');
  pass.park(before);
  session.dispose();
  const events=pass.options();
  const next=watchSession(plan,events.record,events);
  pass.show({run:next.send});
  const after=next.snapshot();
  assert.deepEqual(after.s,before.s);
  assert.equal(after.station.visit.plaque,before.station.visit.plaque);
  assert.equal(after.station.visit.walk,before.station.visit.walk);
  assert.equal(after.walk,before.walk);
  for(const bad of ['0','5','2.1','-1','012','null',''])assert.equal(passQuery(new URLSearchParams('atelier='+bad)),null);
  for(const bad of ['vitrine=0','visite=-1','visite=123456','visite=__proto__','vitrine=34']){
    assert.deepEqual(passQuery(new URLSearchParams('atelier=1&'+bad)),{lot:1,view:'desk'});
  }
});

test('The four workbenches link to a legal first inspection on either street without stamping the real book',t=>{
  let opened=0;
  for(const world of Object.keys(routes))for(const mode of ['watch','lanterns']){
    const plan=watchPlan(world,mode);
    for(const post of plan.posts){
      const lot=post.index+1;
      for(let j=0;j<4;j++){
        const face=(j+post.index)%4+1;
        const {snap,pass,session}=study(plan,{lot,view:'bench'+(j+1),face});
        const v=snap.station.visit;
        assert.equal(snap.panel,'exhibit');
        assert.equal(v.plaque,j);
        assert.equal(v.orbit.index,3+j);
        assert.equal(v.face,face-1);
        assert.equal(v.state.lit,0);
        const item=v.pieces.panels[j];
        assert.equal(v.state.at,item.at);
        assert.equal(pass.options().notebook.read(pass.room).walk,'');
        assert.equal(pass.options().artisanBook.read(pass.room).walk,v.walk);
        session.dispose();opened++;
      }
      const map=study(plan,{lot,view:'glassMap'});
      assert.equal(map.snap.panel,'floor');
      const end=study(plan,{lot,view:'glassStep',step:99});
      assert.ok(end.snap.station.visit.state.finish);
      assert.equal(end.snap.station.glass.best,end.snap.station.glass.par);
      assert.equal(end.snap.station.best,0);
    }
  }
  assert.equal(opened,12704);
  t.diagnostic(JSON.stringify({opened}));
});

test('Switching language during an impression keeps the selected face and its own notebook',()=>{
  const plan=watchPlan('Thalassa Mnémique');
  const {pass,session}=study(plan,{lot:2,view:'bench1',face:2});
  session.send('use');
  session.send('turnRight');
  const v=session.snapshot().station.visit;
  assert.equal(v.face,2);
  assert.equal(v.state.lit,1);
  pass.park(session.snapshot());
  session.dispose();
  const options=pass.options(),next=watchSession(plan,options.record,options);
  pass.show({run:next.send});
  const resumed=next.snapshot().station.visit;
  assert.equal(resumed.walk,v.walk);
  assert.equal(resumed.face,v.face);
  assert.equal(resumed.state.lit,v.state.lit);
  next.dispose();
});
