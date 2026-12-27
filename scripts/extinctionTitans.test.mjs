import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getExtinctionArena, hasExtinctionSight, hasExtinctionWalkPath, openExtinctionShutter
} from '../src/game/extinctionArena.js';
import { extinctionGeometry } from '../src/game/extinctionGeometry.js';
import { createExtinctionResonance } from '../src/game/extinctionResonance.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import {
  CHAMPION, PROTECTOR, createExtinctionAssault, inExtinctionStrike, tickExtinctionAssault
} from '../src/game/extinctionAssault.js';
import { slamExtinctionAnchors, startExtinctionBreach, traceExtinctionAnchor, damageExtinctionAnchor } from '../src/game/extinctionBreach.js';
import {
  EXTINCTION_TITANS, TITAN_ATTACKS, startTitanSiege, tickTitanSiege, damageTitanStructure,
  titanDamage, titanMotion, titanObjective
} from '../src/game/extinctionTitans.js';

const modes = Object.keys(EXTINCTION_TITANS);
function setup(arena = getExtinctionArena('extraction')) {
  const state = {
    arena, runMode: arena.id, phase: 'running', t: 0, px: 0, py: 0, angle: 0, hp: 100,
    wave: 1, assault: createExtinctionAssault(), enemies: [], loot: [], jumpHeight: 0, jumpVelocity: 0
  };
  startExtinctionBreach(state);
  assert.ok(startTitanSiege(state));
  assert.equal(startTitanSiege(state), false);
  return state;
}
function stage(s, phase) {
  s.t++;
  tickTitanSiege(s, phase, () => {});
}
function advance(s, ticks) {
  for (let i = 0; i < ticks; i++) {
    s.t++;
    tickExtinctionAssault(s);
  }
}
function boss(mode) {
  return { id: 'enemy', kind: CHAMPION, titan: mode, warden: mode, wx: 0, wy: 5, hp: 400, maxHp: 400 };
}

test('All resonance maps support four prisms, three arena phases and both local anchors without mutating their source', t => {
  let total = 0;
  for (const world of Object.keys(interiorPlans)) for (const mode of modes) {
    const arena = createExtinctionResonance(getExtinctionArena(mode), world);
    const s = setup(arena);
    assert.equal(s.breach.nodes.length, 2);
    assert.equal(s.arena.obstacles.filter(b => b.prism).length, 4);
    assert.equal(s.siege.nodes.filter(n => n.battery && n.height < 1).length, 2);
    stage(s, 1);
    assert.equal(s.arena.obstacles.filter(b => b.prism && b.height > 1).length, 4, world + ' / ' + mode);
    stage(s, 2);
    assert.equal(s.siege.nodes.filter(n => !n.battery && n.height === .45 && n.hp === 36).length, 2);
    stage(s, 3);
    assert.equal(s.arena.obstacles.filter(b => b.prism).length, 2);
    assert.equal(s.arena.obstacles.filter(b => b.anchor).length, 2);
    assert.equal(s.arena.link, arena.link);
    assert.equal(s.siege.fissures.length, 2);
    assert.equal(s.siege.shattered, 0);
    assert.equal(arena.obstacles.filter(b => b.prism || b.anchor).length, 0);
    total++;
  }
  assert.equal(total, 2100);
  t.diagnostic(total + ' maps, ' + (total * 4) + ' prism placements');
});

for (const mode of modes) {
  test(mode + ' keeps both door orders, flanks and destroyed batteries independent', () => {
    for (const order of [[0, 1], [1, 0]]) {
      const s = setup(getExtinctionArena(mode, 'switches'));
      stage(s, 1);
      const n = s.siege.nodes[0];
      assert.equal(damageTitanStructure(s, n, 300), 60);
      stage(s, 2);
      for (const index of order) {
        const c = s.arena.controls[index];
        Object.assign(s, { px: c.wx, py: c.wy });
        assert.ok(openExtinctionShutter(s));
        assert.equal(s.arena.obstacles.some(b => b.id === n.id), false);
        assert.equal(s.arena.obstacles.filter(b => b.prism && b.height < 1).length, 2);
      }
      assert.equal(s.arena.mask, 3);
    }
  });

  test(mode + ' has two distinct locked attacks with a safe response and a two-second opening', () => {
    const s = setup(getExtinctionArena(mode));
    const form = EXTINCTION_TITANS[mode];
    s.enemies.push(boss(mode));
    advance(s, 19);
    for (const key of form.first) {
      const p = s.assault.pending;
      assert.equal(p.key, key);
      assert.ok(inExtinctionStrike(s, p));
      const miss = structuredClone(s);
      const safe = {
        undertow: { jumpHeight: .52 }, stampede: { jumpHeight: .52 },
        antlers: { px: 1.45 }, pollen: { px: 1.65, py: 1.65 },
        shards: { py: 2 }, chime: { py: 2.45 }, thorns: { py: -2 }, pendulum: { py: -2 }
      };
      Object.assign(miss, safe[key]);
      assert.equal(inExtinctionStrike(miss, p), false, key);
      advance(miss, p.impact - s.t);
      assert.equal(miss.assault.dodges, 1);
      assert.equal(titanDamage(miss, miss.enemies[0], 100), 150);
      assert.equal(miss.siege.exposedUntil, p.impact + 120);
      assert.match(titanObjective(miss, 'en'), /1.5/);
      miss.t += 120;
      assert.equal(titanDamage(miss, miss.enemies[0], 100), 70);
      const prev = s.hp;
      advance(s, p.impact - s.t + 39);
      assert.equal(s.hp, prev - TITAN_ATTACKS[key].damage);
    }
    Object.assign(s.enemies[0], { bossShieldTriggered: true, shieldActive: true });
    s.enemies.push({ id: 'drone', kind: PROTECTOR, wx: 1, wy: 2, hp: 10 });
    advance(s, 1);
    assert.equal(s.assault.pending, null);
    assert.equal(s.siege.phase, 2);
    s.enemies[1].hp = 0;
    advance(s, 19);
    assert.equal(s.siege.phase, 3);
    assert.equal(s.assault.pending.key, form.rupture[0]);
  });
}

