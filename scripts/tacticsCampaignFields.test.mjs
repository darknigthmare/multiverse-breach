import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { createServer } from './fixtures/ssrTestServer.mjs';

const noop = () => {};
const engines = [];
let vite, EngineTactics, HEROES_DB, missions, catalog, campaignApproach;
before(async () => {
  vite = await createServer({ logLevel: 'silent', appType: 'custom', server: { middlewareMode: true } });
  ({ EngineTactics } = await vite.ssrLoadModule('/src/game/engineTactics.js'));
  ({ HEROES_DB } = await vite.ssrLoadModule('/src/game/heroes.js'));
  const { OC_CAMPAIGN_MISSIONS } = await vite.ssrLoadModule('/src/game/ocCampaign.js');
  missions = OC_CAMPAIGN_MISSIONS.filter(m => m.mode === 'Tactics');
  catalog = await vite.ssrLoadModule('/src/game/tacticsBattlefields.js');
  ({ campaignApproach } = await vite.ssrLoadModule('/src/game/tacticsForecast.js'));
});
afterEach(() => engines.splice(0).forEach(e => e.dispose()));
after(async () => vite?.close());

function setup(id, count = 3, clear = true) {
  const stage = missions.find(m => m.id === id);
  const foes = ['east', 'west', 'centre'].map(name => ({
    id: name, name, hp: 20, atk: 1, spd: 1, def: 0, universe: stage.universe,
    simple: { name: 'Impulse', type: 'projectile', dmg: 1 }
  }));
  const team = ['arca_mirelle', 'arca_bastion', 'arca_tessera'].slice(0, count).map(key => HEROES_DB.find(h => h.id === key));
  const e = new EngineTactics(960, 540, team, { monsters: foes, bosses: [], customRoster: foes },
    { add: noop }, noop, noop, { ...stage, customBattle: { singleRoster: true } });
  engines.push(e);
  if (clear) e.enemies.forEach(enemy => { enemy.currentHp = 0; });
  e.timers.clear();
  return e;
}
function turn(e, unit) {
  e.timers.clear();
  e.turnQueue = [{ type: 'hero', unit }];
  e.startTurn();
}
function arrive(e, unit, x, y) {
  turn(e, unit);
  const result = e.handleCellClick(x, y);
  assert.equal(result.type, 'move', [e.stage.id, x, y, result.reason].join(' '));
}

test('campaign only, free spawns, item placement and routes from every spawn to every site', t => {
  assert.deepEqual(missions.map(m => m.id), [8802, 8805, 8808, 8811]);
  for (const stage of missions) {
    const e = setup(stage.id, 3, false);
    const field = e.battlefield;
    assert.equal(field.id, stage.tacticsBattlefieldId);
    assert.ok(field.campaignKind);
    assert.ok(!e.verticalTerrain);
    for (const other of [{ ...stage, id: 1 }, { ...stage, isCustomBattle: true }, { ...stage, tacticsBattlefieldId: 'nexus_skybridge' },
      { ...stage, forceBaseArena: true }, { ...stage, dlcSuppressedArena: true }]) {
      assert.equal(catalog.getTacticsBattlefield(other).campaignKind, undefined);
    }
    const spawns = [...field.heroSpawns, ...field.monsterSpawns, ...field.bossSpawns, field.worldBossSpawn, field.escortSpawn].filter(Boolean);
    const keys = new Set(spawns.map(p => p.x + ',' + p.y));
    assert.equal(keys.size, spawns.length);
    for (const cell of catalog.getTacticsPickupPositions(stage)) {
      assert.ok(!keys.has(cell.key));
      assert.equal(e.getTileAt(cell.gridX, cell.gridY), null);
    }
    const sites = field.tiles.filter(t => 'ABCD12*>'.includes(t.mark) || (field.campaignKind === 'gates' && t.mark === '+'));
    assert.ok(sites.length >= 3);
    for (const cell of spawns) {
      assert.ok(!e.isBlockedTile(cell.x, cell.y));
      const q = [cell], visited = new Set([cell.x + ',' + cell.y]);
      for (const { x, y } of q) {
        for (const [cx, cy] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]) {
          const key = cx + ',' + cy;
          if (!e.isInsideGrid(cx, cy) || e.isBlockedTile(cx, cy) || visited.has(key)) continue;
          visited.add(key);
          q.push({ x: cx, y: cy });
        }
      }
      for (const site of sites) assert.ok(visited.has(site.x + ',' + site.y));
    }
    t.diagnostic(stage.id + ' · ' + spawns.length + ' spawns × ' + sites.length + ' sites');
  }
});

