import {
  meshBuilder,addQuad as quad,addTriangle as tri,addCylinder as drum,addBox as box,
  beam,addTaperedBlock as block,mergePlaced
} from './kartMeshPrimitives.js';
import { passageCrest,glasswork } from './kartWorkEmblem.js';

const sides=[-1,1];
const heights={cable:82,truss:36,viaduct:47,trestle:26};
const tau=Math.PI*2;

function firebox(m,x,y,p){
  drum(m,x,y,0,4.236,2.369,p.stone,8,2.734);
  drum(m,x,y+2.35,0,2.65,5.347,p.flame,8,3.338);
  for(const s of sides)for(const d of sides){
    beam(m,[x+1.822*s,y+2.193,1.822*d],[x+2.581*s,y+8.518,2.581*d],.266,p.gold);
  }
  drum(m,x,y+7.631,0,4.464,2.614,p.copper,8,1.064);
  drum(m,x,y+10.163,0,1.153,2.531,p.trim,6,.156);
}

function pier(m,x,h,kind,p,mark){
  const built=kind==='viaduct',pole=kind==='cable';
  const base=built?p.masonry:kind==='trestle'?p.wood:p.stone;
  block(m,x,-4.558,0,11.967,12.475,12.252,.81,base);
  for(const y of [5.86,h-11.21,h-3.45])box(m,x,y,0,11.473,1.648,11.53,p.gold);
  for(const s of sides){
    box(m,x+3.679*s,6.12,4.427,1.111,h-10.182,1.179,p.trim);
    if(pole){
      const hanger=[x+4.397*s,h+3.441,.14];
      beam(m,[x+4.397*s,h-17.855,.17],hanger,.938,p.copper);
      const reach=[x+19.663*s,h-8.177,0];
      beam(m,hanger,reach,.721,p.trim);
      beam(m,[x+4.263*s,h-8.166,0],reach,1.722,p.stone);
      for(let j=0;j<3;j++){
        const a=x+s*(6.482+j*4.141);
        const b=h-9.155;
        quad(m,[a,b,1.631],[a,b-8.716,1.631],[a+s*3.746,b-6.426,2.651],[a+s*3.746,b,1.631],j%2?p.flame:p.light);
      }
    }
  }
  if(built){
    for(let i=0;i<5;i++){
      const y=8.551+5.413*i;
      box(m,x,y,4.652,i%2?7.177:6.093,4.637,1.383,i%2?p.trim:p.masonry);
    }
    for(const s of sides)drum(m,x+s*3.482,10.017,4.743,1.355,h-19.762,p.gold,6,.922);
  }else if(kind==='truss'){
    for(let i=0;i<4;i++){
      const s=i%2?1:-1,y=5.817*i+7.751;
      beam(m,[x+3.667*s,y,5.861],[x-3.667*s,y+5.817,5.861],.735,i%3?p.gold:p.flame);
    }
  }else if(kind==='trestle'){
    for(const s of sides){
      const at=t=>[x+4.552*s,17.356+t*5.152,4.833+t*2.293];
      for(let j=0;j<4;j++)beam(m,at(j*.21),at(j*.21+.153),.916,j%2?p.wood:p.copper);
    }
  }
  const y=pole?h*.557:built?h*.689:h*.582;
  box(m,x,y-5.22,5.889,10.62,10.672,1.447,p.gold);
  box(m,x,y-4.674,6.729,9.383,9.407,.424,p.ink);
  glasswork(m,mark,x,y,7.067,8.448,p.light,p.flame);
  firebox(m,x,h+2.67,p);
}

export function pierMouth(site,p,seal){
  const {kind,margin:w}=site;
  const m=meshBuilder(),h=heights[kind];
  for(const s of sides)pier(m,w*s,h,kind,p,seal.mark);
  if(kind==='cable'){
    const crest=meshBuilder();
    passageCrest(crest,p,seal);
    mergePlaced(m,crest,0,h-2.941,5.684,0,2.382);
    for(const s of sides){
      const pt=t=>[s*(10.12+(w-29.375)*t),h-2.342-6.867*Math.sin(t*Math.PI),2.71];
      for(let i=0;i<8;i++){
        beam(m,pt(i/8),pt((i+1)/8),.342,p.gold);
        const a=pt((i+.101)/8),b=pt((i+.897)/8),q=pt((i+.5)/8);
        tri(m,a,b,[q[0],q[1]-3.414,3.476],i%3?p.light:p.flame);
      }
    }
  }
  return m;
}

// The suspension, walkways and abutments use the existing bridge's
// cross sections. Register each attachment against both ends of a rib.
export function pierRails(m,b,at,p){
  const n=2*Math.ceil(b.span/32);
  for(const sign of sides){
    const edge=(u,h,k=0)=>at(u,sign*(b.margin+k),h);
    const pt=(i,h,k)=>edge(b.span*(i/n-.5),h,k);
    for(let i=0;i<n;i++){
      if(b.kind==='truss'||b.kind==='trestle'){
        const h=b.kind==='truss'?23:9;
        for(const d of [0,1])beam(m,pt(i,h*d+1.216,1.86),pt(i+1,h*(1-d)+1.219,1.86),.874,p.copper);
        if(b.kind==='truss'){
          const u=(i+.5)/n*b.span-b.span*.5;
          const rivet=edge(u,12.668,.58);
          drum(m,rivet[0],rivet[1]-1.427,rivet[2],1.813,2.855,p.gold,6);
        }
      }else if(b.kind==='viaduct'){
        const step=b.span/n;
        const arc=(a,k)=>edge((i+.5-.486*Math.cos(a))*step-b.span*.5,10.63+Math.sin(a)*k,.182);
        for(let j=0;j<5;j++){
          const a=j*tau/10,c=a+tau/10;
          quad(m,arc(a,6.42),arc(c,6.42),arc(c,8.46),arc(a,8.46),j===2?p.gold:p.trim);
        }
      }else{
        const q=i+.5,t=q/n*2-1;
        beam(m,pt(q,10,0),pt(q,14+61*t*t,0),.289,p.silk);
      }
      // A repeated row of reflectors picks out both curbs, independently
      // of the painted lane arrows and the two precision gates.
      for(let j=0;j<2;j++){
        const a=i+.124+j*.5,c=a+.285;
        quad(m,pt(a,1.236,-2.337),pt(a,3.913,-2.337),pt(c,3.913,-2.337),pt(c,1.236,-2.337),j?p.light:p.flame);
      }
    }
  }
}