test('Raising refuses occupied cover, then blocks sight until the player destroys the real collision body', () => {
  for (const type of ['player', 'enemy', 'loot']) {
    const s = setup();
    const n = s.siege.nodes[0];
    const { wx, wy } = n;
    if (type === 'player') Object.assign(s, { px: wx, py: wy });
    else s[type === 'loot' ? 'loot' : 'enemies'].push({ wx, wy, hp: 1 });
    stage(s, 1);
    assert.equal(n.height, .45);
    Object.assign(s, { px: wx, py: wy - .9, enemies: [], loot: [] });
    assert.ok(hasExtinctionSight(s, n));
    stage(s, 1);
    assert.equal(hasExtinctionSight(s, n), false);
    assert.equal(hasExtinctionWalkPath(s, wx, wy), false);
    assert.equal(traceExtinctionAnchor(s, wx, s.py, 0, .9)?.node, n);
    assert.equal(damageExtinctionAnchor(s, n, 80), 60);
    assert.equal(damageExtinctionAnchor(s, n, 80), 0);
    assert.ok(hasExtinctionSight(s, n));
    assert.ok(hasExtinctionWalkPath(s, wx, wy));
    assert.equal(s.armor, 5);
    assert.equal(titanDamage(s, boss('hunt'), 100), 85);
    assert.equal(titanDamage(s, {}, 100), 100);
  }
});

test('A prism grants armour once and a five-second arc pulses exactly ten times despite pauses and duplicate ticks', () => {
  const s = setup();
  const [battery, , flank] = s.siege.nodes;
  s.paused = true;
  assert.equal(damageTitanStructure(s, flank, 300), 0);
  s.paused = false;
  assert.equal(damageTitanStructure(s, flank, Infinity), 0);
  assert.equal(damageTitanStructure(s, flank, 300), 90);
  assert.equal(s.armor, 8);
  assert.equal(damageTitanStructure(s, battery, 60), 60);
  assert.equal(s.armor, 13);
  s.enemies = [{ id: 'test', wx: battery.wx, wy: battery.wy, hp: 500 }];
  for (let i = 0; i <= 300; i++) {
    s.t = i;
    tickExtinctionAssault(s);
    tickExtinctionAssault(s);
  }
  assert.equal(s.enemies[0].hp, 380);
  assert.equal(s.siege.fissures.length, 0);
  assert.equal(s.siege.shattered, 2);
});

test('Each original Titan has a unique approach and two dedicated attacks', () => {
  assert.equal(new Set(modes.map(mode => titanMotion({ t: 51 }, boss(mode), 6, .01).join())).size, 4);
  assert.deepEqual(Object.values(EXTINCTION_TITANS).flatMap(f => f.first).sort(), Object.keys(TITAN_ATTACKS).sort());
});

test('A slam between simulation ticks preserves ten pulses and removes exactly two WebGL solids', () => {
  const s = setup();
  const mesh = () => extinctionGeometry(s.arena, s.arena.obstacles).ranges.find(r => r.key === 'prism')?.count || 0;
  s.py = 2.8;
  const n = s.siege.nodes[0];
  s.enemies.push({ id: 'enemy', wx: n.wx, wy: n.wy, hp: 300 });
  advance(s, 1);
  assert.equal(mesh(), 4 * 30);
  slamExtinctionAnchors(s);
  assert.equal(s.siege.shattered, 2);
  assert.equal(mesh(), 2 * 30);
  advance(s, 1);
  assert.equal(s.enemies[0].hp, 288);
  advance(s, 300);
  assert.equal(s.enemies[0].hp, 180);
  for (const prism of s.siege.nodes) damageTitanStructure(s, prism, 99);
  assert.equal(mesh(), 0);
  assert.equal(s.siege.shattered, 4);
  assert.equal(s.armor, 26);
});

test('Local attacks follow the native Titan attack, both with and without a later interruption', () => {
  for (const mode of modes) {
    const s = setup(createExtinctionResonance(getExtinctionArena(mode), 'Nexus de Convergence'));
    s.enemies.push(boss(mode));
    advance(s, 19);
    const first = s.assault.pending;
    assert.equal(first.key, EXTINCTION_TITANS[mode].first[0]);
    advance(s, first.impact - s.t + 39);
    assert.equal(s.assault.pending.key, s.breach.mode);
    const n = s.breach.nodes.find(n => n.id === s.assault.pending.anchor);
    assert.ok(n);
    damageExtinctionAnchor(s, n, 300);
    assert.equal(s.assault.pending, null);
    assert.equal(s.siege.shattered, 0);
    assert.equal(s.siege.phase, 1);
  }
});
