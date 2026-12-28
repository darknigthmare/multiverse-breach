import test from 'node:test';
import assert from 'node:assert/strict';
import { getKartUniverseTracks } from '../../src/game/kart/kartTracks.js';
import { meshBuilder } from '../../src/game/kart/kartMeshPrimitives.js';
import { quarterPassages } from '../../src/game/kart/kartPassageDetails.js';
import { createKartTerrain } from '../../src/game/kart/kart3DMath.js';
import { distanceFromTrack } from '../../src/game/kart/kartTopography.js';
import { watchPaint } from '../../src/game/watch/mesh.js';
import { districtHorizon } from '../../src/game/architecturalHorizons.js';

import { buildRoadRibbon } from '../../src/game/kart/kartEnvironment3D.js';

function lanes(track){
 const section=buildRoadRibbon(track.waypoints,track.roadWidth);
 return section.map(({left:a,right:b},i)=>{
   const {right:c,left:d}=section[(i+1)%section.length];
   const r=[a,b,c,d];
   // A conservative hull also covers a folded miter at an acute turn.
   const planes=[];
   for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
     const q=r[j],p=r[k],x=p[1]-q[1],z=q[0]-p[0],length=Math.hypot(x,z);
     if(!length)continue;
     const side=r.map(a=>(a[0]-q[0])*x+(a[1]-q[1])*z);
     if(Math.min(...side)<-1e-6&&Math.max(...side)>1e-6)continue;
     const s=Math.max(...side)>1e-6?-1:1;
     const nx=x*s/length,nz=z*s/length;
     planes.push([nx,nz,q[0]*nx+q[1]*nz]);
   }
   return {planes,minX:Math.min(...r.map(p=>p[0])),maxX:Math.max(...r.map(p=>p[0])),
    minZ:Math.min(...r.map(p=>p[1])),maxZ:Math.max(...r.map(p=>p[1]))};
 });
}

function crossing(p,j,route,gap){
 const x=p[j],z=p[j+2],a=p[j+3],b=p[j+5],c=p[j+6],d=p[j+8];
 const lowX=Math.min(x,a,c)-gap,hiX=Math.max(x,a,c)+gap;
 const lowZ=Math.min(z,b,d)-gap,hiZ=Math.max(z,b,d)+gap;
 loop:for(const r of route){
   if(r.minX>hiX||r.maxX<lowX||r.minZ>hiZ||r.maxZ<lowZ)continue;
   for(const [u,v,h] of r.planes){
     if(Math.min(u*x+v*z,u*a+v*b,u*c+v*d)-h>=gap)continue loop;
   }
   return true;
 }
 return false;
}

test('The reliefs clear all 525 racing lines, including triangles straddling a bend',t=>{
  let low=Infinity,high=Infinity,triangles=0,above=0,peak=0,pins=0;
  const marks=new Set(),origins=new Set(),tunnels=new Set(),bridges=new Set();
  for(const track of Object.values(getKartUniverseTracks())){
    const {universe:world}=track,terrain=createKartTerrain(track),{plan}=terrain;
    const paint=watchPaint(districtHorizon(world).palette,track,plan);
    const works=quarterPassages(track,plan,paint),route=lanes(track);
    assert.ok(works);
    marks.add(works.seal.mark.join('-'));
    assert.equal(works.seal.mark.length,9);
    if(works.seal.pin){
      assert.equal(works.seal.pin.world,world);
      origins.add(works.seal.pin.fr);
      pins++;
    }
    tunnels.add(plan.tunnel.kind);
    bridges.add(plan.bridge.kind);
    for(const kind of ['bridge','tunnel']){
      const m=meshBuilder();
      works.mount(m,kind,terrain);
      const {positions:p,normals:n,colors:c}=m;
      assert.equal(p.length,n.length);
      assert.equal(p.length*4,c.length*3);
      assert.ok(p.length>900);
      const h=i=>p[i+1]-terrain(p[i],p[i+2]);
      peak=Math.max(peak,p.length/9);
      let lights=0;
      for(let i=0;i<p.length;i+=9){
        triangles++;
        let floor=Infinity;
        for(let j=i;j<i+9;j+=3){
          const k=j/3*4;
          const total=p[j]+p[j+1]+p[j+2]+n[j]+n[j+1]+n[j+2]+c[k]+c[k+1]+c[k+2]+c[k+3];
          if(!Number.isFinite(total)||c[k+3]>1.25)assert.fail(world+' '+kind+' '+j);
          if(c[k+3]===1.25)lights++;
          const altitude=h(j);
          floor=Math.min(floor,altitude);
          if(altitude<48)low=Math.min(low,distanceFromTrack(plan,p[j],p[j+2])-plan.half);
        }
        // Every road point is a convex interpolation of the corners.
        // A separating half-plane is sufficient. Keep every ambiguous
        // triangle for the vertical clearance test, even near a corner.
        if(!crossing(p,i,route,2.5))continue;
        above++;high=Math.min(high,floor);
        if(floor<45)assert.fail(world+' '+kind+' '+plan[kind].kind+' '+i+' '+floor);
      }
      assert.ok(lights>5);
    }
  }
  assert.equal(pins,24);
  assert.equal(origins.size,24);
  assert.equal(marks.size,525);
  assert.equal(bridges.size,4);
  assert.equal(tunnels.size,9);
  assert.ok(low>=3.399&&above&&high>45&&peak<6400);
  t.diagnostic(JSON.stringify({low,high,triangles,above,peak,pins}));
});
