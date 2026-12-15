import * as arena from '../src/game/extinctionArena.js';
import * as resonance from '../src/game/extinctionResonance.js';
import * as roles from '../src/game/extinctionRoles.js';
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { tickExtinctionProtocols, mitigateExtinctionProtocolDamage, damageExtinctionEnemy, getExtinctionProtocolSpeedFactor } from '../src/game/extinctionSignatures.js';
import * as directives from '../src/game/extinctionFieldDirectives.js';
import { createFixedStepClock } from '../src/game/fixedStepClock.js';
import { tickExtinctionRelayOperation } from '../src/game/extinctionRelayOperation.js';
import { getExtinctionHazardAlert } from '../src/game/extinctionHazards.js';
import { drawExtinctionEnemy, getExtinctionEnemyFrame } from '../src/game/extinctionEnemies.js';

const hub = readFileSync(new URL('../src/components/HubScreen.jsx', import.meta.url), 'utf8');
const extinction = hub.slice(hub.indexOf('function ExtinctionRoyale('));
const loopStart = extinction.indexOf('for (let step = 0; step < simulationSteps');
const simulationSource = extinction.slice(loopStart, extinction.indexOf('      ctx.save();', loopStart));
assert.ok(loopStart >= 0 && simulationSource.includes('state.t += 1;'));
// Execute the actual simulation block from the component; rendering is excluded.
const compileUpdate = new Function('tickExtinctionProtocols', 'mitigateExtinctionProtocolDamage', 'damageExtinctionEnemy', 'tickExtinctionRelayOperation', 'getExtinctionProtocolSpeedFactor', ...Object.keys(arena), ...Object.keys(resonance), ...Object.keys(roles), ...Object.keys(directives), `return function update(state, simulationSteps, finishRun) {
  const runMode = 'extraction', lang = 'en';
  const selectedHero = { stats: { spd: 6 }, category: 'marine' };
  const EXTINCTION_BEACON_TARGET = 3, EXTINCTION_INFESTATION_TARGET_FRAMES = 5400;
  const sound = { playSfx() {} };
  const setRunSnapshot = () => {}, buildRunSnapshot = () => ({});
  const buildEnemies = () => [], buildLoot = () => [], triggerEnemyDrop = () => {};
  const projectWorld = (enemy, current) => ({ dist: Math.hypot(enemy.wx - current.px, enemy.wy - current.py) });
  ${simulationSource}
};`);
const update = compileUpdate(tickExtinctionProtocols, mitigateExtinctionProtocolDamage, damageExtinctionEnemy, tickExtinctionRelayOperation, getExtinctionProtocolSpeedFactor, ...Object.values(arena), ...Object.values(resonance), ...Object.values(roles), ...Object.values(directives));

const makeState = () => ({
  phase: 'running', t: 0, hp: 10000, armor: 0, wave: 1, zone: 1,
  muzzle: 12, reloadPulse: 18, dash: 30, scan: 0, turret: 0,
  skillCooldown: 180, hitMarkerTimer: 8, screenShake: 6,
  px: 0, py: 0, vx: 0, vy: 0, angle: 0, turnVel: 0,
  moveKeys: { forward: true }, loot: [], glitchZones: [],
  enemies: [{ kind: 'Traqueur', wx: 30, wy: 30, hp: 100, maxHp: 100, dmg: 0, speed: 0 }]
});

const arenaState = (px, py) => ({
  ...makeState(), px, py, arena: arena.EXTINCTION_ARENA, jumpVelocity: 0, jumpHeight: 0, clearedPads: []
});

