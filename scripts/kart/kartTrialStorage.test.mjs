import test from 'node:test';
import assert from 'node:assert/strict';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { liveTrialDelta, MAX_POSES, sampleGhost } from '../../src/game/kart/kartTimeTrial.js';
import {
  accessTrialRecord, decodeTrialRecord, encodeTrialRecord, MAX_TRAIL_BYTES, mergeTrialRecords
} from '../../src/game/kart/kartTrialStorage.js';

globalThis.Image = class {};
const track = RACE_TRACKS.nexus_archive_loop;
function complete(id, onTrialRecord) {
  const engine = new EngineRace(960, 540, () => {}, id, {}, { color: '#aa4422' }, null, { timeTrial: true, onTrialRecord });
  engine.setInput({ laneAssist: true, autoAccel: true });
  for (let i = 0; i < 9000 && !engine.finished; i++) engine.update(1 / 60);
  assert.equal(engine.finished, true, id);
  return engine;
}

test('all catalogue tracks round-trip the driven lap, best sectors, pilot, livery and ghost trajectory', t => {
  const coverage = { tracks: 0, laps: 0, sectors: 0, poses: 0, frameBytes: 0, largestFrames: 0 };
  for (const current of Object.values(RACE_TRACKS)) {
    const reports = [];
    const e = complete(current.id, record => reports.push(record));
    assert.equal(reports.at(-1), e.trial.best, current.id);
    const raw = encodeTrialRecord(current, e.trial.best);
    const saved = decodeTrialRecord(current, structuredClone(raw));
    assert.ok(saved, current.id);
    assert.equal(saved.time, e.trial.best.time);
    assert.ok(Math.abs(saved.time - Math.min(...e.player.lapTimes)) < 1e-7, current.id);
    assert.equal(saved.kartSpec.heroId, e.player.kartSpec.heroId);
    assert.equal(saved.kartSpec.color, '#aa4422');
    assert.deepEqual(saved.gates, e.trial.best.gates);
    assert.equal(saved.fastest.length, current.checkpoints.length);
    saved.fastest.forEach((sector, i) => {
      const fastest = Math.min(...e.trial.laps.map(lap => lap.sectors[i]));
      assert.ok(Math.abs(sector - fastest) < 1e-7, current.id);
      coverage.sectors++;
    });
    assert.ok(raw.frames.byteLength <= MAX_TRAIL_BYTES);
    for (let i = 0; i < saved.poses.length; i++) {
      const stored = saved.poses[i], source = e.trial.best.poses[i];
      assert.ok(Math.hypot(stored.x - source.x, stored.y - source.y) < 0.0001, current.id);
      assert.equal(stored.cut, Boolean(source.cut));
      assert.ok(Math.abs(stored.time - source.time) < 0.00001);
      coverage.poses++;
    }
    assert.equal(sampleGhost(saved.poses, saved.time).progress, 1);
    coverage.tracks++;
    coverage.laps += e.player.lapTimes.length;
    coverage.frameBytes += raw.frames.byteLength;
    coverage.largestFrames = Math.max(coverage.largestFrames, raw.frames.byteLength);
  }
  assert.equal(coverage.tracks, Object.keys(RACE_TRACKS).length);
  t.diagnostic(JSON.stringify(coverage));
});

test('storage includes only validated numeric samples and a known catalogue identity', () => {
  const best = complete(track.id).trial.best;
  const encoded = encodeTrialRecord(track, best);
  assert.ok(!('kartSpec' in encoded));
  assert.equal(decodeTrialRecord(track, encoded, () => null), null);
  const malformed = [
    null, {}, { ...encoded, version: 2 }, { ...encoded, layout: -1 }, { ...encoded, heroId: '../other' },
    { ...encoded, time: Infinity }, { ...encoded, paint: 'not-a-color' },
    { ...encoded, gates: [] }, { ...encoded, fastest: [-1, ...encoded.fastest.slice(1)] },
    { ...encoded, frames: new Float32Array((MAX_POSES + 1) * 10) },
    { ...encoded, frames: encoded.frames.slice(0, -1) }
  ];
  for (const sample of malformed) assert.equal(decodeTrialRecord(track, sample), null);
  for (const [index, value] of [[0, 3], [1, NaN], [3, Infinity], [7, -1], [8, 4], [9, 2], [10, 0]]) {
    const altered = structuredClone(encoded);
    altered.frames[index] = value;
    assert.equal(decodeTrialRecord(track, altered), null);
  }
  assert.throws(() => encodeTrialRecord(track, { ...best, poses: Array(MAX_POSES + 1) }), RangeError);
});

