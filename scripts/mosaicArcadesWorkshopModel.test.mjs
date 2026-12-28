import test from 'node:test';
import assert from 'node:assert/strict';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { watchPlan,watchNeedles,watchTurns,watches,watchStep } from '../src/game/watch/round.js';
import { roomPlan,roomStep,roomX,roomZ } from '../src/game/watch/roomPlans.js';
import { deskCamera } from '../src/game/watch/roomView.js';
import { tourStart,tourReplay,tourGuide } from '../src/game/watch/roomTour.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { buildWatchRoom } from '../src/game/watch/roomHall.js';
import { roomArticulate } from '../src/game/watch/roomMotion.js';
import { buildExhibit,exhibitView } from '../src/game/watch/roomExhibit.js';
import { craftName } from '../src/game/watch/shopFloor.js';
import { tickStand } from '../src/game/watch/craftStand.js';
import { craftPose } from '../src/game/watch/craftMotion.js';
import { watchLight } from '../src/game/watch/view.js';
import { watchMaps } from './bibleCite/watchModel.js';
import { workshopSurvey,workshopVisit } from './bibleCite/workshopData.js';
import { tourFrames } from './bibleCite/workshopClips.js';
import { encodeWorkshop,needsFrontage } from './bibleCite/workshopModel.js';
import { workshopNotes } from './bibleCite/workshopKit.js';

// Images are verified by the browser suite. The in-memory geometry test
// supplies short markers for the four optional embedded texture views.
const maps=Object.fromEntries(watchMaps.map(name=>[name,new Uint8Array(4)]));
const near=(a,b)=>a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<1.6e-5);

function parse(bytes){
  const view=new DataView(bytes.buffer);
  const end=20+view.getUint32(12,true);
  const g=JSON.parse(new TextDecoder().decode(bytes.subarray(20,end)));
  const read=(index,frame)=>{
    const a=g.accessors[index],v=g.bufferViews[a.bufferView];
    const n={SCALAR:1,VEC3:3,VEC4:4}[a.type];
    const at=end+8+v.byteOffset+(a.byteOffset||0)+frame*(v.byteStride||n*4);
    return Array.from({length:n},(_,i)=>view.getFloat32(at+4*i,true));
  };
  return {g,read};
}

function rotate([x,y,z],[a,b,c,d]){
  const u=2*(b*z-c*y),v=2*(c*x-a*z),w=2*(a*y-b*x);
  return [x+d*u+b*w-c*v,y+d*v+c*u-a*w,z+d*w+a*v-b*u];
}

function modelFixture(hall){
  const {room,plan}=hall,post=room.post;
  const s={inside:true,at:post.at,index:plan.posts.indexOf(post),dials:post.start,finish:false,phase:post.phase};
  const turns=watchNeedles(s.dials);
  const selected=1,state=tourStart(room);
  const visit={walk:'',state,plaque:-1,yaw:.476};
  const station={room,turns,solved:false,best:0,seen:0,visit};
  roomArticulate(hall,turns,selected,0,false);
  const snap={station,s,selected};
  const frame={state:s,width:1032,height:678,camera:deskCamera(room),light:watchLight(hall,0,true,{})};
  return {snap,frame};
}

