import test from 'node:test';
import assert from 'node:assert/strict';
import { lightPart } from '../src/game/watch/lanternState.js';
import routes from '../src/game/districtRoutes.json' with {type:'json'};
import { roomPlan } from '../src/game/watch/roomPlans.js';
import { roomArticulate } from '../src/game/watch/roomMotion.js';
import { buildWatchRoom } from '../src/game/watch/roomHall.js';
import { deskCamera,dialCircles,pickDial } from '../src/game/watch/roomView.js';
import { watchPlan,watchNeedles } from '../src/game/watch/round.js';
import { buildWatchStreet,waterLine } from '../src/game/watch/streets.js';
import { placePoint } from '../src/game/watch/mesh.js';
import { watchView,watchLight,walkEye,projectWatchPoint } from '../src/game/watch/view.js';
import { watchInstances,watchGBuffer,rasterWatch } from '../src/game/watch/software.js';
import { watchLightField } from '../src/game/watch/lighting.js';
import { materialTile } from '../src/game/sceneOptics.js';
import { initialTier } from '../src/game/graphicsProfile.js';
import { expandWatchModels,instanceData,watchMirrorView,buildWatchGL } from '../src/game/watch/gl.js';

test('Merged and instanced districts agree on the position, normal, texture and finish of every mesh',()=>{
  for(const world of ['Thalassa Mnémique','Neon Requiem','Viridienne Ultime']){
    const scene=buildWatchStreet(watchPlan(world));
    const buffer=expandWatchModels(scene.models);
    let at=0;
    for(const model of scene.models){
      const {vertices,poses}=model,packed=instanceData(poses);
      for(const [j,pose] of poses.entries()){
        const c=packed[5*j+3],s=packed[5*j+4];
        const max=vertices.length-10;
        for(const i of [0,Math.floor(max/20)*10,max]){
          const a=vertices[i],b=vertices[i+1],d=vertices[i+2];
          const target=placePoint(a,b,d,pose);
          assert.ok(target.every((n,k)=>Math.abs(buffer[at+i+k]-n)<.000025));
          assert.ok(Math.abs(buffer[at+i]-packed[5*j]-c*a-s*d)<.000025);
          assert.ok(Math.abs(buffer[at+i+2]-packed[5*j+2]-c*d+s*a)<.000025);
          assert.ok(Math.abs(buffer[at+i+3]-(c*vertices[i+3]+s*vertices[i+5])/pose[4])<.00001);
          assert.ok(Math.abs(buffer[at+i+5]-(c*vertices[i+5]-s*vertices[i+3])/pose[4])<.00001);
          for(let k=6;k<=9;k++)assert.equal(buffer[at+i+k],vertices[i+k]);
        }
        at+=vertices.length;
      }
    }
    assert.equal(at,buffer.length);
  }
});

test('The planar camera fixes the waterline in screen space, including during a turn',()=>{
  for(const [w,h] of [[320,641],[768,432]])for(const yaw of [-1.6,-.5,0,.26,2.44]){
    const view=watchView([2,4.7,33],yaw,-.16,w,h),mirror=watchMirrorView(view);
    for(const offset of [-.57,0,.87]){
      const x=2+Math.sin(yaw+offset)*24,z=33-Math.cos(yaw+offset)*24;
      const a=projectWatchPoint(view,x,waterLine,z),b=projectWatchPoint(mirror,x,waterLine,z);
      assert.ok(Math.abs(a[0]-b[0])<.0001);
      assert.ok(Math.abs(a[1]+b[1]-h)<.0001);
      assert.ok(Math.abs(a[2]-b[2])<.0001);
    }
  }
});

