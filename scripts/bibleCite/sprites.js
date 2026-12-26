import { drawWarden } from '../../src/game/sanctumSprite.js';
import { drawSuture } from '../../src/game/sutureArt.js';
export { paintDistrictSky } from '../../src/game/districtSkyline.js';

export function sheet(site,layer) {
  const canvas=document.createElement('canvas');
  const warden=layer==='warden';
  const columns=warden?3:4;
  const cell=warden?160:128;
  canvas.width=cell*columns;
  canvas.height=warden?40:128;
  const ctx=canvas.getContext('2d');
  for(let i=0;i<columns;i++){
    ctx.save();
    ctx.translate(cell*i,0);
    if(warden){
      ctx.translate(-24,5);
      ctx.scale(.25,.25);
      drawWarden(ctx,site.mode,site.colors,i+1);
    }else{
      drawSuture(ctx,{site,seed:site.seed},i,64,115,i===3?110:74,0);
    }
    ctx.restore();
  }
  return canvas;
}
