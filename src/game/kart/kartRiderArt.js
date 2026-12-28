import { sceneEffects } from '../sceneOptics.js';
import { pilotAction } from './kartPilotArt.js';
import { coachPlane } from './kartCoachLayers.js';
import { paintCoach } from './kartCoachLight.js';
import { riderModel } from './kartRiderModel.js';
import { ridingCamera,riderView,riderAperture,riderPivot } from './kartRiderView.js';

export function riderPlate(model,target,action,options={}){
  const view=riderView(model,target,action,options.amount,options.solo);
  const {back,plates}=paintCoach(view,options);
  const {size,x,y}=target;
  const layers=options.layers&&Object.create(null);
  if(layers){
    const owner=view.mesh.parts.flatMap(p=>Array(p.count/3).fill(p.layer));
    for(const {layer} of view.mesh.parts)layers[layer]??=new Uint8ClampedArray(back.length);
    for(let i=0;i<view.face.length;i++){
      const index=view.face[i];
      if(index<0)continue;
      const offset=4*i;
      layers[owner[index]].set(back.subarray(offset,offset+4),offset);
    }
  }
  return {x,y,size,pixels:back,layers,plates};
}

// Driver images belong to exactly one session. A cockpit holds only its
// last few poses. A palette change gets a new immutable spec, and a new kit.
const fitted=new WeakMap();
function rigFor(cache,spec){
  let group=fitted.get(cache);
  if(!group){
    group=new Map();
    fitted.set(cache,group);
  }
  if(group.has(spec))return group.get(spec);
  if(group.size>=8)group.delete(group.keys().next().value);
  const entry={model:riderModel(spec),plain:new Map()};
  if(!entry.model)return null;
  group.set(spec,entry);
  return entry;
}

export function ridingSprite(cache,doc,kart,spec,direction,slot=null){
  const rig=rigFor(cache,spec);
  if(!rig||!doc?.createElement)return null;
  const data=doc.documentElement?.dataset;
  const still=data?.gameMotion==='reduced'||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const action=pilotAction(kart,still);
  const mask=slot?.mask??sceneEffects(doc.documentElement);
  const night=slot?.night??(data?.gameSky==='night'?1:data?.gameSky==='dusk'?.5:0);
  const frames=slot?(slot.riders??=new Map()):rig.plain;
  const key=[spec.heroId,action,direction,mask,night,spec.spritePalette?.id,spec.inlay?.id].join('|');
  const previous=frames.get(key);
  if(previous?.spec===spec)return previous;
  const target=slot?.cockpit||ridingCamera(direction,128,.56);
  const result=riderPlate(rig.model,target,action,{mask,night});
  const image=coachPlane(doc,result.pixels,result.size);
  if(!image)return null;
  const record={spec,heroId:spec.heroId,rider:true,image,width:image.width,height:image.height,
    pivot:riderPivot,aperture:riderAperture,x:target.x,y:target.y,action};
  if(frames.size>=(slot?4:12))frames.delete(frames.keys().next().value);
  frames.set(key,record);
  return record;
}

export function renderRacer(canvas,model,direction,action,layer,x=0,y=0,size=192){
  const c=canvas.getContext('2d');
  if(!c)return false;
  const solo=layer.startsWith('free-')?layer.slice(5):null;
  const frame=riderPlate(model,ridingCamera(direction,size),action,{layers:!solo&&layer!=='all',solo});
  const image=c.createImageData(size,size);
  image.data.set(frame.layers?.[layer]||frame.pixels);
  c.putImageData(image,x,y);
  return true;
}
