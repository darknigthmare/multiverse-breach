import { after, afterEach, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from './fixtures/ssrTestServer.mjs';
import { FIGHTER_WALL, fighterArena, fighterLane, drawFighterArena } from '../src/game/fighterArena.js';

let vite, Fighter, heroes;
const engines = [];
before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true } });
  ({ EngineFighter: Fighter } = await vite.ssrLoadModule('/src/game/engineFighter.js'));
  ({ HEROES_DB: heroes } = await vite.ssrLoadModule('/src/game/heroes.js'));
});
afterEach(() => engines.splice(0).forEach(engine => engine.dispose()));
after(async () => vite?.close());

const worlds = ['Nexus de Convergence', 'The Aether Crown', 'The Crownless Sea', 'Kemet: The Devoured Sun', 'Ilyr Concordat', 'Aevum Fracture'];
const tick = (engine, steps = 1) => {
  for (let i = 0; i < steps; i++) engine.update(1 / 60);
};
function fixture(side = 'player', universe = worlds[0], options = {}) {
  const team = (...ids) => ids.map(id => heroes.find(hero => hero.id === id));
  const engine = new Fighter(960, 540, team('arca_mirelle', 'arca_oryn'), team('arca_bastion', 'arca_marrow'),
    { add() {} }, () => {}, () => {}, { universe, opponentControl: 'p2', ...options });
  engines.push(engine);
  engine.countdown = 0;
  const actor = engine.getActive(side), rival = engine.getOpponent(side);
  const dir = side === 'player' ? 1 : -1;
  actor.x = dir === 1 ? FIGHTER_WALL : engine.width - FIGHTER_WALL;
  rival.x = actor.x + 62 * dir;
  return { engine, actor, rival, dir };
}

function jump({ engine, actor, dir }) {
  assert.ok(engine.triggerSideAction(actor.side, 'jump'));
  engine.setSideInput(actor.side, { left: dir < 0, right: dir > 0 });
  tick(engine);
  engine.setSideInput(actor.side, {});
}

function land({ engine, actor }) {
  let frames = 0;
  while (actor.y < engine.groundY && frames < 75) {
    tick(engine);
    frames++;
  }
  assert.equal(actor.y, engine.groundY);
  assert.equal(actor.leap, null);
  return frames;
}

test('all floors have symmetric, disjoint launch strips and an ordinary approach route', async t => {
  const { getRecentUniverseLevelProfile } = await vite.ssrLoadModule('/src/game/recentUniverseLevels.js');
  const roster = new Set(heroes.map(hero => hero.universe));
  const choices = new Map();
  let strips = 0;
  for (const universe of roster) {
    const level = getRecentUniverseLevelProfile(universe);
    const arena = fighterArena(universe, level?.material, 960);
    choices.set(arena.id, (choices.get(arena.id) || 0) + 1);
    let last = 0;
    for (const lane of [...arena.lanes].sort((a, b) => a.left - b.left)) {
      assert.ok(lane.left >= FIGHTER_WALL && lane.right <= 960 - FIGHTER_WALL && lane.left > last);
      last = lane.right;
      const x = (lane.left + lane.right) / 2;
      const mirror = fighterLane(arena, 960 - x, -lane.direction || -1);
      assert.equal(mirror.lift, lane.lift);
      assert.equal(mirror.speed, lane.speed);
      assert.ok(Math.abs(960 - mirror.right - lane.left) < 1e-6);
      strips++;
    }
  }
  assert.equal(choices.size, 6);
  assert.equal(choices.get('nexus-relay'), 1);
  assert.equal(choices.get('ilyr-resonance'), 1);
  t.diagnostic(roster.size + ' universes, ' + strips + ' strips: ' + JSON.stringify(Object.fromEntries(choices)));
});

