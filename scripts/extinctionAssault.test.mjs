import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceExtinctionPlayer, deployExtinctionShield, getExtinctionArena
} from '../src/game/extinctionArena.js';
import {
  CHAMPION, PROTECTOR, createExtinctionAssault, tickExtinctionAssault, jumpExtinctionAssault,
  inExtinctionStrike, FIELD_LOADOUTS, extinctionFieldArm, EXTINCTION_PATTERNS
} from '../src/game/extinctionAssault.js';
import { damageExtinctionEnemy, createExtinctionProtocolState, fireExtinctionPickupWeapon } from '../src/game/extinctionSignatures.js';
import { extinctionContactPressure } from '../src/game/extinctionRoles.js';

function setup(kind, level) {
  return { phase: 'running', t: 0, hp: 100, armor: 0, wave: 1, px: 0, py: 0, vx: 0, vy: 0, angle: 0,
    heroId: 'practice', runId: 'session', arena: getExtinctionArena('extraction'),
    jumpHeight: 0, jumpVelocity: 0, clearedPads: [], assault: createExtinctionAssault(level),
    enemies: [{ kind, id: 'enemy', wx: 0, wy: 3.5, maxHp: 300, hp: 300, dmg: 8 }] };
}
function advance(s, ticks) {
  for (let i = 0; i < ticks; i++) {
    s.t++;
    advanceExtinctionPlayer(s);
    tickExtinctionAssault(s);
  }
}

for (const [kind, key] of [['Sniper', 'sniper'], ['Traqueur', 'rush'], ['Briseur', 'quake'],
  ['Essaim', 'swarm'], [CHAMPION, 'lance']]) {
  test(kind + ' commits a readable attack with a fixed target, no early hit, no double hit and no tracking', () => {
    const s = setup(kind);
    advance(s, 45);
    const p = s.assault.pending;
    assert.equal(p.key, key);
    assert.ok(inExtinctionStrike(s, p));
    const miss = structuredClone(s);
    advance(s, p.impact - s.t - 1);
    assert.equal(s.hp, 100);
    advance(s, 1);
    assert.equal(s.hp, 100 - EXTINCTION_PATTERNS[key].damage);
    tickExtinctionAssault(s);
    assert.equal(s.assault.hits, 1);
    miss.px = 5.3;
    miss.angle = Math.PI;
    advance(miss, p.impact - miss.t);
    assert.equal(miss.hp, 100);
    assert.equal(miss.assault.dodges, 1);
  });
}

test('patrol, assault and veteran differ only on opt-in systems, attack schedule and damage', () => {
  const patrol = setup('Sniper', 'patrol');
  advance(patrol, 205);
  assert.equal(patrol.assault, null);
  assert.equal(patrol.hp, 100);
  const a = setup('Sniper'), b = setup('Sniper', 'veteran');
  advance(a, 50); advance(b, 50);
  assert.ok(a.assault.pending.impact > b.assault.pending.impact);
  advance(b, b.assault.pending.impact - b.t);
  assert.equal(b.hp, 88);
  a.paused = true;
  const before = structuredClone(a);
  tickExtinctionAssault(a);
  assert.equal(jumpExtinctionAssault(a), false);
  assert.deepEqual(before, a);
  a.paused = false;
  a.enemies[0].hp = 0;
  advance(a, 80);
  assert.equal(a.assault.interrupts, 1);
  assert.equal(a.hp, 100);
});

test('armor, protocol guard, opaque cover and airborne evasion are resolved at impact', () => {
  const armored = setup('Sniper');
  armored.armor = 10;
  armored.protocols = { ...createExtinctionProtocolState({ heroId: 'practice' }, 'session'), guard: 10, reduction: .5 };
  advance(armored, 130);
  assert.deepEqual([armored.hp, armored.armor], [98, 8]);
  const s = setup('Sniper');
  advance(s, 50);
  s.arena = { ...s.arena, obstacles: [{ x: -1, y: 1, w: 2, h: 1, height: 2.8 }] };
  advance(s, 85);
  assert.equal(s.hp, 100);
  const jump = setup('Briseur');
  advance(jump, 109);
  jumpExtinctionAssault(jump);
  advance(jump, 10);
  assert.equal(jump.assault.dodges, 1);
});

