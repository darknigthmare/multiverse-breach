import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { fighterBranchKeys } from '../src/game/fighterChain.js';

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
const oc = id => heroes.find(hero => hero.id === 'arca_' + id);
const until = (e, fn, limit = 60) => {
  for (let i = 0; i < limit && !fn(); i++) advance(e, 1);
  assert.ok(fn());
};

for (const side of ['player', 'cpu']) {
  test(side + ' unblocked light links before recovery, then a pursuing heavy ends the three-hit string', () => {
    const { e, a, d } = fixture(side);
    a.x = d.x + d.facing * 76;
    assert.ok(e.triggerSideAction(side, 'light'));
    assert.equal(e.triggerSideAction(side, 'heavy'), false);
    until(e, () => !!d.chain);
    assert.equal(e.canAct(d), false);
    assert.ok(e.hitStop > 0);
    assert.equal(fighterBranchKeys(e.getSnapshot()[side].chain, side === 'cpu'), side === 'cpu' ? 'P M' : 'F G');
    assert.ok(e.triggerSideAction(side, 'light'));
    assert.equal(e.triggerSideAction(side, 'heavy'), false);
    until(e, () => d.chain?.count === 2);
    const before = d.x;
    assert.equal(d.action.base, 11.7);
    assert.ok(e.triggerSideAction(side, 'heavy'));
    until(e, () => e.stats[side].currentCombo === 3);
    assert.equal(d.action.follow.count, 3);
    assert.equal(d.chain, null);
    assert.ok((d.x - before) * d.action.facing > 0);
    assert.ok(Math.abs(a.x - d.x) >= 62);
    assert.equal(e.getSnapshot()[side].combo, 3);
    assert.equal(e.getSummary().maxCombo, side === 'cpu' ? 0 : 3);
    assert.equal(Math.round((a.maxHp - a.currentHp) * 10), Math.round(e.stats[side].damage * 10));
  });

  test(side + ' whiffs, blocking, invulnerability or shields never grant a branch', () => {
    for (const mode of ['miss', 'guard', 'invulnerable', 'shield']) {
      const { e, a, d } = fixture(side);
      if (mode !== 'miss') a.x = d.x + d.facing * 65;
      if (mode === 'guard') {
        e.setSideInput(a.side, { guard: true });
        advance(e, 12);
      }
      if (mode === 'invulnerable') a.invulnerable = 1;
      if (mode === 'shield') a.battleItemShield = 200;
      assert.ok(e.triggerSideAction(side, 'light'));
      advance(e, 20);
      assert.equal(d.chain, null, mode);
      assert.ok(e.triggerSideAction(side, 'light'));
      assert.equal(d.action.base, 9.5, mode);
    }
  });

  test(side + ' paused queue is cleared and a spent branch never crosses a tag, jump, hit or guard', () => {
    for (const mode of ['expire', 'tag', 'jump', 'guard', 'damage', 'round']) {
      const { e, a, d } = fixture(side);
      a.x = d.x + d.facing * 65;
      e.triggerSideAction(side, 'light');
      until(e, () => !!d.chain);
      assert.ok(e.triggerSideAction(side, 'heavy'));
      e.setPaused(true);
      advance(e, 60);
      assert.equal(d.chain.queued, null);
      assert.equal(d.chain.remaining, 0.5);
      assert.equal(e.triggerSideAction(side, 'heavy'), false);
      e.setPaused(false);
      advance(e, 15);
      assert.equal(d.action, null);
      assert.ok(d.chain);
      if (mode === 'expire') advance(e, 19);
      if (mode === 'tag') assert.ok(e.requestTag(side, 1));
      if (mode === 'jump') assert.ok(e.triggerSideAction(side, 'jump'));
      if (mode === 'guard') { e.setSideInput(side, { guard: true }); advance(e, 1); }
      if (mode === 'damage') e.applyHit(a, d, { base: 6, type: 'heavy' });
      if (mode === 'round') e.endRound('victory');
      assert.equal(d.chain, null, mode);
    }
  });

  test(side + ' the original 11 secondary abilities use their real names, effects, timing and costs', () => {
    const nexus = heroes.filter(h => h.universe === 'Nexus de Convergence' && h.id.startsWith('arca_'));
    assert.equal(nexus.length, 11);
    const counts = {};
    for (const hero of nexus) {
      const { e, a, d } = fixture(side, hero);
      d.currentHp = d.maxHp * 0.5;
      d.meter = 29;
      assert.equal(e.triggerSideAction(side, 'special'), false);
      d.meter = 100;
      assert.ok(e.triggerSideAction(side, 'special'));
      const action = d.action;
      assert.equal(action.identity.name, hero.secondary.name, hero.id);
      assert.equal(action.nexusTechnique, true);
      assert.equal(d.meter, 70);
      assert.equal(d.abilityCooldowns.secondary, hero.secondary.cd);
      assert.equal(d.chainEnabled, true);
      const kind = action.effect === 'damage' ? action.delivery : action.effect;
      counts[kind] = (counts[kind] || 0) + 1;
      advance(e, 12);
      assert.equal(a.currentHp, a.maxHp);
      assert.equal(d.currentHp, d.maxHp / 2);
      advance(e, 38);
      if (kind === 'heal') assert.ok(d.currentHp > d.maxHp / 2, hero.id);
      if (kind === 'guard') assert.ok(d.superGuardSeconds > 0 && d.guard === 100);
      if (kind === 'buff') assert.ok(d.superBuffSeconds > 0 && d.superBuffMultiplier > 1);
      if (action.effect === 'damage') assert.ok(a.currentHp < a.maxHp, hero.id);
      else assert.equal(a.currentHp, a.maxHp, hero.id);
      assert.equal(e.triggerSideAction(side, 'special'), false);
      assert.equal(e.getSnapshot()[side].technique.name, hero.secondary.name);
      assert.ok(e.getSnapshot()[side].technique.remaining > 0);
    }
    assert.deepEqual(counts, { heal: 2, guard: 1, buff: 2, melee: 2, projectile: 2, area: 2 });
  });

  test(side + ' two confirmed primary hits spend ten meter on a real technique, no hit is invented for healing', () => {
    const { e, a, d } = fixture(side, oc('mirelle'));
    d.currentHp -= 60;
    e.triggerSideAction(side, 'light');
    until(e, () => !!d.chain);
    assert.equal(e.getSnapshot()[side].technique.cost, 20);
    assert.equal(e.triggerSideAction(side, 'special'), false);
    assert.ok(e.triggerSideAction(side, 'light'));
    until(e, () => d.chain?.count === 2);
    assert.equal(e.getSnapshot()[side].technique.cost, 10);
    assert.equal(e.getSnapshot()[side].chain.special, true);
    const before = d.meter, hp = a.currentHp;
    assert.ok(e.triggerSideAction(side, 'special'));
    advance(e, 24);
    assert.equal(d.meter, before - 10);
    assert.equal(d.action.follow.count, 3);
    assert.equal(e.stats[side].currentCombo, 2);
    assert.equal(a.currentHp, hp);
    assert.ok(d.currentHp > d.maxHp - 60);
    assert.equal(d.chain, null);
    assert.equal(e.getSnapshot()[side].technique.cost, 30);
  });
}

