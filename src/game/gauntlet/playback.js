import { gauntletRack } from './rack.js';

const open=()=>new Worker(new URL('./forge.worker.js',import.meta.url),{type:'module'});
export const gauntletView=gauntletRack(open);
