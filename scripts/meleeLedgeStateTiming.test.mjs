import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { STAGE_TOPOLOGY_IDS } from '../src/game/melee/stageTopologyCatalog.js';

let vite, EngineSmash, ripley, runtime, sample, crownlessEnemies;
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ EngineSmash } = await vite.ssrLoadModule('/src/game/engineSmash.js'));
  ripley = (await vite.ssrLoadModule('/src/game/heroes.js')).HEROES_DB.find(hero => hero.id === 'ripley');
  runtime = await vite.ssrLoadModule('/src/game/melee/meleeCombatRuntime.js');
  ({ getHeroMeleeAnimationFrame: sample } = await vite.ssrLoadModule('/src/game/spriteAssets.js'));
  crownlessEnemies = (await vite.ssrLoadModule('/src/game/enemies.js')).ENEMIES_DB['The Crownless Sea'];
});
after(async () => { await vite?.close(); });

const prepare = (camp = 'player', side = 'left', action = 'drop') => {
  const engine = new EngineSmash(960, 900, [ripley], { customRoster: [ripley], monsters: [ripley], bosses: [] },
    { add() {} }, () => {}, () => {}, { universe: 'Alien', mode: 'Smash', difficulty: 'Training',
      skipPreMatchInTraining: true, disableItems: true, disableHazards: true,
      customBattle: { singleRoster: true, opponentControl: 'p2' } });
  const actor = camp === 'player' ? engine.heroes[0] : engine.enemies[0];
  const platform = { x1: 300, x2: 650, y: 320 };
  engine.platforms = [platform];
  Object.assign(actor, { x: side === 'left' ? 292 : 658, y: 346, vx: 0, vy: 1,
    currentHp: 100, maxHp: 100, state: 'fall', stateElapsed: .3, stateTimer: 0,
    action: null, meleePresentation: null, ledge: null, ledgeRegrabTimer: 0, ledgeActionTimer: 0 });
  engine.applyPhysics(actor);
  assert.equal(actor.state, 'ledgeCatch');
  for (let i = 0; i < 10; i++) runtime.tickMeleeCombatActor(actor, 1 / 60);
  assert.equal(actor.state, 'ledgeHang');
  if (action) assert.equal(runtime.performMeleeLedgeAction(actor, action), true);
  return { engine, actor, platform };
};

for (const camp of ['player', 'opponent']) for (const side of ['left', 'right']) for (const action of ['drop', 'jump']) {
  test(`${camp}/${side}/${action}: natural four-pose exit keeps gravity and then resumes air locomotion`, () => {
    const { engine, actor } = prepare(camp, side, action);
    const state = action === 'drop' ? 'ledgeDrop' : 'ledgeJump';
    const columns = new Set(), startY = actor.y, startVy = actor.vy;
    for (let i = 0; i < 30; i++) {
      assert.equal(actor.state, state);
      columns.add(sample(actor, actor.stateElapsed * 1000).col);
      assert.equal(runtime.isMeleeMovementLocked(actor), false);
      runtime.tickMeleeCombatActor(actor, 1 / 60);
      actor.vy += engine.gravity;
      engine.applyPhysics(actor);
      assert.equal(actor.ledge, null, 'existing cooldown prevents a regrab');
    }
    assert.deepEqual([...columns], [0, 1, 2, 3]);
    assert.notEqual(actor.y, startY);
    assert.ok(actor.vy > startVy, 'gravity must advance through all poses');
    runtime.tickMeleeCombatActor(actor, 1 / 60);
    actor.vy += engine.gravity; engine.applyPhysics(actor);
    assert.ok(['jumpRise', 'jumpApex', 'fall'].includes(actor.state));
  });
}

