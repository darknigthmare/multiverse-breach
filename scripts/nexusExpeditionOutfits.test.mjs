import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import manifest from '../src/game/originalUniversesManifest.json' with { type: 'json' };
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { NEXUS_EXPEDITION_OUTFITS } from '../src/game/nexusExpeditionOutfits.js';
import { availableNexusEditions, nexusOutfitFor, resolveNexusOutfit } from '../src/game/nexusEditions.js';
import { wardrobeSelectionStatus, applyActorAppearance } from '../src/game/wardrobe.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';

const actors = new Map(HEROES_DB.map(actor => [actor.id, actor]));
const asset = path => readFile(new URL('../public' + path, import.meta.url));

test('all 60 campaign heroes have a fitted outfit, including the existing illustrated edition', () => {
  const heroes = manifest.universes.flatMap(world => world.heroes);
  const ids = new Set();
  for (const { id } of heroes) {
    const actor = actors.get(id);
    const item = nexusOutfitFor(actor);
    assert.equal(item.heroId, id);
    assert.equal(item.universe, actor.universe);
    assert.equal(item.heroName, actor.name);
    assert.equal(item.equippable, true);
    assert.equal(resolveNexusOutfit({ ...actor, universe: 'other' }, item.id), null);
    assert.equal(resolveNexusOutfit({ ...actor, id: 'lookalike' }, item.id), null);
    assert.equal(wardrobeSelectionStatus(actor, item.id), 'GENERATED_STATIC_COSTUME');
    const save = sanitizeSaveCore({ heroSkins: { [id]: item.id } });
    const active = applyActorAppearance(actor, save.heroSkins[id]);
    assert.equal(active.nexusOutfitId, item.id);
    assert.equal(active.stats, actor.stats);
    assert.equal(active.special, actor.special);
    assert.equal(applyActorAppearance(actor, item.id, {}, { sourceLocked: true }), actor);
    assert.equal(getHeroSpriteSheetSources(active, 'nexus', { layered: true })[0], item.src);
    if (item.fieldPose) {
      for (const context of ['rpg', 'collection', 'melee']) {
        assert.deepEqual(getHeroSpriteSheetSources(active, context), getHeroSpriteSheetSources(actor, context));
      }
    }
    assert.notEqual(item.name.fr, item.name.en);
    if (id === 'seraphine_meridius') assert.ok(availableNexusEditions().includes(item));
    else assert.ok(NEXUS_EXPEDITION_OUTFITS.includes(item));
    ids.add(item.id);
  }
  assert.equal(ids.size, 60);
  assert.equal(NEXUS_EXPEDITION_OUTFITS.length, 59);
});

test('garments have unique contours, fit the original body and preserve foot position', async () => {
  const silhouettes = new Set();
  for (const item of NEXUS_EXPEDITION_OUTFITS) {
    const { heroId: id, universe } = item;
    const [src] = getHeroSpriteSheetSources({ id, universe }, 'nexus');
    assert.equal(src, getHeroSpriteSheetSources(actors.get(id), 'nexus')[0]);
    const body = sharp(await asset(src));
    const { width, height } = await body.metadata();
    assert.deepEqual([width, height], [1024, 1024], id);
    const pose = await body.extract({ left: 0, top: 0, width: 256, height: 256 }).extractChannel('alpha').raw().toBuffer();
    const garment = await asset(item.src);
    assert.doesNotMatch(garment.toString(), /script|href|foreignObject|url\(/i);
    const mask = await sharp(garment).extractChannel('alpha').raw().toBuffer();
    assert.equal(mask.length, pose.length, id);
    let coverage = 0, overlap = 0;
    for (let i = 0; i < mask.length; i++) if (mask[i] > 90) {
      coverage++;
      if (pose[i] > 90) overlap++;
    }
    assert.ok(coverage > 1100, id + ' ' + coverage);
    assert.ok(overlap / coverage > .5, id + ' ' + overlap / coverage);
    const { baseline, fieldOutfit } = getSpriteSheetLayout(item.src);
    assert.equal(fieldOutfit, item);
    assert.equal(Math.floor(pose.findLastIndex(value => value > 90) / 256), baseline, id);
    assert.ok(mask.findLastIndex(value => value > 90) < baseline * 256);
    silhouettes.add(createHash('sha256').update(mask).digest('hex'));
  }
  assert.equal(silhouettes.size, 59);
});
