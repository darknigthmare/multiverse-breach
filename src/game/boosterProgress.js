import { getBoosterFreeDrawRates } from './portalBoosterEngine.js';
import { progressRatio } from './progressRatio.js';

// Count distinct draw identities, exactly as the opening engine does. Bonus
// outfits and album milestones are outside the five cards.
export function boosterProgress(candidates, isOwned) {
  const seen = new Set();
  const owned = new Set();
  const kinds = new Map();
  for (const card of candidates) {
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    const group = kinds.get(card.kind) || { done: 0, total: 0 };
    if (isOwned(card)) {
      owned.add(card.id);
      group.done++;
    }
    group.total++;
    kinds.set(card.kind, group);
  }
  return {
    ...progressRatio(owned.size, seen.size),
    remaining: seen.size - owned.size,
    owned,
    kinds: new Map([...kinds].map(([kind, { done, total }]) => [kind, progressRatio(done, total)]))
  };
}

export function orderBoosterGroups(groups, progressById, view) {
  if (view === 'all') return groups;
  const outfits = view === 'outfits' || view === 'last-outfit';
  const stats = pack => outfits ? progressById.get(pack.id)?.outfits : progressById.get(pack.id);
  return groups.map(group => ({
    ...group,
    banners: group.banners.filter(pack => {
      const row = stats(pack);
      if (!row?.total) return false;
      if (view === 'last-card' || view === 'last-outfit') return row.remaining === 1;
      if (view === 'complete') return !row.remaining;
      if (view === 'finished') return !row.remaining && !row.outfits?.remaining;
      if (view === 'recruit') {
        const heroes = row.kinds.get('hero');
        return heroes && heroes.done < heroes.total;
      }
      return row.remaining > 0;
    }).sort((a, b) => {
      const first = stats(a);
      const second = stats(b);
      // Exact fractions, never the rounded number displayed to players.
      return second.done * first.total - first.done * second.total
        || first.remaining - second.remaining;
    })
  }));
}

// The guaranteed hero occupies the first draw. Guarantees and the Compass
// change this pool, so it must not be inferred from the unconstrained rates.
export function heroDrawRates(candidates, owned, pityReady) {
  const heroes = candidates.filter(card => card.kind === 'hero');
  const missing = heroes.filter(card => !owned.has(card.id));
  const pool = pityReady && missing.length ? missing : heroes;
  return getBoosterFreeDrawRates(pool);
}

export function recruitmentOffers(heroId, banners, available, getPool, isOwned, pityReady) {
  const offers = [];
  if (!heroId) return offers;
  for (const banner of banners) {
    const pool = getPool(banner);
    const card = pool.find(item => item.kind === 'hero' && item.rewardId === heroId);
    if (!card || isOwned(card)) continue;
    const heroes = pool.filter(item => item.kind === 'hero');
    const owned = new Set(heroes.filter(isOwned).map(item => item.id));
    const rate = heroDrawRates(heroes, owned, pityReady).get(card.id) || 0;
    offers.push({ banner, card, rate, available: available.has(banner.id) });
  }
  return offers.sort((a, b) => Number(a.banner.id === 'multi') - Number(b.banner.id === 'multi')
    || Number(b.available) - Number(a.available) || b.rate - a.rate);
}

export function filterBoosterCards(cards, owned, view) {
  if (view === 'all') return cards;
  return cards.filter(card => owned.has(card.id) === (view === 'owned'));
}

// Authored packs must respect the same filters as the dynamic catalogue.
export function regulatedPackCards(pack, visibleHeroes, disabledGearIds) {
  const visible = new Set(visibleHeroes.filter(hero => hero.universe === pack.universe).map(hero => hero.id));
  return pack.candidatePool.filter(card => {
    if (card.kind === 'hero') return visible.has(card.id);
    if (card.kind === 'skin') return visible.has(card.data.heroId);
    if (card.kind === 'equipment' || card.kind === 'event') return !disabledGearIds.has(card.id);
    return true;
  });
}

// A regulated Multiverse pool contains every eligible outfit exactly once.
// Index its declared routes in a single pass, including overlapping OC casts.
// The shared pool is an input even when the Multiverse pack itself is locked.
export function indexBoosterOutfits(banners, pool, inventory) {
  const owned = new Set(inventory);
  const index = new Map(banners.map(banner => [banner.id, { banner, pool: [], done: 0 }]));
  for (const row of pool) {
    for (const id of row.routes) {
      const offer = index.get(id);
      if (!offer) continue;
      offer.pool.push(row);
      if (owned.has(row.id)) offer.done++;
    }
  }
  for (const offer of index.values()) {
    const total = offer.pool.length;
    offer.progress = { ...progressRatio(offer.done, total), remaining: total - offer.done };
  }
  return index;
}

export function outfitAlternatives(row, currentId, index, available) {
  return row.routes.filter(id => id !== currentId && index.has(id))
    .map(id => index.get(id))
    .filter(offer => offer.progress.remaining && offer.pool.includes(row))
    .sort((a, b) => Number(available.has(b.banner.id)) - Number(available.has(a.banner.id))
      || a.progress.remaining - b.progress.remaining);
}

// Published rarity weights are conditional on that rarity existing in the
// pack. Aggregate the same free-draw probabilities as the individual cards.
export function boosterRarityRates(candidates, rates = getBoosterFreeDrawRates(candidates)) {
  const result = new Map();
  const seen = new Set();
  for (const card of candidates) {
    if (seen.has(card.id)) continue;
    seen.add(card.id);
    const id = card.rarity.id;
    result.set(id, (result.get(id) || 0) + (rates.get(card.id) || 0));
  }
  return result;
}
