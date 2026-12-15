import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { getKartUniverseTrackId } from '../../src/game/kart/kartTracks.js';
import { crossRallyFork, RALLY_TERRAIN, rallyJumpSide, rallyBriefing, rallyDirections } from '../../src/game/kart/kartRally.js';
import { routeLabels } from '../../src/game/kart/kartRoute.js';

function race(id = 'nexus_archive_loop', options = {}) {
  return new EngineRace(960, 540, undefined, id, { engine: 4 }, null, null, { scouting: true, rally: true, ...options });
}

function drive(e, choose) {
  for (let i = 0; i < 60 * 60 && !e.finished; i++) {
    const cue = e.getRouteGuidance();
    const side = cue?.type === 'rally' ? choose(e.player.lap, cue) : 0;
    e.setInput({ laneAssist: true, autoAccel: true, left: side < 0, right: side > 0 });
    e.update(1 / 60);
  }
  assert.ok(e.finished, e.track.id);
  return e.getRaceSummary();
}

test('all rally layouts are clearable at 60 Hz using only left/right when prompted', () => {
  const tracks = Object.keys(RACE_TRACKS);
  assert.ok(tracks.length >= 531);
  for (const id of tracks) {
    const engine = race(id);
    assert.equal(engine.rally.forks.length, 2);
    for (const fork of engine.rally.forks) {
      assert.ok(fork.span > 45 && fork.span < fork.length / 2, id);
      for (const lane of fork.lanes) assert.equal(engine.getClosestRoadPoint(lane.x, lane.y).segment, lane.roadAnchor, id);
    }
    const { rally } = drive(engine, lap => lap % 2 ? 1 : -1);
    assert.equal(rally.count, 4, id);
    assert.equal(rally.missed, 0, id);
  }
});

test('hands-free driving and repeated lanes cannot complete the four-way challenge', () => {
  const engine = race();
  const idle = drive(engine, () => 0);
  assert.equal(idle.rally.count, 0);
  assert.equal(idle.rally.missed, 2 * engine.track.laps);
  engine.reset();
  assert.equal(engine.rally.missed, 0);
  const oneSide = drive(engine, () => -1);
  assert.deepEqual(oneSide.rally.seen, [true, false, true, false]);
  assert.equal(oneSide.rally.count, 2);
  assert.equal(oneSide.mode, 'Rally');
  assert.ok(!oneSide.rewards && !oneSide.trial);
  assert.equal(engine.player.maxSpeed, 266);
  assert.equal(engine.opponents.length, 0);
  assert.equal(engine.track.routeChoices.length, 0);
  const regular = race(undefined, { rally: false });
  assert.ok(regular.track.routeChoices.length > 0 && regular.opponents.length > 0);
  assert.ok(regular.player.maxSpeed > engine.player.maxSpeed);
  const trial = race(undefined, { timeTrial: true });
  assert.ok(trial.trial && !trial.rally && trial.track.routeChoices.length > 0);
});

test('a gate requires a forward physical crossing on its segment and closes after one pass', () => {
  const e = race('fragment_frostway');
  const [a, b] = e.rally.forks;
  assert.equal(a.surface, 'ice');
  assert.equal(b.surface, 'slow');
  const pass = (gate, lane, segment = gate.roadAnchor, forward = 1) => {
    const dx = forward * Math.cos(gate.angle), dy = forward * Math.sin(gate.angle);
    Object.assign(e.player, { x: lane.x + dx, y: lane.y + dy, speed: 210, routeSegment: segment, air: 0 });
    crossRallyFork(e, lane.x - dx, lane.y - dy, { turn: lane.side });
  };
  pass(a, a.lanes[0], a.roadAnchor + 1);
  pass(a, a.lanes[0], a.roadAnchor, -1);
  assert.equal(e.rally.count, 0);
  pass(a, a.lanes[0]);
  assert.ok(e.player.air > 0 && e.player.boost > 0);
  assert.equal(e.getSurfaceAt(e.player.x, e.player.y), 'ice');
  pass(a, a.lanes[1]);
  assert.equal(e.player.gripTime, 0);
  assert.equal(e.rally.count, 1);
  pass(b, b.lanes[0]);
  assert.equal(e.getSurfaceAt(e.player.x, e.player.y), 'slow');
  assert.ok(e.player.gripTime > 1.5);
  assert.equal(e.rally.count, 2);
  const cue = { type: 'rally', fork: b, seen: e.rally.seen };
  assert.deepEqual(routeLabels(cue, 'fr').map(l => l.text), ['APPUI ✓', 'SAUT']);
  assert.deepEqual(routeLabels(cue, 'en').map(l => l.text), ['GRIP ✓', 'JUMP']);
});

