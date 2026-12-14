import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { createServer } from './fixtures/ssrTestServer.mjs';

const engines = [], noop = () => {};
let vite, EngineTactics, HEROES_DB;
before(async () => {
  vite = await createServer({ logLevel: 'silent', appType: 'custom', server: { middlewareMode: true } });
  ({ EngineTactics } = await vite.ssrLoadModule('/src/game/engineTactics.js'));
  ({ HEROES_DB } = await vite.ssrLoadModule('/src/game/heroes.js'));
});
afterEach(() => engines.splice(0).forEach(engine => engine.dispose()));
after(async () => vite?.close());

function place(e, unit, x, y, layer = 'ground') {
  const surface = e.verticalTerrain && e.terrain.byId.get([layer, x, y].join(':'));
  if (e.verticalTerrain) assert.ok(surface);
  Object.assign(unit, { surfaceId: surface?.id, gridX: x, gridY: y, gridZ: surface?.z });
}

function setup(vertical = true) {
  const heroes = ['arca_mirelle', 'arca_bastion'].map(id => HEROES_DB.find(h => h.id === id));
  const foes = ['east', 'west'].map(id => ({
    id, name: id, hp: 250, atk: 30, spd: 1, def: 0, universe: 'Nexus de Convergence',
    simple: { name: 'Impulse', type: 'projectile', dmg: 1, tactics: { delivery: 'ranged', shape: 'single', range: 6 } }
  }));
  const e = new EngineTactics(960, 540, heroes, { monsters: foes, bosses: [], customRoster: foes },
    { add: noop }, noop, noop, { universe: 'Nexus de Convergence', mode: 'Tactics',
      forceBaseArena: !vertical, tacticsBattlefieldId: 'nexus_skybridge',
      customBattle: { singleRoster: true, opponentControl: 'p2' } });
  engines.push(e);
  const [actor, ally] = e.heroes, [east, west] = e.enemies;
  e.obstacles = [];
  place(e, actor, 4, 2); place(e, ally, 4, 1);
  place(e, east, 6, 2); place(e, west, 1, 2);
  e.turnQueue = [{ type: 'hero', unit: actor }, { type: 'enemy', unit: east }, { type: 'hero', unit: actor }];
  e.startTurn();
  return { e, actor, ally, east, west };
}

for (const vertical of [false, true]) {
  test('guard faces a neighboring tile, lasts through deliberation and expires at the owner turn, vertical=' + vertical, () => {
    const { e, actor, east, west } = setup(vertical);
    const origin = actor.surfaceId;
    assert.equal(e.selectAction('defense'), true);
    const selected = e.attackRange.find(c => c.x === 5 && c.y === 2);
    assert.equal(selected.guard.reduce, 0.72);
    assert.equal(e.handleCellClick(6, 2, east.surfaceId).handled, false);
    assert.equal(e.turnsElapsed, 0);
    assert.equal(e.handleCellClick(5, 2, selected.surfaceId).type, 'defense');
    assert.deepEqual([actor.gridX, actor.gridY, actor.surfaceId, actor.specialCharge], [4, 2, origin, 10]);
    assert.equal(e.turnsElapsed, 1);
    assert.equal(e.handleCellClick(5, 2, selected.surfaceId).handled, false);
    for (let i = 0; i < 300; i++) e.update();
    assert.equal(e.activeUnit, east);
    assert.equal(e.getDamagePreview(east, actor).guard, 0.72);
    assert.equal(e.getDamagePreview(west, actor).guard, 0);
    assert.equal(e.getDamagePreview(west, actor).facing.label, 'BACK');
    actor.tacticsGuardTicks = 90; actor.tacticsGuardReduce = 0.2;
    assert.equal(e.getDamagePreview(west, actor).guard, 0.2, 'ally guard still works from behind');
    e.skipActiveTurn();
    for (let i = 0; i < 40; i++) e.update();
    assert.equal(e.activeUnit, actor);
    assert.equal(actor.tacticsStance, undefined);
    assert.equal(e.getDamagePreview(east, actor).guard, 0.2);
  });
}

