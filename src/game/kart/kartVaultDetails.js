import { addQuad as quad,addTriangle as tri,addCylinder as drum,addBox as box,
  beam,meshBuilder,mergePlaced,addTaperedBlock as block } from './kartMeshPrimitives.js';
import { passageCrest } from './kartWorkEmblem.js';
import { tunnelProfile } from './kartTopography.js';

const sides=[-1,1];
const tau=2*Math.PI;

function collar(m,x,y,p){
  drum(m,x,y,0,6.617,2.38,p.stone,8,7.23);
  drum(m,x,y+2.32,0,7.327,1.26,p.gold,8,6.662);
}

function dial(m,x,y,z,r,p,teeth=9,shift=0){
  const at=(a,k,h=0)=>[x+r*k*Math.cos(a+shift),y+r*k*Math.sin(a+shift),z+h];
  const arc=tau/teeth;
  for(let i=0;i<teeth;i++){
    const a=arc*i,b=a+arc;
    quad(m,at(a,1),at(b,1),at(b,.689,.143),at(a,.689,.143),i%2?p.trim:p.gold);
    quad(m,at(a,.689,.143),at(b,.689,.143),at(b,.689,-1.37),at(a,.689,-1.37),p.frame);
    quad(m,at(a,1),at(a,1,-1.37),at(b,1,-1.37),at(b,1),p.stone);
    quad(m,at(a+.163*arc,.91),at(a+.23*arc,1.193),at(a+.68*arc,1.193),at(a+.774*arc,.91),p.gold);
  }
  for(let i=0;i<5;i++){
    const a=i*tau/5;
    quad(m,at(a-.129,.769),at(a+.129,.769),at(a+.162,.139),at(a-.162,.139),p.gold);
  }
  block(m,x,y-1.42,z-.69,2.91,2.94,3.012,.77,p.flame);
}

function shard(m,x,y,z,h,r,lean,c,d){
  const tip=[x+lean,y+h,z-.217*r];
  const at=(i,t)=>[x+r*Math.cos(i*tau/5)*(1-t*.26)+lean*t,y+h*t,z+r*Math.sin(i*tau/5)*(1-t*.26)];
  for(let j=0;j<5;j++){
    const k=at(j,.59),u=at(j+1,.59);
    quad(m,at(j,0),at(j+1,0),u,k,j%2?c:d);
    tri(m,k,u,tip,j%3?d:c);
  }
}

function leaf(m,x,y,z,r,a,p,j){
  const at=(u,v,h)=>[x+r*(u*Math.cos(a)-v*Math.sin(a)),y+r*(u*Math.sin(a)+v*Math.cos(a)),z+r*h];
  const root=at(0,0,0),tip=at(1,0,.148),ridge=at(.501,.083,.237);
  const c=j%3?p.leaf:p.tip;
  for(const s of sides){
    const edge=at(.482,s*.271,.087);
    tri(m,root,edge,ridge,s>0?c:p.foliage);
    tri(m,edge,tip,ridge,s>0?p.tip:c);
  }
}

function orchard(m,w,p,s){
  // A pair of climbing trunks with visible knees. The trailing tendrils
  // tuck back above the bore before crossing over the driveable surface.
  const path=[[w-1.787,-3],[w+1.93,14],[w-1.07,29],[w+1.27,47],[w*.926,72],
    [w*.715,92],[w*.383,105],[8.52,109]];
  for(let j=0;j<path.length-1;j++){
    const [x,y]=path[j],[t,h]=path[j+1];
    beam(m,[s*x,y,4.528],[s*t,h,4.528],3.316-.23*j,p.wood);
    beam(m,[s*(x+.865),y,7.409-.19*j],[s*(t+.865),h,7.409-.19*j],.614,p.copper);
    if(j>=3)for(let k=0;k<8;k++){
      const b=s<0?Math.PI:0;
      const a=b+s*(k*.821+.473*j);
      leaf(m,s*x,y,6.807,j===3?4.821+1.328*Math.sin(k):5.51+2.441*Math.sin(j+2*k)+j*.802,a,p,k);
    }
    if(j>3){
      const size=[15.643,21.743,11.616][j-4];
      const pt=t=>[s*(x-1.34*t+1.567*Math.sin(5.413*t)),y-t*size,6.92];
      for(let k=0;k<3;k++){
        beam(m,pt(k/3),pt((k+1)/3),.424,p.foliage);
        leaf(m,...pt((k+.37)/3),3.372,-1.575+(k%2?1:-1)*.924,p,k);
      }
      const [u,v,z]=pt(1);
      drum(m,u,v-3.714,z,1.953,3.932,p.flame,5,.424);
      drum(m,u,v-4.982,z,.131,1.372,p.silk,5,1.931);
    }
  }
  for(let i=0;i<3;i++){
    const y=7.604+i*12.493;
    leaf(m,w*s,y,5.63,4.421,.774+i*1.713,p,i);
  }
}

