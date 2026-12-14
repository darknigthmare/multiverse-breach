import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { createServer } from './fixtures/ssrTestServer.mjs';

let server, EngineRpg, installSignatureDirector;
before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)), appType: 'custom',
    logLevel: 'silent', server: { middlewareMode: true }
  });
  ({ EngineRpg } = await server.ssrLoadModule('/src/game/engineRpg.js'));
  ({ installSignatureDirector } = await server.ssrLoadModule('/src/game/signatureDirector.js'));
});
after(async () => { await server.close(); });

const unit = (id, universe, category = 'fighter') => ({
  id, name: id, category, universe, hp: 650, atk: 20, spd: 5, def: 10,
  stats: { hp: 650, atk: 20, spd: 5, def: 10 },
  simple: { name: 'Strike', type: 'melee', dmg: 1 },
  secondary: { name: 'Pierce', type: 'bullet', dmg: 1.5, cd: 4 },
  defense: { name: 'Guard', type: 'shield', dur: 1, reduce: .5 }
});
function battle(t, opponentControl = 'p2') {
  const team = [unit('one', 'A'), unit('two', 'A'), unit('three', 'B')];
  const opponents = [unit('alpha', 'C'), unit('beta', 'D', 'medic')];
  const engine = new EngineRpg(760, 420, team, { monsters: opponents, customRoster: opponents, bosses: [] },
    { add() {} }, () => {}, () => {}, { customBattle: { singleRoster: true, opponentControl } });
  t.after(() => engine.dispose());
  installSignatureDirector(engine, { mode: 'RPG' });
  for (const actor of [...engine.heroes, ...engine.enemies]) actor.atb = 100;
  engine.enemyGlobalRecovery = 0;
  return engine;
}
const advance = (engine, steps) => {
  for (let i = 0; i < steps; i++) engine.update();
};

test('a preview and a cancellation cost nothing, a confirmed pair pays once and only delays its intended recipient', t => {
  const e = battle(t);
  const [actor, partner, other] = e.heroes;
  const [first, second] = e.enemies;
  assert.equal(e.beginTargeting(actor, 'secondary'), true);
  assert.equal(e.selectAtbAssist(partner.battleId), true);
  assert.equal(e.getTargetingState().assist.selectedId, partner.battleId);
  assert.equal(e.selectTarget(second.battleId), true);
  assert.equal(e.getTargetingState().assist.selectedId, null);
  assert.equal(e.selectAtbAssist(other.battleId), true);
  advance(e, 30);
  assert.equal(e.cancelTargeting(), true);
  assert.deepEqual([actor.atb, partner.atb, other.atb, actor.cooldown], [100, 100, 100, 0]);
  assert.equal(e.beginTargeting(actor, 'secondary'), true);
  assert.deepEqual(e.getTargetingState().assist.partners.map(p => [p.kind, p.delay]), [['universe', 70], ['category', 60]]);
  assert.equal(e.selectAtbAssist(partner.battleId), true);
  assert.equal(e.confirmTargeting(), true);
  assert.equal(e.confirmTargeting(), false);
  assert.deepEqual([actor.atb, partner.atb, other.atb, actor.cooldown], [0, 60, 100, 240]);
  assert.equal(partner.specialCharge, 0);
  assert.equal(partner.cooldown, 0);
  assert.equal(first.atb, 100);
  e.setPaused(true);
  advance(e, 30);
  assert.equal(first.atb, 100);
  e.setPaused(false);
  advance(e, 18);
  assert.ok(first.currentHp < first.maxHp);
  assert.equal(first.atb, 30);
  assert.equal(second.atb, 100);
});

test('P2 can use its own team, but cannot pay with a player character or reveal an opponent forecast', t => {
  const e = battle(t);
  const [actor, partner] = e.enemies;
  assert.equal(e.getEnemyIntent(), null);
  assert.equal(e.beginTargeting(actor, 'simple', 'enemy'), true);
  assert.equal(e.selectAtbAssist(e.heroes[1].battleId), false);
  assert.equal(e.selectAtbAssist(actor.battleId), false);
  assert.equal(e.selectAtbAssist(partner.battleId), true);
  assert.equal(e.confirmTargeting(), true);
  assert.equal(partner.atb, 60);
  advance(e, 12);
  assert.equal(e.heroes[0].atb, 50);
});

test('a second support cannot chain a pending or accepted delay before the target acts', t => {
  const e = battle(t);
  const [one, two, three] = e.heroes;
  const target = e.enemies[0];
  e.beginTargeting(one, 'simple');
  e.selectAtbAssist(two.battleId);
  e.confirmTargeting();
  e.beginTargeting(three, 'simple');
  assert.ok(e.getTargetingState().assist.locked);
  assert.equal(e.selectAtbAssist(two.battleId), false);
  e.cancelTargeting();
  advance(e, 35);
  target.atb = 100;
  e.beginTargeting(three, 'simple');
  assert.ok(e.getTargetingState().assist.locked);
  e.cancelTargeting();
  assert.equal(e.triggerEnemyAbility(target, 'simple'), true);
  advance(e, 40);
  target.atb = 100;
  e.beginTargeting(three, 'simple');
  assert.equal(e.getTargetingState().assist.locked, false);
});

