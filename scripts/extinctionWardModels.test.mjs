import test from 'node:test';
import assert from 'node:assert/strict';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';
import { getExtinctionArena } from '../src/game/extinctionArena.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { quarterStreet } from '../src/game/extinctionWard/street.js';
import { watchInstances } from '../src/game/watch/software.js';
import { watchMaps } from './bibleCite/watchModel.js';
import { arenaSurvey,encodeArena } from './bibleCite/arenaModel.js';
import { streetKeys,lotPieces } from './bibleCite/arenaOptics.js';
import { terrainPrimitive } from './bibleCite/arenaGeometry.js';
import { pavingMaps } from './bibleCite/arenaLayers.js';
import { quarterSheet } from './bibleCite/arenaPaper.js';

const decoder=new TextDecoder();
function document(bytes){
  const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  assert.equal(data.getUint32(0,true),0x46546c67);
  assert.equal(data.getUint32(8,true),data.byteLength);
  return JSON.parse(decoder.decode(bytes.subarray(20,20+data.getUint32(12,true))));
}

function meshArea(gltf,node){
  const item=gltf.nodes[node];
  const own=item.mesh===undefined?0:gltf.meshes[item.mesh].primitives.reduce((sum,p)=>
    sum+gltf.accessors[p.attributes.POSITION].count/3,0);
  return (item.children||[]).reduce((sum,n)=>sum+meshArea(gltf,n),own);
}

