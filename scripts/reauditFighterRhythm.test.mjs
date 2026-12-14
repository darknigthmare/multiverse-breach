import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { fighterRiposteKeys, fighterRhythmStatus } from '../src/game/fighterRhythm.js';

let vite, Fighter, heroes;
const engines = [];
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ EngineFighter: Fighter } = await vite.ssrLoadModule('/src/game/engineFighter.js'));
  ({ HEROES_DB: heroes } = await vite.ssrLoadModule('/src/game/heroes.js'));
});
afterEach(() => engines.splice(0).forEach(e => e.dispose()));
after(async () => vite?.close());

const actor = (id, def = 7) => ({ id, name: id, universe: 'QA',
  stats: { hp: 220, atk: 14, def, spd: 7 }, simple: { name: 'Tap', type: 'melee', dmg: 1 },
  special: { name: 'Burst', type: 'melee', dmg: 2 } });
const advance = (engine, frames) => {
  for (let i = 0; i < frames; i++) engine.update(1 / 60);
};
function fixture(side = 'player', hero = actor('defender'), foe = actor('attacker'), options = {}) {
  const team = camp => [camp === side ? hero : foe, actor(camp + '-reserve')];
  const e = new Fighter(960, 540, team('player'), team('cpu'), { add() {} }, () => {}, () => {},
    { opponentControl: 'p2', ...options });
  engines.push(e);
  e.countdown = 0;
  const a = e.getOpponent(side), d = e.getActive(side);
  d.x = side === 'player' ? 350 : 442;
  a.x = side === 'player' ? 442 : 350;
  d.guard = 50;
  return { e, a, d };
}
function timeGuard({ e, a, d }) {
  assert.ok(e.tryAction(a.side, 'heavy'));
  advance(e, 10);
  assert.equal(fighterRhythmStatus(a).phase, 'startup');
  e.setSideInput(d.side, { guard: true });
  advance(e, 1);
  assert.equal(fighterRhythmStatus(d).phase, 'perfect');
  advance(e, 3);
  assert.equal(fighterRhythmStatus(d).phase, 'opening');
}

