import assert from 'node:assert/strict';
import { register } from 'node:module';
import test, { afterEach } from 'node:test';
import { canOccupyTerrainSurface, findTerrainPath, getTerrainUnitFootprint, normalizeTacticsTerrain } from '../src/game/tacticsTerrain.js';
import { TACTICS_ORIGINAL_MATERIALS } from '../src/game/tacticsOriginalPresentation.js';
import { getTacticsEnvironmentProfile } from '../src/game/tacticsEnvironmentRenderer.js';

register('./sourceSceneTestLoader.mjs', import.meta.url);
const { EngineTactics } = await import('../src/game/engineTactics.js');
const { getExpandedStages } = await import('../src/game/expandedUniverses.js');
const { FUSION_MISSIONS } = await import('../src/game/narrativeSystems.js');
const { getTacticsBattlefield, getTacticsPickupPositions } = await import('../src/game/tacticsBattlefields.js');
const { normalizeCustomBattlePreset, buildCustomRuntimeStage } = await import('../src/game/customBattle.js');

const campaign = getExpandedStages();
const fusion = FUSION_MISSIONS.find(mission => mission.id === 'relic_investigation_route');
const stages = [
  campaign.find(stage => stage.stageKey === 'neon_helix_memory_vault'),
  campaign.find(stage => stage.stageKey === 'uchronia_ministry_correct_history'),
  { id: fusion.stageId, fusionMission: fusion, name: fusion.title.en, universe: fusion.primaryUniverse, mode: fusion.mode },
  campaign.find(stage => stage.stageKey === 'japan_onmyo_archive'),
  campaign.find(stage => stage.stageKey === 'china_bureau_scrolls'),
  campaign.find(stage => stage.stageKey === 'primordia_first_temple')
];
const boards = ['neon_helix_memory_vault_tactics', 'aevum_history_ministry_tactics', 'fusion_three_relics_tactics',
  'yomi_onmyo_archive_tactics', 'mandate_scroll_bureau_tactics', 'mythos_first_temple_tactics'];
const engines = [];
afterEach(() => engines.splice(0).forEach(engine => engine.dispose()));

function play(stage, { boss = false, heroCount = 1 } = {}) {
  const heroes = Array.from({ length: heroCount }, (_, index) => ({
    id: 'operator-' + index, name: 'Operator', universe: 'Nexus de Convergence', category: 'tactical',
    stats: { hp: 1000, atk: 40, def: 10, spd: 100 },
    simple: { name: 'Strike', dmg: 1 }, secondary: { name: 'Burst', dmg: 2, cd: 1 },
    special: { name: 'Limit', dmg: 3 }, defense: { name: 'Guard', reduce: 0.4, dur: 2 }
  }));
  const adversary = { name: 'Scout', hp: 100, atk: 1, spd: 1, isBoss: boss };
  const outcomes = [];
  const engine = new EngineTactics(1040, 560, heroes, { monsters: [adversary], bosses: [], customRoster: [adversary] },
    { add() {} }, () => {}, (result, summary) => outcomes.push({ result, summary }),
    { ...stage, disableHazards: true, customBattle: { singleRoster: true, opponentControl: 'p2' } });
  engines.push(engine);
  return { engine, outcomes, hero: engine.heroes[0] };
}

function pass(engine) {
  const serial = engine.turnSerial;
  assert.equal(engine.skipActiveTurn(), true);
  for (let tick = 0; tick < 100 && serial === engine.turnSerial && !engine.gameOver; tick++) engine.update();
  assert.ok(engine.turnSerial > serial || engine.gameOver);
}

