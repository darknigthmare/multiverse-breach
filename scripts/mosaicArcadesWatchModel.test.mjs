import test from 'node:test';
import assert from 'node:assert/strict';
import { lanternClosed } from '../src/game/watch/lanternPath.js';
import { lightPart } from '../src/game/watch/lanternState.js';
import { watchPlan,watchStart } from '../src/game/watch/round.js';
import { walkEye,watchLight } from '../src/game/watch/view.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import { encodeWatchModel,watchSurvey,watchMaps } from './bibleCite/watchModel.js';

function read(bytes){
  const u32=i=>new DataView(bytes.buffer).getUint32(i,true);
  assert.equal(u32(0),0x46546c67);
  assert.equal(u32(4),2);
  assert.equal(u32(8),bytes.length);
  assert.equal(u32(16),0x4e4f534a);
  const end=20+u32(12);
  const doc=JSON.parse(new TextDecoder().decode(bytes.subarray(20,end)));
  assert.equal(u32(end+4),0x004e4942);
  assert.equal(end+8+u32(end),bytes.length);
  assert.equal(doc.buffers[0].byteLength,u32(end));
  const binary=bytes.subarray(end+8);
  assert.ok(doc.bufferViews.every(v=>v.byteOffset%4===0&&v.byteLength>0&&v.byteOffset+v.byteLength<=binary.length));
  return {doc,binary};
}

function verifyPrimitive(doc,binary,p){
  const at=p.attributes,accessor=doc.accessors[at.POSITION],count=accessor.count;
  const view=doc.bufferViews[accessor.bufferView],stride=view.byteStride;
  const data=new DataView(binary.buffer,binary.byteOffset+view.byteOffset,view.byteLength);
  const width=at.TANGENT==null?36:60;
  assert.equal(stride,width);
  assert.equal(view.byteLength,count*width);
  assert.equal(count%3,0);
  assert.ok(doc.materials[p.material].doubleSided);
  assert.ok(Object.values(at).every(k=>doc.accessors[k].bufferView===accessor.bufferView&&doc.accessors[k].count===count));
  const f=i=>data.getFloat32(i,true);
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  let maxError=0;
  for(let i=0;i<view.byteLength;i+=stride){
    for(let j=0;j<3;j++){
      const n=f(i+j*4);
      min[j]=Math.min(min[j],n);max[j]=Math.max(max[j],n);
      const c=f(i+24+j*4);
      if(!(c>=0&&c<=1))throw Error('Vertex colour');
    }
    const a=f(i+12),b=f(i+16),c=f(i+20);
    maxError=Math.max(maxError,Math.abs(1-a*a-b*b-c*c));
    if(width===60){
      const u=f(i+36),v=f(i+40),x=f(i+44),y=f(i+48),z=f(i+52);
      if(!(u>0&&u<1&&v>0&&v<1&&Math.abs(f(i+56))===1))throw Error('Invalid watch UV or tangent');
      maxError=Math.max(maxError,Math.abs(1-x*x-y*y-z*z),Math.abs(x*a+y*b+z*c));
    }
  }
  assert.ok(maxError<.0001);
  assert.deepEqual(min,accessor.min);
  assert.deepEqual(max,accessor.max);
  return count/3;
}

