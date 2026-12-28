import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { getKartEnvironment,buildLandmarkMesh } from '../../src/game/kart/kartEnvironment3D.js';
import { createKartTerrain } from '../../src/game/kart/kart3DMath.js';
import { groundGrid } from '../../src/game/kart/kartGround.js';
import { setOnGround,seatLandmark } from '../../src/game/kart/kartMoorings.js';
import { meshBuilder } from '../../src/game/kart/kartMeshPrimitives.js';

const tracks=Object.values(getKartUniverseTracks());

test('The bed follows both visible triangles, including diagonals in the long outside strips',()=>{
  const {xs,zs,rows,height,lowest}=groundGrid({bed:(x,z)=>Math.sin(x*.073+.31)*Math.cos(.029*z)*42});
  let points=0;
  for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
    const a=rows[j-1][i-1],b=rows[j][i-1],c=rows[j][i],d=rows[j-1][i];
    for(const [u,v,w] of [[a,b,c],[a,c,d]]){
      for(const [p,q] of [[0,0],[.5,.5],[.6,.24],[.14,.42],[.25,.25],[.92,.05]]){
        const [x,y,z]=u.map((e,k)=>e*p+v[k]*q+w[k]*(1-p-q));
        assert.ok(Math.abs(height(x,z)-y)<1e-8);
        points++;
      }
    }
    const antipodes=lowest(b[0],b[2],d[0],d[2]);
    assert.ok(Math.abs(antipodes-Math.min(b[1],d[1],(a[1]+c[1])/2))<1e-8);
    assert.ok(Math.abs(lowest(a[0],a[2],c[0],c[2])-Math.min(a[1],c[1]))<1e-8);
  }
  assert.equal(points,52*36*12);
  for(const [x,z,u,v] of [[346,381,67,-11],[0,0,0,0],[-900,-850,1700,1350],
    [479,-975,479,2900],[-2300,160,3680,160],[960,540,-2800,3400]]){
    const y=lowest(x,z,u,v);
    assert.ok(Math.abs(lowest(u,v,x,z)-y)<1e-8);
    for(let i=0;i<=8000;i++)assert.ok(height(x+(u-x)*i/8000,z+(v-z)*i/8000)>=y-1e-8);
  }
});

test('Chest-high props, rocks, trees and buildings contact the visible terrain in all 525 districts',t=>{
  let bodies=0,vertices=0,previous=0,worst=0,fills=0,maxSink=0,skirted=0,studs=0;
  for(const track of tracks){
    const terrain=createKartTerrain(track),grid=groundGrid(terrain),plan=terrain.plan;
    const floor=(x,z)=>Math.max(plan.coastal?0:-Infinity,grid.height(x,z));
    const env=getKartEnvironment(track);
    for(const l of env.landmarks){
      if(l.y)continue;
      bodies++;
      const mesh=buildLandmarkMesh(l,track.universe,plan);
      const pose=setOnGround(grid,plan,l,mesh),m=meshBuilder();
      const walls=seatLandmark(m,l,grid,plan,pose);
      const p=mesh.positions,a=l.rotation||0,k=l.scale||1;
      const shape=terrain(l.x,l.z)-1.2;
      let gap=Infinity,old=Infinity;
      for(let i=0;i<p.length;i+=3){
        const x=l.x+k*(p[i]*Math.cos(a)+p[i+2]*Math.sin(a));
        const z=l.z+k*(p[i+2]*Math.cos(a)-p[i]*Math.sin(a));
        const delta=k*p[i+1]-floor(x,z);
        gap=Math.min(gap,pose.top+delta);
        old=Math.min(old,shape+delta);
        vertices++;
      }
      if(old>0)previous++;
      worst=Math.max(worst,old);
      assert.ok(Math.abs(gap+pose.sink)<1e-5,track.universe+' '+l.kind);
      assert.ok(gap<0&&gap>=-6.50001);
      maxSink=Math.max(-gap,maxSink);
      let expected=0;
      for(const [[a,b],[x,z]] of pose.edges){
        const bottom=grid.lowest(a,b,x,z);
        if(bottom>=pose.top-.02)continue;
        expected++;
        // The entire lower rim has to be below the triangles. A point
        // midway along an arch footing need not be at its lowest end.
        const low=m.positions[(expected-1)*18+7];
        assert.ok(low<bottom);
        for(let j=0;j<=8;j++)assert.ok(low<=grid.height(a+(x-a)*j/8,b+(z-b)*j/8));
      }
      assert.equal(walls,expected);
      if(walls)skirted++;
      for(const [x,y,z] of pose.studs){
        assert.equal(y,grid.height(x,z));
        assert.ok(y<pose.top);
        studs++;
      }
      fills+=walls;
      assert.ok(m.positions.every(Number.isFinite));
    }
  }
  assert.equal(tracks.length,525);
  assert.equal(bodies,10517);
  assert.ok(fills>0&&previous>1000);
  t.diagnostic(JSON.stringify({bodies,vertices,previous,worst,maxSink,fills,skirted,studs}));
});
