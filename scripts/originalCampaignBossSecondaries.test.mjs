import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCustomEnemyCatalog, buildCustomEnemyData, makeCustomEnemyId } from '../src/game/customBattle.js';
import { ENEMIES_DB, getFinalePolicyForUniverse } from '../src/game/enemies.js';
import { EngineRpg } from '../src/game/engineRpg.js';
import { getExpandedStages } from '../src/game/expandedUniverses.js';
import { HEROES_DB } from '../src/game/heroes.js';
import { getOriginalCampaignBossSecondary, getOriginalCampaignEnemySecondary } from '../src/game/originalCampaignEnemyActions.js';
import { ORIGINAL_UNIVERSE_DEFINITIONS } from '../src/game/originalUniverseWave.js';
import { getRpgActionProfile, getRpgCombatantAbility, resolveRpgTargets } from '../src/game/rpgTargeting.js';
import { resolveStageEnemyData } from '../src/game/stageEnemyResolver.js';

const stages = getExpandedStages();
const catalog = buildCustomEnemyCatalog();
const roster = ORIGINAL_UNIVERSE_DEFINITIONS.map(world => {
  const mission = world.stages.find(stage => stage.mode === 'RPG');
  const stage = stages.find(stage => stage.universe === world.universe && stage.stageKey === mission.stageKey);
  const enemies = ENEMIES_DB[world.universe];
  const boss = [...enemies.bosses, enemies.worldBoss].find(enemy => enemy.id === mission.bossId);
  return { world, stage, boss, enemies };
});
const noop = () => {};
const place = (unit, x, y) => Object.assign(unit, { x, y, homeX: x, homeY: y });
const ticks = (engine, count) => { for (let i = 0; i < count; i++) engine.update(); };

function makeBattle({ world, stage, boss, enemies }, campaign = false) {
  const heroes = HEROES_DB.filter(hero => hero.universe === world.universe);
  const kind = boss.production.isWorldBoss ? 'worldBoss' : 'boss';
  const enemyData = campaign ? {
    ...resolveStageEnemyData({ ...enemies, stage }),
    finalePolicy: stage.finalePolicy || getFinalePolicyForUniverse(world.universe)
  } : buildCustomEnemyData([makeCustomEnemyId(world.universe, kind, boss.name)], catalog);
  const layout = campaign ? stage : { ...stage, customBattle: { singleRoster: true, opponentControl: 'p2' } };
  const engine = new EngineRpg(1040, 520, heroes, enemyData, { add: noop }, noop, noop, layout);
  if (campaign) {
    // Enter the designated boss wave through the ordinary progression path.
    for (let i = 1; i < engine.maxWaves && !engine.enemies.some(enemy => enemy.id === boss.id); i++) {
      engine.enemies.forEach(enemy => { enemy.currentHp = 0; });
      engine.update();
    }
  }
  const source = engine.enemies.find(enemy => enemy.id === boss.id);
  assert.ok(source, `${boss.id} did not enter the ${campaign ? 'campaign' : 'custom'} battle`);
  assert.equal(source.isBoss, true);
  assert.equal(Boolean(source.isWorldBoss), boss.production.isWorldBoss);
  place(source, 660, 300);
  place(engine.heroes[0], 550, 300);
  place(engine.heroes[1], 575, 312);
  place(engine.heroes[2], 320, 510);
  [...engine.heroes, ...engine.enemies].forEach(unit => { unit.atb = 0; });
  engine.enemyGlobalRecovery = 0;
  source.atb = 100;
  return { engine, source };
}

test('one new secondary is attached to the actual RPG boss of each original world', () => {
  assert.equal(roster.length, 20);
  assert.equal(roster.filter(({ boss }) => boss.production.isWorldBoss).length, 19);
  assert.equal(new Set(roster.map(({ boss }) => getOriginalCampaignBossSecondary(boss).name)).size, 20);
  for (const { stage, boss, enemies } of roster) {
    assert.equal(stage.mode, 'RPG');
    assert.equal(stage.bossId, boss.id);
    const secondary = getOriginalCampaignBossSecondary(boss);
    assert.equal(secondary.cd, 3);
    assert.deepEqual(getRpgCombatantAbility(boss, 'secondary'), secondary);
    for (const other of [...enemies.monsters, ...enemies.bosses, enemies.worldBoss]) {
      if (other.id !== boss.id) assert.equal(getOriginalCampaignBossSecondary(other), null);
    }
    for (const slot of ['simple', 'defense', 'special', 'summon']) {
      assert.deepEqual(getRpgActionProfile(boss, slot, 'enemy'), getRpgActionProfile({ ...boss, secondary: null }, slot, 'enemy'));
    }
  }
  const ordinaryEnemies = Object.entries(ENEMIES_DB).flatMap(([universe, units]) => units.monsters.map(unit => ({ ...unit, universe })));
  assert.equal(ordinaryEnemies.filter(getOriginalCampaignEnemySecondary).length, 120);
});

