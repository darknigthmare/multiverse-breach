import { followsRoute, followUpText } from '../src/game/fighterDistricts.js';
import { arenaAiLaunch, fighterBonusText, resetArenaCharges, tickArenaCharges } from '../src/game/fighterArena.js';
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
  assert.equal(choices.size, 525);
  assert.equal(choices.size, roster.size);
  assert.equal(choices.get('nexus-relay'), 1);
  assert.equal(choices.get('ilyr-resonance'), 1);
  t.diagnostic(roster.size + ' universes, ' + strips + ' strips, ' + choices.size + ' distinct venues');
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

const districts = () => [...new Set(heroes.map(h => h.universe))].filter(name => !originals.includes(name));

test('all 525 local launch profiles and room inlays are distinct, with both arcs inside the playable walls', t => {
  const tiles = new Set(), plans = new Set(), places = new Set(), modes = new Set();
  let directions = 0;
  for (const world of [...originals, ...districts()]) {
    const { lanes, field } = fighterArena(world, null, 960);
    tiles.add(field.tile.join(','));
    places.add(field.place.fr);
    plans.add(JSON.stringify(lanes.filter(l => !l.edge).map(l => [Math.round(l.left),l.direction,l.lift,l.speed])));
    assert.ok(field.tile.length === 7 && field.tile.every(n => Number.isInteger(n) && n >= 0 && n < 128));
    for (const lane of lanes.filter(lane => !lane.edge)) {
      for (const sign of lane.direction ? [lane.direction] : [-1, 1]) {
        const base=(lane.left + lane.right) / 2;
        for (const arc of ['short', 'long']) {
          const aim=base + lane.reach[arc] * sign;
          assert.ok(aim > FIGHTER_WALL && aim < 960 - FIGHTER_WALL, world + ' ' + aim);
        }
        directions++;
      }
    }
    const mission = field.district;
    if (!mission) continue;
    modes.add(mission.mode);
    for (const lang of ['fr','en']) {
      assert.ok(mission.instruction[lang] && mission.rule[lang] && field.place[lang]);
      assert.ok(mission.relay.length === 2 && mission.relay.every(node => node[lang]));
    }
  }
  assert.deepEqual([tiles.size, places.size, plans.size, modes.size], [525,525,525,9]);
  assert.equal(fighterArena('Unknown city',null,960).field, undefined);
  t.diagnostic(directions+' inward, outward and two-way directions');
});

test('both seats can earn short and long awards on every new marked strip and direction', t => {
  let total=0;
  for (const world of districts()) {
    const pair = fixture('player', world);
    const { engine } = pair;
    const { lanes, field } = engine.arena;
    for (const [index,lane] of lanes.entries()) {
      if (lane.edge) continue;
      for (const dir of lane.direction ? [lane.direction] : [-1, 1]) {
        for (const side of ['player','cpu']) for (const arc of ['long','short']) {
          resetArenaCharges(engine.arena);
          const actor=engine.getActive(side), rival=engine.getOpponent(side);
          const charge=engine.arena.charges[side];
          engine.timer=99;
          actor.guard=10;
          actor.meter=0;
          takeoff({engine,actor,rival,dir},index,arc==='short');
          const dest=actor.leap.targets[arc];
          assert.equal(actor.leap.pad, lane.pad);
          const steps=land({engine,actor})+1;
          engine.setSideInput(side,{});
          assert.ok(Math.abs(actor.x-dest)<1, [world,index,side,arc,actor.x,dest].join(' '));
          assert.deepEqual(charge.result, field[arc]);
          assert.equal(charge.cooldown, field.recharge);
          assert.equal(charge.follow.remaining, field.recharge+field.district.window);
          assert.equal(actor.meter, field[arc].resource === 'meter' ? field[arc].amount : 0);
          assert.ok(Math.abs(actor.guard-(10+steps/6+(field[arc].resource==='guard'?field[arc].amount:0))) < .01);
          assert.equal(engine.arena.charges[rival.side].follow, undefined);
          total++;
        }
      }
    }
    engines.pop().dispose();
  }
  assert.equal(total,6656);
  t.diagnostic(total+' successful district launches');
});

function stepTo(pair, pad) {
  const { engine, actor } = pair;
  const x = (pad.left + pad.right) / 2;
  for (let n=0; n<300; n++) {
    const delta=x-actor.x;
    if (Math.abs(delta)<3) {
      engine.setSideInput(actor.side,{});
      tick(engine,18);
      assert.ok(Math.abs(x-actor.x)<engine.arena.field.radius);
      return;
    }
    engine.setSideInput(actor.side,{left:delta<0,right:delta>0});
    tick(engine);
  }
  assert.fail(engine.universe + ' could not reach ' + x + ' from ' + actor.x);
}