test('inspection previews both headings without mutating AP or combatants and confirmation matches damage', () => {
  const { e, actor, east, west } = setup();
  const actors = JSON.stringify([...e.heroes, ...e.enemies]);
  e.selectAction('defense');
  const { guardChoices } = e.getTerrainViewState();
  assert.equal(guardChoices.length, 9, 'one arrow per heading plus keep current facing');
  assert.ok(guardChoices.some(option => option.id === 'ground:4:3'));
  assert.ok(!guardChoices.some(option => option.id === 'bridge:4:3'));
  e.selectTerrainSurface('ground:3:2');
  const left = e.getTerrainViewState().forecast;
  assert.deepEqual(left.incoming.map(i => i.guard), [0, 0.72]);
  e.selectTerrainSurface('ground:5:2');
  const right = e.getTerrainViewState().forecast;
  assert.deepEqual(right.incoming.map(i => i.guard), [0.72, 0]);
  assert.equal(JSON.stringify([...e.heroes, ...e.enemies]), actors);
  assert.equal(e.movementSpent, 0);
  e.setPaused(true);
  assert.equal(e.getTerrainViewState().forecast, null);
  assert.equal(e.handleSurfaceClick('ground:5:2').handled, false);
  e.setPaused(false);
  assert.equal(e.handleSurfaceClick('ground:5:2').handled, true);
  for (const [index, attacker] of [east, west].entries()) {
    const loss = e.applyDamage(attacker, actor, e.getActionBaseDamage(attacker, 'enemy'), null, { actionType: 'enemy' });
    assert.ok(loss >= right.incoming[index].min && loss <= right.incoming[index].max);
  }
  e.applyDamage(west, actor, 1000);
  assert.equal(actor.tacticsStance, undefined);
});

test('P2 guard uses hero threats and cannot face a second floor sharing the origin', () => {
  const { e, actor, east } = setup();
  place(e, east, 4, 3);
  e.startTurn();
  assert.equal(e.activeUnit, east);
  assert.equal(e.selectAction('defense'), true);
  assert.equal(e.handleSurfaceClick('bridge:4:3').handled, false);
  e.selectTerrainSurface('ground:4:2');
  const plan = e.getTerrainViewState().forecast;
  assert.equal(plan.kind, 'guard');
  assert.ok(plan.incoming.some(t => t.surfaceId === actor.surfaceId));
  assert.ok(plan.incoming.every(t => e.heroes.some(h => h.surfaceId === t.surfaceId)));
  assert.equal(e.cancelSelectedAction(), true);
  assert.equal(east.tacticsStance, undefined);
  assert.equal(east.specialCharge, 0);
});

test('real class support estimates and heals the same amount on a stacked surface', () => {
  const { e, actor, ally, east } = setup();
  place(e, actor, 4, 3, 'bridge'); place(e, ally, 5, 3, 'bridge'); place(e, east, 5, 3);
  ally.currentHp = 24;
  assert.equal(e.selectAction('secondary'), true);
  e.selectTerrainSurface(east.surfaceId);
  assert.equal(e.getTerrainViewState().forecast, null);
  assert.equal(e.handleSurfaceClick(east.surfaceId).handled, false);
  e.selectTerrainSurface(ally.surfaceId);
  const { targets } = e.getTerrainViewState().forecast;
  assert.equal(targets.length, 1);
  assert.equal(targets[0].healing, Math.round(actor.stats.atk * actor.secondary.dmg));
  assert.equal(e.handleSurfaceClick(ally.surfaceId).handled, true);
  assert.equal(ally.currentHp, 24 + targets[0].healing);
  assert.equal(east.currentHp, east.maxHp);
});

