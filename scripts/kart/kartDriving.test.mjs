import assert from 'node:assert/strict';
import test from 'node:test';
import { EngineRace } from '../../src/game/engineRace.js';
import { KART_JUMP_SECONDS, kartJumpHeight, kartWorldMatrix, transformPoint4 } from '../../src/game/kart/kart3DMath.js';

globalThis.Image = class { complete = false; naturalWidth = 0; };

function practiceRun() {
  const race = new EngineRace(960, 540);
  race.countdown = 0;
  race.opponents = [];
  for (const key of ['hazards', 'surfaceZones', 'fragmentPickups', 'itemBoxes', 'boostPads']) race.track[key] = [];
  return race;
}

function drive(race, keys, ticks) {
  race.setInput(keys);
  for (let i = 0; i < ticks; i++) race.update(1 / 60);
}

test('manual brakes override assist, a held accelerator and a boost pad, then accelerate on release', () => {
  for (const input of [{ autoAccel: true, down: true }, { w: true, s: true }]) {
    const race = practiceRun();
    Object.assign(race.player, { speed: 190, throttle: 1 });
    race.track.boostPads.push({ x: race.player.x, y: race.player.y });
    drive(race, input, 1);
    assert.ok(race.player.speed < 190);
    drive(race, input, 29);
    assert.equal(race.player.speed, 0);
    assert.equal(race.player.boost, 0);
    drive(race, { autoAccel: true }, 8);
    assert.ok(race.player.speed > 0);
  }
  const manual = practiceRun();
  drive(manual, { down: true }, 20);
  assert.ok(manual.player.speed < 0, 'manual reverse');
});

test('the start bonus requires a new press during the cue and a hold until launch', () => {
  for (const kind of ['perfect', 'automatic', 'early', 'late', 'released', 'cancelled', 'braking']) {
    const race = practiceRun();
    race.countdown = 1;
    drive(race, { autoAccel: true, up: kind === 'early' }, 30);
    drive(race, { autoAccel: true, up: !['automatic', 'late'].includes(kind) }, 22);
    if (kind === 'cancelled') race.setInput({}, { cancel: true });
    drive(race, { autoAccel: true, up: !['automatic', 'released', 'cancelled'].includes(kind), down: kind === 'braking' }, 10);
    assert.equal(race.player.boost > 0, kind === 'perfect', kind);
  }
});

for (const [ticks, duration] of [[38, 0], [39, 0.55], [66, 0.78], [105, 1.05]]) {
  test(`drifting ${ticks} ticks releases a single ${duration}s turbo at the displayed tier`, () => {
    const race = practiceRun();
    const kart = race.player;
    kart.speed = 180;
    for (let i = 0; i < ticks; i++) race.updateDrift(kart, { turn: 1, drift: true }, 1 / 60);
    const labels = [];
    const ctx = { fillText: text => labels.push(text), save() {}, restore() {}, fillRect() {} };
    race.drawDriftGauge(ctx, 0, 0, 160);
    assert.equal(labels[0], duration ? `TURBO ${[0, 0.55, 0.78, 1.05].indexOf(duration)}/3 · RELÂCHE` : 'CHARGE MINI-TURBO');
    let bursts = 0;
    race.spawnParticles = () => { bursts++; };
    drive(race, {}, 1);
    assert.equal(kart.boost, duration);
    drive(race, {}, 12);
    assert.equal(bursts, Number(duration > 0));
    assert.equal(kart.driftCharge, 0);
  });
}

test('only turning forward charges a drift; straightening preserves the charge without farming turbo', () => {
  const race = practiceRun();
  Object.assign(race.player, { speed: 180, throttle: 1 });
  drive(race, { autoAccel: true, space: true }, 45);
  assert.equal(race.player.driftCharge, 0);
  drive(race, { autoAccel: true, space: true, right: true }, 6);
  assert.ok(race.player.driftCharge > 0);
  const charge = race.player.driftCharge;
  drive(race, { autoAccel: true, space: true }, 5);
  assert.equal(race.player.driftCharge, charge);
  race.player.speed = -88;
  drive(race, { space: true, left: true }, 1);
  assert.equal(race.player.driftCharge, 0);
});

