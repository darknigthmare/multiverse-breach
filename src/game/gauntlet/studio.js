import { RELIEF } from '../sceneOptics.js';
import { gauntletPose } from './motion.js';
import { gauntletPalette } from './foundry.js';
import { gauntletLight, gauntletSurface } from './finish.js';
import { projectGauntlet } from './depth.js';
import { lightGauntlet, gauntletPlates } from './lighting.js';
import { glowPlate, normalizePlate, resolveGauntlet } from './plates.js';

export function gauntletStudio(model,item,phase,frame,options={}) {
  if(!model || model.pattern.id!==item?.heroId)return null;
  const {mode,angle}=options;
  if(mode==='insignia'){
    const pin=model.parts.find(p=>p.name==='insignia');
    if(!pin)return null;
    model={...model,parts:[{...pin,pivot:[0,0,0],parent:-1}]};
  }
  const sample=gauntletPose(model,phase,frame);
  if(!sample)return null;
  const mask=Number.isInteger(options.mask)?options.mask&15:15;
  const size=[2,3,4].includes(options.scale)?options.scale:1;
  const aa=options.smooth===false||size>2?1:2;
  const lamp=gauntletLight(options.sky),inks=gauntletPalette(item,options.skin,options.colour);
  const surfaces=gauntletSurface(item,inks,sample);
  const shadow=mask&RELIEF?Math.min(768,256*size*aa):0;
  const view=projectGauntlet(model,sample,size*aa,lamp.dir,shadow,mode,angle,phase);
  function paint(plate='lit',ownership=false) {
    if(!gauntletPlates.includes(plate))return null;
    const {pixels,bloom}=lightGauntlet(view,surfaces,lamp,mask,plate);
    glowPlate(view,pixels,bloom,sample.dry?[1,.24,.093]:inks[13]);
    const resolved=resolveGauntlet(view,pixels,aa,ownership);
    if(plate==='normal')normalizePlate(resolved);
    return resolved;
  }
  return {paint,width:320*size,height:280*size};
}
