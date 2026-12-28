import { foundry,gauntletPalette,gauntletTints } from '../gauntlet/foundry.js';
import { displayedInlay } from '../wardrobeInlays.js';
import { coachPlan } from './kartCoachPlans.js';
import { riderPattern } from './kartRiderProfiles.js';
import { ridingHelmet } from './kartRiderHelmet.js';
import { ridingSuit,sleeve,raceWheel } from './kartRiderSuit.js';
import { reach,riderMatrix,riderPose } from './kartRiderMotion.js';

// Geometry and materials have independent identities. A change of dye
// leaves all seven pivots, poses and the car's handling alone.
export const raceLayers=['suit','helmet','wheel','sleeves'];
export const raceSurfaces=Object.freeze({
  cloth:1,metal:1.04,visor:1.08,enamel:1.12,signal:1.16
});
function surface(tint){
  if(tint==='fire'||tint==='core')return raceSurfaces.signal;
  if(tint==='glass'||tint==='gem')return raceSurfaces.visor;
  if(tint==='brass'||tint==='wire'||tint==='coal')return raceSurfaces.metal;
  if(tint==='mid'||tint==='accent'||tint==='bright'||tint==='rim')return raceSurfaces.enamel;
  return raceSurfaces.cloth;
}

export function ridingColours(spec){
  const skin=spec.spritePalette;
  const item={cloth:spec.color,accent:spec.accent,thread:spec.detailColor,finish:0,trim:4};
  const valid=value=>/^#[0-9a-f]{6}$/i.test(value);
  if(!valid(item.cloth))item.cloth='#29394b';
  if(!valid(item.accent))item.accent='#67e4da';
  if(!valid(item.thread))item.thread='#ffe699';
  const swatches=gauntletPalette(item,skin,displayedInlay(spec)?.thread);
  // Pale team liveries need a dark lining for the silhouette to read
  // against their own bodywork. Preserve the chosen hue in the braid.
  const lining={shade:.65,deep:.54,mid:.79,rim:.95};
  return swatches.map((rgb,i)=>{
    const tint=gauntletTints[i],factor=lining[tint]||1;
    return [...rgb.map(c=>c*factor),surface(tint)];
  });
}

export function riderModel(spec){
  const profile=riderPattern(spec);
  if(!profile)return null;
  const {part,finish}=foundry(),coach=coachPlan(spec);
  const piece=(name,layer=name)=>part(name,layer,[0,0,0]);
  ridingSuit(piece('suit'),profile);
  ridingHelmet(piece('helmet'),profile,coach.mark);
  raceWheel(piece('wheel'));
  for(const side of ['left','right']){
    sleeve(piece(side+'-arm','sleeves'),reach[0],false);
    sleeve(piece(side+'-cuff','sleeves'),reach[1],true);
  }
  // A fixed column joins the chassis. The shaft ends on the wheel's
  // rotation axis even at full lock and the hand grips never turn it.
  const link=piece('column','wheel');
  link.rod([0,-17,-64],[0,34.51,-73.54],4.7,'coal',8,3.8);
  link.rod([0,34.51,-73.54],[0,42,-55],3.7,'brass',8);
  link.bead(0,34.51,-73.54,5.75,'rim');
  const parts=finish();
  let count=0;
  for(const part of parts){
    part.start=count;
    part.count=part.positions.length/3;
    count+=part.count;
  }
  return {profile,coach,parts,count,colours:ridingColours(spec)};
}

// Produce an indexed part table over a single triangle stream. The GPU
// holds the bind geometry once. A sprite export bakes the same transforms.
export function riderMesh(model,pose=riderPose(model.profile),anchor=[0,0,0],solo=null){
  const n=solo?model.parts.reduce((n,p)=>p.layer===solo?n+p.count:n,0):model.count;
  let start=0;
  const positions=new Float32Array(3*n),normals=new Float32Array(3*n);
  const colors=new Float32Array(4*n),parts=[];
  const transform=(src,i,m,r)=>m[r]*src[i]+m[4+r]*src[i+1]+m[8+r]*src[i+2];
  for(const [index,part] of model.parts.entries()){
    const {name,layer,count,tints}=part;
    if(solo&&layer!==solo)continue;
    parts.push({name,layer,start,count});
    const m=pose&&riderMatrix(pose[index]);
    for(let i=0;i<count;i++){
      const a=i*3,b=i-i%3;
      for(let r=0;r<3;r++){
        const d=3*start+a+r;
        const p=m?transform(part.positions,a,m,r)+m[r+12]:part.positions[a+r];
        positions[d]=anchor[r]+p*.01;
        normals[d]=m?transform(part.normals,b,m,r):part.normals[b+r];
      }
      colors.set(model.colours[tints[b/3]],(start+i)*4);
    }
    start+=count;
  }
  return {parts,positions,normals,colors,driverAnchor:anchor};
}
