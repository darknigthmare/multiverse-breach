import { getHeroSpriteSheetSrc, MIRELLE_COMPLETE_SPRITES } from './spriteAssets.js';

// Measured on the delivered 836×1881 body atlas. Its eleven strips vary in
// height. Shared scale keeps the feet on the floor as she bends or recoils.
export const MIRELLE_DUEL_LAYOUT = {
  columns: 4, rows: 11,
  rowByState: { idle: 0, attack: 2, support: 5, defense: 6, hit: 7, dead: 8 },
  rowBands: [
    [0, 195, 178], [195, 355, 349], [355, 530, 512], [530, 718, 696],
    [718, 895, 884], [895, 1073, 1059], [1073, 1233, 1225], [1233, 1376, 1360],
    [1376, 1517, 1499], [1517, 1682, 1662], [1682, 1881, 1836]
  ].map(([top, bottom, feet]) => ({ top, bottom, feet }))
};

export function fighterMirelleSprite(actor) {
  if (actor.id !== 'arca_mirelle' || !actor.nexusDuel || actor.sourceSpriteLayoutWave16
    || actor.action?.type === 'super' || !Object.hasOwn(MIRELLE_DUEL_LAYOUT.rowByState, actor.state)
    || getHeroSpriteSheetSrc(actor, 'melee') !== MIRELLE_COMPLETE_SPRITES.meleeCombat) return actor;
  const action = actor.action;
  const row = actor.state === 'attack' && action?.type === 'heavy'
    ? 3 : MIRELLE_DUEL_LAYOUT.rowByState[actor.state];
  const pose = action && (actor.state === 'attack' || actor.state === 'support')
    ? { presentationFrame: { row, col: Math.min(3, Math.floor(4 * action.elapsed / action.duration)) } } : null;
  return { ...actor, sourceSpriteLayoutWave16: MIRELLE_DUEL_LAYOUT, ...pose };
}