test('Room GLB axes, local pivots, reverse turns and solved states match each of the ten machines',t=>{
  const found=new Set();
  let poses=0,vertices=0;
  for(const world of Object.keys(routes)){
    if(found.size===10)break;
    const base=watchPlan(world);
    if(base.street.view.room)continue;
    const plan=found.size%2?watchPlan(world,'lanterns'):base;
    const street=buildWatchStreet(plan);
    for(const post of plan.posts){
      if(found.has(post.code))continue;
      found.add(post.code);
      const room=roomPlan(plan,post),hall=buildWatchRoom(street,room);
      const {snap,frame}=modelFixture(hall);
      const data=workshopSurvey(hall,snap);
      assert.equal(data.machine.solution.length,post.length);
      const {g,read}=parse(encodeWorkshop(hall,maps,frame,data));
      assert.equal(g.scenes[0].extras.lot,post.index);
      assert.deepEqual(g.scenes[0].extras.machine.goal,watchNeedles(post.goal));
      assert.equal(g.meshes.length,hall.models.length);
      assert.equal(g.cameras.length,2);
      assert.equal(g.animations.length,8);
      assert.equal(!!g.images,needsFrontage(hall.models));
      const bindings=new Map();
      for(const model of hall.joints){
        const index=g.nodes.findIndex(n=>n.name===model.name),node=g.nodes[index];
        assert.deepEqual(node.extras.motion,model.motion);
        assert.equal(node.children.length,1);
        const child=g.nodes[node.children[0]];
        assert.deepEqual(child.translation,[0,0,0]);
        const original=new Map(),v=model.rest;
        const key=(a,b)=>[...a,...b].map(x=>Math.round(x*1e4)).join('/');
        for(let i=0;i<v.length;i+=10){
          const p=model.motion.pivot.map((x,j)=>Math.fround(v[i+j]-x));
          original.set(key(p,v.slice(i+3,i+6)),i);
        }
        const points=[];
        for(const p of g.meshes[child.mesh].primitives){
          const {POSITION,NORMAL}=p.attributes;
          for(let j=0;j<g.accessors[POSITION].count;j++){
            const xyz=read(POSITION,j),normal=read(NORMAL,j);
            const i=original.get(key(xyz,normal));
            assert.notEqual(i,undefined,model.name);
            points.push({xyz,normal,i});
          }
        }
        assert.equal(points.length,v.length/10);
        bindings.set(index,{model,points});
      }
      function check(clip,frameIndex){
        const samples=new Map();
        for(const ch of clip?.channels||[]){
          const sample=clip.samplers[ch.sampler];
          const target=ch.target,index=target.node;
          if(!samples.has(index))samples.set(index,{});
          samples.get(index)[target.path]=read(sample.output,frameIndex);
        }
        for(const [index,{model,points}] of bindings){
          const {rotation,translation}={...g.nodes[index],...samples.get(index)};
          assert.ok(Math.abs(Math.hypot(...rotation)-1)<1e-6);
          for(const {xyz,normal,i} of points){
            const pos=rotate(xyz,rotation).map((v,j)=>v+translation[j]);
            assert.ok(near(pos,model.vertices.subarray(i,i+3)),model.name);
            assert.ok(near(rotate(normal,rotation),model.vertices.subarray(i+3,i+6)),model.name);
          }
          poses++;vertices+=points.length;
        }
      }
      check();
      for(const [n,sequence] of [...watchTurns,data.machine.solution].entries()){
        const clip=g.animations[n];
        assert.equal(clip.extras.sequence,sequence);
        let state=snap.s;
        for(const [idx,key] of Array.from(sequence).entries()){
          state=watchStep(plan,state,key);
          roomArticulate(hall,watchNeedles(state.dials),watchTurns.indexOf(key)%3,0,false);
          check(clip,13*idx+12);
        }
        if(n===6)assert.equal(state.dials,post.goal);
      }
      const tour=g.animations.at(-1);
      assert.equal(tour.channels.length,6);
      assert.equal(tour.extras.guide,tourGuide(room));
      const [x,y,z]=g.nodes.find(n=>n.camera===1).translation;
      assert.deepEqual([x,z],[roomX(room.start),roomZ(room.start)]);
      assert.ok(y>1.5);
    }
  }
  assert.equal(found.size,Object.keys(watches).length);
  t.diagnostic(JSON.stringify({machines:found.size,poses,vertices}));
});

test('The three turntables export a solo object at ground level without the room',()=>{
  const plan=watchPlan('Thalassa Mnémique','lanterns'),room=roomPlan(plan,plan.posts[0]);
  const hall=buildWatchRoom(buildWatchStreet(plan),room);
  for(let i=0;i<3;i++){
    const scene=buildExhibit(hall,i);
    const {snap,frame}=modelFixture(hall);
    const orbit={index:i,yaw:.42,pitch:-.241,zoom:1.04};
    snap.station.visit.orbit=orbit;
    frame.camera=exhibitView(scene,orbit);
    const data=workshopSurvey(scene,snap);
    const both=parse(encodeWorkshop(scene,maps,frame,data)).g;
    const solo=parse(encodeWorkshop(scene,maps,frame,data,true)).g;
    assert.equal(both.meshes.length,3);
    assert.equal(solo.meshes.length,1);
    assert.deepEqual(both.nodes.find(n=>n.camera===0).translation,frame.camera.eye);
    const subject=data.displays[i].name;
    assert.equal(solo.meshes[0].name,subject);
    for(const g of [both,solo]){
      assert.equal(g.animations.length,1);
      const turn=g.animations[0];
      assert.equal(g.nodes[turn.channels[0].target.node].name,subject);
      assert.equal(g.accessors[turn.samplers[0].input].count,33);
      assert.equal(g.scenes[0].extras.exhibit,i);
    }
    const node=solo.nodes.find(n=>n.mesh===0);
    const y=Math.min(...solo.meshes[0].primitives.map(p=>solo.accessors[p.attributes.POSITION].min[1]));
    assert.ok(Math.abs(y*(node.scale?.[1]||1)+node.translation[1])<1e-6);
  }
});

