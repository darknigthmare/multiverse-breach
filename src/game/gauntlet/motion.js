import { bracerMotions } from '../crossingBracerArt.js';

// Local glTF-compatible transforms. Parent rotation is applied once to
// each child's pivot. No independent clock in the glove or left hand.
function rotation(x,y,z) {
  const a=Math.sin(x*.5), b=Math.sin(y*.5), c=Math.sin(z*.5);
  const u=Math.cos(x*.5), v=Math.cos(y*.5), w=Math.cos(z*.5);
  return [a*v*w-u*b*c,u*b*w+a*v*c,u*v*c-a*b*w,u*v*w+a*b*c];
}

export function gauntletPose(model,phase,frame) {
  if(!bracerMotions.includes(phase)||!Number.isFinite(frame)) return null;
  const k=Math.max(0,Math.min(frame,7)), t=k/7, wave=Math.sin(k*Math.PI/4);
  const ready=phase==='idle', dry=phase==='empty', reload=phase==='reload';
  const attack=phase==='attack', cool=phase==='recovery';
  const contact=model.style==='contact', pulse=attack?Math.sin((.12+.78*t)*Math.PI):0;
  const lift=reload?Math.sin(Math.PI*t):0;
  const insert=reload?[0,.14,.56,.95,1,.78,.26,0][Math.round(k)]:0;
  const spring=cool?1-t:0;
  const kick=pulse+.23*spring;
  const breathe=ready||dry?wave:0;
  const fork=kick*.28+Math.max(spring*.15,0)+lift*.18;
  const pose=model.parts.map(p=>{
    const parent=model.parts[p.parent];
    const v=p.pivot.map((n,i)=>n-(parent?.pivot[i]??0));
    let x=0,y=0,z=0,scale=1;
    const name=p.name;
    switch(name) {
      case 'cuff':
        v[0]+=(contact?-1.17:.42)*kick+1.6*lift;
        v[1]+=.31*breathe-.62*lift+(contact?1.26:-1.22)*kick-(dry?1.67:0);
        v[2]+=(contact?-6.34:2.22)*kick+.18*breathe;
        x=.014*breathe+(contact?.014:.114)*kick-.067*lift-(dry?.111:0);
        z=.012*breathe+.026*kick-.21*lift-(dry?.065:0);
        y=-.086*lift-.022*kick;
        break;
      case 'insignia':
        z=.17*lift-.115*kick+.022*breathe;
        x=.043*kick+.054*lift;
        break;
      case 'seal':
        y=.031*breathe+lift*.62+kick*.1;
        break;
      case 'palm':
        x=(contact?-.026:.043)*kick-.091*lift;
        y=.061*lift;
        z=.053*kick;
        break;
      case 'port':
      case 'starboard':
        z=(name==='port'?1:-1)*(.144*kick+.061*lift);
        break;
      case 'thumb':
        z=.113*kick-.195*lift;
        y=.075*lift;
        break;
      case 'action':
        v[2]+=kick*(contact?-1.04:1.55);
        v[1]+=.24*lift;
        break;
      case 'rotor':
        z=(attack?t:cool?1+spring*.2:reload?lift:0)*Math.PI*
          (['plasma','projectile','focus'].includes(model.style)?2/3:1/2);
        break;
      case 'left-fork':
      case 'right-fork':
        y=(name==='left-fork'?1:-1)*fork;
        break;
      case 'pulse':
        scale=attack?pulse:0;
        break;
      case 'cell':
        v[0]-=reload?[0,.62,2.4,1.34,.12,.02,0,0][Math.round(k)]:0;
        x=lift*.58;
        break;
      case 'loader':
        scale=insert>0?1:0;
        v[0]=-8.45-5.8*(1-insert);
        v[1]=-.39-17.3*(1-insert);
        v[2]=6.42+3*(1-insert);
        y=-1.173;
        x=.708+.22*(1-insert);
        z=.058*(1-insert);
        break;
      default:
        if(name.startsWith('digit-'))x=-.149*kick+.061*breathe+.11*lift;
        if(name.startsWith('tip-'))x=-.19*kick+.096*lift;
    }
    return {translation:v,rotation:rotation(x,y,z),scale:[scale,scale,scale]};
  });
  const hot=attack?.45+pulse*.55:cool?.28*spring:0;
  const level=dry?0:reload||cool?t:attack?0:1;
  return {pose,dry,hot,level,charge:dry?0:reload?Math.max(.05,1-lift):.84+.13*breathe};
}

export function gauntletMatrices(model,sample) {
  const out=[];
  for(let i=0;i<model.parts.length;i++){
    const t=sample.pose[i], [x,y,z,w]=t.rotation, s=t.scale[0];
    const [tx,ty,tz]=t.translation;
    const m=[
      s*(1-2*(y*y+z*z)),2*s*(x*y-z*w),2*s*(x*z+y*w),tx,
      2*s*(x*y+z*w),s*(1-2*(x*x+z*z)),2*s*(y*z-x*w),ty,
      2*s*(x*z-y*w),2*s*(y*z+x*w),s*(1-2*(x*x+y*y)),tz
    ];
    const parent=out[model.parts[i].parent];
    if(!parent){out.push(m);continue;}
    const matrix=[];
    for (let k=0;k<12;k+=4)for(let j=0;j<4;j++){
      matrix.push(parent[k]*m[j]+parent[k+1]*m[j+4]+parent[k+2]*m[j+8]+(j===3?parent[k+3]:0));
    }
    out.push(matrix);
  }
  return out;
}
