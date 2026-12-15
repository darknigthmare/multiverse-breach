import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boosterProgress, filterBoosterCards, heroDrawRates, orderBoosterGroups, recruitmentOffers, regulatedPackCards
} from '../src/game/boosterProgress.js';
import { createBoosterRewards, getBoosterFreeDrawRates } from '../src/game/portalBoosterEngine.js';
import { getRewardCatalogPage } from '../src/game/portalCatalogView.js';
import { progressLabel } from '../src/game/progressRatio.js';
import { denseCandidates, denseOwned } from './fixtures/portalDenseCatalogData.mjs';
import { openingChance, openingChanceLabel } from '../src/game/boosterCardOdds.js';

test('card, character and type progress share distinct draw identities and exclude wardrobe bonuses', () => {
  const snapshot = boosterProgress([...denseCandidates, denseCandidates[0]], denseOwned);
  assert.deepEqual([snapshot.done, snapshot.total, snapshot.remaining], [17, 53, 36]);
  assert.equal(progressLabel(snapshot, 'fr'), '32,1 %');
  assert.equal(progressLabel(snapshot, 'en'), '32.1%');
  assert.deepEqual(snapshot.kinds.get('hero'), { done: 6, total: 18, percent: 33.3 });
  assert.equal(boosterProgress([], denseOwned).percent, null);
  const sparse = boosterProgress([{id: 'one', kind: 'hud'}], () => false);
  const rewards = createBoosterRewards({ candidates: [{id: 'one', kind: 'hud'}], ownedIds: sparse.owned });
  assert.equal(rewards.filter(card => !card.wasDuplicate).length, 1);
  assert.equal(boosterProgress(rewards, () => true).percent, 100);
});

test('missing and acquired filters compose with search, type and pagination without changing the pool', () => {
  const { owned } = boosterProgress(denseCandidates, denseOwned);
  const rates = getBoosterFreeDrawRates(denseCandidates);
  const missing = filterBoosterCards(denseCandidates, owned, 'missing');
  assert.equal(missing.length, 36);
  assert.equal(filterBoosterCards(denseCandidates, owned, 'owned').length, 17);
  assert.equal(getRewardCatalogPage(missing, { page: 10 }).page, 2);
  assert.equal(getRewardCatalogPage(missing, { kind: 'hero' }).total, 12);
  assert.equal(getRewardCatalogPage(missing, { query: 'eclaireuse' }).items[0].id, 'qa-dossier-53');
  assert.deepEqual(getBoosterFreeDrawRates(denseCandidates), rates);
});

test('catalogue ranks by exact completion, then fewest cards remaining, before slicing pages', () => {
  const rows = [[0, 0], [1, 2], [6, 12], [0, 2], [2, 2], [9998, 9999], [9999, 10000]];
  const banners = rows.map((_, id) => ({ id }));
  const progress = new Map(rows.map(([done, total], i) => [i, {
    done, total, remaining: total - done, kinds: new Map(i === 3 ? [['hero', { done, total }]] : [])
  }]));
  const view = key => orderBoosterGroups([{ banners }], progress, key)[0].banners.map(b => b.id);
  assert.deepEqual(view('closest'), [6, 5, 1, 2, 3]);
  assert.deepEqual(view('complete'), [4]);
  assert.deepEqual(view('recruit'), [3]);
  assert.deepEqual(view('all'), [0, 1, 2, 3, 4, 5, 6]);
});

test('guaranteed character draw uses rarity and the actual Compass pool, distinct from free slots', () => {
  const heroes = denseCandidates.filter(card => card.kind === 'hero');
  const owned = new Set(heroes.slice(1).map(card => card.id));
  const baseline = heroDrawRates(denseCandidates, owned, false);
  assert.deepEqual(baseline, getBoosterFreeDrawRates(heroes));
  assert.deepEqual(heroDrawRates(denseCandidates, owned, true), new Map([[heroes[0].id, 1]]));
  owned.add(heroes[0].id);
  assert.deepEqual(heroDrawRates(denseCandidates, owned, true), baseline);
});

test('recruit preview prefers the specific dossier, retains a permitted fallback and respects acquisitions', () => {
  const cards = denseCandidates.slice(0, 4);
  const target = cards[0].rewardId;
  const packs = [{id:'multi'}, {id:'off'}, {id:'unrelated'}];
  const pool = p => p.id === 'multi' ? denseCandidates : p.id === 'off' ? cards : cards.slice(1);
  const offers = recruitmentOffers(target, packs, new Set(['multi']), pool, () => false, false);
  assert.deepEqual(offers.map(row => [row.banner.id, row.available]), [['off',false],['multi',true]]);
  assert.ok(offers[0].rate > offers[1].rate);
  assert.deepEqual(recruitmentOffers(target, packs, new Set(), pool, denseOwned, true), []);
  assert.deepEqual(recruitmentOffers('hidden', packs, new Set(), pool, () => false, false), []);
});

