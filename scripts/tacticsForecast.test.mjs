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

function aimSetup(side = 'hero') {
  const { e, actor, east, west, ally } = setup();
  if (side === 'enemy') e.startTurn();
  const caster = e.activeUnit;
  for (const slot of ['simple', 'secondary', 'special']) {
    caster[slot] = { name: slot, type: 'bullet', dmg: 1.5, cd: 3,
      tacticsProfile: { effect: 'damage', delivery: 'ranged', shape: 'single', range: 1, targetSide: 'enemy' } };
  }
  caster.specialCharge = 100;
  caster.cooldown = 0;
  const destination = 'ground:5:2', target = side === 'enemy' ? actor : east;
  e.selectTerrainSurface(destination);
  const plan = slot => e.selectArrivalOrder('aim:' + slot + ':' + target.surfaceId, destination, e.turnSerial);
  return { e, caster, target, destination, plan, ally, west };
}

for (const side of ['hero', 'enemy']) {
  for (const slot of ['simple', 'secondary', 'special']) {
    test(side + ' can plan ' + slot + ' from the destination and confirms the same recipient and estimate separately', () => {
      const { e, caster, target, destination, plan } = aimSetup(side);
      const initial = JSON.stringify([caster, target]);
      assert.equal(e.canAttackCell(caster, target, slot), false);
      const { arrivalAims } = e.getTerrainViewState().forecast;
      assert.deepEqual(arrivalAims.map(option => option.slot), ['simple', 'secondary', 'special']);
      assert.equal(plan(slot), true);
      const { arrivalAim, affected } = e.getTerrainViewState().forecast;
      assert.equal(arrivalAim.target.name, target.name);
      assert.deepEqual(affected, [target.surfaceId]);
      assert.equal(JSON.stringify([caster, target]), initial);
      assert.equal(e.movementSpent, 0);
      const hp = target.currentHp;
      assert.equal(e.handleSurfaceClick(destination).type, 'move');
      assert.equal(e.handleSurfaceClick(target.surfaceId).handled, false);
      for (let frame = 0; frame < 18; frame++) e.update();
      assert.equal(e.actionPhase, 'action');
      assert.equal(e.selectedAction, slot);
      assert.equal(e.getTerrainViewState().selectedSurfaceId, target.surfaceId);
      assert.equal(e.movementSpent, 1);
      assert.equal(e.turnsElapsed, 0);
      assert.equal(caster.specialCharge, 100);
      assert.equal(caster.cooldown, 0);
      assert.equal(target.currentHp, hp);
      assert.deepEqual(e.getTerrainViewState().forecast.targets, arrivalAim.targets);
      const result = e.handleSurfaceClick(target.surfaceId);
      assert.equal(result.action, slot);
      assert.equal(result.target.unit, target);
      assert.ok(target.currentHp < hp);
      assert.equal(e.turnsElapsed, 1);
      assert.equal(e.handleSurfaceClick(target.surfaceId).handled, false);
    });
  }
}

test('arrival aim, guard, cancel and changes of turn or destination cannot retain a conflicting order', () => {
  const { e, caster, target, destination, plan } = aimSetup();
  const order = () => e.getTerrainViewState().forecast?.arrivalAim;
  assert.equal(plan('simple'), true);
  assert.equal(e.selectArrivalGuard(target.surfaceId, destination, e.turnSerial), true);
  assert.equal(order(), undefined);
  assert.equal(plan('special'), true);
  assert.equal(e.getTerrainViewState().forecast.arrivalGuard, undefined);
  assert.equal(e.selectArrivalOrder('', destination, e.turnSerial), true);
  assert.equal(order(), undefined);
  assert.equal(plan('simple'), true);
  e.selectTerrainSurface(caster.surfaceId);
  e.selectTerrainSurface(destination);
  assert.equal(order(), undefined);
  assert.equal(plan('secondary'), true);
  e.setPaused(true);
  assert.equal(e.handleSurfaceClick(destination).handled, false);
  assert.equal(plan('special'), false);
  e.setPaused(false);
  assert.equal(order().slot, 'secondary');
  e.selectAction('simple');
  e.cancelSelectedAction();
  assert.equal(order(), undefined);
  assert.equal(plan('special'), true);
  e.skipActiveTurn();
  assert.equal(e.verticalTerrain.arrivalAim, null);
  assert.equal(caster.specialCharge, 100);
});

