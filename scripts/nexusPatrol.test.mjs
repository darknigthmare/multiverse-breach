import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { applyPlayerAppearance } from '../src/game/wardrobe.js';
import { NEXUS_WATCH } from '../src/game/nexusWatch.js';
import { NEXUS_PATROL, NEXUS_VISITS, NEXUS_MIDNIGHT, nexusOutfitFor, nexusOutfitsFor, resolveNexusOutfit } from '../src/game/nexusEditions.js';
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { patrolPose, patrolSvg } from '../src/game/nexusPatrolArt.js';
import { patrolFrame } from '../src/game/nexusPatrolFrames.js';

const outfits = [...NEXUS_WATCH, ...NEXUS_PATROL];

test('81 second Nexus outfits retain the original bodies, identities and gameplay', () => {
  const actors = [createPlayerHero(), ...HEROES_DB];
  assert.equal(NEXUS_PATROL.length, 78);
  assert.equal(new Set(outfits.map(item => item.heroId)).size, 81);
  for (const item of outfits) {
    const hero = actors.find(actor => actor.id === item.heroId);
    const original = nexusOutfitFor(hero);
    assert.deepEqual(nexusOutfitsFor(hero), [original, item, NEXUS_VISITS.find(v=>v.heroId===hero.id), NEXUS_MIDNIGHT.find(v=>v.heroId===hero.id)]);
    assert.equal(resolveNexusOutfit(hero, original.id), original);
    assert.equal(resolveNexusOutfit({ ...hero, universe: 'wrong' }, item.id), null);
    const dressed = applyPlayerAppearance(hero, item.id, {});
    assert.equal(dressed.stats, hero.stats);
    assert.equal(dressed.special, hero.special);
    assert.equal(dressed.nexusOutfitId, item.id);
    for (const context of ['nexus', 'melee', 'auto']) {
      assert.equal(getHeroSpriteSheetSources(dressed, context)[0], item.src);
    }
    assert.equal(applyPlayerAppearance(hero, item.id, {}, { sourceLocked: true }), hero);
    assert.equal(patrolFrame(item, dressed, 0, 'fallback'), 'fallback');
  }
});

test('each second body has its own silhouette, transparent sides and a registered contact point', async () => {
  const masks = new Set();
  for (const item of outfits) {
    const raw = await readFile(new URL('../public' + item.src, import.meta.url));
    if (!item.patrol.marine) assert.equal(raw.toString(), patrolSvg(item.patrol, 0, 0));
    const { info, data } = await sharp(raw).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
    const mask = data.map(a => Number(a > 90));
    assert.deepEqual([info.width, info.height], [240, 300]);
    assert.equal(Math.floor(mask.lastIndexOf(1) / info.width), getSpriteSheetLayout(item.src).baseline);
    for (let i=0; i<mask.length; i+=info.width) assert.equal(mask[i] + mask[i+info.width-1], 0);
    masks.add(mask.toString('base64'));
  }
  assert.equal(masks.size, 81);
});

test('the 8 rows have articulated frames, readable timing and a stable defeated pose', () => {
  const states = ['idle','run','attack','defense','special','hit','jump','dead'];
  states.forEach((state,row) => {
    assert.equal(patrolPose(state, 0).row, row);
    assert.equal(patrolPose(state, 0).frame, row === 7 ? 5 : 0);
    for (const { patrol, heroId } of outfits) {
      const poses = new Set(Array.from({ length: 6 }, (_, col) => patrolSvg(patrol, row, col)));
      assert.ok(poses.size >= 3, heroId + ' · ' + state);
    }
  });
  assert.deepEqual(patrolPose('run', 5), {row:1, frame:1});
  assert.deepEqual(patrolPose('run', 30), {row:1, frame:0});
  assert.deepEqual(patrolPose('dead', 500), {row:7, frame:5});
});
