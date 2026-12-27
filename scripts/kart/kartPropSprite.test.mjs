import test from 'node:test';
import assert from 'node:assert/strict';
import {getKartUniverseTracks} from '../../src/game/kart/kartTracks.js';
import {buildLandmarkMesh} from '../../src/game/kart/kartEnvironment3D.js';
import {panoramaScale,projectPanorama} from '../../src/game/kart/kartPanorama.js';
import {originalHorizons} from '../../src/game/originalHorizons.js';
import {circuitMonument} from '../../src/game/kart/kartMonuments.js';
import {vesselRole} from '../../src/game/kart/kartVessels.js';
import {frontageMaps,facadeWidth,facadeHeight,panelSlots} from '../../src/game/kart/kartFrontageArt.js';
import {panelBuildings} from '../../src/game/kart/kartFrontageMesh.js';
import {propFrame} from '../../src/game/kart/kartPropSprite.js';

import {kartTopography} from '../../src/game/kart/kartTopography.js';
import {ridgePlan} from '../../src/game/mosaicRidges.js';

const tracks=Object.values(getKartUniverseTracks());
test('The 29 long landmarks use the local activity, a bounded 3D model and transparent 2D views',()=>{
  const models=[];
  for(const t of tracks)for(const l of t.environment.landmarks){
    if(!['ship','frigate'].includes(l.kind))continue;
    const before=JSON.stringify(l);
    const role=vesselRole(t.universe,l.kind);
    assert.ok(role,l.label);
    const mesh=buildLandmarkMesh(l,t.universe);
    assert.equal(JSON.stringify(l),before);
    assert.ok(mesh.positions.length>=90 && mesh.positions.length<19000,role);
    for(let i=0;i<mesh.positions.length;i+=3){
      const [x,y,z]=mesh.positions.slice(i,i+3);
      assert.ok(Math.abs(x)<=l.width*.5+.0001 && Math.abs(z)<=l.depth*.5+.0001,role);
      assert.ok(y>=-.0001&&y<=l.height+.0001,role);
      assert.ok(Math.abs(Math.hypot(...mesh.normals.slice(i,i+3))-1)<.00001);
    }
    const a=propFrame(mesh,96,-.55),b=propFrame(mesh,96,1.02);
    assert.ok(a.aspect>0&&Number.isFinite(a.aspect));
    assert.notDeepEqual(a.rgba,b.rgba);
    let count=0;
    for(let k=3;k<a.rgba.length;k+=4){
      if(a.rgba[k]){
        count++;
        const x=(k>>2)%96,y=Math.floor(k/384);
        assert.ok(x>=2&&x<94&&y>=2&&y<94,role);
      }
    }
    assert.ok(count>800,role);
    models.push(role);
  }
  assert.equal(models.length,29);
  assert.equal(vesselRole('The Crownless Sea','ship'),'tall');
  assert.equal(vesselRole('The Crownless Sea','frigate'),'wreck');
  assert.equal(vesselRole('Kemet: The Devoured Sun','ship'),'solar');
  assert.equal(vesselRole('The Aether Crown','frigate'),'leviathan');
  assert.equal(vesselRole('The Crownless Sea','tower'),null);
  assert.equal(vesselRole('constructor','ship'),null);
  assert.ok(new Set(models).size>=18);
});
test('A higher resolution panorama preserves the horizon height and both sides of the wrap',()=>{
  assert.equal(panoramaScale(2048,1024),0);
  assert.equal(panoramaScale(480,8192),1);
  assert.equal(panoramaScale(1080,2048),1);
  assert.equal(panoramaScale(1080,4096),2);
  assert.equal(panoramaScale(1920,8192),4);
  const slices=scale=>{
    const list=[];
    projectPanorama({save(){},restore(){},drawImage(img,x,y,w,h,...rect){
      assert.ok(x+w<=img.width+.01 && x>=0 && h===img.height);
      list.push([x/scale,w/scale,...rect]);
    }},{width:2048*scale,height:256*scale},Math.PI-.03,960,180);
    return list;
  };
  assert.equal(slices(1).length,2);
  for(const n of [2,4])assert.deepEqual(slices(n),slices(1));
});

test('The nine panel-bearing models stay inside their course footprints with padded UVs',()=>{
  let total=0;
  const seen=new Set(),tiles=new Set();
  for(const t of tracks)for(const l of t.environment.landmarks){
    if(!panelBuildings.includes(l.kind))continue;
    const mesh=buildLandmarkMesh(l,t.universe);
    assert.ok(mesh.faceColorStart>0&&mesh.faceColorStart%12===0);
    const {colors,positions}=mesh;
    assert.equal(colors.length,positions.length/3*4);
    assert.equal((colors.length-mesh.faceColorStart)%24,0);
    for(let i=0;i<positions.length;i+=3){
      const x=positions[i],y=positions[i+1],z=positions[i+2];
      if(!(Math.abs(x)<=l.width*.5+.0001 && Math.abs(z)<=l.depth*.5+.0001 && y>=-.0001&&y<=l.height+.0001)){
        assert.fail(t.universe+' / '+l.kind+' / '+[x,y,z].join(','));
      }
    }
    for(let k=mesh.faceColorStart;k<colors.length;k+=24){
      const corners=new Set();
      let tile=null;
      for(let j=k;j<k+24;j+=4){
        const u=colors[j]*facadeWidth,v=colors[j+1]*facadeWidth;
        const id=(u>>8)+(v>>8)*4;
        if(tile===null)tile=id;
        assert.ok(u>0&&u<facadeWidth&&v>0&&v<facadeHeight&&tile===id);
        assert.ok([3,253].includes(u%256)&&[3,253].includes(v%256));
        corners.add(u+v*facadeWidth);
      }
      assert.equal(corners.size,4);
      tiles.add(tile);
    }
    seen.add(l.kind);
    total++;
  }
  assert.equal(total,6005);
  assert.deepEqual(seen,new Set(panelBuildings));
  assert.deepEqual(tiles,new Set(panelSlots.keys()));
});