test('projected direct attacks respect cooldown, charge, blocking terrain and lethal tiles', () => {
  const { e, caster, destination, target, plan } = aimSetup();
  caster.cooldown = 3;
  caster.specialCharge = 99;
  assert.deepEqual(e.getTerrainViewState().forecast.arrivalAims.map(option => option.slot), ['simple']);
  place(e, target, 7, 2);
  caster.simple.tacticsProfile.range = 3;
  assert.equal(plan('simple'), true);
  e.obstacles.push({ surfaceId: 'ground:6:2', gridX: 6, gridY: 2, hp: 100, type: 'barrier' });
  assert.deepEqual(e.getTerrainViewState().forecast.arrivalAims, []);
  assert.equal(e.handleSurfaceClick(destination).reason, 'aim-unavailable');
  e.obstacles = [];
  e.terrain.byId.get(destination).type = 'hazard';
  caster.currentHp = 3;
  assert.equal(plan('simple'), false);
  assert.equal(e.movementSpent, 0);
});

test('a changed ability, target life, occupant or cover during travel falls back to normal manual control', () => {
  for (const change of ['ability', 'life', 'occupant', 'cover']) {
    const { e, caster, destination, target, plan, west } = aimSetup();
    caster.secondary.tacticsProfile.range = 3;
    place(e, target, 7, 2);
    assert.equal(plan('secondary'), true);
    assert.equal(e.handleSurfaceClick(destination).type, 'move');
    if (change === 'ability') caster.secondary = { ...caster.secondary, dmg: 2 };
    if (change === 'life') e.actorLifetimes.set(target, 1 + (e.actorLifetimes.get(target) || 0));
    if (change === 'occupant') { place(e, target, 8, 2); place(e, west, 7, 2); }
    if (change === 'cover') e.obstacles.push({ surfaceId: 'ground:6:2', gridX: 6, gridY: 2, hp: 100, type: 'barrier' });
    for (let frame = 0; frame < 18; frame++) e.update();
    assert.equal(e.selectedAction, 'simple', change);
    assert.equal(e.getTerrainViewState().selectedSurfaceId, destination, change);
    assert.equal(e.turnsElapsed, 0);
    assert.equal(caster.cooldown, 0);
    assert.equal(e.cancelSelectedAction(), true);
    assert.equal(e.movementSpent, 1);
  }
});

test('direct plans match the native attack forecasts on every reachable Skybridge destination', t => {
  // Unlimited movement is for surveying geometry only. Real commands recheck the normal AP budget.
  const { e, caster } = aimSetup();
  const origin = { gridX: caster.gridX, gridY: caster.gridY, gridZ: caster.gridZ, surfaceId: caster.surfaceId };
  Object.assign(caster.simple.tacticsProfile, { shape: 'line', range: 6, blocksOnUnits: true });
  Object.assign(caster.secondary.tacticsProfile, { shape: 'area', range: 5, areaRadius: 2, maxTargets: 2 });
  Object.assign(caster.special.tacticsProfile, { shape: 'single', range: 7 });
  const routes = e.getReachableCells(caster, Infinity).filter(cell => cell.surfaceId !== origin.surfaceId);
  let checked = 0;
  for (const destination of routes) {
    Object.assign(caster, origin);
    Object.assign(e, { actionPhase: 'move', selectedAction: null, selectedActionExplicit: false, movementRange: routes });
    e.selectTerrainSurface(destination.surfaceId);
    const predicted = e.getTerrainViewState().forecast.arrivalAims;
    Object.assign(caster, { gridX: destination.x, gridY: destination.y, gridZ: destination.z, surfaceId: destination.surfaceId });
    const ids = [];
    for (const slot of ['simple', 'secondary', 'special']) {
      assert.equal(e.selectAction(slot), true);
      for (const enemy of e.enemies) {
        e.selectTerrainSurface(enemy.surfaceId);
        const { forecast } = e.getTerrainViewState();
        if (!forecast?.targets.some(hit => hit.surfaceId === enemy.surfaceId)) continue;
        const id = 'aim:' + slot + ':' + enemy.surfaceId;
        ids.push(id);
        const planned = predicted.find(aim => aim.id === id);
        assert.deepEqual(planned?.targets, forecast.targets, destination.surfaceId + ' · ' + id);
        checked++;
      }
    }
    assert.deepEqual(predicted.map(option => option.id), ids, destination.surfaceId);
  }
  assert.ok(routes.some(cell => cell.surfaceId.startsWith('bridge:')));
  assert.ok(checked > routes.length);
  t.diagnostic(routes.length + ' destinations, ' + checked + ' direct aims compared');
});

