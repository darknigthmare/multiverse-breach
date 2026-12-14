import test from 'node:test';
import assert from 'node:assert/strict';
import { getMosaicCityLayout, getMosaicLayoutObstacles, getMosaicRelayZones } from '../src/game/mosaicCityLayout.js';
import { activateMosaicRelay, advanceMosaicRelay, drawRelayPrompt, getRelayBest } from '../src/game/mosaicCityRelays.js';
import { advanceMosaicPlayer, findMosaicResidentSpot, findMosaicWalkablePosition, getMosaicSceneObstacles, isMosaicPositionBlocked,
  isMosaicSegmentClear, planMosaicPath, resolveMosaicInteraction } from '../src/game/mosaicCityRuntime.js';
import { MOSAIC_CHARACTER_MISSIONS, normalizeMosaicCharacterMissions } from '../src/game/mosaicCharacterMissions.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';

const room = (id, width, height, spawn, portals, services) => ({
  id, worldW: width, worldH: height, spawn: { x: spawn[0], y: spawn[1] },
  portals: portals.map(([x, y]) => ({ x, y })),
  zones: services.map(([x, y], index) => ({ id: 'service-' + index, action: 'mission', x: x - 25, y: y - 25, w: 50, h: 50 }))
});
const rooms = [
  room('atrium', 1680, 1080, [780, 520], [[780, 155], [780, 915], [1420, 520]], [[1030, 290]]),
  room('archives', 1640, 980, [820, 760], [[820, 880]], [[500, 270], [1130, 270], [820, 605], [230, 625]]),
  room('forge', 1640, 980, [820, 260], [[820, 105]], [[455, 595], [1185, 595], [820, 310], [820, 660]]),
  room('threads', 2200, 1260, [220, 700], [[105, 700], ...[570, 1130, 1690].flatMap(x => [250, 505, 760].map(y => [x, y]))], []),
  ...['city', 'forest', 'industrial'].map(type => ({
    ...room('local-' + type, 1920, 1180, [820, 760], [[820, 910]], [[405, 812], [1460, 812], [960, 950]]),
    universe: 'Local', place: { type }
  }))
];

function reach(from, to, district, obstacles) {
  const path = planMosaicPath(from, to, district, obstacles);
  assert.ok(path.length, JSON.stringify({ from, to }));
  assert.ok(Math.hypot(path.at(-1).x - to.x, path.at(-1).y - to.y) < 72);
  let last = from;
  for (const point of path) {
    assert.ok(isMosaicSegmentClear(last, point, obstacles));
    last = point;
  }
}

for (const district of rooms) test(district.id + ' · the sealed shortcut leaves all portals, relays and services reachable', () => {
  const layout = getMosaicCityLayout(district);
  const scene = { zones: getMosaicRelayZones(layout, 'fr') };
  const solid = getMosaicSceneObstacles(district, district.zones);
  assert.deepEqual(getMosaicSceneObstacles(district, district.zones.concat(scene.zones)), solid, 'relay pads are walkable');
  const obstacles = [...solid, ...getMosaicLayoutObstacles(layout)];
  const closed = layout.gate;
  const north = { x: closed.x, y: closed.y - 75 }, south = { x: closed.x, y: closed.y + 75 };
  assert.equal(isMosaicSegmentClear(north, south, obstacles), false);
  assert.equal(isMosaicPositionBlocked(district.spawn, obstacles), false);
  assert.equal(isMosaicPositionBlocked(findMosaicWalkablePosition(closed, district, obstacles), obstacles), false);
  for (const target of [...district.portals, ...scene.zones.map(z => ({ x: z.x + 26, y: z.y + 26 }))]) {
    assert.equal(isMosaicPositionBlocked(target, obstacles), false);
    reach(district.spawn, target, district, obstacles);
  }
  for (const zone of district.zones) reach(district.spawn, { x: zone.x + 25, y: zone.y + 25 }, district, obstacles);

  let progress = { activeId: 'unrelated', records: {} };
  const state = { player: { ...district.spawn }, obstacles };
  for (const relay of layout.sites) {
    state.destination = relay;
    for (let frame = 0; frame < 800 && state.destination; frame++) {
      const moved = advanceMosaicPlayer(state, district, 50);
      assert.ok(moved <= 7.051);
      assert.ok(!isMosaicPositionBlocked(state.player, obstacles));
    }
    const hit = resolveMosaicInteraction(state.player, scene);
    assert.equal(hit.id, relay.id);
    const next = activateMosaicRelay(progress, district, hit, null, 10, 'fr');
    assert.ok(next);
    const saved = sanitizeSaveCore(JSON.parse(JSON.stringify({ activityProgress: { mosaicCharacterMissions: next.progress }, gold: 123 })));
    progress = normalizeMosaicCharacterMissions(saved.activityProgress.mosaicCharacterMissions);
    assert.equal(progress.activeId, 'unrelated');
    assert.equal(saved.gold, 123);
    assert.equal(getMosaicCityLayout(district, progress).gate.opened, relay.label === 'B');
  }
  const open = getMosaicCityLayout(district, progress);
  assert.equal(isMosaicSegmentClear(north, south, [...solid, ...getMosaicLayoutObstacles(open)]), true);
  assert.equal(getMosaicCityLayout(rooms.find(d => d !== district), progress).gate.opened, false);
});

