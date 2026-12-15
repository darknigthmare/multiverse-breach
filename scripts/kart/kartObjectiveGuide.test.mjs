import test from 'node:test';
import assert from 'node:assert/strict';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { kartObjectiveGuide } from '../../src/game/kart/kartObjectiveGuide.js';
import { KART_MODEL_SCALE } from '../../src/game/kart/kartModel.js';

const race = (id = 'nexus_archive_loop', options = {}) =>
  new EngineRace(960, 540, undefined, id, {}, null, null, { scouting: true, ...options });
const dt = 1 / 60;

test('every race has a live objective target and an attainable manual slipstream burst under regular input', t => {
  const guides = {}, bursts = {};
  for (const id of Object.keys(RACE_TRACKS)) {
    let succeeded = false;
    for (const line of ['centre', 'boost', 'shield', 'launch']) {
      const e = race(id, { linePlan: { kind: line, horizon: 330 } });
      try {
        assert.equal(kartObjectiveGuide(e), null);
        for (let i = 0; i < 90 * 60 && !e.finished; i++) {
          const pad = e.getScoutTarget();
          const press = e.draftWindow > 0;
          e.setInput({ autoAccel: true, laneAssist: true,
            left: pad?.side < 0, right: pad?.side > 0,
            up: press || (line === 'launch' && e.countdown > 0 && e.countdown < .6) });
          e.update(dt);
          if (i === 160 && line === 'centre') {
            const guide = kartObjectiveGuide(e);
            assert.ok(guide?.title && guide?.text && Number.isFinite(guide.point?.x) && Number.isFinite(guide.point?.y), id);
            guides[e.objective.type] = (guides[e.objective.type] || 0) + 1;
          }
          if (e.draftBursts) {
            assert.ok(press && e.draftBursts === 1 && !e.draftWindow, id);
            bursts[line] = (bursts[line] || 0) + 1;
            succeeded = true;
            break;
          }
        }
      } finally { e.dispose(); }
      if (succeeded) break;
    }
    assert.ok(succeeded, id);
  }
  t.diagnostic(JSON.stringify({ guides, bursts }));
});

test('the podium threshold follows P3 when chasing and P4 when defending even on a different lap', () => {
  const e = race();
  e.raceState = 'running';
  const [first, second, third] = e.opponents;
  Object.assign(first, { rank: 1, progress: 2.5 });
  Object.assign(second, { rank: 2, progress: 2.1 });
  Object.assign(third, { rank: 3, progress: 1.01 });
  Object.assign(e.player, { rank: 4, progress: .99 });
  const chase = kartObjectiveGuide(e);
  assert.equal(chase.point, third);
  assert.equal(chase.text, 'Retard ' + Math.round(e.track.pathMetrics.totalLength * .02 / KART_MODEL_SCALE) + ' m');
  e.player.rank = 2;
  e.player.progress = 2.3;
  second.rank = 3;
  third.rank = 4;
  const defend = kartObjectiveGuide(e);
  assert.equal(defend.point, third);
  assert.match(defend.text, /^Marge/);
  assert.equal(e.getTelemetry().rival.rank, 1);
});

test('the rival marker sticks to Loom through changes in rank and disappears when Loom finishes', () => {
  const e = race('nexus_suture_eight');
  e.lang = 'en';
  e.raceState = 'running';
  const loom = e.opponents.find(k => k.id === 'loom');
  e.player.rank = 4;
  loom.rank = 1;
  assert.equal(kartObjectiveGuide(e).point, loom);
  loom.finished = true;
  assert.equal(kartObjectiveGuide(e).point, null);
  assert.equal(kartObjectiveGuide(e).text, 'Finished');
});

