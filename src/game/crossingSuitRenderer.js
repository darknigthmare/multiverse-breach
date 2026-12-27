import { enamelQueue } from './crossingFinishQueue.js';
import { suitLight } from './crossingEnamel.js';
import { crossingBox,crossingColours,paintCrossingSuit } from './crossingSuitArt.js';
import { crossingFittings,wornCrossingSuit,crossingPose } from './crossingSuits.js';

// One atlas cell per actually used pose. At most 96 full-colour 224 × 200
// cells survive at once, independently of the size of the character catalogue.
const cells=new Map();
const {w,h,x:pivot,foot,standing}=crossingBox;
function cell(item,row,k,skin,facing=1){
  const sky=Object.hasOwn(crossingFittings,item.heroId)?suitLight():null;
  const direction=sky&&facing<0?-1:1;
  const key=[item.id,item.fitting,sky,direction,row,k,skin?.colors?.primaryColor,skin?.colors?.secondaryColor].join('|');
  let canvas=cells.get(key);
  if(!canvas) {
    canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    const c=canvas.getContext('2d',sky?{willReadFrequently:true}:undefined);
    if(!c)return null;
    paintCrossingSuit(c,item,row,k,'all',skin);
    if(sky)enamelQueue.submit(c,item.finish,crossingColours(item,skin),{sky,facing:direction});
    if(cells.size>=96) {
      const oldest=cells.keys().next().value;
      cells.get(oldest).width=0;cells.delete(oldest);
    }
  } else cells.delete(key);
  cells.set(key,canvas);
  return canvas;
}

export function drawCrossingSuit(ctx,x,y,actor,time,facing,size) {
  const item=wornCrossingSuit(actor);
  if(!item || typeof document==='undefined' || typeof Path2D==='undefined')return false;
  const [row,k]=crossingPose(actor,time);
  const image=cell(item,row,k,actor.spritePalette,facing);
  if(!image)return false;
  const scale=size/standing;
  ctx.save();
  ctx.translate(x,y);ctx.scale(facing<0?-1:1,1);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(image,-pivot*scale,-foot*scale,w*scale,h*scale);
  ctx.restore();
  return true;
}

export function drawCrossingPortrait(ctx,x,y,width,height,actor) {
  const item=wornCrossingSuit(actor);
  if(!item || typeof document==='undefined' || typeof Path2D==='undefined')return false;
  const image=cell(item,0,0,actor.spritePalette);
  if(!image)return false;
  const diameter=['créature','ensemble','objet','mascotte'].includes(item.cut)?123:99;
  const scale=Math.min(width,height)/diameter;
  const lift=item.cut==='créature'?10:item.cut==='mascotte'?20:28;
  ctx.save();
  ctx.beginPath();ctx.rect(x,y,width,height);ctx.clip();
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(image,x+width/2-pivot*scale,y+height/2-(crossingBox.y-lift)*scale,w*scale,h*scale);
  ctx.restore();
  return true;
}