test('a visible aim on the upper bridge clears on cut and never transfers to a ground occupant', () => {
  const { e, caster, target, west } = aimSetup();
  place(e, caster, 4, 3, 'bridge');
  place(e, target, 6, 3, 'bridge');
  place(e, west, 6, 3);
  e.calculateMovementRange();
  e.selectTerrainSurface('bridge:5:3');
  const aim = e.getTerrainViewState().forecast.arrivalAims[0];
  assert.equal(aim.surfaceId, target.surfaceId);
  assert.ok(e.selectArrivalOrder(aim.id, 'bridge:5:3', e.turnSerial));
  assert.ok(e.setTerrainLevel(0));
  assert.equal(e.verticalTerrain.arrivalAim, null);
  assert.equal(e.movementSpent, 0);
  assert.equal(e.turnsElapsed, 0);
});

test('a ray through the vacated tile stops at a real occupant and keeps the predicted damage after a move', () => {
  const { e, caster, west, destination, ally } = aimSetup();
  Object.assign(caster.simple.tacticsProfile, { shape: 'line', range: 5, blocksOnUnits: true });
  const option = () => e.getTerrainViewState().forecast.arrivalAims.find(a => a.target.name === west.name);
  const aim = option();
  assert.ok(aim);
  place(e, ally, 3, 2);
  assert.equal(option(), undefined);
  place(e, ally, 4, 1);
  assert.equal(e.selectArrivalOrder(aim.id, destination, e.turnSerial), true);
  assert.equal(e.handleSurfaceClick(destination).handled, true);
  for (let frame = 0; frame < 20; frame++) e.update();
  assert.deepEqual(e.getTerrainViewState().forecast.targets, aim.targets);
  assert.equal(e.cancelSelectedAction(), true);
  assert.equal(e.movementSpent, 1);
  assert.equal(e.turnsElapsed, 0);
  assert.equal(caster.specialCharge, 100);
});

test('every OC tactics mission supports planning, moving and confirming separately', async t => {
  const { OC_CAMPAIGN_MISSIONS } = await vite.ssrLoadModule('/src/game/ocCampaign.js');
  const { campaignApproach, advanceCampaignApproach } = await vite.ssrLoadModule('/src/game/tacticsForecast.js');
  const missions = OC_CAMPAIGN_MISSIONS.filter(m => m.mode === 'Tactics');
  assert.equal(missions.length, 4);
  for (const stage of missions) {
    const foes = [{ id: 'east', name: 'Echo', hp: 250, atk: 30, spd: 1, def: 0, universe: stage.universe }];
    const heroes = [HEROES_DB.find(h => h.id === 'arca_mirelle')];
    const e = new EngineTactics(960, 540, heroes, { monsters: foes, bosses: [], customRoster: foes },
      { add: noop }, noop, noop, { ...stage, customBattle: { singleRoster: true } });
    engines.push(e);
    assert.ok(!e.verticalTerrain);
    e.timers.clear();
    e.obstacles = []; e.tiles = []; e.escortUnit = null; e.protectedArtifact = null; e.objective = 'rout';
    const caster = e.heroes[0], target = e.enemies[0];
    place(e, caster, 0, 1); place(e, target, 2, 1);
    caster.simple = { name: 'Prism', type: 'bullet', dmg: 1,
      tacticsProfile: { effect: 'damage', delivery: 'ranged', shape: 'single', range: 1, targetSide: 'enemy' } };
    e.turnQueue = [{ unit: caster, type: 'hero' }, { unit: target, type: 'enemy' }];
    e.startTurn();
    const plan = campaignApproach(e, '1,1');
    assert.equal(plan.selected.id, '1,1');
    const aim = plan.arrivalAims.find(a => a.slot === 'simple' && a.x === 2 && a.y === 1);
    assert.ok(aim);
    assert.equal(advanceCampaignApproach(e, e.turnSerial - 1, '1,1', aim.id, assert.fail), null);
    assert.equal(advanceCampaignApproach(e, e.turnSerial, '2,1', aim.id, assert.fail), null);
    const before = target.currentHp;
    const next = advanceCampaignApproach(e, e.turnSerial, '1,1', aim.id, (x, y) => e.handleCellClick(x, y));
    assert.equal(next?.target, target);
    assert.equal(target.currentHp, before);
    assert.equal(e.movementSpent, 1);
    assert.equal(e.selectedAction, 'simple');
    e.handleCellClick(2, 1);
    assert.ok(target.currentHp < before);
    t.diagnostic('Mission ' + stage.id + ': preflight, move and explicit confirmation OK');
  }
});
