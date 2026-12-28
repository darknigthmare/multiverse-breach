import { paved as paveRidge,ridgePlan,ridgeTile } from '../mosaicRidges.js';
import { relays } from './lanternCharts.js';

// Only coordinates and signal colours change here. Keep the altitude,
// instrument and names of each surveyed monument, in original lot order.
// The first 24 neighbourhoods already have a hand-placed route.
const cache=new WeakMap();
export function lanternStreet(world){
  const first=ridgePlan(world);
  if(!first)return null;
  if(!first.view.room)return first;
  if(cache.has(first))return cache.get(first);
  const positions=relays[first.view.key];
  if(!positions||positions.length!==first.sites.length)return null;
  const sites=first.sites.map((site,i)=>{
    const [u,v,phase]=positions[i];
    return {...site,centre:ridgeTile(u,v),at:ridgeTile(u+1,v+2),phase};
  });
  const street={...first,sites};
  Object.assign(street,paveRidge(street));
  cache.set(first,street);
  return street;
}
