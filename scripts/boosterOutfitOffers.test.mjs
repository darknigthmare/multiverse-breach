import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { journalOutfits } from '../src/game/traceOutfits.js';
import { PERMANENT_OC_BOOSTERS, ORIGINAL_WORLD_BOOSTERS, getPortalBoosterArt } from '../src/game/portalBoosterCatalog.js';
import { getWardrobeBoosterPool, getWardrobeUnlockCatalogue, drawWardrobeBoosterBonus } from '../src/game/wardrobeBoosterRewards.js';
import { boosterRarityRates, indexBoosterOutfits, outfitAlternatives, orderBoosterGroups } from '../src/game/boosterProgress.js';

const visibleUniverses = [...new Set(HEROES_DB.filter(hero => !hero.campaignExclusive).map(hero => hero.universe))];
const multi = { id: 'multi' };
const banners = [
  ...PERMANENT_OC_BOOSTERS,
  ...visibleUniverses.filter(name => name !== 'Nexus de Convergence' && getPortalBoosterArt(name))
    .map(universe => ORIGINAL_WORLD_BOOSTERS.find(pack => pack.universe === universe)
      || { id: `universe:${universe}`, universe }),
  multi
];
const poolFor = (banner, options = {}) => getWardrobeBoosterPool({ banner, visibleUniverses, ...options });
const all = poolFor(multi);
const emptyInventory = indexBoosterOutfits(banners, all, []);

test('Journal targets the closest started pack, rechecks reserve and retains a completed return receipt', () => {
  const chapter = PERMANENT_OC_BOOSTERS[0];
  const pool = poolFor(chapter);
  const save = { heroes: HEROES_DB, completedStages: [], inventory: ['future-unrelated'] };
  assert.equal(journalOutfits(save), null);
  save.inventory.push(...pool.slice(1).map(entry => entry.id));
  const { closest } = journalOutfits(save);
  assert.equal(closest.id, chapter.id);
  assert.deepEqual(closest.progress, { done: 7, total: 8, percent: 87.5, remaining: 1 });
  save.visit = { outfitPackId: closest.id };
  save.inventory.push(pool[0].id, pool[0].id);
  assert.equal(journalOutfits(save).visited.progress.percent, 100);
  assert.notEqual(journalOutfits(save).closest?.id, closest.id);
  assert.deepEqual(journalOutfits({ ...save, hiddenUniverses: [chapter.universe] }),
    { closest: null, visited: null });
  const broad = { ...save, visit: { outfitPackId: 'multi' } };
  assert.equal(journalOutfits(broad).visited, null);
  broad.completedStages = [1, 2, 3, 4, 5, 6];
  assert.equal(journalOutfits(broad).visited.progress.done, pool.length);
  const withoutEnemies = journalOutfits({ ...broad, disabledEnemies: [all.find(row => row.actorKind === 'enemy').actorId] });
  assert.ok(withoutEnemies.visited.progress.total < all.length);
});

test('all offer previews match the canonical draw pools, including original worlds and overlapping OC casts', () => {
  assert.equal(emptyInventory.size, 530);
  assert.equal(all.length, getWardrobeUnlockCatalogue().length);
  assert.equal(all.filter(row => row.routes.length === 1).length, 136);
  for (const { banner, pool, progress } of emptyInventory.values()) {
    const expected = poolFor(banner);
    assert.ok(expected.length > 0, banner.id);
    assert.equal(progress.remaining, expected.length, banner.id);
    assert.ok(expected.every((row, i) => row === pool[i]), banner.id);
  }
});

test('one last missing OC outfit is guaranteed only in the matching chapter and marks all routes complete after grant', () => {
  const chapter = PERMANENT_OC_BOOSTERS[0];
  const pool = poolFor(chapter);
  const target = pool.find(row => row.actorId === 'arca_bastion');
  const inventory = pool.filter(row => row !== target).map(row => row.id);
  const index = indexBoosterOutfits(banners, all, inventory);
  const available = new Set(PERMANENT_OC_BOOSTERS.map(pack => pack.id));
  const options = outfitAlternatives(target, multi.id, index, available);
  assert.deepEqual(options.map(row => row.progress.remaining), [1, 5, 17]);
  assert.equal(options[0].progress.percent, 87.5);
  assert.equal(drawWardrobeBoosterBonus({ pool, inventory, rng: () => .99 }), target);
  const after = indexBoosterOutfits(banners, all, [...inventory, target.id, target.id, 'foreign']);
  assert.equal(after.get(chapter.id).progress.percent, 100);
  for (const id of target.routes) assert.equal(after.get(id).progress.remaining, index.get(id).progress.remaining - 1);
});

test('locked Multiverse and disabled actors cannot appear as routes. Off-rotation preview keeps a permitted alternative', () => {
  const universe = 'Aevum Fracture';
  const exact = banners.find(b => b.universe === universe);
  const target = poolFor(exact).find(row => row.actorId === 'elise_varenne');
  const available = new Set([multi.id]);
  const locked = indexBoosterOutfits(banners.filter(pack => pack !== multi), all, []);
  assert.deepEqual(outfitAlternatives(target, exact.id, locked, available), []);
  const [offer] = outfitAlternatives(target, exact.id, emptyInventory, available);
  assert.equal(offer.banner, multi);
  assert.equal(offer.progress.remaining, all.length);
  const regulated = indexBoosterOutfits(banners, poolFor(multi, {
    disabledAssets: { heroes: ['elise_varenne'] }, hiddenUniverses: ['Alien']
  }), []);
  assert.deepEqual(outfitAlternatives(target, exact.id, regulated, available), []);
  assert.ok(!regulated.get(multi.id).pool.some(row => row.actorId === 'elise_varenne' || row.universe === 'Alien'));
});

test('filters distinguish completed cards from completed outfits and rank the nearest wardrobe first', () => {
  const rows = new Map([
    [1, { done: 5, total: 5, remaining: 0, outfits: { done: 3, total: 6, remaining: 3 } }],
    [2, { done: 5, total: 5, remaining: 0, outfits: { done: 8, total: 8, remaining: 0 } }],
    [3, { done: 0, total: 9, remaining: 9, outfits: { done: 7, total: 8, remaining: 1 } }]
  ]);
  const groups = [{ banners: [...rows.keys()].map(id => ({ id })) }];
  const ids = key => orderBoosterGroups(groups, rows, key)[0].banners.map(pack => pack.id);
  assert.deepEqual(ids('complete'), [1, 2]);
  assert.deepEqual(ids('finished'), [2]);
  assert.deepEqual(ids('outfits'), [3, 1]);
});

test('absent rarities have no probability and existing weights normalize once across distinct cards', () => {
  const common = { id: 'a', rarity: { id: 'common', weight: 58 } };
  const rare = { id: 'b', rarity: { id: 'rare', weight: 28 } };
  const rates = boosterRarityRates([common, common, rare]);
  assert.equal(rates.get('common'), 58 / 86);
  assert.equal(rates.get('rare'), 28 / 86);
  assert.equal(rates.has('anomaly'), false);
  assert.equal(boosterRarityRates([rare]).get('rare'), 1);
});
