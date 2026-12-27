import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceExtinctionPlayer, getExtinctionArena } from '../src/game/extinctionArena.js';
import {
  createExtinctionAssault, tickExtinctionAssault, jumpExtinctionAssault, inExtinctionStrike,
  CHAMPION, PROTECTOR, EXTINCTION_PATTERNS
} from '../src/game/extinctionAssault.js';
import {
  BROOD_TICK, EXTINCTION_WARDENS, approachExtinctionTarget, extinctionWardBrief, spawnExtinctionBrood
} from '../src/game/extinctionWardens.js';
import { getExtinctionMissionMeter } from '../src/game/extinctionRoles.js';
import { wardenShells } from '../src/game/extinctionEnemies.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';

function setup(runMode = 'extraction', effect = null) {
  const circles = effect ? [{ effect, radius: 1, wx: 0, wy: 0 }] : [];
  return { runMode, phase: 'running', t: 0, hp: 100, armor: 0, wave: 1, px: 0, py: 0, vx: 0, vy: 0, angle: 0,
    arena: { ...getExtinctionArena(runMode), circles }, jumpHeight: 0, jumpVelocity: 0, clearedPads: [],
    assault: createExtinctionAssault(),
    enemies: [{ kind: CHAMPION, warden: runMode, id: 'enemy', wx: 0, wy: 5, maxHp: 300, hp: 300, dmg: 8 }] };
}
function advance(s, ticks) {
  for (let i = 0; i < ticks; i++) {
    s.t++;
    advanceExtinctionPlayer(s);
    tickExtinctionAssault(s);
  }
}
function announce(s) {
  advance(s, 19);
  return s.assault.pending;
}
for (const [mode, shape, count, px, py] of [
  ['extraction', 'crown', 1, 0, 2.35], ['last_signal', 'chord', 3, 1.2, 0],
  ['hunt', 'pincer', 2, 0, -1.3], ['infestation', 'spores', 3, 0, 2]
]) {
  test(mode + ' announces a fixed footprint, resolves once and leaves an escape route', () => {
    const s = setup(mode);
    const p = announce(s);
    assert.equal(p.key, shape);
    assert.equal(p.zones.length, count);
    assert.ok(inExtinctionStrike(s, p));
    const miss = structuredClone(s);
    Object.assign(miss, { px, py, angle: Math.PI });
    miss.enemies[0].wx = 1;
    assert.equal(inExtinctionStrike(miss, p), false);
    advance(miss, p.impact - s.t);
    assert.equal(miss.assault.dodges, 1);
    assert.equal(miss.hp, 100);
    assert.deepEqual(miss.assault.after.zones, p.zones);
    advance(s, p.impact - s.t - 1);
    assert.equal(s.hp, 100);
    advance(s, 2);
    assert.equal(s.hp, 100 - EXTINCTION_PATTERNS[shape].damage);
    assert.equal(s.assault.hits, 1);
  });

  test(mode + ' cancels the telegraph at shield activation and starts its rupture sequence', () => {
    const s = setup(mode);
    announce(s);
    Object.assign(s.enemies[0], { bossShieldTriggered: true, shieldActive: true });
    s.enemies.push({ id: 'drone', kind: PROTECTOR, wx: 1, wy: 2, hp: 10 });
    advance(s, 1);
    assert.equal(s.assault.pending, null);
    assert.equal(s.assault.phase, 2);
    s.enemies[1].hp = 0;
    advance(s, 19);
    assert.equal(s.assault.phase, 3);
    assert.equal(s.enemies[0].shieldActive, false);
    assert.equal(s.assault.pending.key, EXTINCTION_WARDENS[mode].rupture[0]);
  });
}

test('Four distinct silhouettes and approach speeds at five metres', () => {
  const modes = Object.keys(EXTINCTION_WARDENS);
  assert.deepEqual(Object.keys(wardenShells).sort(), [...modes].sort());
  assert.equal(new Set(Object.values(wardenShells)).size, 4);
  const approach = modes.map(mode => {
    const s = setup(mode);
    return approachExtinctionTarget(s, s.enemies[0], 0, .02, 0).wy;
  });
  assert.equal(new Set(approach).size, 4);
});

test('Brood is added once alongside live enemies after 36 active seconds in Infestation assault only', () => {
  const s = setup('infestation');
  const build = (rank, boss, arena) => {
    assert.equal(rank, 3);
    assert.equal(boss, true);
    assert.equal(arena, s.arena);
    return [{ id: 'queen' }];
  };
  s.t = BROOD_TICK - 1;
  assert.equal(spawnExtinctionBrood(s, build), false);
  s.t++;
  for (const patch of [{ paused: true }, { assault: null }, { hp: 0 }, { runMode: 'hunt' }, { phase: 'result' }]) {
    assert.equal(spawnExtinctionBrood({ ...s, ...patch }, build), false);
  }
  assert.equal(spawnExtinctionBrood(s, build), true);
  assert.deepEqual(getExtinctionMissionMeter(s), { kind: 'time', value: 36, max: 60, living: 1 });
  s.t = 3600;
  assert.equal(getExtinctionMissionMeter(s).value, 60);
  assert.equal(spawnExtinctionBrood(s, build), false);
  assert.deepEqual(s.enemies.map(e => e.id), ['enemy', 'queen']);
});

test('Current reduces boost cooldown only for jumps that started in the circle', () => {
  for (const [effect, expected] of [['current', 60], [null, 100]]) {
    const s = setup('hunt', effect);
    assert.ok(jumpExtinctionAssault(s));
    advance(s, 7);
    s.px = 2;
    assert.ok(jumpExtinctionAssault(s));
    assert.equal(s.assault.readyAt - s.t, expected);
  }
});

test('Chorus extends the warning at lock, haven halves counterfire at impact', () => {
  const s = setup('extraction', 'chorus');
  const p = announce(s);
  assert.equal(p.impact - p.started, EXTINCTION_PATTERNS.crown.charge + 30);
  s.arena.circles[0].effect = 'haven';
  advance(s, p.impact - s.t);
  assert.equal(s.hp, 94.5);
});

test('Gate interrupts on entry only and honours five seconds of cooldown', () => {
  const s = setup();
  announce(s);
  s.arena.circles.push({ effect: 'gate', wx: 0, wy: 0, radius: 1 });
  advance(s, 1);
  assert.equal(s.assault.interrupts, 1);
  assert.equal(s.assault.pending, null);
  assert.equal(s.assault.gateReady, s.t + 300);
  s.px = 2;
  advance(s, 60);
  s.px = 0;
  advance(s, 1);
  assert.equal(s.assault.interrupts, 1);
  assert.ok(s.assault.pending);
});

test('Resonance brief names both actual floor effects in French and English across every local map', t => {
  const counts = {};
  for (const mode of Object.keys(EXTINCTION_WARDENS)) {
    const base = getExtinctionArena(mode);
    for (let mask = 0; mask <= 3; mask++) {
      assert.equal(getExtinctionArena(mode, 'switches', mask).id, mode);
    }
    for (const world of Object.keys(interiorPlans)) {
      const arena = createExtinctionResonance(base, world);
      assert.equal(arena.id, mode);
      for (const { effect } of arena.circles) counts[effect] = (counts[effect] || 0) + 1;
      for (const lang of ['fr', 'en']) {
        const brief = extinctionWardBrief(arena, lang);
        assert.equal(brief.length, 2);
        assert.ok(brief.every(entry => entry.label && entry.effect));
      }
    }
  }
  assert.deepEqual(Object.keys(counts).sort(), ['chorus', 'current', 'gate', 'haven']);
  t.diagnostic(JSON.stringify(counts));
});
