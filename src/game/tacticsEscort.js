import { HEROES_DB } from './heroes.js';
import { getHeroSpriteSheetSrc, getSpriteSheetLayout } from './spriteAssets.js';
import { KHIPU_WITNESS_ACTOR, KHIPU_WITNESS_ID } from './tacticsKhipuWitness.js';
import { LANTERN_SHIP_ID, LANTERN_SHIP_UNIVERSE } from './tacticsCrownlessSea.js';

const localized = (value, fallback) => {
  if (typeof value === 'string' && value.trim()) return { fr: value.trim(), en: value.trim() };
  if (value && typeof value === 'object') return {
    fr: value.fr || value.en || fallback.fr,
    en: value.en || value.fr || fallback.en
  };
  return { ...fallback };
};

// These are original mission roles, never newly invented official characters.
// Until a mission supplies an exact identity, existing art is visibly marked
// as a provisional representation rather than relabelled as a canonical NPC.
const ROLE_PROFILES = [
  { match: /half-life|black mesa/i, role: { fr: 'Scientifique a evacuer', en: 'Scientist to evacuate' }, preferred: /kleiner|eli.vance|gordon/i },
  { match: /portal|aperture/i, role: { fr: 'Sujet de test a evacuer', en: 'Test subject to evacuate' }, preferred: /chell/i },
  { match: /stargate/i, role: { fr: 'Specialiste scientifique a evacuer', en: 'Scientific specialist to evacuate' }, preferred: /daniel.jackson|samantha.carter|carter/i },
  { match: /^halo$/i, role: { fr: 'Personnel civil a evacuer', en: 'Civilian personnel to evacuate' }, preferred: /halsey|lasky|johnson/i },
  { match: /star wars/i, role: { fr: 'Civil galactique a evacuer', en: 'Galactic civilian to evacuate' }, preferred: /leia|padme|luke/i },
  { match: /resident evil|silent hill|left.?4.?dead|walking dead|evil dead|dead space|the last of us|fallout/i, role: { fr: 'Survivant a evacuer', en: 'Survivor to evacuate' }, preferred: /claire|rebecca|jill|alyx|ellie/i },
  { match: /harry potter|discworld|elder scrolls|final fantasy|zelda|baldur/i, role: { fr: 'Voyageur a proteger', en: 'Traveller to protect' }, preferred: /hermione|aerith|yuna|zelda/i },
  { match: /nexus de convergence/i, role: { fr: 'Temoin de faille a evacuer', en: 'Breach witness to evacuate' }, preferred: /arca_mirelle/i }
];

export const resolveTacticsEscort = (stage = {}, roster = HEROES_DB, battlefieldEscort = {}) => {
  const rover = battlefieldEscort.id === 'helios_civilian_rover' && battlefieldEscort.universe === 'Helios 56';
  if (rover || (battlefieldEscort.id === LANTERN_SHIP_ID && battlefieldEscort.universe === LANTERN_SHIP_UNIVERSE)) {
    const { id, name, role, universe } = battlefieldEscort;
    return {
      id, name, role, universe,
      provisional: false, identitySource: 'mission', renderKind: rover ? 'civilian-rover' : 'lantern-ship',
      sourceHeroId: null, sourceHeroName: null, sourceUniverse: universe, spritePath: null,
      representation: rover ? { fr: 'Véhicule civil pressurisé.', en: 'Pressurized civilian vehicle.' }
        : { fr: 'Navire original de la mission.', en: 'Original mission vessel.' },
      spriteHero: { id, name: name.fr, universe, tacticsHeight: 1.4 }
    };
  }
  const authored = stage.escort && typeof stage.escort === 'object' ? stage.escort : battlefieldEscort;
  const universe = authored.universe || stage.universe || 'Nexus de Convergence';
  const profile = ROLE_PROFILES.find(entry => entry.match.test(universe));
  const role = localized(authored.role, profile?.role || { fr: 'Personne a evacuer', en: 'Person to evacuate' });
  const originalWitness = authored.id === KHIPU_WITNESS_ID && universe === KHIPU_WITNESS_ACTOR.universe;
  const explicitHero = roster.find(hero => hero.id === authored.heroId);
  const universeRoster = roster.filter(hero => hero.universe === universe);
  const spriteHero = (originalWitness ? KHIPU_WITNESS_ACTOR : explicitHero)
    || universeRoster.find(hero => profile?.preferred.test(`${hero.id} ${hero.name}`))
    || universeRoster[0]
    || roster.find(hero => hero.id === 'arca_mirelle')
    || HEROES_DB.find(hero => hero.id === 'arca_mirelle');
  const name = localized(authored.name, explicitHero ? { fr: explicitHero.name, en: explicitHero.name } : role);
  const provisional = !originalWitness && (!explicitHero || name.fr !== explicitHero.name || name.en !== explicitHero.name);
  const representation = originalWitness
    ? { fr: 'Personnage original de la mission.', en: 'Original mission character.' }
    : provisional
    ? {
        fr: `Representation provisoire : sprite de ${spriteHero.name} (${spriteHero.universe}).`,
        en: `Provisional representation: ${spriteHero.name} sprite (${spriteHero.universe}).`
      }
    : { fr: `Personnage designe par la mission : ${spriteHero.name}.`, en: `Mission-designated character: ${spriteHero.name}.` };
  return {
    id: authored.id || `escort:${stage.id || universe}`,
    universe,
    name,
    role,
    provisional,
    identitySource: originalWitness || explicitHero ? 'mission' : authored.name ? 'mission-role' : 'universe-role',
    sourceHeroId: spriteHero.id,
    sourceHeroName: spriteHero.name,
    sourceUniverse: spriteHero.universe,
    spritePath: getHeroSpriteSheetSrc(spriteHero, 'tactics'),
    representation,
    spriteHero
  };
};

export const getTacticsEscortBriefing = (stage = {}, lang = 'fr', battlefieldEscort) => {
  const identity = resolveTacticsEscort(stage, undefined, battlefieldEscort);
  const locale = lang === 'en' ? 'en' : 'fr';
  return `${identity.name[locale]} | ${identity.universe} | ${identity.role[locale]}. ${identity.representation[locale]}`;
};

export const getTacticsEscortPose = escort => {
  if (!escort?.extracted) return escort?.state || 'idle';
  if (['lantern-ship', 'civilian-rover'].includes(escort.identity?.renderKind)) return 'idle';
  const layout = getSpriteSheetLayout(getHeroSpriteSheetSrc(escort, 'tactics'));
  if (Number.isInteger(layout?.rowByState?.extract)) return 'extract';
  if (Number.isInteger(layout?.rowByState?.victory)) return 'victory';
  return 'idle';
};
