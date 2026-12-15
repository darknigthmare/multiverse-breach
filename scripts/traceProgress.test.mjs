import test from 'node:test';
import assert from 'node:assert/strict';
import { progressRatio, progressLabel, traceProgress, traceCityProgress, worldCollections } from '../src/game/traceProgress.js';
import { journalRecruitmentRoutes, matchJournalWorlds } from '../src/game/traceRecruitment.js';

test('one-recruit filter counts a full illustration series as one missing recruit and preserves totals', () => {
  const targets = [{ id: 'a', name: { fr: 'Élise', en: 'Elise' }, art: 15 }, { id: 'b', name: 'Grey', art: 0 }];
  const group = { name: 'Test', targets, art: progressRatio(30, 45), heroes: progressRatio(1, 3) };
  const locked = { ...group, name: 'Lock', art: progressRatio(29, 45), targets: [targets[0]] };
  const complete = { ...group, name: 'Full', art: progressRatio(45, 45), targets: [] };
  const all = [complete, locked, group];
  assert.deepEqual(worldCollections(all, 'art', 'last'), { ordered: [group], progress: progressRatio(1, 3) });
  assert.deepEqual(worldCollections(all, 'heroes', 'last').ordered, []);
  assert.deepEqual(matchJournalWorlds([group], 'heroes', 'elISE', 'fr'), [group]);
  assert.deepEqual(matchJournalWorlds([group], 'art', 'grey', 'en'), []);
  assert.deepEqual(matchJournalWorlds([group], 'heroes', 'grey', 'en'), [group]);
  assert.deepEqual(matchJournalWorlds(all, 'art', 'ful', 'fr'), [complete]);
});

test('journal recruitment respects ownership, campaign, reserve, disabled actors and multiverse access', () => {
  const data = {
    heroes: ['player_anchor', 'arca_bastion', 'other', 'story'].map(id =>
      ({ id, universe: 'Nexus de Convergence', campaignExclusive: id === 'story' })).concat([
      { id: 'tomas_grey', universe: 'Aevum Fracture' }, { id: 'elise_varenne', universe: 'Aevum Fracture' },
      { id: 'blocked', universe: 'Aevum Fracture' }, { id: 'hidden', universe: 'Hidden' }
    ]),
    completedStages: [1, 2, 3, 4, 5], disabledHeroes: ['blocked'], unlockedHeroes: ['elise_varenne'], hiddenUniverses: ['Hidden']
  };
  assert.deepEqual([...journalRecruitmentRoutes(data)], [['arca_bastion', 'recruit'], ['story', 'story'], ['tomas_grey', 'recruit']]);
  data.completedStages.push(6);
  assert.equal(journalRecruitmentRoutes(data).get('other'), 'recruit');
  data.hiddenUniverses.push('Aevum Fracture');
  assert.deepEqual([...journalRecruitmentRoutes(data)], [['arca_bastion', 'recruit'], ['story', 'story']]);
});

test('every recruit in the full catalogue has a route even before the mixed booster unlocks', async t => {
  const { HEROES_DB: heroes } = await import('../src/game/heroes.js');
  const roster = heroes.filter(hero => hero.id !== 'player_anchor');
  const routes = journalRecruitmentRoutes({
    heroes, unlockedHeroes: [], hiddenUniverses: [], disabledHeroes: [], completedStages: []
  });
  assert.equal(routes.size, roster.length);
  for (const hero of roster) {
    assert.equal(routes.get(hero.id), hero.campaignExclusive ? 'story' : 'recruit', hero.id);
  }
  const exclusive = roster.filter(hero => hero.campaignExclusive).length;
  t.diagnostic(`${routes.size} routes · ${routes.size - exclusive} dossiers · ${exclusive} campagne`);
});

