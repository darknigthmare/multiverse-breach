// Same order as the production plan. CG13 and CG15 each have two possible
// themes. A partial series retains its real slot numbers.
const slots = [
  ['characterSolo'], ['weaponSolo'], ['decorSolo'], ['coherentScene'],
  ['actionScene'], ['introPose'], ['victoryPose'], ['defeatPose'],
  ['beachFamily'], ['maidService'], ['goofy'], ['alignmentSwap'],
  ['genderSwap', 'iconicOutfitSwap'], ['zombieVersion'], ['firstStep', 'futureExperienced']
];

export const cgSlot = type => {
  const index = slots.findIndex(types => types.includes(type));
  return index < 0 ? '' : `CG${String(index + 1).padStart(2, '0')}`;
};

export const normalizeCgSearch = value => value.toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function cgSearchText(entry, typeLabel) {
  // Restrict search to public card metadata, including both languages.
  return normalizeCgSearch([
    entry.characterName, entry.characterId, entry.universeName, entry.universeKey,
    entry.title, typeLabel, cgSlot(entry.type)
  ].flatMap(field => typeof field === 'string' ? field : Object.values(field || {})).join(' '));
}

export const hasCgArtwork = record => Boolean(record?.unlocked && record.media?.imagePath);

// Reconcile a Journal shortcut against the gallery after DLC and save changes.
export function cgGalleryStart(records, artworkId) {
  const entry = artworkId && records.find(record =>
    record.definition.id === artworkId && hasCgArtwork(record))?.definition;
  return entry
    ? { family: entry.family, universe: entry.universeKey, availability: 'unlocked', preview: entry.id }
    : { family: 'Canon', universe: 'all', availability: 'all', preview: null };
}

export function cgSwipeStep(start, end) {
  if (!start || start.pointerId !== end.pointerId) return 0;
  const dx = end.clientX - start.clientX;
  const dy = end.clientY - start.clientY;
  if (Math.abs(dx) < 48 || Math.abs(dx) < 1.5 * Math.abs(dy)) return 0;
  return dx < 0 ? 1 : -1;
}

export function cgCharacterSeries(records, selected) {
  if (!selected) return [];
  return records.filter(record =>
    hasCgArtwork(record) &&
    record.definition.characterId === selected.characterId &&
    record.definition.universeKey === selected.universeKey
  ).sort((a, b) => cgSlot(a.definition.type).localeCompare(cgSlot(b.definition.type)));
}
