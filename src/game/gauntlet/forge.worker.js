import { gauntletJob } from './job.js';

let bake=null;
globalThis.onmessage=({data})=>{
  const {serial,index,spec}=data;
  try{
    if(spec)bake=gauntletJob(spec);
    const pixels=bake?.(index);
    if(!pixels)throw Error('Missing gauntlet frame');
    globalThis.postMessage({serial,pixels},[pixels.buffer]);
  }catch{
    bake=null;
    globalThis.postMessage({serial});
  }
};