// Check the renderer's resource ownership, texture feedback and attribute
// divisors independent of a device. Shader compilation belongs to the
// browser test in scripts/bibleCite.
function device(instanced,fail=false){
  const noop=()=>{},live=new Set(),textures=new Map(),divisors=new Map();
  let active=0,program=null,target=null,calls=0,batched=0;
  function draw(){
    for(const unit of program.units.values()){
      const texture=textures.get(unit);
      assert.ok(texture&&live.has(texture),'unbound texture '+unit);
      assert.ok(!target||target.color!==texture,'texture feedback');
    }
    calls++;
  }
  const angle={
    vertexAttribDivisorANGLE:(i,v)=>divisors.set(i,v),
    drawArraysInstancedANGLE(type,offset,n,copies){
      assert.ok(n>0&&copies>0);
      assert.equal(divisors.get(3),1);
      assert.equal(divisors.get(4),1);
      draw();batched++;
    }
  };
  const gl={
    getShaderPrecisionFormat:()=>({precision:23}),getExtension:()=>instanced?angle:null,
    TEXTURE0:100,FRAMEBUFFER_COMPLETE:1,getError:()=>0,
    getShaderParameter:()=>!fail,getShaderInfoLog:()=>'compile failure',getProgramParameter:()=>true,
    shaderSource:(s,src)=>{s.src=src;},attachShader:(p,s)=>{p.source+=s.src;},
    useProgram:p=>{program=p;},
    getUniformLocation:(p,key)=>{assert.ok(p.source.includes(key),key);return key;},
    uniform1i:(name,unit)=>program.units.set(name,unit),
    uniform3fv:(name,value)=>{assert.ok(name&&value.length===3&&value.every(Number.isFinite));},
    uniform1f:(name,value)=>{assert.ok(name&&Number.isFinite(value));},
    uniform2f:(name,x,y)=>{assert.ok(name&&Number.isFinite(x+y));},
    uniformMatrix4fv:(name,transpose,m)=>assert.ok(name&&!transpose&&m.length===16&&m.every(Number.isFinite)),
    activeTexture:i=>{active=i-100;},bindTexture:(_,id)=>textures.set(active,id),
    bindFramebuffer:(_,id)=>{target=id;},framebufferTexture2D:(_a,_b,_c,id)=>{target.color=id;},
    checkFramebufferStatus:()=>1,drawArrays:draw,
    audit:()=>({live:live.size,calls,batched,divisor:[...divisors.values()].some(Boolean)})
  };
  for(const type of ['Shader','Program','Texture','Buffer','Framebuffer','Renderbuffer']){
    gl['create'+type]=()=>{const id={type,source:'',units:new Map()};live.add(id);return id;};
    gl['delete'+type]=id=>{if(id)assert.ok(live.delete(id),'double deletion');};
  }
  for(const method of [
    'compileShader','bindAttribLocation','linkProgram','bindBuffer','bufferData','texImage2D','texParameteri',
    'generateMipmap','disable','enable','depthFunc','disableVertexAttribArray','enableVertexAttribArray',
    'vertexAttribPointer','vertexAttrib2f','vertexAttrib3f','viewport','clearColor','clear','depthMask',
    'bindRenderbuffer','framebufferRenderbuffer','renderbufferStorage','blendFunc','blendFuncSeparate',
    'copyTexSubImage2D','getContextAttributes','uniform4f'
  ])gl[method]=noop;
  return gl;
}

test('LOD changes resize, release and restore the two optical passes. Only water gets a mirror',()=>{
  for(const [world,instanced] of [['Thalassa Mnémique',true],['Neon Requiem',false]]){
    const plan=watchPlan(world),scene=buildWatchStreet(plan);
    const zone=watchLightField(scene,watchInstances(scene),128);
    const gl=device(instanced);
    const textures={zone,atlas:{data:new Uint8ClampedArray(1024*512*4)},detail:materialTile()};
    const renderer=buildWatchGL(gl,scene,textures);
    const view=watchView(walkEye(plan,plan.street.initial),0,-.093,720,405);
    const light=watchLight(scene,2,false,{gameSky:'night',gameWeather:'1'});
    for(const mode of ['quality','performance','balanced']){
      const tier=initialTier(mode);
      for(const mask of [0,15,1,2,4,8,7]){
        const stats=renderer.frame(view,light,{mask,tier,index:0,finish:false,seconds:2,still:false,smooth:mask>0});
        assert.equal(stats.instanced,instanced);
        assert.equal(stats.shadow,mask&1?tier.shadowSize:0);
        assert.equal(stats.reflection,scene.water&&mask&2?Math.floor(view.width/tier.mirrorDivisor):0);
        assert.equal(gl.audit().divisor,false);
      }
    }
    assert.equal(gl.audit().batched>0,instanced);
    renderer.dispose();
    assert.equal(gl.audit().live,0);
    const failed=device(instanced,true);
    assert.throws(()=>buildWatchGL(failed,scene,textures),Error);
    assert.equal(failed.audit().live,0);
  }
});

test('Changing the street flame switches handles, lights and barriers in both GL draw paths',()=>{
  const plan=watchPlan('Thalassa Mnémique','lanterns'),scene=buildWatchStreet(plan);
  const items=watchInstances(scene),zone=watchLightField(scene,items.filter(i=>!i.model.when),128);
  assert.ok(zone.blue);
  assert.equal(zone.blue.lamps.length,zone.lamps.length);
  assert.ok(zone.blue.field.some((n,i)=>n!==zone.field[i]));
  assert.ok(zone.blue.field.every((n,i)=>i%4===1||i%4===2||n===zone.field[i]));
  const view=watchView(walkEye(plan,plan.switches[0]),0,-.093,720,405);
  const light=watchLight(scene,2,false,{gameSky:'night',gameWeather:'1'});
  for(const instanced of [true,false]){
    const gl=device(instanced);
    const textures={zone,atlas:{data:new Uint8ClampedArray(1024*512*4)},detail:materialTile()};
    const renderer=buildWatchGL(gl,scene,textures);
    const tier=initialTier('quality'),live=gl.audit().live;
    for(const mask of [0,15])for(let index=0;index<=plan.posts.length;index++)for(const phase of [0,1]){
      const options={phase,index,mask,tier,finish:false,seconds:2,still:true,smooth:false};
      const bound=scene.models.filter(m=>m.when&&lightPart(m.when,options));
      assert.equal(bound.filter(m=>m.name.startsWith('handle-')).length,1);
      const n=gl.audit().calls;
      renderer.frame(view,light,options);
      assert.equal(gl.audit().divisor,false);
      const draws=bound.length+(instanced?scene.models.filter(m=>!m.when).length:1);
      if(!mask){
        assert.equal(gl.audit().calls-n,draws+1);
        assert.equal(gl.audit().live,live);
      }else assert.ok(gl.audit().calls-n>=draws*3+2);
    }
    renderer.dispose();
    assert.equal(gl.audit().live,0);
  }
});

