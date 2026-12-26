// Bundle on demand in exportInteriors.py. All exports use the same camera,
// tile scale and painters as the modal. No save or active account required.
import { enterInterior, interiorFor, interiorModes, interiorColumn, interiorRow, levelSize } from '../../src/game/mosaicInterior.js';
import { interiorPlans } from '../../src/game/mosaicInteriorPlans.js';
import { drawInteriorRoom } from '../../src/game/mosaicInteriorArt.js';
import { paintInterior } from '../../src/game/mosaicInteriorPieces.js';

const board=()=>Object.assign(document.createElement('canvas'),{width:832,height:576});
const canvas=board(),blank=board();
const ctx=canvas.getContext('2d',{willReadFrequently:true});
const pin=p=>p<0?null:{x:interiorColumn(p)*64+32,y:interiorRow(p)*64+32,level:Math.floor(p/levelSize)};

function png(opaque){
  const pixels=ctx.getImageData(0,0,832,576).data;
  let solid=false,transparent=false;
  for(let i=3;i<pixels.length;i+=4){
    if(pixels[i]===255)solid=true;
    else transparent=true;
  }
  if(!solid || transparent===opaque || !ctx.getTransform().isIdentity)throw Error('Invalid layer or incomplete paint');
  return canvas.toDataURL().split(',')[1];
}

export const worlds=Object.keys(interiorPlans);
export function layers(world){
  const room=interiorFor(world),result=[];
  const {style,mode,fr,en,seed,door,stairs,targets,guards,gates,brakes,pursuer,crate}=room;
  const meta={world,fr,en,style,mode,mechanic:interiorModes[mode],seed,
    width:832,height:576,tileSize:64,door:pin(door),gates:gates.map(pin),targets:targets.map(pin),
    guards:guards.map(pin),pursuer:pin(pursuer),crate:pin(crate),brakes:brakes.map(pin),
    stairs:stairs.map(p=>[pin(p),pin(p+levelSize)]),levels:[]};
  for(const tiles of [room.tiles,room.upper]){
    if(!tiles.length)continue;
    const high=tiles===room.upper;
    const entry=enterInterior(room);
    // Upper landing as seen on first arrival via staircase A.
    if(high)entry.at=stairs[0]+levelSize;
    ctx.clearRect(0,0,832,576);
    drawInteriorRoom(ctx,room,high);
    const background=png(true);
    ctx.clearRect(0,0,832,576);
    paintInterior(ctx,room,entry,blank);
    const overlay=png(false);
    meta.levels.push({tiles,spawn:pin(entry.at)});
    result.push({background,overlay});
  }
  return {meta,result};
}