test('no local mission object or walk checkpoint lands inside a new landmark', () => {
  const markers = [];
  function collect(obj) {
    if (!obj || typeof obj !== 'object') return;
    if (Number.isFinite(obj.x) && Number.isFinite(obj.y)) markers.push(obj);
    Object.values(obj).forEach(collect);
  }
  collect(MOSAIC_CHARACTER_MISSIONS);
  assert.ok(markers.length > 100);
  for (const district of rooms.filter(d => d.universe)) {
    const obstacles = getMosaicLayoutObstacles(getMosaicCityLayout(district));
    for (const point of markers) assert.ok(!isMosaicPositionBlocked(point, obstacles), point.id);
  }
});

test('two-way relay trials reject distant starts, missing gates and invalid clocks and retain the best time', () => {
  const district = rooms[0];
  const progress = { cityRelays: { atrium: { A: true, B: true } } };
  const layout = getMosaicCityLayout(district, progress);
  const scene = { zones: getMosaicRelayZones(layout, 'en') };
  const [a, b] = layout.sites.map(site => resolveMosaicInteraction(site, scene));
  for (const invalid of [{ type: 'npc' }, { distance: -1 }, { distance: 73 }, { distance: NaN }, { x: 0 }, { target: {} }]) {
    assert.equal(activateMosaicRelay(progress, district, { ...b, ...invalid }, null, 10, 'en'), null);
  }
  for (const [start, end] of [[a, b], [b, a]]) {
    const use = (hit, run, tick, save = progress) => activateMosaicRelay(save, district, hit, run, tick, 'fr');
    const { run } = use(start, null, 123);
    const gate = layout.gate;
    assert.equal(use(end, run, 1000).progress, progress);
    assert.equal(use(start, run, 124).run, null);
    assert.equal(advanceMosaicRelay(run, rooms[1], gate, gate, 2), null);
    assert.equal(advanceMosaicRelay(run, district, gate, gate, 0), run);
    assert.equal(advanceMosaicRelay(run, district, gate, district.spawn, 5), run);
    const cleared = advanceMosaicRelay(run, district, gate, gate, 3);
    assert.equal(cleared.passed, true);
    assert.equal(use(end, cleared, 100), null);
    const finish = use(end, cleared, 723);
    assert.equal(finish.run, null);
    assert.equal(getRelayBest(finish.progress, district.id), 10000);
    assert.equal(use(end, cleared, 1200, finish.progress).progress, finish.progress);
    assert.equal(getRelayBest(use(end, cleared, 663, finish.progress).progress, district.id), 9000);
  }
});

test('the arrival pad, guide and other residents keep space even with a crowded roster', () => {
  const district = rooms[0], layout = getMosaicCityLayout(district);
  const obstacles = getMosaicLayoutObstacles(layout);
  const reserved = [district.spawn, { x: 910, y: 520 }, ...layout.sites, ...district.portals];
  for (let i = 0; i < 17; i++) {
    const point = findMosaicResidentSpot(district.spawn, district, obstacles, reserved);
    assert.ok(!isMosaicPositionBlocked(point, obstacles));
    assert.ok(reserved.every(other => Math.hypot(other.x - point.x, other.y - point.y) >= 100));
    reserved.push(point);
  }
});

test('relay prompts clear the mobile minimap and trial clock in a scrolled room', () => {
  const layout = getMosaicCityLayout(rooms[0]);
  const site = layout.sites[0];
  const state = { player: site, camera: { x: site.x - 150, y: site.y - 420 } };
  const ctx = { canvas: { width: 300, height: 600 }, save() {}, restore() {}, measureText: () => ({ width: 110 }),
    fillRect() {}, strokeRect() {}, fillText(text, x, y) { this.label = { text, x, y }; } };
  const map = { x: 190, y: 465 };
  const interaction = { id: site.id, target: { action: 'relay' } };
  drawRelayPrompt(ctx, state, layout, interaction, 'en', map);
  assert.match(ctx.label.text, /Light A/);
  assert.ok(ctx.label.y + 11 < map.y - 18 + state.camera.y);
  drawRelayPrompt(ctx, state, layout, interaction, 'fr', { ...map, x: 230 });
  assert.match(ctx.label.text, /Allumer A/);
  assert.ok(ctx.label.y > site.y);
});
