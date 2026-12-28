import { crossingSuits,resolveCrossingSuit,wornCrossingSuit } from '../crossingSuits.js';
import { riderPattern } from './kartRiderProfiles.js';
import { paintSeatedPilot,pilotCell } from './kartPilotArt.js';
import { readStorageValue,writeStorageValue } from '../safeStorage.js';

const gridKey='multiverse_breach_kart_overalls_v1';
const scheme=value=>value==='home'||value==='cross'||value==='race'?value:'wardrobe';
export const readGridUniform=storage=>scheme(readStorageValue(gridKey,storage).value);
export const saveGridUniform=(value,storage)=>writeStorageValue(gridKey,scheme(value),storage).ok;

// This choice is scoped to the kart grid. Do not write to the wardrobe,
// invalidate rare palettes or unlock a pilot who cannot enter the race.
export function gridUniform(spec,choice,hero) {
  if(!spec || scheme(choice)==='wardrobe'||hero?.id!==spec.heroId||spec.universe!==hero.universe
    || hero.sourceLocked||hero.sourceSceneId||spec.sourceLocked||spec.sourceSceneId)return spec;
  if(choice==='race')return riderPattern(spec)?{...spec,gridSuit:choice,crossingDriver:null}:spec;
  const suit=crossingSuits(hero)[choice==='home'?0:1];
  return suit?{...spec,gridSuit:choice,crossingDriver:suit.id}:spec;
}

// The pilot carries only a validated cosmetic key. Chassis paint, vehicle
// tuning, collision and source references remain independent.
export function applyDriverPalettes(roster, heroes) {
  if (!heroes?.length) return roster;
  const palettes = new Map(heroes
    .filter(hero => (hero?.spritePalette || hero?.inlay || hero?.activeSkin?.kind==='crossing') && !hero.sourceLocked && !hero.sourceSceneId)
    .map(hero => [hero.id, hero]));
  if (!palettes.size) return roster;
  return roster.map(kart => {
    const hero = palettes.get(kart.heroId);
    if(!hero || hero.universe!==kart.universe)return kart;
    const suit=wornCrossingSuit(hero);
    return { ...kart, spritePalette:hero.spritePalette, ...(hero.inlay && {inlay:hero.inlay}),
      ...(suit && {crossingDriver:suit.id}) };
  });
}

export function crossingDriverDirection(pose,eye) {
  // Project the eye onto the right and back axes of the actual chassis.
  const dx=eye[0]-pose[12],dz=eye[2]-pose[14];
  const right=pose[0]*dx+pose[2]*dz,back=pose[8]*dx+pose[10]*dz;
  return (Math.round(Math.atan2(right,back)*4/Math.PI)+8)%8;
}

export function makeCrossingDriver(spec,owner=globalThis.document,direction=0,action=0) {
  const item=resolveCrossingSuit({id:spec.heroId,universe:spec.universe},spec.crossingDriver);
  if(!item || !owner?.createElement || typeof Path2D==='undefined')return null;
  const canvas=owner.createElement('canvas');
  [canvas.width,canvas.height]=pilotCell;
  const c=canvas.getContext('2d');
  if(!c)return null;
  paintSeatedPilot(c,item,direction,action,spec.spritePalette);
  return canvas;
}
