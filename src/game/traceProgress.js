import { getMosaicUniverseCatalog } from './mosaicCityRuntime.js';
import { accessibleDistricts, filterCityAtlas, getCityAtlasIndex, getUniverseHubId } from './mosaicCityAtlas.js';
import { summarizeCityRelays } from './mosaicCityRelays.js';
import { MOSAIC_CHARACTER_MISSIONS, getMosaicCharacterMissionObjective, normalizeMosaicCharacterMissions } from './mosaicCharacterMissions.js';
import { filterCgCatalogByRegulation } from './cg/cgSchema.js';
import { progressRatio } from './progressRatio.js';
export { progressLabel, progressRatio } from './progressRatio.js';

const visibleHero = (hero, hidden, excluded) => hero.id === 'player_anchor'
  || (!hidden.has(hero.universe) && !excluded.has(hero.id));

export function traceCityProgress({ heroes, unlockedHeroes, hiddenUniverses, disabledHeroes, city }, lang) {
  const hidden = new Set(hiddenUniverses);
  const excluded = new Set(disabledHeroes);
  const visible = heroes.filter(hero => visibleHero(hero, hidden, excluded));
  const worlds = getMosaicUniverseCatalog(visible, unlockedHeroes);
  const progress = normalizeMosaicCharacterMissions(city);
  const atlas = getCityAtlasIndex(accessibleDistricts(worlds, lang), progress, lang);
  const closest = filterCityAtlas(atlas)[0];
  const vista = closest?.views.find(view => !view.seen);
  const relays = summarizeCityRelays(atlas.entries);
  const owned = new Set(unlockedHeroes);
  const givers = new Map(visible.filter(hero => owned.has(hero.id)).map(hero => [hero.id, hero]));
  const reports = [];
  for (const mission of MOSAIC_CHARACTER_MISSIONS) {
    const giver = givers.get(mission.heroId);
    if (giver?.universe !== mission.universe) continue;
    const districtId = getUniverseHubId(mission.universe);
    const objective = getMosaicCharacterMissionObjective(progress, {
      ...mission, districtId, anchorId: districtId + '-core'
    }, lang);
    reports.push({ ...objective, giver: giver.name, universe: mission.universe });
  }
  return {
    vistas: progressRatio(atlas.seen, atlas.total),
    districts: progressRatio(atlas.complete, atlas.entries.length),
    nextVista: vista ? { districtId: closest.district.id, vistaId: vista.id, label: closest.district.label, title: vista.title } : null,
    relays: progressRatio(relays.lit, relays.total),
    shortcuts: progressRatio(relays.opened, relays.districts),
    nextRelay: relays.next,
    dossiers: progressRatio(reports.filter(row => row.status === 'completed').length, reports.length),
    active: reports.find(row => row.status === 'active') || null
  };
}

export function traceProgress({ heroes, unlockedHeroes, completedStages, hiddenUniverses, disabledHeroes, disabledStages, endingHistory = [] },
  missions, locks, catalog, endings = []) {
  const completed = new Set(completedStages.map(String));
  const disabled = new Set(disabledStages.map(String));
  const hidden = new Set(hiddenUniverses);
  const excluded = new Set(disabledHeroes);
  const owned = new Set(unlockedHeroes.map(String));
  const seenEndings = new Set(endingHistory);
  const worlds = new Map();
  const roster = new Set();
  const names = new Map();
  for (const hero of heroes) {
    if (!hero.id || roster.has(hero.id) || !visibleHero(hero, hidden, excluded)) continue;
    roster.add(hero.id);
    names.set(hero.id, hero.name || hero.id);
    if (!worlds.has(hero.universe)) worlds.set(hero.universe, { name: hero.universe, team: [], art: [] });
    worlds.get(hero.universe).team.push(hero.id);
  }
  const series = filterCgCatalogByRegulation(catalog, { hiddenUniverses, disabledHeroes });
  const byHero = new Map([...worlds.values()].flatMap(world => world.team.map(id => [id, world])));
  for (const entry of series) byHero.get(entry.characterId)?.art.push(entry);
  const progress = (rows, predicate) => progressRatio(rows.filter(predicate).length, rows.length);
  const recruited = id => owned.has(id);
  const collected = entry => entry.unlock?.type === 'heroOwned' && owned.has(entry.unlock.heroId);
  const cleared = row => completed.has(String(row.id));
  const story = missions.filter(row => !disabled.has(String(row.id)) && !hidden.has(row.universe));
  const available = new Set(story.map(row => row.id));
  const firstUncleared = missions.find(row => !cleared(row));
  const blocked = Boolean(firstUncleared && !available.has(firstUncleared.id));
  return {
    next: blocked ? null : firstUncleared || null,
    blocked,
    canReviewEndings: !firstUncleared && missions.length > 0 && available.has(missions.at(-1).id),
    story: progress(story, cleared), heroes: progress([...roster], recruited), art: progress(series, collected),
    endings: progress(endings, row => seenEndings.has(row.id)),
    locks: progress(locks.filter(row => available.has(row.missionId)), row => completed.has(String(row.missionId))),
    modes: ['RPG','Tactics','Smash'].map(id => ({ id, ...progress(story.filter(row => row.mode === id), cleared) })).filter(row => row.total),
    worlds: [...worlds.values()].map(world => {
      const missing = new Map(world.team.filter(id => !recruited(id))
        .map(id => [id, { id, name: names.get(id), art: 0 }]));
      for (const { unlock } of world.art) {
        const target = unlock?.type === 'heroOwned' && missing.get(unlock.heroId);
        if (target) target.art++;
      }
      return {
        name: world.name, heroes: progress(world.team, recruited), art: progress(world.art, collected),
        preview: world.art.find(entry => entry.type === 'characterSolo' && collected(entry))
          || world.art.find(collected) || null,
        targets: [...missing.values()].sort((a, b) => b.art - a.art || a.id.localeCompare(b.id))
      };
    })
  };
}

// Count completed collections across all visible worlds before applying search.
// Compare exact fractions, so rounded ties never misorder the closest objectives.
export function worldCollections(worlds, metric = 'heroes', filter = 'all', lang = 'fr') {
  const eligible = worlds.filter(world => world[metric].total > 0);
  const state = ({ done, total }) => done === total ? 'complete' : done ? 'partial' : 'empty';
  const order = { partial: 0, complete: 1, empty: 2 };
  const complete = eligible.filter(world => state(world[metric]) === 'complete').length;
  const ordered = eligible.filter(world => {
    if (filter !== 'last') return filter === 'all' || state(world[metric]) === filter;
    const remaining = world.targets.filter(hero => metric === 'heroes' || hero.art > 0);
    return remaining.length === 1 && world[metric].total - world[metric].done ===
      (metric === 'heroes' ? 1 : remaining[0].art);
  })
    .sort((a, b) => {
      const x = a[metric], y = b[metric];
      return order[state(x)] - order[state(y)] || y.done * x.total - x.done * y.total
        || (x.total - x.done) - (y.total - y.done) || a.name.localeCompare(b.name, lang);
    });
  return { progress: progressRatio(complete, eligible.length), ordered };
}
