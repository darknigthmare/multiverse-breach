import assert from 'node:assert/strict';
import test from 'node:test';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { sampleGhost } from '../../src/game/kart/kartTimeTrial.js';

globalThis.Image = class { complete = false; naturalWidth = 0; };

const nexusId = Object.keys(RACE_TRACKS).find(key => key.startsWith('kart-nexus-de-convergence-'));
const assisted = { laneAssist: true, autoAccel: true };
function solo(trackId = nexusId, referenceLap = null, onFinish = () => {}) {
  const engine = new EngineRace(960, 540, onFinish, trackId,
    { engine: 4, grip: 4, capacitor: 4, stabilizer: 4 }, null, null, { timeTrial: true, referenceLap });
  engine.setInput(assisted);
  return engine;
}

function advance(engine, done = () => engine.finished) {
  for (let n = 0; n < 9000 && !done(); n++) engine.update(1 / 60);
  assert.ok(done(), 'the player never reached the expected checkpoint');
}

test('solo uses the real course without opponents, random items, garage advantages or career payout', () => {
  const results = [];
  const e = solo(nexusId, null, result => results.push(result));
  const original = new EngineRace(960, 540, () => {}, nexusId);
  assert.deepEqual(e.track.routeChoices, original.track.routeChoices);
  assert.deepEqual(e.track.surfaceZones, original.track.surfaceZones);
  assert.ok(original.track.itemBoxes.length);
  assert.equal(e.track.itemBoxes.length, 0);
  assert.equal(e.track.fragmentPickups.length, 0);
  assert.equal(e.opponents.length, 0);
  assert.equal(e.player.maxSpeed, original.player.maxSpeed);
  e.updateGarage({ stabilizer: 3 });
  assert.deepEqual(e.garageStats, original.garageStats);
  e.update(1 / 60);
  assert.equal(e.trial.poses.length, 1, 'no recording during countdown');
  advance(e, () => e.time > 0);
  e.player.item = 'boost';
  assert.equal(e.useKartItem(e.player), false);
  advance(e);
  e.update(1 / 60);
  assert.equal(results.length, 1);
  const [report] = results;
  assert.equal(report.mode, 'TimeTrial');
  for (const field of ['rewards', 'rank', 'grade', 'objectiveComplete']) assert.ok(!(field in report));
  assert.equal(report.trial.best, Math.min(...report.lapTimes));
  assert.deepEqual(report.trial.laps.map(lap => lap.time), report.lapTimes);
  assert.equal(report.trial.laps[0].delta, null);
  assert.equal(report.trial.laps[1].delta, report.lapTimes[1] - report.lapTimes[0]);
  for (const lap of report.trial.laps) {
    assert.equal(lap.sectors.length, e.track.checkpoints.length);
    assert.ok(Math.abs(lap.sectors.reduce((sum, sector) => sum + sector, 0) - lap.time) < 1e-8);
  }
  assert.ok(report.trial.fastest.reduce((sum, t) => sum + t, 0) <= report.trial.best + 1e-8);
  assert.notEqual(report.trial.laps[0].sectors, e.trial.laps[0].sectors);
  assert.ok(!JSON.stringify(report).includes('poses'), 'recordings never leak into session reports');
  assert.equal(e.trial.ghost, null);
});

test('recorded poses are driven but never collide, draft, consume pads or affect lap receipts on replay', () => {
  const first = solo();
  advance(first);
  const reference = first.trial.best;
  const original = JSON.stringify(reference);
  const e = solo(nexusId, reference);
  advance(e, () => e.time > 0.22);
  assert.equal(e.trial.ghost.kartSpec, reference.kartSpec);
  assert.equal(e.trial.ghost.x, sampleGhost(reference.poses, e.time).x);
  assert.equal(e.trial.laps.length, 0);
  assert.equal(e.opponents.length, 0);
  advance(e, () => e.trial.split?.gate === 1);
  assert.equal(e.trial.split.delta, e.trial.split.time - reference.gates[0]);
  advance(e);
  assert.deepEqual(e.player.lapTimes, first.player.lapTimes);
  assert.deepEqual(e.player.routeTotals, first.player.routeTotals);
  assert.equal(e.slipstreamTimer, 0);
  assert.equal(e.trial.best, reference, 'an equal time keeps the current ghost');
  assert.equal(JSON.stringify(reference), original);
  const other = solo('nexus_suture_eight', reference);
  assert.equal(other.trial.best, null);
  advance(other);
  assert.equal(other.trial.best.trackId, 'nexus_suture_eight');
  e.dispose();
  assert.equal(e.trial, null);
  assert.equal(e.referenceLap, null);
});

