import test from 'node:test';
import assert from 'node:assert/strict';
import { watchPlan } from '../src/game/watch/round.js';
import { roomPlan } from '../src/game/watch/roomPlans.js';
import { craftName } from '../src/game/watch/shopFloor.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { buildWatchRoom } from '../src/game/watch/roomHall.js';
import { buildExhibit } from '../src/game/watch/roomExhibit.js';
import { animateCraft } from '../src/game/watch/craftMotion.js';
import { projectWatchPoint,watchLight } from '../src/game/watch/view.js';
import { craftBrief } from './bibleCite/craftBrief.js';
import { craftFloor,tooling } from './bibleCite/craftModel.js';
import { spriteNotes } from './bibleCite/craftKit.js';
import { roofCamera,roofPin } from './bibleCite/roofPlate.js';
import {
  craftAtlas,craftViews,craftFrames,craftPainter,craftLayer,craftLayout
} from './bibleCite/craftPlates.js';

function* stands(){
  const plan=watchPlan('Thalassa Mnémique'),street=buildWatchStreet(plan);
  for(const stock of Object.keys(craftName)){
    const room=roomPlan(plan,plan.posts[0]);
    room.card.stock=stock;
    const hall=buildWatchRoom(street,room);
    const scene=buildExhibit(hall,3);
    const light=watchLight(scene,0,true,{gameSky:'day'});
    assert.equal(scene.stand.source.craft.item,stock);
    yield {source:scene.stand.source,light};
  }
}

test('All 16 animated workshop props keep one ground pin across eight bearings and a full loop',t=>{
  let vertices=0,frames=0,briefs=0,margin=Infinity,near=Infinity,far=0;
  const texts=new Set();
  for(const {source,light} of stands()){
    const frozen=source.vertices.slice();
    const phase=7/96;
    const object=craftAtlas(source,phase);
    const plan=craftLayout(object,light);
    assert.deepEqual(plan.layerOrder,tooling);
    assert.equal(object.joint.pivot[1],source.craft.action.pivot[1]-craftFloor(source));
    assert.equal(craftFloor(object.model),0);
    for(const [k,lang] of ['fr','en'].entries()){
      const [text]=spriteNotes(plan,lang);
      assert.equal(text,craftBrief[object.item][k]);
      assert.ok(text.length>=108);
      assert.ok(!texts.has(text));
      texts.add(text);briefs++;
    }
    const start=object.model.vertices.slice();
    for(let i=0;i<craftViews;i++){
      const view=roofCamera(object,i);
      const pin=projectWatchPoint(view,0,0,0);
      assert.ok(Math.hypot(pin[0]-roofPin[0],pin[1]-roofPin[1])<1e-8);
      for(let j=0;j<craftFrames;j++){
        animateCraft(object.model,phase+j/craftFrames);
        const {vertices:v}=object.model;
        for(let p=0;p<v.length;p+=10){
          const [x,y,z]=projectWatchPoint(view,v[p],v[p+1],v[p+2]);
          margin=Math.min(margin,x,y,384-x,384-y);
          near=Math.min(near,z);far=Math.max(far,z);
          vertices++;
        }
        frames++;
      }
    }
    animateCraft(object.model,phase+1);
    assert.deepEqual(object.model.vertices,start);
    assert.deepEqual(source.vertices,frozen);
  }
  t.diagnostic(JSON.stringify({briefs,frames,vertices,margin,near,far}));
  assert.equal(briefs,32);
  assert.equal(frames,2048);
  assert.ok(margin>=14.999999);
  assert.ok(near>51.5&&far<54.5);
});

test('Depth ownership and antialiasing use the same coverage on every material map',t=>{
  let views=0,opaque=0,fringe=0,lights=0,dark=0;
  for(const {source,light} of stands()){
    const frozen=source.vertices.slice();
    const prop=craftAtlas(source,.25);
    const paint=craftPainter(prop,light,2);
    const item=paint(1),{indices,sheets}=item;
    const full=new Uint32Array(sheets.lit.buffer);
    const plates=tooling.map((_,k)=>new Uint32Array(craftLayer(item,k).buffer));
    const maps=Object.values(sheets);
    for(let i=0;i<indices.length;i++){
      const k=i*4,alpha=sheets.lit[k+3];
      if(!alpha){assert.equal(indices[i],0);continue;}
      const owner=indices[i]-1;
      assert.ok(owner>=0&&owner<4);
      assert.equal(full[i],plates[owner][i]);
      for(let p=0;p<4;p++)if(p!==owner)assert.equal(plates[p][i],0);
      for(const field of maps)assert.equal(field[k+3],alpha);
      if(alpha===255)opaque++;else fringe++;
      if(sheets.emission[k])lights++;
      if(sheets.shadow[k]<128)dark++;
      const {normal:n}=sheets;
      assert.ok(Math.abs(Math.hypot(n[k]-127.5,n[k+1]-127.5,n[k+2]-127.5)-127.5)<.874);
    }
    const front=paint(0,0,-1,false);
    const shifted=paint(0,1,-1,false);
    assert.notDeepEqual(front.sheets.lit,shifted.sheets.lit);
    assert.deepEqual(paint(0,0,-1,false),front);
    assert.throws(()=>paint(8));assert.throws(()=>paint(0,16));
    assert.throws(()=>paint(0,1,4));
    assert.deepEqual(source.vertices,frozen);
    views++;
  }
  t.diagnostic(JSON.stringify({views,opaque,fringe,lights,dark}));
  assert.equal(views,16);
  assert.ok(opaque>200000&&fringe>10000&&lights>0&&dark>5000);
});
