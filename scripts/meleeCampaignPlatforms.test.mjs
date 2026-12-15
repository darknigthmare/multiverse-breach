import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { getOcCampaignMission } from '../src/game/ocCampaign.js';
import { resolveStageEnemyData } from '../src/game/stageEnemyResolver.js';
import { markX } from '../src/game/melee/campaignPlatforms.js';

let vite, EngineSmash, team, enemies, createSmashArena, layouts;
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ EngineSmash } = await vite.ssrLoadModule('/src/game/engineSmash.js'));
  ({ createSmashArena, SMASH_ARENA_LAYOUTS: layouts } = await vite.ssrLoadModule('/src/game/smashArenas.js'));
  const roster = (await vite.ssrLoadModule('/src/game/heroes.js')).HEROES_DB;
  team = ['arca_mirelle', 'arca_bastion'].map(id => roster.find(hero => hero.id === id));
  enemies = (await vite.ssrLoadModule('/src/game/enemies.js')).ENEMIES_DB['Nexus de Convergence'];
});
after(async () => { await vite?.close(); });

const missions = [8803, 8806, 8810, 8812];
const engineFor = (id, width = 1040, height = 460) => {
  const stage = getOcCampaignMission(id);
  const e = new EngineSmash(width, height, team, resolveStageEnemyData({ stage, ...enemies }),
    { add() {} }, () => {}, () => {}, stage);
  e.syncPreMatchFromServer(3000);
  return e;
};
const place = (actor, p, x) => Object.assign(actor, { x, y: p.y, state: 'idle', stateTimer: 0,
  vx: 0, vy: 0, jumpHeld: false, crouching: false, ledge: null, fastFallHeld: false, airJumps: 1 });

// Tick the real platforms, movement and collision in isolation from combat.
function step(e, keys, h = e.getActiveHero()) {
  e.mobilePlatformElapsedMs += 1000 / 60;
  e.updateDynamicPlatforms();
  e.updateLocalVersusMovement(h, null, keys);
  h.vy += e.gravity * (h.fastFallHeld ? 1.75 : 1);
  e.applyPhysics(h);
}

test('all campaign springboards clear the intermediate floor and land without spending an air jump', t => {
  let count = 0;
  for (const [w, h] of [[760, 360], [1040, 460], [960, 540]]) {
    for (const id of missions) {
      const e = engineFor(id, w, h);
      const hero = e.getActiveHero();
      const field = e.arena.field;
      for (const x of field.pads) for (const phase of [0, 1700, 3400, 5100]) {
        e.mobilePlatformElapsedMs = phase;
        place(hero, e.platforms[0], x * w);
        step(e, { jump: true });
        assert.ok(hero.vy < e.jumpVelocity);
        let i = 0;
        while (!e.isOnGround(hero) && i++ < 130) step(e, {});
        assert.ok(e.isOnGround(hero), id + ' should reach a platform');
        step(e, {});
        const landing = e.isOnGround(hero);
        assert.ok(landing.y < .45 * h, id + ' landed at ' + landing.y / h);
        assert.equal(hero.airJumps, 1);
        step(e, { crouch: true, jump: true });
        assert.ok(hero.vy > 0);
        assert.equal(hero.airJumps, 1);
        for (let j = 0; j < 55; j++) step(e, { crouch: true, jump: true });
        assert.ok(e.isOnGround(hero)?.y > landing.y, 'descend one floor, no repeated press');
        count++;
      }
    }
  }
  t.diagnostic(count + ' round trips using movement and collision at three simulation sizes');
});

test('every pass-through platform allows descent for both camps, solid ground retains the jump', t => {
  const e = engineFor(8806);
  let soft = 0, solid = 0;
  for (const id of Object.keys(layouts)) {
    const arena = createSmashArena({ smashArenaId: id }, e.width, e.height);
    e.arena = arena;
    e.platforms = arena.platforms;
    for (const p of e.platforms) for (const hero of [e.getActiveHero(), e.enemies[0]]) {
      place(hero, p, (p.x1 + p.x2) / 2);
      e.updateLocalVersusMovement(hero, null, { crouch: true });
      assert.equal(hero.y, p.y, 'crouch alone must not cross a platform');
      e.updateLocalVersusMovement(hero, null, { jump: true, crouch: true });
      if (p.passThrough) {
        assert.ok(hero.vy > 0 && hero.y > p.y);
        assert.equal(e.isOnGround(hero), null);
        soft++;
      } else {
        assert.ok(hero.vy < 0 && hero.y === p.y);
        solid++;
      }
      assert.equal(hero.airJumps, 1);
    }
  }
  t.diagnostic(Object.keys(layouts).length + ' layouts, ' + soft + ' drops and ' + solid + ' normal jumps');
});

function visit(e, i) {
  const platform = e.platforms.find(p => p.marks?.some(([index]) => index === i));
  const [, fraction] = platform.marks.find(([index]) => index === i);
  place(e.getActiveHero(), platform, markX(platform, fraction));
  e.updateArenaObjective();
}

test('Foundry shields block three hits per unique crystal, with no refill for standing still', () => {
  const e = engineFor(8803);
  visit(e, 0);
  visit(e, 0);
  assert.equal(e.arena.field.shields, 3);
  const { x, y } = e.objectiveNodes[0];
  Object.assign(e.enemies[0], { x, y });
  for (let i = 0; i < 4; i++) {
    e.objectiveTick = 27;
    e.updateArenaObjective();
    assert.equal(e.artifactHp, i === 3 ? 95 : 100);
  }
  visit(e, 1);
  assert.equal(e.arena.field.shields, 3);
});

