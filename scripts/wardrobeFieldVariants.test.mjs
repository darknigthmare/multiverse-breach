import test from 'node:test';
import assert from 'node:assert/strict';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { getWardrobeUnlockCatalogue, drawWardrobeBoosterBonus, grantWardrobeBoosterBonus, getWardrobeBoosterPool } from '../src/game/wardrobeBoosterRewards.js';
import { applyActorAppearance, ownedFieldVariant, wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { fieldTailoring, drawFieldTailoring } from '../src/game/fieldTailoring.js';
import { getHeroSpriteSheetSources } from '../src/game/spriteAssets.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';

const actors = [createPlayerHero({ name: 'Yara' }), ...HEROES_DB];
const wearers = new Map(actors.map(hero => [hero.id, hero]));
const costumes = getWardrobeUnlockCatalogue().filter(row => row.fieldVersion);

test('four tailored field versions for each of the 81 original subjects, independent of title art approval', () => {
  assert.equal(costumes.length, 324);
  assert.equal(new Set(costumes.map(row => row.universe)).size, 24);
  const keys = new Map();
  for (const right of costumes) {
    assert.equal(right.artApproved, false);
    assert.equal(right.actorKind, 'hero');
    const hero = wearers.get(right.actorId);
    const inventory = [right.id];
    const variant = ownedFieldVariant(hero, right.id, inventory);
    const details = fieldTailoring(variant.base, variant.key);
    if (!keys.has(hero.id)) keys.set(hero.id, new Set());
    keys.get(hero.id).add(variant.key);
    assert.equal(details.heroId, hero.id);
    assert.ok(details.layers.length >= 5);
    assert.ok(details.matrix.every(Number.isFinite));
    const dressed = applyActorAppearance(hero, right.id, {}, { inventory });
    assert.equal(wardrobeSelectionStatus(hero, right.id, inventory), 'FIELD_VARIANT');
    assert.equal(dressed.activeSkin.id, right.id);
    assert.equal(dressed.fieldCollection, variant.key);
    assert.equal(dressed.stats, hero.stats);
    assert.equal(dressed.special, hero.special);
    assert.equal(getHeroSpriteSheetSources(dressed, 'auto', { layered: true })[0], variant.base.src);
    assert.deepEqual(inventory, [right.id]);
    assert.equal(applyActorAppearance(hero, right.id, {}, { inventory: [] }), hero);
    assert.equal(applyActorAppearance(hero, right.id, {}, { inventory, sourceLocked: true }), hero);
    assert.equal(ownedFieldVariant({ ...hero, universe: 'wrong' }, right.id, inventory), null);
    assert.equal(ownedFieldVariant({ ...hero, id: 'foreign' }, right.id, inventory), null);
    assert.equal(ownedFieldVariant(hero, right.id, right.id), null);
    assert.doesNotThrow(() => drawFieldTailoring(null, dressed, { ...variant.base, heroId: 'foreign' }, 0, 0, 200, 200));
  }
  assert.equal(keys.size, 81);
  for (const collections of keys.values()) assert.equal(collections.size, 4);
});

test('draw, grant, equip, save, restore, remove the right and return to the original sprite', () => {
  const who = wearers.get('arca_nova');
  const pool = getWardrobeBoosterPool({ banner: { id: 'multi' }, visibleUniverses: [who.universe] });
  const i = pool.findIndex(entry => entry.fieldVersion && entry.actorId === who.id);
  const award = drawWardrobeBoosterBonus({ pool, rng: () => (i + .5) / pool.length });
  const inventory = grantWardrobeBoosterBonus(['future-id'], award, pool);
  assert.equal(grantWardrobeBoosterBonus(inventory, award, pool), inventory);
  const source = { inventory, unlockedHeroes: [who.id], activeTeam: [who.id], heroSkins: { [who.id]: award.id } };
  const save = sanitizeSaveCore(JSON.parse(JSON.stringify(source)), { knownHeroIds: [...wearers.keys()] });
  const id = save.heroSkins[who.id];
  assert.equal(id, award.id);
  assert.equal(applyActorAppearance(who, id, {}, save).activeSkin.kind, 'field-variant');
  assert.equal(applyActorAppearance(who, id, {}, { inventory: ['future-id'] }), who);
  assert.equal(applyActorAppearance(who, 'default', {}, save), who);
  assert.ok(save.inventory.includes('future-id'));
});