test('authored packs use the same regulation as dynamic packs, including skins and equipment', () => {
  const pack = { universe: 'Archive', candidatePool: [
    {id:'a',kind:'hero'}, {id:'b',kind:'hero'}, {id:'hat',kind:'skin',data:{heroId:'a'}},
    {id:'glove',kind:'skin',data:{heroId:'b'}}, {id:'badge',kind:'equipment'}, {id:'key',kind:'event'}, {id:'hud',kind:'hud'}
  ] };
  const visible = [{id:'b', universe:'Archive'}, {id:'a', universe:'Elsewhere'}];
  const cards = regulatedPackCards(pack, visible, new Set(['badge','key']));
  assert.deepEqual(cards.map(card => card.id), ['b','glove','hud']);
  assert.equal(pack.candidatePool.length, 7);
});

test('last-card and last-outfit filters use their own denominator across all groups', () => {
  const packs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
  const rows = new Map(packs.map(({ id }, i) => [id, {
    total: 12, remaining: [1, 0, 2, 0][i], outfits: { total: 8, remaining: [1, 1, 2, 0][i] }
  }]));
  const groups = [{ banners: packs.slice(0, 1) }, { banners: packs.slice(1) }];
  const view = key => orderBoosterGroups(groups, rows, key).flatMap(group => group.banners.map(p => p.id));
  assert.deepEqual(view('last-card'), ['a']);
  assert.deepEqual(view('last-outfit'), ['a', 'b']);
  assert.deepEqual(view('finished'), ['d']);
});

// Independent reference for small pools. Enumerate each ordered hand without
// the runtime compression into equivalent weights, rarities and worlds.
function enumerateHands({ candidates, banner, owned, pityReady }) {
  const cards = new Map(candidates.map(card => [card.id, card]));
  const probabilities = new Map([...cards.keys()].map(id => [id, 0]));
  let anyNew = 0;
  const rare = card => ['rare', 'epic', 'anomaly'].includes(card.rarity.id);
  const nonHeroRare = card => card.kind !== 'hero' && rare(card);
  function visit(hand, probability) {
    if (hand.length === 5) {
      for (const card of hand) probabilities.set(card.id, probabilities.get(card.id) + probability);
      if (hand.some(card => !owned.has(card.id))) anyNew += probability;
      return;
    }
    const left = [...cards.values()].filter(card => !hand.includes(card));
    const options = [];
    if (!hand.length) {
      const heroes = left.filter(card => card.kind === 'hero');
      if (pityReady) options.push(heroes.filter(card => !owned.has(card.id)));
      options.push(heroes);
    }
    if (banner.guaranteeNonHeroRare && !hand.some(nonHeroRare)) options.push(left.filter(nonHeroRare));
    if (!hand.some(rare)) options.push(left.filter(rare));
    if (banner.id === 'multi' && new Set(hand.map(c => c.universe)).size < 2) {
      options.push(left.filter(card => card.universe !== hand[0]?.universe));
    }
    options.push(left);
    for (const [id, rate] of getBoosterFreeDrawRates(options.find(pool => pool.length))) {
      visit([...hand, cards.get(id)], probability * rate);
    }
  }
  visit([], 1);
  return { probabilities, anyNew };
}

test('five-card odds match every ordered outcome with Compass, both rare rules, weights and spread', () => {
  const pool = denseCandidates.slice(0, 9).map((card, i) => ({
    ...card, universe: i < 4 ? 'A' : i < 8 ? 'B' : 'C', dropWeight: i === 5 ? 2 : 1
  }));
  const owned = new Set(pool.filter((_, i) => ![3, 4, 7].includes(i)).map(c => c.id));
  for (const id of ['targeted', 'multi']) for (const pityReady of [true, false]) {
    for (const guaranteeNonHeroRare of [true, false]) {
      const options = { candidates: [...pool, pool[0]], banner: { id, guaranteeNonHeroRare }, owned, pityReady };
      const { probabilities, anyNew } = enumerateHands(options);
      const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-10, a + ' vs ' + b);
      for (const [cardId, expected] of probabilities) {
        near(openingChance(options, c => c.id === cardId), expected);
      }
      near(openingChance(options, c => !owned.has(c.id)), anyNew);
    }
  }
});

test('a tiny pack draws every eligible card once, and no-hero offers have no purchasable odds', () => {
  const options = { candidates: denseCandidates.slice(0, 3), owned: new Set(), banner: {} };
  assert.equal(openingChance(options, card => card === options.candidates[1]), 1);
  assert.equal(openingChance(options, () => false), 0);
  assert.equal(openingChance({ ...options, candidates: options.candidates.slice(1) }, () => true), null);
  assert.match(openingChanceLabel(0.999999999, 'fr'), /^> 99,9999/);
  assert.match(openingChanceLabel(0.000000001, 'en'), /^< 0.0001/);
});
