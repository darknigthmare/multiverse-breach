import { contactMap,materialTile } from '../../src/game/sceneOptics.js';
import { createExtinctionMaterials } from '../../src/game/extinctionMaterials.js';
import { png,sheet } from './sheets.js';

const clamp=x=>Math.min(1,Math.max(0,x));
const repeat=n=>n-Math.floor(n);
const safe=key=>key.replace(/:/g,'-');
export const plateName=(key,kind)=>'terrain-'+safe(key)+'-'+kind+'.png';

function normal(p,k,x,y){
  p[k]=x;p[k+1]=y;
  const r=x/127.5-1,g=y/127.5-1;
  p[k+2]=127.5*(1+Math.sqrt(clamp(1-r*r-g*g)));
  p[k+3]=255;
}

function screen(w,h){
  const n=w*h*4;
  return {normal:new Uint8ClampedArray(n),orm:new Uint8ClampedArray(n)};
}

function carving(panel){
  const {width:w,height:h,maps:{relief,finish},albedo}=panel;
  const layers=screen(w,h),{normal:n,orm}=layers;
  const emission=layers.emission=new Uint8ClampedArray(n.length);
  for(let k=0;k<n.length;k+=4){
    normal(n,k,relief[k],relief[k+1]);
    orm[k]=relief[k+2];orm[k+1]=finish[k];orm[k+2]=finish[k+1];orm[k+3]=255;
    for(let i=0;i<3;i++)emission[k+i]=albedo[k+i]*finish[k+2]/255;
    emission[k+3]=255;
  }
  return layers;
}

// Bake the same signed world coordinates as the first-person floor
// shader. Occlusion reflects the actual open shutters and low perimeter.
// A moving mirror and moving caustics remain runtime effects.
export function pavingMaps(arena,boxes,w,h){
  const {size,tile}=materialTile(),contact=contactMap(arena,boxes);
  const layers=screen(w,h),{normal:n,orm}=layers;
  const water=arena.localMode==='surge'||(arena.id==='extraction'&&arena.layout==='switches');
  const sample=(x,y,k)=>(Math.floor(repeat(x*k)*size)+size*Math.floor(repeat(y*k)*size))*4;
  for(let j=0,k=0;j<h;j++){
    const v=(j+.5)/h,y=arena.minY+v*(arena.maxY-arena.minY);
    for(let i=0;i<w;i++,k+=4){
      const u=(i+.5)/w,x=arena.minX+u*(arena.maxX-arena.minX);
      const idx=sample(x,y,.58);
      normal(n,k,tile[idx],tile[idx+1]);
      const shade=contact[Math.floor(u*128)+128*Math.floor(v*128)];
      const puddle=tile[sample(x,y,.13)+3]/255;
      const t=clamp((puddle-.48)/.17),wet=water?.95:.035+.83*t*t*(3-2*t);
      orm[k]=shade*(.52+.48*tile[idx+2]/255);
      orm[k+1]=216-178*wet;
      orm[k+2]=31+54*wet;
      orm[k+3]=255;
    }
  }
  return layers;
}

function bevel(){
  const width=128,height=128;
  const canvas=new Uint8Array(width*height*4);
  for(let j=0,k=0;j<height;j++)for(let i=0;i<width;i++,k+=4){
    const t=clamp((Math.min(i,j,127-i,127-j)+.5)/10.24),s=t*t*(3-2*t);
    for(let c=0;c<3;c++){
      const v=[.25,.32,.45][c],w=[.029,.044,.082][c];
      canvas[k+c]=Math.round(255*(v+(w-v)*s)**(1/2.2));
    }
    canvas[k+3]=255;
  }
  return {width,height,pixels:new Uint32Array(canvas.buffer)};
}

export async function arenaLayers(arena,boxes,ranges,entries,doc=document){
  const bank=createExtinctionMaterials(arena);
  const maps=new Map();
  for(const {key} of ranges){
    if(key==='lamp'||key==='gold')continue;
    const floor=key==='floor';
    const base=key==='cap'?bevel():floor?bank.floor:
      key.startsWith('shutter:')?bank.shutters[key.slice(8)]:bank[key][0];
    const {width:w,height:h,pixels}=base;
    const raw={albedo:new Uint8Array(pixels.buffer,pixels.byteOffset,pixels.byteLength)};
    if(key==='enamel'&&bank.panel)Object.assign(raw,carving(bank.panel));
    if(floor)Object.assign(raw,pavingMaps(arena,boxes,w,h));
    const canvas=sheet(doc,w,h),ctx=canvas.getContext('2d'),image=ctx.createImageData(w,h);
    const set={};
    for(const [tag,data] of Object.entries(raw)){
      image.data.set(data);
      ctx.putImageData(image,0,0);
      set[tag]=await png(canvas);
      if(entries)entries.push([plateName(key,tag),set[tag]]);
    }
    maps.set(key,set);
  }
  return maps;
}
