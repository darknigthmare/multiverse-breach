import { getWardrobeBoosterPool } from './wardrobeBoosterRewards.js';
import { indexBoosterOutfits } from './boosterProgress.js';
import { PERMANENT_OC_BOOSTERS, ORIGINAL_WORLD_BOOSTERS, getPortalBoosterArt } from './portalBoosterCatalog.js';

// Keep the expensive wardrobe lookup out of the title and untouched saves.
// The Journal counts rights owned, independently of wearable sprite coverage.
export function journalOutfits({ inventory = [], heroes, disabledHeroes, disabledEnemies,
  hiddenUniverses, completedStages, visit }) {
  const returning = visit?.outfitPackId;
  if (!returning && !inventory.some(id => typeof id === 'string' && id.startsWith('wardrobe-v1:'))) return null;
  const hidden = new Set(hiddenUniverses);
  const disabled = new Set(disabledHeroes);
  const visibleUniverses = [...new Set(heroes.filter(hero => hero.id !== 'player_anchor'
    && !hero.campaignExclusive && !disabled.has(hero.id) && !hidden.has(hero.universe))
    .map(hero => hero.universe))];
  const worlds = visibleUniverses.filter(name => name !== 'Nexus de Convergence' && getPortalBoosterArt(name));
  const multi = { id: 'multi', label: { fr: 'Booster Multivers', en: 'Multiverse Booster' } };
  const banners = [...PERMANENT_OC_BOOSTERS, ...worlds.map(name =>
    ORIGINAL_WORLD_BOOSTERS.find(pack => pack.universe === name) || { id: 'universe:' + name, universe: name })];
  if (worlds.length && completedStages.length >= 6) banners.push(multi);
  const pool = getWardrobeBoosterPool({ banner: multi, visibleUniverses, hiddenUniverses,
    disabledAssets: { heroes: disabledHeroes, enemies: disabledEnemies } });
  const index = indexBoosterOutfits(banners, pool, inventory);
  const started = [...index.values()].filter(entry => entry.progress.done && entry.progress.remaining);
  started.sort(({ progress: a }, { progress: b }) => b.done * a.total - a.done * b.total
    || a.remaining - b.remaining);
  const describe = row => row?.progress.total ? {
    id: row.banner.id, label: row.banner.label || row.banner.universe, progress: row.progress
  } : null;
  return { closest: describe(started[0]), visited: describe(index.get(returning)) };
}