test('the FPS simulation applies each marked surface and removes its effect on exit', () => {
  const terrain = resonance.createExtinctionResonance(arena.EXTINCTION_ARENA, 'Ilyr Concordat');
  const [choir, voice] = terrain.circles;
  const state = { ...arenaState(choir.wx, choir.wy), arena: terrain, moveKeys: {} };
  update(state, 10, assert.fail);
  assert.equal(state.skillCooldown, 160);
  assert.equal(state.circle.effect, 'chorus');
  Object.assign(state, { px: voice.wx, py: voice.wy, glitchZones: [{ ...voice, r: 1, timer: 1 }] });
  update(state, 1, assert.fail);
  assert.equal(state.hp, 10000 - 11);
  assert.equal(state.skillCooldown, 159);
  assert.equal(state.circle.effect, 'haven');
  Object.assign(state, { px: 0, py: 0, glitchZones: [{ wx: 0, wy: 0, r: 1, timer: 1 }] });
  update(state, 1, assert.fail);
  assert.equal(state.hp, 10000 - 11 - 22);
  assert.equal(state.circle, null);
  const nexus = resonance.createExtinctionResonance(arena.EXTINCTION_ARENA, 'Nexus de Convergence');
  const { wx, wy } = nexus.circles[0];
  const normal = arenaState(wx, wy);
  const accelerated = { ...arenaState(wx, wy), arena: nexus };
  update(normal, 1, assert.fail);
  update(accelerated, 1, assert.fail);
  assert.ok(Math.abs(accelerated.vy - 1.25 * normal.vy) < 1e-9);
});

const closeContact = (t, heroCategory = 'hacker') => ({
  ...arenaState(0, 0), t, heroCategory, moveKeys: {}, hp: 100, maxHp: 100, skillCooldown: 0,
  enemies: [{ kind: 'Traqueur', wx: 0, wy: 0.5, hp: 1000, maxHp: 1000, dmg: 18, speed: 0 }]
});

test('the last 18 ticks of real contact allow one parry, with separate movement and cooldown prompts', () => {
  const state = closeContact(51);
  assert.equal(roles.getExtinctionContactCue(state), null);
  update(state, 1, assert.fail);
  assert.equal(roles.getExtinctionContactCue(state), 'counter');
  assert.equal(roles.activateExtinctionRole(state), true);
  assert.equal(roles.getExtinctionContactCue(state), 'covered');
  update(state, 18, assert.fail);
  assert.equal(state.hp, 100);
  assert.equal(state.parries, 1);
  assert.equal(roles.getExtinctionContactCue(state), 'parried');
  update(state, 52, assert.fail);
  assert.equal(roles.getExtinctionContactCue(state), 'move');
  update(state, 18, assert.fail);
  assert.equal(state.hp, 82);
  assert.equal(state.parries, 1);
});

test('the parry ring fills inside the reserved reticle and never alters combat or the camera', () => {
  const arcs = [];
  let transform = null, saves = 0;
  const ctx = {
    save() { saves++; }, restore() { saves--; }, setTransform(...values) { transform = values; },
    beginPath() {}, arc(x, y, radius, start, end) { arcs.push({ radius, angle: end - start }); },
    stroke() { assert.ok(arcs.at(-1).radius + this.lineWidth / 2 <= 18); }
  };
  const state = closeContact(52);
  roles.drawExtinctionContactRing(ctx, state, 390, 844);
  assert.equal(arcs.length, 0);
  for (const t of [52, 69]) {
    state.t = t;
    state.contactCue = roles.getExtinctionContactCue(state);
    const before = structuredClone(state);
    roles.drawExtinctionContactRing(ctx, state, 390, 844);
    assert.deepEqual(transform, [1, 0, 0, 1, 195, 422]);
    assert.equal(saves, 0);
    assert.deepEqual(state, before);
  }
  assert.ok(arcs[1].angle > arcs[0].angle);
});

