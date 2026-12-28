import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA as arena } from '../src/game/extinctionArena.js';
import { extinctionCamera } from '../src/game/extinctionGeometry.js';
import { quarterView, paintQuarter } from '../src/game/extinctionWard/software.js';
import { quarterWeather } from '../src/game/extinctionWard/weather.js';
import { fieldLight, fieldProfile } from '../src/game/extinctionSky.js';
import { precipitation } from '../src/game/sceneDaylight.js';
import { watchGBuffer,watchInstances } from '../src/game/watch/software.js';
import { quarterStreet } from '../src/game/extinctionWard/street.js';
import { transformPoint4 } from '../src/game/kart/kart3DMath.js';

const world='Thalassa Mnémique';

test('The same east, north and height project through the GPU and classic view at every aspect',t=>{
  let projected=0,max=0;
  for(const [w,h] of [[320,568],[844,390],[980,420],[1080,1920]]){
    for(let i=0;i<32;i++){
      const state={arena,px:Math.cos(i)*5.5,py:12+Math.sin(i)*10,jumpHeight:Math.sin(i)**2,angle:i*Math.PI/16};
      const camera=extinctionCamera(state,w,h);
      const view=quarterView(state,arena,w,h);
      for(const x of [-15,-5,0,6,16])for(const y of [-12,0,12,24,38])for(const z of [.147,1.22,4.811,14]){
        const u=x-view.eye[0],v=-y-view.eye[2],d=view.forward[0]*u+view.forward[2]*v;
        if(d<.1)continue;
        const a=view.halfW+view.focus*(u*view.right[0]+v*view.right[2])/d;
        const b=view.halfH-view.focus*(z-view.eye[1])/d;
        if(a<0||a>w||b<0||b>h)continue;
        const m=camera.projection,p=transformPoint4(m,[x,y,z]);
        const cw=m[3]*x+m[7]*y+m[11]*z+m[15];
        const err=Math.hypot((1+p[0]/cw)*w/2-a,(1-p[1]/cw)*h/2-b);
        max=Math.max(max,err);projected++;
      }
    }
  }
  assert.ok(projected>1000&&max<.002,[projected,max]);
  t.diagnostic(JSON.stringify({projected,max}));
});

test('All twelve classic weather fields honour reduced motion, walls, district depth and quality',t=>{
  const w=720,h=408,depth=new Float32Array(w*h).fill(Infinity);
  const buffer={depth:new Float32Array(w*h)};
  const profile=fieldProfile(arena,world);
  const scene={width:w,height:h,depth,arena,quarter:{profile:{particles:1},raster:{w,h,buffer}}};
  const state={arena,px:-1.6,py:7.8,angle:.46,jumpHeight:.51};
  let total=0,samples=0;
  for(const climate of Object.keys(precipitation)){
    const local={...profile,air:climate};
    scene.air=fieldLight(local,480,true,{gameSky:'night'});
    const nothing=()=>assert.fail('opaque or still');
    assert.equal(quarterWeather(scene,state,nothing),0);
    scene.air=fieldLight(local,480,false,{gameWeather:'0'});
    assert.equal(quarterWeather(scene,state,nothing),0);
    const paint=()=>{
      const rows=[];
      const n=quarterWeather(scene,state,(x,y,a,b,r,alpha)=>{
        assert.ok(x>=0&&x<w&&y>=0&&y<h&&r>0&&alpha>0&&alpha<=.4821&&Number.isFinite(a+b));
        rows.push([x,y,a,b,r,alpha]);
      });
      assert.equal(n,rows.length);
      return rows;
    };
    let hits=0;
    for(let j=0;j<12;j++){
      state.angle=j*Math.PI/6;
      scene.air=fieldLight(local,j*43,false,{gameWeather:'1'});
      scene.quarter.profile.particles=1;
      const full=paint();
      assert.deepEqual(paint(),full);
      hits+=full.length;samples++;
      scene.quarter.profile.particles=.38;
      const small=paint();
      assert.deepEqual(small,full.slice(0,small.length));
      depth.fill(0);assert.equal(quarterWeather(scene,state,nothing),0);
      depth.fill(Infinity);buffer.depth.fill(10);
      assert.equal(quarterWeather(scene,state,nothing),0);
      buffer.depth.fill(0);
    }
    assert.ok(hits>10,climate);total+=hits;
  }
  assert.equal(samples,144);
  t.diagnostic(JSON.stringify({samples,total}));
});

test('Cold, warm and moving camera frames keep the same opaque silhouette with independent illumination',()=>{
  const w=384,h=216,scene=quarterStreet(arena,world);
  const q={scene,instances:watchInstances(scene),atlas:null};
  const b=watchGBuffer(w,h),profile=fieldProfile(arena,world);
  for(const a of [0,.9,2,3.8,5.1]){
    const v=quarterView({arena,px:2,py:12,angle:a},arena,w,h);
    const paint=sky=>{
      const air=fieldLight(profile,373,false,{gameSky:sky});
      const stats=paintQuarter(b,q,v,air,15);
      assert.ok(stats.submitted>0&&stats.drawn>0);
      return b.rgba.slice();
    };
    const day=paint('day'),night=paint('night');
    let changed=0,solid=0;
    for(let i=0;i<day.length;i+=4){
      if(day[i+3]!==night[i+3])assert.fail('alpha drift');
      if(!day[i+3])continue;
      solid++;
      if(day[i]!==night[i])changed++;
    }
    assert.ok(solid>9000&&changed>solid*.77,[solid,changed]);
    assert.deepEqual(paint('day'),day);
  }
});