test('All 1,588 animated routes stay over real walkable tiles and stop at three vitrines',t=>{
  let rooms=0,frames=0;
  for(const world of Object.keys(routes)){
    const plan=watchPlan(world);
    for(const [index,post] of plan.posts.entries()){
      const room=roomPlan(plan,post),guide=tourGuide(room),keys=tourFrames(room,guide);
      const walk=guide.slice(0,guide.indexOf('E')+1),state=tourReplay(room,walk);
      const snap={selected:0,s:{dials:post.start,index},station:{log:{walk,state},turns:watchNeedles(post.start),
        solved:false,seen:state.lit,best:0}};
      const data=workshopSurvey({room,plan,models:[],track:{id:plan.id}},snap);
      assert.deepEqual(workshopVisit(data).state,state);
      assert.equal(data.tour.next,guide.slice(walk.length));
      assert.ok(data.card.cabinets.length>=4);
      assert.ok(!room.stops.some(i=>data.card.cabinets.includes(i)));
      for(const lang of ['fr','en'])assert.doesNotMatch(workshopNotes(data,lang),/undefined|NaN|\[object /);
      assert.equal(keys.at(-1).done,true);
      assert.equal(keys.at(-1).lit,7);
      assert.equal(keys.at(-1).eye[0],roomX(room.start));
      assert.equal(keys.at(-1).eye[2],roomZ(room.start));
      const stamps=new Set();
      let previous=-1;
      for(const k of keys){
        assert.ok(k.time>previous&&Math.abs(Math.hypot(...k.rotation)-1)<1e-7);
        const tile=Math.round(k.eye[0]/roomStep+5)+11*Math.round(k.eye[2]/roomStep+5);
        assert.ok(room.tiles.includes(tile));
        if(k.stamp>=0){
          stamps.add(k.stamp);
          assert.equal(k.stamp===3?tile:room.nearby[tile],k.stamp===3?room.start:k.stamp);
        }
        previous=k.time;
      }
      assert.equal(stamps.size,4);
      frames+=keys.length;rooms++;
    }
  }
  assert.equal(rooms,1588);
  t.diagnostic(JSON.stringify({rooms,frames}));
});

test('The four GLB pieces keep their pivot, scale, camera and complete gesture at every sample',t=>{
  const plan=watchPlan('Thalassa Mnémique'),street=buildWatchStreet(plan);
  let models=0,keys=0;
  for(const stock of Object.keys(craftName)){
    const room=roomPlan(plan,plan.posts[0]);
    room.card.stock=stock;
    const hall=buildWatchRoom(street,room),scene=buildExhibit(hall,3);
    const {snap,frame}=modelFixture(hall);
    tickStand(scene,.671,false);
    frame.camera=exhibitView(scene,{yaw:Math.PI*.796,pitch:-.418,zoom:1.074});
    const data=workshopSurvey(scene,snap);
    for(const isolate of [true,false]){
      const {g,read}=parse(encodeWorkshop(scene,null,frame,data,isolate));
      const {source,scale,height,model}=scene.stand;
      const link=isolate?source:model;
      assert.deepEqual(g.animations.map(a=>a.name),['Geste','Plateau']);
      assert.equal(g.meshes.length,isolate?4:6);
      const root=g.scenes[0],plate=g.nodes[root.nodes[0]];
      assert.equal(root.extras.item,stock);
      assert.equal(root.extras.scale,isolate?1:scale);
      assert.equal(root.extras.phase,model.phase);
      assert.equal(plate.name,'Établi');
      assert.deepEqual(plate.children.slice(0,4).map(n=>g.nodes[n].name),['socle','corps','garniture','mobile']);
      const foot=g.meshes[0].primitives;
      const low=Math.min(...foot.map(s=>g.accessors[s.attributes.POSITION].min[1]));
      if(isolate)assert.equal(low,0);
      else assert.ok(low>=height&&low<height+.002);
      const mobile=plate.children[3],node=g.nodes[mobile],joint=node.extras.action;
      const clip=g.animations[0];
      assert.equal(clip.channels.length,1);
      const track=clip.channels[0];
      assert.equal(track.target.node,mobile);
      const {input,output}=clip.samplers[track.sampler];
      const p=link.craft.action.pivot;
      assert.ok(Math.abs(joint.pivot[1]-p[1]+(isolate?.001:0))<1e-6);
      assert.equal(g.accessors[input].count,121);
      assert.deepEqual(g.accessors[input].max,[4]);
      for(let i=0;i<=120;i++){
        const [seconds]=read(input,i),v=read(output,i);
        const {roll,yaw,rise,slide}=craftPose(link.craft.action,model.phase+seconds/4);
        if(track.target.path==='rotation'){
          assert.ok(near(rotate([1,0,0],v),[Math.cos(roll)*Math.cos(yaw),-Math.sin(roll),-Math.cos(roll)*Math.sin(yaw)]));
        }else assert.ok(near(v,[p[0]+slide,joint.pivot[1]+rise,p[2]]));
        keys++;
      }
      const camera=g.nodes.find(n=>n.camera===0);
      const [x,y,z]=frame.camera.eye;
      assert.ok(near(camera.translation,isolate?[x/scale,(y-height)/scale-.001,z/scale]:frame.camera.eye));
      models++;
    }
  }
  assert.equal(models,32);
  t.diagnostic(JSON.stringify({models,keys}));
});
