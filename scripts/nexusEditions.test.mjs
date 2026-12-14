import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { availableNexusEditions, NEXUS_EDITIONS, readTitleEdition, resolveNexusOutfit, saveTitleEdition } from '../src/game/nexusEditions.js';
import { GAME_DESTINATIONS, destinationNavigation } from '../src/game/gameDestinations.js';
import { getHeroSpriteSheetSources, getSpriteSheetLayout } from '../src/game/spriteAssets.js';
import { wardrobeSelectionStatus, applyActorAppearance } from '../src/game/wardrobe.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { normalizeHubNavigation } from '../src/game/immersiveHubState.js';

const asset = path => fileURLToPath(new URL('../public' + path, import.meta.url));
for (const item of NEXUS_EDITIONS) {
  const actor = Object.freeze({ id: item.heroId, name: item.heroName, universe: item.universe, stats: { speed: 13 } });
  test(item.key + ' requires the matching hero and universe and respects source locks', () => {
    assert.equal(resolveNexusOutfit({ ...actor, id: 'lookalike' }, item.id), null);
    assert.equal(resolveNexusOutfit({ ...actor, universe: 'other' }, item.id), null);
    assert.equal(applyActorAppearance(actor, item.id, {}, { sourceLocked: true }), actor);
    assert.equal(applyActorAppearance(actor, item.id + '-forged'), actor);
    assert.equal(wardrobeSelectionStatus(actor, item.id), 'GENERATED_STATIC_COSTUME');
    const save = sanitizeSaveCore({ heroSkins: { [actor.id]: item.id } });
    assert.ok(!save.unlockedHeroes.includes(item.heroId));
    const equipped = applyActorAppearance(actor, save.heroSkins[actor.id]);
    assert.equal(equipped.stats, actor.stats);
    assert.deepEqual(equipped.activeSkin.name, item.name);
    assert.equal(equipped.activeSkin.canonical, false);
    const original = getHeroSpriteSheetSources(actor);
    assert.ok(original.length);
    assert.deepEqual(getHeroSpriteSheetSources(equipped), [item.src, ...original]);
    assert.deepEqual(getHeroSpriteSheetSources(applyActorAppearance(actor, null)), original);
  });
  test(item.key + ' has separate widescreen art and a transparent full-body frame touching the floor', async () => {
    const { width, height } = await sharp(asset(item.scene)).metadata();
    assert.ok(width > 1500 && width / height > 1.75);
    const { data, info } = await sharp(asset(item.src)).raw().toBuffer({ resolveWithObject: true });
    assert.equal(info.channels, 4);
    const { baseline, columns, rows } = getSpriteSheetLayout('https://example.invalid' + item.src);
    assert.deepEqual([columns, rows], [1, 1]);
    let bottom = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 90) bottom = Math.floor(i / 4 / info.width);
    assert.ok(bottom > info.height * .93 && bottom < info.height - 1);
    assert.ok(Math.abs(bottom - baseline) <= 1);
    assert.equal(data[3], 0);
  });
}

test('hidden worlds, disabled actors and inaccessible local preferences do not leak onto the title', () => {
  assert.deepEqual(availableNexusEditions(['Nexus de Convergence'], ['seraphine_meridius']), []);
  assert.equal(availableNexusEditions([], ['arca_bastion']).length, 2);
  assert.equal(readTitleEdition(), null);
  assert.equal(saveTitleEdition('nonexistent'), false);
  assert.equal(saveTitleEdition(NEXUS_EDITIONS[0].key), false);
});

test('all eight destinations reach existing tabs with local art and clear stale mission filters', async () => {
  const destinations = new Set();
  for (const mode of GAME_DESTINATIONS) {
    destinations.add(mode.id);
    assert.ok(existsSync(asset(mode.source)));
    assert.equal((await sharp(asset(mode.art)).metadata()).width, 640);
    const target = normalizeHubNavigation({ directoryQuery: 'stale', briefingStageId: 917, ...destinationNavigation(mode.id) });
    assert.equal(target.activeTab, mode.tab);
    if (mode.missionMode) {
      assert.equal(target.missionModeFilter, mode.missionMode);
      assert.equal(target.missionScreen, 'modeMissions');
      assert.equal(target.missionWorkspaceView, 'missions');
      assert.equal(target.directoryQuery, '');
      assert.equal(target.briefingStageId, null);
    }
  }
  assert.equal(destinations.size, 8);
  for (const invalid of ['admin', '__proto__', {}, undefined]) assert.equal(destinationNavigation(invalid), null);
});