for (const id of ['anchor_market_dash', 'portal_hairpin_ritual']) {
  test(id + ' follows road order, removes collected markers, defers misses and respects the final lap', () => {
    const e = race(id);
    e.raceState = 'running';
    const markers = e.objective.markers;
    const first = kartObjectiveGuide(e).point;
    assert.equal(first, id === 'anchor_market_dash' ? markers[3] : markers[0]);
    const { player } = e;
    player.x = first.x;
    player.y = first.y;
    e.updateObjectiveState();
    assert.notEqual(kartObjectiveGuide(e).point, first);
    player.routeProgress = .98;
    assert.equal(kartObjectiveGuide(e).title, 'Tour suivant');
    player.lap = e.track.laps - 1;
    assert.equal(kartObjectiveGuide(e).point, undefined);
    assert.equal(e.objective.failed, false);
    e.objective.complete = true;
    assert.equal(kartObjectiveGuide(e), null);
  });
}

test('time-limit pace wraps with the target lap, preserves a signed margin and never issues a result', () => {
  const e = race('fragment_frostway');
  e.raceState = 'running';
  e.player.progress = .5;
  e.time = e.objective.seconds / e.track.laps;
  const behind = kartObjectiveGuide(e);
  assert.equal(behind.text, 'Retard 15,3 s');
  assert.equal(behind.point.x, e.track.waypoints[0].x);
  e.player.progress = 1.5;
  assert.equal(kartObjectiveGuide(e).text, 'Avance 15,3 s');
  assert.equal(e.objective.complete, false);
  e.time = e.objective.seconds + dt;
  e.updateObjectiveState();
  assert.equal(kartObjectiveGuide(e), null);
});

function inWake(held = false) {
  const e = race();
  e.countdown = 0;
  e.raceState = 'running';
  Object.assign(e.player, { x: 80, y: 80, speed: 150, angle: 0 });
  Object.assign(e.opponents[0], { x: 160, y: 80, angle: 0 });
  for (let i = 0; i < 24; i++) e.applySlipstream(dt, false, held);
  assert.equal(e.draftWindow, 1.25);
  return e;
}

test('a held trigger cannot redeem a charge until released and pressed again, once per wake', () => {
  const e = inWake(true);
  e.requestDraftTap();
  e.applySlipstream(dt, false, true);
  assert.equal(e.draftBursts, 0);
  const pad = { index: 0, id: 'test', mapping: 'standard', buttons: [] };
  const advance = () => {
    e.setInput({ autoAccel: true }, { gamepads: [pad] });
    e.applySlipstream(dt, false, e.getPlayerInput().manualAccel);
  };
  advance();
  pad.buttons[7] = { value: .85 };
  advance();
  assert.equal(e.player.speed, 192);
  assert.equal(e.player.boost, .9);
  for (let i = 0; i < 90; i++) e.applySlipstream(dt, false, i % 2 === 0);
  assert.equal(e.getRaceSummary().draftBursts, 1);
  assert.equal(e.draftWindow, 0);
  e.reset();
  assert.equal(e.draftBursts, 0);
});

test('a short tap survives between physics frames and remains usable just after leaving the wake', () => {
  const e = inWake();
  e.opponents = [];
  for (let i = 0; i < 60; i++) e.applySlipstream(dt);
  e.requestDraftTap();
  e.applySlipstream(dt);
  assert.equal(e.draftBursts, 1);
});

test('expired taps, braking, spin, recovery, cancellation and trial races cannot spend a burst', () => {
  for (const cancel of [
    e => { for (let i = 0; i < 75; i++) e.applySlipstream(dt); },
    e => e.applySlipstream(dt, true),
    e => { e.player.spin = 1; e.applySlipstream(dt); },
    e => e.recoverPlayer(),
    e => { e.requestDraftTap(); e.setInput({}, { cancel: true }); }
  ]) {
    const e = inWake();
    cancel(e);
    e.requestDraftTap();
    e.applySlipstream(dt, false, true);
    assert.equal(e.draftBursts, 0);
  }
  const trial = race('nexus_archive_loop', { timeTrial: true });
  trial.setInput({ autoAccel: true, laneAssist: true });
  for (let i = 0; i < 300; i++) trial.update(dt);
  assert.equal(kartObjectiveGuide(trial), null);
  assert.equal(trial.draftWindow, 0);
  assert.equal(trial.getRaceSummary().draftBursts, undefined);
});
