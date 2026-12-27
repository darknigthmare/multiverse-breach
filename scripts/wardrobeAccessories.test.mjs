import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { wardrobeAccessories, applyPlayerAppearance, wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { drawNexusGear, readNexusGear, writeNexusGear } from '../src/game/wardrobeAccessories.js';
import { drawWardrobeBoosterBonus, getWardrobeUnlockCatalogue } from '../src/game/wardrobeBoosterRewards.js';
import { NEXUS_WATCH } from '../src/game/nexusWatch.js';
import { NEXUS_VISITS, NEXUS_MIDNIGHT, nexusOutfitFor, nexusOutfitsFor, resolveNexusOutfit } from '../src/game/nexusEditions.js';
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';

const actors = [createPlayerHero(), ...HEROES_DB];
const actor = id => actors.find(hero => hero.id === id);
const neris = actor('neris_vale');
const [free, cross, , expedition] = wardrobeAccessories(neris);
const outfit = NEXUS_WATCH[0].id;

test('each hero gets two starter pairs and every hero right unlocks one pair for its own wearer', () => {
  const rights = new Set(getWardrobeUnlockCatalogue().filter(row => row.actorKind === 'hero').map(row => row.id));
  assert.equal(actors.length, 1912);
  assert.equal(rights.size, 8053);
  for (const hero of actors) {
    const choices = wardrobeAccessories(hero);
    assert.deepEqual(choices.filter(x => x.unlocked).map(x => x.key), ['nexus', 'cross']);
    assert.equal(new Set(choices.map(x => x.id)).size, choices.length);
    for (const item of choices) {
      assert.equal(item.actorId, hero.id);
      if (item.right) assert.ok(rights.delete(item.right), item.right);
      assert.equal(item.mark.length, 5);
    }
  }
  assert.equal(rights.size, 0);
});

test('one additional right, two separate slots and a palette survive load, replacement and removal', () => {
  const pool = getWardrobeUnlockCatalogue().filter(item => item.id === expedition.right);
  const bonus = drawWardrobeBoosterBonus({ pool, inventory: [], rng: () => 0 });
  assert.equal(bonus.id, expedition.right);
  const inventory = Object.freeze(['relic', bonus.id, 'relic']);
  const gear = { outfit, beacon: expedition.id, wake: cross.id };
  const id = writeNexusGear(neris, gear);
  const save = sanitizeSaveCore(JSON.parse(JSON.stringify({
    heroSkins: { [neris.id]: id }, heroPalettes: { [neris.id]: SPRITE_PALETTES[0].id }, inventory
  })));
  const saved = save.heroSkins[neris.id];
  assert.deepEqual(readNexusGear(neris, saved), gear);
  const active = applyPlayerAppearance(neris, saved, {}, {
    inventory: save.inventory, level: 99, paletteId: save.heroPalettes[neris.id]
  });
  assert.equal(active.nexusOutfitId, outfit);
  assert.equal(active.nexusGear.beacon.id, expedition.id);
  assert.equal(active.nexusGear.wake.id, cross.id);
  assert.equal(active.spritePalette.id, SPRITE_PALETTES[0].id);
  assert.equal(active.stats, neris.stats);
  assert.equal(active.special, neris.special);
  assert.equal(wardrobeSelectionStatus(neris, id, inventory), 'GENERATED_STATIC_COSTUME');
  const base = nexusOutfitFor(neris).id;
  const replaced = writeNexusGear(neris, { ...gear, outfit: base, wake: null });
  const result = applyPlayerAppearance(neris, replaced, {}, { inventory });
  assert.equal(result.nexusGear.wake, undefined);
  assert.equal(result.nexusGear.beacon.id, expedition.id);
  assert.equal(result.nexusOutfitId, base);
  assert.equal(writeNexusGear(neris, { outfit: base }), base);
  assert.equal(writeNexusGear(neris, {}), null);
  assert.equal(drawWardrobeBoosterBonus({ pool, inventory }), null);
  assert.deepEqual(save.inventory, inventory);
});

test('missing rights, another universe, nesting and legacy palettes cannot grant an accessory or skin', () => {
  const id = writeNexusGear(neris, { outfit, beacon: expedition.id, wake: free.id });
  const partial = applyPlayerAppearance(neris, id, {});
  assert.equal(partial.nexusGear.beacon, undefined);
  assert.equal(partial.nexusGear.wake.id, free.id);
  for (const other of [actor('sio_lume'), { ...neris, universe: 'wrong' },
    { ...neris, sourceSceneId: 'native' }, { ...neris, sourceLocked: true }]) {
    assert.equal(applyPlayerAppearance(other, id, {}, { inventory: [expedition.right] }), other);
  }
  for (const bad of [writeNexusGear(neris, { outfit: id, beacon: free.id }), 'nexus-gear-v1:{',
    'nexus-gear-v1:[]', writeNexusGear(neris, { beacon: expedition.id }),
    writeNexusGear(neris, { beacon: wardrobeAccessories(actor('sio_lume'))[0].id })]) {
    assert.equal(applyPlayerAppearance(neris, bad, {}), neris);
  }
  const forgery = writeNexusGear(neris, { outfit: 'legacy', wake: free.id });
  assert.equal(applyPlayerAppearance(neris, forgery, { legacy: { colors: { color: '#ffffff' } } }).spritePalette, undefined);
});

test('different stamps paint isolated layers, grounded only when alive and on foot', () => {
  const sample = wardrobeAccessories(actors.find(h => wardrobeAccessories(h).length > 6));
  const draw = (beacon, wake, state = 'idle', patch = {}, time = 15) => {
    const marks = [];
    let depth = 0;
    const ctx = { save(){ depth++; }, restore(){ depth--; }, scale(){}, translate(){},
      fillRect(...rect){ marks.push([this.fillStyle, ...rect]); } };
    const nexusGear = { actorId: neris.id, universe: neris.universe, beacon, wake };
    drawNexusGear(ctx, 22, 33, { ...neris, state, nexusGear, ...patch }, time, -1, 100);
    assert.equal(depth, 0);
    return marks;
  };
  const beacons = new Set(), wakes = new Set();
  for (const choice of sample.slice(0, 7)) {
    const a = draw(choice, null), b = draw(null, choice);
    assert.ok(a.length > 10 && b.length > 0);
    beacons.add(JSON.stringify(a));
    wakes.add(JSON.stringify(b));
    assert.deepEqual(draw(choice, choice), [...b, ...a]);
    assert.deepEqual(draw(choice, choice, 'jump'), a);
    assert.deepEqual(draw(choice, choice, 'fall'), a);
    assert.deepEqual(draw(choice, choice, 'dead'), []);
    assert.deepEqual(draw(choice, choice, 'idle', { sourceLocked: true }), []);
    assert.deepEqual(draw(choice, choice, 'idle', { id: 'mismatch' }), []);
  }
  assert.equal(beacons.size, 7);
  assert.equal(wakes.size, 7);
  assert.notDeepEqual(draw(free, free), draw(free, free, 'idle', {}, 89));
});

test('all Watch bodies have distinct silhouettes and preserve the original outfit, baseline and source locks', async () => {
  const masks = new Set();
  for (const item of NEXUS_WATCH) {
    const hero = actor(item.heroId);
    const original = nexusOutfitFor(hero);
    assert.deepEqual(nexusOutfitsFor(hero), [original, item, NEXUS_VISITS.find(v=>v.heroId===hero.id), NEXUS_MIDNIGHT.find(v=>v.heroId===hero.id)]);
    assert.equal(resolveNexusOutfit(hero, original.id), original);
    assert.equal(resolveNexusOutfit({ ...hero, universe: 'wrong' }, item.id), null);
    const equipped = applyPlayerAppearance(hero, item.id, {});
    for (const mode of ['nexus', 'melee', 'auto']) {
      assert.equal(getHeroSpriteSheetSources(equipped, mode)[0], item.src);
    }
    assert.equal(applyPlayerAppearance(hero, item.id, {}, { sourceLocked: true }), hero);
    for (const entry of [original, item]) {
      const raw = await readFile(new URL('../public' + entry.src, import.meta.url));
      assert.doesNotMatch(raw.toString(), /<(?:image|script|foreignObject|use)\b|\bhref=|url\(/i);
      const { info, data } = await sharp(raw).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
      const mask = data.map(a => Number(a > 90));
      assert.deepEqual([info.width, info.height], [240, 300]);
      assert.equal(Math.floor(mask.lastIndexOf(1) / info.width), getSpriteSheetLayout(entry.src).baseline);
      for (let i = 0; i < mask.length; i += info.width) assert.equal(mask[i] + mask[i + info.width - 1], 0);
      masks.add(mask.toString('base64'));
    }
  }
  assert.equal(masks.size, 6);
});