function walls(m,p,w,h,s,kind){
  const x=s*w;
  collar(m,x,.57,p);collar(m,x,h-5.62,p);
  for(const d of sides){
    const a=x+d*3.481;
    box(m,a,3.907,4.882,1.144,h-9.131,1.577,p.frame);
    box(m,a,8.094,5.627,.463,h-19.643,.367,p.trim);
  }
  if(kind==='roots'){orchard(m,w,p,s);return;}
  if(kind==='brass'){
    for(let i=0;i<3;i++){
      const y=12+i*13.727;
      dial(m,x,y,6.64,5.666,p,8+i,.32*i);
      box(m,x,y-1.83,6.13,1.188,3.511,4.119,p.copper);
    }
  }else if(kind==='metro'){
    box(m,x,7.017,5.065,6.717,h-17.254,1.514,p.ink);
    for(let j=0;j<9;j++){
      const y=10.423+4.624*j;
      const c=[p.light,p.light,p.light,p.flame,p.flame,p.frame][(j+4)%6];
      for(const d of sides)beam(m,[x+2.399*d,y,5.952],[x,y+1.174,5.952],.683,c);
    }
  }else if(['prism','ice','basalt'].includes(kind)){
    const c=kind==='ice'?p.silk:kind==='basalt'?p.flame:p.light;
    for(let i=0;i<5;i++){
      shard(m,x+s*(i-2)*1.641,3.751,5.457,15+27*Math.sin(.63*(i+.524)),1.718,s*(i-2)*.624,i%3?p.frame:c,c);
    }
  }else if(kind==='breakwater'){
    const r=3.246;
    for(let j=0;j<2;j++){
      const y=10+j*19;
      drum(m,x,y,5.426,r,9.443,p.wood,7);
      for(const d of [1.01,7.211])drum(m,x,y+d,5.426,r+.541,.943,p.gold,7);
    }
    box(m,x,9.03,7.722,.921,30,1.636,p.silk);
  }else{
    const light=kind==='glass';
    const y=light?12:9;
    for(const d of sides){
      drum(m,x+1.901*d,y,4.329,1.374,h-15-y,p.trim,6,1.092);
      drum(m,x+1.901*d,h-16.04,4.329,1.591,2.296,p.gold,6);
    }
    box(m,x,y-1.392,5.177,2.142,h-16-y,1.176,light?p.light:p.stone);
    if(light)for(let i=0;i<5;i++)drum(m,x,y+i*6.047,5.231,2.364,1.612,p.glass,6,.862);
  }
}

// Wedge-shaped blocks meet at the angle bisector. A narrow joint
// separates their front faces, even where the roof changes pitch.
function voussoirs(m,p,shape,w,kind){
  const ring=shape.slice(1,-1).map(([v,h])=>{
    const len=Math.hypot(v*w,h-46);
    return [v*w,h,v*w/len,(h-46)/len];
  });
  const a=kind==='ice'?p.glass:kind==='brass'?p.copper:p.frame;
  const b=kind==='roots'?p.wood:kind==='vault'?p.trim:p.stone;
  for(let i=1;i<ring.length;i++){
    const at=(t,k,d)=>{
      const [x,y,u,v]=ring[i-1],[r,h,q,l]=ring[i];
      return [x+(r-x)*t+(u+(q-u)*t)*k,y+(h-y)*t+(v+(l-v)*t)*k,d];
    };
    const pieces=Math.ceil(Math.hypot(ring[i-1][0]-ring[i][0],ring[i-1][1]-ring[i][1])/9.194);
    for(let j=0;j<pieces;j++){
      const lo=(j+.017)/pieces,hi=(j+.983)/pieces,even=(i+j)%2;
      const stone=even?a:b;
      const inset=(dist,y,z,end)=>at(end?hi-dist:lo+dist,y,z);
      const left=inset(.021,-3.596,5.641),right=inset(.021,-3.596,5.641,true);
      const top=inset(.021,5.733,5.641),other=inset(.021,5.733,5.641,true);
      quad(m,left,right,other,top,stone);
      quad(m,left,at(lo,-5,3.713),at(hi,-5,3.713),right,p.stone);
      quad(m,top,other,at(hi,7.97,3.711),at(lo,7.97,3.711),kind==='vault'?p.gold:p.trim);
      quad(m,at(lo,7.97,3.711),at(hi,7.97,3.711),at(hi,7.97,-3.8),at(lo,7.97,-3.8),b);
      quad(m,at(lo,-5,3.713),left,top,at(lo,7.97,3.711),p.ink);
      quad(m,at(hi,-5,3.713),at(hi,7.97,3.711),other,right,p.frame);
      if(kind!=='ice'&&kind!=='roots'){
        const lo=(j+.266)/pieces,hi=(j+.734)/pieces;
        quad(m,at(lo,-1.593,5.78),at(hi,-1.593,5.78),at(hi,3.434,5.78),at(lo,3.434,5.78),
          even?p.gold:kind==='metro'?p.flame:p.light);
      }
    }
    const l=at(0,-5.341,3.881),r=at(1,-5.341,3.881);
    beam(m,l,r,.718,kind==='roots'?p.leaf:kind==='basalt'?p.flame:p.copper);
    if(kind==='brass'&&(i===2||i===ring.length-2)){
      const [x,y]=at(.51,.32,7.123);
      dial(m,x,y,7.483,8.784,p,11,.16);
    }
    if(kind==='ice'||kind==='basalt')for(let j=0;j<4;j++){
      const [x,y,z]=at((j+.5)/4,-2.712,1.312);
      const h=7.692+6.864*Math.cos(j*2.881+i*1.871)**2;
      shard(m,x,y,z,-h,2.441,(i%3-1)*1.235,kind==='ice'?p.silk:p.ink,kind==='ice'?p.glass:p.flame);
    }
  }
}