function travel(engine, hero, destination) {
  let moves = 0;
  while (hero.surfaceId !== destination.surfaceId && !engine.gameOver && moves++ < 24) {
    if (engine.activeUnit !== hero || engine.actionPhase !== 'move') pass(engine);
    if (engine.activeUnit !== hero) pass(engine);
    const path = engine.getReachableCells(hero, Infinity).find(cell => cell.surfaceId === destination.surfaceId)?.path;
    assert.ok(path, destination.surfaceId);
    const step = path.slice(1).reverse().map(id => engine.movementRange.find(cell => cell.surfaceId === id)).find(Boolean);
    assert.ok(step, destination.surfaceId);
    const before = engine.objectiveProgress;
    assert.equal(engine.handleSurfaceClick(step.surfaceId).handled, true);
    assert.equal(engine.movementSpent, step.cost);
    assert.ok(hero.terrainMotion);
    engine.update();
    engine.setPaused(true);
    for (let tick = 0; tick < 40; tick++) engine.update();
    assert.equal(engine.objectiveProgress, before);
    assert.equal(engine.handleSurfaceClick(step.surfaceId).handled, false);
    engine.setPaused(false);
    for (let tick = 0; tick < 100 && hero.terrainMotion; tick++) engine.update();
    assert.equal(hero.terrainMotion, undefined);
  }
  assert.equal(hero.surfaceId, destination.surfaceId);
}

for (const [index, stage] of stages.entries()) {
  const board = boards[index];
  test(board + ' is available from campaign and custom, with traversable floors and separate pickup cells', () => {
    const field = getTacticsBattlefield(stage);
    assert.equal(field.id, board);
    assert.equal(getTacticsBattlefield({ ...stage, forceBaseArena: true }).id, 'training_grid');
    assert.equal(getTacticsBattlefield({ ...stage, dlcSuppressedArena: true }).id, 'training_grid');
    for (const terrain of stage.fusionMission ? [board] : [board, 'auto']) {
      const preset = normalizeCustomBattlePreset({ mode: 'Tactics', tacticsBattlefieldId: terrain });
      const custom = buildCustomRuntimeStage({ preset, archive: { universe: stage.universe }, enemyData: {} });
      assert.equal(getTacticsBattlefield(custom).id, board);
    }
    const environment = getTacticsEnvironmentProfile(field);
    assert.equal(environment.sourceSpecific, true);
    assert.equal(environment.source1to1Verified, false);
    const terrain = normalizeTacticsTerrain(field);
    const options = { isBlocked: surface => field.obstacles.some(item => item.surfaceId === surface.id) };
    for (const surface of terrain.surfaces) assert.ok(TACTICS_ORIGINAL_MATERIALS[surface.materialId]);
    const occupied = new Set();
    const heavy = { tacticsFootprint: { width: 2, height: 2 }, tacticsHeight: 3 };
    for (const [unit, spawns] of [[{}, [...field.heroSpawns, ...field.monsterSpawns]], [heavy, [...field.bossSpawns, field.worldBossSpawn]]]) {
      for (const spawn of spawns) {
        assert.ok(canOccupyTerrainSurface(terrain, spawn, { ...options, unit }));
        for (const tile of getTerrainUnitFootprint(terrain, spawn, unit)) {
          assert.ok(!occupied.has(tile.id), tile.id);
          occupied.add(tile.id);
        }
      }
    }
    for (const site of [...field.recovery.sites, field.recovery.destination, ...getTacticsPickupPositions(stage)]) {
      assert.ok(!occupied.has(site.surfaceId), site.surfaceId);
      occupied.add(site.surfaceId);
      for (const start of field.heroSpawns) assert.ok(findTerrainPath(terrain, start, site, options), site.surfaceId);
    }
  });

  test(board + ' requires three real arrivals followed by delivery, and reports one completion', () => {
    const { engine, outcomes, hero } = play(stage);
    const { sites, destination, returnText } = engine.battlefield.recovery;
    assert.equal(engine.protectedArtifact, null);
    travel(engine, hero, destination);
    assert.equal(engine.objectiveProgress, 0);
    let count = 0;
    for (const site of sites) {
      travel(engine, hero, site);
      engine.applyStartTileEffect(hero);
      engine.updateTacticsObjective();
      assert.equal(engine.objectiveProgress, ++count);
      assert.equal(engine.gameOver, false);
      assert.equal(engine.collectedArtifactKeys.has(site.surfaceId), true);
    }
    assert.deepEqual(engine.getObjectiveFocusCells().map(cell => cell.surfaceId), [destination.surfaceId]);
    for (const lang of ['en', 'fr']) assert.equal(engine.getObjectiveText(lang), returnText[lang]);
    travel(engine, hero, destination);
    for (let i = 0; i < 260; i++) engine.update();
    assert.equal(engine.objectiveEvents, 4);
    assert.equal(outcomes.length, 1);
    assert.equal(outcomes[0].result, 'victory');
    assert.equal(outcomes[0].summary.collectedArtifacts, 3);
    assert.equal(outcomes[0].summary.objectivePct, 100);
    assert.equal(outcomes[0].summary.recoveryDelivered, true);
    assert.equal(engine.timers.size, 0);
  });

  test(board + ' auto-battle finds the sites and returns after enemies are cleared', () => {
    const { engine } = play(stage);
    engine.enemies[0].currentHp = 0;
    engine.update();
    assert.equal(engine.gameOver, false);
    engine.autoBattle = true;
    engine.runHeroAI();
    for (let tick = 0; tick < 6000 && !engine.gameOver; tick++) engine.update();
    assert.equal(engine.battleResult, 'victory');
    assert.equal(engine.collectedArtifactKeys.size, 3);
    assert.equal(engine.recoveryDelivered, true);
  });
}

