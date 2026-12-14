import assert from 'node:assert/strict';
import test from 'node:test';
import { raceObjectiveProgress, raceTrackPage, visibleRaceTracks } from '../../src/game/kart/visibleRaceTracks.js';
import { applyRaceResult } from '../../src/game/kartCareer.js';

const tracks = Array.from({ length: 26 }, (_, i) => ({
  id: 'loop-' + i, difficulty: i, objective: { type: 'podium' },
  name: { fr: 'Boucle ' + i, en: 'Loop ' + i }, universe: i < 13 ? 'Arc' : 'Sky'
}));

test('the objective counter skips unavailable, hidden, duplicate, free and stale tracks', () => {
  const choices = visibleRaceTracks([...tracks, tracks[0], { id: 'free', universe: 'Arc', difficulty: 5 },
    { id: 'absent', universe: 'DLC', objective: {} }], new Set(['Sky']), universe => universe !== 'DLC');
  const goals = raceObjectiveProgress(choices, { completedObjectives: {
    'loop-0': true, 'loop-1': 'true', free: true, absent: true, 'loop-24': true, missing: true
  }, bestTimes: { 'loop-3': 12 } });
  assert.equal(goals.total, 13);
  assert.deepEqual([...goals.completed], ['loop-0']);
  assert.deepEqual([...goals.remaining], tracks.slice(1, 13).map(track => track.id));
});

test('search in both languages and world filters run before paging unfinished objectives', () => {
  const { remaining } = raceObjectiveProgress(tracks, { completedObjectives: { 'loop-1': true } });
  assert.deepEqual(raceTrackPage(tracks, { remaining, page: 2 }).visible, [tracks[25]]);
  for (const query of [' Boucle ', 'LOOP', 'Arc']) {
    const page = raceTrackPage(tracks, { query, universe: 'Arc', remaining, page: 2 });
    assert.equal(page.current, 0);
    assert.equal(page.pages, 1);
    assert.deepEqual(page.visible, tracks.slice(0, 13).filter(track => track.id !== 'loop-1'));
  }
  assert.equal(raceTrackPage(tracks, { remaining, universe: 'Sky', query: 'Arc' }).matches.length, 0);
  assert.equal(remaining.size, 25);
});

test('only a successful objective leaves the list and replaying a loss never returns it', () => {
  const track = { ...tracks[0], universe: undefined };
  const finish = (career, objectiveComplete) => applyRaceResult(career, {
    time: 60, trackId: track.id, objectiveComplete, rewards: { xp: 0, fragments: 0, garageParts: 0 }
  });
  const pending = career => raceTrackPage([track], {
    universe: 'Nexus de Convergence', remaining: raceObjectiveProgress([track], career).remaining
  });
  const loss = finish({}, false);
  assert.deepEqual(pending(loss).visible, [track]);
  const win = finish(loss, true);
  assert.equal(pending(win).matches.length, 0);
  assert.equal(pending(finish(win, false)).visible.length, 0);
  assert.deepEqual(raceTrackPage([track]).visible, [track]);
  assert.equal(raceObjectiveProgress([], win).total, 0);
});

test('series keep authored tracks first and combine with search and goal filters', () => {
  const ids = ['prototype', 'original', 'adaptation'];
  const catalog = ids.map((id, i) => ({ ...tracks[i], fidelityStatus: id + '-unverified' }));
  const list = visibleRaceTracks([...catalog, tracks[20]], new Set(), () => true);
  assert.deepEqual(list.map(t => t.id), ['loop-20', 'loop-1', 'loop-2', 'loop-0']);
  assert.deepEqual(raceTrackPage(list, { series: 'nexus' }).visible, [tracks[20]]);
  ids.forEach((series, i) => {
    assert.deepEqual(raceTrackPage(list, { series, query: 'Boucle' }).visible, [catalog[i]]);
    assert.deepEqual(raceTrackPage(list, { series, remaining: new Set() }).visible, []);
  });
});