test('the journal reserves 100% for completion and distinguishes missing and tiny totals', () => {
  for (const [done, total, fr, en] of [
    [0, 0, '—', '—'], [0, 12, '0 %', '0%'], [1, 3000, '< 0,1 %', '< 0.1%'],
    [4, 12, '33,3 %', '33.3%'], [1999, 2000, '99,9 %', '99.9%'], [12, 12, '100 %', '100%']
  ]) {
    assert.equal(progressLabel(progressRatio(done, total), 'fr'), fr);
    assert.equal(progressLabel(progressRatio(done, total), 'en'), en);
  }
});

const heroes = ['a', 'b', 'c', 'd', 'e'].map((id, i) => ({ id, universe: ['Ilyr', 'Ilyr', 'Valedor', 'Secret', 'Other'][i] }));
const missions = ['RPG', 'Tactics', 'Smash', 'Smash', 'Tactics']
  .map((mode, i) => ({ id: i + 1, universe: heroes[i].universe, mode }));
const locks = [2, 3, 4, 5].map(missionId => ({ missionId }));
const catalog = heroes.slice(0, 4).map(({ id, universe }) => ({
  characterId: id, universeName: { fr: universe }, unlock: { type: 'heroOwned', heroId: id }
}));
const profile = () => ({
  heroes: [...heroes, heroes[0]], unlockedHeroes: ['c', 'a', 'a', 'd', 'deleted'],
  completedStages: ['1', 1, 3, 4, 5, 94], hiddenUniverses: ['Secret'], disabledHeroes: ['b'], disabledStages: ['5']
});

test('counts visible missions, locks, heroes and artwork once, even with old or repeated save entries', () => {
  const data = profile();
  const copy = structuredClone(data);
  const summary = traceProgress(data, missions, locks, catalog);
  assert.deepEqual(summary.story, progressRatio(2, 3));
  assert.deepEqual(summary.next, missions[1]);
  assert.deepEqual(summary.locks, progressRatio(1, 2));
  assert.deepEqual(summary.heroes, progressRatio(2, 3));
  assert.deepEqual(summary.art, progressRatio(2, 2));
  assert.deepEqual(summary.modes.map(row => [row.id, row.percent]), [['RPG', 100], ['Tactics', 0], ['Smash', 100]]);
  assert.deepEqual(summary.worlds.map(row => [row.name, row.heroes.percent, row.art.percent]), [
    ['Ilyr', 100, 100], ['Valedor', 100, 100], ['Other', 0, null]
  ]);
  assert.deepEqual(data, copy);
});

test('recruiting, completing missions or changing regulation recalculates the correct denominators', () => {
  const data = profile();
  data.disabledHeroes = [];
  data.hiddenUniverses = [];
  data.disabledStages = [];
  const read = () => traceProgress(data, missions, locks, catalog);
  assert.deepEqual(read().art, progressRatio(3, 4));
  assert.deepEqual(read().heroes, progressRatio(3, 5));
  data.unlockedHeroes.push('b', 'e');
  data.completedStages.push('2');
  assert.deepEqual(read().art, progressRatio(4, 4));
  assert.deepEqual(read().heroes, progressRatio(5, 5));
  assert.equal(read().next, null);
  assert.equal(read().story.percent, 100);
  data.hiddenUniverses = heroes.map(h => h.universe);
  assert.equal(read().story.percent, null);
  assert.deepEqual(read().modes, []);
  assert.deepEqual(read().worlds, []);
  assert.equal(read().art.percent, null);
});

test('campaign endings use actual decisions, independently of stage completion', () => {
  const data = { ...profile(), completedStages: [1, 2, 3], endingHistory: ['seal', 'seal', 'retired'] };
  const result = traceProgress(data, missions, locks, catalog, [{ id: 'seal' }, { id: 'break' }]);
  assert.equal(result.story.percent, 100);
  assert.deepEqual(result.endings, progressRatio(1, 2));
});