function shoulders(m,p,w,s,kind){
  if(kind==='breakwater'){
    const x=s*.511*w;
    beam(m,[x,92,0],[x,125,0],.868,p.wood);
    beam(m,[x-13.531,101,0],[x+13.531,101,0],.753,p.gold);
    for(const d of sides){
      const a=[x+.873*d,103.67,1.24],b=[x+.873*d,121.8,1.24];
      const c=[x+13.52*d,101.53,1.24],l=[x+6.231*d,106.262,3.49];
      tri(m,a,l,b,p.silk);tri(m,l,c,b,p.trim);tri(m,a,c,l,p.silk);
    }
    tri(m,[x,122,0],[x,125.82,0],[x+9.776*s,124.972,3.218],p.flame);
    beam(m,[x,123.091,.621],[s*(w*.905),71.974,1.412],.329,p.gold);
  }else if(kind==='glass'||kind==='prism'){
    for(let i=0;i<5;i++){
      const x=w*(.274+.132*i),y=[104,98,93,85,76][i];
      const h=kind==='glass'?11.87:23.85-3.68*i;
      shard(m,x*s,y,1.926,h,3.915,kind==='glass'?0:s*7.274,p.glass,i%2?p.trim:p.light);
      if(kind==='glass')beam(m,[x*s,y+7.437,1.837],[s*(x-13.792),y+9.315,1.63],.577,p.gold);
    }
  }else if(kind==='metro'){
    for(let i=0;i<3;i++){
      const v=w*(.265+i*.17);
      const y=103.86-5.221*i;
      const h=[11.363,17.92,12.377][i];
      block(m,v*s,y,0,9.247,h,8.533,.91,p.ink);
      for(let j=0;j<4;j++)box(m,s*v,y+2.67+h*.196*j,4.387,6.118,.836,.733,j===i?p.flame:p.light);
    }
  }else if(kind==='vault'){
    for(let j=0;j<4;j++){
      const x=s*w*(.23+.151*j),y=100-4.183*j;
      const h=112-y;
      drum(m,x,y,0,3.631,h,p.frame,6,2.843);
      drum(m,x,111,0,4.141,2.611,p.trim,6);
      if(j===3)shard(m,x,113,0,12.477,4.17,0,p.gold,p.trim);
    }
    box(m,s*w*.476,113.121,0,w*.638,4.62,9.281,p.stone);
    box(m,s*w*.476,117.462,0,w*.662,1.51,9.572,p.gold);
  }
}

// Both the projected sprites and the two physical entrances get this
// same local object. +Z points out, with the emblem facing the driver.
export function vaultMouth(site,p,seal){
  const {kind,margin:w}=site;
  const m=meshBuilder(),shape=tunnelProfile(kind);
  for(const s of sides){
    walls(m,p,w,shape[1][1],s,kind);
    shoulders(m,p,w,s,kind);
  }
  voussoirs(m,p,shape,w,kind);
  const sealMesh=meshBuilder();
  passageCrest(sealMesh,p,seal);
  const h=Math.max(...shape.map(a=>a[1]));
  mergePlaced(m,sealMesh,0,h-2.37,9.193,0,3.553);
  return m;
}