test('The packed surface uses raw light values, outward normals and no tile-edge gradients',()=>{
  const length=facadeWidth*facadeHeight*4;
  assert.equal(panelSlots.length,8);
  const a=new Uint8ClampedArray(length);
  for(let i=0;i<a.length;i+=4){
    const x=(i/4)%facadeWidth,y=Math.floor(i/4/facadeWidth);
    const bright=x>=256||y>=256||x===127||y===127;
    a.set([bright?240:20,bright?240:20,bright?240:20,255],i);
  }
  const combined=frontageMaps(a);
  assert.equal(combined.length,length*2);
  assert.ok(combined.subarray(0,length).every((c,i)=>c===a[i]));
  const pixel=(x,y)=>Array.from(combined.slice(length+(x+y*facadeWidth)*4,length+(x+y*facadeWidth)*4+4));
  for(const [x,y] of [[255,250],[250,255],[256,250],[250,256],[0,0],[1023,511]]){
    assert.deepEqual(pixel(x,y).slice(0,2),[128,128]);
  }
  assert.ok(pixel(126,0)[0]<128&&pixel(128,0)[0]>128);
  assert.ok(pixel(0,126)[1]<128&&pixel(0,128)[1]>128);
  assert.ok(pixel(126,0)[2]<pixel(0,0)[2]);
  assert.equal(pixel(0,0)[3],0);
  assert.ok(pixel(127,0)[3]>200);
});

test('The 76 named lots in the 24 original venues each have their own bounded, lit silhouette',()=>{
  const models=new Set(),names=new Set(),plates=new Set();
  for(const t of tracks)for(const l of t.environment.landmarks){
    const definition=circuitMonument(t.universe,l);
    if(l.decorative||!Object.hasOwn(originalHorizons,t.universe)){
      assert.equal(definition,null);
      continue;
    }
    const {plate,en,draw}=definition;
    assert.equal(plate,originalHorizons[t.universe]);
    assert.ok(en?.length>2&&l.label?.length>2);
    const model=draw||vesselRole(t.universe,l.kind);
    assert.ok(model,en);
    assert.equal(circuitMonument(t.universe,{...l,decorative:true}),null);
    assert.equal(circuitMonument(t.universe,{...l,label:'toString'}),null);
    assert.equal(circuitMonument('constructor',l),null);
    assert.ok(!models.has(model)&&!names.has(en),en);
    plates.add(plate);models.add(model);names.add(en);
    const before=JSON.stringify(l);
    const mesh=buildLandmarkMesh(l,t.universe);
    assert.equal(JSON.stringify(l),before);
    const {positions:p,normals:n,colors}=mesh;
    assert.ok(p.length>=9*100&&p.length<=9*2000,en+' / '+p.length/9);
    assert.equal(n.length,p.length);
    assert.equal(colors.length,p.length/3*4);
    assert.ok(colors.every(a=>Number.isFinite(a)&&a>=0&&a<=1));
    let low=Infinity,high=-Infinity;
    for(let i=0;i<p.length;i+=3){
      if(Math.abs(Math.hypot(n[i],n[i+1],n[i+2])-1)>.00001)assert.fail('Incorrect normal '+en);
      const x=p[i],y=p[i+1],z=p[i+2];
      if(!(Math.abs(x)<=l.width*.5+.0001 && Math.abs(z)<=l.depth*.5+.0001 && y>=-.0001&&y<=l.height+.0001))assert.fail(en);
      low=Math.min(low,y);high=Math.max(high,y);
    }
    assert.ok(low<.001&&high>0,en);
    assert.ok(n.every(Number.isFinite));
  }
  assert.equal(plates.size,24);
  assert.equal(models.size,76);
});

test('The race, architecture plates and hill walks share all 1588 bilingual stops',()=>{
  let total=0,signs=0;
  for(const track of tracks){
    const world=track.universe;
    const {bridge,tunnel}=kartTopography(track);
    const lots=track.environment.landmarks.filter(l=>!l.decorative);
    const {sites}=ridgePlan(world);
    const names=lots.map(l=>[l.label,l.labelEn||circuitMonument(world,l)?.en]);
    assert.ok(names.every(pair=>pair.every(v=>typeof v==='string'&&v.trim())),world);
    assert.deepEqual(names,sites.map(s=>s.name),world);
    total+=sites.length;
    if(Object.hasOwn(originalHorizons,world))continue;
    for(const gate of [bridge,tunnel]){
      const nearest=lots.reduce((best,l,i)=>Math.hypot(l.x-gate.x,l.z-gate.z)<best.d
        ? {d:Math.hypot(l.x-gate.x,l.z-gate.z),i}:best,{d:Infinity});
      const [lot]=lots.splice(nearest.i,1);
      const pair=[lot.label,lot.labelEn];
      assert.ok(gate.name.every((text,i)=>text.endsWith(' · '+pair[i])),world);
      signs++;
    }
  }
  assert.equal(total,1588);
  assert.equal(signs,1002);
});
