import { getKartRoster } from './kart/kartRoster.js';
import { crossingFittings,crossingSuits } from './crossingSuits.js';

// These are borrowed courier shells. The party, active hero, palette rights,
// guild balance, equipment slots and installed worlds are never changed.
export function walkingCrew(roster=getKartRoster(),residents=[]){
  const unlocked=new Map(residents.filter(a=>a&&!a.sourceLocked&&!a.sourceSceneId).map(a=>[a.id,a]));
  return roster.flatMap(({heroId:id,name,universe})=>{
    const original=Object.hasOwn(crossingFittings,id);
    if(!original&&unlocked.get(id)?.universe!==universe)return [];
    const pair=crossingSuits({id,universe});
    return pair.length===2?[{id,name,universe,pair,original}]:[];
  }).sort((a,b)=>Number(b.original)-Number(a.original));
}
export function lookupWalker(crew,key){
  if(typeof key!=='string')return null;
  for(const pilot of crew)for(const item of pilot.pair)if(item.id===key)return item;
  return null;
}
export function walkerFromRoute(crew,route){
  if(route.get('walker')==='scout')return '';
  const pilot=crew.find(entry=>entry.id===route.get('driver'));
  return pilot?.pair[Number(route.get('suit')==='cross')]?.id||'';
}
export function walkerLink(url,item){
  const next=new URL(url);
  if(!item)next.searchParams.set('walker','scout');
  else{
    next.searchParams.delete('walker');
    next.searchParams.set('driver',item.heroId);
    next.searchParams.set('suit',item.guest?'cross':'home');
  }
  return next;
}

const slot='multiverse-city-walker-v1';
export function walkerWardrobe(crew,{book=false,win=globalThis.window}={}){
  const listeners=new Set();
  let active=null;
  try{
    const url=book?new URL(win.location.href):null;
    const value=book?walkerFromRoute(crew,url.searchParams):win.localStorage.getItem(slot);
    active=lookupWalker(crew,value);
  }catch{ /* Local equipment is optional. */ }
  return {
    crew,
    snapshot:()=>active,
    subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);},
    fit(id){
      const next=lookupWalker(crew,id);
      if(!next&&id!=='')return false;
      active=next;
      try{
        if(book)win.history.replaceState(win.history.state,'',walkerLink(win.location.href,next));
        else if(next)win.localStorage.setItem(slot,next.id);
        else win.localStorage.removeItem(slot);
      }catch{ /* Keep the choice in this session if storage is unavailable. */ }
      for(const listener of listeners)listener();
      return true;
    }
  };
}
