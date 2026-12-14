import test from 'node:test';
import assert from 'node:assert/strict';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { scoutKartRoute } from '../../src/game/kart/kartRecon.js';

test('stock kart has an objective-clearing assisted line on every circuit, with rivals and no browser', async t => {
  const counts = {};
  for (const id of Object.keys(RACE_TRACKS)) {
    const plan = await scoutKartRoute(id, {}, { pause: async () => {} });
    assert.ok(plan, id);
    assert.ok(plan.time > 0 && plan.rank >= 1 && plan.rank <= 4, id);
    const key = plan.kind + plan.horizon;
    counts[key] = (counts[key] || 0) + 1;
  }
  t.diagnostic(JSON.stringify(counts));
});

test('scouting rejects unknown tracks and cancelled requests', async () => {
  const request = new AbortController();
  request.abort();
  assert.equal(await scoutKartRoute('nexus_archive_loop', {}, request), null);
  assert.equal(await scoutKartRoute('unknown-track'), null);
});

test('the reference is reproducible with regular race controls and never steers or spends items for the player', async () => {
  const id = 'nexus_suture_eight';
  const linePlan = await scoutKartRoute(id, {});
  const race = new EngineRace(960, 540, undefined, id, {}, null, null, { scouting: true, linePlan });
  const control = new EngineRace(960, 540, undefined, id, {}, null, null, { scouting: true });
  assert.equal(race.opponents.length, 3);
  assert.deepEqual(race.getScoutLine(), []);
  let signs = 0;
  for (let frame = 0; frame < 60 * 90 && !race.finished; frame++) {
    const pad = race.getScoutTarget();
    const keys = { autoAccel: true, laneAssist: true, up: race.countdown > 0 && race.countdown < 0.6,
      left: pad?.side < 0, right: pad?.side > 0 };
    for (const engine of [race, control]) {
      engine.setInput(keys);
      if (engine.player.item) engine.useItem();
      engine.update(1 / 60);
    }
    const points = race.getScoutLine();
    if (points.length && pad) signs++;
    assert.ok(points.every(p => [p.x, p.y, p.angle].every(Number.isFinite)));
    assert.equal(race.player.x, control.player.x);
    assert.equal(race.player.y, control.player.y);
    assert.equal(race.player.item, control.player.item);
  }
  assert.ok(signs > 0);
  assert.ok(control.objective.complete);
  assert.equal(control.player.rank, linePlan.rank);
  assert.equal(control.player.finishTime, linePlan.time);
  assert.deepEqual(race.getScoutLine(), []);
  const trial = new EngineRace(960, 540, undefined, id, {}, null, null, { scouting: true, linePlan, timeTrial: true });
  assert.equal(trial.linePlan, null);
  assert.deepEqual(trial.getScoutLine(), []);
});

test('road markers yield to hazards, disappear during a spin and reset when switching tracks', () => {
  const race = new EngineRace(960, 540, undefined, 'nexus_archive_loop', {}, null, null, {
    scouting: true, linePlan: { kind: 'boost', horizon: 330 }
  });
  race.setInput({ autoAccel: true, laneAssist: true });
  for (let i = 0; i < 550 && !race.getScoutLine().length; i++) race.update(1 / 60);
  const [first] = race.getScoutLine();
  assert.ok(first);
  race.track.hazards = [{ x: first.x, y: first.y, r: 18 }];
  assert.ok(!race.getScoutLine().some(p => p.x === first.x && p.y === first.y));
  race.player.spin = 0.1;
  assert.deepEqual(race.getScoutLine(), []);
  race.setTrack('nexus_suture_eight');
  assert.equal(race.linePlan, null);
});
