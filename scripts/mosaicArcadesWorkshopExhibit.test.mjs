import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan,watchStart,watchRoute } from '../src/game/watch/round.js';
import { roomPlan } from '../src/game/watch/roomPlans.js';
import { watchSession } from '../src/game/watch/session.js';
import { initialTier } from '../src/game/graphicsProfile.js';
import { roomPick } from '../src/game/watch/roomMap.js';
import { watchResolution } from '../src/game/watch/display.js';
import { watchView,projectWatchPoint } from '../src/game/watch/view.js';
import { artisanNotes } from '../src/game/watch/roomStories.js';
import { displayLabels } from '../src/game/watch/roomLabels.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { buildWatchRoom } from '../src/game/watch/roomHall.js';
import { buildExhibit,exhibitView } from '../src/game/watch/roomExhibit.js';

test('3 displays in two languages for 1,588 workshops and 76 bilingual crew notes for original sites',t=>{
  const readings=new Set();
  let labels=0,longest=0;
  for(const world of Object.keys(routes)){
    const plan=watchPlan(world),{key,room:visitor}=plan.street.view;
    assert.equal(Boolean(artisanNotes[key]),!visitor);
    for(const post of plan.posts){
      const room=roomPlan(plan,post);
      for(const k of [0,1]){
        const v=displayLabels(plan,room,k);
        assert.equal(v.titles[0],post.name[k]);
        for(const notice of v.notes){
          assert.ok(notice.length>28&&!/undefined|NaN|\[object /.test(notice),[world,notice]);
          longest=Math.max(longest,notice.length);
          labels++;
        }
        if(!visitor){
          assert.equal(v.notes[0],artisanNotes[key][post.index][k]);
          readings.add(v.notes[0]);
        }
      }
      for(const i of room.tiles)assert.equal(roomPick((i%11+1)/12,(Math.floor(i/11)+1)/12),i);
    }
  }
  assert.equal(roomPick(.99,.52),null);
  assert.equal(roomPick(.45,0),null);
  assert.deepEqual([labels,readings.size],[9528,152]);
  t.diagnostic(JSON.stringify({labels,notes:readings.size,longest}));
});

test('Inspection cameras fit the front, back and pitched corners of every original turntable',t=>{
  let projections=0,min=Infinity;
  for(const world of Object.keys(routes)){
    const plan=watchPlan(world);
    if(plan.street.view.room)continue;
    const street=buildWatchStreet(plan);
    for(const post of plan.posts){
      const hall=buildWatchRoom(street,roomPlan(plan,post));
      for(let index=0;index<3;index++){
        const scene=buildExhibit(hall,index);
        const {vertices:v,poses:[[x,y,z,angle,k]]}=scene.models[0];
        assert.deepEqual([x,z,angle],[0,0,0]);
        // A projected bounding sphere covers all intermediate angles.
        for(const [width,height] of [[320,273],[377,704],[277,275],[661,367],[914,629]]){
          const {radius}=scene.bounds;
          const focus=watchView([0,1,1],0,0,width,height).focus;
          const d=radius*2.176;
          assert.ok(focus*radius/Math.sqrt(d*d-radius*radius)<.5*Math.min(width,height));
        }
        for(const pitch of [-1.147,-.318,.121])for(let n=0;n<8;n++){
          const a=exhibitView(scene,{yaw:n*Math.PI/4,pitch,zoom:1});
          const view=watchView(a.eye,a.yaw,a.pitch,480,302);
          for(let j=0;j<v.length;j+=10){
            const [u,h]=projectWatchPoint(view,k*v[j],y+k*v[j+1],k*v[j+2]);
            min=Math.min(min,u,h,480-u,302-h);
            projections++;
          }
        }
      }
    }
  }
  t.diagnostic(JSON.stringify({projections,min}));
  assert.ok(min>10);
});

test('Inspect, rotate, zoom, reset and read again without another stamp or street action',()=>{
  const plan=watchPlan('Thalassa Mnémique'),walk=watchRoute(plan,watchStart(plan))+'E';
  const c=watchSession(plan,{world:plan.world,version:1,walk,best:''});
  c.send('aim');c.send('guide');
  for(let n=0;n<150;n++)c.tick(100,true);
  c.send('use');c.tick(30,true);
  const {orbit}=c.camera();
  const first=c.snapshot().station.visit.walk;
  assert.equal(c.snapshot().panel,'exhibit');
  c.send('turnRight');c.send('forward');
  assert.ok(c.camera().orbit.zoom>1);assert.notEqual(c.camera().orbit.yaw,orbit.yaw);
  c.look(.4,2);assert.equal(c.camera().orbit.pitch,.121);
  c.send('centre');assert.deepEqual(c.camera().orbit,orbit);
  c.send('pause');c.look(.67,-.11);c.send('back');
  assert.deepEqual(c.camera().orbit,orbit);
  c.send('resume');c.send('use');
  assert.equal(c.snapshot().panel,'gallery');
  c.send('use');
  assert.equal(c.snapshot().panel,'exhibit');
  assert.equal(c.snapshot().station.visit.walk,first);
  c.send('guide');
  assert.equal(c.snapshot().panel,'gallery');
  assert.equal(c.snapshot().walk,walk);
  c.dispose();
  const full=initialTier('quality'),cheap=initialTier('performance');
  for(const cpu of [true,false]){
    assert.deepEqual(watchResolution(320,270,1,full,cpu,true,false,true),[640,540]);
    for(const [tier,smooth,moving] of [[full,true,true],[full,false,false],[cheap,true,false]]){
      const args=[320,270,1,tier,cpu,smooth,moving];
      assert.deepEqual(watchResolution(...args,true),watchResolution(...args));
    }
  }
});