test('double impulse, dive, contact evasion, slam line of sight, landing and recharge', () => {
  const s = setup('Traqueur');
  s.enemies[0].wy = .5;
  s.enemies.push({ ...s.enemies[0], id: 2, wx: 2.4 });
  s.arena = { ...s.arena, obstacles: [{ x: 1.4, y: -.2, w: .4, h: 1.6, height: 2.8 }] };
  assert.equal(extinctionContactPressure(s), 8);
  assert.equal(jumpExtinctionAssault(s), true);
  assert.equal(jumpExtinctionAssault(s), false);
  advance(s, 11);
  assert.equal(jumpExtinctionAssault(s), true);
  advance(s, 11);
  assert.ok(s.jumpHeight > 1.4);
  assert.equal(extinctionContactPressure(s), 0);
  assert.equal(jumpExtinctionAssault(s), true);
  assert.equal(jumpExtinctionAssault(s), false);
  advance(s, 7);
  assert.equal(s.jumpHeight, 0);
  assert.deepEqual(s.enemies.map(e => e.hp), [274, 300]);
  assert.equal(s.assault.slammed, 1);
  assert.equal(jumpExtinctionAssault(s), true);
  advance(s, 9);
  assert.equal(jumpExtinctionAssault(s), false);
  assert.equal(s.assault.slammed, 1);
});

test('the three champion phases survive overkill, drone deaths and rapid attacks', () => {
  const s = setup(CHAMPION), boss = s.enemies[0];
  advance(s, 21);
  assert.equal(s.assault.phase, 1);
  assert.equal(s.assault.pending.key, 'lance');
  advance(s, s.assault.pending.impact - s.t + 40);
  assert.equal(s.assault.pending.key, 'cross');
  assert.equal(inExtinctionStrike({ ...s, px: 2, py: 2 }, s.assault.pending), false);
  assert.equal(inExtinctionStrike({ ...s, px: 2 }, s.assault.pending), true);
  assert.equal(damageExtinctionEnemy(s, boss, 600), 150);
  assert.equal(damageExtinctionEnemy(s, boss, 600), 0);
  assert.equal(deployExtinctionShield(s, boss), true);
  assert.equal(deployExtinctionShield(s, boss), false);
  advance(s, 24);
  assert.equal(s.assault.pending.key, 'drain');
  assert.deepEqual([s.assault.phase, s.assault.drones], [2, 3]);
  assert.equal(damageExtinctionEnemy(s, boss, 100), 0);
  for (const drone of s.enemies.slice(1)) {
    assert.equal(drone.kind, PROTECTOR);
    damageExtinctionEnemy(s, drone, 50);
  }
  advance(s, 21);
  assert.equal(s.assault.pending.key, 'nova');
  assert.deepEqual([s.assault.phase, boss.shieldActive], [3, false]);
  assert.equal(damageExtinctionEnemy(s, boss, 300), 150);
  assert.equal(s.kills, 4);
});

test('all twenty base and moving door layouts place shield drones on playable terrain', () => {
  for (const mode of ['extraction', 'last_signal', 'infestation', 'hunt']) {
    for (const mask of [-1, 0, 1, 2, 3]) {
      const s = setup(CHAMPION);
      s.arena = getExtinctionArena(mode, mask < 0 ? 'classic' : 'switches', mask);
      s.enemies[0].hp = 150;
      deployExtinctionShield(s, s.enemies[0]);
      for (const drone of s.enemies.slice(1)) {
        const { wx, wy } = drone;
        // A drone uses the arena's enemy radius (.16), not the player's .22.
        assert.ok(wx >= s.arena.minX && wx <= s.arena.maxX && wy >= s.arena.minY && wy <= s.arena.maxY);
        for (const box of s.arena.obstacles) {
          assert.ok(wx <= box.x - .16 || wx >= box.x + box.w + .16
            || wy <= box.y - .16 || wy >= box.y + box.h + .16);
        }
      }
    }
  }
});

test('all three issued weapons use production ballistics, finite stock and firing guards', () => {
  for (const type of FIELD_LOADOUTS) {
    const s = setup('Briseur'), weapon = extinctionFieldArm(type);
    s.protocols = createExtinctionProtocolState({ heroId: s.heroId }, s.runId);
    s.weapon = { ...weapon, ammo: weapon.maxAmmo };
    const result = fireExtinctionPickupWeapon(s);
    assert.equal(result.fired, true);
    assert.equal(s.ammo, weapon.maxAmmo - 1);
    assert.equal(fireExtinctionPickupWeapon(s).reason, 'cooldown');
    assert.equal(s.protocols.projectiles.length, type === 'shotgun' ? 0 : 1);
  }
});
