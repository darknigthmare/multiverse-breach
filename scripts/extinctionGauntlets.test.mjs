import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { crossingFittings, crossingSuits } from '../src/game/crossingSuits.js';
import { getExtinctionFighterProfile } from '../src/game/extinctionFighterProfiles.js';
import { primaryStyle } from '../src/game/extinctionSchematicView.js';
import { bracerMotions,bracerStyles } from '../src/game/crossingBracerArt.js';
import { worldPin } from '../src/game/gauntlet/insignia.js';
import { gauntletPattern } from '../src/game/gauntlet/patterns.js';
import { gauntletPalette } from '../src/game/gauntlet/foundry.js';
import { gauntletModel } from '../src/game/gauntlet/model.js';
import { gauntletPose,gauntletMatrices } from '../src/game/gauntlet/motion.js';
import { gauntletCamera,gauntletProjection } from '../src/game/gauntlet/camera.js';

const own=[createPlayerHero(),...HEROES_DB].filter(actor=>Object.hasOwn(crossingFittings,actor.id));
const styleOf=actor=>primaryStyle(getExtinctionFighterProfile(actor).signature.actions.simple.kind);

test('only the two matching original fittings can supply a raised guard',()=>{
  const patterns=[], worlds=new Set();
  for(const hero of own) {
    const [a,b]=crossingSuits(hero);
    const plan=gauntletPattern(a);
    assert.equal(plan.id,hero.id);
    assert.equal(plan,gauntletPattern(b));
    assert.match(plan.curve,/^[0-7]{9}$/);
    for(const delta of [{sourceLocked:true},{sourceSceneId:'other'},{id:b.id},{heroId:'constructor'},
      {universe:'wrong'},{heroId:'__proto__'}]) assert.equal(gauntletModel({...a,...delta},'beam'),null);
    assert.equal(gauntletModel(a,'__proto__'),null);
    assert.equal(gauntletModel(a,'neutral'),null);
    assert.ok(Object.hasOwn(bracerStyles,styleOf(hero)));
    patterns.push(plan);
    const pin=worldPin(plan.universe);
    assert.ok(pin.fr&&pin.en);
    worlds.add(pin.world);
  }
  assert.equal(own.length,81);
  assert.equal(worlds.size,24);
  for(const field of ['fr','en'])assert.equal(new Set([...worlds].map(w=>worldPin(w)[field])).size,24);
  assert.equal(worldPin('not-a-world'),null);
  for(const field of ['fr','en','curve'])assert.equal(new Set(patterns.map(p=>p[field])).size,81);
});

function checkParts(model,item) {
  const palette=gauntletPalette(item,null,null);
  assert.ok(palette.flat().every(v=>v>=0&&v<=1));
  assert.equal(new Set(model.parts.map(p=>p.name)).size,22);
  const points=[];
  for(const [index,part] of model.parts.entries()){
    const p=part.positions, n=part.normals, unique=new Set(), vertices=[];
    assert.ok(index===0?part.parent===-1:part.parent>=0&&part.parent<index);
    assert.equal(p.length,part.tints.length*9);
    assert.equal(n.length,part.tints.length*3);
    assert.ok(part.tints.every(tint=>palette[tint]));
    for(let i=0;i<p.length;i+=9) {
      const u=p[i+3]-p[i],v=p[i+4]-p[i+1],w=p[i+5]-p[i+2];
      const a=p[i+6]-p[i],b=p[i+7]-p[i+1],c=p[i+8]-p[i+2];
      const x=v*c-w*b, y=w*a-u*c, z=u*b-v*a;
      const sign=x*n[i/3]+y*n[i/3+1]+z*n[i/3+2];
      if(!(sign>1e-8 && sign/Math.hypot(x,y,z)>.99999))throw Error(item.id+' '+part.name+' '+i);
      for(let j=i;j<i+9;j+=3) {
        const key=p[j]+','+p[j+1]+','+p[j+2];
        if(!unique.has(key)){unique.add(key);vertices.push(p[j],p[j+1],p[j+2]);}
      }
    }
    points.push(new Float32Array(vertices));
  }
  return points;
}

function benchMargin(model,phase,points,matrices,sample) {
  let gap=Infinity;
  for(const mode of ['bench','insignia'])for(let a=0;a<8;a++){
    const camera=gauntletCamera(1,mode,a,phase);
    for(const [i,part] of model.parts.entries()){
      if(!sample.pose[i].scale[0])continue;
      if(mode==='insignia'&&part.name!=='insignia')continue;
      const m=matrices[i].slice();
      if(mode==='insignia')m[3]=m[7]=m[11]=0;
      const q=gauntletProjection(camera,m), p=points[i];
      for(let j=0;j<p.length;j+=3){
        const x=p[j],y=p[j+1],z=p[j+2];
        const s=camera.focal/(camera.distance-q[8]*x-q[9]*y-q[10]*z-q[11]);
        const u=camera.cx+(q[0]*x+q[1]*y+q[2]*z+q[3])*s;
        const v=camera.cy-(q[4]*x+q[5]*y+q[6]*z+q[7])*s;
        gap=Math.min(gap,u,v,camera.width-u,camera.height-v);
      }
    }
  }
  return gap;
}

function check(model,item) {
  const cam=gauntletCamera(), {cx,cy,distance,focal}=cam;
  const points=checkParts(model,item);
  let margin=Infinity,visible=0;
  for(const phase of bracerMotions)for(let k=0;k<8;k++){
    const sample=gauntletPose(model,phase,k), matrices=gauntletMatrices(model,sample);
    assert.equal(matrices.length,22);
    if(!item.guest)assert.ok(benchMargin(model,phase,points,matrices,sample)>18);
    for(const [i,part] of model.parts.entries()){
      const pose=sample.pose[i];
      if(!pose.scale[0]){
        assert.ok(part.name==='pulse'?phase!=='attack':part.name==='loader'&&(phase!=='reload'||k===0||k===7));
        continue;
      }
      const q=gauntletProjection(cam,matrices[i]), p=points[i];
      const edge=part.name==='cuff'||part.name==='loader';
      for(let j=0;j<p.length;j+=3) {
        const x=p[j],y=p[j+1],z=p[j+2];
        const d=distance-q[8]*x-q[9]*y-q[10]*z-q[11];
        const u=cx+(q[0]*x+q[1]*y+q[2]*z+q[3])*focal/d;
        const v=cy-(q[4]*x+q[5]*y+q[6]*z+q[7])*focal/d;
        if(!(d>7))throw Error('Near plane '+part.name);
        if(edge&&v>cam.height)continue;
        visible++;
        margin=Math.min(margin,u,v,cam.width-u,edge?Infinity:cam.height-v);
      }
    }
  }
  assert.ok(margin>=12,item.id+' '+model.style+' '+margin);
  return [visible,margin];
}

test('original dye pairs and the twelve action heads clear the HUD throughout all five gestures',t=>{
  let vertices=0, margin=Infinity, poses=0;
  const measure=(item,style)=>{
    const model=gauntletModel(item,style);
    const [count,gap]=check(model,item);
    margin=Math.min(margin,gap);
    vertices+=count;
    poses+=40;
  };
  for(const actor of own)for(const item of crossingSuits(actor))measure(item,styleOf(actor));
  for(const style of Object.keys(bracerStyles))measure(crossingSuits(own[0])[0],style);
  assert.equal(poses,6960);
  t.diagnostic(JSON.stringify({poses,vertices,margin}));
});
