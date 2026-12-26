import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EngineRace } from '../../src/game/engineRace.js';
import { buildKartMesh } from '../../src/game/kart/kartModel.js';
import { KART_ROSTER, getKartForHero } from '../../src/game/kart/kartRoster.js';
import { HISTORICAL_KART_IDENTITIES } from '../../src/game/kart/kartIdentityCatalog.js';
import { kartFitLabels } from '../../src/game/kart/kartWorkshop.js';
import { applyKartLivery } from '../../src/game/kart/kartLivery.js';
import { rasterKartMesh, renderKartFrame } from '../../src/game/kart/kartProjection.js';
import { exportKartGlb, exportKartAtlas, scanAlphaBounds } from './buildKartAssets.mjs';
import sharp from 'sharp';

test('all 1912 chassis have distinct body geometry and distinct eight-way solid outlines', t=>{
  const bodies=new Set(), geometries=new Set(), ids=new Set();
  const rear=new Set(), front=new Set(), shapes=new Set();
  const bodyTypes=new Set(), partIndexes=Array.from({length:4},()=>new Set());
  let made=0, editions=0, frames=0;
  for(const s of KART_ROSTER){
    const {fit,id,designScope}=s.vehicleIdentity;
    assert.equal(designScope,'character-specific',s.heroId);
    ids.add(id);
    assert.equal(s.sprite2D.containsDriver,false);
    assert.equal(s.driverSprite.identity,s.heroId);
    const m=buildKartMesh(s);
    assert.deepEqual(m.driverAnchor,[0,.78,.18]);
    assert.ok(m.bounds.min[1]>=-1e-6);
    assert.ok(m.positions.every(Number.isFinite));
    const hash=createHash('sha256');
    for(const p of m.parts)if(p.kind!=='wheel')hash.update(m.positions.subarray(p.start*3,(p.start+p.count)*3));
    bodies.add(hash.digest('hex'));
    geometries.add(createHash('sha256').update(m.positions).digest('hex'));
    if(fit){
      for(const lang of ['fr','en'])assert.equal(kartFitLabels(fit,lang).length,fit.edition?1:5);
      assert.ok(m.features.includes('landmark:tail-'+fit.tail));
      if(fit.edition){
        editions++;
        assert.equal(s.bodyStyle,HISTORICAL_KART_IDENTITIES[s.heroId].model);
      }else{
        made++;
        bodyTypes.add(s.bodyStyle);
        for(const [j,key] of ['nose','side','tail','stance'].entries())partIndexes[j].add(fit[key]);
        assert.equal(s.vehicleIdentity.sourceKind,'universe-invention');
        assert.equal(s.vehicleIdentity.referenceVehicle,null);
        const wheels=m.parts.filter(p=>p.kind==='wheel');
        assert.equal(wheels.length,4);
        for(const wheel of wheels){
          const [x,y,z]=wheel.pivot;
          assert.equal(Math.abs(x)*2,s.dimensions.width);
          assert.equal(Math.abs(z)*2,s.dimensions.wheelbase);
          assert.equal(y,wheel.radius);
          assert.equal(wheel.steering,z<0);
        }
      }
    }
    const shape=createHash('sha256');
    for(let view=0;view<8;view++){
      const pixels=rasterKartMesh(m,view),bounds=scanAlphaBounds(pixels,128,128);
      assert.ok(bounds.left>=2 && bounds.top>=2 && bounds.right<=125 && bounds.bottom<=125,s.heroId+' '+view);
      assert.ok(bounds.opaquePixels>100 && bounds.transparentPixels>128*128/3);
      // Paint, depth, metadata, shadow and internal edges cannot distinguish shapes.
      const solid=Buffer.alloc(128*128);
      for(let i=0;i<solid.length;i++)solid[i]=Number(pixels[i*4+3]===255);
      shape.update(solid);
      if(view===0||view===4)(view===0?rear:front).add(createHash('sha256').update(solid).digest('hex'));
      frames++;
    }
    shapes.add(shape.digest('hex'));
  }
  assert.deepEqual([made,editions,bodyTypes.size],[1464,25,8]);
  assert.deepEqual(partIndexes.map(set=>set.size),[10,10,10,9]);
  assert.deepEqual([KART_ROSTER.length,ids.size,geometries.size,bodies.size,shapes.size,frames],[1912,1912,1912,1912,1912,15296]);
  t.diagnostic(frames+' solid silhouettes, '+rear.size+' rear views, '+front.size+' front views, '+shapes.size+' sets');
});

test('the 2D race uses the fitted mesh rather than stale sprite files, and reuses a view until repaint',()=>{
  const s=getKartForHero('regina');
  const driver={name:'driver'}, race={
    kartImages:new Map(),kartLiveryImages:new Map(),driverImages:new Map(),
    getCharacterImage(cache){assert.equal(cache,this.driverImages);return driver;},
    getCharacterDriverBust(){return {image:driver,width:72,height:66};}
  };
  const draws=[];
  const doc={
    createElement(type){
      assert.equal(type,'canvas');
      const surface={getContext:()=>({
        createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
        putImageData:img=>{surface.image=img;}
      })};
      return surface;
    }
  };
  const context={canvas:{ownerDocument:doc},save(){},restore(){},drawImage:(...args)=>draws.push(args)};
  const paint=spec=>{
    assert.equal(EngineRace.prototype.drawCharacterKart2D.call(race,context,{kartSpec:spec},120,228,128,128,2),true);
    assert.equal(draws.at(-2)[0],driver);
    assert.deepEqual(draws.at(-1).slice(1),[0,0,128,128,56,100,128,128]);
    return draws.at(-1)[0];
  };
  const first=paint(s);
  assert.deepEqual(first.image.data,renderKartFrame(s,2).data);
  assert.equal(first,paint(s));
  const livery=applyKartLivery(s,{id:'workshop',color:'#f9a909'});
  const changed=paint(livery);
  assert.notDeepEqual(first.image.data,changed.image.data);
  assert.deepEqual(changed.image.data,renderKartFrame(livery,2).data);
  assert.deepEqual(buildKartMesh(livery).positions,buildKartMesh(s).positions);
  assert.equal(first,paint(applyKartLivery(livery,null)));
});

test('the personal assembly, garage and portable GLB/PNG exports share the same parts and colours',async()=>{
  for(const heroId of ['regina','marcus','morcant_bound']){
    const s=getKartForHero(heroId);
    const glb=exportKartGlb(s);
    const tree=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString('utf8'));
    assert.equal(tree.nodes[tree.scenes[0].nodes[0]].extras.modelVersion,s.modelVersion);
    assert.equal(tree.nodes.filter(n=>n.extras?.kind==='wheel').length,4);
    assert.ok(tree.nodes.some(n=>n.name.includes('tail-'+s.vehicleIdentity.fit.tail)));
    const {png}=await exportKartAtlas(buildKartMesh(s));
    const pixels=await sharp(png).raw().toBuffer();
    for(let i=0;i<8;i++){
      const frame=renderKartFrame(s,i);
      for(let row=0;row<128;row++){
        const start=(row*1024+i*128)*4;
        assert.ok(pixels.subarray(start,start+512).equals(Buffer.from(frame.data.buffer,row*512,512)));
      }
    }
  }
});
