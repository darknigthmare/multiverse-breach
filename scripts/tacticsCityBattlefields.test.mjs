import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { extname } from 'node:path';
import { HEROES_DB } from '../src/game/heroes.js';
import { getCustomCityCore, MOSAIC_DISTRICT_SIZE } from '../src/game/mosaicCustomCores.js';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
import {
  normalizeTacticsTerrain, reachableTerrainSurfaces, getTerrainNeighbors,
  getTerrainUnitFootprint, canOccupyTerrainSurface, terrainLineOfSight, terrainHeightAdvantage
} from '../src/game/tacticsTerrain.js';

// Match the extensionless JS and JSON imports of the Canvas modules without
// starting Vite or replacing the game's engine, stage selector or HUD runtime.
const hook = registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith('.')) return next(specifier, context);
    const result = next(extname(specifier) ? specifier : specifier + '.js', context);
    return specifier.endsWith('.json') ? { ...result, importAttributes: { type: 'json' } } : result;
  }
});
const { EngineTactics } = await import('../src/game/engineTactics.js');
const { buildCustomRuntimeStage, normalizeCustomBattlePreset } = await import('../src/game/customBattle.js');
const { getTacticsBattlefield, getUniverseTacticsBattlefield, getTacticsPickupPositions,
  TACTICS_BATTLEFIELDS, TACTICS_TERRAIN_OPTIONS } = await import('../src/game/tacticsBattlefields.js');
hook.deregister();

const worlds = [...new Set(HEROES_DB.map(h => h.universe))].sort();
const stageFor = (universe, options = {}, enemyData = { customRoster: [] }) => buildCustomRuntimeStage({
  preset: normalizeCustomBattlePreset({ mode: 'Tactics', ...options }), archive: { universe }, enemyData
});
const fields = worlds.map(universe => getTacticsBattlefield(stageFor(universe)));
const city = fields.filter(f => f.citySector);
const giant = { tacticsHeight: 3, tacticsFootprint: { width: 2, height: 2 } };

test('all 525 automatic Custom stages resolve to distinct physical grids and round-trip their explicit terrain', () => {
  assert.equal(worlds.length, 525);
  assert.equal(city.length, 484);
  const signatures = new Set();
  for (const [index, universe] of worlds.entries()) {
    const field = fields[index];
    const { id } = field;
    assert.equal(field.source.universe, universe, id);
    assert.equal(field.modeExclusive, 'Tactics');
    assert.equal(field.formatVersion, 2);
    assert.equal(TACTICS_BATTLEFIELDS[id], field);
    assert.equal(getUniverseTacticsBattlefield({ universe, mode: 'Tactics' }, { allowDefault: true }), field);
    assert.equal(TACTICS_TERRAIN_OPTIONS.filter(o => o.id === id).length, 1, id);
    const manual = stageFor('Nexus de Convergence', { tacticsBattlefieldId: id });
    assert.equal(manual.tacticsBattlefieldId, id);
    assert.equal(getTacticsBattlefield(manual), field);
    assert.equal(manual.universe, universe);
    assert.equal(getTacticsBattlefield({ ...manual, forceBaseArena: true }).id, 'training_grid');
    assert.equal(getTacticsBattlefield({ ...manual, dlcSuppressedArena: true }).id, 'training_grid');
    assert.equal(stageFor(universe, { mode: 'RPG', tacticsBattlefieldId: id }).tacticsBattlefieldId, null);
    const shape = JSON.stringify(field.surfaces.map(s => [s.x, s.y, s.cornerZ, s.shape, s.walkable]));
    assert.ok(!signatures.has(shape), id);
    signatures.add(shape);
    if (!field.citySector) continue;
    assert.equal(getUniverseTacticsBattlefield({ universe, mode: 'Tactics' }), null, 'No story override ' + id);
    const place = getUniverseHubPlace(universe);
    const plan = getCustomCityCore({ universe, ...MOSAIC_DISTRICT_SIZE }).plan({ universe, place, ...MOSAIC_DISTRICT_SIZE });
    assert.equal(field.source.location, place.fr);
    assert.equal(field.source.canonicalLayoutVerified, false);
    for (const lang of ['fr', 'en']) {
      assert.ok(field.scenario[lang].includes(plan.flow[lang]), id);
      assert.ok(plan.sites.every(site => field.scenario[lang].includes(site[lang])), id);
      assert.ok(field.objectiveText[field.objective][lang].length <= 44, id);
    }
    assert.ok(Object.isFrozen(field.surfaces));
  }
  assert.equal(new Set(city.map(f => f.citySector.biome)).size, 24);
  assert.deepEqual([...new Set(city.map(f => f.objective))].sort(), ['artifact', 'control', 'disable', 'extract', 'portals']);
  assert.equal(getUniverseTacticsBattlefield({ universe: 'Unknown district' }, { allowDefault: true }), null);
});

