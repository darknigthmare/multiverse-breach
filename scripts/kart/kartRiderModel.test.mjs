import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { riderModel,riderMesh } from '../../src/game/kart/kartRiderModel.js';
import { riderPose,riderMatrix,reach } from '../../src/game/kart/kartRiderMotion.js';
import { riderPattern } from '../../src/game/kart/kartRiderProfiles.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';
import { coachCamera } from '../../src/game/kart/kartCoachCamera.js';
import { grip } from '../../src/game/kart/kartRiderSuit.js';
import { transformPoint4 } from '../../src/game/kart/kart3DMath.js';
import { coachPlan } from '../../src/game/kart/kartCoachPlans.js';
const specs=KART_ROSTER.filter(riderPattern);

const error=(a,b)=>Math.hypot(...a.map((n,k)=>n-b[k]));

test('Each original racing suit is tied to one workshop and driver, independent of livery',t=>{
  assert.equal(specs.length,81);
  assert.deepEqual(specs,KART_ROSTER.filter(coachPlan));
  const keys=['fr','en','crown','optic','pad','back'];
  const variety=keys.map(k=>new Set(specs.map(s=>riderPattern(s)[k])).size);
  assert.deepEqual(variety,[81,81,17,7,5,6]);
  const cuts=new Set();
  for(const s of specs){
    const p=riderPattern(s);
    cuts.add([p.crown,p.optic,p.pad,p.back,p.span,p.height,p.width].join(':'));
    for(const poison of [{sourceLocked:true},{sourceSceneId:'other'}, {driverSprite:null},
      {driverSprite:{identity:'someone-else'}},{universe:'wrong workshop'},
      {vehicleIdentity:{...s.vehicleIdentity,model:'other'}}]){
      assert.equal(riderModel({...s,...poison}),null);
    }
  }
  assert.equal(cuts.size,81);
  const a=specs[0],base=riderModel(a);
  const restyle=riderModel({...a,spritePalette:{colors:{primaryColor:'#15671c',secondaryColor:'#fad9cd'}}});
  assert.deepEqual(restyle.parts,base.parts);
  assert.notDeepEqual(restyle.colours,base.colours);
  const inlay={actorId:a.heroId,universe:a.universe,key:'nexus',thread:'#716213'};
  const stitched={...a,inlay};
  assert.notDeepEqual(riderModel(stitched).colours,base.colours);
  assert.deepEqual(riderModel({...a,inlay:{...inlay,actorId:'other'}}).colours,base.colours);
  t.diagnostic(JSON.stringify({variety,unique:cuts.size}));
});

test('Shoulders, elbows and hands meet through every steering transition. Vertex transforms agree with the GPU.',t=>{
  let samples=0,worst=0,longest=0,vertices=0,triangles=0,margin=Infinity,drift=0;
  for(const spec of specs){
    const car=buildCoachMesh(spec),model=riderModel(spec);
    const bind=riderMesh(model,null);
    assert.deepEqual(model.parts.map(p=>p.name),
      ['suit','helmet','wheel','left-arm','left-cuff','right-arm','right-cuff','column']);
    assert.ok(model.parts.every(p=>p.count>0&&p.count%3===0));
    assert.ok(bind.colors.every(Number.isFinite));
    triangles+=model.count/3;
    const profile=model.profile;
    for(let a=0;a<9;a++){
      for(let f=0;f<=8;f++){
        const pose=riderPose(profile,a,f/8);
        const m=pose.map(p=>riderMatrix(p));
        samples++;
        for(const q of pose)assert.ok(Math.abs(1-Math.hypot(...q.rotation))<1e-12);
        const check=(u,v)=>{worst=Math.max(worst,error(u,v));};
        for(const s of [-1,1]){
          const k=s===-1?3:5;
          const shoulder=transformPoint4(m[0],[s*profile.span/2,profile.height-36,-4]);
          const hand=transformPoint4(m[2],grip(s));
          check(shoulder,pose[k].translation);
          check(transformPoint4(m[k],[0,reach[0],0]),pose[k+1].translation);
          check(transformPoint4(m[k+1],[0,reach[1],0]),hand);
          longest=Math.max(longest,error(shoulder,hand));
        }
      }
      const pose=riderPose(profile,a);
      const sprite=riderMesh(model,pose,car.driverAnchor);
      for(const [index,part] of bind.parts.entries()){
        const m=riderMatrix(pose[index],.01);
        for(let i=part.start*3;i<(part.start+part.count)*3;i+=3){
          for(let r=0;r<3;r++){
            const sum=m[r]*bind.positions[i]+m[4+r]*bind.positions[i+1]+m[8+r]*bind.positions[i+2];
            drift=Math.max(drift,Math.abs(sum+m[12+r]+car.driverAnchor[r]-sprite.positions[i+r]));
          }
        }
      }
      const p=sprite.positions;
      for(let d=0;d<8;d++){
        const cam=coachCamera(car,d,192);
        for(let i=0;i<p.length;i+=3){
          const x=cam.mid+cam.scale*(cam.ca*p[i]-cam.sa*p[i+2]);
          const y=cam.base-cam.scale*(cam.ce*p[i+1]-cam.se*(cam.sa*p[i]+cam.ca*p[i+2]));
          margin=Math.min(margin,x,y,192-x,192-y);
          vertices++;
        }
      }
    }
  }
  t.diagnostic(JSON.stringify({samples,triangles,vertices,worst,longest,margin,drift}));
  assert.equal(samples,6561);
  assert.ok(worst<1e-10&&longest<reach[0]+reach[1]);
  assert.ok(margin>=15&&drift<2e-7);
});