test('altered source signals and explicit secondaries retain their previous RPG behavior', () => {
  const { boss } = roster[0];
  const lookalikes = [
    { id: 'other' }, { name: 'A different actor' }, { weapon: 'rifle' }, { universe: 'Other universe' },
    { sourceUniverse: 'Other universe' }, { sourceId: 'other' }, { sourceHeroId: 'other' },
    { isBoss: false }, { isWorldBoss: false }, { combatRole: 'commander' }, { production: null },
    { production: { ...boss.production, isWorldBoss: false } },
    { special: { ...boss.special, en: 'A different signature' } }, { special: { ...boss.special, targeting: {} } }
  ];
  for (const mismatch of lookalikes) {
    const actor = { ...boss, ...mismatch };
    assert.equal(getOriginalCampaignBossSecondary(actor), null);
    assert.equal(getRpgActionProfile(actor, 'secondary', 'enemy').name, 'Strong attack');
  }
  const supplied = { name: 'Custom bolt', type: 'bullet', dmg: 1, cd: 2 };
  assert.equal(getRpgCombatantAbility({ ...boss, secondary: supplied }, 'secondary'), supplied);
  assert.equal(getRpgCombatantAbility({ ...boss, secondary: null }, 'secondary'), null);
  assert.equal(getRpgCombatantAbility({ ...boss, rpgAttacks: { secondary: { shape: 'line' } } }, 'secondary'), null);
});

for (const encounter of roster) test(`${encounter.boss.name} uses the same second attack in campaign CPU and custom P2`, () => {
  const secondary = getOriginalCampaignBossSecondary(encounter.boss);
  for (const campaign of [false, true]) {
    const { engine, source } = makeBattle(encounter, campaign);
    try {
      const profile = engine.getActionContext(source, 'secondary', 'enemy').profile;
      assert.equal(profile.action, secondary);
      // P2 deliberately points at the first hero. The CPU can now angle
      // these wider cones toward the second hero and reach the third.
      const wideCone = campaign && profile.shape === 'cone' && profile.coneAngle >= 54;
      const intended = wideCone ? engine.heroes : profile.effect === 'buff' ? [source]
        : engine.heroes.slice(0, profile.shape === 'single' ? 1 : 2);
      const startingHp = engine.heroes.map(hero => hero.currentHp);

      if (campaign) {
        assert.equal(engine.opponentControl, 'cpu');
        engine.update();
      } else {
        assert.equal(engine.beginTargeting(source, 'secondary', 'enemy'), true);
        if (profile.effect === 'damage' && profile.delivery !== 'radial') {
          assert.equal(engine.selectTarget(engine.heroes[0].battleId), true);
        }
        const preview = engine.getTargetingState();
        assert.equal(preview.abilityName, secondary.name);
        assert.equal(preview.valid, true);
        assert.deepEqual(new Set(preview.previewTargetIds), new Set(intended.map(unit => unit.battleId)));
        assert.equal(source.atb, 100);
        assert.equal(source.cooldown, 0);
        assert.equal(engine.confirmTargeting(), true);
        assert.equal(engine.confirmTargeting(), false);
      }
      assert.equal(source.atb, 0);
      assert.equal(source.cooldown, 180);
      assert.equal(source.specialCharge, 20);
      const impactTick = profile.delivery === 'melee' ? 12 : 18;
      ticks(engine, impactTick - 1);
      assert.equal(source.rpgBuffTicks || 0, 0);
      assert.deepEqual(engine.heroes.map(hero => hero.currentHp), startingHp);
      assert.ok(engine.heroes.every(hero => Object.values(hero.statusEffects).every(ticks => ticks === 0)));
      ticks(engine, 1);
      if (profile.effect === 'buff') {
        assert.equal(source.rpgBuffMultiplier, 1.19);
        assert.ok(source.rpgBuffTicks > 0);
      }
      for (const [index, hero] of engine.heroes.entries()) {
        assert.equal(hero.currentHp < startingHp[index], intended.includes(hero) && secondary.dmg > 0, hero.name);
        for (const status of Object.keys(hero.statusEffects)) {
          assert.equal(hero.statusEffects[status] > 0, intended.includes(hero) && status === secondary.statusEffect, `${hero.name} ${status}`);
        }
      }
      const hpAfterImpact = engine.heroes.map(hero => hero.currentHp);
      ticks(engine, 24);
      assert.deepEqual(engine.heroes.map(hero => hero.currentHp), hpAfterImpact);
      assert.equal(source.actionPending, false);
    } finally {
      engine.dispose();
    }
  }
});

