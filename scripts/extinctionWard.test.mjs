import test from 'node:test';
import assert from 'node:assert/strict';
import { EXTINCTION_ARENA as arena,getExtinctionArena } from '../src/game/extinctionArena.js';
import { extinctionGeometry } from '../src/game/extinctionGeometry.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';
import { surface } from '../src/game/watch/mesh.js';
import { watchInstances } from '../src/game/watch/software.js';
import { outerCourts } from '../src/game/extinctionWard/streets.js';
import { stands,quarterPlan } from '../src/game/extinctionWard/plan.js';
import { quarterStreet } from '../src/game/extinctionWard/street.js';
import { quarterGeometry } from '../src/game/extinctionWard/geometry.js';

test('The 525 authored elevations put an actual landmark on axis and keep a clear interval between monuments',()=>{
  const charts={...stands,...outerCourts},layouts=new Map();
  assert.equal(Object.keys(outerCourts).length,501);
  assert.equal(Object.keys(charts).length,525);
  for(const world of horizonWorlds()){
    const street=quarterPlan(arena,world);
    const key=street.view.key;
    const [lamp,sites,parks,sector,depth]=charts[key];
    assert.equal(street.trim,lamp);
    assert.ok(sites.includes('0')&&sites.length>=3&&sites.length<=4);
    assert.equal(sites.length+parks.length,5);
    assert.equal(new Set(sites+parks).size,5);
    assert.ok(depth>=.5&&depth<=3.6&&sector&&Math.abs(sector)<=9);
    const word=[sites,parks,sector].join('/');
    assert.ok(!layouts.has(word),key+' and '+layouts.get(word));
    layouts.set(word,key);
    for(const [i,s] of [...sites].entries()){
      const n=parseInt(s,14);
      assert.equal(street.lots[n].monument,i,key);
      assert.equal(street.lots[(n+1)%14].monument,-1,key);
    }
    for(const [i,s] of [...parks].entries())assert.equal(street.lots[parseInt(s,14)].garden,i);
    let next=Math.abs(sector);
    for(const lot of street.lots)if(lot.block){
      assert.equal(lot.block.sector,next,key);
      next=((next-1+Math.sign(sector)+9)%9)+1;
    }
  }
  assert.equal(layouts.size,525);
});

test('Each of the four missions retains all fourteen addresses and a northern landmark',t=>{
  const worlds=horizonWorlds(),roads=new Set(),styles=new Set();
  let modes=0,houses=0,monuments=0,gardens=0;
  const presets=['extraction','last_signal','infestation','hunt'].map(id=>getExtinctionArena(id));
  assert.equal(quarterPlan(arena,'unknown'),null);
  for(const world of worlds){
    const p=quarterPlan(arena,world);
    assert.ok(p.lots[0].monument>=0,world);
    assert.deepEqual(p.lots.filter(q=>q.block).map(q=>q.block.sector).sort(),[1,2,3,4,5,6,7,8,9]);
    const visits=p.lots.filter(q=>q.monument>=0).map(q=>q.monument).sort();
    assert.deepEqual(visits,[0,1,2,3].slice(0,visits.length));
    assert.ok(visits.length===3||visits.length===4);
    houses+=9;
    monuments+=visits.length;
    gardens+=p.lots.filter(q=>q.garden>=0).length;
    styles.add(p.trim);
    roads.add(JSON.stringify(p.lots.map(q=>[q.x,q.z,q.level,q.monument,q.block?.kind])));
    for(const preset of presets){
      const local=createExtinctionResonance(preset,world);
      assert.deepEqual(quarterPlan(local,local.universe).lots,p.lots);
      modes++;
    }
  }
  assert.equal(Object.keys(stands).length,24);
  assert.deepEqual([styles.size,roads.size,modes,houses,monuments,gardens],[12,525,2100,4725,1588,1037]);
  t.diagnostic(JSON.stringify({styles:styles.size,streets:roads.size,modes,houses,monuments,gardens}));
});