test('a slower run can improve one device sector without replacing another tab’s faster ghost', () => {
  const saved = complete(track.id).trial.best;
  const slower = { ...saved, time: saved.time + 1, poses: [], fastest: [...saved.fastest] };
  slower.fastest[0] /= 2;
  const merged = mergeTrialRecords(saved, slower);
  assert.equal(merged.time, saved.time);
  assert.equal(merged.poses, saved.poses);
  assert.equal(merged.fastest[0], slower.fastest[0]);
  assert.deepEqual(merged.fastest.slice(1), saved.fastest.slice(1));
  assert.throws(() => mergeTrialRecords(saved, { ...slower, trackId: 'other' }), RangeError);
});

test('live gap compares elapsed time at equal road progress and skips discontinuities', () => {
  const a = { progress: 0.2, time: 3 }, b = { progress: 0.24, time: 4 };
  assert.equal(liveTrialDelta([a, b], 0.22, 3.25), -0.25);
  assert.equal(liveTrialDelta([a, b], 0.22, 3.75), 0.25);
  assert.equal(liveTrialDelta([a, { ...b, cut: true }], 0.22, 3.75), null);
  assert.equal(liveTrialDelta([a, { ...b, progress: 0.55 }], 0.22, 3.75), null);
  assert.equal(liveTrialDelta([], 0.2, 1), null);
});

test('a record is published at the verified lap, even before the driver finishes or retries', () => {
  const reports = [];
  const e = new EngineRace(960, 540, () => {}, track.id, {}, null, null,
    { timeTrial: true, onTrialRecord: lap => reports.push(lap) });
  e.setInput({ laneAssist: true, autoAccel: true });
  for (let i = 0; i < 4000 && !e.player.lap; i++) {
    assert.equal(reports.length, 0);
    e.update(1 / 60);
  }
  assert.equal(reports.length, 1);
  assert.equal(reports[0].time, e.player.lapTimes[0]);
  assert.equal(e.finished, false);
  e.dispose();
  assert.equal(e.onTrialRecord, null);
});

test('reversing over the line does not poison the next reference delta', () => {
  const { trial, player } = new EngineRace(960, 540, () => {}, track.id, {}, null, null, { timeTrial: true });
  player.routeProgress = 0.995;
  trial.update(player, 0.2);
  assert.equal(trial.poses.at(-1).progress, 0);
  player.routeProgress = 0.04;
  trial.update(player, 1);
  assert.equal(trial.poses.at(-1).progress, 0.04);
});

test('a runtime without IndexedDB reports storage failure without rejecting the gameplay operation', async () => {
  const unavailable = await accessTrialRecord(track, 'read');
  assert.equal(unavailable.status, 'unavailable');
});

test('a wider road accepts old ghosts on the same centreline only', () => {
  const best = complete(track.id).trial.best;
  const old = encodeTrialRecord({ ...track, roadWidth: track.previousRoadWidth }, best);
  assert.equal(decodeTrialRecord(track, old)?.time, best.time);
  const moved = track.waypoints.map((point, i) => i ? point : { ...point, x: point.x + 1 });
  assert.equal(decodeTrialRecord({ ...track, waypoints: moved }, old), null);
  assert.equal(decodeTrialRecord({ ...track, checkpoints: track.checkpoints.slice(1) }, old), null);
});
