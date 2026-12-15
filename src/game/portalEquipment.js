import { compareGearBoosts } from './immersiveHubState.js';
import { getSpecialEventRewardById } from './specialEvents.js';
import { createPlayerHero } from './playerHero.js';
import { isUniverseInstalled } from './dlcInstallation.js';
import { OC_DLC_PACKS } from './ocDlcPacks.js';

const baseStats = Object.freeze({ hp: 0, atk: 0, def: 0, spd: 0 });

export function isPortalEquipment(card) {
  return (card?.kind === 'equipment' || card?.kind === 'event') && Boolean(card.rewardId) && card.data?.item?.id === card.rewardId;
}

// Use armory ownership, not the booster recruitment pool. Campaign recruits
// and the player's Anchor can wear gear even though they cannot be drawn.
export function createPortalArmory({
  heroes, gear, events, playerProfile, unlockedHeroes = [], activeTeam = [],
  inventory = [], equippedGear = {}, equippedEventItems = {},
  hiddenUniverses = [], disabledAssets = {}
}) {
  const hidden = new Set(hiddenUniverses);
  const visible = universe => !universe || universe === 'Nexus de Convergence'
    || (!hidden.has(universe) && isUniverseInstalled(universe));
  const owned = new Set(unlockedHeroes);
  const disabledHeroes = new Set(disabledAssets?.heroes);
  const disabledGear = new Set(disabledAssets?.gear);
  const team = new Map(activeTeam.map((id, i) => [id, i]));
  const roster = [createPlayerHero(playerProfile || {}), ...heroes.filter(hero =>
    owned.has(hero.id) && !disabledHeroes.has(hero.id) && visible(hero.universe))]
    .sort((a, b) => (team.get(a.id) ?? team.size) - (team.get(b.id) ?? team.size));
  const byId = new Map(gear.map(item => [item.id, item]));
  const protocols = new Map(Object.entries(events).map(([universe, item]) =>
    [item.id, { ...item, universe }]));
  const allowed = item => {
    if (!item || disabledGear.has(item.id)) return false;
    if (!item.contentPackId) return true;
    const pack = OC_DLC_PACKS.find(p => p.contentPackId === item.contentPackId || p.id === item.contentPackId);
    return !pack || visible(pack.universe);
  };
  const lookup = (id, protocol) => {
    if (!id || typeof id !== 'string') return null;
    const plus = !protocol && id.endsWith('_plus');
    const baseId = plus ? id.slice(0, -5) : id;
    const item = protocol ? protocols.get(id) : byId.get(baseId) || getSpecialEventRewardById(baseId);
    if (!allowed(item)) return null;
    if (!plus) return item;
    return { ...item, id, upgraded: true, boost: Object.fromEntries(
      Object.entries(item.boost || {}).map(([stat, value]) => [stat, value * 2])) };
  };
  return {
    roster, team, lookup, equippedGear, equippedEventItems, inventory: new Set(inventory),
    owners: new Map(Object.entries(equippedGear).map(([id, gearId]) => [gearId, id])),
    accepts: (card, hero) => card.kind === 'equipment' || events[hero.universe]?.id === card.rewardId
  };
}

// Only an actual increase in the selected slot is a gain. Unresolved slots
// have no baseline, and protocols have no passive stat contribution.
export function filterPortalEquipment(armory, items, hero, filter) {
  if (filter === 'all') return items;
  if (!hero) return [];
  if (filter === 'compatible') return items.filter(card => armory.accepts(card, hero));
  if (!Object.hasOwn(baseStats, filter)) return [];
  const id = armory.equippedGear[hero.id];
  const before = armory.lookup(id, false);
  if (id && !before) return [];
  const value = Number(before?.boost?.[filter] || 0);
  return items.filter(card => {
    if (!isPortalEquipment(card) || card.kind !== 'equipment') return false;
    const candidate = armory.lookup(card.rewardId, false);
    return candidate?.universe === card.universe && Number(candidate?.boost?.[filter] || 0) > value;
  });
}

// Compare only the contribution of the slot that changes. Squad, mission and
// collection modifiers are calculated later, during actual deployment.
export function inspectPortalEquipment(armory, card, heroId) {
  if (!isPortalEquipment(card)) return null;
  const hero = armory.roster.find(entry => entry.id === heroId);
  if (!hero) return null;
  const protocol = card.kind === 'event';
  const after = armory.lookup(card.rewardId, protocol);
  if (!after || after.universe !== card.universe) return null;
  const equippedId = (protocol ? armory.equippedEventItems : armory.equippedGear)[heroId];
  const before = armory.lookup(equippedId, protocol);
  const ownerId = !protocol && armory.owners.get(card.rewardId);
  const assigned = Boolean(ownerId && ownerId !== heroId);
  return {
    hero, before, after, protocol, assigned,
    owner: assigned ? armory.roster.find(entry => entry.id === ownerId) : null,
    compatible: armory.accepts(card, hero),
    worn: equippedId === card.rewardId,
    inactive: Boolean(equippedId && !before),
    inInventory: armory.inventory.has(card.rewardId),
    rows: protocol || (equippedId && !before) ? [] :
      compareGearBoosts({ boost: { ...baseStats, ...after.boost } }, before)
  };
}