test('empty area anchors preview the real blast, target cap, cover and only the intended floor', () => {
  const { e, actor, east, west } = setup();
  place(e, actor, 4, 3, 'bridge'); place(e, east, 6, 3, 'bridge'); place(e, west, 6, 3);
  actor.simple = { ...actor.simple, tactics: { shape: 'area', range: 5, areaRadius: 2, maxTargets: 1 } };
  e.terrain.byId.get(east.surfaceId).type = 'heavyCover';
  e.selectAction('simple');
  e.selectTerrainSurface('bridge:5:3');
  const { targets, affected } = e.getTerrainViewState().forecast;
  assert.equal(targets.length, 1);
  assert.equal(targets[0].cover, 0.35);
  assert.ok(affected.includes(east.surfaceId));
  assert.ok(!affected.includes(west.surfaceId));
  assert.equal(e.handleSurfaceClick('bridge:5:3').handled, true);
  assert.equal(west.currentHp, west.maxHp);
  const dealt = east.maxHp - east.currentHp;
  assert.ok(dealt >= targets[0].min && dealt <= targets[0].max);
});

test('a lethal arrival is shown before confirmation and excludes immobilized threats', () => {
  const { e, actor, east } = setup();
  actor.currentHp = 5;
  e.terrain.byId.get('ground:5:2').type = 'hazard';
  e.calculateMovementRange(); e.selectTerrainSurface('ground:5:2');
  assert.ok(e.getTerrainViewState().forecast.incoming.some(t => t.surfaceId === east.surfaceId));
  east.tacticsControl = { kind: 'phaselock', remainingTurns: 1 };
  const projected = e.getTerrainViewState().forecast;
  assert.equal(projected.lethal, true);
  assert.equal(projected.tileDelta, -5);
  assert.ok(!projected.incoming.some(t => t.surfaceId === east.surfaceId));
  assert.equal(actor.currentHp, 5);
  assert.equal(e.handleSurfaceClick('ground:5:2').handled, true);
  for (let i = 0; i < 26; i++) e.update();
  assert.equal(actor.currentHp, 0);
});

for (const vertical of [false, true]) {
  test('holding a passage stops a P2 move, preserves the attack and does not refund movement, vertical=' + vertical, () => {
    const { e, actor, east } = setup(vertical);
    place(e, actor, 4, 1);
    place(e, e.heroes[1], 2, 4);
    assert.equal(e.selectAction('defense'), true);
    const choice = e.attackRange.find(c => c.x === 5 && c.y === 1);
    assert.equal(e.handleCellClick(5, 1, choice.surfaceId).type, 'defense');
    for (let i = 0; i < 40; i++) e.update();
    assert.equal(e.activeUnit, east);
    const stop = e.movementRange.find(c => c.x === 5 && c.y === 2);
    assert.equal(stop.haltedBy, actor.name);
    assert.equal(stop.cost, 2);
    assert.equal(stop.lostMovement, 1);
    assert.ok(!e.movementRange.some(c => c.x === 4 && c.y === 2));
    assert.equal(e.handleCellClick(4, 2, vertical ? 'ground:4:2' : undefined).handled, false);
    if (vertical) {
      e.selectTerrainSurface(stop.surfaceId);
      const preview = e.getTerrainViewState().forecast;
      assert.equal(preview.haltedBy, actor.name);
      assert.equal(preview.remainingMovement, 0);
      assert.equal(preview.lostMovement, 1);
    }
    assert.equal(e.movementSpent, 0);
    assert.equal(e.handleCellClick(5, 2, stop.surfaceId).type, 'move');
    for (let i = 0; i < 30; i++) e.update();
    assert.equal(e.actionPhase, 'action');
    assert.equal(e.movementSpent, e.movementBudget);
    assert.equal(e.cancelSelectedAction(), true);
    assert.equal(e.movementRange.length, 1);
    assert.equal(e.selectAction('simple'), true);
    const hp = actor.currentHp;
    assert.equal(e.handleCellClick(actor.gridX, actor.gridY, actor.surfaceId).handled, true);
    assert.ok(actor.currentHp < hp);
  });
}

test('all eight headings protect only the three forward cells on the same floor', () => {
  const { e, actor, ally } = setup();
  place(e, ally, 1, 0);
  place(e, actor, 4, 1);
  e.selectAction('defense');
  const { guardChoices } = e.getTerrainViewState();
  const headings = guardChoices.filter(c => !c.stay);
  assert.equal(headings.length, 8);
  for (const { id, direction } of headings) {
    e.selectTerrainSurface(id);
    const { guardFront } = e.getTerrainViewState().forecast;
    assert.equal(guardFront.length, 3, id);
    for (const guarded of guardFront) {
      const s = e.terrain.byId.get(guarded);
      assert.equal(s.z, actor.gridZ);
      assert.ok((s.x - actor.gridX) * direction.x + (s.y - actor.gridY) * direction.y > 0);
    }
  }
  assert.equal(actor.tacticsStance, undefined);
  assert.equal(e.turnsElapsed, 0);
});