test('braking, focus cancellation, a spin or recovery never redeems the charge', () => {
  for (const interrupt of ['brake', 'cancel', 'spin', 'recover']) {
    const race = practiceRun();
    Object.assign(race.player, { speed: 180, drift: 1, driftCharge: 1.5, steerInput: 1, throttle: 1 });
    if (interrupt === 'cancel') {
      race.setInput({}, { cancel: true });
      assert.equal(race.player.steerInput, 0);
      assert.equal(race.player.throttle, 0);
    }
    if (interrupt === 'spin') race.player.spin = 0.8;
    if (interrupt === 'recover') race.recoverPlayer();
    drive(race, { down: interrupt === 'brake' }, 3);
    assert.equal(race.player.driftCharge, 0, interrupt);
    assert.equal(race.player.boost, 0, interrupt);
  }
});

test('the two views share a jump arc and drift yaw leaves the direction of travel intact', () => {
  const race = practiceRun();
  assert.equal(kartJumpHeight(0), 0);
  assert.equal(kartJumpHeight(KART_JUMP_SECONDS), 0);
  assert.equal(kartJumpHeight(KART_JUMP_SECONDS / 2), 16);
  const { player } = race;
  Object.assign(player, { angle: 0, drift: 1, steerInput: 1 });
  const front = transformPoint4(kartWorldMatrix(player, 1), [0, 0, -1]);
  assert.ok(front[0] > player.x && front[1] === 0 && front[2] > player.y);
  assert.equal(player.angle, 0);
  const positions = [];
  race.drawCharacterKart2D = (_ctx, _kart, _center, bottom) => positions.push(bottom);
  const ctx = { beginPath() {}, ellipse() {}, fill() {}, stroke() {} };
  race.drawRearPlayerKart(ctx);
  player.air = KART_JUMP_SECONDS / 2;
  race.drawRearPlayerKart(ctx);
  assert.equal(positions[0] - positions[1], 32);
});

test('air clears a ground hazard and a shield absorbs the whole initial contact', () => {
  const race = practiceRun();
  const { player } = race;
  Object.assign(player, { speed: 180, air: 0.5, shield: 1 });
  race.track.hazards = [{ x: player.x, y: player.y, r: 15, phase: 0 }];
  race.applyHazards(player);
  assert.equal(player.shield, 1);
  player.air = 0;
  race.applyHazards(player);
  assert.equal(player.shield, 0);
  race.applyHazards(player);
  assert.equal(player.spin, 0);
  assert.equal(player.speed, 180);
});

test('occupied slots leave pickups for the next racer and temporary traps expire on the exact tick', () => {
  const race = practiceRun();
  const { x, y } = race.player;
  race.track.itemBoxes = [{ x, y, respawn: 0 }];
  race.player.item = 'shield';
  race.track.hazards = [{ x, y, phase: 0, r: 16, temporary: 1 / 60 }];
  race.update(1 / 60);
  assert.equal(race.player.item, 'shield');
  assert.equal(race.track.itemBoxes[0].respawn, 0);
  assert.equal(race.track.hazards.length, 0);
  race.useItem();
  race.update(1 / 60);
  assert.ok(race.track.itemBoxes[0].respawn > 0);
});

test('post-finish coasting cannot overturn the order, collide or interfere with the rival objective', () => {
  const results = [];
  const race = new EngineRace(960, 540, result => results.push(result), 'nexus_suture_eight');
  const { player, opponents } = race;
  const rival = opponents.find(k => k.id === race.objective.rivalId);
  race.countdown = 0;
  race.time = 24;
  Object.assign(rival, { lap: race.track.laps, finished: true, finishTime: 20, speed: 0, item: 'pulse' });
  Object.assign(player, { lap: race.track.laps, finished: true, finishTime: 24, speed: 240,
    routeProgress: 0.05, x: rival.x + 2, y: rival.y });
  assert.equal(race.useKartItem(rival), false);
  race.resolveKartCollisions();
  assert.equal(player.x, rival.x + 2);
  race.update(1 / 60);
  const endTime = race.time;
  race.update(1 / 60);
  assert.equal(race.time, endTime);
  assert.equal(results.length, 1);
  assert.equal(results[0].rank, 2);
  assert.equal(results[0].objectiveComplete, false);
});
