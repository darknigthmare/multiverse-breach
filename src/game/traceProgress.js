import { getMosaicUniverseCatalog } from './mosaicCityRuntime.js';
import { accessibleDistricts, filterCityAtlas, getCityAtlasIndex } from './mosaicCityAtlas.js';
import { summarizeCityFlows } from './mosaicCityFlow.js';
import { summarizeCityRelays } from './mosaicCityRelays.js';
import { getMosaicCharacterMissionObjective, normalizeMosaicCharacterMissions } from './mosaicCharacterMissions.js';
import { getDistrictStories, getMirelleJourney } from './mosaicCityJourneys.js';
import { getMosaicResidentCatalog } from './mosaicResidents.js';
import { getLanternBook, nextCityLantern } from './mosaicLanterns.js';
import { filterCgCatalogByRegulation } from './cg/cgSchema.js';
import { progressRatio } from './progressRatio.js';
export { progressLabel, progressRatio } from './progressRatio.js';

const visibleHero = (hero, hidden, excluded) => hero.id === 'player_anchor'
  || (!hidden.has(hero.universe) && !excluded.has(hero.id));

export function traceCityProgress({ heroes, unlockedHeroes, hiddenUniverses, disabledHeroes, city, cityItems, disabledGear }, lang) {
  const hidden = new Set(hiddenUniverses);
  const excluded = new Set(disabledHeroes);
  const visible = heroes.filter(hero => visibleHero(hero, hidden, excluded));
  const worlds = getMosaicUniverseCatalog(visible, unlockedHeroes);
  const progress = normalizeMosaicCharacterMissions(city);
  const districts = accessibleDistricts(worlds, lang);
  const atlas = getCityAtlasIndex(districts, progress, lang);
  const closest = filterCityAtlas(atlas)[0];
  const vista = closest?.views.find(view => !view.seen);
  const relays = summarizeCityRelays(atlas.entries);
  const flows = summarizeCityFlows(atlas.entries, progress);
  const trial = atlas.entries.find(entry => entry.relay.opened && !entry.relay.bestMs);
  const residents = getMosaicResidentCatalog(visible, unlockedHeroes);
  const options = { residents, unlockedHeroIds: unlockedHeroes, items: cityItems, disabled: disabledGear, lang };
  const givers = new Map(visible.map(hero => [hero.id, hero]));
  const reports = Object.values(districts).flatMap(district => getDistrictStories(district, options))
    .filter(mission => givers.get(mission.heroId)?.universe === mission.universe)
    .map(mission => ({ ...getMosaicCharacterMissionObjective(progress, mission, lang),
      giver: givers.get(mission.heroId).name, universe: mission.universe, districtId: mission.districtId }));
  const started = reports.filter(row => row.status === 'active' || row.status === 'paused');
  started.sort((a, b) => b.index * a.total - a.index * b.total || (a.total - a.index) - (b.total - b.index)
    || Number(b.status === 'active') - Number(a.status === 'active'));
  const letter = getMirelleJourney(progress, lang);
  const lanterns = getLanternBook(progress, residents, districts, lang);
  const lantern = nextCityLantern(lanterns, residents, districts, progress);
  return {
    vistas: progressRatio(atlas.seen, atlas.total),
    districts: progressRatio(atlas.complete, atlas.entries.length),
    nextVista: vista ? { districtId: closest.district.id, vistaId: vista.id, label: closest.district.label, title: vista.title } : null,
    relays: progressRatio(relays.lit, relays.total),
    shortcuts: progressRatio(relays.opened, relays.districts),
    nextRelay: relays.next,
    trials: progressRatio(relays.timed, relays.districts),
    crossings: progressRatio(flows.done, flows.total),
    perfectCrossings: progressRatio(flows.perfect, flows.total),
    nextCrossing: flows.next,
    nextTrial: trial?.district,
    letter,
    lanterns: progressRatio(lanterns.installed.length, residents.length),
    // Meet, choose a workshop, collect three shards, then install the light.
    lantern: lantern && { id: lantern.hero.id, name: lantern.hero.name, districtId: lantern.destination,
      label: districts[lantern.destination].label, progress: progressRatio(lantern.steps, 6) },
    dossiers: progressRatio(reports.filter(row => row.status === 'completed').length, reports.length),
    nextReport: started[0] || reports.find(row => row.status === 'available'),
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
