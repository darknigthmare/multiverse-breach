// A title illustration is a public preview. Ownership of a hero, a booster
// entitlement and their equipped skin remain separate from this preference.
const edition = (id, heroId, name, universe, collection, fr, en, storyFr, storyEn) => Object.freeze({
  id: 'nexus-outfit-v1:' + id, key: id, heroId, heroName: name, universe, collection,
  name: { fr, en }, story: { fr: storyFr, en: storyEn },
  scene: '/visuals/nexus/' + id + '.webp',
  src: '/visuals/nexus/' + id + '-sprite.webp',
  nature: 'generated-static-costume', provenance: 'original', category: 'other',
  equippable: true, canonical: false
});

export const NEXUS_EDITIONS = Object.freeze([
  edition('mirelle-nocturne', 'arca_mirelle', 'Mirelle Suture', 'Nexus de Convergence', 'nocturne',
    'Nocturne des Archives', 'Nocturne of the Archives',
    'À la fermeture des Archives, Mirelle recoud les constellations effacées. Chaque étoile de sa cape indique une route qu’elle a retrouvée.',
    'After the Archives close, Mirelle stitches erased constellations back together. Each star on her cloak marks a route she has rediscovered.'),
  edition('seraphine-expedition', 'seraphine_meridius', 'Seraphine Meridius', 'Meridian Clockwork', 'expedition',
    'L’Heure franche', 'The Unbound Hour',
    'Une minute a disparu des cadrans du Méridien. Depuis les passerelles de la Grande Horloge, Seraphine suit sa trace à l’astrolabe.',
    'A minute has vanished from the clocks of Meridian. On the walkways of the Great Clock, Seraphine traces it with her astrolabe.'),
  edition('bastion-convergence', 'arca_bastion', 'Bastion Korr', 'Nexus de Convergence', 'convergence',
    'Vigile de l’Atrium', 'Atrium Sentinel',
    'Quand la pluie traverse les dômes de l’Atrium, les liserés de l’armure de Bastion révèlent les fissures du Premier Rempart.',
    'When rain pierces the domes of the Atrium, the seams of Bastion’s armour reveal cracks in the First Rampart.')
]);

export function nexusOutfitFor(actor) {
  return NEXUS_EDITIONS.find(item => item.heroId === actor?.id && item.universe === actor.universe);
}

export function resolveNexusOutfit(actor, id) {
  if (!id) return null;
  const item = nexusOutfitFor(actor);
  return item?.id === id ? item : null;
}

export function availableNexusEditions(hiddenUniverses = [], disabledHeroes = []) {
  return NEXUS_EDITIONS.filter(item => !hiddenUniverses.includes(item.universe) && !disabledHeroes.includes(item.heroId));
}

const titleKey = 'arca.title.edition.v1';
export function readTitleEdition() {
  try { return window.localStorage.getItem(titleKey); } catch { return null; }
}
export function saveTitleEdition(key) {
  if (!NEXUS_EDITIONS.some(item => item.key === key)) return false;
  try { window.localStorage.setItem(titleKey, key); return true; } catch { return false; }
}

// Foot positions measured in each 480 × 720 transparent frame.
const baselineByKey = { 'mirelle-nocturne': 706, 'seraphine-expedition': 697, 'bastion-convergence': 706 };
const spriteLayouts = new Map(NEXUS_EDITIONS.map(item => [item.src, Object.freeze({
  columns: 1, rows: 1, baseline: baselineByKey[item.key],
  rowByState: Object.freeze({ idle: 0, run: 0, attack: 0, defense: 0, support: 0, special: 0, hit: 0, dead: 0, jump: 0, fall: 0, reload: 0 })
})]));
export function getNexusSpriteLayout(src) {
  return spriteLayouts.get(src);
}