for (const count of [1, 2, 3]) {
  test('auto reaches all four victory conditions after clearing enemies with ' + count + ' heroes', t => {
    const done = [];
    for (const { id } of missions) {
      const e = setup(id, count);
      e.hazardsDisabled = true;
      e.autoBattle = true;
      for (let i = 0; i < 48 && !e.gameOver; i++) {
        turn(e, e.heroes[i % count]);
        e.runHeroAI();
      }
      const position = [...e.heroes, e.escortUnit].filter(Boolean).map(h => [h.gridX, h.gridY]);
      t.diagnostic([id, e.battleResult, e.turnsElapsed, e.objectiveProgress, JSON.stringify(position)].join(' · '));
      if (e.battleResult === 'victory' && e.objectiveProgress === e.objectiveTarget) done.push(id);
    }
    assert.deepEqual(done, missions.map(m => m.id));
  });
}

test('three agents must hold the archive together and refreshing the objective never banks points', () => {
  const e = setup(8802);
  const [a,b,c] = e.heroes;
  arrive(e, a, 2, 1);
  assert.equal(e.objectiveProgress, 1);
  for (let i = 0; i < 12; i++) e.updateTacticsObjective(true);
  assert.equal(e.objectiveProgress, 1);
  arrive(e, a, 1, 1);
  e.updateTacticsObjective();
  assert.equal(e.objectiveProgress, 0);
  arrive(e, c, 2, 4);
  arrive(e, b, 2, 2);
  arrive(e, b, 4, 2);
  assert.equal(e.objectiveProgress, 2);
  arrive(e, a, 2, 1);
  assert.equal(e.battleResult, 'victory');
});

test('each verdict rotates the safe exit, preserves cover and cannot duplicate a seal', () => {
  const e = setup(8805, 1);
  const h = e.heroes[0];
  const healing = () => e.tiles.filter(t => t.type === 'heal').map(t => [t.x, t.y]);
  assert.deepEqual(healing(), [[4,3]]);
  arrive(e, h, 1, 1);
  turn(e, h);
  const plan = campaignApproach(e, '2,1');
  assert.equal(plan.selected.cost, 2);
  assert.equal(plan.selected.type, 'portalSpawn');
  assert.equal(e.objectiveProgress, 0);
  e.handleCellClick(2, 1);
  assert.equal(e.objectiveProgress, 1);
  assert.equal(e.getTileAt(2, 1).type, 'lightCover');
  assert.equal(e.getTileAt(4, 3).type, 'portalSpawn');
  assert.deepEqual(healing(), [[5,4]]);
  assert.match(e.getObjectiveText('en'), /F5/);
  arrive(e, h, 2, 1);
  assert.equal(e.sealedPortalKeys.size, 1);
  const fresh = setup(8805);
  assert.equal(fresh.getTileAt(2, 1).type, 'portalSpawn');
  assert.equal(fresh.getTileAt(4, 3).type, 'heal');
});

