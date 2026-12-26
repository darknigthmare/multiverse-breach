// The garage can change the chassis paint independently of the pilot’s
// wardrobe. Never attach equipment, stats or a second sprite URL to a kart.
export function applyDriverPalettes(roster, heroes) {
  if (!heroes?.length) return roster;
  const palettes = new Map(heroes
    .filter(hero => (hero?.spritePalette || hero?.inlay) && !hero.sourceLocked && !hero.sourceSceneId)
    .map(hero => [hero.id, hero]));
  if (!palettes.size) return roster;
  return roster.map(kart => {
    const hero = palettes.get(kart.heroId);
    return hero && hero.universe === kart.universe
      ? { ...kart, spritePalette: hero.spritePalette, ...(hero.inlay ? { inlay:hero.inlay } : {}) } : kart;
  });
}
