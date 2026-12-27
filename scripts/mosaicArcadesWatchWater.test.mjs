import test from 'node:test';
import assert from 'node:assert/strict';
import { watchPlan } from '../src/game/watch/round.js';
import { buildWatchStreet,waterLine } from '../src/game/watch/streets.js';
import { surface } from '../src/game/watch/mesh.js';
import { watchView,watchLight,walkEye } from '../src/game/watch/view.js';
import { watchInstances,watchGBuffer,rasterWatch,watchFront } from '../src/game/watch/software.js';
import { watchReflection } from '../src/game/watch/reflection.js';
import { watchPrecipitation,watchResolve } from '../src/game/watch/resolve.js';
import { precipitation } from '../src/game/sceneDaylight.js';
import { shadeWatch } from '../src/game/watch/shading.js';
import { materialTile } from '../src/game/sceneOptics.js';

test('The reflected camera only sees the dry portions of the quays, with one cached target per pose',()=>{
  const plan=watchPlan('Thalassa Mnémique'),scene=buildWatchStreet(plan),items=watchInstances(scene);
  const target=watchReflection(),textures={detail:materialTile()};
  const light=watchLight(scene,0,false,{gameSky:'day'});
  for(const [w,h] of [[288,168],[168,288]]){
    const view=watchView(walkEye(plan,877),-Math.PI/2,-.26,w,h);
    const main=watchGBuffer(w,h),options={mask:15,tier:{mirrorDivisor:2},seconds:0};
    assert.equal(target(items,view,light,textures,options,main),null);
    rasterWatch(main,items,view,light,null,102);
    const mirror=target(items,view,light,textures,options,main);
    assert.ok(mirror);
    assert.equal(mirror.tags.includes(surface.water),false);
    assert.ok(mirror.tags.some(tag=>tag!==0));
    const [x,y,z]=view.eye;
    const reflected=watchView([x,2*waterLine-y,z],view.yaw,-view.pitch,mirror.w,mirror.h);
    const {up,forward,focus,halfH,eye}=reflected;
    for(let i=0;i<mirror.depth.length;i++)if(mirror.depth[i]){
      const dy=forward[1]+(halfH-Math.floor(i/mirror.w)-.5)*up[1]/focus;
      assert.ok(eye[1]+dy/mirror.depth[i]>=waterLine-.00001);
    }
    const before=shadeWatch(main,view,light,textures,options).slice();
    const after=shadeWatch(main,view,light,{...textures,mirror},options);
    let count=0;
    for(let i=0;i<after.length;i++)if(after[i]!==before[i]){
      assert.equal(main.tags[i>>2],surface.water);
      count++;
    }
    assert.ok(count>w*h/20);
    const flag=mirror.rgba[0]^255;
    mirror.rgba[0]=flag;
    target(items,view,light,textures,{...options,seconds:1},main);
    assert.equal(mirror.rgba[0],flag);
    const copy=mirror.rgba.slice();
    target(items,{...view,yaw:view.yaw+.1},light,textures,options,main);
    assert.ok(copy.some((c,i)=>c!==mirror.rgba[i]));
  }
});

test('All twelve weather fields respect geometry, motion, opacity and effect settings',()=>{
  const w=256,h=144,view=watchView([5,2,-3],.38,.1,w,h);
  const buffer=watchGBuffer(w,h),full={tier:{particles:1},mask:15,seconds:25};
  assert.equal(Object.keys(precipitation).length,12);
  for(const weather of Object.keys(precipitation)){
    const light={weather};
    buffer.depth.fill(1);
    assert.equal(watchPrecipitation(buffer,view,light,full),0);
    buffer.depth.fill(0);
    for(const override of [{mask:11},{still:true},{tier:{particles:0}}])
      assert.equal(watchPrecipitation(buffer,view,light,{...full,...override}),0);
    assert.ok(watchPrecipitation(buffer,view,light,full)>0,weather);
    assert.ok(buffer.rgba.every((c,i)=>i%4!==3||c===0));
  }
  assert.equal(watchPrecipitation(buffer,view,{weather:null},full),0);
});

test('The software facade atlas shares relief only with its own colour sheet',()=>{
  const data=new Uint8ClampedArray(1024*512*4);
  const a={width:1024,height:512,data};
  assert.equal(watchFront(null,true),null);
  assert.equal(watchFront(a,false),a);
  const j=(320*1024+64)*4;
  data.set([220,250,250,255],j);
  const b=watchFront(a,true),f=b.field;
  assert.equal(watchFront(a,true),b);
  assert.equal(b.data,a.data);
  assert.equal(f.length,data.length);
  assert.equal(f[j+3],Math.trunc((220*.39+250*.61-168)*3));
  assert.ok(f[j-4]<128&&f[j+4]>128);
  assert.ok(f[j-4096+1]<128&&f[j+4096+1]>128);
  assert.ok(f[j-4+2]<f[j-8+2]);
  assert.equal(watchFront({...a,data:new Uint8ClampedArray(data.length)},true).field[j+3],0);
});

test('Edge filtering keeps the alpha, a flat field and an aligned edge intact',()=>{
  for(const [w,h] of [[25,19],[1,1],[9,28]]){
    const buf=watchGBuffer(w,h),out=buf.rgba.slice();
    for(const oblique of [false,true]){
      for(let i=0;i<w*h;i++){
        const c=oblique?i%w>Math.floor(i/w)*.65:i%w>w/2;
        buf.rgba.set([c?65:243,c?96:234,c?164:221,112+i%89],4*i);
      }
      watchResolve(buf,out,false);
      assert.ok(out.every((b,i)=>b===buf.rgba[i]));
      watchResolve(buf,out,true);
      assert.ok(out.every((b,i)=>i%4!==3||b===buf.rgba[i]));
      assert.equal(out.some((b,i)=>b!==buf.rgba[i]),oblique&&w>1);
    }
  }
});
