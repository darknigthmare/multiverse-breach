import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan } from '../src/game/watch/round.js';
import { firstCabinets } from '../src/game/watch/roomCards.js';
import { roomPlan,roomNext,roomRoute,roomWalkable,roomX,roomZ } from '../src/game/watch/roomPlans.js';
import { tourGuide,tourLimit,tourAction,tourReplay,tourStep,tourStart,tourSave,tourRecord } from '../src/game/watch/roomTour.js';

// Independent forward search using just the floor drawing. No use of
// the runtime's neighbour table or of its reverse route solver.
function shortest(room) {
  const size=room.map.length,queue=[room.start],distance=new Int16Array(size*8).fill(-1);
  distance[room.start]=0;
  let par=null;
  for(let i=0;i<queue.length;i++){
    const current=queue[i],at=current%size;
    const mask=Math.floor(current/size),u=at%11,v=Math.floor(at/11);
    if(at===room.start&&mask===7)par=distance[current]+1;
    for(const [x,y] of [[u-1,v],[u+1,v],[u,v-1],[u,v+1]]){
      if(x<0||x>10||y<0||y>10)continue;
      const to=y*11+x,cell=room.map[to],index='SLR'.indexOf(cell);
      if(index<0&&!'.+@'.includes(cell))continue;
      const next=index>=0?at+size*(mask|(1<<index)):to+size*mask;
      if(distance[next]!==-1)continue;
      distance[next]=distance[current]+1;
      queue.push(next);
    }
  }
  assert.equal(queue.length,room.tiles.length*8);
  return par;
}

test('Both rounds enter the same 1,588 rooms. Every tile and display is reachable with no shortcuts',t=>{
  const unique=new Set(),routesSeen=new Set(),stops=new Set(),openings=new Set(),stock=new Set();
  let hand=0,rooms=0,tiles=0,steps=0,reloads=0,high=0,low=Infinity;
  for(const world of Object.keys(routes)){
    const plan=watchPlan(world),night=watchPlan(world,'lanterns');
    assert.equal(!!firstCabinets[plan.street.view.key],!plan.street.view.room);
    for(const post of plan.posts){
      const room=roomPlan(plan,post);
      const alternate=roomPlan(night,night.posts.find(q=>q.index===post.index));
      assert.equal(room.map.length,121);
      assert.equal(room.map,alternate.map);
      assert.equal(room.start,93);
      assert.equal(room.map[room.start],'@');
      assert.equal(room.map.split('k').length-1,4);
      assert.equal(room.tiles.length,[...room.map].filter(roomWalkable).length);
      assert.ok(room.tiles.length>64);
      assert.equal(new Set(room.stops).size,3);
      assert.equal(room.stops.map(at=>room.map[at]).join(''),'SLR');
      const footprint=room.map.replace(/[^.+@]/g,'#').replace(/[@+]/g,'.');
      unique.add(footprint);
      stops.add(room.stops.join());
      openings.add(room.card.opening);
      stock.add(room.card.stock);
      if(!plan.street.view.room)hand++;
      for(const at of room.tiles){
        if(!Number.isFinite(roomX(at)+roomZ(at)))throw Error(world);
        for(let d=0;d<4;d++){
          const to=room.steps[4*at+d],next=roomNext(at,d);
          if(to!==(roomWalkable(room.map[next])?next:-1))throw Error('Wall '+world);
          if(to!==-1&&room.steps[4*to+((d+2)%4)]!==at)throw Error('One-way step '+world);
        }
      }
      const guide=tourGuide(room);
      assert.equal(guide.length,shortest(room),world+' '+post.index);
      assert.equal(guide.split('E').length,5);
      assert.equal(tourReplay(room,guide).finish,true);
      assert.equal(tourReplay(room,guide+'E'),null);
      assert.equal(tourStep(room,tourStart(room),'E'),null);
      const card=tourSave(room,null,guide);
      const detour=tourSave(room,card,'DU'+guide);
      if(detour)assert.equal(detour.best,guide);
      assert.deepEqual(tourRecord(alternate,card),card);
      assert.equal(tourRecord(room,{...card,lot:10}),null);
      assert.equal(tourRecord(room,{...card,map:''}),null);
      assert.equal(tourRecord(room,{...card,walk:guide}),null);
      assert.equal(tourRecord(room,{...card,best:guide.slice(1)}),null);
      let state=tourStart(room),walk='';
      for(const key of guide){
        if(key==='E'){
          assert.ok(tourAction(room,state)>=0);
          const partial=tourSave(room,card,walk);
          assert.deepEqual(tourRecord(alternate,partial),partial);
          const restored=tourReplay(alternate,partial.walk);
          assert.deepEqual(restored,state);
          assert.equal(walk+tourGuide(alternate,restored),guide);
          reloads++;
        }
        walk+=key;
        state=tourStep(room,state,key);
        assert.ok(state);
      }
      assert.equal(state.finish,true);
      assert.equal(state.at,room.start);
      assert.equal(state.lit,7);
      assert.equal(tourGuide(room,state),'');
      for(const [i,tile] of room.stops.entries()){
        const path=roomRoute(room,room.start,tile);
        const arrive=tourReplay(room,path);
        assert.equal(arrive.lit,0);
        assert.equal(tourAction(room,arrive),i);
        const action=tourStep(room,arrive,'E');
        assert.equal(action.lit,1<<i);
        assert.equal(tourStep(room,action,'E'),null);
        const back=tourGuide(room,action);
        assert.ok(tourReplay(room,path+'E'+back).finish);
      }
      steps+=guide.length;tiles+=room.tiles.length;rooms++;
      low=Math.min(low,guide.length);high=Math.max(high,guide.length);
      routesSeen.add(guide);
    }
  }
  assert.equal(rooms,1588);assert.equal(hand,76);
  assert.equal(unique.size,rooms);assert.equal(routesSeen.size,rooms);
  assert.equal(stops.size,rooms);assert.equal(stock.size,16);assert.equal(openings.size,16);
  t.diagnostic(JSON.stringify({rooms,hand,tiles,steps,low,high,reloads}));
});

test('Local notes reject a stale shelf plan, foreign world and invalid actions',()=>{
  const plan=watchPlan('Thalassa Mnémique'),room=roomPlan(plan,plan.posts[0]);
  const card=tourSave(room,null,tourGuide(room));
  for(const value of [null,undefined,1234,[],' ',Array(tourLimit+2).join('U'),'u','E','UUUU','RRE!!']){
    assert.equal(tourReplay(room,value),null);
    assert.equal(tourSave(room,card,value),null);
  }
  assert.equal(tourRecord(room,{...card,world:'__proto__'}),null);
  assert.equal(tourRecord(room,{...card,version:0}),null);
  assert.equal(tourRecord(room,{...card,map:room.map.split('').reverse().join('')}),null);
  assert.equal(roomPlan(plan,null),null);
  assert.equal(roomPlan(plan,plan.posts[0],'778'),null);
  assert.equal(roomRoute(room,room.start,room.map.indexOf('#')),null);
});