test('All FPS dioramas keep fourteen complete camera frames and a closed tour',t=>{
  const stats={models:0,lenses:0,vertices:0,clearance:Infinity,keys:0,triangles:0,cover:0,maps:0};
  const modes=['extraction','last_signal','infestation','hunt'];
  // Geometry-only fixtures. Chromium checks the real PNG streams, textures
  // and all twenty-four original dioramas through arenaCrates.py.
  const plate=new Uint8Array([0x89,80,78,71]);
  const fronts=Object.fromEntries(watchMaps.map(k=>[k,plate]));
  for(const world of horizonWorlds()){
    const arena=createExtinctionResonance(getExtinctionArena(modes[stats.models%4]),world);
    const scene=quarterStreet(arena,world),instances=watchInstances(scene);
    const state={arena,px:.432,py:3.71,angle:.315,t:42,jumpHeight:.645};
    const survey=arenaSurvey(scene,state,900,450,{gameEffects:'15',gameSky:'night'});
    const {base,data}=survey;
    assert.equal(data.time,23);
    const maps=new Map(base.ranges.filter(r=>!['lamp','gold'].includes(r.key)).map(r=>
      [r.key,['enamel','floor'].includes(r.key)?fronts:{albedo:plate}]));
    const gltf=document(encodeArena(scene,survey,fronts,maps));
    assert.deepEqual(gltf.scenes[0].extras.geometry,data.geometry);
    const nodes=gltf.scenes[0].nodes;
    const count=name=>meshArea(gltf,nodes.find(id=>gltf.nodes[id].name===name));
    assert.equal(count('Terrain'),base.data.length/24);
    assert.equal(count('Rue'),scene.count/3);
    const camera=gltf.nodes.find(n=>n.camera===0);
    assert.deepEqual(camera.translation,[.432,arena.eyeHeight+.645,-3.71]);
    assert.ok(Math.abs(gltf.cameras[0].perspective.yfov-2*Math.atan(225/(900*.78)))<1e-8);
    assert.equal(gltf.cameras.length,16);
    const {keys,times}=streetKeys(data.street);
    assert.equal(times[0],0);
    assert.equal(times.at(-1),28);
    assert.ok(times.slice(1).every((v,i)=>v>times[i]));
    for(let i=0;i<keys.length;i+=4){
      assert.ok(Math.abs(Math.hypot(...keys.slice(i,i+4))-1)<1e-8);
      if(i)assert.ok(keys.slice(i,i+4).reduce((sum,v,j)=>sum+v*keys[i+j-4],0)>.97);
    }
    for(let i=0;i<4;i++)assert.ok(Math.abs(keys[i]+keys.at(i-4))<1e-8);
    stats.keys+=times.length;
    const layout=quarterSheet(scene,data);
    assert.equal(layout.match(/data-lot="/g)?.length,28);
    // A site may itself have “Infinity” in the name. Check coordinates.
    for(const [,value] of layout.matchAll(/ (?:d|x|cx|y|cy|r|width|height|font-size)="([^"]+)"/g)){
      assert.doesNotMatch(value,/NaN|Infinity|undefined/);
    }
    for(const shot of data.street){
      const parts=lotPieces(instances,scene.plan.lots[shot.number-1]);
      assert.equal(parts.length,shot.garden?4:2);
      const n=gltf.nodes.find(node=>node.camera===shot.number);
      const lens=gltf.cameras[n.camera].perspective;
      const [x0,y0,z0]=n.translation,[x,y,z,w]=n.rotation;
      // Recover camera basis from the exported quaternion, separately
      // from the trigonometric projection used to fit each view.
      const ax=1-2*(y*y+z*z),ay=2*(x*y+z*w),az=2*(x*z-y*w);
      const bx=2*(x*y-z*w),by=1-2*(x*x+z*z),bz=2*(y*z+x*w);
      const cx=2*(x*z+y*w),cy=2*(y*z-x*w),cz=1-2*(x*x+y*y);
      const zoom=360/Math.tan(lens.yfov/2);
      for(const {model:{vertices:p},c,s,k,x:tx,y:ty,z:tz} of parts){
        for(let i=0;i<p.length;i+=10){
          const u=tx-x0+k*(c*p[i]+s*p[i+2]),v=ty-y0+k*p[i+1],d=tz-z0+k*(c*p[i+2]-s*p[i]);
          const depth=-(u*cx+v*cy+d*cz);
          const a=Math.abs((u*ax+v*ay+d*az)*zoom/depth),b=Math.abs((u*bx+v*by+d*bz)*zoom/depth);
          const margin=Math.min(640-a,360-b);
          if(!(margin>=29.51&&depth>lens.znear&&depth<lens.zfar))assert.fail(world+' '+shot.number+' cropped');
          stats.clearance=Math.min(margin,stats.clearance);
          stats.vertices++;
        }
      }
      stats.lenses++;
    }
    stats.triangles+=scene.count/3;
    stats.cover+=base.data.length/24;
    stats.maps+=gltf.images.length;
    stats.models++;
  }
  assert.equal(stats.lenses,7350);
  t.diagnostic(JSON.stringify(stats));
});

test('The arena surface normals agree with mesh winding, signed UV tangent and real shutter contacts',()=>{
  let checked=0;
  for(const mode of ['extraction','last_signal','infestation','hunt']){
    const world='Thalassa Mnémique';
    const arena=createExtinctionResonance(getExtinctionArena(mode),world);
    const scene=quarterStreet(arena,world),state={arena,px:0,py:0,angle:0,t:5};
    const {data,base}=arenaSurvey(scene,state,540,348);
    const floor=pavingMaps(arena,data.floor.boxes,128,128);
    const open=pavingMaps(arena,[],128,128);
    assert.deepEqual(floor.normal,open.normal);
    assert.notDeepEqual(floor.orm,open.orm);
    for(const r of base.ranges){
      const {source:p,stride}=terrainPrimitive(base.data,r,true,true);
      assert.equal(stride,12);
      for(let j=0;j<p.length;j+=36){
        const ax=p[j+12]-p[j],ay=p[j+13]-p[j+1],az=p[j+14]-p[j+2];
        const bx=p[j+24]-p[j],by=p[j+25]-p[j+1],bz=p[j+26]-p[j+2];
        const side=(ay*bz-az*by)*p[j+3]+(az*bx-ax*bz)*p[j+4]+(ax*by-ay*bx)*p[j+5];
        assert.ok(side>0,r.key);
        const area=(p[j+18]-p[j+6])*(p[j+31]-p[j+7])-(p[j+19]-p[j+7])*(p[j+30]-p[j+6]);
        assert.equal(Math.sign(area),p[j+11]);
        assert.ok(Math.abs(p[j+8]*p[j+3]+p[j+9]*p[j+4]+p[j+10]*p[j+5])<1e-6);
        checked++;
      }
    }
  }
  assert.ok(checked>600);
});
