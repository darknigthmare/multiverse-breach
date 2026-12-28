import test from 'node:test';
import assert from 'node:assert/strict';
import { horizonWorlds } from '../src/game/architecturalHorizons.js';
import { getUniverseHubId } from '../src/game/mosaicHubId.js';
import { meshBuilder } from '../src/game/kart/kartMeshPrimitives.js';
import { watchPlan } from '../src/game/watch/round.js';
import { roomPlan,roomStep,roomNext,roomRoute,roomX,roomZ } from '../src/game/watch/roomPlans.js';
import { craftName,workbenches } from '../src/game/watch/shopFloor.js';
import { localFittings } from '../src/game/watch/localFittings.js';
import { studyCraft,animateCraft } from '../src/game/watch/craftMotion.js';
import { makeCraft } from '../src/game/watch/roomCabinets.js';
import { supply } from '../src/game/watch/shopSupplies.js';
import { buildWatchStreet } from '../src/game/watch/streets.js';
import { roomEnamel } from '../src/game/watch/roomSmith.js';
import { bakeMesh,placePoint } from '../src/game/watch/mesh.js';

test('Each workshop has its own arrangement, with four reachable, unambiguous working faces',t=>{
  const settings=new Set(),used=new Set(),works=new Set(),locations=new Set();
  let total=0,steps=0,side=0;
  for(const world of horizonWorlds()){
    const plan=watchPlan(world);
    const second=watchPlan(world,'lanterns');
    for(const post of plan.posts){
      const room=roomPlan(plan,post),other=roomPlan(second,second.posts.find(x=>x.index===post.index));
      const picks=workbenches(room),key=getUniverseHubId(world)+'/'+post.index;
      assert.deepEqual(picks,workbenches(other));
      assert.equal(picks.length,4);
      assert.equal(picks[0].item,room.card.stock);
      assert.equal(new Set(picks.map(s=>s.at)).size,4);
      assert.equal(new Set(picks.map(s=>s.item)).size,4);
      assert.equal(new Set(picks.map(s=>s.tile)).size,4);
      if(localFittings[key]){
        assert.equal(picks[3].item,localFittings[key]);
        used.add(key);
      }
      const ordered=picks.slice().sort((a,b)=>a.tile-b.tile);
      const signature=ordered.map(s=>s.tile+'-'+s.item).join('/');
      assert.equal(settings.has(signature),false,key+' '+signature);
      settings.add(signature);
      locations.add(ordered.map(s=>s.tile).join());
      for(const [k,s] of picks.entries()){
        assert.equal(s.index,k);
        assert.equal(room.map[s.tile],'k');
        assert.equal(s.at,roomNext(s.tile,s.direction));
        assert.notEqual(s.at,room.start);
        const run=roomRoute(room,room.start,s.at);
        assert.ok(run&&roomRoute(room,s.at,room.start));
        const [x,,z]=placePoint(0,0,roomStep,[roomX(s.tile),0,roomZ(s.tile),s.yaw,1]);
        assert.ok(Math.hypot(roomX(s.at)-x,roomZ(s.at)-z)<1e-8);
        if(room.nearby[s.at]>=0)side++;
        if(room.map[s.at]==='+')steps++;
        assert.ok(craftName[s.item].length===2&&craftName[s.item].every(x=>x.length>3));
        works.add(s.item);total++;
      }
    }
  }
  assert.equal(used.size,Object.keys(localFittings).length);
  assert.deepEqual([total,works.size,settings.size],[6352,16,1588]);
  t.diagnostic(JSON.stringify({total,steps,side,layouts:settings.size,floors:locations.size,requests:used.size}));
});

function verify(model){
  const v=model.vertices;
  let deviation=0,width=0,reach=0,high=0,low=Infinity;
  for(let i=0;i<v.length;i+=10){
    const x=v[i],y=v[i+1],z=v[i+2];
    deviation=Math.max(deviation,Math.abs(1-Math.hypot(v[i+3],v[i+4],v[i+5])));
    width=Math.max(width,Math.abs(x),Math.abs(z));
    low=Math.min(low,y);high=Math.max(high,y);
    const [a,b,c]=model.centre;
    reach=Math.max(reach,Math.hypot(x-a,y-b,z-c));
  }
  assert.ok(deviation<.00001&&width<roomStep/2-.06&&high<2.33&&low>=0,model.name);
  assert.ok(reach<=model.radius+.0001,model.name);
  return width;
}

test('Four layers on every bench, rigid moving parts with zero drift, and a distinct stock of supplies',t=>{
  const p=roomEnamel(buildWatchStreet(watchPlan('Thalassa Mnémique')).paint);
  const shapes=new Set(),motions=new Set();
  let cases=0,poses=0,vertices=0,width=0;
  for(const name of Object.keys(craftName)){
    const mesh=meshBuilder(),craft=makeCraft(mesh,p,name);
    const model=bakeMesh(name,mesh);
    model.craft=craft;
    const {cuts,action}=craft;
    assert.equal(cuts.length,5);
    assert.deepEqual([cuts[0],cuts[4]],[0,model.count]);
    for(let i=1;i<5;i++)assert.ok(cuts[i]>cuts[i-1]&&cuts[i]%3===0);
    motions.add(action.kind);
    const rest=model.vertices.slice(),study=studyCraft(model),first=cuts[3]*10;
    assert.notEqual(study.vertices,model.vertices);
    assert.equal(animateCraft(study,0),false);
    for(let i=1;i<=48;i++){
      assert.equal(animateCraft(study,i/48),true);
      assert.equal(animateCraft(study,i/48),false);
      width=Math.max(width,verify(study));poses++;vertices+=study.count;
      if(i===12)assert.notDeepEqual(study.vertices,rest);
      assert.deepEqual(study.vertices.subarray(0,first),rest.subarray(0,first));
      // Material coordinates are invariant under the rigid transform.
      for(let j=first;j<rest.length;j+=10){
        for(let c=6;c<10;c++)assert.equal(study.vertices[j+c],rest[j+c]);
      }
    }
    assert.equal(study.revision,48);
    assert.deepEqual(study.vertices,rest);
    assert.deepEqual(model.vertices,rest);
    cases+=model.count/3;
  }
  for(const code of 'agvhprbmfl')for(let b=0;b<3;b++){
    const mesh=meshBuilder();
    supply(mesh,p,code,b);
    const model=bakeMesh(code+b,mesh);
    verify(model);
    shapes.add(mesh.positions.join());
  }
  assert.deepEqual([poses,motions.size,shapes.size],[768,5,30]);
  t.diagnostic(JSON.stringify({triangles:cases,poses,vertices,margin:roomStep/2-width,supplies:shapes.size}));
});
