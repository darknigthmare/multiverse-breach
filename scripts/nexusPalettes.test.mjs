import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { applyActorAppearance, getOriginalCostumes, getWardrobeEffects } from '../src/game/wardrobe.js';
import { drawPaletteShards } from '../src/game/wardrobeEffects.js';
import { nexusOutfitFor } from '../src/game/nexusEditions.js';

function difference(a, b) {
  const channel = (color, start) => parseInt(color.slice(start, start + 2), 16);
  return Math.hypot(...[1, 3, 5].map(i => channel(a, i) - channel(b, i)));
}

function canvasProbe() {
  return {
    paints: [], depth: 0,
    save() { this.depth++; }, restore() { this.depth--; },
    translate() {}, scale() {}, beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, stroke() {},
    fill() { this.paints.push(this.fillStyle); }
  };
}

test('live portal palettes alter their exact owner and draw both colours without changing gameplay', async t => {
  const vite = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)),
    appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  try {
    const { default: Portal } = await vite.ssrLoadModule('/src/components/PortalScreen.jsx');
    const { HEROES_DB } = await vite.ssrLoadModule('/src/game/heroes.js');
    const { SKIN_CATALOG, CHARACTER_NARRATIVE_ARCS } = await vite.ssrLoadModule('/src/game/narrativeSystems.js');
    const byId = new Map(HEROES_DB.map(hero => [hero.id, hero]));
    const visibleHeroes = HEROES_DB.filter(hero => !hero.campaignExclusive);
    const cards = Portal.makeBoosterCandidates({ banner: { id: 'multi' }, visibleHeroes, disabledGearIds: new Set() })
      .filter(card => card.kind === 'skin');
    const savedIds = new Set(cards.map(card => card.rewardId));
    const generated = CHARACTER_NARRATIVE_ARCS.filter(arc => arc.rewardItemId?.startsWith('char_auto_'));
    const combinations = new Set();
    let minimumDelta = Infinity;
    assert.ok(cards.length && generated.length);
    for (const arc of generated) {
      const actor = byId.get(arc.heroId);
      const skin = SKIN_CATALOG[arc.rewardItemId];
      assert.equal(skin.heroId, actor.id);
      assert.equal(skin.universe, actor.universe);
      assert.equal(savedIds.has(skin.id), !actor.campaignExclusive);
      for (const lang of ['fr', 'en']) assert.match(skin.name[lang], /palette/i);
      const { primaryColor, secondaryColor } = skin.colors;
      const key = JSON.stringify([actor.universe, primaryColor, secondaryColor]);
      assert.ok(!combinations.has(key), actor.id);
      combinations.add(key);
      const largestChange = Math.max(difference(actor.primaryColor, primaryColor),
        difference(actor.secondaryColor, secondaryColor));
      minimumDelta = Math.min(minimumDelta, largestChange);
      // Large RGB shifts on a whole facet, not a one-unit change to pass a counter.
      assert.ok(largestChange >= 95, actor.id);
      assert.ok(difference(primaryColor, secondaryColor) >= 100, actor.id);
    }
    for (const card of cards) {
      const skin = SKIN_CATALOG[card.rewardId];
      const actor = byId.get(skin.heroId);
      const active = applyActorAppearance(actor, card.rewardId, SKIN_CATALOG);
      assert.equal(active.activeSkin, skin);
      assert.equal(active.universe, card.universe);
      assert.equal(active.stats, actor.stats);
      assert.equal(active.special, actor.special);
      assert.ok(['primaryColor', 'secondaryColor', 'weaponColor', 'color'].some(key =>
        actor[key]?.toLowerCase() !== active[key]?.toLowerCase()), skin.id);
      const ctx = canvasProbe();
      assert.ok(drawPaletteShards(ctx, 32, 78, active), skin.id);
      assert.deepEqual(new Set(ctx.paints), new Set([active.primaryColor, active.secondaryColor]));
      assert.equal(ctx.depth, 0);
      assert.equal(applyActorAppearance(actor, skin.id, SKIN_CATALOG, { sourceLocked: true }), actor);
      const other = visibleHeroes.find(h => h.id !== actor.id);
      assert.equal(applyActorAppearance(other, skin.id, SKIN_CATALOG), other);
    }
    t.diagnostic(`${cards.length} portal palettes, ${savedIds.size} IDs, ${generated.length} generated arcs, minimum largest RGB shift ${minimumDelta.toFixed(1)}`);
    const mirelle = byId.get('arca_mirelle');
    const id = generated.find(arc => arc.heroId === mirelle.id).rewardItemId;
    const save = JSON.parse(JSON.stringify({ [mirelle.id]: id }));
    const selected = applyActorAppearance(mirelle, save[mirelle.id], SKIN_CATALOG);
    assert.equal(selected.activeSkin.id, id);
    const wrongWorld = { ...mirelle, universe: 'unrelated' };
    assert.equal(applyActorAppearance(wrongWorld, id, SKIN_CATALOG), wrongWorld);
    const pending = getOriginalCostumes(mirelle)[0].id;
    assert.equal(applyActorAppearance(mirelle, pending, SKIN_CATALOG), mirelle);
    for (const other of [null, 'default', pending, getWardrobeEffects(mirelle)[0].id, nexusOutfitFor(mirelle).id]) {
      assert.equal(drawPaletteShards(canvasProbe(), 30, 60, applyActorAppearance(mirelle, other, SKIN_CATALOG)), false);
    }
    for (const suppressed of [{ state: 'dead' }, { sourceLocked: true }, { sourceSceneId: 'locked' }]) {
      assert.equal(drawPaletteShards(canvasProbe(), 30, 60, { ...selected, ...suppressed }), false);
    }
    const throwing = canvasProbe();
    throwing.fill = () => { throw new Error('canvas'); };
    assert.throws(() => drawPaletteShards(throwing, 0, 0, selected), /canvas/);
    assert.equal(throwing.depth, 0);
  } finally {
    await vite.close();
  }
});
