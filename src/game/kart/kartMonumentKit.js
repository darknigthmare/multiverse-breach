import {meshBuilder,addBox,addTriangle,addQuad,addCylinder,addSphere,addTaperedBlock,beam} from './kartMeshPrimitives.js';
import {front,sides} from './kartFrontageMesh.js';
import {tint} from './kart3DMath.js';

const tau=Math.PI*2;
export const ends=[-1,1];

// The model sheets are drawn in a 100 × 100 × 100 workshop. The projection
// and anchoring code converts them into the exact surveyed lot. The helpers
// below create geometry, including the back and the sides of each rib.
export function monumentKit(mesh,faces,plate,landmark){
  const [ink,sky,haze,mint,amber,deep]=plate.palette;
  const color=landmark.color||sky,metal=landmark.accent||mint;
  const dark=tint(deep,.72),rim=tint(color,1.32),pearl='#fff4cc',white='#e5fffa';
  const box=(...args)=>addBox(mesh,...args);
  const drum=(x,y,z,r,h,c,top=r,sides=8)=>addCylinder(mesh,x,y,z,r,h,c,sides,top);
  const ball=(x,y,z,r,h,d,c,n=8,m=4)=>addSphere(mesh,x,y,z,r,h,d,c,n,m);
  const taper=(...args)=>addTaperedBlock(mesh,...args);
  const rail=(a,b,r,c)=>beam(mesh,a,b,r,c);
  const quad=(...args)=>addQuad(mesh,...args);
  const tri=(...args)=>addTriangle(mesh,...args);
  const chain=(r,c,...points)=>{
    for(let i=1;i<points.length;i++)rail(points[i-1],points[i],r,c);
  };
  const tooth=(x,y,z,r,h,c)=>{
    drum(x,y,z,0,h*.36,tint(c,.73),r,5);
    drum(x,y+h*.36,z,r,h*.64,c,0,5);
  };
  const capsule=(x,y,z,r,h,c)=>{
    drum(x,y,z,r*.62,h*.12,dark,r);
    drum(x,y+h*.12,z,r,h*.76,c);
    drum(x,y+h*.88,z,r,h*.12,amber,r*.66);
  };
  const round=(n,fn,phase=0)=>{
    for(let i=0;i<n;i++){
      const a=i*tau/n+phase;
      fn(Math.cos(a),Math.sin(a),i,a);
    }
  };
  // Upright elliptical frame, double-sided with an open centre. Offset
  // circles along the depth axis to nest lenses, flywheels and gear teeth.
  const hoop=(x,y,z,rx,ry,r,depth,c,count=18,start=0,end=tau)=>{
    const at=(a,f,w)=>[x+Math.cos(a)*(rx-r*f),y+Math.sin(a)*(ry-r*f),z+w*depth*.5];
    let last=null;
    for(let i=0;i<=count;i++){
      const a=start+(end-start)*i/count;
      const section=[at(a,0,-1),at(a,0,1),at(a,1,1),at(a,1,-1)];
      if(last)for(let k=0;k<4;k++){
        const next=(k+1)%4;
        quad(last[k],section[k],section[next],last[next],k===2?tint(c,.65):c);
      }
      if(end-start<tau-.001&&(i===0||i===count))quad(...section,c);
      last=section;
    }
  };
  // A mask is a closed rectangular wall plus two panels facing opposite
  // directions. One-sided panels are useful above a counter or between piers.
  const plaque=(id,x,y,z,w,h,d)=>front(faces,id,x,y,z,w,h,d);
  const pair=(id,x,y,z,w,h,d)=>{
    for(const dir of ends)plaque(id,x,y,z+d*dir/2,w,h,dir);
  };
  const wall=(id,x,y,z,w,h,d,base=deep,side=0)=>{
    box(x,y,z,w,h,d,base);
    pair(id,x,y+h*.035,z,w*.94,h*.93,d+.7);
    if(side!=null)sides(faces,side,x,y+h*.035,z,w+.7,h*.93,d*.91);
  };
  const lintel=(x,y,z,w,h,d,c=deep)=>{
    box(x,y,z,w,h,d,c);
    box(x,y+h*.73,z,w+2,h*.2,d+2,amber);
  };
  const clock=(x,y,z,w,h,d)=>{
    box(x,y,z,w,h,d,deep);
    pair(3,x,y+.5,z,w-1,h-1,d+.8);
    for(const dir of ends)hoop(x,y+h/2,z+dir*(d/2+.76),w*.492,h*.492,1.8,1,amber,16);
  };
  return {ink,sky,haze,mint,amber,deep,color,metal,dark,rim,pearl,white,
    box,drum,ball,taper,rail,quad,tri,chain,tooth,capsule,round,hoop,plaque,pair,wall,lintel,clock};
}

// Leave final normalization to buildLandmarkMesh. Scale normals by the
// inverse transpose here so a deep lot still catches the correct light.
export function makeMonument(mesh,plate,landmark,draw){
  const sheets=meshBuilder();
  draw(monumentKit(mesh,sheets,plate,landmark));
  const size=[landmark.width,landmark.height,landmark.depth];
  for(const part of [mesh,sheets]){
    for(let i=0;i<part.positions.length;i++){
      part.positions[i]*=size[i%3]*.01;
      part.normals[i]/=size[i%3];
    }
  }
  return sheets;
}
