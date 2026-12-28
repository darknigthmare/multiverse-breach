import { watchInstances } from '../watch/software.js';
import { frontageAtlas } from '../kart/kartFrontageArt.js';
import { quarterStreet } from './street.js';

// One resident outer street per canvas. Gates can substitute an arena
// object during a run. Their changes never require rebuilding the houses.
const cache=new WeakMap();
export function arenaQuarter(canvas,arena,field){
  const doc=canvas.ownerDocument||globalThis.document;
  if(doc?.documentElement?.dataset?.gameFpsQuarters==='0'||!field?.design||!doc?.createElement){
    cache.delete(canvas);
    return null;
  }
  const key=[field.universe,arena.minX,arena.minY,arena.maxX,arena.maxY].join('|');
  const previous=cache.get(canvas);
  if(previous?.key===key)return previous.entry;
  const scene=quarterStreet(arena,field.universe);
  const atlas=scene&&frontageAtlas(scene.track,doc);
  const entry=atlas?{scene,atlas,instances:watchInstances(scene)}:null;
  cache.set(canvas,{key,entry});
  return entry;
}

// Keep the first six floats identical for the existing shaders and shadow
// pass. Only the quarter needs a fourth component on attribute #2. It carries
// an sRGB triple and a surface number, or UV / exposure / glazing code.
export function quarterGeometry(base,quarter){
  if(!quarter)return {...base,stride:8};
  const start=base.data.length/8,count=quarter.scene.count;
  const data=new Float32Array((start+count)*10);
  let k=0;
  for(let i=0;i<base.data.length;i+=8){
    for(let j=0;j<8;j++)data[k++]=base.data[i+j];
    k+=2;
  }
  // The sources use +Y up, north -Z. Convert positions and normals once,
  // directly into the arena's final static buffer. No per-frame expansion.
  for(const item of quarter.instances){
    const {x,y,z,c,s,model}=item,cs=item.k*c,sn=item.k*s,p=model.vertices;
    for(let i=0;i<p.length;i+=10){
      data[k++]=x+cs*p[i]+sn*p[i+2];
      data[k++]=-z-cs*p[i+2]+sn*p[i];
      data[k++]=y+item.k*p[i+1];
      data[k++]=c*p[i+3]+s*p[i+5];
      data[k++]=-c*p[i+5]+s*p[i+3];
      data[k++]=p[i+4];
      data[k++]=p[i+6];
      data[k++]=p[i+7];
      data[k++]=p[i+8];
      data[k++]=p[i+9];
    }
  }
  return {data,ranges:[...base.ranges,{key:'quarter',start,count}],stride:10};
}