test('two actual walks and jumps link every district from either seat, with control handed back after pause', t => {
  let linked = 0;
  for (const world of districts()) for (const side of ['player','cpu']) {
    const pair=fixture(side, world);
    const { engine, actor, rival, dir }=pair;
    // Keep the other player in the opposite corner. No teleportation after spawn.
    rival.x=960-actor.x;
    actor.guard=10;
    const { field, lanes, charges }=engine.arena, charge=charges[side];
    const pad=lanes[dir===1 ? 2 : 3];
    stepTo(pair,pad);
    pair.dir=pad.direction;
    jump(pair);
    if (field.short.resource==='meter') engine.setSideInput(side,{down:true});
    land(pair);
    engine.setSideInput(side,{});
    const follow=charge.follow;
    assert.ok(follow,world);
    for (const lang of ['fr','en']) assert.ok(followUpText(follow,lang).length);
    const remaining=follow.remaining;
    engine.setPaused(true);
    tick(engine,24);
    assert.equal(follow.remaining,remaining);
    engine.setPaused(false);
    const arc=follow.arc || (field.short.resource==='meter' ? 'short':'long');
    const next=lanes.find(l=>!l.edge && followsRoute(follow,
      {pad:l.pad,direction:l.direction || follow.direction || dir},arc));
    assert.ok(next,world);
    stepTo(pair,next);
    while (charge.cooldown>0) tick(engine);
    assert.ok(charge.follow,world);
    pair.dir=next.direction || follow.direction || dir;
    const meter=actor.meter;
    jump(pair);
    if (arc==='short') engine.setSideInput(side,{down:true});
    land(pair);
    assert.equal(charge.result.linked,true,world);
    assert.equal(charge.result.extra,field.district.reward.amount,world);
    assert.equal(actor.meter,meter+field.district.reward.amount+(field[arc].resource==='meter'?field[arc].amount:0),world);
    assert.equal(charge.follow,null);
    assert.ok(fighterBonusText(charge.result,'fr').includes('✓'));
    assert.equal(engine.getSnapshot()[side].landingBonus.linked,true);
    linked++;
    engines.pop().dispose();
  }
  assert.equal(linked,1008);
  t.diagnostic(linked+' two-jump relays on foot, both teams');
});

test('pairs are per team, survive a tag and freeze during hit stop, then expire or reset on a new round', () => {
  for (const reason of ['expire','round','tag']) {
    const pair = fixture('player','Halo');
    const { engine } = pair;
    takeoff(pair,2,true);
    land(pair);
    const { player, cpu } = engine.arena.charges;
    const remaining = player.follow.remaining;
    assert.equal(cpu.follow,undefined);
    assert.ok(engine.requestTag('player',1));
    assert.equal(player.follow.remaining,remaining);
    engine.hitStop=.25;
    tick(engine,10);
    assert.equal(player.follow.remaining,remaining);
    tick(engine,40);
    assert.ok(player.follow.remaining < remaining);
    if(reason==='expire') {
      tick(engine,Math.ceil(remaining*60));
      assert.equal(player.follow,null);
      assert.equal(player.result,null);
    } else if (reason==='round') {
      engine.resetForNextRound();
      assert.equal(engine.getSnapshot().player.landingFollow,undefined);
    } else {
      tick(engine,360);
      pair.actor=engine.getActive('player');
      takeoff(pair,2,true);
      land(pair);
      assert.ok(player.result.linked);
    }
  }
});

test('missing a mark preserves a pair, the wrong arc replaces it, and relay bonuses cannot exceed the meter cap', () => {
  const pair=fixture('player','Halo');
  const { engine, actor }=pair;
  const charge=engine.arena.charges.player;
  takeoff(pair,2,true);
  land(pair);
  const old=charge.follow;
  tick(engine,360);
  takeoff(pair,2,true,-47);
  land(pair);
  assert.equal(charge.result,'miss');
  assert.equal(charge.follow,old);
  assert.equal(charge.cooldown,0);
  actor.guard=10;
  engine.setSideInput('player',{});
  takeoff(pair,2,false);
  land(pair);
  assert.equal(charge.result.linked,undefined);
  assert.notEqual(charge.follow,old);
  assert.equal(charge.follow.remaining,engine.arena.field.recharge+7);
  tick(engine,360);
  actor.meter=100-engine.arena.field.short.amount-2;
  takeoff(pair,2,true);
  land(pair);
  assert.equal(actor.meter,100);
  assert.equal(charge.result.extra,2);
  assert.equal(charge.result.linked,true);
});

test('all relay rules can reject a wrong finish and guide the CPU to a safe second landing', () => {
  const seen=new Set();
  for (const world of districts()) {
    const arena=fighterArena(world,null,960);
    const { mode }=arena.field.district;
    if (seen.has(mode)) continue;
    seen.add(mode);
    const pair=fixture('cpu',world);
    const { engine, actor, rival }=pair;
    actor.guard=10;
    takeoff(pair,3);
    land(pair);
    const charge=engine.arena.charges.cpu;
    tickArenaCharges(engine.arena,charge.cooldown);
    actor.meter=36;
    actor.guard=100;
    let valid=0,invalid=0;
    const interior=engine.arena.lanes.filter(l=>!l.edge);
    for (const lane of interior) {
      for (const direction of lane.direction?[lane.direction]:[-1,1]) for (const arc of ['short','long']) {
        if (followsRoute(charge.follow,{pad:lane.pad,direction},arc)) valid++;
        else invalid++;
      }
    }
    for (const lane of interior) {
      actor.x=(lane.left+lane.right)/2;
      for (const x of [FIGHTER_WALL,960-FIGHTER_WALL]) {
        rival.x=x;
        const plan=arenaAiLaunch(engine.arena,actor,rival);
        if (!plan) continue;
        const arc=plan.brake?'short':'long';
        assert.ok(followsRoute(charge.follow,{pad:lane.pad,direction:plan.direction},arc));
        assert.ok(Math.abs(rival.x-actor.x-plan.direction*lane.reach[arc]) >= 108);
        pair.dir=plan.direction;
        jump(pair);
        if (plan.brake) engine.setSideInput('cpu',{down:true});
        land(pair);
        assert.equal(charge.result.linked,true);
        break;
      }
      if (charge.result?.linked) break;
    }
    assert.ok(invalid && valid && charge.result?.linked,mode);
  }
  assert.equal(seen.size,9);
});
