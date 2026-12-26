import test from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { BEACON_ORIGIN, beaconColors, SPRITE_PALETTES } from '../src/game/spritePalette.js';

register('./sourceSceneTestLoader.mjs', import.meta.url);

const { checkPaletteFallback, standInFrame } = await import('./paletteFallbackAudit.mjs');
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
  const crew = [];
  for (const hero of HEROES_DB) {
    if (getHeroSpriteSheetSources(hero, 'nexus').length) continue;
    for (const mode of contexts) assert.deepEqual(getHeroSpriteSheetSources(hero, mode), []);
    assert.ok(rewards[hero.id]?.length, hero.id);
    crew.push(checkPaletteFallback(hero, contexts, rewards[hero.id], SKIN_CATALOG));
  }
  assert.equal(crew.length, 19);
  for (const key of ['name','gear','helm']) assert.equal(new Set(crew.map(s => s[key])).size, crew.length);
  assert.equal(new Set(crew.map(s => s.build)).size, 5);
});

const { nexusStandIn } = await import('../src/game/nexusStandIns.js');
const { getQuarantinedCanonSprite } = await import('../src/game/runtimeSpriteQuarantine.js');

test('stand-ins follow exact projected identities without reacting to names or cosmetic flags', () => {
  for (const actor of HEROES_DB) {
    const review = getQuarantinedCanonSprite(actor);
    const suit = nexusStandIn(review);
    if (!suit) continue;
    assert.equal(nexusStandIn({ ...review }), null, 'a reconstructed record cannot select art');
    assert.equal(nexusStandIn(getQuarantinedCanonSprite({ ...actor, incarnation: 'different' })), null);
    const live = standInFrame(actor, 'nexus');
    for (const alias of [{sourceId: actor.id}, {sourceHeroId: actor.id}]) {
      const projection = { ...actor, ...alias, id: 'enemy:1', spriteSheet: review.asset, sourceLockedArtApproved: true };
      assert.equal(nexusStandIn(getQuarantinedCanonSprite(projection)), suit);
      assert.deepEqual(standInFrame(projection, 'melee'), live, actor.id);
    }
    const forced = { ...actor, sourceLocked: true, spritePalette: SPRITE_PALETTES[0] };
    assert.deepEqual(standInFrame(forced, 'tactics'), live, actor.id);
  }
  assert.equal(nexusStandIn(getQuarantinedCanonSprite(HEROES_DB.find(hero => hero.id === 'darth_revan'))), null);
});

test('each field suit has animated breathing, movement and strikes with a stable resting KO', () => {
  for (const actor of HEROES_DB) {
    if (!nexusStandIn(getQuarantinedCanonSprite(actor))) continue;
    const before = structuredClone(actor);
    for (const [state, period, minimum] of [['idle',7,3], ['run',4,4], ['attack',3,4], ['dead',7,1]]) {
      const frames = Array.from({length:8},(_,i) => JSON.stringify(standInFrame({ ...actor, state }, 'rpg', i*period)));
      if (state === 'dead') assert.equal(new Set(frames).size, 1, actor.id);
      else assert.ok(new Set(frames).size >= minimum, actor.id + '/' + state);
    }
    assert.deepEqual(actor, before);
  }
});
