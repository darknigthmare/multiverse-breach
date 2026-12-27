import { midnightFor } from './nexusMidnight.js';
import { visitFor } from './nexusGuestDesigns.js';
import { patrolFor } from './nexusPatrolDesigns.js';
import { NEXUS_WATCH } from './nexusWatch.js';
import { NEXUS_TIDES } from './nexusTides.js';
import { NEXUS_EXPEDITION_OUTFITS } from './nexusExpeditionOutfits.js';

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

// These hand-drawn field sprites have no title scene. They come with the
// character and never redeem a booster entitlement for a different design.
const field = (key, heroId, heroName, fr, en, storyFr, storyEn) => Object.freeze({
  id: 'nexus-outfit-v1:field-' + key, key, heroId, heroName,
  universe: 'Nexus de Convergence', collection: 'field',
  name: { fr, en }, story: { fr: storyFr, en: storyEn },
  src: '/visuals/nexus/field/' + key + '.svg',
  nature: 'generated-static-costume', provenance: 'original', category: 'other',
  equippable: true, canonical: false
});

export const NEXUS_FIELD_OUTFITS = Object.freeze([
  field('anchor', 'player_anchor', 'Ancre', 'Serment de la cellule ZERO', 'Cell ZERO Oath',
    'Au centre de l’Atrium, l’Ancre tend la main. Le fermoir du tabard de cérémonie s’allume au rythme de sa signature.',
    'At the heart of the Atrium, the Anchor holds out a hand. The clasp of the ceremonial tabard pulses in time with the Anchor’s signature.'),
  field('nova', 'arca_nova', 'Nova Vey', 'Relevé de parallaxe', 'Parallax Survey',
    'Les trois pointes de la pèlerine de Nova se déploient dans le vent. Elle aligne sa hampe sur leurs reflets pour mesurer la dérive des Trames.',
    'Three fins on Nova’s cape fan out in the wind. She lines up her staff with their reflections to measure how far the Threads have drifted.'),
  field('marrow', 'arca_marrow', 'Marrow Kade', 'Relève du creuset', 'Crucible Shift',
    'Marrow ramène la première patrouille de la Fonderie. La chaleur a rougi son gantelet et noirci les pans de son manteau de cuir.',
    'Marrow leads the first patrol back from the Foundry. The heat has turned his gauntlet red and blackened the tails of his leather coat.'),
  field('sable', 'arca_sable', 'Sable Orison', 'Rose des passages', 'Compass of Crossings',
    'La boussole fixée au revers du manteau de Sable pointe vers le dernier passage balisé. Sur la carte pliée, il reste une route à tracer.',
    'The compass on Sable’s lapel points to the last marked crossing. One route is still missing from the folded map.'),
  field('loom', 'arca_loom', 'Loom Ivara', 'Bobine des Marges', 'Spool of the Margins',
    'Loom confie le premier tour de fil à son drone. À chaque détour des Marges, une nouvelle boucle apparaît sur sa manche de laiton.',
    'Loom feeds the first length of thread to her drone. Each turn through the Margins adds another loop to her brass sleeve.'),
  field('tessera', 'arca_tessera', 'Tessera Vale', 'Vitrail libre', 'Unbound Glass',
    'Après le verdict, Tessera choisit un seul éclat pour fermer son col. Les autres gravitent librement autour des pans inégaux de son manteau.',
    'After the verdict, Tessera chooses a single shard to fasten the collar. The others orbit freely around the uneven hem of the coat.'),
  field('quillon', 'arca_quillon', 'Quillon Rusk', 'Sceau du contre-registre', 'Seal of the Counter-Ledger',
    'Pour sa déposition à la Cité-Mosaïque, Quillon coupe un ruban dans son écharpe de cérémonie. Il marque la page que le registre omettait.',
    'Before giving evidence in Mosaic City, Quillon cuts a ribbon from his ceremonial sash. It marks the page the ledger left out.'),
  field('nadir', 'arca_nadir', 'Nadir Kest', 'Sprint du retour', 'Homeward Sprint',
    'Au sortir de la Cour des faux passages, Nadir noue un foulard orange au harnais causal. Sa sonde peut le suivre même quand les couloirs se croisent.',
    'Leaving the Court of False Passages, Nadir ties an orange scarf to his causal harness. His probe can track him even where the corridors cross.'),
  field('elyra', 'arca_elyra', 'Elyra Null', 'Plis du Seuil blanc', 'Folds of the White Threshold',
    'Elyra replie son étole en deux ailes de papier. Au Seuil blanc, trois glyphes suffisent à consigner son refus.',
    'Elyra folds her stole into a pair of paper wings. At the White Threshold, three glyphs are enough to record her refusal.'),
  field('oryn', 'arca_oryn', 'Oryn Xile', 'Tablier des noms', 'Apron of Names',
    'Sur Route X, Oryn accroche à son tablier les plaques qui attendent encore leur tour. À la fin de la veille, chaque nom figurera sur la lame de seuil.',
    'On Route X, Oryn clips the plates still waiting their turn to his apron. By the end of the watch, every name will be on the threshold blade.')
]);

export const NEXUS_FIRST = Object.freeze([...NEXUS_EDITIONS, ...NEXUS_FIELD_OUTFITS, ...NEXUS_EXPEDITION_OUTFITS, ...NEXUS_TIDES]);
export const NEXUS_PATROL = Object.freeze(NEXUS_FIRST.map(patrolFor).filter(Boolean));
export const NEXUS_VISITS = Object.freeze([...NEXUS_WATCH,...NEXUS_PATROL].map(visitFor));
export const NEXUS_MIDNIGHT=Object.freeze(NEXUS_VISITS.map(midnightFor));
const outfits = [...NEXUS_FIRST, ...NEXUS_WATCH, ...NEXUS_PATROL, ...NEXUS_VISITS, ...NEXUS_MIDNIGHT];
const outfitsById = new Map(outfits.map(item => [item.id, item]));

export function nexusOutfitsFor(actor) {
  return outfits.filter(item => item.heroId === actor?.id && item.universe === actor.universe);
}

export function nexusOutfitFor(actor) {
  return outfits.find(item => item.heroId === actor?.id && item.universe === actor.universe);
}

export function resolveNexusOutfit(actor, id) {
  if (!id) return null;
  const item = outfitsById.get(id);
  return item && item.heroId === actor?.id && item.universe === actor.universe ? item : null;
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

// Foot positions in the 480 × 720 title sprites and 240 × 300 field sprites.
const baselineByKey = { 'mirelle-nocturne': 706, 'seraphine-expedition': 697, 'bastion-convergence': 706 };
const spriteLayouts = new Map(outfits.map(item => [item.src, Object.freeze({
  columns: 1, rows: 1, baseline: item.fieldPose?.baseline ?? (item.collection === 'field' ? 292 : baselineByKey[item.key]),
  ...(item.collection === 'field' ? { fieldOutfit: item } : {}),
  ...(!item.patrol ? { firstOutfit: item } : {}),
  rowByState: Object.freeze({ idle: 0, run: 0, attack: 0, defense: 0, support: 0, special: 0, hit: 0, dead: 0, jump: 0, fall: 0, reload: 0 })
})]));
export function getNexusSpriteLayout(src) {
  return spriteLayouts.get(src);
}