test('ground guards allow movement on the bridge, retreat, and routes around their front', () => {
  const { e, actor, ally, east } = setup();
  place(e, east, 6, 2);
  east.tacticsStance = { direction: { x: -1, y: 0 }, reduce: 0.5 };
  place(e, actor, 4, 3, 'bridge');
  assert.equal(e.getReachableCells(actor, 2).find(c => c.surfaceId === 'bridge:5:3').cost, 1);
  place(e, actor, 5, 2);
  assert.equal(e.getReachableCells(actor, 2).find(c => c.surfaceId === 'ground:4:2').cost, 1);
  assert.equal(e.getReachableCells(actor, 2).find(c => c.surfaceId === 'ground:5:2').cost, 0);
  place(e, actor, 4, 2); place(e, ally, 1, 0); place(e, east, 6, 1);
  e.movementBudget = 4;
  e.calculateMovementRange();
  const detour = e.movementRange.find(c => c.surfaceId === 'ground:6:2');
  assert.equal(detour.cost, 4);
  assert.ok(!detour.path.includes('ground:5:2'));
  assert.equal(e.handleSurfaceClick('ground:6:2').handled, true);
  assert.deepEqual(e.verticalTerrain.lastMove.path, detour.path);
});

test('revalidation ignores allied, defeated and immobilized guards without blocking strategic routes', () => {
  const { e, actor, ally, east } = setup();
  place(e, east, 6, 1);
  const stance = { direction: { x: -1, y: 0 }, reduce: 0.5 };
  east.tacticsStance = stance;
  assert.ok(e.getReachableCells(actor, Infinity).some(c => c.surfaceId === 'ground:6:2' && c.cost === 2));
  assert.equal(e.handleSurfaceClick('ground:6:2').handled, false, 'stale range cannot bypass a new guard');
  east.tacticsControl = { kind: 'phaselock', remainingTurns: 1 };
  assert.ok(e.getReachableCells(actor, 2).some(c => c.surfaceId === 'ground:6:2'));
  delete east.tacticsControl;
  east.currentHp = 0;
  place(e, ally, 6, 1);
  ally.tacticsStance = stance;
  assert.equal(e.handleSurfaceClick('ground:6:2').handled, true);
});

for (const vertical of [false, true]) {
  test('a wide unit stops as soon as its leading cell enters a guarded zone, vertical=' + vertical, () => {
    const { e, actor, east } = setup(vertical);
    place(e, actor, 3, 2);
    actor.tacticsFootprint = { width: 2, height: 1 };
    east.tacticsStance = { direction: { x: -1, y: 0 }, reduce: 0.4 };
    const range = e.getReachableCells(actor, 2);
    const entry = range.find(c => c.x === 4 && c.y === 2);
    assert.equal(entry.haltedBy, east.name);
    assert.equal(entry.lostMovement, 1);
    assert.equal(range.find(c => c.x === 3 && c.y === 2).cost, 0);
  });

  test('a nearby tank holds the approach when it has no attack, vertical=' + vertical, () => {
    const { e, actor, east } = setup(vertical);
    e.opponentControl = 'ai';
    east.def = 12;
    east.simple = { name: 'Ram', type: 'melee', dmg: 1, tactics: { delivery: 'melee', shape: 'single', range: 1 } };
    e.startTurn();
    e.movementBudget = 0;
    for (let i = 0; i < 130; i++) e.update();
    assert.equal(e.activeUnit, actor);
    assert.deepEqual(east.tacticsStance, { direction: { x: -1, y: 0 }, reduce: 0.4 });
    assert.equal(e.movementRange.find(c => c.x === 5 && c.y === 2).haltedBy, east.name);
    assert.equal(actor.currentHp, actor.maxHp);
  });
  test('tank prioritizes a legal attack over holding the approach, vertical=' + vertical, () => {
    const { e, actor, east } = setup(vertical);
    e.opponentControl = 'ai';
    east.def = 12;
    place(e, east, 5, 2);
    e.startTurn();
    e.movementBudget = 0;
    for (let i = 0; i < 130; i++) e.update();
    assert.equal(e.activeUnit, actor);
    assert.equal(east.tacticsStance, undefined);
    assert.ok(actor.currentHp < actor.maxHp);
  });
}

