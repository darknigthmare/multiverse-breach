import { readStorageValue,writeStorageValue,removeStorageValue } from './safeStorage.js';
import { fitRig,readRigCode } from './crossingParts.js';

// A device preference for the original shells, independent of the save slot.
// Keep the exact inventory key and reuse a single immutable rig per outfit.
// Calling resolve on each combat frame never rereads localStorage.
export function fittingDrawer(storage) {
  const current=new WeakMap();
  const key=item=>'multiverse-crossing-parts-v1:'+item.id;
  function get(item) {
    if(!current.has(item)) {
      const {value}=readStorageValue(key(item),storage);
      current.set(item,fitRig(item,value));
    }
    return current.get(item);
  }
  function change(item,code) {
    if(!readRigCode(code))return null;
    const next=fitRig(item,code);
    const result=next===item?removeStorageValue(key(item),storage):writeStorageValue(key(item),code,storage);
    // A denied write is visible to the player. Keep their choice for this tab.
    current.set(item,next);
    return {item:next,saved:result.ok};
  }
  return {get,change};
}
