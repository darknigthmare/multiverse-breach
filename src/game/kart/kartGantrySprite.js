import { kartTopography } from './kartTopography.js';
import { frontageAtlas } from './kartFrontageArt.js';
import { startGantry } from './kartGantry.js';
import { mergePlaced } from './kartMeshPrimitives.js';
import { propFrame } from './kartPropSprite.js';

// Rasterize the same gate the WebGL camera sees. Width and baseline remain
// in road units so a change of course width never shifts the posts inwards.
const cache=new Map();
export function gantrySprite(track,doc=globalThis.document){
  if(!track?.environment||!doc?.createElement)return null;
  if(cache.has(track))return cache.get(track);
  const plan=kartTopography(track),atlas=frontageAtlas(track,doc);
  if(!plan||!atlas)return null;
  const {gate,signs}=startGantry(track,track.environment,plan);
  gate.faceColorStart=gate.colors.length;
  mergePlaced(gate,signs,0,0,0);
  let width=0,height=0;
  for(let i=0;i<gate.positions.length;i+=3){
    width=Math.max(width,Math.abs(gate.positions[i])*2);
    height=Math.max(height,gate.positions[i+1]);
    // The foundation extends 14 units below the ground in the perspective model.
    gate.positions[i+1]=Math.max(0,gate.positions[i+1]);
  }
  const image=doc.createElement('canvas'),s=512;
  const g=image.getContext?.('2d');
  if(!g?.createImageData||!g.putImageData)return null;
  const frame=propFrame(gate,s,0,atlas,0);
  image.width=image.height=s;
  const data=g.createImageData(s,s);
  data.data.set(frame.rgba);
  g.putImageData(data,0,0);
  const result={image,width,height,edge:s-6};
  if(cache.size>=6)cache.delete(cache.keys().next().value);
  cache.set(track,result);
  return result;
}

export function paintGantry(ctx,track,light,zoom=1){
  const gate=gantrySprite(track,ctx.canvas?.ownerDocument);
  if(!gate)return false;
  const {image,width,height,edge}=gate;
  ctx.save();
  ctx.scale(zoom,zoom);
  ctx.drawImage(image,3,3,edge,edge,-width/2,-height,width,height);
  for(let i=0;i<light.n;i++){
    const x=(i-1)*11;
    ctx.fillStyle=light.col;
    ctx.beginPath();ctx.arc(x,-50,3.54,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fffee6';ctx.fillRect(x-1.6,-51.8,1.42,1.42);
  }
  ctx.restore();
  return true;
}

export const gateBoard=[960,576];
export const gateFoot=[480,543];
export function gateSheet(track,signal,doc=globalThis.document){
  const image=doc.createElement('canvas');
  [image.width,image.height]=gateBoard;
  const c=image.getContext('2d');
  c.translate(...gateFoot);c.imageSmoothingQuality='high';
  paintGantry(c,track,signal,4.85);
  return image;
}
