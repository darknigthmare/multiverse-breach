import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getExtinctionArena, hasExtinctionSight, hasExtinctionWalkPath, getExtinctionTravel
} from '../src/game/extinctionArena.js';
import { createExtinctionResonance, tickExtinctionTerrain } from '../src/game/extinctionResonance.js';
import { interiorPlans } from '../src/game/mosaicInteriorPlans.js';
import { EXTINCTION_WARDENS } from '../src/game/extinctionWardens.js';
import { createExtinctionAssault, tickExtinctionAssault, inExtinctionStrike, extinctionFieldArm, CHAMPION } from '../src/game/extinctionAssault.js';
import { createExtinctionProtocolState, tickExtinctionProtocols, fireExtinctionPickupWeapon } from '../src/game/extinctionSignatures.js';
import {
  activeExtinctionAnchor, damageExtinctionAnchor, DISTRICT_STRIKES, ANCHOR_HP, extinctionBreachBrief, extinctionBreachObjective,
  slamExtinctionAnchors, startExtinctionBreach, tickExtinctionBreach, traceExtinctionAnchor
} from '../src/game/extinctionBreach.js';
import { getExtinctionAimReadout } from '../src/game/extinctionAimReadout.js';
import { extinctionGeometry } from '../src/game/extinctionGeometry.js';

function setup(name = 'Nexus de Convergence', mode = 'extraction', type = 'plasma') {
  const arena = createExtinctionResonance(getExtinctionArena(mode), name);
  const p = createExtinctionProtocolState({ heroId: 'player', actions: {} }, 'run');
  const weapon = extinctionFieldArm(type);
  const s = { phase: 'running', runMode: mode, t: 0, px: 0, py: 0, vx: 0, vy: 0, angle: 0, jumpHeight: 0, jumpVelocity: 0,
    heroId: 'player', runId: 'run', protocols: p, lang: 'fr', arena, hp: 100, armor: 0, wave: 1, assault: createExtinctionAssault(),
    weapon: { ...weapon, ammo: weapon.maxAmmo }, enemies: [] };
  assert.equal(startExtinctionBreach(s), true);
  return s;
}

function advance(s, ticks) {
  for (let i = 0; i < ticks; i++) {
    s.t++;
    tickExtinctionProtocols(s);
    tickExtinctionAssault(s);
  }
}
function collect(s, n) {
  Object.assign(s, { px: n.wx, py: n.wy });
  s.t++;
  tickExtinctionBreach(s);
}

test('Every real local cover stops movement before destruction and frees its exact footprint afterwards', t => {
  const totals = {};
  let tested = 0, high = 0;
  for (const [world, [, activity]] of Object.entries(interiorPlans)) {
    totals[activity] = (totals[activity] || 0) + 1;
    for (const mode of Object.keys(EXTINCTION_WARDENS)) {
      const s = setup(world, mode);
      assert.equal(s.breach.mode, activity);
      assert.equal(s.arena.district?.mode || activity, activity);
      for (const lang of ['fr', 'en']) assert.ok(extinctionBreachBrief(s.arena, lang) && extinctionBreachObjective(s, lang));
      for (const n of s.breach.nodes) {
        const original = s.arena;
        const box = original.obstacles.find(b => b.id === n.id);
        Object.assign(s, { px: n.wx, py: box.y - .51 });
        const ray = traceExtinctionAnchor(s, s.px, s.py, 0, n.wy - s.py);
        assert.equal(ray?.node, n, world + ' / ' + mode + ' / ' + n.id);
        assert.equal(hasExtinctionWalkPath(s, n.wx, n.wy), false);
        assert.equal(hasExtinctionSight(s, n), n.height < s.arena.eyeHeight);
        assert.ok(getExtinctionTravel(s, 0, n.wy - s.py).y < n.wy);
        assert.equal(damageExtinctionAnchor(s, n, 1000), ANCHOR_HP);
        assert.notEqual(s.arena, original);
        assert.ok(original.obstacles.includes(box));
        assert.equal(hasExtinctionWalkPath(s, n.wx, n.wy), true, world);
        assert.ok(hasExtinctionSight(s, n));
        assert.ok(Math.abs(getExtinctionTravel(s, 0, n.wy - s.py).y - n.wy) < .001);
        assert.equal(s.arena.link, original.link);
        assert.equal(damageExtinctionAnchor(s, n, 1000), 0);
        collect(s, n);
        tested++;
        if (n.height > s.arena.eyeHeight) high++;
      }
      assert.equal(s.breach.recovered, 2);
    }
  }
  assert.deepEqual(Object.keys(totals).sort(), Object.keys(DISTRICT_STRIKES).sort());
  assert.equal(tested, 4200);
  t.diagnostic(JSON.stringify({ worlds: totals, tested, high, low: tested - high }));
});

