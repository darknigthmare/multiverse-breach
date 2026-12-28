import { bracerMotions } from '../../src/game/crossingBracerArt.js';
import { gauntletPose } from '../../src/game/gauntlet/motion.js';

export const pointerKey='KHR_animation_pointer';
export const gauntletTicks={idle:80,attack:8,recovery:24,reload:36,empty:80};
const attributes=['translation','rotation','scale'];
const same=(a,b)=>a.every((x,j)=>Math.abs(x-b[j])<1e-7);

export function localPose(pose) {
  return {...pose,translation:pose.translation.map(v=>.01*v)};
}

function accessor(gltf,writer,values,type,extra) {
  const size=values[0].length;
  const bytes=new Uint8Array(values.length*size*4), view=new DataView(bytes.buffer);
  for(let i=0;i<values.length;i++) {
    for(let j=0;j<size;j++)view.setFloat32((size*i+j)*4,values[i][j],true);
  }
  return gltf.accessors.push({
    bufferView:writer.view(bytes),componentType:5126,count:values.length,type,...extra
  })-1;
}

// Timings are for inspection. The live FPS uses its real resource and
// cooldown. Every gesture has eight original keys and a hold or loop key.
export function gloveClips(gltf,writer,model,panels,colourAt) {
  const motions=bracerMotions.map(name=>{
    const frames=Array.from({length:8},(_,k)=>gauntletPose(model,name,k));
    frames.push(frames[name==='idle'||name==='empty'?0:7]);
    return {name,frames,colours:frames.map(colourAt)};
  });
  const changing=(fn,base)=>motions.some(m=>m.frames.some((f,k)=>!same(fn(f,m,k),base)));
  const tracks=[];
  for(const [i,group] of model.parts.entries())for(const path of attributes) {
    const read=state=>path==='translation'?localPose(state.pose[i]).translation:state.pose[i][path];
    if(!changing(read,gltf.nodes[1+i][path]))continue;
    tracks.push({target:{node:i+1,path},read,step:path==='scale'&&group.name==='loader'});
  }
  for(const [index,slot] of panels) {
    const paint=gltf.materials[slot];
    for(const key of ['emissiveFactor','baseColorFactor']){
      const field=key==='baseColorFactor'?'pbrMetallicRoughness/':'';
      const target=field?paint.pbrMetallicRoughness:paint;
      const read=(_,motion,k)=>motion.colours[k][index][key];
      if(!changing(read,target[key]))continue;
      // Blender 4.3 cannot import a base-colour animation on a surface
      // with a metal/rough texture. Use the clean lens finish on live LEDs.
      // Their normal, occlusion, base colour and emission stay independent.
      if(field)delete target.metallicRoughnessTexture;
      const pointer='/materials/'+slot+'/'+field+key;
      tracks.push({target:{path:'pointer',extensions:{[pointerKey]:{pointer}}},read,step:true});
    }
  }
  if(tracks.some(t=>t.target.path==='pointer'))gltf.extensionsUsed=[pointerKey];
  gltf.animations=motions.map(m=>{
    const seconds=Math.fround(gauntletTicks[m.name]/60);
    const time=m.frames.map((_,k)=>[seconds*k/8]);
    const input=accessor(gltf,writer,time,'SCALAR',{min:[0],max:[seconds]});
    const samplers=[],channels=[],seen=new Map();
    for(const {target,step,read} of tracks){
      const samples=m.frames.map((state,k)=>read(state,m,k));
      const key=(step?'s':'l')+JSON.stringify(samples);
      if(!seen.has(key)) {
        const output=accessor(gltf,writer,samples,samples[0].length===3?'VEC3':'VEC4');
        seen.set(key,samplers.push({input,output,interpolation:step?'STEP':'LINEAR'})-1);
      }
      channels.push({sampler:seen.get(key),target});
    }
    return {name:m.name,samplers,channels,extras:{ticks:gauntletTicks[m.name],samples:8}};
  });
}