test('the live selector invalidates a lost partner without silently spending either gauge', t => {
  const e = battle(t);
  const [actor, partner] = e.heroes;
  const [target] = e.enemies;
  e.beginTargeting(actor, 'simple');
  partner.atb = 39;
  assert.equal(e.selectAtbAssist(partner.battleId), false);
  partner.atb = 40;
  target.atb = 39;
  assert.equal(e.selectAtbAssist(partner.battleId), false);
  target.atb = 82;
  assert.equal(e.selectAtbAssist(partner.battleId), true);
  e.cancelActorActions(partner);
  assert.equal(e.getTargetingState().valid, false);
  assert.equal(e.confirmTargeting(), false);
  assert.equal(partner.atb, 40);
  assert.equal(actor.atb, 100);
  assert.equal(e.selectAtbAssist(null), true);
  assert.equal(e.confirmTargeting(), true);
  assert.equal(partner.atb, 40);
});

for (const failure of ['item shield', 'replacement', 'cancelled attack', 'partner KO', 'earlier enemy command']) {
  test('a paid support cannot delay through ' + failure, t => {
    const e = battle(t);
    const [actor, partner] = e.heroes;
    const [target] = e.enemies;
    e.beginTargeting(actor, 'secondary');
    e.selectAtbAssist(partner.battleId);
    assert.equal(e.confirmTargeting(), true);
    if (failure === 'item shield') target.battleItemShield = target.maxHp;
    if (failure === 'replacement') e.enemies[0] = { ...target };
    if (failure === 'cancelled attack') e.cancelActorActions(actor);
    if (failure === 'partner KO') partner.currentHp = 0;
    if (failure === 'earlier enemy command') {
      assert.ok(e.triggerEnemyAbility(target, 'defense'));
      target.atb = 90;
    }
    advance(e, 18);
    assert.equal(e.enemies[0].atb, failure === 'earlier enemy command' ? 90 : 100);
    assert.equal(e.atbAssist.blocked(e.enemies[0]), false);
  });
}

test('forecast follows real enemy action priorities, targets, recovery and glitch slowdown', t => {
  const e = battle(t, 'cpu');
  const [slow, fast] = e.enemies;
  slow.atb = 80;
  fast.atb = 98;
  fast.cooldown = 4;
  fast.statusEffects.glitched = 60;
  e.enemyGlobalRecovery = 6;
  const forecast = e.getEnemyIntent();
  assert.deepEqual(e.getEnemyIntent(), forecast);
  assert.equal(forecast.actorId, fast.battleId);
  assert.equal(forecast.abilityName, 'Pierce');
  assert.equal(fast.atb, 98);
  assert.equal(e.actionQueue.length, 0);
  e.beginTargeting(e.heroes[0], 'simple');
  advance(e, 100);
  assert.deepEqual(e.getEnemyIntent(), forecast);
  e.cancelTargeting();
  advance(e, forecast.ticks - 1);
  assert.equal(fast.actionPending, undefined);
  e.update();
  assert.ok(fast.actionPending);
  assert.equal(fast.cooldown, 240);
  assert.equal(fast.focusTargetId, forecast.targets[0].id);
  assert.equal(e.getEnemyIntent(), null);
});

test('forecasting an earlier CPU turn does not let support erase the next gauge', t => {
  const e = battle(t, 'cpu');
  const [actor, partner] = e.heroes;
  const [target, other] = e.enemies;
  target.atb = 99;
  other.atb = 5;
  assert.ok(e.beginTargeting(actor, 'simple'));
  const { assist } = e.getTargetingState();
  assert.equal(assist.impactTicks, 12);
  assert.equal(assist.targetId, e.getEnemyIntent().actorId);
  assert.ok(e.getEnemyIntent().ticks < assist.impactTicks);
  assert.ok(e.selectAtbAssist(partner.battleId));
  assert.ok(e.confirmTargeting());
  advance(e, assist.impactTicks);
  assert.equal(target.atb, 0);
  assert.equal(target.actionPending, true);
  assert.equal(e.atbAssist.blocked(target), false);
  assert.ok(target.currentHp < target.maxHp);
  assert.ok(partner.atb < 100);
});

test('support respects actor controls, targeting scope and lifetime changes', t => {
  const e = battle(t);
  const [actor, partner] = e.heroes;
  const [target] = e.enemies;
  actor.secondary = { name: 'Arc', type: 'group', dmg: 1, targeting: { shape: 'group' } };
  assert.ok(e.beginTargeting(actor, 'secondary'));
  assert.equal(e.getTargetingState().assist, null);
  assert.equal(e.selectAtbAssist(partner.battleId), false);
  e.cancelTargeting();
  assert.ok(e.beginTargeting(actor, 'simple'));
  partner.rpgControlTicks = 45;
  assert.equal(e.selectAtbAssist(partner.battleId), false);
  partner.rpgControlTicks = 0;
  assert.equal(e.selectAtbAssist(partner.battleId), true);
  e.cancelActorActions(target);
  assert.equal(e.confirmTargeting(), false);
  assert.equal(actor.atb, 100);
  assert.equal(partner.atb, 100);
});