for (const side of ['player', 'cpu']) {
  test(side + ' can vault a cornering rival from either wall and turn to face them', () => {
    for (const universe of worlds) {
      for (const reverse of [false, true]) {
        const pair = fixture(side, universe);
        const { engine, actor, rival } = pair;
        if (reverse) {
          actor.x = 960 - actor.x;
          rival.x = 960 - rival.x;
          pair.dir *= -1;
        }
        jump(pair);
        assert.equal(actor.leap.boosted, true);
        assert.equal(actor.invulnerable, 0);
        assert.equal(engine.triggerSideAction(side, 'jump'), false);
        land(pair);
        assert.ok((actor.x - rival.x) * pair.dir > 62, universe);
        assert.equal(actor.facing, -pair.dir);
        assert.equal(rival.facing, pair.dir);
        assert.equal(actor.vx, 0);
      }
    }
  });

  test(side + ' follows the arrows, lands on the projected ring, and may shorten the arc by holding down', () => {
    for (const universe of worlds) {
      const results = [];
      for (const brake of [false, true]) {
        const pair = fixture(side, universe);
        const { actor, rival, engine } = pair;
        const lane = engine.arena.lanes[side === 'player' ? 2 : 3] || engine.arena.lanes[2];
        const start = actor.x = (lane.left + lane.right) / 2;
        pair.dir = lane.direction || pair.dir;
        rival.x = pair.dir > 0 ? FIGHTER_WALL : 960 - FIGHTER_WALL;
        jump(pair);
        assert.equal(actor.leap.boosted, true);
        if (brake) engine.setSideInput(side, { down: true });
        tick(engine, 31);
        assert.equal(actor.leap.braking, brake);
        let ringX = null;
        const ctx = new Proxy({ ellipse(x) { ringX = x; } }, { get: (obj, key) => obj[key] || (() => {}) });
        drawFighterArena(ctx, engine.arena, [actor, rival], engine.width, engine.groundY);
        const frames = land(pair);
        assert.ok(Math.abs(actor.x - ringX) < 1, universe);
        results.push({ distance: Math.abs(actor.x - start), frames });
      }
      assert.ok(results[1].frames < results[0].frames && results[1].distance < results[0].distance - 35);
    }
  });

  test(side + ' keeps the original vertical jump, and the unmarked direction has no extra boost', () => {
    const pair = fixture(side);
    const { engine, actor, rival } = pair;
    rival.x = 500;
    const start = actor.x;
    engine.setSideInput(side, { left: true, right: true });
    assert.ok(engine.triggerSideAction(side, 'jump'));
    assert.equal(actor.vy, -470);
    tick(engine);
    assert.equal(actor.leap, null);
    assert.equal(land(pair), 44);
    assert.equal(actor.x, start);
    actor.x = side === 'player' ? 273 : 687;
    pair.dir *= -1;
    jump(pair);
    assert.equal(actor.leap.boosted, false);
    land(pair);
    assert.ok(Math.abs(actor.x - start) < 7 && actor.x !== start);
  });

  test(side + ' movement freezes on pause, impact overrides the arc, tag and combat exit erase it', () => {
    for (const cause of ['damage', 'tag', 'dispose', 'endRound']) {
      const pair = fixture(side);
      const { engine, actor, rival } = pair;
      jump(pair);
      tick(engine, 18);
      const pos = [actor.x, actor.y];
      engine.setPaused(true);
      tick(engine, 80);
      assert.deepEqual([actor.x, actor.y], pos);
      assert.equal(engine.triggerSideAction(side, 'jump'), false);
      engine.setPaused(false);
      if (cause === 'damage') {
        assert.ok(engine.applyHit(rival, actor, { type: 'heavy', base: 8, knockback: 175 }) > 0);
        assert.equal(actor.vy, -130);
      } else if (cause === 'tag') {
        assert.ok(engine.requestTag(side, 1));
        assert.equal(engine.getActive(side).leap, null);
      } else if (cause === 'endRound') engine.endRound('victory');
      else engine.dispose();
      assert.equal(actor.leap, null);
    }
  });
}

test('a standard CPU uses the corner exit with a weak guard', () => {
  const pair = fixture('cpu', worlds[1], { opponentControl: 'cpu' });
  const { engine, actor } = pair;
  actor.guard = 40;
  tick(engine);
  assert.equal(actor.leap?.boosted, true);
  assert.ok(actor.vx < 0);
});
