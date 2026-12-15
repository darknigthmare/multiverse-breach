import assert from 'node:assert/strict';
import test from 'node:test';
import source from '../src/game/originalUniversesManifest.json' with { type: 'json' };
import { ORIGINAL_UNIVERSE_DEFINITIONS } from '../src/game/originalUniverseWave.js';
import { addOriginalWorldEnglish } from '../src/game/originalUniverseEnglish.js';
import { EXPANDED_LORE_DB } from '../src/game/expandedUniverses.js';
import { EVENT_ITEMS_DB } from '../src/game/heroes.js';

for (const original of source.universes) {
  const world = ORIGINAL_UNIVERSE_DEFINITIONS.find(entry => entry.key === original.key);
  test(`${original.universe} retains its French summary and supplies both English paragraphs`, () => {
    const { origin, breach } = world.lore;
    for (const block of [origin, breach]) {
      assert.ok(block.en.trim());
      assert.notEqual(block.en, block.fr);
    }
    const summary = EXPANDED_LORE_DB[world.universe].desc;
    assert.equal(summary.fr, [original.lore.origin.fr, original.lore.breach.fr].join(' '));
    assert.equal(summary.en, [origin.en, breach.en].join(' '));
  });

  test(`${original.universe} uses one bilingual ultimate description in combat and its booster`, () => {
    const originalItem = original.battleItems.find(item => item.tier === 'ultimate');
    const event = EVENT_ITEMS_DB[world.universe];
    const card = world.booster.candidatePool.find(item => item.kind === 'event');
    assert.equal(event.id, originalItem.id);
    assert.equal(event.desc.fr, originalItem.desc.fr);
    assert.ok(event.desc.en.trim());
    assert.notEqual(event.desc.fr, event.desc.en);
    assert.equal(card.id, event.id);
    assert.deepEqual(card.data.desc, event.desc);
  });
}

test('an explicit translation in a future manifest wins over the English supplement', () => {
  const world = structuredClone(source.universes[0]);
  world.lore.breach.en = 'New breach copy.';
  world.battleItems.find(item => item.tier === 'ultimate').desc.en = 'New item copy.';
  const before = structuredClone(world);
  const translated = addOriginalWorldEnglish(world);
  assert.deepEqual(world, before);
  assert.equal(translated.lore.breach.en, 'New breach copy.');
  assert.equal(translated.battleItems.find(item => item.tier === 'ultimate').desc.en, 'New item copy.');
});