test('wrong campaign keys and unrelated relic names do not inherit the Fusion objective', () => {
  const stage = stages[2];
  assert.equal(getTacticsBattlefield({ ...stage, fusionMission: null }).id, 'artifact_bastion');
  assert.equal(getTacticsBattlefield({ ...stage, tacticsBattlefieldId: 'training_grid' }).id, 'training_grid');
  assert.notEqual(getTacticsBattlefield({ ...stages[0], stageKey: 'other' }).id, boards[0]);
});

test('solo extraction counts the actual deployment, while two heroes still need two distinct arrivals', () => {
  for (const heroCount of [1, 2]) {
    const { engine, hero } = play({ tacticsBattlefieldId: 'urban_crossfire' }, { heroCount });
    assert.equal(engine.objectiveTarget, heroCount);
    assert.match(engine.getObjectiveText('en'), heroCount === 1 ? /one agent/ : /2 agents/);
    Object.assign(hero, { gridX: 7, gridY: 2 });
    engine.update(); engine.update();
    assert.equal(engine.objectiveProgress, 1);
    if (heroCount === 2) {
      assert.equal(engine.gameOver, false);
      Object.assign(engine.heroes[1], { gridX: 7, gridY: 3 });
      engine.update();
    }
    assert.equal(engine.battleResult, 'victory');
  }
});

test('custom commanders match the roster and overload measures one boss separately from its timer', () => {
  for (const tacticsBattlefieldId of ['war_frontline', 'boss_overload_zone']) {
    const { engine: ordinary } = play({ tacticsBattlefieldId });
    assert.equal(ordinary.objective, 'rout');
    ordinary.enemies[0].currentHp = 0;
    ordinary.update();
    assert.equal(ordinary.battleResult, 'victory');
    const { engine } = play({ tacticsBattlefieldId }, { boss: true });
    assert.equal(engine.objectiveTarget, 1);
    engine.enemies[0].currentHp = 0;
    engine.update();
    assert.equal(engine.getCombatSummary().objectivePct, 100);
  }
  const { engine } = play({ tacticsBattlefieldId: 'boss_overload_zone' }, { boss: true });
  for (let turn = 0; turn < 8; turn++) {
    assert.equal(engine.gameOver, false);
    pass(engine);
  }
  assert.equal(engine.battleResult, 'defeat');
});
