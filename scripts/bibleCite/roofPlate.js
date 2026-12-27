import { meshBuilder } from '../../src/game/kart/kartMeshPrimitives.js';
import { watchHouse } from '../../src/game/watch/houses.js';
import { bakeMesh } from '../../src/game/watch/mesh.js';
import { watchGBuffer,watchInstances,rasterWatch,watchFront } from '../../src/game/watch/software.js';
import { shadeWatch } from '../../src/game/watch/shading.js';
import { watchView } from '../../src/game/watch/view.js';
import { materialTile,RELIEF } from '../../src/game/sceneOptics.js';

export const roofCell=384,roofPin=[192,305],roofCols=4,roofRows=2;
export const roofLayers=['structure','balconies','roof','windows'];
const pitch=-.279,distance=53,margin=15;
const home=[0,0,0,0,1];
const axes=Array.from({length:8},(_,i)=>watchView([0,0,0],-Math.PI*i/4,pitch,roofCell,roofCell));

// The exact interleaved vertices used in the city, split at construction
// boundaries. A roof need not have a pickup balcony. Skip an empty GLB
// primitive and preserve the names and the pivot of all remaining layers.
export function roofObject(scene,sector){
  const block=scene.roofs[sector-1];
  if(!Number.isInteger(sector)||!block)throw Error('Missing sector');
  const cuts=[0],m=meshBuilder();
  watchHouse(m,block,scene.paint,scene.terrain,cuts);
  const model=bakeMesh(block.name,m,[home]);
  cuts.push(model.count);
  const parts=[];
  for(const [i,name] of roofLayers.entries()){
    if(cuts[i]===cuts[i+1])continue;
    const vertices=model.vertices.subarray(cuts[i]*10,cuts[i+1]*10);
    parts.push({...model,name,vertices,count:vertices.length/10});
  }
  const scale=roofScale(model);
  return {model,block,parts,scale};
}

// A common optical scale for all eight bearings. Project both the eaves
// and the feet, including their perspective change, before fixing the
// principal point at the same ground anchor in every image.
export function roofScale(model){
  const v=model.vertices,h=roofCell/2,offset=roofPin[1]-h;
  let scale=Infinity;
  for(const {forward:f,up:u,right:r} of axes){
    for(let i=0;i<v.length;i+=10){
      const x=v[i],y=v[i+1],z=v[i+2];
      const half=(h-margin)*(1+(x*f[0]+y*f[1]+z*f[2])/distance);
      const dx=x*r[0]+z*r[2],dy=x*u[0]+y*u[1]+z*u[2];
      if(dx)scale=Math.min(scale,half/Math.abs(dx));
      if(dy)scale=Math.min(scale,(half+Math.sign(dy)*offset)/Math.abs(dy));
    }
  }
  return scale;
}

export function roofCamera(object,bearing,ratio=1){
  const basis=axes[bearing];
  if(!basis||!Number.isInteger(bearing))throw Error('Missing bearing');
  const {forward,up,yaw}=basis,h=roofCell/2;
  const offset=(roofPin[1]-h)/object.scale;
  const eye=forward.map((n,k)=>-distance*n+offset*up[k]);
  const size=roofCell*ratio;
  const view=watchView(eye,yaw,pitch,size,size);
  view.focus=distance*object.scale*ratio;
  return view;
}

export function roofPainter(atlas,light,mask,ratio=2){
  const size=roofCell*ratio,buffer=watchGBuffer(size,size);
  const textures={atlas:watchFront(atlas,mask&RELIEF),detail:materialTile()};
  const out=new Uint8ClampedArray(roofCell*roofCell*4);
  return function paint(object,bearing,layer='all'){
    const view=roofCamera(object,bearing,ratio);
    const model=layer==='all'?object.model:object.parts.find(part=>part.name===layer);
    if(!model)throw Error('Missing roof layer');
    rasterWatch(buffer,watchInstances({models:[model]}),view,light,textures.atlas);
    const rgba=shadeWatch(buffer,view,light,textures,{mask,seconds:0,cutout:true});
    // Average only covered subpixels. In particular, keep the colours of
    // individual cables when compositing exported artwork over a pale sky.
    for(let y=0,dst=0;y<roofCell;y++)for(let x=0;x<roofCell;x++,dst+=4){
      let r=0,g=0,b=0,n=0;
      for(let j=0;j<ratio;j++)for(let i=0,k=((y*ratio+j)*size+x*ratio)*4;i<ratio;i++,k+=4){
        if(!rgba[k+3])continue;
        r+=rgba[k];g+=rgba[k+1];b+=rgba[k+2];n++;
      }
      out[dst]=n?r/n:0;out[dst+1]=n?g/n:0;out[dst+2]=n?b/n:0;
      out[dst+3]=255*n/(ratio*ratio);
    }
    return out;
  };
}
