import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { riderModel,riderMesh } from '../../src/game/kart/kartRiderModel.js';
import { riderPose } from '../../src/game/kart/kartRiderMotion.js';
import { riderPattern } from '../../src/game/kart/kartRiderProfiles.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { projectCoach } from '../../src/game/kart/kartCoachCamera.js';
import { ridingCamera,riderView,seatDepth } from '../../src/game/kart/kartRiderView.js';
import { riderPlate } from '../../src/game/kart/kartRiderArt.js';

import { gridUniform,saveGridUniform,readGridUniform } from '../../src/game/kart/kartDriverPalette.js';
import { startingRivals } from '../../src/game/kart/kartStartingGrid.js';
import { getKartHero } from '../../src/game/kart/kartRoster.js';

const specs=KART_ROSTER.filter(riderPattern);
test('The race pilot uses the selected kit on the starting grid and never overwrites the wardrobe',()=>{
  let value;
  const store={getItem:()=>value,setItem:(key,v)=>{value=v;}};
  for(const name of ['race','home','cross','wardrobe','race']){
    assert.ok(saveGridUniform(name,store));
    assert.equal(readGridUniform(store),name);
  }
  for(const s of KART_ROSTER){
    const hero=getKartHero(s.heroId),worn={...s,crossingDriver:'equipped'};
    const grid=gridUniform(worn,'race',hero);
    if(!riderPattern(s)){assert.equal(grid,worn);continue;}
    assert.equal(grid.gridSuit,'race');
    assert.equal(grid.crossingDriver,null);
    assert.equal(worn.crossingDriver,'equipped');
    assert.equal(gridUniform(worn,'race',{...hero,sourceLocked:true}),worn);
    assert.equal(gridUniform(worn,'race',{...hero,universe:'?'}),worn);
    const field=startingRivals(s.universe,grid);
    assert.equal(new Set([grid,...field.map(k=>k.kartSpec)].map(k=>k.heroId)).size,4);
    for(const k of field)assert.equal(k.kartSpec.gridSuit,'race');
  }
});

test('All 81 × 9 × 8 poses fit the three projection angles, with one physical pin',t=>{
  let vertices=0,margin=Infinity;
  for(const spec of specs){
    const r=riderModel(spec);
    for(let a=0;a<9;a++){
      const mesh=riderMesh(r,riderPose(r.profile,a)),p=mesh.positions;
      for(let d=0;d<8;d++)for(const pitch of [.425,.56,-.425]){
        const {camera:cam}=ridingCamera(d,192,pitch);
        if(pitch<0)cam.base=192*.713;
        else assert.deepEqual(cam.project(0,0,0),[96,132,0]);
        for(let i=0;i<p.length;i+=3){
          const u=cam.mid+cam.scale*(cam.ca*p[i]-cam.sa*p[i+2]);
          const v=cam.base-cam.scale*(cam.ce*p[i+1]-cam.se*(cam.sa*p[i]+cam.ca*p[i+2]));
          margin=Math.min(margin,u,v,192-u,192-v);
          vertices++;
        }
      }
    }
  }
  t.diagnostic(JSON.stringify({margin,vertices}));
  assert.ok(margin>=15);
});

test('An independently projected cockpit hides exactly the rider pixels behind the car, also in its reflection',t=>{
  let visible=0,clipped=0,images=0,errors=0,smallest=Infinity,worst=0;
  for(const [index,spec] of specs.entries()){
    const car=buildCoachMesh(spec),model=riderModel(spec);
    for(let d=0;d<8;d++)for(const mirror of [false,true]){
      const angle=(index+d)%3?d:d+.4;
      const n=mirror?160:192,action=(index+d)%9;
      const carView=projectCoach(car,angle,n,mirror);
      const slot=seatDepth(carView),body=riderView(model,slot,action);
      const full=projectCoach(riderMesh(model,riderPose(model.profile,action),car.driverAnchor),angle,n,mirror);
      let count=0,difference=0;
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const i=y*n+x,u=x-slot.x,v=y-slot.y;
        const id=u>=0&&u<slot.size&&v>=0&&v<slot.size?body.face[v*slot.size+u]:-1;
        const shown=full.z[i]>carView.z[i];
        if(shown!==(id>=0))difference++;
        if(shown)count++;
        else if(full.face[i]>=0)clipped++;
      }
      worst=Math.max(worst,difference);
      errors+=difference;
      images++;
      visible+=count;
      if(!mirror)smallest=Math.min(smallest,count);
    }
  }
  t.diagnostic(JSON.stringify({images,visible,clipped,errors,smallest,worst}));
  assert.ok(visible>0&&clipped>0&&smallest>100&&worst<=2&&errors/visible<.0002);
});

test('The four visible layers of a pose reconstruct the sprite byte for byte with aligned maps',()=>{
  for(const [n,spec] of specs.entries()){
    const model=riderModel(spec);
    const frame=riderPlate(model,ridingCamera(n%8),n%9,{layers:true,maps:true});
    const pieces=Object.values(frame.layers);
    assert.equal(pieces.length,4);
    const result=new Uint8ClampedArray(frame.pixels.length);
    for(const layer of pieces)for(let k=0;k<layer.length;k+=4){
      if(!layer[k+3])continue;
      assert.equal(result[k+3],0);
      result.set(layer.subarray(k,k+4),k);
    }
    assert.deepEqual(result,frame.pixels);
    for(const [name,bytes] of Object.entries(frame.layers)){
      const solo=riderPlate(model,ridingCamera(n%8),n%9,{solo:name});
      let count=0;
      for(let k=3;k<solo.pixels.length;k+=4){
        if(bytes[k])assert.equal(solo.pixels[k],255);
        if(solo.pixels[k])count++;
      }
      assert.ok(count>0,name);
    }
    for(const [key,map] of Object.entries(frame.plates))for(let k=3;k<map.length;k+=4){
      if(key!=='emission')assert.equal(map[k],frame.pixels[k]);
      else if(map[k])assert.equal(frame.pixels[k],255);
    }
  }
});