test('Threshold memories wait for their wave and charge each living teammate once', () => {
  const e = engineFor(8806);
  visit(e, 0);
  assert.equal(e.arena.field.taken.size, 0);
  e.wave = 2;
  visit(e, 0);
  visit(e, 0);
  visit(e, 1);
  assert.deepEqual(e.heroes.map(h => h.specialCharge), [25, 25]);
  e.wave = 3;
  e.heroes[1].currentHp = 0;
  visit(e, 1);
  assert.deepEqual(e.heroes.map(h => h.specialCharge), [50, 25]);
});

test('Veyr balconies give control once per line, even after the balcony changes position', () => {
  const e = engineFor(8810);
  visit(e, 0);
  e.mobilePlatformElapsedMs = 1700;
  e.updateDynamicPlatforms();
  visit(e, 0);
  visit(e, 1);
  assert.equal(e.objectiveProgress, 40);
  assert.equal(e.gameOver, false);
});

test('all six Locks survive transformations with intact portal supports and never award a win', () => {
  const e = engineFor(8812);
  for (let i = 0; i < 6; i++) {
    assert.ok(e.applyTelegraphedLayout(i % 3));
    for (const { x, y } of e.objectiveNodes) {
      assert.ok(e.platforms.some(p => p.x1 <= x && p.x2 >= x && p.y === y));
    }
    visit(e, i);
    visit(e, 0);
    assert.equal(e.getActiveHero().specialCharge, (i + 1) * 15);
    e.updateObjectiveBattleState();
    assert.equal(e.gameOver, false);
    assert.equal(e.objectiveProgress, 0);
  }
  assert.equal(e.arena.field.taken.size, 6);
  assert.equal(engineFor(8812).arena.field.taken.size, 0);
});

test('custom rules and alternate topologies retain their own layouts and pickup rules', () => {
  for (const id of missions) for (const overrides of [
    { customBattle: { singleRoster: true } }, { stageVariant: 'competitive' }, { forceBaseArena: true },
    { dlcSuppressedArena: true }, { stageTopologyId: 'FLAT' }
  ]) {
    const arena = createSmashArena({ ...getOcCampaignMission(id), ...overrides }, 1040, 460);
    assert.equal(arena.field, null);
    assert.ok(arena.platforms.every(p => !p.marks));
  }
});

test('enemy pursuit reaches a high player from the floor and can descend without diving into a pit', t => {
  let count = 0;
  for (const id of missions) {
    const e = engineFor(id);
    const enemy = e.enemies[0];
    const hero = e.getActiveHero();
    const x = e.width * e.arena.field.pads[0];
    const top = e.platforms.filter(p => p.x1 < x && p.x2 > x).sort((a, b) => a.y - b.y)[0];
    place(hero, top, x);
    place(enemy, e.platforms[0], x + 85);
    for (let i = 0; i < 170 && e.isOnGround(enemy) !== top; i++) {
      e.followVerticalRoute(enemy, hero, e.isOnGround(enemy));
      enemy.vy += e.gravity;
      e.applyPhysics(enemy);
    }
    assert.equal(e.isOnGround(enemy), top);
    place(hero, e.platforms[0], x);
    assert.ok(e.followVerticalRoute(enemy, hero, top));
    assert.ok(enemy.vy > 0);
    place(enemy, top, x);
    e.platforms = [top];
    assert.equal(e.followVerticalRoute(enemy, hero, top), false);
    assert.equal(enemy.vy, 0);
    count++;
  }
  t.diagnostic(count + ' CPU climbs, descents and pit checks');
});

test('Nexus and Nym support both teams and each upper path across a whole breathing cycle', t => {
  let jumps = 0;
  for (const [universe, id] of [['Nexus de Convergence', 'nexus_relay'], ['Ilyr Concordat', 'ilyr_nym_moon']]) {
    for (const [w, h] of [[760, 360], [1040, 460], [960, 540]]) {
      const stage = { universe, mode: 'Smash', isCustomBattle: true };
      const e = new EngineSmash(w, h, team, enemies, { add() {} }, () => {}, () => {}, stage);
      try {
        e.syncPreMatchFromServer(3000);
        assert.equal(e.arena.id, id);
        assert.equal(e.platforms.filter(p => p.motion).length, id === 'nexus_relay' ? 0 : 3);
        const [floor, left, right, top] = e.platforms;
        const { heroes, enemies: rivals, boss } = e.arena.spawns;
        for (const { x, y } of [...heroes, ...rivals, boss]) {
          assert.ok(floor.x1 < x && x < floor.x2 && y === floor.y);
        }
        const hero = e.getActiveHero();
        for (const phase of [0, 1400, 2800, 4200]) {
          for (const [base, x] of [[floor, .26], [floor, .74], [left, .5], [right, .5]]) {
            e.mobilePlatformElapsedMs = phase;
            e.updateDynamicPlatforms();
            // The two lower shelves are reachable vertically from the deck.
            // On the way up, move from their inside edge towards the centre.
            const direction = base === left ? 1 : base === right ? -1 : 0;
            const start = direction === 1 ? left.x2 - 10 : direction === -1 ? right.x1 + 10 : x * w;
            place(hero, base, start);
            step(e, { jump: true });
            let ticks = 0;
            while (!e.isOnGround(hero) && ticks++ < 110) {
              const move = direction && direction * (x * w - hero.x) > 15;
              step(e, { right: move && direction > 0, left: move && direction < 0 });
            }
            const target = direction ? top : x < .5 ? left : right;
            assert.equal(e.isOnGround(hero), target, id + ' ' + phase + 'ms, ' + start + ' at ' + w);
            assert.equal(hero.airJumps, 1);
            jumps++;
          }
        }
      } finally { e.dispose(); }
    }
  }
  t.diagnostic(jumps + ' first-jump routes at three simulation sizes');
});