test('each district has a connected, affordable road network with clear spawns, three giant footprints and two attackable goals', () => {
  for (const f of city) {
    const t = normalizeTacticsTerrain(f);
    const blocked = new Set(f.obstacles.map(o => o.surfaceId));
    const reserved = new Set(blocked);
    const spawns = [...f.heroSpawns, ...f.monsterSpawns, ...f.bossSpawns, f.worldBossSpawn];
    assert.equal(spawns.length, 9);
    assert.equal(f.pickupSpawns.length, 5);
    for (const p of [...spawns, ...f.pickupSpawns]) {
      const unit = f.bossSpawns.includes(p) || p === f.worldBossSpawn ? giant : {};
      assert.ok(canOccupyTerrainSurface(t, p, { unit }), p.surfaceId);
      for (const tile of getTerrainUnitFootprint(t, p, unit)) {
        assert.ok(!reserved.has(tile.id), 'Tile already taken ' + tile.id);
        reserved.add(tile.id);
      }
    }
    const route = reachableTerrainSurfaces(t, spawns[0], Infinity, { isOccupied: s => blocked.has(s.id) });
    assert.equal(route.length, t.surfaces.length - blocked.size, f.id);
    assert.ok(route.every(r => r.transitions.every(edge => edge.cost <= 2)), f.id);
    const high = t.surfaces.find(s => s.layerId === 'bridge');
    const low = t.surfaces.find(s => s.layerId === 'ground' && s.x === high.x && s.y === high.y);
    assert.ok(!terrainLineOfSight(t, high, low));
    assert.equal(terrainHeightAdvantage(t, high, low).multiplier, 1.15);
    assert.equal(f.citySector.goals.length, 2);
    assert.equal(getTacticsPickupPositions(stageFor(f.source.universe)).length, 5);
    const occupied = new Set([...blocked, ...spawns.map(s => s.surfaceId)]);
    for (const start of f.heroSpawns) {
      const reach = reachableTerrainSurfaces(t, start, Infinity, { isOccupied: s => occupied.has(s.id) });
      const ids = new Set(reach.map(r => r.surfaceId));
      assert.ok(ids.has(high.id), start.surfaceId);
      for (const target of f.citySector.goals) {
        assert.ok(!reserved.has(target.surfaceId) || f.objective === 'disable', target.surfaceId);
        if (f.objective === 'disable') {
          assert.ok(getTerrainNeighbors(t, target).some(entry => ids.has(entry.surfaceId)
            && terrainLineOfSight(t, entry, target, { obstacles: f.obstacles })), target.surfaceId);
        } else assert.ok(ids.has(target.surfaceId), start.surfaceId + ' to ' + target.surfaceId);
      }
    }
  }
});

const noop = () => {};
const hero = id => ({ id, name: id, universe: 'Nexus de Convergence', weaponType: 'rifle',
  stats: { hp: 1000, atk: 1000, def: 10, spd: 90 },
  simple: { name: 'Probe', dmg: 1, tactics: { delivery: 'ranged', shape: 'single', range: 4, minRange: 1, requiresLineOfSight: true } },
  secondary: { name: 'Probe II', dmg: 1 }, defense: { name: 'Guard', reduce: .4, dur: 1 }, special: { name: 'III', dmg: 1 } });