for (const [activity, spec] of Object.entries(DISTRICT_STRIKES)) {
  test(activity + ' has a local opening, can be interrupted and alternates with every native boss', () => {
    const world = Object.keys(interiorPlans).find(k => interiorPlans[k][1] === activity);
    for (const [mode, form] of Object.entries(EXTINCTION_WARDENS)) {
      const s = setup(world, mode);
      s.enemies.push({ id: 'alpha', kind: CHAMPION, warden: mode, hp: 100, wx: 0, wy: 3.8 });
      advance(s, 19);
      const p = s.assault.pending;
      assert.equal(p.key, activity);
      assert.equal(p.impact - p.started, spec.charge);
      assert.ok(p.zones.length && inExtinctionStrike(s, p));
      assert.equal(inExtinctionStrike({ ...s, jumpHeight: 1 }, p), !p.jumpable);
      const exact = structuredClone(s);
      advance(exact, spec.charge);
      assert.equal(exact.hp, 100 - spec.damage);
      advance(exact, 39);
      assert.equal(exact.assault.pending.key, form.first[0]);
      const source = s.breach.nodes.find(n => n.id === p.anchor);
      damageExtinctionAnchor(s, source, 80);
      assert.equal(s.assault.pending, null);
      assert.equal(s.assault.interrupts, 1);
      collect(s, source);
      assert.equal(activeExtinctionAnchor(s), null);
      Object.assign(s, { px: 0, py: 0 });
      advance(s, 55);
      assert.equal(s.assault.pending.key, form.first[0]);
    }
  });
}

test('Untouched shared maps, patrol, disabled and paused challenges do not inherit damage', () => {
  const s = setup();
  const copy = setup();
  assert.equal(startExtinctionBreach(s), false);
  assert.equal(startExtinctionBreach({ arena: getExtinctionArena('extraction'), assault: s.assault }), false);
  assert.equal(startExtinctionBreach({ arena: s.arena, assault: null }), false);
  const [node] = s.breach.nodes;
  for (const flags of [{ paused: true }, { phase: 'ended' }, { hp: 0 }]) {
    assert.equal(damageExtinctionAnchor({ ...s, ...flags }, node, 75), 0);
  }
  damageExtinctionAnchor(s, node, 75);
  assert.equal(copy.breach.nodes[0].hp, ANCHOR_HP);
  assert.equal(copy.arena.obstacles.length, s.arena.obstacles.length + 1);
});

for (const type of ['plasma', 'rocket', 'shotgun']) {
  test(type + ' pays ammunition, hits the anchor and leaves the shielded far side intact', () => {
    const s = setup(undefined, undefined, type);
    const n = s.breach.nodes[0];
    s.px = n.wx;
    s.py = n.wy - 1.15;
    s.enemies.push({ id: 'rear', wx: n.wx, wy: n.wy + .7, hp: 100 });
    assert.equal(getExtinctionAimReadout(s, 'fr', { width: 900, height: 450 }).condition, 'anchor');
    const before = extinctionGeometry(s.arena, s.arena.obstacles);
    for (let i = 0; i < 4 && n.hp; i++) {
      const prev = s.weapon.ammo;
      assert.equal(fireExtinctionPickupWeapon(s).fired, true);
      assert.equal(fireExtinctionPickupWeapon(s).reason, 'cooldown');
      assert.equal(s.weapon.ammo, prev - 1);
      advance(s, 45);
    }
    assert.equal(s.enemies[0].hp, 100);
    assert.equal(n.hp, 0);
    const after = extinctionGeometry(s.arena, s.arena.obstacles);
    assert.ok(after.data.length < before.data.length);
    assert.equal(after.ranges.find(r => r.key === 'anchor').count, 30);
    assert.equal(s.protocols.charge, 0);
    assert.equal(s.breach.recovered, 0);
    collect(s, n);
    assert.equal(s.breach.recovered, 1);
  });
}

test('Ground slam shatters close cover, blocked projectiles never tunnel through a seal', () => {
  const s = setup();
  const n = s.breach.nodes[0];
  s.px = n.wx;
  s.py = n.wy - 2;
  s.arena = { ...s.arena, obstacles: [{ x: s.px - 1, y: s.py + .4, w: 2, h: .1, height: 2.8 }, ...s.arena.obstacles] };
  assert.equal(traceExtinctionAnchor(s, s.px, s.py, 0, 4), null);
  slamExtinctionAnchors(s);
  assert.equal(n.hp, ANCHOR_HP);
  s.py++;
  slamExtinctionAnchors(s);
  assert.equal(n.hp, 0);
  assert.equal(s.breach.nodes[1].hp, ANCHOR_HP);
});

test('Grounded collections on the deadline count once, late cores keep only their own local perk', () => {
  for (const remaining of [0, -1]) {
    const s = setup();
    const [west, east] = s.breach.nodes;
    damageExtinctionAnchor(s, west, 70);
    damageExtinctionAnchor(s, east, 70);
    s.jumpHeight = 1;
    collect(s, west);
    assert.equal(s.breach.recovered, 0);
    s.jumpHeight = 0;
    collect(s, west);
    assert.equal(s.sprintUntil, s.t + 300);
    s.t = s.breach.deadline - 1 - remaining;
    collect(s, east);
    collect(s, east);
    assert.equal(s.breach.recovered, 2);
    assert.equal(s.breach.bonus, remaining === 0);
    assert.equal(s.armor, remaining === 0 ? 35 : 15);
  }
});

test('A destroyed anchor does not reopen a shortcut or replace its reward', () => {
  const s = setup('Thalassa Mnémique');
  for (const circle of s.arena.circles) {
    Object.assign(s, { px: circle.wx, py: circle.wy });
    s.t++;
    tickExtinctionTerrain(s);
  }
  assert.ok(s.arena.link.open);
  damageExtinctionAnchor(s, s.breach.nodes[1], 100);
  assert.ok(s.arena.link.open);
  assert.equal(s.arena.obstacles.some(b => b.shutter), false);
});
