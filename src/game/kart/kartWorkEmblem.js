import { worldPin } from '../gauntlet/insignia.js';
import { courtGlass } from '../mosaicCourtGlass.js';
import { colorRgba } from './kart3DMath.js';
import { addQuad as quad,addTriangle as tri } from './kartMeshPrimitives.js';
import { raceFinish,woodGrain } from './kartFinishes.js';

const painted=(c,a)=>[...colorRgba(c).slice(0,3),a];
export const gleam=c=>painted(c,1.25);
export const gild=c=>painted(c,raceFinish.metal);
export const face=c=>painted(c,raceFinish.stone);
export const plank=(c,a=0)=>painted(c,woodGrain(a));
const tau=2*Math.PI;

export function passageSeal(world){
  const pin=worldPin(world),mark=courtGlass(world);
  if(!pin&&mark.length!==9)return null;
  return {pin,mark};
}

// Reuse the local jeweller's drawing in the frame of the lintel. The
// original gestures and the stone relief agree even for asymmetrical pins.
function carving(m,p){
  const colors={
    brass:p.gold,bright:p.silk,mid:p.frame,deep:p.stone,coal:p.ink,
    rim:p.trim,accent:p.light,wire:p.silk,fire:p.flame,gem:p.light,
    glass:p.glass,ink:p.ink,core:p.flame
  };
  function line(x,y,a,b,r=.17,t='brass',d=0,end=r){
    const l=Math.hypot(a-x,b-y);
    if(l<1e-8)return;
    const c=(b-y)/l,s=(x-a)/l;
    const point=(u,v,k)=>[u+c*k,v+s*k,d+.133];
    quad(m,point(x,y,r),point(a,b,end),point(a,b,-end),point(x,y,-r),colors[t]);
  }
  function round(x,y,r,t='mid',d=0,h=.62,n=12){
    const at=i=>[x+r*Math.cos(i*tau/n),y+r*Math.sin(i*tau/n),d];
    for(let i=0;i<n;i++)tri(m,at(i),at(i+1),[x,y,d+h*.23],colors[t]);
  }
  function stone(x,y,r,t='fire',d=.41){round(x,y,r,t,d,r*3,6);}
  function facet(path,t='mid',d=0,h=.53,edge='brass'){
    const a=path[0],b=path[1],c=path[2];
    if((b[0]-a[0])*(c[1]-a[1])<(b[1]-a[1])*(c[0]-a[0]))path=path.slice().reverse();
    const x=path.reduce((s,v)=>s+v[0],0)/path.length;
    const y=path.reduce((s,v)=>s+v[1],0)/path.length;
    const at=([u,v],k)=>[x+(u-x)*k,y+(v-y)*k,k===1?d-h*.41:d+.073];
    for(let i=0;i<path.length;i++){
      const left=path[i],right=path[(i+1)%path.length];
      quad(m,at(left,1),at(right,1),at(right,.84),at(left,.84),colors[edge]);
      tri(m,at(left,.84),at(right,.84),[x,y,d+.124],colors[t]);
    }
  }
  const block=(x,y,w,h,t,d=0,depth=.55,edge='brass')=>facet([
    [x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]
  ],t,d,depth,edge);
  const jewel=(x,y,w,h,t,d=.16)=>facet([[x,y+h],[x-w,y],[x,y-h],[x+w,y]],t,d);
  function arc(x,y,rx,ry,angle,from,to,n,r,t,d=0){
    const ca=Math.cos(angle),sa=Math.sin(angle);
    const pt=i=>{
      const a=from+i*(to-from)/n;
      const u=Math.cos(a)*rx,v=Math.sin(a)*ry;
      return [x+ca*u-sa*v,y+sa*u+ca*v];
    };
    for(let i=0;i<n;i++)line(...pt(i),...pt(i+1),r,t,d);
  }
  const loop=(x,y,r,t='brass',d=0,thick=.23)=>arc(x,y,r,r,0,0,tau,12,thick,t,d);
  return {line,round,stone,facet,block,jewel,arc,loop};
}

export function glasswork(m,mark,x,y,z,size,color,glint){
  const unit=size/9;
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
    if(!(mark[i]&(1<<(8-j))))continue;
    const u=x+(j-4)*unit,v=y+(4-i)*unit,r=unit*.471;
    quad(m,[u-r,v-r,z],[u+r,v-r,z],[u+r,v+r,z],[u-r,v+r,z],j+i<7?glint:color);
  }
}

export function passageCrest(m,p,seal){
  const n=16,pt=(i,k,d)=>[k*Math.cos(i*tau/n),k*Math.sin(i*tau/n),d];
  for(let i=0;i<n;i++){
    const a=i+1;
    tri(m,pt(i,4.027,-.41),pt(a,4.027,-.41),[0,0,-.41],p.ink);
    quad(m,pt(i,4.323,-2.31),pt(a,4.323,-2.31),pt(a,4.523,-.327),pt(i,4.523,-.327),p.stone);
    quad(m,pt(i,4.523,-.327),pt(a,4.523,-.327),pt(a,4.162,.166),pt(i,4.162,.166),i%4?p.gold:p.silk);
    quad(m,pt(i,4.162,.166),pt(a,4.162,.166),pt(a,3.951,-.41),pt(i,3.951,-.41),p.frame);
  }
  // The back plate carries a pair of enamel chevrons. The lower one
  // is visible even through the far end of a long arcade.
  for(let i=0;i<n;i++){
    const a=i+1;
    quad(m,pt(a,4.323,-2.31),pt(i,4.323,-2.31),pt(i,3.892,-2.565),pt(a,3.892,-2.565),i%4?p.copper:p.light);
    tri(m,pt(a,3.892,-2.565),pt(i,3.892,-2.565),[0,0,-2.565],p.stone);
  }
  for(const s of [-1,1]){
    for(let i=0;i<2;i++){
      const y=.86-i*1.611;
      const a=[0,y+1.231,-2.624],b=[s*2.503,y-.628,-2.624];
      quad(m,a,b,[b[0],b[1]-.829,b[2]],[a[0],a[1]-.829,a[2]],s>0?p.light:p.flame);
    }
  }
  if(seal.pin)seal.pin.sculpt(carving(m,p));
  else glasswork(m,seal.mark,0,0,0,5.658,p.light,p.flame);
}
