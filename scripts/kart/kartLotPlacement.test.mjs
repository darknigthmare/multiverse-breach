import test from 'node:test';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {getKartUniverseTracks,isKartLandmarkClearOfRoad,KART_CURATED_TRACK_DESIGNS as courses} from '../../src/game/kart/kartTracks.js';
import {buildLandmarkMesh} from '../../src/game/kart/kartLandmarkMesh.js';
import {kartTopography} from '../../src/game/kart/kartTopography.js';
import {lotsOverlap,positionLots} from '../../src/game/kart/kartLotPlacement.js';
import {plans} from '../../src/game/kart/studies/plans.js';
import {courseStudy} from '../../src/game/kart/studies/index.js';
import {vesselRole} from '../../src/game/kart/kartVessels.js';

const tracks=Object.values(getKartUniverseTracks());
const bounds=(lot,t)=>{
  const {positions:p}=buildLandmarkMesh(lot,t.universe,kartTopography(t));
  let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  const a=lot.rotation||0,c=Math.cos(a),s=Math.sin(a);
  for(let i=0;i<p.length;i+=3){
    const x=lot.x+p[i]*c+p[i+2]*s,z=lot.z+p[i+2]*c-p[i]*s;
    left=Math.min(x,left);right=Math.max(x,right);
    top=Math.min(z,top);bottom=Math.max(z,bottom);
  }
  return {left,top,right,bottom};
};

test('All 1588 named lots keep their authored dimensions and clear the bends and each other',()=>{
  let count=0;
  for(const t of tracks){
    const lots=t.environment.landmarks.filter(l=>!l.decorative);
    const authored=courses[t.universe].landmarks;
    assert.equal(lots.length,authored.length);
    for(const [index,l] of lots.entries()){
      const source=authored[index],name=t.universe+' / '+l.label;
      for(const field of ['label','kind','height','width','depth'])assert.equal(l[field],source[field],name);
      assert.equal(l.scale,source.scale||1,name);
      assert.equal(l.collision,false,name);
      assert.ok(Math.hypot(l.x-source.x,l.z-source.z)<90,name);
      assert.ok(isKartLandmarkClearOfRoad(l,t),name);
      for(const q of lots.slice(0,index)){
        if(!lotsOverlap(l,q,0))continue;
        const a=bounds(l,t),b=bounds(q,t);
        assert.ok(Math.max(a.left-b.right,b.left-a.right,a.top-b.bottom,b.top-a.bottom)>3,name+' / '+q.label);
      }
      count++;
    }
  }
  assert.equal(count,1588);
});

test('A provisional course with no inner lot still preserves the model proportions',()=>{
  const track={roadWidth:164,waypoints:[{x:0,y:0},{x:500,y:0},{x:500,y:35},{x:0,y:35}]};
  const src=[0,1].map(i=>({x:110+i*34,z:17,width:66,height:138,depth:76,label:'test '+i}));
  const moved=positionLots(src,track,isKartLandmarkClearOfRoad);
  assert.deepEqual(moved,positionLots(src,track,isKartLandmarkClearOfRoad));
  assert.ok(!lotsOverlap(...moved));
  for(const l of moved){
    assert.ok(isKartLandmarkClearOfRoad(l,track));
    assert.ok(Math.abs(l.width/l.height-66/138)<1e-6);
  }
  assert.equal(src[0].x,110);
});

test('Each lot study selects by world and name, keeps the atlas and the foot, and has a distinct assembly',()=>{
  const built=new Set(),distinct=new Set(),geometry=new Map();
  for(const t of tracks){
    const world=t.universe;
    if(!Object.hasOwn(plans,world))continue;
    built.add(world);
    const lots=t.environment.landmarks.filter(l=>!l.decorative);
    let used=0;
    for(const l of lots){
      const parts=courseStudy(world,l);
      assert.equal(courseStudy(world,{...l,decorative:true}),null);
      assert.equal(courseStudy(world,{...l,label:'toString'}),null);
      assert.equal(courseStudy('constructor',l),null);
      if(vesselRole(world,l.kind)){assert.equal(parts,null);continue;}
      const label=world+' / '+l.label;
      assert.ok(parts?.length,label);
      const key=JSON.stringify(parts);
      assert.ok(!distinct.has(key),label);
      distinct.add(key);
      const m=buildLandmarkMesh(l,world,kartTopography(t));
      const n=m.normals,p=m.positions;
      assert.ok(p.length>=90*9&&p.length<=3200*9,label);
      assert.equal(p.length,n.length);
      assert.equal(m.colors.length,p.length*4/3);
      assert.ok(m.colors.every(Number.isFinite),label);
      let bottom=Infinity;
      for(let i=0;i<p.length;i+=3){
        if(Math.abs(Math.hypot(n[i],n[i+1],n[i+2])-1)>.00001)assert.fail(label);
        if(!(Math.abs(p[i])<=l.width/2+.001&&Math.abs(p[i+2])<=l.depth/2+.001&&p[i+1]>=0&&p[i+1]<=l.height+.001))assert.fail(label);
        bottom=Math.min(bottom,p[i+1]);
      }
      assert.equal(bottom,0,label);
      // A stretched copy or a new finish alone is not a new composition.
      const dims=[l.width,l.height,l.depth];
      const coordinates=Int16Array.from(p,(v,i)=>Math.round(v*1000/dims[i%3]));
      const digest=createHash('sha256').update(coordinates).digest('hex');
      assert.ok(!geometry.has(digest),label+' duplicates '+geometry.get(digest));
      geometry.set(digest,label);
      used++;
    }
    assert.equal(used,Object.keys(plans[world]).length);
  }
  assert.equal(built.size,501);
  assert.equal(built.size,Object.keys(plans).length);
  assert.equal(distinct.size,1487);
  assert.equal(geometry.size,distinct.size);
});