test('The City and race models in every FPS street keep their UVs and stay outside the playable volume',t=>{
  const base=extinctionGeometry(arena,arena.obstacles);
  const old=quarterGeometry(base,null);
  assert.equal(old.stride,8);
  assert.equal(old.data,base.data);
  const s={triangles:0,instances:0,plantings:0,posts:0,maxTriangles:0,maxBytes:0,edge:Infinity,glazed:0};
  for(const world of horizonWorlds()){
    const scene=quarterStreet(arena,world);
    const instances=watchInstances(scene);
    const {ranges,data:p,stride}=quarterGeometry(base,{scene,instances});
    const {start,count}=ranges.at(-1);
    assert.equal(stride,10);
    assert.equal(start,base.data.length/8);
    assert.equal(count,scene.count);
    assert.equal(p.length,(start+count)*10);
    assert.deepEqual(ranges.slice(0,-1),base.ranges);
    s.maxBytes=Math.max(s.maxBytes,p.byteLength);
    s.triangles+=count/3;
    s.maxTriangles=Math.max(s.maxTriangles,count/3);
    s.instances+=instances.length;
    for(let i=0;i<start;i++)for(let j=0;j<8;j++){
      if(p[10*i+j]!==base.data[8*i+j])assert.fail('cover changed');
    }
    const addresses=[];
    let i=start*10;
    for(const {model,x,y,z,c,s:sin,k} of instances){
      const a=model.vertices;
      if(model.name.startsWith('porch'))s.posts++;
      if(model.name.startsWith('plant'))s.plantings++;
      const axial=model.name==='landmark-'+scene.plan.lots[0].monument;
      const lot=/^(?:house|landmark)-/.test(model.name);
      let left=Infinity,right=-Infinity,south=Infinity,north=-Infinity;
      for(let j=0;j<a.length;j+=10,i+=10){
        const err=Math.abs(p[i]-x-k*(c*a[j]+sin*a[j+2]))+
          Math.abs(p[i+1]+z-k*(sin*a[j]-c*a[j+2]))+Math.abs(p[i+2]-y-k*a[j+1])+
          Math.abs(p[i+3]-c*a[j+3]-sin*a[j+5])+Math.abs(p[i+4]-sin*a[j+3]+c*a[j+5])+
          Math.abs(p[i+5]-a[j+4]);
        if(!(err<.00001&&p[i+6]===a[j+6]&&p[i+7]===a[j+7]&&p[i+8]===a[j+8]&&p[i+9]===a[j+9])){
          assert.fail(world+' '+model.name+' transform or colour');
        }
        if(a[j+9]===surface.facade){
          if(!(p[i+6]>0&&p[i+6]<1&&p[i+7]>0&&p[i+7]<.5))assert.fail('frontage UV');
          s.glazed++;
        }
        if(axial&&p[i+2]>arena.eyeHeight+p[i+1]*.25201)assert.fail(world+' cropped at arrival');
        if(!lot)continue;
        left=Math.min(left,p[i]);right=Math.max(right,p[i]);
        south=Math.min(south,p[i+1]);north=Math.max(north,p[i+1]);
      }
      if(lot){
        for(const rect of addresses){
          assert.ok(Math.max(rect.left-right,left-rect.right,rect.south-north,south-rect.north)>.16,
            world+' '+model.name+' '+rect.name);
        }
        addresses.push({left,right,south,north,name:model.name});
      }
    }
    // A vertex check alone would miss a triangle connecting opposite banks.
    for(let j=start*10;j<p.length;j+=30){
      const gap=Math.max(
        Math.min(p[j],p[j+10],p[j+20])-arena.maxX,arena.minX-Math.max(p[j],p[j+10],p[j+20]),
        Math.min(p[j+1],p[j+11],p[j+21])-arena.maxY,arena.minY-Math.max(p[j+1],p[j+11],p[j+21]));
      if(!(gap>.05))assert.fail(world+' intersects the playfield at '+j);
      s.edge=Math.min(s.edge,gap);
    }
    assert.equal(addresses.length,9+scene.track.environment.landmarks.length);
    assert.equal(i,p.length);
  }
  assert.equal(s.posts,525*20);
  assert.ok(s.maxTriangles<30000&&s.maxBytes<4*1024*1024);
  t.diagnostic(JSON.stringify(s));
});
