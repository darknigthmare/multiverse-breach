import test from 'node:test';
import assert from 'node:assert/strict';
import { traceModes, traceObjectives } from '../src/game/traceModes.js';
import { progressRatio, traceProgress, traceCityProgress } from '../src/game/traceProgress.js';
import { GAME_DESTINATIONS } from '../src/game/gameDestinations.js';
import { applyExtinctionReport, extinctionVariantWins } from '../src/game/immersiveHubState.js';
import { recordCustomBattleResult } from '../src/game/customBattleHistory.js';
import { RACE_TRACKS } from '../src/game/engineRace.js';
import { visibleRaceTracks } from '../src/game/kart/visibleRaceTracks.js';
import { OC_CAMPAIGN_MISSIONS } from '../src/game/ocCampaign.js';

const base = {
  unlockedHeroes: [], completedStages: [8801, 8802], disabledHeroes: [], disabledStages: [], hiddenUniverses: [], heroes: []
};
const summary = data => traceProgress(data, OC_CAMPAIGN_MISSIONS, [], []);
const read = (activityProgress, raceCareer, data = base) => traceModes({ activityProgress, raceCareer },
  summary(data), traceCityProgress(data, 'fr'), visibleRaceTracks(RACE_TRACKS, new Set(data.hiddenUniverses)));
const report = (mode, id, result = 'victory') => ({ mode, reason: 'completed', runId: id, result });

test('all eight activities have a specific measure and an unknown history cannot become a completed activity', () => {
  const rows = read();
  assert.deepEqual(Object.keys(rows).sort(), GAME_DESTINATIONS.map(dest => dest.id).sort());
  for (const id of ['rpg', 'tactics', 'smash']) assert.equal(rows[id].total, 4);
  assert.equal(rows.rpg.done + rows.tactics.done + rows.smash.done, 2);
  assert.equal(rows.city.total, 12);
  assert.equal(rows.fighter.percent, null);
  assert.equal(rows.custom.known, false);
  assert.equal(rows.fps.done, 0);
  assert.equal(rows.kart.done, 0);
});

test('a fighter win rate is computed only over decided matches', () => {
  const rows = read({ fighterCareer: { wins: 2, losses: 1, bestCombo: 4 }, lifetimeWins: 900 });
  assert.deepEqual(rows.fighter, { ...progressRatio(2, 3), bestCombo: 4 });
  assert.equal(read({ fighterCareer: { wins: -1, losses: 'dozens' } }).fighter.percent, null);
});

test('only distinct finished formats count in custom and losing is still playing', () => {
  let progress = { customBattleFormats: [] };
  assert.equal(read(progress).custom.known, true);
  const modes = ['RPG', 'Smash', 'Tactics', 'Fighter'];
  for (const mode of modes) {
    for (const reason of ['abandoned', 'completed', 'completed']) {
      progress = recordCustomBattleResult(progress, { mode, reason, result: 'defeat' });
    }
  }
  assert.equal(read(progress).custom.percent, 100);
  assert.deepEqual(read(progress).custom.remaining, []);
});

test('all installed tracks use the same denominator as the garage, including Nexus tracks', () => {
  const tracks = visibleRaceTracks(RACE_TRACKS, new Set());
  assert.ok(tracks.some(track => track.id === 'nexus_archive_loop'));
  const saved = Object.fromEntries(tracks.map(track => [track.id, true]));
  const career = { completedObjectives: { ...saved, removed: true } };
  assert.deepEqual(read({}, career).kart, progressRatio(tracks.length, tracks.length));
  assert.equal(read({}, { bestTimes: { nexus_archive_loop: 65 } }).kart.done, 0);
  const hiddenUniverses = ['Nexus de Convergence'];
  const remaining = visibleRaceTracks(RACE_TRACKS, new Set(hiddenUniverses));
  assert.ok(remaining.length < tracks.length);
  assert.deepEqual(read({}, career, { ...base, hiddenUniverses }).kart, progressRatio(remaining.length, remaining.length));
  assert.equal(Object.keys(career.completedObjectives).length, tracks.length + 1);
  assert.deepEqual(visibleRaceTracks(RACE_TRACKS, new Set(), () => false), []);
});

test('Extinction counts first wins only, across JSON reloads, duplicate deliveries and subsequent losses', () => {
  let progress = {};
  const modes = ['extraction', 'infestation', 'hunt', 'last_signal'];
  for (const [index, mode] of modes.entries()) {
    const won = report(mode, 'won-' + index);
    progress = applyExtinctionReport(progress, won);
    assert.equal(applyExtinctionReport(progress, won), progress);
    assert.equal(applyExtinctionReport(progress, { ...won, mode: 'hunt' }), progress);
    progress = applyExtinctionReport(progress, report(mode, 'lost-' + index, 'defeat'));
    progress = JSON.parse(JSON.stringify(progress));
    assert.equal(read(progress).fps.percent, (index + 1) * 25);
  }
  assert.equal(progress.extinctionCareer.wins, 4);
  assert.equal(progress.extinctionCareer.runs, 8);
  assert.deepEqual(read(progress).fps.remaining, []);
});

