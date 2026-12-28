import { REFLECTION } from '../sceneOptics.js';
import { surface } from './mesh.js';
import { waterLine } from './streets.js';
import { watchView } from './view.js';
import { watchGBuffer,rasterWatch } from './software.js';
import { shadeWatch } from './shading.js';

// Give the handheld fallback one small reflection target. It is local to
// this street and contains only the light arriving from above the basin.
// Surface motion is applied later, in the primary pass.
export function watchReflection(){
  let buffer,signature;
  return function render(items,view,light,textures,options,main){
    if(!main.tags.includes(surface.water))return null;
    const {eye,yaw,pitch,width,height}=view,[x,y,z]=eye;
    const {tier,mask,index,finish}=options;
    const d=tier.mirrorDivisor,plane=options.plane??waterLine;
    const w=Math.max(1,Math.round(width/d)),h=Math.max(1,Math.round(height/d));
    const key=[plane,options.revision,w,h,x,y,z,yaw,pitch,index,options.phase,finish,mask,...light.sky.map(n=>Math.round(n*78)),
      ...light.sun.map(n=>Math.round(n*30)),Math.round(light.night*48)].join();
    if(signature===key)return buffer;
    if(!buffer||buffer.w!==w||buffer.h!==h)buffer=watchGBuffer(w,h,true);
    const mirrored=watchView([x,2*plane-y,z],yaw,-pitch,w,h);
    rasterWatch(buffer,items,mirrored,light,textures.atlas,105,plane);
    shadeWatch(buffer,mirrored,light,textures,{...options,mask:mask&~REFLECTION});
    signature=key;
    return buffer;
  };
}