test('early casts, dodged contacts and hidden opponents cannot earn parries', () => {
  const early = closeContact(51);
  roles.activateExtinctionRole(early);
  update(early, 19, assert.fail);
  assert.equal(early.hp, 82);
  assert.equal(roles.getExtinctionRoleReadout(early).parries, 0);
  const escaped = closeContact(52);
  roles.activateExtinctionRole(escaped);
  escaped.px = 4;
  update(escaped, 19, assert.fail);
  assert.equal(roles.getExtinctionRoleReadout(escaped).parries, 0);
  assert.equal(escaped.parryAt, null);
  const blocked = closeContact(52);
  blocked.arena = { ...blocked.arena, obstacles: [{ kind: 'pylon', x: -1, w: 2, y: 0.2, h: 0.1, height: 3 }] };
  assert.equal(roles.getExtinctionContactCue(blocked), null);
  assert.equal(roles.extinctionContactPressure(blocked), 0);
});

test('role effects expire on simulation ticks and instant recovery converts only overflow to armor', () => {
  const dome = closeContact(0, 'guardian');
  roles.activateExtinctionRole(dome);
  update(dome, 70, assert.fail);
  assert.equal(dome.hp, 100);
  update(dome, 70, assert.fail);
  assert.equal(dome.hp, 82);
  const medic = { ...arenaState(0, 0), moveKeys: {}, heroCategory: 'medic', hp: 10, maxHp: 100, skillCooldown: 0 };
  roles.activateExtinctionRole(medic);
  assert.equal(medic.hp, 22);
  update(medic, 239, assert.fail);
  assert.equal(medic.hp, 40);
  update(medic, 61, assert.fail);
  assert.equal(medic.hp, 46);
  const full = closeContact(0, 'horror');
  roles.activateExtinctionRole(full);
  assert.equal(full.hp, 100);
  assert.equal(full.armor, 10);
});

test('sprint speeds real movement, steps follow held direction, and a blocked step preserves readiness', () => {
  const sprint = { ...arenaState(0, 0), heroCategory: 'racer', skillCooldown: 0 };
  const walk = structuredClone(sprint);
  roles.activateExtinctionRole(sprint);
  update(sprint, 12, assert.fail);
  update(walk, 12, assert.fail);
  assert.ok(sprint.py > walk.py * 1.2);
  const step = { ...arenaState(7.5, 0), heroCategory: 'slayer', skillCooldown: 0, moveKeys: { strafeRight: true } };
  assert.equal(roles.activateExtinctionRole(step), false);
  assert.equal(step.skillCooldown, 0);
  step.moveKeys = { strafeLeft: true };
  assert.equal(roles.activateExtinctionRole(step), true);
  assert.ok(Math.abs(step.px - 5.1) < 0.001);
  assert.equal(step.py, 0);
});

test('the four mission meters use completed objectives and switch to the live champion', () => {
  const state = { ...closeContact(181), wave: 2, beaconsStabilized: 2 };
  for (const [runMode, kind, value, max] of [['extraction', 'beacon', 2, 3], ['last_signal', 'signal', 1, 4],
    ['hunt', 'trail', 1, 2], ['infestation', 'time', 3, 60]]) {
    assert.deepEqual(roles.getExtinctionMissionMeter({ ...state, runMode }), { kind, value, max, living: 1 });
  }
  state.enemies.push({ kind: 'Champion de Trame', hp: 100, maxHp: 400 });
  assert.deepEqual(roles.getExtinctionMissionMeter(state), { kind: 'boss', value: 100, max: 400, living: 2 });
});

test('Extinction circuit rewards three distinct airborne crossings once, never pad contact alone', () => {
  const state = arenaState(-4.4, 0);
  for (const [i, pad] of ['west', 'east', 'bridge', 'west'].entries()) {
    Object.assign(state, { px: pad === 'bridge' ? 0 : pad === 'east' ? 4.4 : -4.4, py: pad === 'bridge' ? 9.5 : 0, vx: 0, vy: 0 });
    update(state, 9, assert.fail);
    assert.equal(state.launchPad, pad);
    assert.equal(state.clearedPads.length, Math.min(i, 3));
    update(state, 32, assert.fail);
    assert.equal(state.jumpHeight, 0);
    assert.equal(state.clearedPads.length, Math.min(i + 1, 3));
    assert.equal(state.armor, i < 2 ? 0 : 25);
  }
  assert.deepEqual(state.clearedPads, ['west', 'east', 'bridge']);
  const missed = arenaState(-4.4, 0);
  update(missed, 9, assert.fail);
  missed.moveKeys = { strafeRight: true };
  update(missed, 36, assert.fail);
  assert.deepEqual(missed.clearedPads, []);
});

