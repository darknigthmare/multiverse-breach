import test from 'node:test';
import assert from 'node:assert/strict';
import { SPRITE_PALETTES, tintSpritePixels, paletteSpriteImage, unlockedSpritePalette } from '../src/game/spritePalette.js';
import { applyPlayerAppearance } from '../src/game/wardrobe.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { HEROES_DB } from '../src/game/heroes.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { nexusOutfitFor } from '../src/game/nexusEditions.js';

const actors = [createPlayerHero(), ...HEROES_DB];
const actor = actors.find(h => h.id === 'arca_nova');
const [blue, red] = SPRITE_PALETTES;

test('all six level rewards are independent of costume ownership, the save and combat stats', () => {
  assert.deepEqual(SPRITE_PALETTES.map(p => p.level), [1,2,4,6,8,10]);
  assert.equal(new Set(SPRITE_PALETTES.map(p => p.id)).size, 6);
  assert.equal(new Set(actors.map(h => h.id)).size, 1912);
  for (const hero of actors) for (const variant of SPRITE_PALETTES) {
    const paletteId = variant.id, level = variant.level;
    const tinted = applyPlayerAppearance(hero, null, {}, { paletteId, level });
    assert.equal(tinted.spritePalette, variant);
    assert.equal(tinted.stats, hero.stats);
    assert.equal(tinted.simple, hero.simple);
    assert.equal(tinted.special, hero.special);
    assert.equal(applyPlayerAppearance(hero, null, {}, { paletteId, level: level-1 }), hero);
    assert.equal(applyPlayerAppearance(hero, null, {}, { paletteId, level, sourceLocked: true }), hero);
    assert.equal(hero.spritePalette, undefined);
  }
  assert.equal(unlockedSpritePalette('__proto__', 12), null);
  assert.equal(unlockedSpritePalette(red.id), null);
});

test('outfit, level colour and unrelated DLC selection survive save, restore and independent removal', () => {
  const outfit = nexusOutfitFor(actor);
  const old = { inventory: ['future'], heroSkins: { [actor.id]: outfit.id } };
  const migrated = sanitizeSaveCore(old);
  assert.equal(migrated.heroSkins[actor.id], outfit.id);
  assert.deepEqual(migrated.heroPalettes, {});
  const payload = { ...old, heroLevels: { [actor.id]: 2 }, heroPalettes: {
    [actor.id]: red.id, optional_character: 'future', bad: { fake: 1 }
  } };
  const save = sanitizeSaveCore(JSON.parse(JSON.stringify(payload)));
  assert.equal(save.heroPalettes.optional_character, 'future');
  assert.equal(save.heroPalettes.bad, null);
  const options = { inventory: save.inventory, level: save.heroLevels[actor.id], paletteId: save.heroPalettes[actor.id] };
  const both = applyPlayerAppearance(actor, save.heroSkins[actor.id], {}, options);
  assert.equal(both.nexusOutfitId, outfit.id);
  assert.equal(both.activeSkin.id, outfit.id);
  assert.equal(both.spritePalette.id, red.id);
  const plain = applyPlayerAppearance(actor, outfit.id, {}, { ...options, paletteId: null });
  assert.equal(plain.spritePalette, undefined);
  assert.equal(plain.nexusOutfitId, outfit.id);
  assert.equal(applyPlayerAppearance(actor, null, {}, options).spritePalette.id, red.id);
  assert.deepEqual(save.inventory, old.inventory);
});

test('a saved portal palette requires its own grant and the right identity, including in the former single slot', () => {
  const skin = { id: 'legacy', heroId: actor.id, universe: actor.universe, colors: red.colors };
  const catalog = { legacy: skin };
  const inventory = ['legacy'];
  assert.equal(applyPlayerAppearance(actor, 'legacy', catalog, { inventory }).spritePalette, skin);
  assert.equal(applyPlayerAppearance(actor, 'legacy', catalog, { inventory: [] }), actor);
  assert.equal(applyPlayerAppearance(actor, null, catalog, { inventory, paletteId: 'legacy' }).spritePalette, skin);
  const other = { ...actor, universe: 'wrong' };
  assert.equal(applyPlayerAppearance(other, 'legacy', catalog, { inventory }), other);
  const locked = { ...actor, sourceSceneId: 'locked' };
  assert.equal(applyPlayerAppearance(locked, 'legacy', catalog, { inventory }), locked);
});

test('armour treatment preserves visor, black outline, antialias coverage and transparent RGB', () => {
  const pixels = Uint8ClampedArray.from([77,98,33,255, 177,198,54,164, 251,164,21,255, 14,12,16,255, 96,111,63,0]);
  const outputs = new Set();
  for (const palette of SPRITE_PALETTES) {
    const out = pixels.slice();
    assert.equal(tintSpritePixels(out, palette.colors, 'Halo'), 2);
    for (let i=3;i<out.length;i+=4) assert.equal(out[i], pixels[i]);
    assert.deepEqual(out.slice(8),pixels.slice(8));
    assert.ok(out[4]+out[5]+out[6] > out[0]+out[1]+out[2]);
    outputs.add(out.join(','));
  }
  assert.equal(outputs.size, 6);
});

test('cache never changes the original image, follows palette switches, guards unreadable images and protected scenes', () => {
  let reads = 0;
  const image = { width: 1, height: 1, ownerDocument: { createElement: () => ({
    getContext: () => ({
      drawImage() {},
      getImageData() { reads++; return { data: Uint8ClampedArray.from([45,99,36,255]) }; },
      putImageData() {}
    })
  }) } };
  const hero = { ...actor, spritePalette: blue };
  assert.equal(paletteSpriteImage(image, actor), image);
  const a = paletteSpriteImage(image,hero);
  assert.notEqual(a,image);
  assert.equal(paletteSpriteImage(image,hero),a);
  assert.equal(reads,1);
  assert.notEqual(paletteSpriteImage(image,{ ...hero, spritePalette: red }),a);
  assert.equal(reads,2);
  assert.equal(paletteSpriteImage(image,{ ...hero, sourceLocked: true }),image);
  const unreadable = { width: 1,height: 1,ownerDocument: { createElement() { throw new Error('restricted'); } } };
  assert.equal(paletteSpriteImage(unreadable,hero),unreadable);
});