for (const side of ['player', 'cpu']) {
  test(side + ' timed guard creates one buffered response, without chip or fabricated score', () => {
    const f = fixture(side), { e, a, d } = f;
    timeGuard(f);
    assert.equal(d.currentHp, d.maxHp);
    assert.equal(a.meter + d.meter, 0);
    assert.equal(e.stats[a.side].damage, 0);
    assert.equal(e.stats[a.side].currentCombo, 0);
    assert.ok(a.hitstun > 0 && d.guard > 55 && e.hitStop > 0);
    assert.deepEqual(e.getSnapshot().exchanges[side], { parries: 1, ripostes: 0 });
    assert.equal(e.triggerSideAction(side, 'light'), true);
    assert.equal(e.triggerSideAction(side, 'heavy'), false);
    assert.equal(d.action, null);
    advance(e, 6);
    assert.equal(d.action?.type, 'light');
    assert.equal(fighterRhythmStatus(d).phase, 'counter');
    advance(e, 6);
    assert.ok(a.currentHp < a.maxHp);
    assert.ok(a.hitstun >= 0.33);
    assert.ok(Math.abs(a.x - d.x) >= 62 && Math.abs(a.x - d.x) < 78);
    assert.deepEqual(e.getSummary().exchanges[side], { parries: 1, ripostes: 1 });
    assert.equal(d.rhythm.opening, 0);
    assert.equal(e.getSummary().rewards.gold, 0);
  });

  test(side + ' early hold, repeated taps, or a press during recovery do not refresh the parry', () => {
    for (const mode of ['hold', 'taps', 'stunned']) {
      const { e, a, d } = fixture(side);
      assert.ok(e.tryAction(a.side, 'heavy'));
      if (mode === 'stunned') d.hitstun = 0.1;
      e.setSideInput(side, { guard: true });
      advance(e, 7);
      if (mode === 'taps') {
        e.setSideInput(side, {}); advance(e, 1);
        e.setSideInput(side, { guard: true });
      }
      advance(e, 8);
      assert.ok(d.currentHp < d.maxHp && d.guard < 40, mode);
      assert.equal(e.stats[d.side].parries, 0);
      assert.equal(fighterRhythmStatus(a).phase, 'recovery');
    }
  });

  test(side + ' a fresh heavy response breaks guard by style and stays a single native hit', () => {
    for (const [def, broken] of [[7, false], [16, true]]) {
      const f = fixture(side, actor('blocker', def)), { e, a, d } = f;
      timeGuard(f);
      assert.equal(d.rhythm.style, broken ? 'bulwark' : 'assault');
      e.setSideInput(side, {});
      e.setSideInput(a.side, { guard: true });
      advance(e, 32);
      assert.equal(a.guarding, true);
      a.guard = 39;
      assert.ok(e.triggerSideAction(side, 'heavy'));
      advance(e, 15);
      assert.equal(a.guardBreak > 0, broken);
      assert.equal(e.stats[side].ripostes, 1);
      assert.equal(e.stats[side].currentCombo, 1);
    }
  });

  test(side + ' a projectile can be parried at impact without stunning its distant owner', () => {
    const { e, a, d } = fixture(side, { ...actor('distance'), weaponType: 'magic' }, { ...actor('foe'), weaponType: 'magic' });
    a.x = d.x + d.facing * 350;
    a.meter = 30;
    assert.equal(d.rhythm.style, 'ranged');
    assert.ok(e.tryAction(a.side, 'special'));
    advance(e, 40);
    assert.equal(e.projectiles.length, 1);
    assert.equal(a.action, null);
    e.setSideInput(side, { guard: true });
    advance(e, 7);
    assert.equal(e.projectiles.length, 0);
    assert.equal(a.hitstun, 0);
    assert.equal(d.currentHp, d.maxHp);
    assert.equal(e.stats[side].parries, 1);
    assert.equal(e.stats[side].damage, 0);
  });

  test(side + ' pause cancels queued inputs and freezes the earned window, tag clears it', () => {
    const f = fixture(side), { e, d } = f;
    timeGuard(f);
    assert.ok(e.triggerSideAction(side, 'light'));
    const opening = d.rhythm.opening;
    e.setPaused(true);
    assert.equal(e.triggerSideAction(side, 'heavy'), false);
    assert.equal(d.rhythm.queued, null);
    assert.equal(d.guarding, false);
    advance(e, 15);
    assert.equal(d.rhythm.opening, opening);
    e.setPaused(false);
    advance(e, 7);
    assert.equal(d.action, null);
    assert.ok(e.requestTag(side, 1));
    assert.equal(e.getActive(side).rhythm.opening, 0);
    assert.equal(d.rhythm.opening, 0);
  });
}

test('expired openings, opponent departure, interruption and round transitions cannot leave a bonus', () => {
  for (const cause of ['time', 'tag', 'damage', 'round']) {
    const f = fixture(), { e, a, d } = f;
    timeGuard(f);
    advance(e, 5);
    e.setSideInput(d.side, {});
    if (cause === 'time') advance(e, 37);
    if (cause === 'tag') { advance(e, 26); assert.ok(e.requestTag(a.side, 1)); }
    if (cause === 'damage') { advance(e, 1); e.applyHit(a, d, { base: 6, type: 'heavy' }); }
    if (cause === 'round') e.endRound('victory');
    assert.equal(d.rhythm.opening, 0, cause);
    assert.equal(d.rhythm.queued, null);
    if (cause === 'time') {
      assert.ok(e.triggerPlayerAction('light'));
      assert.equal(d.action.riposte, undefined);
    }
  }
});

test('a super or a native item shield keeps the established defence rules', () => {
  for (const type of ['super', 'shield']) {
    const { e, a, d } = fixture();
    if (type === 'shield') d.battleItemShield = 40;
    a.meter = 100;
    assert.ok(e.tryAction(a.side, type === 'shield' ? 'heavy' : 'super'));
    advance(e, Math.ceil(a.action.hitAt * 60) - 3);
    e.setSideInput(d.side, { guard: true });
    advance(e, 4);
    assert.equal(e.stats[d.side].parries, 0);
    if (type === 'shield') assert.ok(d.battleItemShield < 40 && d.currentHp === d.maxHp);
    else assert.ok(d.currentHp < d.maxHp);
  }
});