const finaleInputs = {
  japan_yomi_stair: [[2, 0], [0, 1], [1, 2, 0]],
  meridian_grand_clock: [[11, 2, 5, 8], [0, 9, 6, 3], [7, 10, 1, 4]],
  uchronia_one_history_engine: [[2, 0], [1, 3]]
};
for (const [stageKey, solutions] of Object.entries(finaleInputs)) {
  const mission = roster.find(({ stage }) => stage.stageKey === stageKey);
  test(stageKey + ' requires actual mission commands and pays once, without changing the custom roster', () => {
    const custom = makeBattle(mission);
    assert.equal(custom.engine.getOriginalFinaleState(), null);
    custom.engine.dispose();
    const { engine, source } = makeBattle(mission, true);
    const outcomes = [];
    engine.onComplete = result => outcomes.push(result);
    try {
      const hero = engine.heroes[0];
      for (const [step, solution] of solutions.entries()) {
        const before = engine.getOriginalFinaleState(hero);
        assert.ok(before, stageKey);
        assert.equal(before.step, step);
        assert.equal(before.locked, false);
        hero.atb = 100;
        assert.equal(engine.resolveOriginalFinale(step, solution, hero), false);
        engine.applyDamage(hero, source, 10 ** 7);
        assert.equal(source.currentHp, before.floor);
        assert.equal(engine.applyEncounterDamage(source, 10 ** 7, { directDamage: true }), true);
        assert.equal(source.currentHp, before.floor);
        assert.equal(engine.getOriginalFinaleState(hero).locked, true);
        assert.equal(engine.resolveOriginalFinale(step, solution.map(() => 1), hero), false);
        engine.paused = true;
        assert.equal(engine.resolveOriginalFinale(step, solution, hero), false);
        engine.paused = false;
        assert.equal(hero.atb, 100);
        hero.rpgSpecialVisual = { target: source };
        hero.rpgSpecialDurationTicks = 48;
        assert.equal(engine.resolveOriginalFinale(step, solution, hero), true);
        assert.equal(hero.atb, 0);
        assert.equal(hero.rpgSpecialVisual, null);
        assert.equal(hero.rpgSpecialDurationTicks, 0);
        assert.equal(engine.resolveOriginalFinale(step, solution, hero), false);
        ticks(engine, 35);
      }
      assert.equal(source.currentHp, 0);
      assert.equal(engine.getOriginalFinaleState(), null);
      ticks(engine, 260);
      assert.deepEqual(outcomes, ['victory']);
    } finally { engine.dispose(); }
  });
  test(stageKey + ' restores the boss after a direct environmental knockout before the final command', () => {
    const { engine, source } = makeBattle(mission, true);
    try {
      const { floor } = engine.getOriginalFinaleState();
      Object.assign(source, { currentHp: 0, state: 'dead', stateTimer: 999, atb: 0, actionPending: true });
      engine.update();
      assert.equal(source.currentHp, floor);
      assert.equal(source.state, 'idle');
      assert.equal(source.actionPending, false);
      assert.equal(engine.getOriginalFinaleState().locked, true);
      assert.equal(engine.gameOver, false);
    } finally { engine.dispose(); }
  });
  test(stageKey + ' auto mode finishes each step with a living ready party member', () => {
    const { engine, source } = makeBattle(mission, true);
    try {
      engine.autoBattle = true;
      for (const [step] of solutions.entries()) {
        const state = engine.getOriginalFinaleState();
        assert.equal(state.step, step);
        engine.applyEncounterDamage(source, source.maxHp * 5, { directDamage: true });
        const actor = engine.heroes[step % engine.heroes.length];
        actor.atb = 100;
        engine.update();
        assert.equal(actor.atb, 0);
      }
      assert.equal(source.currentHp, 0);
    } finally { engine.dispose(); }
  });
}

test('all twenty original RPG boss specials have playable names and retain their source text', () => {
  const names = new Set();
  for (const { boss } of roster) {
    const profile = getRpgActionProfile(boss, 'special', 'enemy');
    assert.notEqual(profile.name, 'special');
    assert.equal(profile.action.fr, boss.special.fr);
    names.add(profile.name);
    const custom = { name: 'Custom', type: 'melee', dmg: 2 };
    assert.equal(getRpgCombatantAbility({ ...boss, special: custom }, 'special'), custom);
    const foreign = { ...boss, sourceUniverse: 'Another world' };
    if (boss.id.startsWith('aegea_moirai:')) assert.equal(getRpgCombatantAbility(foreign, 'special'), foreign.special);
  }
  assert.equal(names.size, roster.length);
});

