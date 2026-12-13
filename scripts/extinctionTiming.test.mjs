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
const compileUpdate = new Function('tickExtinctionProtocols', 'mitigateExtinctionProtocolDamage', 'damageExtinctionEnemy', 'tickExtinctionRelayOperation', 'getExtinctionProtocolSpeedFactor', ...Object.keys(directives), `return function update(state, simulationSteps, finishRun) {
  const runMode = 'extraction', lang = 'en';
  const selectedHero = { stats: { spd: 6 }, category: 'marine' };
  const EXTINCTION_BEACON_TARGET = 3, EXTINCTION_INFESTATION_TARGET_FRAMES = 5400;
  const sound = { playSfx() {} };
  const setRunSnapshot = () => {}, buildRunSnapshot = () => ({});
  const buildEnemies = () => [], buildLoot = () => [], triggerEnemyDrop = () => {};
  const projectWorld = (enemy, current) => ({ dist: Math.hypot(enemy.wx - current.px, enemy.wy - current.py) });
  ${simulationSource}
};`);
const update = compileUpdate(tickExtinctionProtocols, mitigateExtinctionProtocolDamage, damageExtinctionEnemy, tickExtinctionRelayOperation, getExtinctionProtocolSpeedFactor, ...Object.values(directives));

const makeState = () => ({
  phase: 'running', t: 0, hp: 10000, armor: 0, wave: 1, zone: 1,
  muzzle: 12, reloadPulse: 18, dash: 30, scan: 0, turret: 0,
  skillCooldown: 180, hitMarkerTimer: 8, screenShake: 6,
  px: 0, py: 0, vx: 0, vy: 0, angle: 0, turnVel: 0,
  moveKeys: { forward: true }, loot: [], glitchZones: [],
  enemies: [{ kind: 'Traqueur', wx: 30, wy: 30, hp: 100, maxHp: 100, dmg: 0, speed: 0 }]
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
