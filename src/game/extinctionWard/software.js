import { FrameBudget,edgeSmoothingEnabled,rasterSize } from '../graphicsProfile.js';
import { fieldLight } from '../extinctionSky.js';
import { EXTINCTION_SUN } from '../extinctionGeometry.js';
import { extinctionFocalLength } from '../extinctionPerspective.js';
import { AIR,BLOOM,RELIEF,sceneEffects } from '../sceneOptics.js';
import { rasterWatch,watchFront,watchGBuffer } from '../watch/software.js';
import { watchResolve } from '../watch/resolve.js';
import { surface } from '../watch/mesh.js';

// Same azimuth, eye height, crop and jump as extinctionCamera, expressed
// directly in City coordinates so the source models stay instanced.
export function quarterView(state,arena,w,h){
  const a=Math.sin(state.angle),b=Math.cos(state.angle);
  return {eye:[state.px,arena.eyeHeight+(state.jumpHeight||0),-state.py],
    forward:[a,0,-b],right:[b,0,a],up:[0,1,0],
    focus:extinctionFocalLength(w),halfW:w/2,halfH:h/2};
}

const daylight={light:[1,1,1],night:0,haze:[.46,.57,.72],sun:EXTINCTION_SUN};

// The same exposure curve as extinctionWebGL. Tabulating both transfers
// avoids exponentiation in the hot per-channel loop on low-end devices.
const linear=Float32Array.from({length:256},(_,i)=>(i/255)**2.2);
const film=new Uint8ClampedArray(8192);
for(let i=0;i<film.length;i++){
  const x=i/2048;
  film[i]=255*((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14))**(1/2.2);
}
const expose=v=>film[Math.min(8191,Math.max(0,(v*2048)|0))];

// Leave sky holes transparent. One lighting pass per visible pixel using
// perspective-correct shop signs, their relief and the lamps in the street.
export function paintQuarter(buffer,quarter,view,air=daylight,mask=0){
  const {sun:[x,y,z],night,haze,light}=air;
  const atlas=watchFront(quarter.atlas,Boolean(mask&RELIEF));
  const stats=rasterWatch(buffer,quarter.instances,view,{sun:[x,z,-y]},atlas,86);
  const {depth,tags,diffuse,color,rgba}=buffer;
  const fog=mask&AIR?.014:.021,bloom=mask&BLOOM?.61:0;
  const a=(.12+.88*light[0])*.93,b=.12+.88*light[1],c=(.12+.88*light[2])*1.15;
  const hr=.068+.396*haze[0]**2.2,hg=.098+.396*haze[1]**2.2,hb=.162+.396*haze[2]**2.2;
  const red=expose(hr),green=expose(hg),blue=expose(hb);
  for(let i=0,k=0;i<depth.length;i++,k+=4){
    const inv=depth[i];
    if(!inv){
      // A neighbouring edge sample can still read RGB at zero opacity.
      rgba[k]=red;rgba[k+1]=green;rgba[k+2]=blue;rgba[k+3]=0;continue;
    }
    const tag=tags[i],d=1/inv;
    let strength=diffuse[i]*1.274,lamp=0;
    if(tag===surface.facade)lamp=color[k+3]*(.22+night*.9)*(1+.42*night+bloom)/255;
    else if(tag===surface.lamp)lamp=1.12*(1+night*.42+bloom);
    else if(tag===surface.brass)strength+=.176;
    else if(tag<0)strength+=.094;
    const t=Math.max(0,d-3)*fog;
    const f=Math.min(.69,.027+t/(1+t*.77)),u=1-f;
    rgba[k]=expose(u*linear[color[k]]*(strength*a+lamp)+hr*f);
    rgba[k+1]=expose(u*linear[color[k+1]]*(strength*b+lamp)+hg*f);
    rgba[k+2]=expose(u*linear[color[k+2]]*(strength*c+lamp)+hb*f);
    rgba[k+3]=255;
  }
  return stats;
}

export function prepareClassicSky(world,state){
  const mask=sceneEffects();
  if(!mask){world.air=null;return;}
  const still=globalThis.document?.documentElement?.dataset?.gameMotion==='reduced'||
    !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  world.air=fieldLight(world.field,state.t,still);
}

// Tint the two cached opaque layers independently. Danger zones, enemies,
// weapons, particles, interaction prompts and controls retain their colours.
export function tintClassic(surface,air){
  if(!air)return;
  const {ctx}=surface,{night,light}=air;
  const warm=Math.max(0,1-light[2]);
  if(night<.002&&warm<.002)return;
  ctx.save();
  ctx.globalCompositeOperation='source-atop';
  ctx.globalAlpha=Math.max(.387*night,.26*warm);
  ctx.fillStyle=night>.18?'#101b4d':'#ac4e18';
  ctx.fillRect(0,0,surface.image.width,surface.image.height);
  ctx.restore();
}

export function drawQuarter(ctx,world,state){
  const q=world.quarter;
  if(!q)return;
  const {width,height,air,arena}=world;
  const mask=sceneEffects();
  const budget=q.budget??=new FrameBudget();
  const profile=q.profile=budget.observe(state.phase==='running');
  const {width:w,height:h}=rasterSize(width,height,profile);
  if(!q.raster||q.raster.w!==w||q.raster.h!==h){
    const canvas=ctx.canvas.ownerDocument.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const target=canvas.getContext('2d');
    q.raster={canvas,w,h,target,buffer:watchGBuffer(w,h),image:target.createImageData(w,h)};
  }
  const r=q.raster;
  const smooth=edgeSmoothingEnabled(mask);
  const pose=[state.px,state.py,state.angle,state.jumpHeight||0,mask,air?.hour,air?.weather,smooth].join('|');
  if(r.pose!==pose){
    const view=quarterView(state,arena,w,h);
    r.stats=paintQuarter(r.buffer,q,view,air||daylight,mask);
    watchResolve(r.buffer,r.image.data,smooth);
    r.target.putImageData(r.image,0,0);
    r.pose=pose;
  }
  ctx.save();
  ctx.imageSmoothingEnabled=smooth||profile.scale<1;
  ctx.drawImage(r.canvas,0,0,width,height);
  ctx.restore();
}
