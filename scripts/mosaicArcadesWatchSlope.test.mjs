import test from 'node:test';
import assert from 'node:assert/strict';
import { faceNormal,lightHeights,watchShadow } from '../src/game/watch/lighting.js';
import { watchInstances,rasterWatch,watchGBuffer } from '../src/game/watch/software.js';
import { meshBuilder,addQuad,addBox } from '../src/game/kart/kartMeshPrimitives.js';
import { bakeMesh } from '../src/game/watch/mesh.js';
import { watchView } from '../src/game/watch/view.js';

const unit=(x,y,z)=>[x,y,z].map(n=>n/Math.hypot(x,y,z));
const list=m=>watchInstances({models:[bakeMesh('receiver',m,[[0,0,0,0,1]])]});

test('Slopes receive the correct plane height without dark bands at any of the three scales',t=>{
  let cases=0,samples=0,constantBias=0;
  for(const [extent,size] of [[16,512],[32,640],[256,768]]){
    // Stay inside the renderer’s -10 m clear plane at all resolutions.
    const scale=Math.min(1.95,extent/12);
    for(const [dx,dz] of [[0,0],[.636,-1.85],[-1.2,-2.36],[4,.3],[.08,4.7],[-.115,.337]]){
      const m=meshBuilder();
      const P=(u,v)=>[u*scale,(u*dx+v*dz)*scale,v*scale];
      addQuad(m,P(-1,-1),P(-1,1),P(1,1),P(1,-1));
      const n=unit(-dx,1,-dz);
      const packed=faceNormal(...n);
      for(const light of [[-.36,1,.62],[1,1,.11],[-.33,1,-.28],[0,1,0],[.082,1,.104]]){
        const sun=unit(...light);
        if(n.reduce((a,x,i)=>a+x*sun[i],0)<.072)continue;
        const map=lightHeights(list(m),size,sun,extent);
        for(let i=0;i<43;i++)for(let j=0;j<37;j++){
          const [x,y,z]=P((i-21)*.02731,(j-18)*.0317);
          const direct=watchShadow(map,x,y,z,packed);
          if(direct!==1)assert.fail(JSON.stringify({dx,dz,i,j,sun,extent,direct}));
          if(watchShadow(map,x,y,z)<.99)constantBias++;
          samples++;
        }
        cases++;
      }
    }
  }
  assert.ok(cases>=54&&constantBias>8000);
  t.diagnostic(JSON.stringify({cases,samples,constantBias}));
});

test('A separate lip still casts a continuous soft shadow and only the lit pass stores normals',()=>{
  const m=meshBuilder();
  addBox(m,0,0,0,.9,.42,.8,'#efd09a');
  const items=list(m),sun=unit(.051,1,.031),plane=faceNormal(0,1,0);
  const height=lightHeights(items,512,sun,16);
  const values=Array.from({length:151},(_,i)=>watchShadow(height,i*.004,0,.123,plane));
  assert.ok(values[0]<.61);
  assert.equal(values.at(-1),1);
  assert.ok(values.some(x=>x>.63&&x<.98));
  for(let i=1;i<values.length;i++)assert.ok(values[i]>=values[i-1]-1e-6&&values[i]-values[i-1]<.058);
  const view=watchView([0,.23,2.4],0,0,200,160);
  const a=watchGBuffer(200,160),b=watchGBuffer(200,160,true);
  for(const buffer of [a,b])rasterWatch(buffer,items,view,{sun});
  assert.equal(a.normals,null);
  assert.equal(b.normals[100+80*200],faceNormal(0,0,1));
  assert.equal(b.normals.byteLength,4*b.w*b.h);
  for(const key of ['depth','color','tags','diffuse'])assert.deepEqual(a[key],b[key]);
});
