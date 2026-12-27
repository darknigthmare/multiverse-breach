import { resolveCrossingSuit,wornCrossingSuit } from '../crossingSuits.js';
import { paintCrossingRider } from '../crossingSuitArt.js';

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

export function makeCrossingDriver(spec,owner=globalThis.document,direction=0) {
  const item=resolveCrossingSuit({id:spec.heroId,universe:spec.universe},spec.crossingDriver);
  if(!item || !owner?.createElement || typeof Path2D==='undefined')return null;
  const canvas=owner.createElement('canvas');
  canvas.width=144;canvas.height=144;
  const c=canvas.getContext('2d');
  if(!c)return null;
  paintCrossingRider(c,item,direction,spec.spritePalette);
  return canvas;
}