test('Low rails block walking, support landing and permit jumping, tall columns block even long dashes', () => {
  const state = arenaState(0, 18);
  update(state, 16, assert.fail);
  assert.ok(state.py >= 18.8 && state.py < 19.3);
  assert.ok(arena.jumpExtinction(state));
  update(state, 10, assert.fail);
  assert.ok(state.jumpHeight > 0.45 && state.py > 19.3);
  assert.ok(!arena.jumpExtinction(state));
  state.vy = 0;
  state.moveKeys = {};
  update(state, 26, assert.fail);
  assert.equal(state.jumpHeight, 0.45);
  state.moveKeys = { forward: true };
  update(state, 28, assert.fail);
  assert.ok(state.py > 20 && state.jumpHeight === 0);

  const corner = arenaState(-6, 5);
  const wall = arena.getExtinctionTravel({ ...corner, jumpHeight: 1 }, 0, 16);
  assert.ok(wall.hitY && wall.y < 7.2);
  const slide = arena.getExtinctionTravel({ ...corner, py: wall.y }, 3, 1);
  assert.ok(slide.hitY && slide.x > -4 && slide.y > wall.y);
  assert.equal(arena.hasExtinctionSight(corner, { wx: -6, wy: 10 }), false);
  assert.equal(arena.hasExtinctionSight(arenaState(0, 18), { wx: 0, wy: 22 }), true);
});

test('Extinction pursuers take an open route around rails and columns and high-wave spawns stay playable', () => {
  for (const [x, start, end] of [[0, 14, 9.8], [-6, 9, 4], [3, 25, 1]]) {
    const state = arenaState(x, end);
    let enemy = { wx: x, wy: start };
    for (let frame = 0; frame < 800; frame++) {
      enemy = arena.advanceExtinctionPursuit(state, enemy, 0.055, 0);
      assert.ok(state.arena.obstacles.every(box => enemy.wx < box.x || enemy.wx > box.x + box.w
        || enemy.wy < box.y || enemy.wy > box.y + box.h));
    }
    assert.ok(Math.hypot(enemy.wx - x, enemy.wy - end) < 0.05, JSON.stringify(enemy));
  }
  for (const box of arena.EXTINCTION_ARENA.obstacles) {
    const spawn = arena.placeExtinctionEntity({ wx: box.x + box.w / 2, wy: box.y + box.h / 2 });
    assert.ok(spawn.wx < box.x || spawn.wx > box.x + box.w || spawn.wy < box.y || spawn.wy > box.y + box.h);
  }
  assert.deepEqual(arena.placeExtinctionEntity({ wx: 2, wy: 65 }), { wx: 2, wy: 28 });
});

const simulate = hz => {
  const clock = createFixedStepClock();
  const state = makeState();
  clock.advance(0);
  for (let frame = 1; frame <= hz * 3; frame++) {
    update(state, clock.advance(frame * 1000 / hz), result => { state.phase = 'ended'; state.result = result; });
  }
  return state;
};

test('actual Extinction movement, zone and cooldowns are identical at 30/60/120/144 Hz', () => {
  const expected = simulate(60);
  assert.equal(expected.t, 180);
  assert.equal(expected.skillCooldown, 0);
  assert.equal(expected.reloadPulse, 0);
  for (const hz of [30, 120, 144]) assert.deepEqual(simulate(hz), expected, `${hz} Hz`);
});

