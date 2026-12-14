import { getMosaicUniverseCatalog } from './mosaicCityRuntime.js';
import { cityAtlasProgress, getUniverseHubId } from './mosaicCityAtlas.js';
import { MOSAIC_CHARACTER_MISSIONS, getMosaicCharacterMissionObjective, normalizeMosaicCharacterMissions } from './mosaicCharacterMissions.js';
import { filterCgCatalogByRegulation } from './cg/cgSchema.js';

export function progressRatio(done, total) {
  // Reserve 100% for an actual completion, even for very large catalogs.
  const percent = !total ? null : done === total ? 100 : Math.min(99.9, Math.round(done * 1000 / total) / 10);
  return { done, total, percent };
}

export function progressLabel(ratio, lang) {
  if (ratio.percent === null) return '—';
  if (!ratio.percent && ratio.done) return lang === 'fr' ? '< 0,1 %' : '< 0.1%';
  return lang === 'fr' ? String(ratio.percent).replace('.', ',') + ' %' : ratio.percent + '%';
}

const visibleHero = (hero, hidden, excluded) => hero.id === 'player_anchor'
  || (!hidden.has(hero.universe) && !excluded.has(hero.id));

export function traceCityProgress({ heroes, unlockedHeroes, hiddenUniverses, disabledHeroes, city }, lang) {
  const hidden = new Set(hiddenUniverses);
  const excluded = new Set(disabledHeroes);
  const visible = heroes.filter(hero => visibleHero(hero, hidden, excluded));
  const worlds = getMosaicUniverseCatalog(visible, unlockedHeroes);
  const progress = normalizeMosaicCharacterMissions(city);
  const atlas = cityAtlasProgress(worlds, progress);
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
    districts: progressRatio(atlas.complete, atlas.districts),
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
  for (const hero of heroes) {
    if (!hero.id || roster.has(hero.id) || !visibleHero(hero, hidden, excluded)) continue;
    roster.add(hero.id);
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
  return {
    next: story.find(row => !cleared(row)) || null,
    story: progress(story, cleared), heroes: progress([...roster], recruited), art: progress(series, collected),
    endings: progress(endings, row => seenEndings.has(row.id)),
    locks: progress(locks.filter(row => available.has(row.missionId)), row => completed.has(String(row.missionId))),
    modes: ['RPG','Tactics','Smash'].map(id => ({ id, ...progress(story.filter(row => row.mode === id), cleared) })).filter(row => row.total),
    worlds: [...worlds.values()].map(world => ({
      name: world.name, heroes: progress(world.team, recruited), art: progress(world.art, collected)
    }))
  };
}
