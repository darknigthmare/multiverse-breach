import { finishSuit } from './crossingEnamel.js';

globalThis.onmessage=({data})=>{
  const {serial,image,finish,palette,settings}=data;
  try{
    finishSuit(image,finish,palette,settings);
    globalThis.postMessage({serial,image},[image.data.buffer]);
  }catch{
    globalThis.postMessage({serial});
  }
};
