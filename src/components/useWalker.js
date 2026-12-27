import {getKartRoster} from '../game/kart/kartRoster.js';
import {createContext,useContext,useSyncExternalStore} from 'react';
import {walkingCrew,walkerWardrobe} from '../game/walkingCrew.js';

// Entries in the portable Bible call setupWalkerBook before mounting. They
// only consult their URL. A game route cannot be dressed by a query string.
export const WalkerScope=createContext(null);
let wardrobe;
export function setupWalkerBook(){
  const list=getKartRoster();
  wardrobe=walkerWardrobe(walkingCrew(list,list.map(car=>({id:car.heroId,universe:car.universe}))),{book:true});
}
export function useWalkerStore(){
  const local=useContext(WalkerScope);
  return local??(wardrobe??=walkerWardrobe(walkingCrew()));
}
export function useWalker(){
  const {subscribe,snapshot}=useWalkerStore();
  return useSyncExternalStore(subscribe,snapshot,()=>null);
}