test('escort needs an accompanying agent at both relays and can detour via the south branch', () => {
  const e = setup(8808, 1);
  const h = e.heroes[0], witness = e.escortUnit;
  e.advanceEscortUnit();
  assert.equal(witness.gridX, 1);
  e.tiles.push({ type: 'blocked', x: 3, y: 1 });
  arrive(e, h, 1, 1);
  e.advanceEscortUnit();
  assert.equal(witness.gridX, 2);
  Object.assign(witness, { gridX:3, gridY:3 });
  e.updateTacticsObjective();
  assert.equal(e.objectiveProgress, 0);
  Object.assign(h, { gridX:3, gridY:4 });
  e.updateTacticsObjective();
  e.updateTacticsObjective();
  assert.equal(e.objectiveProgress, 1);
  Object.assign(witness, { gridX:8, gridY:3 });
  e.updateTacticsObjective();
  assert.equal(e.gameOver, false);
  Object.assign(witness, { gridX:6, gridY:3 });
  Object.assign(h, { gridX:6, gridY:4 });
  e.updateTacticsObjective();
  assert.equal(e.objectiveProgress, 2);
  witness.currentHp = 0;
  e.updateTacticsObjective();
  assert.equal(e.battleResult, 'defeat');
});

test('a console opens its own shutter, a distant console turns its own hazard into a recovery cell', () => {
  const e = setup(8811, 1);
  const h = e.heroes[0];
  assert.equal(e.isBlockedTile(5, 1), true);
  arrive(e, h, 2, 2);
  arrive(e, h, 3, 1);
  assert.equal(e.isBlockedTile(5, 1), false);
  assert.equal(e.isBlockedTile(5, 5), true);
  arrive(e, h, 3, 1);
  assert.equal(e.objectiveProgress, 1);
  arrive(e, h, 5, 1);
  assert.equal(e.getTileAt(7, 2).type, 'hazard');
  arrive(e, h, 7, 1);
  assert.equal(e.getTileAt(7, 2).type, 'heal');
  assert.equal(e.getTileAt(7, 4).type, 'hazard');
  h.currentHp = h.maxHp - 18;
  turn(e, h);
  const predicted = campaignApproach(e, '7,2').selected.tileDelta;
  const hp = h.currentHp;
  e.handleCellClick(7, 2);
  assert.equal(h.currentHp - hp, predicted);
  assert.equal(predicted, 8);
  assert.equal(e.objectiveProgress, 2);
});

test('full turn scheduler can resolve each mission against a controlled opposing squad', t => {
  for (const { id } of missions) {
    const e = setup(id, 3, false);
    e.autoBattle = true;
    e.hazardsDisabled = true;
    e.runHeroAI();
    for (let i = 0; i < 6400 && !e.gameOver; i++) e.update();
    t.diagnostic([id, e.battleResult, e.turnsElapsed, e.objectiveProgress].join(' · '));
    assert.equal(e.battleResult, 'victory', e.getObjectiveText('en'));
    assert.equal(e.getCombatSummary().objectivePct, 100);
    assert.equal(e.timers.size, 0);
  }
});

test('Move and aim sees through a projected opening without mutating the field or firing early', async () => {
  const { advanceCampaignApproach } = await vite.ssrLoadModule('/src/game/tacticsForecast.js');
  const e = setup(8811, 1, false);
  const h = e.heroes[0], opponent = e.enemies[0];
  h.simple = { name: 'Prisme', type: 'bullet', dmg: 1.5, tacticsProfile: {
    effect: 'damage', delivery: 'ranged', shape: 'single', range: 6, targetSide: 'enemy',
    requiresLineOfSight: true, pierceObstacles: false
  } };
  arrive(e, h, 2, 2);
  turn(e, h);
  const hp = opponent.currentHp;
  const plan = campaignApproach(e, '3,1');
  const aim = plan.arrivalAims.find(a => a.slot === 'simple' && a.x === opponent.gridX && a.y === opponent.gridY);
  assert.ok(aim);
  assert.equal(e.isBlockedTile(5, 1), true);
  assert.equal(e.objectiveProgress, 0);
  assert.equal(e.movementSpent, 0);
  const pending = advanceCampaignApproach(e, e.turnSerial, '3,1', aim.id, (x, y) => e.handleCellClick(x, y));
  assert.equal(pending?.target, opponent);
  assert.equal(e.isBlockedTile(5, 1), false);
  assert.equal(e.objectiveProgress, 1);
  assert.equal(opponent.currentHp, hp);
  assert.equal(e.movementSpent, 2);
  e.handleCellClick(aim.x, aim.y);
  assert.ok(opponent.currentHp < hp);
});