test('all eight arrival headings predict the actual stance, coverage and damage before any AP are spent', () => {
  const destination = 'ground:5:2';
  for (const [dx, dy] of [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]]) {
    const { e, actor, east, west } = setup();
    e.selectTerrainSurface(destination);
    const facing = 'ground:' + (5 + dx) + ':' + (2 + dy);
    const initial = JSON.stringify([actor, east, west]);
    const options = e.getTerrainViewState().forecast.arrivalGuards;
    assert.equal(options.length, 8);
    assert.ok(!options.some(option => option.id.startsWith('bridge:')));
    assert.equal(e.selectArrivalGuard(facing, destination, e.turnSerial), true);
    const plan = e.getTerrainViewState().forecast;
    assert.deepEqual(plan.direction, { x: dx, y: dy });
    assert.equal(plan.arrivalGuard.exposed, plan.incoming.filter(hit => hit.facing.label === 'BACK').length);
    assert.equal(plan.reduction, 0.72);
    assert.equal(e.movementSpent, 0);
    assert.equal(JSON.stringify([actor, east, west]), initial);
    assert.equal(e.handleSurfaceClick(destination).type, 'move');
    assert.equal(e.handleSurfaceClick(destination).handled, false);
    assert.equal(actor.tacticsStance, undefined);
    for (let frame = 0; frame < 20; frame++) e.update();
    assert.equal(e.turnsElapsed, 1);
    assert.equal(actor.specialCharge, 10);
    assert.equal(e.movementSpent, 1);
    assert.deepEqual(actor.tacticsStance, { direction: plan.direction, reduce: plan.reduction });
    for (const attacker of [east, west]) {
      const shown = plan.incoming.find(hit => hit.surfaceId === attacker.surfaceId);
      assert.ok(shown);
      const actual = e.getDamagePreview(attacker, actor, 'enemy');
      assert.deepEqual([actual.min, actual.max, actual.guard], [shown.min, shown.max, shown.guard]);
    }
    for (const id of plan.guardFront) assert.ok(!id.startsWith('bridge:'));
  }
});

test('changing destination, choosing another action or ending a turn drops the unspent order', () => {
  const { e, actor, east } = setup();
  const destination = 'ground:5:2', turn = e.turnSerial;
  const arm = () => e.selectArrivalGuard(east.surfaceId, destination, turn);
  assert.equal(arm(), false);
  e.selectTerrainSurface(destination);
  assert.equal(e.selectArrivalGuard('bridge:5:3', destination, turn), false);
  assert.equal(arm(), true);
  e.setPaused(true);
  assert.equal(e.selectArrivalGuard('', destination, turn), false);
  assert.equal(e.handleSurfaceClick(destination).handled, false);
  e.setPaused(false);
  assert.equal(e.selectArrivalGuard('', destination, turn), true);
  assert.equal(e.getTerrainViewState().forecast.arrivalGuard, undefined);
  assert.equal(arm(), true);
  e.selectTerrainSurface(actor.surfaceId);
  assert.equal(e.getTerrainViewState().forecast.arrivalGuards.length, 0);
  e.selectTerrainSurface(destination);
  assert.equal(e.getTerrainViewState().forecast.arrivalGuard, undefined);
  assert.equal(arm(), true);
  assert.equal(e.selectAction('simple'), true);
  assert.equal(e.cancelSelectedAction(), true);
  assert.equal(e.getTerrainViewState().forecast.arrivalGuard, undefined);
  assert.equal(arm(), true);
  assert.equal(e.skipActiveTurn(), true);
  for (let frame = 0; frame < 40; frame++) e.update();
  assert.equal(e.activeUnit, east);
  assert.equal(arm(), false);
  assert.equal(e.getTerrainViewState().forecast.arrivalGuard, undefined);
  assert.equal(actor.tacticsStance, undefined);
  assert.equal(actor.specialCharge, 0);
  assert.equal(e.movementSpent, 0);
});

