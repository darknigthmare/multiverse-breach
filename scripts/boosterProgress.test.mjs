import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boosterProgress, filterBoosterCards, heroDrawRates, orderBoosterGroups, recruitmentOffers, regulatedPackCards
} from '../src/game/boosterProgress.js';
import { createBoosterRewards, getBoosterFreeDrawRates } from '../src/game/portalBoosterEngine.js';
import { getRewardCatalogPage } from '../src/game/portalCatalogView.js';
import { progressLabel } from '../src/game/progressRatio.js';
import { denseCandidates, denseOwned } from './fixtures/portalDenseCatalogData.mjs';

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
