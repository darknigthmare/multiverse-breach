import test from 'node:test';
import assert from 'node:assert/strict';
import { watchPlan } from '../src/game/watch/round.js';
import { roomPlan } from '../src/game/watch/roomPlans.js';
import { craftName } from '../src/game/watch/shopFloor.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { buildWatchRoom } from '../src/game/watch/roomHall.js';
import { buildExhibit,exhibitView } from '../src/game/watch/roomExhibit.js';
import { tickStand } from '../src/game/watch/craftStand.js';
import { shadeStand } from '../src/game/watch/craftSurface.js';
import { materialTile } from '../src/game/sceneOptics.js';
import { projectWatchPoint,watchView,watchLight } from '../src/game/watch/view.js';
import { watchLightField,lightHeights } from '../src/game/watch/lighting.js';
import { watchGBuffer,rasterWatch,watchInstances } from '../src/game/watch/software.js';
import { shadeWatch } from '../src/game/watch/shading.js';
import { watchResolve } from '../src/game/watch/resolve.js';

function* stands(){
  const plan=watchPlan('Thalassa Mnémique'),street=buildWatchStreet(plan);
  for(const stock of Object.keys(craftName)){
    const room=roomPlan(plan,plan.posts[0]);
    room.card.stock=stock;
    const hall=buildWatchRoom(street,room);
    yield buildExhibit(hall,3);
  }
}

test('Moving details and their directional shadows match a full software frame, including antialiasing',t=>{
  const w=148,h=155;
  let frames=0,dirty=0,pixels=0,updates=0;
  const full=watchGBuffer(w,h,true),patches=watchGBuffer(w,h,true),detail=materialTile();
  const a=new Uint8ClampedArray(w*h*4),b=a.slice();
  for(const scene of stands()){
    const items=watchInstances(scene),zone=watchLightField(scene,items,128);
    const textures={zone,detail};
    const name=scene.stand.panel.item;
    const idle=scene.stand.source.vertices.slice();
    for(const [yaw,pitch,sky,mask,zoom] of [
      [0,-.104,'dusk',15,1.074],[Math.PI*.614,-.56,'day',1,1.31],
      [-1.238,-1.147,'night',0,.93],[Math.PI,.121,'dawn',9,1.421]
    ]){
      const orbit={yaw,pitch,zoom};
      const camera=exhibitView(scene,orbit);
      const view=watchView(camera.eye,yaw,pitch,w,h);
      const light=watchLight(scene,0,false,{gameSky:sky});
      const opts={mask,index:0,tier:{shadowSize:192},smooth:true};
      const previous=textures.stand;
      for(const phase of [0,.121,.263,.429,.559,.699,.79,.972,0]){
        tickStand(scene,phase,false);
        const shadow=mask&1?lightHeights(items,192,light.sun,scene.extent):null;
        rasterWatch(full,items,view,light,null,102);
        shadeWatch(full,view,light,{detail,zone,shadow},opts);
        watchResolve(full,a,true);
        const rows=shadeStand(patches,items,view,light,textures,opts,scene);
        watchResolve(patches,b,true);
        const bad=a.findIndex((k,i)=>b[i]!==k);
        assert.equal(bad,-1,[name,phase,yaw,a[bad],b[bad]].join(' '));
        assert.notEqual(textures.stand,previous);
        if(phase)updates++;
        for(let j=0;j<h;j++)dirty+=Math.max(0,rows[2*j+1]-rows[2*j]);
        frames++;pixels+=w*h;
      }
    }
    assert.deepEqual(scene.stand.source.vertices,idle);
  }
  assert.equal(frames,576);
  assert.ok(dirty<pixels*.38);
  t.diagnostic(JSON.stringify({frames,pixels,dirty,updates}));
});

test('The four faces and moving tools stay inside the orbit at neutral zoom',t=>{
  let projected=0,min=Infinity;
  for(const scene of stands()){
    for(let i=0;i<32;i++){
      const pitch=[-.104,-1.147,.121,-.411][Math.floor(i/8)],yaw=i*Math.PI/4;
      const orbit={pitch,yaw,zoom:1.074};
      const {eye}=exhibitView(scene,orbit);
      assert.ok(Math.hypot(eye[0],eye[2])<4.17);
      const view=watchView(eye,yaw,pitch,480,306);
      tickStand(scene,i/32,false);
      for(const {vertices:v} of scene.models.slice(0,2)){
        for(let j=0;j<v.length;j+=10){
          if(v[j+1]<0)continue;
          const [u,h]=projectWatchPoint(view,v[j],v[j+1],v[j+2]);
          min=Math.min(min,u,h,view.width-u,view.height-h);
          projected++;
        }
      }
    }
  }
  t.diagnostic(JSON.stringify({projected,min}));
  assert.ok(min>5);
});
