import test from 'node:test';
import assert from 'node:assert/strict';
import { watchTrack } from '../src/game/watch/streets.js';
import { watchPaint } from '../src/game/watch/mesh.js';
import { roofDistrict,watchHouse } from '../src/game/watch/houses.js';
import { districtHorizon } from '../src/game/architecturalHorizons.js';
import { kartTopography } from '../src/game/kart/kartTopography.js';
import { meshBuilder } from '../src/game/kart/kartMeshPrimitives.js';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';

// Independently recover the wall plane at each corner of the new bays.
// Distances here are in metres, not scaled by the panorama or kart camera.
function wall(b,x,y,nx){
  const h=b.height;
  if(b.shell==='row')return [2.281*Math.sign(x),1.1415];
  if(b.shell==='pier'){
    const [u,r]=b.kind==='b'?[2.871,2.011]:[2.292,2.407];
    return [u*Math.sign(x),(Math.abs(nx)>.5?.6705:r)*(1-.182*y/(h-.884))];
  }
  if(b.shell==='drum'){
    const r=b.kind==='l'?1.814:2.573;
    return [0,Math.cos(Math.PI/12)*(y<1.5?3.924-.481*y/1.512:
      3.475+(r-3.475)*(y-1.502)/(h-1.742))];
  }
  assert.equal(b.shell,'islet');
  const r='iuv'.includes(b.kind)?3.161:3.401;
  return [0,Math.cos(Math.PI/8)*(y<h*.33?3.994+(r-.428-3.994)*y/(h*.34):
    r-.38-.333*(y/h-.337)/.45)];
}

test('Windows on tapered piers, rock faces, gables and towers follow the actual wall plane',t=>{
  let houses=0,panels=0,corners=0,maximum=0;
  const kinds=new Set();
  for(const world of Object.keys(KART_CURATED_TRACK_DESIGNS)){
    const track=watchTrack(world),terrain=kartTopography(track);
    const paint=watchPaint(districtHorizon(world).palette,track,terrain);
    for(const b of roofDistrict(world)){
      const expected={pier:8,row:4,drum:8,islet:8}[b.shell];
      if(!expected)continue;
      const m=meshBuilder();
      watchHouse(m,b,paint,terrain);
      let found=0;
      for(let k=m.faceColorStart;k<m.colors.length;k+=24){
        if(m.colors[k+2]!==.93)continue;
        found++;
        for(let i=k*3/4;i<k*3/4+18;i+=3){
          const x=m.positions[i],y=m.positions[i+1],z=m.positions[i+2];
          const scale=Math.hypot(m.normals[i],m.normals[i+2]);
          const nx=m.normals[i]/scale,nz=m.normals[i+2]/scale;
          const [mid,r]=wall(b,x,y,nx);
          const delta=Math.abs(nx*(x-mid)+nz*z-r-.026);
          assert.ok(delta<1e-6,world+' '+b.kind+' '+delta);
          maximum=Math.max(maximum,delta);
          corners++;
        }
      }
      kinds.add(b.kind);
      assert.equal(found,expected,world+' '+b.kind);
      panels+=found;houses++;
    }
  }
  assert.equal(kinds.size,15);
  t.diagnostic(JSON.stringify({houses,panels,corners,maximum}));
});