test('authored support stays support, and does not invent a damaging reply', () => {
  const actor = heroes.find(a => a.id === 'hannah_28dl');
  assert.ok(actor);
  const f = fixture('player', actor), { e, a, d } = f;
  timeGuard(f);
  assert.equal(fighterRiposteKeys(fighterRhythmStatus(d), false), '');
  advance(e, 6);
  assert.ok(e.triggerPlayerAction('light'));
  assert.equal(d.action.effect, 'buff');
  assert.equal(d.action.riposte, undefined);
  advance(e, 50);
  assert.equal(a.currentHp, a.maxHp);
  assert.equal(e.stats.player.ripostes, 0);
});

test('all eleven original Nexus primaries keep their names, damage factors and declared guard reductions', () => {
  const roster = heroes.filter(h => h.universe === 'Nexus de Convergence' && h.id.startsWith('arca_'));
  assert.equal(roster.length, 11);
  const distribution = {};
  for (const hero of roster) {
    const { e, a, d } = fixture('player', hero);
    distribution[d.rhythm.style] = (distribution[d.rhythm.style] || 0) + 1;
    a.x = d.x + 245;
    assert.ok(e.triggerPlayerAction('light'), hero.id);
    assert.equal(d.action.nexusPrimary, true, hero.id);
    assert.equal(d.action.identity.name, hero.simple.name);
    assert.equal(d.action.base, 9.5 * hero.simple.dmg);
    const contact = hero.simple.type === 'melee';
    assert.equal(d.action.delivery, contact ? 'melee' : 'projectile');
    advance(e, 12);
    assert.equal(e.projectiles.length, contact ? 0 : 1);
    assert.equal(a.currentHp, a.maxHp, hero.id);
    advance(e, 18);
    assert.equal(a.currentHp < a.maxHp, !contact, hero.id);
    e.setInput({ guard: true });
    advance(e, 5);
    assert.equal(d.guardReduction, hero.defense.reduce);
    assert.equal(d.guarding, true);
    if (contact) {
      e.setInput({});
      a.x = d.x + 66;
      assert.ok(e.triggerPlayerAction('light'));
      advance(e, 12);
      assert.ok(a.currentHp < a.maxHp);
    }
  }
  assert.deepEqual(distribution, { ranged: 6, bulwark: 3, assault: 2 });
});

test('a real Nexus reply steps back, launches once and scores only when its projectile arrives', () => {
  const f = fixture('player', heroes.find(h => h.id === 'arca_mirelle')), { e, a, d } = f;
  timeGuard(f);
  const start = d.x;
  assert.ok(e.triggerPlayerAction('light'));
  e.setInput({});
  advance(e, 15);
  assert.ok(d.x < start);
  assert.equal(a.currentHp, a.maxHp);
  assert.equal(e.stats.player.ripostes, 0);
  advance(e, 9);
  assert.equal(e.stats.player.ripostes, 1);
  assert.equal(e.projectiles.length, 0);
  assert.ok(a.currentHp < a.maxHp);
});

test('a cooldown never spends the reply and tapping guard again cannot extend it', () => {
  const f = fixture('player', heroes.find(h => h.id === 'arca_mirelle')), { e, d } = f;
  timeGuard(f);
  e.setInput({});
  advance(e, 7);
  const before = d.rhythm.opening;
  d.abilityCooldowns.simple = 1;
  assert.equal(e.triggerPlayerAction('light'), false);
  assert.equal(d.rhythm.opening, before);
  e.setInput({ guard: true });
  advance(e, 6);
  assert.equal(d.rhythm.window, 0);
  assert.ok(d.rhythm.opening < before);
  assert.ok(e.triggerPlayerAction('heavy'));
  assert.equal(d.action.riposte.pressure, 12);
});

test('a namesake outside the Nexus uses the existing custom rules', () => {
  const hero = { ...heroes.find(h => h.id === 'arca_mirelle'), universe: 'QA' };
  const { e, d } = fixture('player', hero);
  assert.ok(e.triggerPlayerAction('light'));
  assert.equal(d.action.nexusPrimary, undefined);
  assert.equal(d.action.range, 78);
});
