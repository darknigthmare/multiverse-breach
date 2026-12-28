import {
  addBox as box,addCylinder as cylinder,addQuad as quad,
  addTriangle as tri,mergePlaced,meshBuilder,beam
} from '../kart/kartMeshPrimitives.js';
import { material,mixColor,surface } from './mesh.js';

export const compassAngle=Math.PI/2;
export const around=(x,y,z,a,r)=>[x+Math.sin(a)*r,y+Math.cos(a)*r,z];

// Relief is cut from matte enamel, polished rims and two readable colours.
// Keep the district palette for the housing. The pointer and destination
// use the same pair of signals in every workshop and on the HUD.
export function roomEnamel(p){
  const enamel=mixColor(p.deep,p.mint,.225);
  return {...p,enamel,ivory:mixColor(p.trim,'#fffae5',.63),
    rim:material(mixColor('#feca74',p.brass,.25),surface.brass),
    iron:material(mixColor(p.base,'#647786',.43),surface.brass),
    accent:material(mixColor(p.brick,p.amber,.23),surface.brass),
    dial:mixColor('#10243d',p.ink,.38),steel:mixColor('#305374',p.tile,.35),
    porcelain:material('#fff3bf',surface.lamp),
    target:material('#ffb233',surface.lamp),needle:material('#54ffdb',surface.lamp),
    rose:material('#ff735c',surface.lamp)};
}

// The instrument faces +Z. This is a true rotation of the vertical
// primitive, including each triangle normal, winding and front bevel.
export function lathe(m,x,y,z,r,depth,c,n=16,top=r){
  const first=m.positions.length;
  cylinder(m,0,0,0,r,depth,c,n,top);
  const a=m.positions,b=m.normals;
  for(let i=first;i<a.length;i+=3){
    const t=a[i+1],ny=b[i+1];
    a[i]+=x;a[i+1]=y-a[i+2];a[i+2]=z+t;
    b[i+1]=-b[i+2];b[i+2]=ny;
  }
}

// A hollow turned band. No coplanar caps on the dial or on the toothed
// wheels. Both edges can be seen from the reverse side of a cabinet.
export function ring(m,x,y,z,r,w,h,c,n=24){
  for(let i=0;i<n;i++){
    const a=4*compassAngle*i/n,b=4*compassAngle*(i+1)/n;
    const point=(u,t=0,k=0)=>around(x,y,z+h*k,u,r-w*t);
    const A=point(a),B=point(b),C=point(b,1),D=point(a,1);
    const e=point(a,0,1),f=point(b,0,1),g=point(b,1,1),j=point(a,1,1);
    quad(m,A,B,C,D,c);quad(m,e,j,g,f,c);
    quad(m,A,e,f,B,c);quad(m,C,g,j,D,c);
  }
}

export function cog(m,x,y,z,r,p,n=12){
  const h=.18*r;
  for(let i=0;i<n;i++){
    const a=compassAngle*4*i/n;
    const tip=around(x,y,z,a,r);
    beam(m,around(x,y,z,a,.848*r),tip,.855*r/n,p.rim);
  }
  ring(m,x,y,z-h*.5,.858*r,.14*r,h,p.accent,n*2);
  ring(m,x,y,z+h*.5,.79*r,.03*r,h*.16,p.rim,n*2);
  for(let i=0;i<6;i++)beam(m,around(x,y,z,compassAngle*2*i/3,r*.16),
    around(x,y,z,compassAngle*2*i/3,r*.746),r*.054,p.brass);
  lathe(m,x,y,z-h*.7,r*.22,h*1.52,p.iron,10);
  lathe(m,x,y,z+h*.82,r*.14,h*.3,p.rim,6);
  lathe(m,x,y,z+h*1.12,r*.072,h*.14,p.dial,6);
}

export function star(m,x,y,z,r,c){
  const high=[x,y+r,z],low=[x,y-r,z],left=[x-r*.72,y,z],right=[x+r*.72,y,z];
  const tip=[x,y,z+.38*r];
  for(const [a,b] of [[high,left],[left,low],[low,right],[right,high]])tri(m,a,b,tip,c);
  quad(m,low,left,high,right,c);
}

export function raisedNumber(m,x,y,z,n,p,scale=1){
  const w=.051*scale,h=.185*scale;
  for(let k=0;k<n;k++){
    const q=x+(k-(n-1)/2)*w*1.74;
    box(m,q,y-h/2,z,w,h,w*.66,p);
  }
}

export function radial(m,n,make){
  const unit=meshBuilder();
  make(unit);
  for(let i=0;i<n;i++)mergePlaced(m,unit,0,0,0,4*compassAngle*i/n);
}