test('The three physical needles are visible and selectable on every machine, including the aerial and planters',()=>{
  const sizes=[[320,182],[390,273],[331,344],[612,654],[721,482],[918,357]];
  const seen=new Set();
  for(const world of Object.keys(routes)){
    if(seen.size===10)break;
    const plan=watchPlan(world);
    if(plan.street.view.room||plan.posts.every(post=>seen.has(post.code)))continue;
    const street=buildWatchStreet(plan);
    for(const post of plan.posts){
      if(seen.has(post.code))continue;
      seen.add(post.code);
      const room=roomPlan(plan,post),hall=buildWatchRoom(street,room);
      const items=watchInstances(hall),{eye,pitch}=deskCamera(room);
      const day=watchLight(hall,10,false,{gameSky:'day'});
      assert.equal(day.weather,null);
      for(const [w,h] of sizes){
        const view=watchView(eye,0,pitch,w,h),buffer=watchGBuffer(w,h);
        rasterWatch(buffer,items,view,day,null);
        const circles=dialCircles(room,w,h);
        for(const [i,{x,y,r}] of circles.entries()){
          assert.ok(Math.min(x-r,y-r,w-x-r,h-y-r)>1);
          assert.equal(pickDial(room,w,h,x,y),i);
          for(let j=0;j<20;j++){
            const u=Math.floor(x+r*.719*Math.sin(j*Math.PI/10));
            const v=Math.floor(y+r*.719*Math.cos(j*Math.PI/10));
            const d=1/buffer.depth[u+v*w];
            assert.ok(d>3.41&&d<4.2,[world,post.code,w,h,i,j,d]);
          }
        }
        assert.equal(pickDial(room,w,h,7,7),-1);
        assert.equal(pickDial(room,0,h,0,0),-1);
      }
    }
  }
  assert.equal(seen.size,10);
});

test('Moving parts upload once on either GL path, with a shallower mirror and its own light field',()=>{
  const plan=watchPlan('Thalassa Mnémique'),street=buildWatchStreet(plan);
  const post=plan.posts.find(p=>p.code==='v'),room=roomPlan(plan,post);
  for(const instanced of [false,true]){
    const hall=buildWatchRoom(street,room);
    const zone=watchLightField(hall,watchInstances(hall),192),gl=device(instanced);
    assert.equal(zone.scale,6);
    assert.equal(zone.lamps.length,hall.welcome.length);
    let writes=[];
    gl.bufferSubData=(_type,offset,data)=>{
      assert.equal(offset,0);
      const target=hall.joints.find(m=>m.vertices===data);
      assert.ok(target);
      writes.push(target.name);
    };
    const textures={zone,atlas:{data:new Uint8ClampedArray(1024*512*4)},detail:materialTile()};
    const out=buildWatchGL(gl,hall,textures);
    const {eye,yaw,pitch}=deskCamera(room),view=watchView(eye,yaw,pitch,691,424);
    const light=watchLight(hall,72,false,{gameSky:'night',gameWeather:'1'});
    const mirror=watchMirrorView(view,hall.plane);
    assert.ok(Math.abs((mirror.eye[1]+eye[1])/2-hall.plane)<1e-8);
    const options={tier:initialTier('quality'),mask:15,still:false,seconds:4,index:0};
    const draw=()=>out.frame(view,light,options);
    assert.equal(draw().reflection,345);
    assert.equal(writes.length,0);
    const turns=watchNeedles(post.start);
    turns[1]+=.5;
    roomArticulate(hall,turns,0,0);
    draw();draw();
    assert.deepEqual(writes.sort(),['link-1-0','pointer-1']);
    writes=[];
    roomArticulate(hall,turns,1,4,true);
    draw();
    assert.deepEqual(writes.sort(),['medallion','stamp-2','tab-0','tab-1']);
    out.dispose();
    assert.equal(gl.audit().live,0);
  }
});
