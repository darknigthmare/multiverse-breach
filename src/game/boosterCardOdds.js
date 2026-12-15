import {
  BOOSTER_CARD_COUNT, getBoosterFreeDrawRates, getCardWeight, isHero, isRareOrBetter, uniqueById
} from './portalBoosterEngine.js';

// Probability of at least one match in an opening, conditional on the current
// save. Cards with the same rarity, weight and outcome are interchangeable on
// free draws. Only the first two guarantees need their role and home universe.
export function openingChance({ candidates, owned, pityReady, banner }, matches) {
  const cards = uniqueById(candidates);
  const heroes = cards.filter(isHero);
  if (!heroes.length) return null; // The portal cannot open this offer.
  if (!cards.some(matches)) return 0;
  if (cards.length <= BOOSTER_CARD_COUNT) return 1;
  const missing = heroes.filter(card => !owned.has(card.id));
  const first = pityReady && missing.length ? missing : heroes;
  if (first.every(matches)) return 1;
  const spread = banner.id === 'multi' && new Set(cards.map(card => card.universe)).size > 1;
  if (spread && cards.some(card => !card.universe)) return null;
  const nonHeroRare = banner.guaranteeNonHeroRare && cards.some(card => !isHero(card) && isRareOrBetter(card));
  const byKey = new Map();
  const groups = [];
  const groupOf = new Map();
  for (const card of cards) {
    const weight = getCardWeight(card);
    const hit = matches(card);
    const key = [card.rarity?.id, card.rarity?.weight, weight, hit].join('/');
    if (!byKey.has(key)) {
      const group = { id: groups.length, rarity: card.rarity, weight, hit, count: 0, rare: 0,
        worlds: new Map(), rareWorlds: new Map() };
      byKey.set(key, group);
      groups.push(group);
    }
    const group = byKey.get(key);
    groupOf.set(card.id, group.id);
    group.count++;
    const world = card.universe;
    if (spread) group.worlds.set(world, (group.worlds.get(world) || 0) + 1);
    if (isRareOrBetter(card) && (!nonHeroRare || !isHero(card))) {
      group.rare++;
      if (spread) group.rareWorlds.set(world, (group.rareWorlds.get(world) || 0) + 1);
    }
  }
  // Aggregate identical cards inside a rarity before invoking the canonical
  // picker weights. A hit terminates the branch, even in a sub-five-card pool.
  const rates = counts => getBoosterFreeDrawRates(groups.filter(g => counts[g.id] > 0)
    .map(g => ({ id: g.id, rarity: g.rarity, dropWeight: g.weight * counts[g.id] })));
  const roll = (distribution, miss) => {
    let chance = 0;
    for (const [id, probability] of distribution) {
      if (probability) chance += probability * (groups[id].hit ? 1 : miss(id));
    }
    return chance;
  };
  const take = (counts, index) => {
    const next = counts.slice();
    next[index]--;
    return next;
  };
  const memo = new Map();
  const free = (counts, left) => {
    if (!left) return 0;
    const key = counts.join(',');
    if (!memo.has(key)) memo.set(key, roll(rates(counts), id => free(take(counts, id), left - 1)));
    return memo.get(key);
  };
  const all = groups.map(g => g.count);
  const rare = rates(groups.map(g => g.rare));
  const otherWorlds = new Map();
  const firstRates = getBoosterFreeDrawRates(first);
  let chance = 0;
  for (const hero of first) {
    const id = groupOf.get(hero.id);
    const weight = firstRates.get(hero.id);
    if (groups[id].hit) {
      chance += weight;
      continue;
    }
    const afterHero = take(all, id);
    const world = hero.universe;
    // While spread is unmet, every previously drawn card belongs to this
    // world. The complementary pool is thus independent of earlier draws.
    const cross = (counts, left) => {
      if (!otherWorlds.has(world)) {
        otherWorlds.set(world, rates(groups.map(g => g.count - (g.worlds.get(world) || 0))));
      }
      return roll(otherWorlds.get(world), next => free(take(counts, next), left - 1));
    };
    if (rare.size && (nonHeroRare || !isRareOrBetter(hero))) {
      // This guaranteed pool cannot include the previously drawn hero.
      chance += weight * roll(rare, next => {
        const afterRare = take(afterHero, next);
        const same = spread ? (groups[next].rareWorlds.get(world) || 0) / groups[next].rare : 0;
        const left = BOOSTER_CARD_COUNT - 2;
        return (1 - same) * free(afterRare, left) + (same ? same * cross(afterRare, left) : 0);
      });
    } else {
      chance += weight * (spread ? cross(afterHero, BOOSTER_CARD_COUNT - 1) : free(afterHero, BOOSTER_CARD_COUNT - 1));
    }
  }
  return Math.min(1, chance);
}

// Never round a non-guaranteed card to 100%, or a rare possibility to zero.
export function openingChanceLabel(rate, lang) {
  if (rate == null) return '—';
  const pct = (value) => value.toLocaleString(lang, { style: 'percent', maximumFractionDigits: 4 });
  if (rate > 0 && rate < 0.000001) return '< ' + pct(0.000001);
  if (rate > 0.999999 && rate < 1) return '> ' + pct(0.999999);
  return pct(rate);
}