test('a halted P2 can hold the destination, pause pauses motion, and a KO voids the order', () => {
  for (const interrupted of [false, true]) {
    const { e, actor, east } = setup();
    actor.tacticsStance = { direction: { x: 1, y: 0 }, reduce: 0.72 };
    e.startTurn();
    e.selectTerrainSurface('ground:5:2');
    assert.equal(e.activeUnit, east);
    assert.equal(e.selectArrivalGuard(actor.surfaceId, 'ground:5:2', e.turnSerial), true);
    const plan = e.getTerrainViewState().forecast;
    assert.equal(plan.haltedBy, actor.name);
    assert.equal(plan.lostMovement, 1);
    assert.equal(e.handleSurfaceClick('ground:5:2').cost, 2);
    e.setPaused(true);
    for (let frame = 0; frame < 20; frame++) e.update();
    assert.equal(east.tacticsStance, undefined);
    e.setPaused(false);
    if (interrupted) e.applyDamage(actor, east, 10000);
    for (let frame = 0; frame < 20; frame++) e.update();
    if (interrupted) {
      assert.equal(east.currentHp, 0);
      assert.equal(east.tacticsStance, undefined);
      assert.equal(east.specialCharge, 0);
    } else {
      assert.deepEqual(east.tacticsStance.direction, { x: -1, y: 0 });
      assert.equal(e.turnsElapsed, 1);
    }
  }
});

test('arrival orders recheck lethal terrain and occupancy, and never trigger on stationary tile confirmation', () => {
  const { e, actor, east, ally } = setup();
  const destination = 'ground:5:2';
  actor.currentHp = 5;
  e.selectTerrainSurface(destination);
  assert.equal(e.selectArrivalGuard(east.surfaceId, destination, e.turnSerial), true);
  place(e, ally, 5, 2);
  assert.equal(e.handleSurfaceClick(destination).handled, false);
  place(e, ally, 4, 1);
  e.terrain.byId.get(destination).type = 'hazard';
  assert.equal(e.handleSurfaceClick(destination).handled, false);
  assert.deepEqual(e.getTerrainViewState().forecast.arrivalGuards, []);
  assert.equal(e.movementSpent, 0);
  for (const type of ['heal', 'hazard']) {
    e.terrain.byId.get(actor.surfaceId).type = type;
    e.selectTerrainSurface(actor.surfaceId);
    for (let i = 0; i < 3; i++) {
      assert.equal(e.getTerrainViewState().forecast.tileDelta, 0);
      assert.equal(e.handleSurfaceClick(actor.surfaceId).type, 'move');
      assert.equal(e.cancelSelectedAction(), true);
      assert.equal(actor.currentHp, 5);
    }
  }
});

test('arrival damage estimates include the destination tile and an invalidated defense falls back to targeting', () => {
  const { e, actor, east } = setup();
  const destination = 'ground:5:2';
  actor.currentHp = 8;
  e.terrain.byId.get(destination).type = 'hazard';
  e.calculateMovementRange();
  e.selectTerrainSurface(destination);
  assert.equal(e.selectArrivalGuard(east.surfaceId, destination, e.turnSerial), true);
  const plan = e.getTerrainViewState().forecast;
  assert.equal(plan.tileDelta, -6);
  assert.ok(plan.incoming.length);
  assert.ok(plan.incoming.every(hit => hit.max <= 2));
  e.onManualMoveArrival = () => { delete actor.defense; };
  assert.equal(e.handleSurfaceClick(destination).handled, true);
  for (let frame = 0; frame < 20; frame++) e.update();
  assert.equal(actor.currentHp, 2);
  assert.equal(actor.tacticsStance, undefined);
  assert.equal(e.turnsElapsed, 0);
  assert.equal(e.selectedAction, 'simple');
  assert.equal(e.actionPhase, 'action');
});