test('legacy FPS saves credit only a proven last victory and preserve it after the next run', () => {
  const career = { wins: 67, runs: 94, receipts: ['old'], lastReport: report('hunt', 'old') };
  const data = { extinctionCareer: career };
  assert.equal(read(data).fps.incompleteHistory, true);
  assert.equal(read(data).fps.done, 1);
  assert.deepEqual(extinctionVariantWins({ ...career, receipts: [] }), []);
  assert.deepEqual(extinctionVariantWins({ receipts: ['x'], variantReceipts: { extraction: 'x', hunt: 'x', infestation: 'missing' } }), ['extraction']);
  const updated = applyExtinctionReport(data, report('infestation', 'new', 'defeat'));
  assert.deepEqual(extinctionVariantWins(updated.extinctionCareer), ['hunt']);
  assert.equal(read(updated).fps.incompleteHistory, true);
  assert.equal(career.variantReceipts, undefined);
});

function priorities(data, tracks = []) {
  const overview = traceProgress(data, OC_CAMPAIGN_MISSIONS, [], [], [{ id: 'seal' }, { id: 'merge' }]);
  const city = traceCityProgress(data, 'fr');
  return traceObjectives(data, overview, city, tracks, traceModes(data, overview, city, tracks));
}

test('every circuit can be the last missing objective, including the final catalogue page', t => {
  const tracks = visibleRaceTracks(RACE_TRACKS, new Set());
  const completedObjectives = Object.fromEntries(tracks.map(track => [track.id, true]));
  const data = { ...base, raceCareer: { completedObjectives } };
  for (const track of tracks) {
    completedObjectives[track.id] = false;
    const [target] = priorities(data, tracks);
    assert.deepEqual([target.kind, target.id], ['kart', track.id]);
    assert.deepEqual(target.progress, progressRatio(tracks.length - 1, tracks.length));
    assert.equal(completedObjectives[track.id], false);
    completedObjectives[track.id] = true;
  }
  assert.ok(!priorities(data, tracks).some(row => row.kind === 'kart'));
  t.diagnostic(tracks.length + ' final circuit selections');
});

test('each last unplayed format and unwon variant outranks an earlier campaign step', () => {
  const modes = ['RPG', 'Smash', 'Fighter', 'Tactics'];
  const variants = ['extraction', 'infestation', 'hunt', 'last_signal'];
  for (const [i, mode] of modes.entries()) {
    const variant = variants[i];
    const receipts = variants.filter(id => id !== variant);
    const data = { ...base, activityProgress: {
      customBattleFormats: modes.filter(id => id !== mode),
      extinctionCareer: { receipts, wins: 3, variantReceipts: Object.fromEntries(receipts.map(id => [id, id])) },
      fighterCareer: { wins: 99, losses: 1 }
    }};
    const list = priorities(data);
    assert.deepEqual(list.slice(0, 2).map(row => row.id), [variant, mode]);
    assert.ok(!list.some(row => row.kind === 'fighter'));
  }
  assert.ok(!priorities(base).some(row => row.kind === 'custom'), 'unknown activity stays unknown');
});

test('only the next canonical operation is offered and a blocked stage cannot be skipped', () => {
  const ids = OC_CAMPAIGN_MISSIONS.map(m => m.id);
  for (let i = 0; i < ids.length; ++i) {
    const data = { ...base, completedStages: ids.slice(0, i).map(String) };
    assert.equal(priorities(data).find(row => row.kind === 'story').id, ids[i]);
    const hidden = { ...data, disabledStages: [String(ids[i])] };
    assert.equal(summary(hidden).blocked, true);
    assert.ok(!priorities(hidden).some(row => row.destination === 'story'));
  }
  const done = { ...base, completedStages: ids, endingHistory: ['seal'] };
  assert.equal(priorities(done)[0].kind, 'endings');
  assert.ok(!priorities({ ...done, endingHistory: ['seal', 'merge'] }).some(row => row.kind === 'endings'));
  assert.ok(!priorities({ ...done, disabledStages: [ids.at(-1)] }).some(row => row.kind === 'endings'));
});

test('the city chooses the most advanced accessible district per activity without discovering it', () => {
  const city = {
    cityAtlas: { atrium: ['water'], threads: ['north', 'axis'], 'universe-hidden': ['horizon', 'residents'] },
    cityRelays: { forge: { A: true }, 'universe-hidden': { A: true, B: true } }
  };
  const saved = structuredClone(city);
  const goals = priorities({ ...base, city });
  const vista = goals.find(row => row.kind === 'vista');
  const relay = goals.find(row => row.kind === 'relay');
  assert.deepEqual([vista.districtId, vista.id, vista.progress], ['threads', 'south', progressRatio(3, 12)]);
  assert.deepEqual([relay.districtId, relay.id, relay.progress], ['forge', 'relay-B', progressRatio(1, 8)]);
  assert.deepEqual(city, saved);
});

test('priority uses exact ratios, ties break on remaining effort and full objectives drop out', () => {
  const city = { vistas: progressRatio(998, 999), nextVista: { districtId: 'v', vistaId: 'a' },
    relays: progressRatio(999, 1000), nextRelay: { districtId: 'r', relayId: 'relay-B' } };
  assert.equal(city.vistas.percent, city.relays.percent);
  const rows = { fps: { remaining: [] }, custom: { known: false } };
  const goals = () => traceObjectives({}, {}, city, [], rows).map(row => row.kind);
  assert.deepEqual(goals(), ['relay', 'vista']);
  city.vistas = progressRatio(1, 2);
  city.relays = progressRatio(2, 4);
  assert.deepEqual(goals(), ['vista', 'relay']);
  city.vistas = city.relays = progressRatio(4, 4);
  assert.deepEqual(goals(), []);
});
