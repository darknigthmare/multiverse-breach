import { craftFloor,tooling } from './craftModel.js';
import { roofCell,roofPin,roofScale,roofCamera } from './roofPlate.js';
import { watchInstances,watchGBuffer,rasterWatch } from '../../src/game/watch/software.js';
import { studyCraft,animateCraft } from '../../src/game/watch/craftMotion.js';
import { lightHeights } from '../../src/game/watch/lighting.js';
import { craftEnamel } from './craftEnamel.js';

export const craftFrames=16;
export const craftMaps=['lit','albedo','normal','orm','emission','depth','shadow'];
export const craftViews=8;
const home=[0,0,0,0,1];

// The object, with its feet on the GLB origin. Both the posed copy and
// its pivot refer to this origin. Never change buffers shared by a room.
export function craftAtlas(source,phase=0){
  const floor=craftFloor(source);
  const {item,cuts,action}=source.craft;
  const raw=source.vertices.slice(),pivot=action.pivot.slice(),centre=source.centre.slice();
  for(let i=1;i<raw.length;i+=10)raw[i]-=floor;
  pivot[1]-=floor;centre[1]-=floor;
  const joint={...action,pivot};
  const model=studyCraft({...source,centre,vertices:raw,poses:[home],craft:{...source.craft,action:joint}});
  const parts=tooling.map((name,i)=>{
    const vertices=model.vertices.subarray(cuts[i]*10,cuts[i+1]*10);
    return {...model,name,vertices,count:vertices.length/10};
  });
  // Lock the lens once. The silhouette changes as the leaf, needle,
  // bookmark or crank turns, and a per-frame autocrop would visibly judder.
  let scale=Infinity;
  for(let frame=0;frame<craftFrames;frame++){
    animateCraft(model,phase+frame/craftFrames);
    scale=Math.min(roofScale(model),scale);
  }
  animateCraft(model,phase);
  return {model,parts,scale,item,phase,joint};
}

export function craftLayout(object,light){
  const {item,scale,phase,joint}=object;
  return {item,cell:roofCell,anchor:roofPin,columns:4,rows:2,scale,
    views:Array.from({length:craftViews},(_,i)=>{
      const {eye,focus,yaw,pitch}=roofCamera(object,i);
      return {eye,focus,yaw,pitch};
    }),
    motion:{columns:4,rows:4,frames:craftFrames,seconds:4,start:phase,joint,bearing:0},
    light:{sun:light.sun,light:light.light,hour:light.hour},
    layerOrder:tooling,maps:craftMaps,depthMetres:[54.5,51.5]};
}

// One supersampled visibility pass for the whole model. Resolve the
// footprint once, including transparent edges. Mixed samples belong to
// the most visible part. Break ties with the frontmost triangle. Keeping
// a pixel on exactly one sheet allows exact straight-alpha recomposition.
function resolve(target,output,ratio,indices,cuts){
  const {w,face,depth}=target;
  const n=ratio*ratio,votes=new Uint8Array(4),nearest=new Float32Array(4);
  const names=Object.keys(output);
  const raw=names.map(key=>target[key==='depth'?'distance':key]);
  const final=names.map(key=>output[key]);
  for(let y=0,dst=0;y<roofCell;y++)for(let x=0;x<roofCell;x++,dst++){
    votes.fill(0);nearest.fill(0);
    let count=0;
    for(let v=0;v<ratio;v++)for(let u=0,i=(y*ratio+v)*w+x*ratio;u<ratio;u++,i++){
      if(!depth[i])continue;
      const start=face[i]*3,group=start<cuts[1]?0:start<cuts[2]?1:start<cuts[3]?2:3;
      votes[group]++;
      nearest[group]=Math.max(nearest[group],depth[i]);
      count++;
    }
    if(!count)continue;
    let owner=0;
    for(let part=1;part<4;part++){
      if(votes[part]>votes[owner]||votes[part]===votes[owner]&&nearest[part]>nearest[owner])owner=part;
    }
    indices[dst]=owner+1;
    const o=dst*4;
    for(let a=0;a<names.length;a++){
      const src=raw[a],sheet=final[a];
      let r=0,g=0,b=0;
      for(let v=0;v<ratio;v++)for(let u=0,i=(y*ratio+v)*w+x*ratio;u<ratio;u++,i++){
        if(!depth[i])continue;
        r+=src[i*4];g+=src[i*4+1];b+=src[i*4+2];
      }
      if(names[a]==='normal'){
        r=r/count-127.5;g=g/count-127.5;b=b/count-127.5;
        const length=Math.hypot(r,g,b);
        const t=127.5/(length||1);
        sheet[o]=127.5+r*t;sheet[o+1]=127.5+g*t;sheet[o+2]=length?127.5+b*t:255;
      }else{
        sheet[o]=r/count;sheet[o+1]=g/count;sheet[o+2]=b/count;
      }
      sheet[o+3]=255*count/n;
    }
  }
}

export function craftPainter(object,light,ratio=2){
  if(![1,2,3].includes(ratio))throw Error('Unsupported workshop sampling');
  const count=roofCell*roofCell,size=roofCell*ratio;
  const buffer=watchGBuffer(size,size);
  buffer.face=new Uint32Array(size*size);
  buffer.lit=buffer.rgba;
  for(const name of craftMaps)if(name!=='lit')buffer[name==='depth'?'distance':name]=new Uint8ClampedArray(size*size*4);
  const {model,parts,phase}=object;
  let cache;
  return function paint(bearing,frame=0,part=-1,maps=true){
    if(!Number.isInteger(part)||part< -1||part>=parts.length)throw Error('Unknown prop component');
    if(!Number.isInteger(frame)||frame<0||frame>=craftFrames)throw Error('Unknown prop frame');
    const view=roofCamera(object,bearing,ratio);
    animateCraft(model,phase+frame/craftFrames);
    const subject=part===-1?model:parts[part];
    if(!cache||cache.subject!==subject||cache.frame!==frame){
      const instances=watchInstances({models:[subject]});
      // Every vertex can cast a shadow. Enclose the projected silhouette
      // along the light direction, including the tallest tips.
      let radius=0;
      const {vertices:v}=subject,[x,y,z]=light.sun;
      for(let i=0;i<v.length;i+=10)radius=Math.max(radius,Math.abs(v[i]-v[i+1]*x/y),Math.abs(v[i+2]-v[i+1]*z/y));
      const shadow=lightHeights(instances,512,light.sun,2*radius+.09);
      shadow.bias=Math.max(.003,.623/shadow.scale);
      cache={subject,frame,instances,shadow};
    }
    rasterWatch(buffer,cache.instances,view,light,null);
    craftEnamel(buffer,view,light,subject,cache.shadow,maps);
    const indices=new Uint8Array(count);
    const keys=maps?craftMaps:['lit'];
    const sheets=Object.fromEntries(keys.map(key=>[key,new Uint8ClampedArray(count*4)]));
    resolve(buffer,sheets,ratio,indices,model.craft.cuts);
    if(part>=0)for(let i=0;i<count;i++)if(indices[i])indices[i]=part+1;
    return {sheets,indices};
  };
}

export function craftLayer(result,part){
  const {sheets,indices}=result;
  const layer=new Uint8ClampedArray(sheets.lit.length);
  const src=new Uint32Array(sheets.lit.buffer),dst=new Uint32Array(layer.buffer);
  for(let i=0;i<indices.length;i++)if(indices[i]===part+1)dst[i]=src[i];
  return layer;
}