test('ledge exits allow steering, deliberate air jumps and damage without granting a guard', () => {
  for (const camp of ['player', 'opponent']) {
    const { engine, actor } = prepare(camp, 'left', 'jump');
    engine.updateLocalVersusMovement(actor, null, { left: true }, camp === 'player' ? 'p1' : 'p2');
    assert.ok(actor.vx < 0); assert.equal(actor.facing, -1); assert.equal(actor.state, 'ledgeJump');
    const attacker = camp === 'player' ? engine.enemies[0] : engine.heroes[0];
    const hp = actor.currentHp, damage = engine.applyDamage(attacker, actor, 12, 8);
    assert.ok(damage > 0); assert.equal(actor.currentHp, hp - damage);
    assert.ok(['hit', 'hitStun'].includes(actor.state), 'real damage immediately interrupts the exit');
    const jump = prepare(camp, 'left', 'jump');
    jump.engine.updateLocalVersusMovement(jump.actor, null, { jump: true }, camp === 'player' ? 'p1' : 'p2');
    assert.equal(jump.actor.state, 'jumpStart'); assert.equal(jump.actor.airJumps, 0);
    actor.state = 'hitStun'; actor.stateElapsed = 0;
    engine.applyPhysics(actor); assert.equal(actor.state, 'hitStun');
    assert.equal(runtime.absorbMeleeGuardHit(actor, { damage: 10 }).guarded, false);
  }
});

test('landing and a legal new ledge catch interrupt the visual interval immediately', () => {
  const { engine, actor, platform } = prepare('player', 'left', 'drop');
  Object.assign(actor, { x: 400, y: 319, vy: 2 });
  engine.applyPhysics(actor);
  assert.equal(actor.state, 'land'); assert.equal(actor.y, platform.y); assert.equal(actor.vy, 0);
  Object.assign(actor, { state: 'ledgeDrop', stateElapsed: .1, x: 292, y: 346, vx: 0, vy: 1, ledgeRegrabTimer: 0 });
  engine.applyPhysics(actor);
  assert.equal(actor.state, 'ledgeCatch'); assert.equal(actor.ledge.platform, platform);
});

test('an inactive local companion keeps the exit poses while its physical update continues', () => {
  const { engine, actor } = prepare('opponent', 'right', 'drop');
  actor.isLeader = false;
  const columns = new Set(), startY = actor.y;
  for (let i = 0; i < 29; i++) {
    columns.add(sample(actor, actor.stateElapsed * 1000).col);
    engine.updateLocalVersusActor(actor);
    assert.equal(actor.state, 'ledgeDrop');
  }
  assert.deepEqual([...columns], [0, 1, 2, 3]); assert.ok(actor.y > startY);
});

test('the Amiral Chain and Corsaire noyé hit poses follow simulation ticks in the real Melee draw path', () => {
  const boss = crownlessEnemies.bosses.find(enemy => enemy.id === 'crownless_sea:amiral_chain');
  const monster = crownlessEnemies.monsters.find(enemy => enemy.id === 'crownless_sea:corsaire_noye');
  const engine = new EngineSmash(960, 540, [ripley], {
    customRoster: [{ ...boss, isBoss: true }, monster]
  }, { add() {} }, () => {}, () => {}, {
    universe: 'The Crownless Sea', mode: 'Smash', difficulty: 'Training', skipPreMatchInTraining: true,
    disableItems: true, disableHazards: true, customBattle: { singleRoster: true, opponentControl: 'p2' }
  });
  const originalImage = globalThis.Image;
  globalThis.Image = class {
    complete = true;
    naturalWidth = 1024;
    naturalHeight = 1024;
    set src(path) { this.currentSrc = new URL(path, 'https://fixture.invalid').href; }
    get src() { return this.currentSrc; }
  };
  const crops = new Map();
  const noop = () => {};
  const ctx = new Proxy({
    canvas: { width: 960, height: 540 },
    globalAlpha: 1,
    createLinearGradient: () => ({ addColorStop: noop }),
    createRadialGradient: () => ({ addColorStop: noop }),
    drawImage(image, ...crop) {
      const path = image?.currentSrc || '';
      if (path.endsWith('/amiral-chain.png')) crops.set('boss', crop.slice(0, 4));
      if (path.endsWith('/corsaire-noye.png')) crops.set('monster', crop.slice(0, 4));
    }
  }, { get(target, key) { return target[key] ?? noop; } });
  const readCrops = time => {
    crops.clear();
    engine.draw(ctx, time);
    assert.equal(crops.size, 2);
    return [crops.get('boss'), crops.get('monster')];
  };
  try {
    for (const enemy of engine.enemies) {
      assert.ok(engine.applyDamage(engine.heroes[0], enemy, 12, 20) > 0);
      assert.equal(enemy.state, 'hit');
      assert.equal(enemy.stateElapsed, 0);
    }
    const first = [[0, 768, 256, 256], [0, 768, 256, 256]];
    assert.deepEqual(readCrops(31), first);
    assert.deepEqual(readCrops(126), first);
    for (let step = 0; step < 11; step++) engine.update({}, {});
    assert.ok(engine.enemies.every(enemy => enemy.state === 'hit' && enemy.stateElapsed >= 11 / 60 - 1e-9));
    assert.deepEqual(readCrops(31), [[256, 768, 256, 256], [256, 768, 256, 256]]);
  } finally {
    globalThis.Image = originalImage;
    engine.dispose();
  }
});

