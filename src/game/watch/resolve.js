import { colorRgba } from '../kart/kart3DMath.js';
import { precipitation,weatherVertices } from '../sceneDaylight.js';
import { AIR } from '../sceneOptics.js';
import { projectWatchPoint,saturate } from './view.js';

export const weatherScale=.089;
const smooth=t=>t*t*(3-2*t);
const wrap=(x,w)=>x-w*Math.floor(x/w);
let origins;

// The software and GPU paths share seed positions, drift and local scale.
// Draw in the depth buffer's coordinates before the interface is added.
export function watchPrecipitation(buffer,view,light,options){
  const data=precipitation[light.weather];
  if(!data||options.still||!(options.mask&AIR))return 0;
  if(!origins)origins=weatherVertices();
  const [count,vx,vy,vz,width,height,color]=data;
  const [r,g,b]=colorRgba(color).map(x=>255*x);
  const {w,h,rgba,depth}=buffer,{eye,right,up,forward,focus}=view;
  const t=options.seconds%2048,density=Math.round(count*options.tier.particles);
  const scale=weatherScale,ex=eye[0]/scale,ez=eye[2]/scale;
  const extent=Math.hypot(width,height)*scale;
  const sideX=extent*Math.hypot(focus,w/2),sideY=extent*Math.hypot(focus,h/2);
  const k=height/Math.hypot(vx,vy,vz);
  const across=(right[0]*vx+right[2]*vz)*k;
  const along=(up[0]*vx+up[1]*vy+up[2]*vz)*k;
  const away=(forward[0]*vx+forward[1]*vy+forward[2]*vz)*k;
  let visible=0;
  for(let i=0;i<density*30;i+=30){
    const phi=t*2+origins[i+2]*29;
    const x=wrap(origins[i]*440+vx*t-ex+220,440)-220+(width>.68?4*Math.sin(phi):0);
    const y=wrap(origins[i+1]*166+vy*t,166);
    const z=wrap(origins[i+2]*440+vz*t-ez+220,440)-220+(width>.68?4*Math.cos(phi*.65):0);
    const distance=Math.hypot(x,y-eye[1]/scale,z);
    if(distance<=42||distance>=228)continue;
    const point=projectWatchPoint(view,x*scale+eye[0],y*scale,z*scale+eye[2]);
    if(!point)continue;
    const [u,v,d]=point;
    // Reject a drop outside either side plane before differentiating.
    // Behind a shoulder its depth can be tiny and its apparent trail huge.
    if(d<=extent||Math.abs(u-w/2)*d>w*.5*d+sideX||Math.abs(v-h/2)*d>h*.5*d+sideY)continue;
    const radius=focus*scale/d;
    const dx=(across-(u-view.halfW)*away/focus)*radius;
    const dy=(-along-(v-view.halfH)*away/focus)*radius;
    const length=Math.hypot(dx,dy),major=Math.max(.81,length),minor=Math.max(.66,width*radius);
    const ax=length?dx/length:0,ay=length?dy/length:1;
    const opacity=smooth(saturate((distance-42)/65))*(1-smooth(saturate((distance-161)/67)));
    const alpha=opacity*.64*(.55+.45*origins[i+1])*Math.min(1,width*radius/minor);
    const hw=Math.abs(dx)+minor,hh=Math.abs(dy)+minor;
    const x1=Math.min(w,Math.ceil(u+hw)),y1=Math.min(h,Math.ceil(v+hh));
    if(x1<=0||y1<=0||u-hw>=w||v-hh>=h)continue;
    for(let py=Math.max(0,Math.floor(v-hh));py<y1;py++)for(let px=Math.max(0,Math.floor(u-hw));px<x1;px++){
      const n=py*w+px;
      if(depth[n]*d>=1)continue;
      const a=px+.5-u,c=py+.5-v;
      const disc=((a*ax+c*ay)/major)**2+((a*ay-c*ax)/minor)**2;
      if(disc>=1)continue;
      const f=alpha*(1-smooth(saturate((disc-.42)/.58))),j=n*4;
      rgba[j]+=(r-rgba[j])*f;
      rgba[j+1]+=(g-rgba[j+1])*f;
      rgba[j+2]+=(b-rgba[j+2])*f;
      visible++;
    }
  }
  return visible;
}

// Approximate the edge direction from the same four luminance samples as
// the full-screen GPU pass. Interpolate along the edge, never across an
// axis-aligned border. The output belongs to the canvas ImageData.
export function watchResolve(buffer,target,smoothEdges){
  const {w,h,rgba}=buffer;
  target.set(rgba);
  if(!smoothEdges||w<3||h<3)return target;
  const levels=buffer.levels||(buffer.levels=new Uint8Array(w*h));
  for(let i=0,j=0;i<levels.length;i++,j+=4)levels[i]=(rgba[j]*54+rgba[j+1]*183+rgba[j+2]*19)>>8;
  for(let y=1;y<h-1;y++)for(let x=1,i=y*w+1;x<w-1;x++,i++){
    const nw=levels[i-w-1],ne=levels[i-w+1],sw=levels[i+w-1],se=levels[i+w+1];
    const hi=Math.max(nw,ne,sw,se),lo=Math.min(nw,ne,sw,se);
    if(hi-lo<Math.max(10,hi*.12))continue;
    const dx=sw+se-nw-ne,dy=nw+sw-ne-se;
    if(!dx||!dy)continue;
    const a=Math.abs(dx),b=Math.abs(dy);
    const strength=.81/(Math.max(a,b)+5+.018*(nw+ne+sw+se));
    const u=a*strength,v=b*strength,s=dx<0?-4:4,t=dy<0?-4*w:4*w;
    const left=u*(1-v),down=v*(1-u),diagonal=u*v,rest=1-left-down-diagonal;
    for(let j=i*4,end=j+3;j<end;j++){
      const along=(rgba[j+s]+rgba[j-s])*left+(rgba[j+t]+rgba[j-t])*down;
      const corners=(rgba[j+s+t]+rgba[j-s-t])*diagonal;
      target[j]=rgba[j]*(.21+.79*rest)+.395*(along+corners);
    }
  }
  return target;
}