test('pause and tab visibility reset never advance Extinction damage or cooldowns', () => {
  const clock = createFixedStepClock();
  const state = makeState();
  clock.advance(0);
  update(state, clock.advance(20), () => {});
  const snapshot = structuredClone(state);
  update(state, clock.advance(800, { paused: true }), () => {});
  clock.reset();
  update(state, clock.advance(45000), () => {});
  assert.deepEqual(state, snapshot);
  assert.match(extinction, /const paused = sessionPausedRef\.current \|\| document\.hidden/);
  assert.match(extinction, /onClockVisibilityChange = \(\) => clock\.reset\(\)/);
});

test('simultaneous lethal damage and last-enemy death resolves defeat, with no extra catch-up ticks', () => {
  const state = makeState();
  state.hp = 0;
  state.enemies = [{ kind: 'Champion de Trame', hp: 0 }];
  let finishes = 0;
  update(state, 6, result => { finishes++; state.phase = 'ended'; state.result = result; });
  assert.equal(state.t, 1);
  assert.equal(state.result, 'defeat');
  assert.equal(finishes, 1);
});

test('dead enemies remain fixed and visibility/focus loss releases movement and aim', () => {
  const state = makeState();
  state.enemies.push({ kind: 'Traqueur', hp: 0, wx: 20, wy: 20, speed: 2 });
  update(state, 3, () => {});
  assert.equal(state.enemies[1].wx, 20);
  assert.equal(state.enemies[1].wy, 20);
  assert.match(extinction, /addEventListener\('blur', clearMovement\)/);
  assert.match(extinction, /const onVisibilityChange = \(\) => \{ if \(document.hidden\) clearMovement\(\); \}/);
  assert.match(extinction, /state\.moveKeys = \{\};[\s\S]*state\.vx = 0;[\s\S]*state\.turnVel = 0;/);
});

test('White Margin damage follows the position after movement and only pulses outside shelter', () => {
  const step = (py, vy = 0, t = 4949) => {
    const state = { ...makeState(), moveKeys: {}, t, py, vy };
    update(state, 1, () => {});
    return state;
  };
  assert.equal(step(9.5).hp, 10000);
  assert.equal(step(4).hp, 10000, 'the boundary belongs to the safe circle');
  assert.equal(step(3.9).hp, 9995);
  assert.equal(step(3.9, 0.2).hp, 10000, 'movement can escape on the very last active tick');
  assert.equal(step(28, 0, 4948).hp, 10000, 'no damage between pulses');
  const warning = step(28, 0, 2639);
  assert.equal(directives.getExtinctionMargin(warning).active, false);
  assert.equal(warning.hp, 10000);
});

test('compressed arena still shelters active terminals, vents, extraction beacons and the return airlock', () => {
  const state = { ...makeState(), zone: 0.22, runId: 'margin', heroId: 'anchor', t: 5000 };
  for (const [mode, index] of [['last_signal', 3], ['infestation', 2]]) {
    state.runMode = mode;
    state.wave = index + 1;
    state.fieldDirective = directives.createExtinctionFieldDirective(state, { enabled: true, mode });
    const marker = state.fieldDirective.markers[index];
    state.px = marker.wx;
    state.py = marker.wy;
    assert.equal(directives.getExtinctionMargin(state).damage, 0);
    marker.status = 'secured';
    assert.ok(directives.getExtinctionMargin(state).damage > 0);
  }
  state.runMode = 'extraction';
  state.fieldDirective = null;
  for (const wave of [1, 2, 3]) {
    state.px = wave % 2 ? -1.7 : 1.7;
    state.py = 5.2 + wave * 1.35;
    assert.equal(directives.getExtinctionMargin(state).damage, 0);
  }
  state.px = -6;
  state.py = 0.5;
  state.fieldOperation = { status: 'combat', markerId: 'airlock' };
  state.loot = [{ type: 'field-return', id: 'airlock', wx: state.px, wy: state.py }];
  assert.ok(directives.getExtinctionMargin(state).damage > 0);
  state.fieldOperation.status = 'return';
  assert.equal(directives.getExtinctionMargin(state).damage, 0);
});

