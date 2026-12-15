import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { HEROES_DB } from '../src/game/heroes.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { drawFieldOutfitAccent } from '../src/game/nexusFieldAccents.js';
import { availableNexusEditions, NEXUS_FIELD_OUTFITS, nexusOutfitFor, resolveNexusOutfit } from '../src/game/nexusEditions.js';
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { applyActorAppearance, getOriginalCostumes, wardrobeSelectionStatus } from '../src/game/wardrobe.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';

const nexus = [createPlayerHero({ name: 'Ori' }), ...HEROES_DB.filter(hero => hero.universe === 'Nexus de Convergence')];

test('every Nexus hero has a distinct outfit, only illustrated editions enter title rotation', () => {
  const outfits = nexus.map(nexusOutfitFor);
  assert.equal(new Set(outfits.map(outfit => outfit.id)).size, nexus.length);
  assert.equal(NEXUS_FIELD_OUTFITS.length, 10);
  for (const item of NEXUS_FIELD_OUTFITS) {
    assert.ok(outfits.includes(item));
    assert.equal(item.scene, undefined);
    assert.ok(!availableNexusEditions().includes(item));
    assert.notEqual(item.name.fr, item.name.en);
    assert.notEqual(item.story.fr, item.story.en);
  }
});

for (const item of NEXUS_FIELD_OUTFITS) {
  test(item.key + ' keeps the exact wearer, saved choice, abilities, fallback and scene locks', () => {
    const actor = nexus.find(hero => hero.id === item.heroId);
    const save = sanitizeSaveCore({ heroSkins: { [actor.id]: item.id } });
    assert.equal(save.heroSkins[actor.id], item.id);
    assert.deepEqual(save.unlockedHeroes, sanitizeSaveCore({}).unlockedHeroes);
    assert.equal(resolveNexusOutfit({ ...actor, universe: 'other' }, item.id), null);
    assert.equal(resolveNexusOutfit({ ...actor, id: 'lookalike' }, item.id), null);
    assert.equal(wardrobeSelectionStatus(actor, item.id), 'GENERATED_STATIC_COSTUME');
    assert.equal(applyActorAppearance(actor, item.id, {}, { sourceLocked: true }), actor);
    assert.equal(applyActorAppearance(actor, item.id + '-forged'), actor);
    const equipped = applyActorAppearance(actor, save.heroSkins[actor.id]);
    assert.equal(equipped.name, actor.name);
    assert.equal(equipped.stats, actor.stats);
    assert.equal(equipped.special, actor.special);
    assert.equal(equipped.activeSkin.canonical, false);
    for (const context of ['auto', 'nexus', 'melee']) {
      const base = getHeroSpriteSheetSources(actor, context);
      assert.ok(base.length);
      assert.deepEqual(getHeroSpriteSheetSources(equipped, context), [item.src, ...base]);
    }
    for (const concept of getOriginalCostumes(actor)) {
      assert.equal(wardrobeSelectionStatus(actor, concept.id), 'ASSET_PENDING');
      assert.equal(applyActorAppearance(actor, concept.id), actor);
    }
  });
}

test('all field sprites have distinct silhouettes, a transparent margin and grounded feet', async () => {
  const silhouettes = new Set();
  for (const item of NEXUS_FIELD_OUTFITS) {
    const source = await readFile(new URL('../public' + item.src, import.meta.url));
    assert.doesNotMatch(source.toString(), /<(?:script|image|foreignObject|use)\b|\bhref=|url\(/i);
    const { data, info } = await sharp(source).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true });
    const { baseline, columns, rows } = getSpriteSheetLayout('https://example.invalid' + item.src);
    assert.deepEqual([info.width, info.height, columns, rows], [240, 300, 1, 1]);
    const mask = data.map(alpha => Number(alpha > 90));
    assert.ok(mask.indexOf(1) >= info.width);
    assert.equal(Math.floor(mask.lastIndexOf(1) / info.width), baseline);
    assert.ok(baseline < info.height - 1);
    for (let i = 0; i < mask.length; i += info.width) {
      assert.equal(mask[i] + mask[i + info.width - 1], 0, item.src);
    }
    silhouettes.add(createHash('sha256').update(mask).digest('hex'));
  }
  assert.equal(silhouettes.size, NEXUS_FIELD_OUTFITS.length);
});

test('accessory highlights move inside their frame and stay off dead actors and lookalikes', () => {
  for (const item of NEXUS_FIELD_OUTFITS) {
    const { fieldOutfit } = getSpriteSheetLayout(item.src);
    assert.equal(fieldOutfit, item);
    const actor = applyActorAppearance(nexus.find(hero => hero.id === item.heroId), item.id);
    const render = (entity, time) => {
      const pixels = [];
      let depth = 0;
      const ctx = {
        globalAlpha: 1, save() { depth++; }, restore() { depth--; },
        fillRect(x, y, w, h) {
          assert.ok(x >= 0 && x + w <= 80 && y >= 0 && y + h <= 100, item.key);
          pixels.push([x, y]);
        }
      };
      drawFieldOutfitAccent(ctx, item, entity, time, 0, 0, 80, 100);
      assert.equal(depth, 0);
      return pixels;
    };
    assert.notDeepEqual(render(actor, 23), render(actor, 71));
    assert.deepEqual(render({ ...actor, state: 'dead' }, 23), []);
    assert.deepEqual(render({ ...actor, universe: 'other' }, 23), []);
    assert.deepEqual(render({ ...actor, nexusOutfitId: null }, 23), []);
  }
});