test('all four opening lines are playable on every original route and both languages match the real fork', () => {
  const originals = Object.values(RACE_TRACKS).filter(t => t.rallyProfile);
  assert.equal(originals.length, 20);
  for (const track of originals) {
    const times = [];
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const engine = race(track.id);
      for (const fork of engine.rally.forks) {
        const i = fork.index;
        const jump = fork.lanes.find(p => p.jump);
        assert.equal(fork.roadAnchor, track.rallyProfile[i].segment, track.id);
        assert.equal(jump.side, rallyJumpSide(track, i));
        const index = jump.side < 0 ? 0 : 1;
        for (const lang of ['fr', 'en']) {
          const labels = routeLabels({ type: 'rally', fork, seen: engine.rally.seen }, lang);
          assert.ok(RALLY_TERRAIN[fork.surface][lang]);
          assert.equal(labels[index].text, lang === 'fr' ? 'SAUT' : 'JUMP');
          const left = rallyDirections(track, i, lang).split(',')[0];
          assert.equal(/^(Saut|Jump)/.test(left), index === 0);
        }
      }
      const result = drive(engine, (lap, cue) => (cue.fork.index ? b : a) * (lap % 2 ? -1 : 1));
      assert.equal(result.rally.count, 4, track.id);
      assert.equal(result.rally.missed, 0, track.id);
      times.push(result.time);
      engine.dispose();
    }
    assert.ok(Math.max(...times) - Math.min(...times) < 1.5, track.id);
  }
});

test('Ilyr grants quorum only on the third distinct lane and replay starts from zero', () => {
  const engine = race(getKartUniverseTrackId('Ilyr Concordat'));
  const messages = [];
  engine.showMessage = text => messages.push(text);
  const result = drive(engine, lap => lap === 2 ? 1 : -1);
  assert.equal(result.rally.count, 4);
  assert.equal(messages.filter(text => text.includes('Quorum')).length, 1);
  assert.match(messages.find(text => text.includes('Quorum')), /3\/4/);
  assert.match(rallyBriefing(engine.track, 'fr'), /troisième voie/);
  assert.match(rallyBriefing(engine.track, 'en'), /third distinct/);
  engine.reset();
  assert.equal(engine.rally.count, 0);
  assert.equal(engine.player.gripTime, 0);
  assert.equal(engine.player.boost, 0);
  engine.dispose();
});

test('Infernum charges speed once at the toll and a missed gate can be recovered on later laps', () => {
  const e = race(getKartUniverseTrackId('Infernum: Nine Pits'));
  const toll = e.rally.forks[1];
  assert.deepEqual(e.rally.forks.map(f => f.surface), ['ash', 'toll']);
  assert.match(rallyBriefing(e.track, 'fr'), /60 %/);
  assert.match(rallyBriefing(e.track, 'en'), /60%/);
  const dx = Math.cos(toll.angle), dy = Math.sin(toll.angle);
  Object.assign(e.player, { x: toll.x + dx, y: toll.y + dy, routeSegment: toll.roadAnchor, speed: 200, boost: 0.7 });
  for (let n = 0; n < 2; n++) crossRallyFork(e, toll.x - dx, toll.y - dy, { turn: 0 });
  assert.equal(e.player.speed, 80);
  assert.equal(e.player.boost, 0);
  assert.equal(e.rally.missed, 1);
  e.reset();
  const result = drive(e, (lap, cue) => !lap && cue.fork.index ? 0 : lap === 1 ? 1 : -1);
  assert.equal(result.rally.missed, 1);
  assert.equal(result.rally.count, 4);
  assert.ok(!result.rewards && !result.trial);
  e.dispose();
});
