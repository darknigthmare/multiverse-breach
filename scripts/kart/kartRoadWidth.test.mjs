import test from 'node:test';
import assert from 'node:assert/strict';
import { EngineRace, RACE_TRACKS } from '../../src/game/engineRace.js';
import { applyDriverPalettes } from '../../src/game/kart/kartDriverPalette.js';
import { getKartForHero } from '../../src/game/kart/kartRoster.js';
import { SPRITE_PALETTES } from '../../src/game/spritePalette.js';

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test('the wider road fits the entire starting grid and leaves the first pickups clear', t => {
  let starts = 0, bends = 0;
  for (const { id } of Object.values(RACE_TRACKS)) {
    const e = new EngineRace(960, 540, undefined, id, {}, null, null, { scouting: true });
    const grid = [e.player, ...e.opponents];
    const { roadWidth, previousRoadWidth, itemBoxes, hazards, boostPads, turns } = e.track;
    assert.equal(roadWidth, previousRoadWidth + 8, id);
    for (const [index, kart] of grid.entries()) {
      assert.ok(e.getClosestRoadPoint(kart.x, kart.y).distance + 17 <= roadWidth / 2, id);
      assert.ok(kart.x >= 34 && kart.x <= 926 && kart.y >= 34 && kart.y <= 506, id);
      assert.ok(grid.slice(0, index).every(rival => distance(kart, rival) >= 34), id);
      assert.ok([...itemBoxes, ...hazards, ...boostPads].every(point => distance(kart, point) >= 25), id);
      starts++;
    }
    for (const point of e.track.waypoints) {
      assert.ok(point.y - roadWidth / 2 >= e.track.top && point.y + roadWidth / 2 <= e.track.bottom, id);
    }
    assert.ok(e.track.top >= 0 && e.track.bottom <= e.height, id);
    for (const turn of turns) {
      assert.equal(Math.sign(turn.outer), Math.sign(turn.angle), id);
      assert.ok(Math.abs(turn.inner) < Math.abs(turn.outer) && Math.abs(turn.outer) < roadWidth / 2, id);
      assert.equal(turn.kerbs.length, Math.abs(turn.angle) >= 1.35 ? 7 : 5, id);
      assert.ok(turn.kerbs[0].start > -turn.length && turn.kerbs.at(-1).end === 0, id);
      bends++;
    }
    const left = e.projectRallyRoad(120, -.5), right = e.projectRallyRoad(120, .5);
    const lane = e.projectRallyRoad(120, .25);
    assert.ok(Math.abs(lane.x - (right.x * .75 + left.x * .25)) < 1e-8, id);
    assert.ok(right.x > left.x, id);
    e.dispose();
  }
  t.diagnostic(JSON.stringify({ starts, bends }));
});

test('both the 2D perspective and the world-space grip adapt to the actual road width', () => {
  const race = new EngineRace(960, 540, undefined, 'nexus_archive_loop', {}, null, null, { scouting: true });
  const { previousRoadWidth, roadWidth } = race.track;
  const near = race.getRearRoadHalfWidth(.85);
  const { x, y: line } = race.track.waypoints[0];
  const y = line + .594 * previousRoadWidth + 2;
  assert.ok(race.getTrackFactor(x, y) > .34);
  race.track.roadWidth = previousRoadWidth;
  assert.ok(race.getTrackFactor(x, y) < .34);
  assert.ok(Math.abs(near / race.getRearRoadHalfWidth(.85) - roadWidth / previousRoadWidth) < 1e-8);
  race.dispose();
});

test('only an equipped pilot from the same world is recoloured, independently of the chassis', () => {
  const kart = getKartForHero('arca_mirelle');
  const pilot = { id: kart.heroId, universe: kart.universe, spritePalette: SPRITE_PALETTES[0] };
  const roster = [kart, getKartForHero('arca_loom')];
  const [picked, rival] = applyDriverPalettes(roster, [pilot]);
  assert.equal(picked.spritePalette, pilot.spritePalette);
  assert.equal(picked.sprite2D, kart.sprite2D);
  assert.equal(picked.color, kart.color);
  assert.equal(kart.spritePalette, undefined);
  assert.equal(rival, roster[1]);
  for (const extra of [{ universe: 'Other' }, { sourceLocked: true }, { sourceSceneId: 'original' }]) {
    assert.equal(applyDriverPalettes(roster, [{ ...pilot, ...extra }])[0], kart);
  }
  assert.equal(applyDriverPalettes(roster, []), roster);
});
