import test from 'node:test';
import assert from 'node:assert/strict';
import { watchPlan } from '../src/game/watch/round.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { projectWatchPoint,watchLight } from '../src/game/watch/view.js';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import { roofObject,roofCamera,roofPin,roofCell,roofPainter } from './bibleCite/roofPlate.js';
import { encodeWatchModel,watchMaps } from './bibleCite/watchModel.js';

test('The 4,725 printed lots and the street use identical vertices, materials and pickup sides. All eight views fit the shared pivot',t=>{
  let objects=0,views=0,parts=0,triangles=0,margin=Infinity,visits=0;
  const models=new Set();
  for(const world of Object.keys(KART_CURATED_TRACK_DESIGNS)){
    const scene=buildWatchStreet(watchPlan(world));
    for(let sector=1;sector<=9;sector++){
      const obj=roofObject(scene,sector),{block,model}=obj,v=model.vertices;
      const used=scene.models.find(m=>m.name===model.name);
      assert.ok(v.length===used.vertices.length&&v.every((c,i)=>c===used.vertices[i]));
      assert.equal(obj.parts.reduce((n,p)=>n+p.count,0),model.count);
      assert.equal(obj.parts.some(p=>p.name==='balconies'),block.outbound||block.returning);
      assert.ok(obj.scale>0&&obj.scale<70);
      objects++;parts+=obj.parts.length;triangles+=model.count/3;
      for(let bearing=0;bearing<8;bearing++){
        const view=roofCamera(obj,bearing);
        const [u,v0]=projectWatchPoint(view,0,0,0);
        assert.ok(Math.abs(u-roofPin[0])<1e-6&&Math.abs(v0-roofPin[1])<1e-6);
        const {eye,right:r,forward:f,up:a,focus}=view;
        let edge=Infinity;
        for(let i=0;i<v.length;i+=10){
          const x=v[i]-eye[0],y=v[i+1]-eye[1],z=v[i+2]-eye[2];
          const scale=focus/(x*f[0]+y*f[1]+z*f[2]);
          const dx=Math.abs((r[0]*x+r[2]*z)*scale);
          const dy=Math.abs((a[0]*x+a[1]*y+a[2]*z)*scale);
          edge=Math.min(edge,roofCell*.5-dx,roofCell*.5-dy);
        }
        visits+=model.count;
        assert.ok(edge>=14.999,world+' '+model.name+' '+bearing+' '+edge);
        margin=Math.min(margin,edge);views++;
      }
      if(models.has(block.kind))continue;
      models.add(block.kind);
      const camera=roofCamera(obj,1);
      const maps=Object.fromEntries(watchMaps.map(name=>[name,Uint8Array.of(137,80,78,71)]));
      const data=encodeWatchModel(scene,maps,{object:obj,camera,width:roofCell,height:roofCell,
        light:watchLight(scene,0,true,{gameSky:'day'}),state:{at:scene.plan.street.initial,index:0}});
      const length=new DataView(data.buffer).getUint32(12,true);
      const json=JSON.parse(new TextDecoder().decode(data.subarray(20,20+length)));
      assert.equal(json.scenes[0].extras.sector,sector);
      assert.equal(json.scenes[0].extras.kind,block.kind);
      assert.deepEqual(json.meshes.map(m=>m.name),obj.parts.map(p=>p.name));
      assert.equal(json.extensions.KHR_lights_punctual.lights.length,1);
      assert.ok(Math.abs(roofCell/2/Math.tan(json.cameras[0].perspective.yfov/2)-camera.focus)<1e-4);
    }
  }
  assert.equal(views,37800);
  assert.equal(models.size,26);
  t.diagnostic(JSON.stringify({objects,views,parts,triangles,margin,visits}));
});

test('The cutout painter clears the sky and keeps both detailed and subpixel opacity across parts',()=>{
  const scene=buildWatchStreet(watchPlan('Thalassa Mnémique'));
  const light=watchLight(scene,0,true,{gameSky:'dawn'});
  const draw=roofPainter(null,light,15);
  const object=roofObject(scene,2);
  for(const layer of ['all',...object.parts.map(p=>p.name)]){
    const rgba=draw(object,1,layer);
    let solid=0,soft=0;
    for(let i=0;i<rgba.length;i+=4){
      if(rgba[i+3]===255)solid++;
      else if(rgba[i+3])soft++;
      else if(rgba[i]||rgba[i+1]||rgba[i+2])assert.ok(false,'dirty transparent pixel');
    }
    assert.ok(solid>60&&soft>10,layer);
  }
  assert.throws(()=>roofObject(scene,0),Error);
  assert.throws(()=>roofCamera(object,8),Error);
  assert.throws(()=>draw(roofObject(scene,1),2,'balconies'),Error);
});
