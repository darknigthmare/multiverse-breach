import test from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { BEACON_ORIGIN, beaconColors, SPRITE_PALETTES } from '../src/game/spritePalette.js';

register('./sourceSceneTestLoader.mjs', import.meta.url);

const { checkPaletteFallback } = await import('./paletteFallbackAudit.mjs');
const { HEROES_DB } = await import('../src/game/heroes.js');
const { getHeroSpriteSheetSources } = await import('../src/game/spriteAssets.js');
const { SKIN_CATALOG } = await import('../src/game/narrativeSystems.js');

test('only a valid two-tone choice outside locked scenes can colour a beacon', () => {
  const spritePalette = SPRITE_PALETTES[0];
  assert.equal(beaconColors({ spritePalette }), spritePalette.colors);
  assert.equal(beaconColors({ spritePalette, sourceLocked: true }), BEACON_ORIGIN);
  assert.equal(beaconColors({ spritePalette, sourceSceneId: 'original' }), BEACON_ORIGIN);
  for (const primaryColor of ['#fd5', 'none', '#ffffff00', undefined]) {
    const colors = { ...spritePalette.colors, primaryColor };
    assert.equal(beaconColors({ spritePalette: { colors } }), BEACON_ORIGIN);
  }
});

test('every withheld body uses distinct material colours in all four render paths without requesting a bitmap', () => {
  const contexts = ['nexus', 'rpg', 'melee', 'tactics'];
  const rewards = Object.groupBy(Object.values(SKIN_CATALOG), skin => skin.heroId);
  const routes = { beacons: 0, procedural: 0 };
  for (const hero of HEROES_DB) {
    if (getHeroSpriteSheetSources(hero, 'nexus').length) continue;
    for (const mode of contexts) assert.deepEqual(getHeroSpriteSheetSources(hero, mode), []);
    assert.ok(rewards[hero.id]?.length, hero.id);
    routes[checkPaletteFallback(hero, contexts, rewards[hero.id], SKIN_CATALOG)]++;
  }
  assert.deepEqual(routes, { beacons: 16, procedural: 3 });
});
