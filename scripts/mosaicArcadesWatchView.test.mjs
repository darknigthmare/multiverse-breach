import test from 'node:test';
import assert from 'node:assert/strict';
import { watchPlan } from '../src/game/watch/round.js';
import { buildWatchStreet,rise,east,south } from '../src/game/watch/streets.js';
import { watchEyeHeight,watchView,watchLight,walkEye,projectWatchPoint,cardinal } from '../src/game/watch/view.js';
import { watchInstances,watchGBuffer,rasterWatch } from '../src/game/watch/software.js';
import { shadeWatch } from '../src/game/watch/shading.js';
import { lightHeights,watchLightField } from '../src/game/watch/lighting.js';
import { materialTile } from '../src/game/sceneOptics.js';

test('Watch eye stays above the treads in both directions. Perspective and HUD bearings agree in portrait and landscape',()=>{
  const plan=watchPlan('Thalassa Mnémique'),s=plan.street;
  let uphill=0;
  for(const a of s.tiles)for(let k=0;k<4;k++){
    const b=s.neighbours[a*4+k];
    if(b<0||s.height[b]<=s.height[a])continue;
    uphill++;
    let last=-1;
    for(let i=0;i<=40;i++){
      const p=walkEye(plan,b,a,i/40),q=walkEye(plan,a,b,1-i/40);
      assert.ok(p.every((v,k)=>Math.abs(v-q[k])<.00001));
      const tread=i<8?0:Math.min(4,1+Math.floor((i-8)/3));
      const clearance=p[1]-rise*(s.height[a]+tread*.25);
      assert.ok(clearance>=watchEyeHeight-.28&&clearance<=watchEyeHeight+.06);
      assert.ok(p[1]>=last);last=p[1];
    }
    const eye=walkEye(plan,a);
    for(const [w,h] of [[320,605],[844,390],[640,360]]){
      const yaw=k*Math.PI/2,view=watchView(eye,yaw,.12,w,h);
      const point=[east(b),rise*s.height[b]+watchEyeHeight,south(b)];
      const [x,y,z]=projectWatchPoint(view,...point);
      const m=view.matrix;
      const at=r=>m[r]*point[0]+m[r+4]*point[1]+m[r+8]*point[2]+m[r+12];
      assert.ok(Math.abs((1+at(0)/at(3))*w/2-x)<.002);
      assert.ok(Math.abs((1-at(1)/at(3))*h/2-y)<.002);
      assert.ok(Math.abs(at(3)-z)<.0001);
      assert.equal(cardinal(yaw-4*Math.PI),k);
      assert.ok(Math.abs(x-w/2)<.0001);
      assert.equal(projectWatchPoint(view,...eye),null);
    }
  }
  assert.ok(uphill>100);
});

test('Software projection clips the floor at the eye, preserves the horizon and lights the same street at day and night',()=>{
  for(const world of ['Neon Requiem','Thalassa Mnémique','Nexus de Convergence']){
    const plan=watchPlan(world),scene=buildWatchStreet(plan),items=watchInstances(scene);
    const zone=watchLightField(scene,items,256);
    assert.ok(zone.field.some((value,k)=>k%4===0&&value>108&&value<255));
    for(const ch of [1,2])assert.ok(zone.field.some((value,k)=>k%4===ch&&value>192));
    assert.equal(scene.welcome.length,3);
    const textures={zone,detail:materialTile()};
    for(const [w,h] of [[124,80],[80,124]]){
      const buf=watchGBuffer(w,h),view=watchView(walkEye(plan,plan.street.initial),0,-.093,w,h);
      const level=[];
      for(const gameSky of ['day','night']){
        const light=watchLight(scene,0,true,{gameSky});
        textures.shadow=lightHeights(items,256,light.sun);
        const stats=rasterWatch(buf,items,view,light,null);
        assert.ok(stats.drawn>150&&stats.submitted>stats.drawn);
        const rgba=shadeWatch(buf,view,light,textures,{mask:15});
        assert.ok(buf.depth.every(v=>Number.isFinite(v)&&v>=0));
        assert.ok(buf.depth.includes(0));
        assert.ok(buf.depth.slice(-w).every(z=>z>0),world+' floor');
        let total=0;
        for(let i=0;i<rgba.length;i+=4){
          assert.equal(rgba[i+3],255);
          total+=rgba[i]+rgba[i+1]+rgba[i+2];
        }
        level.push(total);
        const before=rgba.slice();
        shadeWatch(buf,view,light,textures,{mask:0});
        assert.ok(rgba.some((v,i)=>v!==before[i]));
      }
      assert.ok(level[0]>level[1]);
    }
  }
});
