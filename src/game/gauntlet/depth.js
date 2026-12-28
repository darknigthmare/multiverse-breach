import { gauntletMatrices } from './motion.js';
import { gauntletCamera,gauntletProjection } from './camera.js';

// Both the view and the directional shadow map use the same front faces.
// The camera interpolates reciprocal depth, the light uses orthographic Z.
function triangle(target,a,b,c,id) {
  const x=b[0]-a[0], y=b[1]-a[1], u=c[0]-a[0], v=c[1]-a[1];
  const det=x*v-y*u;
  if(det>=-1e-8)return;
  const {width:w,height:h,z,face}=target;
  const x0=Math.max(0,Math.ceil(Math.min(a[0],b[0],c[0])-.500001));
  const y0=Math.max(0,Math.ceil(Math.min(a[1],b[1],c[1])-.500001));
  const x1=Math.min(w-1,Math.floor(Math.max(a[0],b[0],c[0])-.499999));
  const y1=Math.min(h-1,Math.floor(Math.max(a[1],b[1],c[1])-.499999));
  if(x0>x1 || y0>y1)return;
  const dl=v/det, dr=-y/det;
  const dh=b[2]-a[2], dk=c[2]-a[2];
  for(let row=y0;row<=y1;row++){
    const dx=x0+.5-a[0], dy=row+.5-a[1];
    let l=(dx*v-dy*u)/det, r=(dy*x-dx*y)/det, i=row*w+x0;
    for(let col=x0;col<=x1;col++,i++,l+=dl,r+=dr){
      if(l<-.000001 || r<-.000001 || l+r>1.000001)continue;
      const d=a[2]+l*dh+r*dk;
      if(d>z[i]){
        z[i]=d;
        if(face)face[i]=id;
      }
    }
  }
}

function sundial(size,dir,span) {
  const [x,y,z]=dir, d=Math.hypot(x,z);
  const a=z/d, b=-x/d;
  // Screen coordinates are centred on the wrist. The longer sleeve may
  // extend beyond the footprint, in which case that sample receives sun.
  return {width:size,height:size,z:new Float32Array(size*size).fill(-Infinity),
    zoom:size/span,mid:size/2, u:[a,0,b],v:[y*b,d,-a*y],w:dir};
}

function projectLight(s,p,x,y,z) {
  p[0]=s.mid+s.zoom*(x*s.u[0]+z*s.u[2]);
  p[1]=s.mid-s.zoom*(x*s.v[0]+y*s.v[1]+z*s.v[2]);
  p[2]=x*s.w[0]+y*s.w[1]+z*s.w[2];
}

export function lightAt(s,x,y,z,cosine){
  if(!s||cosine<=0)return 1;
  const u=Math.floor(s.mid+s.zoom*(x*s.u[0]+z*s.u[2]));
  const v=Math.floor(s.mid-s.zoom*(x*s.v[0]+y*s.v[1]+z*s.v[2]));
  if(u<1||v<1||u>=s.width-1||v>=s.height-1)return 1;
  const h=x*s.w[0]+y*s.w[1]+z*s.w[2]+(.48+1.5*(1-cosine))/s.zoom;
  const i=u+v*s.width;
  let lit=0;
  for(let k=i-s.width;k<=i+s.width;k+=s.width){
    lit+=Number(h>=s.z[k-1])+Number(h>=s.z[k])*2+Number(h>=s.z[k+1]);
  }
  return .27+.73*lit/12;
}

export function projectGauntlet(model,sample,scale,dir,shadowSize,mode,angle,phase) {
  const cam=gauntletCamera(scale,mode,angle,phase);
  const {width,height,focal,distance,cx,cy}=cam;
  const target={width,height,z:new Float32Array(width*height),face:new Int32Array(width*height).fill(-1)};
  const shadow=shadowSize?sundial(shadowSize,dir,mode==='insignia'?11:62):null;
  const matrices=gauntletMatrices(model,sample);
  const count=model.parts.reduce((n,g)=>n+g.tints.length,0);
  const partId=new Uint8Array(count), pigment=new Uint8Array(count);
  const normals=new Float32Array(count*3), axes=[];
  const image=[[0,0,0],[0,0,0],[0,0,0]], sun=[[0,0,0],[0,0,0],[0,0,0]];
  let base=0;
  for(let k=0;k<matrices.length;k++) {
    const group=model.parts[k], scalePart=sample.pose[k].scale[0];
    const q=gauntletProjection(cam,matrices[k]);
    axes.push(q);
    if(!scalePart)continue;
    const points=group.positions, n=group.normals;
    for(let j=0;j<points.length;j+=9) {
      const id=base+j/9, a=j/3;
      const nx=n[a], ny=n[a+1], nz=n[a+2];
      const ix=(q[0]*nx+q[1]*ny+q[2]*nz)/scalePart;
      const iy=(q[4]*nx+q[5]*ny+q[6]*nz)/scalePart;
      const iz=(q[8]*nx+q[9]*ny+q[10]*nz)/scalePart;
      const sx=points[j],sy=points[j+1],sz=points[j+2];
      const eye=(distance-q[11])*iz-q[3]*ix-q[7]*iy-(nx*sx+ny*sy+nz*sz)*scalePart>0;
      const casts=shadow&&ix*dir[0]+iy*dir[1]+iz*dir[2]>0;
      if(!eye&&!casts)continue;
      for(let m=0;m<3;m++) {
        const at=j+m*3;
        const x=points[at],y=points[at+1],z=points[at+2];
        const u=q[0]*x+q[1]*y+q[2]*z+q[3],v=q[4]*x+q[5]*y+q[6]*z+q[7];
        const w=q[8]*x+q[9]*y+q[10]*z+q[11];
        if(eye){
          const p=image[m], d=1/(distance-w);
          p[0]=cx+u*focal*d;p[1]=cy-v*focal*d;p[2]=d;
        }
        if(casts)projectLight(shadow,sun[m],u,v,w);
      }
      if(eye){
        partId[id]=k;pigment[id]=group.tints[j/9];
        normals[id*3]=ix;normals[id*3+1]=iy;normals[id*3+2]=iz;
        triangle(target,image[0],image[1],image[2],id);
      }
      if(casts)triangle(shadow,sun[0],sun[1],sun[2],id);
    }
    base+=group.tints.length;
  }
  return {...target,model,sample,cam,partId,pigment,normals,axes,shadow,scale};
}