test('only accessible districts and validated reports advance the city page', () => {
  const id = 'city-anchor-signature-v1';
  const universe = 'Nexus de Convergence';
  const hero = { id: 'player_anchor', name: 'Ancre', universe };
  const record = { districtId: 'universe-nexus-de-convergence', heroId: hero.id, universe, completedStepIds: [] };
  const city = { activeId: id, records: { [id]: record }, cityAtlas: {
    atrium: ['water', 'watch', 'awnings', 'water', 'no-such-view'],
    'universe-il yr': ['horizon'], 'universe-ilyr': ['horizon', 'residents']
  } };
  const cityItems = ['nexus_anchor_coil', 'arca_signal_lens'].map(id => ({ id, universe }));
  const data = { ...profile(), heroes: [hero, ...heroes], unlockedHeroes: [hero.id], city, cityItems };
  const read = () => traceCityProgress(data, 'fr');
  const initial = read();
  assert.deepEqual(initial.vistas, progressRatio(3, 15));
  assert.deepEqual(initial.districts, progressRatio(1, 5));
  assert.equal(initial.active.missionId, id);
  assert.ok(initial.active.text);
  assert.equal(initial.dossiers.done, 0);
  assert.equal(traceCityProgress({ ...data, disabledGear: ['arca_signal_lens'] }, 'fr').active, null);
  record.completed = true;
  assert.equal(read().active, null);
  assert.equal(read().dossiers.done, 0);
  data.unlockedHeroes.push('a');
  assert.deepEqual(read().vistas, progressRatio(5, 18));
  data.hiddenUniverses.push('Ilyr');
  assert.deepEqual(read().vistas, initial.vistas);
  assert.deepEqual(city.cityAtlas['universe-ilyr'], ['horizon', 'residents']);
});

test('world completion counts only eligible collections and ranks unrounded progress without altering the source', () => {
  const world = (name, n, d, a = 0, count = 0) => ({
    name, heroes: progressRatio(n, d), art: progressRatio(a, count)
  });
  const worlds = [
    world('Empty', 0, 1), world('Complete', 3, 3, 1, 1), world('Large', 2000, 3000, 2, 4),
    world('Few left', 2, 3, 10, 12), world('Closer', 2001, 3001, 2, 3)
  ];
  const before = structuredClone(worlds);
  assert.deepEqual(worldCollections(worlds, 'heroes').ordered.map(w => w.name),
    ['Closer', 'Few left', 'Large', 'Complete', 'Empty']);
  const partial = worldCollections(worlds, 'art', 'partial');
  assert.deepEqual(partial.progress, progressRatio(1, 4));
  assert.deepEqual(partial.ordered.map(w => w.name), ['Few left', 'Closer', 'Large']);
  assert.deepEqual(worldCollections(worlds, 'heroes', 'complete').ordered, [worlds[1]]);
  assert.deepEqual(worldCollections([worlds[0]], 'art'), { progress: progressRatio(0, 0), ordered: [] });
  assert.deepEqual(worlds, before);
});

test('world hints show missing recruits with their unlock counts and respect installed, hidden and disabled heroes', () => {
  const data = { ...profile(), disabledHeroes: [], unlockedHeroes: ['a'] };
  const rows = [...catalog, { ...catalog[1], id: 'bonus' }];
  const ilyr = () => traceProgress(data, [], [], rows).worlds.find(w => w.name === 'Ilyr');
  assert.equal(ilyr().preview.characterId, 'a');
  assert.equal(traceProgress(data, [], [], rows).worlds.find(w => w.name === 'Valedor').preview, null);
  assert.deepEqual(ilyr().targets, [{ id: 'b', name: 'b', art: 2 }]);
  data.disabledHeroes = ['b'];
  assert.deepEqual(ilyr().targets, []);
  data.disabledHeroes = [];
  data.unlockedHeroes.push('b');
  assert.deepEqual(ilyr().targets, []);
  data.hiddenUniverses = ['Ilyr'];
  assert.equal(ilyr(), undefined);
});
