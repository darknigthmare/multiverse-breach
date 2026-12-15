import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { openingChance } from '../src/game/boosterCardOdds.js';
import { createBoosterRewards } from '../src/game/portalBoosterEngine.js';

test('each live pack can preview the last non-hero card and the Compass guarantee agrees with the first draw', async t => {
  const vite = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)),
    appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  try {
    const { default: Portal } = await vite.ssrLoadModule('/src/components/PortalScreen.jsx');
    const { HEROES_DB } = await vite.ssrLoadModule('/src/game/heroes.js');
    const { PERMANENT_OC_BOOSTERS, ORIGINAL_WORLD_BOOSTERS, getPortalBoosterArt } =
      await vite.ssrLoadModule('/src/game/portalBoosterCatalog.js');
    const visibleHeroes = HEROES_DB.filter(hero => !hero.campaignExclusive);
    const universes = [...new Set(visibleHeroes.map(hero => hero.universe))];
    const banners = [
      ...PERMANENT_OC_BOOSTERS.map(pack => ({ ...pack, match: hero => pack.heroIds.includes(hero.id) })),
      ...universes.filter(name => name !== 'Nexus de Convergence' && getPortalBoosterArt(name))
        .map(universe => ORIGINAL_WORLD_BOOSTERS.find(pack => pack.universe === universe)
          || { id: 'universe:' + universe, universe, match: hero => hero.universe === universe }),
      { id: 'multi' }
    ];
    assert.equal(new Set(banners.map(pack => pack.id)).size, 530);
    let entries = 0;
    for (const banner of banners) {
      const candidates = Portal.makeBoosterCandidates({ banner, visibleHeroes, disabledGearIds: new Set() });
      const hero = candidates.find(card => card.kind === 'hero');
      const item = candidates.find(card => card.kind !== 'hero');
      assert.ok(hero && item, banner.id);
      const owned = new Set(candidates.map(card => card.id));
      entries += owned.size;
      owned.delete(item.id);
      const chance = openingChance({ banner, candidates, owned, pityReady: false }, card => !owned.has(card.id));
      assert.ok(chance > 0 && chance <= 1, banner.id);
      owned.add(item.id);
      owned.delete(hero.id);
      assert.equal(openingChance({ banner, candidates, owned, pityReady: true }, card => !owned.has(card.id)), 1, banner.id);
      const rewards = createBoosterRewards({ candidates, ownedIds: owned, pityReady: true, rng: () => 0.75,
        preferUniverseSpread: banner.id === 'multi', guaranteeNonHeroRare: banner.guaranteeNonHeroRare });
      assert.equal(rewards[0].id, hero.id, banner.id);
      assert.equal(rewards.filter(card => !card.wasDuplicate).length, 1, banner.id);
    }
    t.diagnostic(banners.length + ' non-hero forecasts and ' + banners.length + ' last-hero Compass draws, '
      + entries + ' card entries including overlap between boosters');
  } finally {
    await vite.close();
  }
});