for (const [worldId, shape] of Object.entries({
  aegea_moirai: 'group', nine_realms_last_twilight: 'multi', yomi_no_kage: 'cone',
  mandate_nine_heavens: 'line', aetherion_seven_laws: 'area', infernum_nine_pits: 'area'
})) test(worldId + ' boss special lands on the previewed targets only and spends one charge', () => {
  const { engine, source } = makeBattle(roster.find(({ boss }) => boss.id.startsWith(worldId + ':')));
  try {
    source.specialCharge = 100;
    assert.ok(engine.beginTargeting(source, 'special', 'enemy'));
    const preview = engine.getTargetingState();
    assert.equal(preview.shape, shape);
    assert.ok(preview.valid);
    assert.ok(engine.confirmTargeting());
    assert.equal(engine.confirmTargeting(), false);
    assert.equal(source.specialCharge, 0);
    assert.equal(source.atb, 0);
    ticks(engine, 60);
    for (const unit of engine.heroes) {
      const included = preview.previewTargetIds.includes(unit.battleId);
      assert.equal(unit.currentHp < unit.maxHp, included);
      const status = preview.profile.action.statusEffect;
      if (status) assert.equal(unit.statusEffects[status] > 0, included);
    }
  } finally { engine.dispose(); }
});

test('the Chronophage spends live battle time, refunds broken anchors and reports exactly one timeout defeat', () => {
  const { engine, source } = makeBattle(roster.find(({ stage }) => stage.stageKey === 'meridian_grand_clock'), true);
  const results = [];
  engine.onComplete = result => results.push(result);
  try {
    const hero = engine.heroes[0];
    hero.atb = 100;
    source.atb = 0;
    engine.enemyGlobalRecovery = 3600;
    assert.equal(engine.getOriginalFinaleState().seconds, 120);
    engine.paused = true;
    ticks(engine, 60);
    engine.paused = false;
    assert.ok(engine.beginTargeting(hero, 'simple'));
    ticks(engine, 60);
    engine.cancelTargeting();
    assert.equal(engine.getOriginalFinaleState().seconds, 120);
    ticks(engine, 60);
    assert.equal(engine.getOriginalFinaleState().seconds, 119);
    engine.applyDamage(hero, source, 10 ** 7);
    assert.equal(engine.resolveOriginalFinale(0, [11, 2, 5, 8], hero), true);
    assert.equal(engine.getOriginalFinaleState().seconds, 139);
    engine.originalFinale.ticks = 1;
    ticks(engine, 300);
    assert.equal(engine.gameOver, true);
    assert.ok(hero.currentHp > 0);
    assert.deepEqual(results, ['defeat']);
  } finally { engine.dispose(); }
});

test('Yomi seals reduce the maximum number of targets of the next procession', () => {
  const { engine, source } = makeBattle(roster.find(({ stage }) => stage.stageKey === 'japan_yomi_stair'), true);
  try {
    place(engine.heroes[2], 490, 301);
    engine.enemyGlobalRecovery = 3600;
    for (const [step, input] of finaleInputs.japan_yomi_stair.entries()) {
      const context = engine.getActionContext(source, 'special', 'enemy');
      const selectedTargetIds = engine.chooseDefaultTargets(context);
      assert.equal(resolveRpgTargets({ ...context, selectedTargetIds }).targets.length, 3 - step);
      const hero = engine.heroes[step];
      hero.atb = 100;
      engine.applyDamage(hero, source, 10 ** 7);
      assert.equal(engine.resolveOriginalFinale(step, input, hero), true);
    }
  } finally { engine.dispose(); }
});

test('Aevum preserves the chosen city pair first and auto mode can finish with the remaining bridge pair', () => {
  const { engine, source } = makeBattle(roster.find(({ stage }) => stage.stageKey === 'uchronia_one_history_engine'), true);
  try {
    const [first, second] = engine.heroes;
    first.atb = second.atb = 100;
    engine.applyDamage(first, source, 10 ** 7);
    assert.ok(engine.resolveOriginalFinale(0, [3, 1], first));
    engine.applyDamage(second, source, 10 ** 7);
    assert.deepEqual(engine.getOriginalFinaleState().fixed, [1, 3]);
    assert.equal(engine.resolveOriginalFinale(1, [1, 3], second), false);
    assert.equal(second.atb, 100);
    engine.autoBattle = true;
    engine.update();
    assert.deepEqual(engine.originalFinale.fixed, [1, 3, 0, 2]);
    assert.equal(source.currentHp, 0);
  } finally { engine.dispose(); }
});