test('a projectile grants its branch at impact only, with no late recovery cancel after a new action or departure', () => {
  for (const mode of ['wait', 'second', 'tag', 'guard']) {
    const { e, a, d } = fixture('player', oc('sable'));
    a.x = d.x + 388;
    e.triggerPlayerAction('light');
    advance(e, 26);
    assert.equal(e.projectiles.length, 1);
    assert.equal(d.chain, null);
    if (mode === 'second') e.triggerPlayerAction('heavy');
    if (mode === 'tag') assert.ok(e.requestTag('player', 1));
    if (mode === 'guard') e.setInput({ guard: true });
    advance(e, 26);
    assert.ok(a.currentHp < a.maxHp);
    assert.equal(!!d.chain, mode === 'wait', mode);
    if (d.chain) assert.equal(e.getSnapshot().player.chain.heavy, false);
  }
});

test('the two announced ground techniques lock the original point, miss a jump or escape and cancel on interruption', () => {
  for (const id of ['tessera', 'nadir']) {
    for (const mode of ['jump', 'escape', 'interrupt']) {
      const { e, a, d } = fixture('player', oc(id));
      d.meter = 35;
      assert.ok(e.triggerPlayerAction('special'));
      assert.equal(d.action.zoneX, a.x);
      if (mode === 'jump') assert.ok(e.triggerSideAction(a.side, 'jump'));
      if (mode === 'escape') e.setSideInput(a.side, { right: true });
      if (mode === 'interrupt') e.applyHit(a, d, { type: 'heavy', base: 10 });
      advance(e, 48);
      assert.equal(a.currentHp, a.maxHp, id + mode);
      assert.equal(d.meter < 30, true);
      assert.equal(e.projectiles.length, 0);
    }
  }
});

test('named support commands and namesakes outside the Nexus retain their existing contracts', () => {
  const support = fixture('player', heroes.find(h => h.id === 'hannah_28dl'));
  assert.equal(support.d.chainEnabled, false);
  assert.equal(support.d.technique, null);
  assert.ok(support.e.triggerPlayerAction('light'));
  assert.equal(support.d.action.effect, 'buff');
  const { e, d } = fixture('player', { ...oc('mirelle'), universe: 'QA' });
  d.meter = 30;
  assert.ok(e.triggerPlayerAction('special'));
  assert.equal(d.action.nexusTechnique, undefined);
  assert.equal(d.technique, null);
});

test('Mirelle uses the measured combat strip and an action-bound pose without altering her run sheet or special presentation', async () => {
  const { fighterMirelleSprite, MIRELLE_DUEL_LAYOUT } = await vite.ssrLoadModule('/src/game/fighterMirelleAtlas.js');
  const { getSpriteFrameForLayout } = await vite.ssrLoadModule('/src/game/spriteAssets.js');
  const { e, d } = fixture('player', oc('mirelle'));
  assert.equal(MIRELLE_DUEL_LAYOUT.rowBands.length, 11);
  const band = MIRELLE_DUEL_LAYOUT.rowBands[2];
  assert.deepEqual(band, { top: 355, bottom: 530, feet: 512 });
  assert.ok(e.triggerPlayerAction('light'));
  advance(e, 10);
  const view = fighterMirelleSprite(d);
  assert.equal(getSpriteFrameForLayout('attack', 0, view.sourceSpriteLayoutWave16).row, 2);
  assert.deepEqual(view.presentationFrame, { row: 2, col: 1 });
  assert.equal(d.presentationFrame, undefined);
  for (const actor of [{ ...d, state: 'run' }, { ...d, action: { type: 'super' } }, { ...d, nexusDuel: false }]) {
    assert.equal(fighterMirelleSprite(actor), actor);
  }
});
