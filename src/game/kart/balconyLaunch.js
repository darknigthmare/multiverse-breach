import { getKartForHero,getKartHero } from './kartRoster.js';
import { gridUniform } from './kartDriverPalette.js';
import { walkerWardrobe,walkingCrew } from '../walkingCrew.js';
import { mountBalcony } from './balconyMount.js';

// A borrowed original work suit can be worn in this exercise. Leave the
// garage, active hero, DLC flags, upgrades and palette unlocks untouched.
export function cityCourier(win){
  const garment=walkerWardrobe(walkingCrew(),{win}).snapshot();
  const id=garment?.heroId||'arca_mirelle';
  return gridUniform(getKartForHero(id),garment?.guest?'cross':'home',getKartHero(id));
}

export function openBalcony(root,id,spec,options){
  return mountBalcony(root,id,spec||cityCourier(root.ownerDocument.defaultView),options);
}
