import test from 'node:test';
import assert from 'node:assert/strict';
import { KART_ROSTER } from '../../src/game/kart/kartRoster.js';
import { riderModel, riderMesh } from '../../src/game/kart/kartRiderModel.js';
import { riderPattern } from '../../src/game/kart/kartRiderProfiles.js';
import { riderPose } from '../../src/game/kart/kartRiderMotion.js';
import { gridRider,riderStream,steerRider,riderOpacity,ridingAction } from '../../src/game/kart/kartRiderGrid.js';
import { lookAt4,multiply4,perspective4 } from '../../src/game/kart/kart3DMath.js';
import { buildCoachMesh } from '../../src/game/kart/kartCoachwork.js';

test('The automatic racing kit observes the local uniform, original rider and display setting',()=>{
  const doc={documentElement:{dataset:{}}};
  for(const spec of KART_ROSTER){
    const kart={ai:true,kartSpec:spec};
    const original=!!riderPattern(spec);
    assert.equal(gridRider(kart,doc),original?'rival':'');
    assert.equal(gridRider({...kart,ai:false},doc),'');
    kart.kartSpec={...spec,crossingDriver:'worn'};
    assert.equal(gridRider(kart,doc),'');
    doc.documentElement.dataset.gameGridRivals='0';
    assert.equal(gridRider({ai:true,kartSpec:spec},doc),'');
    kart.kartSpec={...spec,gridSuit:'race'};
    assert.equal(gridRider(kart,doc),original?'race':'');
    doc.documentElement.dataset.gameGridRivals='1';
  }
});

test('All eight matrix indices and finish codes survive GPU packing, even after changing the seat',t=>{
  const targets=[{}, {steerInput:-.55},{steerInput:.72},{steerInput:-1,drift:.38},
    {steerInput:1,drift:.74},{boost:1},{brakeInput:true},{air:.18},{spin:.34}];
  let max=0,drift=0,heroes=0,points=0;
  for(const spec of KART_ROSTER.filter(riderPattern)){
    const entry=riderStream(spec),model=riderModel(spec),kit=buildCoachMesh(spec);
    heroes++;
    const {positions:p,colors:c}=entry.mesh;
    const goal=riderMesh(model,null);
    for(let i=3;i<c.length;i+=4){
      const code=c[i];
      assert.ok(code>=16&&code<24);
      const tag=code-Math.floor(code)+1;
      max=Math.max(max,Math.abs(tag-goal.colors[i]));
    }
    for(const [id,kart] of targets.entries()){
      const [action,amount]=ridingAction(kart,false);
      assert.equal(action,id);
      assert.deepEqual(ridingAction(kart,true),[0,1]);
      const anchor=id%2?spec.driverAnchor:kit.driverAnchor;
      const frame=steerRider(entry,anchor,kart,false);
      assert.equal(frame,steerRider(entry,anchor,kart,false));
      const sprite=riderMesh(model,riderPose(model.profile,id,amount),anchor);
      for(let j=0;j<p.length;j+=3){
        const index=Math.trunc(c[j/3*4+3])-16;
        for(let r=0;r<3;r++){
          const k=16*index+r;
          const coordinate=p[j]*frame[k]+p[j+1]*frame[k+4]+p[j+2]*frame[k+8]+frame[k+12];
          drift=Math.max(drift,Math.abs(coordinate-sprite.positions[j+r]));
        }
        points++;
      }
    }
    const a=steerRider(entry,spec.driverAnchor,{},true).slice();
    const b=steerRider(entry,kit.driverAnchor,{},true);
    assert.notEqual(a[13],b[13]);
  }
  t.diagnostic(JSON.stringify({heroes,points,max,drift}));
  assert.ok(max<.000002&&drift<3e-7);
  assert.equal(heroes,81);
});

test('Only a nearer rider projected over the player fades, including through a camera turn',()=>{
  for(const eye of [[0,18,75],[75,18,0],[0,18,-75],[-75,18,0]]){
    const projection=multiply4(perspective4(1,1.777,1,6500),lookAt4(eye,[0,18,0]));
    const at=[0,10.3,0],x=eye[0]*.4,z=eye[2]*.4;
    assert.equal(riderOpacity(projection,at,[x,10.3,z]),1-.58);
    assert.equal(riderOpacity(projection,at,[-x,10.3,-z]),1);
    assert.equal(riderOpacity(projection,at,[x,49,z]),1);
    assert.equal(riderOpacity(projection,at,[x+z,10.3,z+x]),1);
  }
});