const enemyData = { customRoster: Array.from({ length: 6 }, (_, index) => ({
  id: 'enemy' + index, name: 'Target ' + index, hp: 9999, atk: 0, spd: 1,
  ...(index >= 3 ? { ...giant, isBoss: true } : {})
})) };
function place(e, unit, dest) {
  Object.assign(unit, { gridX: dest.x, gridY: dest.y, surfaceId: dest.surfaceId, gridZ: dest.z });
  e.syncActorsToCamera();
}
function turn(e, unit) {
  Object.assign(e, { activeUnit: unit, activeUnitType: 'hero', actionPhase: 'move', movementBudget: 2, movementSpent: 0 });
  e.calculateMovementRange();
}

test('EngineTactics launches all 525 actual custom boards, publishes HUD data and charges the first legal move', () => {
  for (const field of fields) {
    const stage = stageFor(field.source.universe, { opponentControl: 'p2' }, enemyData);
    const engine = new EngineTactics(1040, 460, [hero('a'), hero('b'), hero('c')], enemyData, { add: noop }, noop, noop, stage);
    try {
      const unit = engine.heroes[0];
      const hud = engine.getTerrainViewState();
      assert.equal(hud.battlefieldInfo.id, field.id);
      assert.ok(hud.levels.length > 1, field.id);
      assert.ok(hud.battlefieldInfo.objectiveText.fr && hud.battlefieldInfo.objectiveText.en);
      assert.equal(engine.enemies.length, 6);
      if (field.citySector) {
        assert.ok(engine.sourceTacticsSector);
        assert.equal(hud.battlefieldInfo.citySector, field.citySector);
        assert.ok(hud.selectedSurface.materialLabel.fr && hud.selectedSurface.materialLabel.en);
        assert.deepEqual([...engine.heroes, ...engine.enemies].map(u => u.surfaceId),
          [...field.heroSpawns, ...field.monsterSpawns, ...field.bossSpawns, field.worldBossSpawn].map(p => p.surfaceId));
      }
      turn(engine, unit);
      const step = engine.movementRange.find(cell => cell.cost > 0 && cell.cost <= 2);
      assert.ok(step, field.id);
      const response = engine.handleCellClick(step.x, step.y, step.surfaceId);
      assert.ok(response.handled, field.id);
      assert.equal(engine.movementSpent, step.cost);
      for (let frame = 0; frame < 80 && unit.terrainMotion; frame++) engine.update();
      assert.equal(unit.surfaceId, step.surfaceId, field.id);
      assert.equal(unit.gridZ, step.z, field.id);
      assert.equal(unit.terrainMotion, undefined);
      if (!field.citySector) continue;
      // Exercise objective effects separately. This placement is a fixture,
      // not a claim that the AI completed a full game on all these boards.
      const goals = field.citySector.goals;
      if (field.objective === 'control') {
        place(engine, unit, goals[0]);
        for (let i = 0; i < field.objectiveTarget; i++) {
          turn(engine, unit);
          engine.endActiveTurn();
          engine.updateTacticsObjective();
          assert.equal(engine.objectiveProgress, i + 1);
        }
      } else if (field.objective === 'extract') {
        goals.forEach((g, i) => place(engine, engine.heroes[i], g));
        engine.updateTacticsObjective();
      } else if (field.objective === 'disable') {
        for (const target of engine.obstacles.filter(o => o.type === 'objective')) {
          const approach = getTerrainNeighbors(engine.terrain, target, engine.verticalTerrain.pathOptions(unit))
            .find(edge => terrainLineOfSight(engine.terrain, edge, target, { obstacles: engine.obstacles }));
          assert.ok(approach, target.surfaceId);
          place(engine, unit, approach);
          engine.applyProfiledAttack(unit, target, 'simple', 1000, null, 'hero');
          assert.ok(target.hp <= 0, target.surfaceId);
        }
      } else {
        for (const goal of goals) {
          place(engine, unit, goal);
          engine.applyStartTileEffect(unit);
          engine.applyStartTileEffect(unit);
        }
      }
      assert.equal(engine.objectiveProgress, field.objectiveTarget, field.id);
      assert.equal(engine.battleResult, 'victory', field.id);
    } finally { engine.dispose(); }
  }
});