for (const [side, edge, axis] of [['player', 'left', 'x'], ['opponent', 'right', 'y']]) {
  test(side + ' hangs from the live moving edge and climbs onto the current platform', () => {
    const { engine, actor, platform } = prepare(side, edge, null);
    Object.assign(platform, { baseX1: platform.x1, baseX2: platform.x2, baseY: platform.y,
      motion: { axis, range: 60, periodMs: 4000 } });
    const count = actor.meleeMetrics.ledgeRecoveries;
    for (const time of [100, 750, 1000, 2100, 3000]) {
      engine.mobilePlatformElapsedMs = time;
      engine.updateDynamicPlatforms();
      const x = edge === 'left' ? platform.x1 - 7 : platform.x2 + 7;
      assert.equal(actor.x, x);
      assert.equal(actor.y, platform.y + 26);
      assert.equal(actor.meleeMetrics.ledgeRecoveries, count, 'the original grab is still active');
      const box = runtime.getMeleeHurtbox(actor);
      assert.equal(box.left, x - box.width / 2);
      assert.equal(box.bottom, actor.y);
    }
    assert.equal(engine.triggerMeleeAction(side, 'Climb'), true);
    assert.equal(actor.x, edge === 'left' ? platform.x1 + 15 : platform.x2 - 15);
    assert.equal(actor.y, platform.y);
    assert.equal(actor.meleeLedgeVisual.platform, platform);
    engine.dispose();
  });

  test(side + ' jump press plus held input leaves one deliberate air jump available', () => {
    const { engine, actor } = prepare(side, edge, null);
    const jump = active => engine.update(side === 'player' ? { jump: active } : {}, side === 'opponent' ? { jump: active } : {});
    assert.equal(engine.triggerMeleeAction(side, 'Jump'), true);
    const startX = actor.x;
    jump(true);
    assert.equal(actor.state, 'ledgeJump');
    assert.ok(edge === 'left' ? actor.x > startX : actor.x < startX);
    for (let i = 0; i < 4; i++) jump(true);
    assert.equal(actor.airJumps, 1);
    jump(false); jump(true);
    assert.equal(actor.state, 'jumpStart');
    assert.equal(actor.airJumps, 0);
    engine.dispose();
  });
}

test('transforming layouts rebind an unchanged main edge, but release a vanished grip or climb', () => {
  for (const mode of ['main', 'hang', 'climb']) {
    const { engine, actor } = prepare('player', 'left', null);
    engine.stageTopologyProfile = { ...engine.stageTopologyProfile, topologyId: STAGE_TOPOLOGY_IDS.transformingEvent };
    engine.applyTelegraphedLayout(0);
    const old = engine.platforms[mode === 'main' ? 0 : 1];
    Object.assign(actor, { x: old.x1 - 7, y: old.y + 26, state: 'ledgeHang', ledge: { side: 'left', platform: old } });
    if (mode === 'climb') assert.equal(runtime.performMeleeLedgeAction(actor, 'climb'), true);
    const { x, y } = actor;
    assert.equal(engine.applyTelegraphedLayout(1), true);
    assert.deepEqual([actor.x, actor.y], [x, y], 'no teleport to a new platform with a reused index');
    if (mode === 'main') {
      assert.notEqual(old, engine.platforms[0]);
      assert.equal(actor.ledge.platform, engine.platforms[0]);
      assert.equal(actor.state, 'ledgeHang');
    } else {
      assert.equal(actor.ledge, null);
      assert.ok(!actor.meleeLedgeVisual);
      assert.equal(actor.ledgeActionTimer, 0);
      assert.equal(actor.state, 'fall');
      assert.equal(actor.airJumps, 1);
      assert.equal(engine.triggerMeleeAction('player', 'Climb'), false);
    }
    engine.dispose();
  }
});
