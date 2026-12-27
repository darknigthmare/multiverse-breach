import {groveMesh} from './kartGrove.js';
import {propFrame} from './kartPropSprite.js';
export const groveCell=256;
export const groveBase=[128,244];

// Cache a few visited districts, not the whole catalogue. The laboratory
// also uses these lossless transparent views for its 3 × 2 sprite sheets.
const garden=new Map();
export function groveTile(plan,index,doc=globalThis.document){
  if(!doc?.createElement)return null;
  let cache=garden.get(plan);
  if(cache)garden.delete(plan);
  else cache=[];
  garden.set(plan,cache);
  if(garden.size>4)garden.delete(garden.keys().next().value);
  if(cache[index])return cache[index];
  const canvas=doc.createElement('canvas'),source=doc.createElement('canvas');
  canvas.width=canvas.height=source.width=source.height=groveCell;
  const g=canvas.getContext('2d'),src=source.getContext('2d');
  if(!g?.drawImage||!src?.createImageData||!src.putImageData)return null;
  const frame=propFrame(groveMesh(plan,index),groveCell,Math.PI-.59+index*.47);
  const bytes=src.createImageData(groveCell,groveCell);
  bytes.data.set(frame.rgba);src.putImageData(bytes,0,0);
  const fit=plan.planting==='fern'?148:222;
  const w=Math.min(244,fit*frame.aspect),h=Math.min(fit,244/frame.aspect);
  g.imageSmoothingQuality='high';
  g.drawImage(source,3,3,250,250,groveBase[0]-w/2,groveBase[1]-h,w,h);
  cache[index]=canvas;
  return canvas;
}

export function groveSheet(plan,doc=globalThis.document){
  const c=doc.createElement('canvas');
  c.width=groveCell*3;c.height=groveCell*2;
  const g=c.getContext('2d');
  for(let i=0;i<6;i++)g.drawImage(groveTile(plan,i,doc),i%3*groveCell,Math.floor(i/3)*groveCell);
  return c;
}
