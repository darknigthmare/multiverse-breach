import { RELIEF } from '../sceneOptics.js';
import { projectWatchPoint } from './view.js';
import { watchGBuffer,rasterWatch } from './software.js';
import { lightHeights } from './lighting.js';
import { shadeWatch } from './shading.js';

// The lens is fixed between two orbits. Bound the complete revolution,
// including the first and last positions of a swinging or sliding tool.
function sweep(model){
  const {action,cuts}=model.craft;
  const {kind,pivot:[a,b,d],gain}=action;
  const v=model.rest;
  let left=Infinity,low=Infinity,back=Infinity,right=-Infinity,high=-Infinity,front=-Infinity;
  for(let i=cuts[3]*10;i<v.length;i+=10){
    let x=v[i],y=v[i+1],z=v[i+2];
    let u=0,h=0,w=0;
    if(kind==='roll'||kind==='swing'){
      u=h=Math.hypot(x-a,y-b);
      x=a;y=b;
    }else if(kind==='yaw'){
      u=w=Math.hypot(x-a,z-d);
      x=a;z=d;
    }else if(kind==='slide')u=gain;
    else if(kind==='rise')h=gain;
    left=Math.min(left,x-u);right=Math.max(right,x+u);
    low=Math.min(low,y-h);high=Math.max(high,y+h);
    back=Math.min(back,z-w);front=Math.max(front,z+w);
  }
  const corners=[];
  for(const x of [left,right])for(const y of [low,high])for(const z of [back,front])corners.push([x,y,z]);
  return corners;
}

// The hands and the seal can cast onto another face of the object or
// all the way to the floor. Include every receiver in the projected
// shadow box with the extra texels used by the PCF filter.
function affected(model,view,base,shadow){
  const {eye,right,up,forward,focus,halfW,halfH}=view;
  const {w,h,depth}=base;
  const corners=sweep(model);
  const hits=corners.map(v=>projectWatchPoint(view,...v));
  const rect=hits.every(Boolean);
  const [x0,y0]=rect?[0,1].map(k=>Math.floor(Math.min(...hits.map(v=>v[k])))-1):[0,0];
  const [x1,y1]=rect?[0,1].map(k=>Math.ceil(Math.max(...hits.map(v=>v[k])))+1):[w,h];
  const spans=new Int32Array(2*h);
  const u=shadow&&corners.map(([x,y])=>x-shadow.sx*y);
  const v=shadow&&corners.map(([,y,z])=>z-shadow.sz*y);
  const padding=shadow?2/shadow.scale:0;
  const a=shadow&&Math.min(...u)-padding,b=shadow&&Math.max(...u)+padding;
  const c=shadow&&Math.min(...v)-padding,d=shadow&&Math.max(...v)+padding;
  for(let j=0;j<h;j++){
    const cover=j>=y0&&j<y1;
    let lo=cover?Math.max(0,x0):w,hi=cover?Math.min(x1,w):0;
    if(shadow){
      const py=(halfH-j-.5)/focus;
      const rx=forward[0]+up[0]*py,ry=forward[1]+up[1]*py,rz=forward[2]+up[2]*py;
      for(let i=0;i<w;i++){
        const inv=depth[j*w+i];
        if(!inv||(i>=lo&&i<hi))continue;
        const t=1/inv,px=(i+.5-halfW)/focus;
        const y=eye[1]+ry*t;
        const x=eye[0]+(rx+right[0]*px)*t-y*shadow.sx;
        if(x<a||x>b)continue;
        const z=eye[2]+(rz+right[2]*px)*t-y*shadow.sz;
        if(z<c||z>d)continue;
        lo=Math.min(lo,i);hi=i+1>hi?i+1:hi;
      }
    }
    spans[2*j]=lo;spans[2*j+1]=hi;
  }
  return spans;
}

const fields=['depth','tags','diffuse','color','normals'];
function prepare(buffer,instances,view,light,textures,options,scene){
  const {w,h}=buffer;
  const item=instances.find(i=>i.model===scene.stand.model);
  const {model}=item,cut=model.craft.cuts[3];
  function section(start,end){
    const vertices=model.vertices.subarray(10*start,10*end);
    return {...item,model:{...model,vertices,count:end-start}};
  }
  const fixed=instances.map(i=>i===item?section(0,cut):i),tools=[section(cut,model.count)];
  const base=watchGBuffer(w,h,!!buffer.normals),size=Math.min(options.tier.shadowSize,640);
  const shadow=options.mask&RELIEF?lightHeights(fixed,size,light.sun,scene.extent):null;
  rasterWatch(base,fixed,view,light,textures.atlas,102);
  shadeWatch(base,view,light,{...textures,shadow},options);
  const spans=affected(model,view,base,shadow);
  const working=shadow?.data.slice();
  for(const key of [...fields,'rgba'])buffer[key]?.set(base[key]);
  return {base,shadow,spans,working,tools};
}

// Only used on the closed stand, which has no water, weather or lens
// flare sprites. A camera, lens, light or quality change breaks the cache.
// The final antialias pass still reads all four neighbouring pixels.
export function shadeStand(buffer,instances,view,light,textures,options,scene){
  const id=[buffer.w,buffer.h,...view.eye,view.yaw,view.pitch,options.mask,light.hour,
    options.index,options.tier.shadowSize].join();
  if(textures.stand?.id!==id||textures.stand.scene!==scene){
    textures.stand={id,scene,...prepare(buffer,instances,view,light,textures,options,scene)};
  }
  const {base,shadow,working,tools,spans}=textures.stand;
  const {h,w}=buffer;
  for(let j=0;j<h;j++){
    const start=j*w+spans[2*j],end=j*w+spans[2*j+1];
    if(start>=end)continue;
    for(const key of fields){
      if(!buffer[key])continue;
      const k=key==='color'?4:1;
      buffer[key].set(base[key].subarray(k*start,k*end),k*start);
    }
  }
  if(shadow){
    working.set(shadow.data);
    textures.shadow=lightHeights(tools,shadow.size,light.sun,scene.extent,working);
  }else textures.shadow=null;
  rasterWatch(buffer,tools,view,light,textures.atlas,102,null,true);
  shadeWatch(buffer,view,light,textures,options,spans);
  return spans;
}