test('every displayed timing gate is placed on the same ordered path fraction that awards a split', () => {
  for (const id of Object.keys(RACE_TRACKS)) {
    const e = solo(id);
    const count = e.track.checkpoints.length;
    assert.equal(e.trial.markers.length, count - 1);
    for (const marker of e.trial.markers) {
      const point = e.getTrackPointAhead({ segment: 0, t: 0 }, marker.gate / count * e.track.pathMetrics.totalLength);
      assert.ok(Number.isFinite(marker.angle));
      assert.ok(Math.hypot(marker.x - point.x, marker.y - point.y) < 1e-6, id);
    }
  }
});

test('the split updates only on forward gate receipts and replay never awards an unfinished lap', () => {
  const e = solo('nexus_suture_eight');
  advance(e, () => e.trial.split?.gate === 1);
  const split = e.trial.split;
  e.recoverPlayer();
  assert.equal(e.trial.split, split);
  assert.equal(e.trial.best, null);
  assert.equal(e.trial.ghost, null);
  e.update(1 / 60);
  assert.equal(e.trial.poses.at(-1).cut, true);
  advance(e, () => e.player.lap === 1);
  assert.equal(e.trial.best.gates.length, e.track.checkpoints.length);
  assert.equal(e.trial.best.gates.at(-1), e.player.lapTimes[0]);
  assert.equal(e.trial.elapsed, 0);
  const saved = e.trial.best;
  e.setInput({ autoAccel: true, down: true });
  advance(e, () => e.trial.elapsed > saved.time + 0.1);
  assert.equal(e.trial.ghost, null, 'a faster ghost cannot start a second lap by itself');
  assert.equal(e.trial.best, saved);
});

test('pose interpolation turns across the angle seam and never cuts across a portal or a recovery', () => {
  const a = { time: 0, x: 0, y: 5, angle: Math.PI - 0.1, air: 0.3, speed: 220, steerInput: -1, drift: 0 };
  const b = { ...a, time: 0.04, x: 10, angle: -Math.PI + 0.1, air: 0.26, steerInput: 1, drift: 1 };
  const mid = sampleGhost([a, b], 0.02);
  assert.ok(Math.abs(mid.angle - Math.PI) < 1e-8);
  assert.equal(mid.x, 5);
  assert.equal(mid.drift, 0.5);
  assert.equal(mid.steerInput, 0);
  assert.equal(sampleGhost([a, { ...b, cut: true }], 0.02), a);
  assert.equal(sampleGhost([a, { ...b, x: 780 }], 0.02), a);
  assert.equal(sampleGhost([a, b], 0.04), b);
  assert.equal(sampleGhost([a, b], 0.041), null);
  assert.equal(sampleGhost([a, b], -0.01), null);
});

test('a parked kart keeps a bounded trail with its original start and final timestamps', () => {
  const { trial, player } = solo();
  for (let i = 1; i < 60000; i++) trial.update(player, i / 60);
  assert.ok(trial.poses.length <= 2048);
  trial.completeLap(player, 1000);
  assert.equal(trial.best.poses[0].time, 0);
  assert.equal(trial.best.poses.at(-1).time, 1000);
});

test('the same elapsed time reproduces a hazard and its contact radius on consecutive laps', () => {
  const e = solo();
  advance(e, () => e.trial.elapsed >= 0.5);
  const hazard = e.track.hazards[0];
  const firstRadius = e.getHazardRadius(hazard);
  const ticks = Math.round(e.trial.elapsed * 60);
  advance(e, () => e.player.lap === 1);
  for (let i = 0; i < ticks; i++) e.update(1 / 60);
  const next = e.track.hazards[0];
  assert.ok(Math.hypot(hazard.x - next.x, hazard.y - next.y) < 1e-6);
  assert.ok(Math.abs(e.getHazardRadius(next) - firstRadius) < 1e-6);
});
