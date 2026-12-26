// Exercise the actual body renderer without loading any rejected texture.
// Inspect filled rectangles so optional floor shards cannot pass this check.
import assert from 'node:assert/strict';
import { drawPixelSprite } from '../src/game/renderer.js';
import { applyPlayerAppearance } from '../src/game/wardrobe.js';
import { getQuarantinedCanonSprite } from '../src/game/runtimeSpriteQuarantine.js';
import { nexusStandIn } from '../src/game/nexusStandIns.js';
import { SPRITE_PALETTES } from '../src/game/spritePalette.js';

export const standInPoses = ['idle','run','jump','attack','special','defense','hit','dead'];

export function standInFrame(actor, context, tick = 0) {
  const tiles = [], labels = [];
  const ctx = new Proxy({
    fillRect(...rect) { tiles.push([this.fillStyle, ...rect]); },
    fillText(label) { labels.push(label); },
    drawImage() { assert.fail('Unexpected bitmap for ' + actor.id); }
  }, { get: (obj, key) => obj[key] ?? (() => {}) });
  drawPixelSprite(ctx, 48, 72, actor, tick, 1, 72, context);
  assert.deepEqual(labels, ['ART PENDING']);
  assert.ok(tiles.length, actor.id);
  return tiles;
}

export function checkPaletteFallback(hero, contexts, personal, catalog) {
  const quarantine = getQuarantinedCanonSprite(hero);
  assert.ok(quarantine, hero.id);
  const suit = nexusStandIn(quarantine);
  assert.ok(suit, 'Missing Nexus stand-in for ' + hero.id);
  for (const context of contexts) {
    const original = standInFrame(hero, context);
    const poses = standInPoses.map(state => JSON.stringify(standInFrame({ ...hero, state }, context)));
    assert.equal(new Set(poses).size, standInPoses.length, hero.id + '/' + context + ' duplicate posture');
    const variants = new Set([JSON.stringify(original)]);
    for (const skin of [...SPRITE_PALETTES, ...personal]) {
      const actor = applyPlayerAppearance(hero, null, catalog, {
        level: skin.level, inventory: [skin.id], paletteId: skin.id
      });
      const painted = standInFrame(actor, context);
      const note = [hero.id, context, skin.id].join('/');
      assert.deepEqual(painted.map(t => t.slice(1)), original.map(t => t.slice(1)), note);
      assert.ok(painted.some(([c]) => c === skin.colors.primaryColor), note);
      assert.ok(painted.some(([c]) => c === skin.colors.secondaryColor), note);
      assert.notDeepEqual(painted, original, note);
      if (SPRITE_PALETTES.includes(skin)) variants.add(JSON.stringify(painted));
    }
    assert.equal(variants.size, SPRITE_PALETTES.length + 1, hero.id);
  }
  return suit;
}