test('a rift behind the player takes priority over the Margin, and the arrow follows the view', () => {
  const state = { ...makeState(), zone: 0.22, py: 0, angle: Math.PI / 2 };
  const margin = directives.getExtinctionMargin(state);
  assert.equal(getExtinctionHazardAlert(state, margin, 'en').label, 'MARGIN · 4 m');
  state.glitchZones = [{ wx: 0, wy: -0.5, r: 2.2, timer: 71 }];
  const before = structuredClone(state);
  const alert = getExtinctionHazardAlert(state, margin, 'fr');
  assert.equal(alert.label, 'FAILLE · 1,2 s');
  assert.equal(alert.angle, -Math.PI / 2);
  assert.deepEqual(state, before);
  state.angle = 0;
  assert.equal(getExtinctionHazardAlert(state, margin, 'en').angle, 0);
  state.py = 2;
  assert.equal(getExtinctionHazardAlert(state, null, 'en'), null, 'stepping clear hides the warning');
  state.py = 0;
  state.phase = 'ended';
  assert.equal(getExtinctionHazardAlert(state, margin, 'fr'), null);
});

test('A rift prompts a jump exactly while the pulse is avoidable and routes around pylons', () => {
  for (const timer of [6, 7, 15, 26, 27]) {
    const state = arenaState(-6, 6.8);
    state.moveKeys = {};
    state.glitchZones = [{ wx: -6, wy: 6.3, r: 2.2, timer }];
    const { angle, label } = getExtinctionHazardAlert(state, null, 'en');
    assert.ok(Math.abs(angle) > 0.3, 'the direct exit runs into a pylon');
    assert.equal(label.startsWith('JUMP'), timer >= 7 && timer <= 26);
    arena.jumpExtinction(state);
    update(state, timer, assert.fail);
    assert.equal(state.hp, label.startsWith('JUMP') ? 10000 : 9978);
    assert.equal(state.dodgedRifts || 0, label.startsWith('JUMP') ? 1 : 0);
  }
});

test('a rift at the arena corner points to a reachable escape, even when the shortest exit is blocked', () => {
  const zone = { wx: 7, wy: 27, r: 2.2, timer: 90 };
  const state = { ...makeState(), px: 7.5, py: 28, glitchZones: [zone] };
  const { angle } = getExtinctionHazardAlert(state, null, 'en');
  assert.ok(Math.sin(angle) < 0 && Math.cos(angle) < 0);
});

test('six different silhouettes keep their core on the reticle axis without changing simulation state', () => {
  const drawings = new Set();
  for (const kind of ['Traqueur', 'Sniper', 'Briseur', 'Essaim', 'Champion de Trame', 'Drone Protecteur']) {
    const enemy = Object.freeze({ kind, size: 1, color: '#fff' });
    const frame = getExtinctionEnemyFrame({ aim: 0, camZ: 4 }, enemy, 720, 430);
    assert.equal(frame.x, 360);
    assert.equal(frame.y + frame.scale * 28, 215);
    const lines = [];
    const ctx = new Proxy({ lineTo: (x, y) => lines.push([x, y]) }, { get: (target, key) => target[key] || (() => {}) });
    drawExtinctionEnemy(ctx, enemy, frame, 20);
    assert.ok(lines.length);
    drawings.add(JSON.stringify(lines));
    assert.equal(getExtinctionEnemyFrame({ aim: 1, camZ: 4 }, enemy, 720, 430), null);
    assert.equal(getExtinctionEnemyFrame({ aim: 0, camZ: -4 }, enemy, 720, 430), null);
  }
  assert.equal(drawings.size, 6);
});
