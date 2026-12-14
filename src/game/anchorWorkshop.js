import { ANCHOR_STYLE_SLOTS, equipAnchorUnlock } from './anchorCustomization.js';
import { getUnlockableById, getUniverseUnlockables } from './universeUnlockables.js';
import { progressRatio } from './progressRatio.js';

const VISUAL_SLOTS = {
  hud: { key: 'hudThemes', label: { fr: 'HUD', en: 'HUD' } },
  ...ANCHOR_STYLE_SLOTS
};

// Resolve only owned, visible visuals. Putting a world in reserve suspends
// presentation without changing the saved loadout or its support character.
export function activeAnchorVisual(collection, kind, hiddenUniverses = []) {
  const ids = collection?.[ANCHOR_STYLE_SLOTS[kind]?.key];
  const id = collection?.customLoadout?.[kind];
  if (!id || !Array.isArray(ids) || !ids.includes(id)) return null;
  const item = getUnlockableById(kind, id);
  return item?.universe && !hiddenUniverses.includes(item.universe) ? item : null;
}

export function campaignVisuals(collection, hiddenUniverses) {
  return Object.fromEntries(['introPose', 'koEffect', 'victoryPose'].map(kind =>
    [kind, activeAnchorVisual(collection, kind, hiddenUniverses)]));
}

function workshopSlot(collection, hidden, kind, slot) {
  const values = Array.isArray(collection[slot.key]) ? collection[slot.key] : [];
  const unique = new Map();
  for (const value of values) {
    const item = kind === 'hud' ? value : getUnlockableById(kind, value);
    if (!item?.id || !item.universe || hidden.has(item.universe) || unique.has(item.id)) continue;
    if (kind === 'hud' && !getUniverseUnlockables(item.universe)) continue;
    unique.set(item.id, item);
  }
  const activeId = kind === 'hud' ? collection.activeHudTheme : collection.customLoadout?.[kind];
  const active = unique.get(activeId) || null;
  return { kind, ...slot, active, options: [...unique.values()], dormant: Boolean(activeId && !active) };
}

// Count coverage by slot, not by number of individual cards. Bonus variants
// from the same world must neither inflate the percentage nor disappear.
export function buildAnchorWorkshop(collection = {}, hiddenUniverses = []) {
  const hidden = new Set(hiddenUniverses);
  const slots = Object.entries(VISUAL_SLOTS).map(([kind, slot]) => workshopSlot(collection, hidden, kind, slot));
  const byWorld = new Map();
  for (const slot of slots) {
    for (const option of slot.options) {
      if (!byWorld.has(option.universe)) byWorld.set(option.universe, {});
      const items = byWorld.get(option.universe);
      if (!items[slot.kind] || option.id === slot.active?.id) items[slot.kind] = option.id;
    }
  }
  const worlds = Array.from(byWorld, ([universe, items]) => ({
    universe, items, progress: progressRatio(Object.keys(items).length, slots.length)
  })).sort((a, b) => b.progress.done - a.progress.done || a.universe.localeCompare(b.universe));
  return {
    slots, worlds,
    owned: progressRatio(slots.filter(slot => slot.options.length).length, slots.length),
    equipped: progressRatio(slots.filter(slot => slot.active).length, slots.length),
    rewards: slots.reduce((total, slot) => total + slot.options.length, 0),
    support: workshopSlot(collection, hidden, 'npcAssist', {
      key: 'npcAssists', label: { fr: 'Soutien de combat', en: 'Combat support' }
    })
  };
}

// A preset fills only the matching slots. Unrelated draft choices stay intact.
// Resetting the visual set never clears a dormant DLC slot or combat support.
export function stageAnchorStyles(slots, draft, choices) {
  const next = { ...draft };
  for (const { kind, active, dormant } of slots) {
    if (dormant || !Object.hasOwn(choices, kind)) continue;
    const before = active?.id || '';
    if (before === choices[kind]) delete next[kind];
    else next[kind] = { before, after: choices[kind] };
  }
  return next;
}

export function validAnchorDraft(slots, draft) {
  return Object.entries(draft).every(([kind, change]) => {
    const slot = slots.find(entry => entry.kind === kind);
    return slot && !slot.dormant && (slot.active?.id || '') === change?.before
      && (change.after === '' || slot.options.some(item => item.id === change.after));
  });
}

export function applyAnchorStyles(collection, draft, hiddenUniverses) {
  // Recheck the latest collection inside the state updater before publishing
  // the complete set. No partial application if ownership has since changed.
  const { slots } = buildAnchorWorkshop(collection, hiddenUniverses);
  if (!validAnchorDraft(slots, draft)) return collection;
  return Object.entries(draft).reduce((next, [kind, { after }]) =>
    equipAnchorUnlock(next, kind, after), collection);
}