for(const mode of ['watch','lanterns'])test(mode+' GLBs preserve the active models, camera, lights and walkable coordinates',t=>{
  const maps=Object.fromEntries(watchMaps.map((name,i)=>[name,new Uint8Array([0x89,80,78,71,i])]));
  let copies=0,geometry=0,models=0,cameras=0,lights=0,tiles=0;
  for(const world of Object.keys(KART_CURATED_TRACK_DESIGNS)){
    const plan=watchPlan(world,mode),scene=buildWatchStreet(plan),state=watchStart(plan);
    if(plan.lanterns){
      state.index=cameras%(plan.posts.length+1);
      state.phase=cameras%2;
    }
    const light=watchLight(scene,7,false,{gameSky:'night'}),camera={eye:walkEye(plan,state.at),pitch:-.11,yaw:.41};
    const bytes=encodeWatchModel(scene,maps,{state,camera,light,width:844,height:390});
    const {doc,binary}=read(bytes);
    const survey=watchSurvey(scene,state);
    assert.equal(survey.world,world);
    assert.equal(survey.posts.length,plan.posts.length);
    assert.equal(survey.street.length,plan.street.tiles.length);
    tiles+=survey.street.length;
    const root=doc.scenes[0];
    const visible=scene.models.filter(m=>lightPart(m.when,state));
    assert.equal(doc.meshes.length,visible.length);
    assert.deepEqual(survey.models.map(m=>m.name),visible.map(m=>m.name));
    assert.equal(survey.version,plan.version);
    assert.equal(survey.route,plan.slot);
    if(plan.lanterns){
      assert.deepEqual(survey.bridges,root.extras.bridges);
      assert.deepEqual(survey.switches,root.extras.switches);
      assert.equal(survey.phase,state.phase);
      assert.equal(survey.switches.length,3);
      assert.equal(survey.bridges.length,plan.street.bridges.length);
      for(const b of survey.bridges){
        assert.equal(b.closed,lanternClosed(plan,state,b.tile));
        assert.equal(doc.meshes.some(m=>m.name==='barrier-'+(b.station-1)),b.closed);
      }
    }
    for(const roof of scene.roofs)assert.deepEqual(doc.nodes.find(node=>node.name===roof.name).extras,roof);
    for(const [k,m] of visible.entries()){
      const node=doc.nodes[root.nodes[k]],mesh=doc.meshes[k];
      assert.equal(node.name,m.name);
      assert.equal(node.children.length,m.poses.length);
      const triangles=mesh.primitives.reduce((sum,p)=>sum+verifyPrimitive(doc,binary,p),0);
      assert.equal(triangles,m.count/3);
      geometry+=triangles*node.children.length;
      copies+=node.children.length;
      models++;
      for(const [j,id] of node.children.entries()){
        const item=doc.nodes[id],pose=m.poses[j],q=item.rotation||[0,0,0,1];
        assert.equal(item.mesh,k);
        assert.deepEqual(item.translation,pose.slice(0,3));
        assert.deepEqual(item.scale||[1,1,1],Array(3).fill(pose[4]));
        assert.ok(Math.abs(q[1]-Math.sin(pose[3]/2))<1e-7&&Math.abs(q[3]-Math.cos(pose[3]/2))<1e-7);
      }
    }
    const cam=doc.nodes.find(n=>n.camera===0);
    assert.deepEqual(cam.translation,camera.eye);
    const [x,y,z,w]=cam.rotation;
    const direction=[-2*(x*z+w*y),-2*(y*z-w*x),2*(x*x+y*y)-1];
    const expected=[Math.cos(camera.pitch)*Math.sin(camera.yaw),Math.sin(camera.pitch),-Math.cos(camera.pitch)*Math.cos(camera.yaw)];
    assert.ok(direction.every((n,i)=>Math.abs(n-expected[i])<1e-7));
    assert.equal(doc.cameras.length,1);
    cameras++;
    const list=doc.extensions.KHR_lights_punctual.lights;
    assert.equal(list.length,scene.lamps.length+plan.street.bridges.length+plan.posts.length+4+(plan.lanterns?3:0));
    assert.ok(list.every(l=>l.intensity>0&&l.color.every(c=>c>=0&&c<=1)));
    lights+=list.length;
    assert.equal(doc.images.length,4);
    for(const image of doc.images){
      const view=doc.bufferViews[image.bufferView];
      assert.deepEqual(binary.subarray(view.byteOffset,view.byteOffset+view.byteLength),maps[image.name]);
    }
  }
  assert.equal(tiles,mode==='watch'?283548:289643);
  assert.equal(cameras,525);
  t.diagnostic(JSON.stringify({geometry,copies,models,cameras,lights,tiles}));
});
