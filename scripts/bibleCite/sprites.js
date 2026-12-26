export {drawGlass} from '../../src/game/glassArt.js';
import { drawHuntBeast } from '../../src/game/huntArt.js';
import { drawWarden } from '../../src/game/sanctumSprite.js';
import { drawSuture } from '../../src/game/sutureArt.js';
export { paintDistrictSky } from '../../src/game/districtSkyline.js';

export function sheet(site,layer) {
  const canvas=document.createElement('canvas');
  if(layer==='hunt'){
    canvas.width=480;
    canvas.height=160;
    const c=canvas.getContext('2d');
    for(let i=0;i<3;i++)drawHuntBeast(c,site,80+i*160,140,110,i+1,13*i);
    return canvas;
  }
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
