import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_CURATED_TRACK_DESIGNS } from '../src/game/kart/kartTrackDesigns.js';
import { lightPart } from '../src/game/watch/lanternState.js';
import { lanternClosed } from '../src/game/watch/lanternPath.js';
import { watchPlan } from '../src/game/watch/round.js';
import { buildWatchStreet,east,south,rise } from '../src/game/watch/streets.js';
import { traversePlan } from '../src/game/mosaicTraverse.js';
import { placePoint,surface } from '../src/game/watch/mesh.js';

for(const mode of ['watch','lanterns'])test(mode+' has a clear path through every gate and four steps on each uphill edge',t=>{
  let tiles=0,staircases=0,models=0,plants=0,lamps=0,houses=0,water=0,triangles=0,instances=0;
  let peak=0,memory=0;
  const types=new Set(),mechanisms=new Set(),profiles=new Set(),streets=new Set(),bases=new Set();
  let addresses=0,turns=0,arches=0,clearance=Infinity;
  for(const world of Object.keys(KART_CURATED_TRACK_DESIGNS)){
    const plan=watchPlan(world,mode),s=plan.street;
    const scene=buildWatchStreet(plan);
    types.add(scene.terrain.theme);
    assert.ok(scene.plants>0&&scene.lamps.length>0&&scene.houses>0);
    plants+=scene.plants;
    lamps+=scene.lamps.length;
    houses+=scene.houses;
    water+=Number(scene.water);
    const groups=new Map(scene.models.map(m=>[m.name,m]));
    const outgoing=traversePlan(world),incoming=traversePlan(world,true);
    assert.equal(scene.roofs.length,9);
    streets.add(scene.roofs.map(r=>r.kind+r.level+(r.outbound?'E':'')+(r.returning?'W':'')).join());
    let lots=0;
    for(const [i,b] of scene.roofs.entries()){
      assert.equal(b.kind,outgoing.blocks[i].kind);
      assert.equal(b.level,outgoing.blocks[i].level);
      assert.equal(b.outbound,outgoing.blocks[i].address>=0);
      assert.equal(b.returning,incoming.blocks[i].address>=0);
      assert.equal(b.sector,i+1);
      const {vertices,poses}=groups.get(b.name);
      profiles.add(b.kind);
      bases.add(b.shell);
      addresses++;
      lots+=poses.length;
      assert.ok(poses.length>=1);
      let extent=0,base=Infinity,top=0,uv=0;
      for(let j=0;j<vertices.length;j+=10){
        extent=Math.max(extent,Math.abs(vertices[j]),Math.abs(vertices[j+2]));
        base=Math.min(base,vertices[j+1]);
        top=Math.max(top,vertices[j+1]);
        if(vertices[j+9]===surface.facade){
          uv++;
          assert.ok(vertices[j+6]>0&&vertices[j+6]<1&&vertices[j+7]>0&&vertices[j+7]<.5);
        }
      }
      assert.equal(base,0);
      assert.ok(uv>0&&top>b.height);
      for(const [x,,z,yaw,k] of poses){
        assert.ok(extent*k<5.6);
        assert.ok(-x*Math.sin(yaw)-z*Math.cos(yaw)>0);
      }
    }
    assert.equal(lots,scene.houses);
    const cells=new Set(),stairs=new Set();
    let localTriangles=0,localBytes=0;
    for(const {name,count,vertices,poses,radius} of scene.models){
      assert.ok(count>0&&count%3===0&&vertices.length===count*10&&radius>0);
      assert.ok(vertices.every(Number.isFinite),world+' '+name);
      assert.ok(poses.every(v=>v.length===5&&v.every(Number.isFinite)&&v[4]>0));
      localTriangles+=count/3*poses.length;
      localBytes+=vertices.byteLength+poses.length*5*4;
      instances+=poses.length;
      if(name.startsWith('floor-'))for(const [x,y,z] of poses)cells.add([x,y,z].join());
      if(name==='stairs')for(const [x,y,z,yaw] of poses)stairs.add([x,y,z,Math.round(-yaw*2/Math.PI)].join());
      if(name.startsWith('landmark-')){
        let min=Infinity,extent=0;
        for(let i=0;i<vertices.length;i+=10){
          const [x,y,z]=placePoint(vertices[i],vertices[i+1],vertices[i+2],poses[0]);
          extent=Math.max(extent,Math.abs(x-poses[0][0]),Math.abs(z-poses[0][2]));
          min=Math.min(min,y);
          if(vertices[i+9]===surface.facade){
            assert.ok(vertices[i+6]>0&&vertices[i+6]<1);
            assert.ok(vertices[i+7]>0&&vertices[i+7]<.5);
          }
        }
        assert.ok(extent<=5.181,world+' '+extent);
        assert.equal(min,poses[0][1]);
        models++;
      }
    }
    memory=Math.max(memory,localBytes);
    peak=Math.max(peak,localTriangles);
    triangles+=localTriangles;
    assert.equal(cells.size,s.tiles.length);
    const gate=groups.get('pass');
    assert.equal(gate.poses.length,s.bridges.length);
    for(const a of s.bridges){
      const pose=gate.poses.find(([x,,z])=>x===east(a)&&z===south(a));
      assert.ok(pose);
      if(Math.abs(pose[3])===Math.PI/4)turns++;
      arches++;
      const open=d=>s.neighbours[4*a+d]>=0;
      const along=open(0)||open(2),across=open(1)||open(3);
      const v=gate.vertices;
      for(let j=0;j<v.length;j+=10){
        if(v[j+1]>=2.16)continue;
        const [x,,z]=placePoint(v[j],v[j+1],v[j+2],pose);
        if(along)clearance=Math.min(clearance,Math.abs(x-pose[0]));
        if(across)clearance=Math.min(clearance,Math.abs(z-pose[2]));
      }
      if(!plan.lanterns)continue;
      const k=plan.posts.findIndex(p=>p.index===s.gates[a]-1);
      const barrier=groups.get('barrier-'+k);
      assert.ok(barrier.poses.some(p=>p.every((n,i)=>n===pose[i])));
      for(let index=0;index<=plan.posts.length;index++)for(const phase of [0,1]){
        const player={index,phase};
        assert.equal(lightPart(barrier.when,player),lanternClosed(plan,player,a));
      }
    }
    if(plan.lanterns){
      const foot=groups.get('switch');
      assert.equal(foot.poses.length,3);
      const handles=[groups.get('handle-0'),groups.get('handle-1')];
      for(const h of handles)assert.deepEqual(h.poses,foot.poses);
      for(const phase of [0,1])assert.deepEqual(handles.filter(m=>lightPart(m.when,{phase})).map(m=>m.name),['handle-'+phase]);
      for(const a of plan.switches){
        const pose=foot.poses.find(([x,,z])=>x===east(a)&&z===south(a));
        assert.equal(pose[1],s.height[a]*rise);
        for(const m of [foot,...handles]){
          const v=m.vertices;
          for(let j=0;j<v.length;j+=10){
            if(v[j+1]<.049)continue;
            const [x,,z]=placePoint(v[j],v[j+1],v[j+2],pose);
            assert.ok(Math.min(Math.abs(x-pose[0]),Math.abs(z-pose[2]))>.28);
          }
        }
      }
    }else assert.ok(!groups.has('switch'));
    assert.equal(groups.get('court').poses.length,plan.posts.length);
    for(const [i,p] of plan.posts.entries()){
      mechanisms.add(p.code);
      const [x,y,z]=groups.get('fitting-'+i).poses[0];
      assert.equal(x,east(p.at));
      assert.ok(y-rise*s.height[p.at]>.38&&y-rise*s.height[p.at]<.4);
      assert.ok(south(p.at)-z>2&&south(p.at)-z<3);
      assert.ok(groups.has('landmark-'+i));
    }
    for(const a of s.tiles){
      const x=east(a),z=south(a),y=rise*s.height[a];
      assert.ok(cells.has([x,y,z].join()));
      tiles++;
      for(let d=0;d<4;d++){
        const b=s.neighbours[a*4+d];
        if(b>=0&&s.height[b]>s.height[a]){
          assert.ok(stairs.delete([x,y,z,d].join()));
          assert.equal(s.height[b]-s.height[a],1);
          staircases++;
        }
      }
    }
    assert.equal(stairs.size,0);
  }
  const alternate=mode==='lanterns';
  assert.ok(clearance>.68);
  assert.equal(arches,alternate?3111:2985);
  assert.equal(tiles,alternate?289643:283548);
  assert.equal(houses,alternate?38147:38115);
  assert.equal(addresses,4725);
  assert.equal(streets.size,525);
  assert.equal(profiles.size,26);
  assert.equal(bases.size,7);
  assert.equal(staircases,alternate?101481:115321);
  assert.equal(models,1588);
  assert.equal(types.size,16);
  assert.equal(mechanisms.size,10);
  assert.ok(memory<2*1024*1024);
  t.diagnostic(JSON.stringify({tiles,staircases,models,plants,lamps,houses,water,triangles,instances,peak,memory,arches,turns,clearance}));
});
