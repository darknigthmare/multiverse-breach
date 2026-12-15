import manifest from '../src/game/originalUniversesManifest.json' with { type: 'json' };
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
  assert.equal(choices.size, 25);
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

const originals = [worlds[0], ...manifest.universes.map(world => world.universe)];

function takeoff(pair, index, short = false, offset = 0) {
  const { engine, actor, rival } = pair;
  const lane = engine.arena.lanes[index];
  pair.dir = lane.direction || pair.dir;
  actor.x = (lane.left + lane.right) / 2 + offset;
  rival.x = pair.dir > 0 ? FIGHTER_WALL : 960 - FIGHTER_WALL;
  jump(pair);
  if (short) engine.setSideInput(actor.side, { down: true });
}

test('21 original venues have distinct geometry, bilateral marks and both landing choices on every interior pad', t => {
  const geometry = new Set(), fields = new Set(), marks = new Set();
  let jumps = 0;
  for (const universe of originals) {
    const { lanes, field } = fighterArena(universe, null, 960);
    geometry.add(JSON.stringify(lanes.map(({ left, direction, lift, speed }) => [left, direction, lift, speed])));
    fields.add(field.id);
    marks.add(JSON.stringify(field.tile));
    assert.ok(field.place.fr && field.place.en);
    assert.notEqual(field.short.resource, field.long.resource);
    for (let index = 2; index < lanes.length; index++) {
      for (const side of ['player', 'cpu']) {
        for (const arc of ['long', 'short']) {
          const pair = fixture(side, universe);
          const { engine, actor } = pair;
          const charge = engine.arena.charges[side];
          actor.guard = 20;
          takeoff(pair, index, arc === 'short');
          const destination = actor.leap.targets[arc];
          const steps = land(pair) + 1;
          assert.ok(Math.abs(actor.x - destination) < 1, [universe, side, index, arc, actor.x, destination].join(' '));
          assert.equal(charge.cooldown, field.recharge);
          assert.deepEqual(charge.result, field[arc]);
          const { resource, amount } = field[arc];
          assert.equal(actor.meter, resource === 'meter' ? amount : 0);
          assert.ok(Math.abs(actor.guard - (20 + steps / 6 + (resource === 'guard' ? amount : 0))) < .01);
          assert.equal(actor.currentHp, actor.maxHp);
          assert.equal(engine.arena.charges[pair.rival.side].cooldown, 0);
          jumps++;
          engines.pop().dispose();
        }
      }
    }
  }
  assert.deepEqual([geometry.size, fields.size, marks.size], [21, 21, 21]);
  t.diagnostic(jumps + ' successful jumps from interior pads');
});

test('the bonus requires an uninterrupted, accurate landing and room in its resource', () => {
  for (const failure of ['gold', 'outside', 'late', 'hit', 'full']) {
    const pair = fixture('player', 'Infernum: Nine Pits');
    const { actor, engine, rival } = pair;
    const charge = engine.arena.charges.player;
    if (failure === 'full') actor.meter = 100;
    takeoff(pair, failure === 'gold' ? 0 : 2, false, failure === 'outside' ? 42 : 0);
    if (failure === 'hit') {
      tick(engine, 8);
      assert.ok(engine.applyHit(rival, actor, { base: 7, type: 'heavy', knockback: 175 }) > 0);
    }
    if (failure === 'late') {
      tick(engine, 40);
      engine.setSideInput('player', { down: true });
    }
    const meter = actor.meter;
    land(pair);
    assert.equal(actor.meter, meter);
    assert.equal(charge.cooldown, 0);
    assert.equal(charge.result, failure === 'full' ? 'full' : ['late', 'outside'].includes(failure) ? 'miss' : null);
  }
});

test('bonus respects caps, team swaps, hit stop, pause, recharge and round resets', () => {
  const pair = fixture();
  const { engine, actor } = pair;
  const charge = engine.arena.charges.player;
  actor.meter = 97;
  takeoff(pair, 2);
  land(pair);
  assert.equal(actor.meter, 100);
  assert.equal(engine.getSnapshot().player.landingBonus.amount, 3);
  assert.ok(engine.requestTag('player', 1));
  engine.setPaused(true);
  tick(engine, 50);
  engine.setPaused(false);
  engine.hitStop = .25;
  tick(engine, 10);
  assert.equal(charge.cooldown, 5);
  tick(engine, 60);
  pair.actor = engine.getActive('player');
  takeoff(pair, 2);
  land(pair);
  assert.equal(pair.actor.meter, 0);
  tick(engine, 215);
  assert.equal(charge.cooldown, 0);
  takeoff(pair, 2);
  land(pair);
  assert.equal(pair.actor.meter, 10);
  engine.resetForNextRound();
  assert.equal(engine.arena.charges.player.cooldown, 0);
  assert.equal(engine.getSnapshot().player.landingBonus, null);
});

test('CPU can choose the appropriate arc, avoids a covered landing and leaves training alone', () => {
  for (const mode of ['meter', 'guard', 'covered', 'training']) {
    const pair = fixture('cpu', worlds[0], { opponentControl: 'cpu', difficulty: mode === 'training' ? 'training' : 'standard' });
    const { engine, actor, rival } = pair;
    actor.guard = mode === 'guard' ? 30 : 100;
    const lane = engine.arena.lanes[3];
    actor.x = (lane.left + lane.right) / 2;
    rival.x = mode === 'covered' ? 480 : 110;
    tick(engine);
    if (['covered', 'training'].includes(mode)) assert.equal(actor.leap, null);
    else {
      assert.ok(actor.leap?.targets);
      land(pair);
      assert.equal(engine.arena.charges.cpu.result.resource, mode);
    }
  }
});

test('move sheets reflect the actual active and reserve kits without executing them', () => {
  const { engine, actor } = fixture();
  const before = engine.getSnapshot();
  const roster = engine.getMoveList('player');
  assert.deepEqual(engine.getSnapshot(), before);
  assert.equal(roster.length, 2);
  assert.equal(roster[0].active, true);
  assert.equal(roster[1].active, false);
  assert.notEqual(roster[0].moves.find(move => move.type === 'special').name,
    roster[1].moves.find(move => move.type === 'special').name);
  actor.meter = 100;
  const technique = roster[0].moves.find(move => move.type === 'special');
  assert.ok(engine.triggerPlayerAction('special'));
  assert.equal(technique.name, actor.action.identity.name);
  assert.equal(technique.cost, 100 - actor.meter);
  assert.equal(technique.cooldown, actor.action.cooldown);
  engine.setPaused(true);
  const paused = engine.getSnapshot();
  assert.equal(engine.getMoveList('player')[0].moves.find(move => move.type === 'special').remaining, actor.action.cooldown);
  assert.deepEqual(engine.getSnapshot(), paused);
  assert.equal(engine.getMoveList('cpu')[0].id, engine.getActive('cpu').id);
});
