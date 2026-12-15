export const MOSAIC_CITY_ART = '/images/campaign-oc/chapter-01-atrium-v1.png';
export const MOSAIC_INTERACTION_RANGE = Object.freeze({ portal: 72, npc: 58, zone: 72 });
export const MOSAIC_WELCOME = Object.freeze({
  title: { fr: 'Une ville qui se souvient', en: 'A city that remembers' },
  lines: {
    fr: [
      'Mirelle : « Le Nexus garde la mémoire des mondes que nous traversons. A.R.C.A. relie leurs traces sans effacer ce qui les distingue. »',
      '« Je reste ton repère dans l’Atrium. Approche une balise pour t’orienter, ou la table des missions pour choisir ta prochaine destination. »',
      '« Prends ton temps, Ancre. Tu peux parcourir les quartiers disponibles, revenir et reprendre ton chemin. »'
    ],
    en: [
      'Mirelle: “The Nexus remembers the worlds we travel through. A.R.C.A. connects their traces without erasing what makes them distinct.”',
      '“I remain your guide in the Atrium. Approach a beacon to find your bearings, or the mission table to choose your next destination.”',
      '“Take your time, Anchor. You can explore the available districts, return, and continue your journey.”'
    ]
  }
});

// Discovery follows the already-filtered hero catalog and actual ownership.
// Rendering a small page of portals must never truncate this authorization list.
export const getMosaicUniverseCatalog = (heroes = [], unlockedIds = []) => {
  const owned = new Set(unlockedIds);
  return [...new Set(heroes.filter(hero => hero && owned.has(hero.id) && typeof hero.universe === 'string' && hero.universe.trim()).map(hero => hero.universe))]
    .sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));
};

const searchable = value => String(value || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
export const getMosaicDestinationView = (universes = [], { query = '', page = 0, pageSize = 9 } = {}) => {
  const size = Number.isFinite(pageSize) ? Math.max(1, Math.floor(pageSize)) : 9;
  const needle = searchable(query).trim();
  const filtered = universes.filter(universe => searchable(universe).includes(needle));
  const pageCount = Math.max(1, Math.ceil(filtered.length / size));
  const currentPage = Math.max(0, Math.min(pageCount - 1, Number.isFinite(page) ? Math.floor(page) : 0));
  return { items: filtered.slice(currentPage * size, (currentPage + 1) * size), total: universes.length, matching: filtered.length, page: currentPage, pageCount };
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const getMosaicZoneAnchor = zone => ({ x: zone.x + zone.w / 2, y: zone.y + zone.h / 2 });
export const MOSAIC_PERSON_FOOT_OFFSET = 24;
export const MOSAIC_PERSON_RADIUS = 14;

// Only raised scenery has a solid footprint. Roads, fog, rings and the
// translucent district outlines are floor markings, not invisible walls.
export const getMosaicScenery = district => district?.universe && !district.place?.biome && district.place?.type === 'city'
  ? Array.from({ length: 9 }, (_, index) => {
    const y = 250 + (index % 3) * 28;
    const h = 250 - (index % 2) * 44;
    return { type: 'building', id: `building-${index}`, x: 120 + index * 185, y, w: 105, h };
  })
  : [];

export const getMosaicDrawDepth = entry => entry.type === 'building'
  ? entry.y + entry.h
  : entry.type === 'terminal'
    ? getMosaicZoneAnchor(entry.zone).y + 18
    : entry.y + MOSAIC_PERSON_FOOT_OFFSET;

export const getMosaicSceneObstacles = (district, zones = []) => [
  ...getMosaicScenery(district).map(building => ({
    id: building.id, x: building.x, y: building.y + building.h - 18 - MOSAIC_PERSON_FOOT_OFFSET, w: building.w, h: 18
  })),
  ...zones.filter(zone => zone.action && !['talk', 'relay', 'lantern'].includes(zone.action)).map(zone => {
    const anchor = getMosaicZoneAnchor(zone);
    return { id: `terminal-${zone.id}`, x: anchor.x - 22, y: anchor.y + 8 - MOSAIC_PERSON_FOOT_OFFSET, w: 44, h: 10 };
  })
];

const expandedObstacle = obstacle => ({
  left: obstacle.x - MOSAIC_PERSON_RADIUS,
  right: obstacle.x + obstacle.w + MOSAIC_PERSON_RADIUS,
  top: obstacle.y - MOSAIC_PERSON_RADIUS,
  bottom: obstacle.y + obstacle.h + MOSAIC_PERSON_RADIUS
});
const obstaclePenetration = (point, obstacle) => {
  const { left, right, top, bottom } = expandedObstacle(obstacle);
  return Math.max(0, Math.min(point.x - left, right - point.x, point.y - top, bottom - point.y));
};
export const isMosaicPositionBlocked = (point, obstacles = []) => obstacles.some(obstacle => obstaclePenetration(point, obstacle) > 0);

export const findMosaicWalkablePosition = (point, district, obstacles = []) => {
  const bounded = clampMosaicPosition(point, district);
  if (!isMosaicPositionBlocked(bounded, obstacles)) return bounded;
  const candidates = obstacles.flatMap(obstacle => {
    const { left, right, top, bottom } = expandedObstacle(obstacle);
    return [
      { x: left - 1, y: bounded.y }, { x: right + 1, y: bounded.y },
      { x: bounded.x, y: top - 1 }, { x: bounded.x, y: bottom + 1 },
      { x: left - 1, y: top - 1 }, { x: right + 1, y: top - 1 },
      { x: left - 1, y: bottom + 1 }, { x: right + 1, y: bottom + 1 }
    ];
  }).map(candidate => clampMosaicPosition(candidate, district))
    .filter(candidate => !isMosaicPositionBlocked(candidate, obstacles))
    .sort((a, b) => Math.hypot(a.x - bounded.x, a.y - bounded.y) - Math.hypot(b.x - bounded.x, b.y - bounded.y));
  return candidates[0] || null;
};

// Visibility paths use the same expanded floor footprints as movement. This
// keeps tapping a portal or terminal useful after adding scenery collisions.
// A segment touching an edge is legal. Reject boxes outside its bounds
// first. This hot loop is shared by residents, previews and the path solver.
export function isMosaicSegmentClear(from, to, obstacles = []) {
  const x = from.x, y = from.y;
  const dx = to.x - x, dy = to.y - y;
  const xMin = Math.min(x, to.x), xMax = Math.max(x, to.x);
  const yMin = Math.min(y, to.y), yMax = Math.max(y, to.y);
  for (const o of obstacles) {
    const left = o.x - MOSAIC_PERSON_RADIUS, right = o.x + o.w + MOSAIC_PERSON_RADIUS;
    if (xMax <= left || xMin >= right) continue;
    const top = o.y - MOSAIC_PERSON_RADIUS, bottom = o.y + o.h + MOSAIC_PERSON_RADIUS;
    if (yMax <= top || yMin >= bottom) continue;
    let enter = 0, leave = 1;
    if (Math.abs(dx) >= 1e-9) {
      const t0 = (left - x) / dx, t1 = (right - x) / dx;
      enter = Math.max(enter, Math.min(t0, t1));
      leave = Math.min(leave, Math.max(t0, t1));
    } else if (x <= left || x >= right) continue;
    if (Math.abs(dy) >= 1e-9) {
      const t0 = (top - y) / dy, t1 = (bottom - y) / dy;
      enter = Math.max(enter, Math.min(t0, t1));
      leave = Math.min(leave, Math.max(t0, t1));
    } else if (y <= top || y >= bottom) continue;
    if (enter < leave) return false;
  }
  return true;
}

export const planMosaicPath = (from, destination, district, obstacles = []) => {
  const target = findMosaicWalkablePosition(destination, district, obstacles);
  if (!target) return [];
  if (isMosaicSegmentClear(from, target, obstacles)) return [target];
  const corners = obstacles.flatMap(obstacle => {
    const { left, right, top, bottom } = expandedObstacle(obstacle);
    return [{ x: left - 1, y: top - 1 }, { x: right + 1, y: top - 1 }, { x: left - 1, y: bottom + 1 }, { x: right + 1, y: bottom + 1 }];
  }).filter(point => {
    const bounded = clampMosaicPosition(point, district);
    return bounded.x === point.x && bounded.y === point.y && !isMosaicPositionBlocked(point, obstacles);
  });
  const nodes = [from, target, ...corners];
  const costs = nodes.map(() => Infinity);
  const previous = nodes.map(() => -1);
  // Straight-line distance is a lower bound on every walk around a
  // building. A* can therefore skip unrelated streets in the larger towns.
  const remaining = nodes.map(p => Math.hypot(p.x - target.x, p.y - target.y));
  const order = nodes.map(() => Infinity);
  order[0] = remaining[0];
  const visited = new Uint8Array(nodes.length);
  costs[0] = 0;
  for (let step = 0; step < nodes.length; step++) {
    let nearest = -1;
    for (let index = 0; index < nodes.length; index++) {
      if (!visited[index] && (nearest === -1 || order[index] < order[nearest])) nearest = index;
    }
    if (nearest === -1 || !Number.isFinite(costs[nearest])) break;
    if (nearest === 1) {
      const path = [];
      for (let index = 1; index !== 0; index = previous[index]) path.unshift(nodes[index]);
      return path;
    }
    visited[nearest] = 1;
    for (let index = 0; index < nodes.length; index++) {
      if (visited[index]) continue;
      const cost = costs[nearest] + Math.hypot(nodes[index].x - nodes[nearest].x, nodes[index].y - nodes[nearest].y);
      if (cost >= costs[index] || cost + remaining[index] >= costs[1]) continue;
      if (!isMosaicSegmentClear(nodes[nearest], nodes[index], obstacles)) continue;
      costs[index] = cost;
      order[index] = cost + remaining[index];
      previous[index] = nearest;
    }
  }
  return [];
};

export const clampMosaicPosition = (point, district) => ({
  x: clamp(point.x, 34, Math.max(34, district.worldW - 34)),
  y: clamp(point.y, 58, Math.max(58, district.worldH - 50))
});

export const getMosaicInteractionTargets = ({ portals = [], npcs = [], zones = [] } = {}) => [
  ...portals.map(target => ({ type: 'portal', id: target.id, target, x: target.x, y: target.y })),
  ...npcs.map(target => ({ type: 'npc', id: target.hero.id, target, x: target.x, y: target.y })),
  ...zones.filter(target => target.action && target.action !== 'talk')
    .map(target => ({ type: 'zone', id: target.id, target, ...getMosaicZoneAnchor(target) }))
];

export const resolveMosaicInteraction = (player, scene, preferred = null) => {
  const targets = getMosaicInteractionTargets(scene);
  return targets
    .filter(entry => !preferred || (entry.type === preferred.type && entry.id === preferred.id))
    .map(entry => ({ ...entry, distance: Math.hypot(entry.x - player.x, entry.y - player.y) }))
    .filter(entry => entry.distance <= MOSAIC_INTERACTION_RANGE[entry.type])
    .sort((a, b) => a.distance - b.distance)[0] || null;
};

// Automatic routes respect the same NPC bodies as manual movement. The
// rectangles are conservative navigation envelopes; physical collision remains
// circular and unchanged. A pending target stays approachable, not pass-through.
export const getMosaicNavigationObstacles = state => [
  ...(state.obstacles || []),
  ...(state.npcs || []).filter(npc => Number.isFinite(npc.x) && Number.isFinite(npc.y)
    && !(state.pendingInteraction?.type === 'npc' && npc.hero?.id === state.pendingInteraction.id))
    .map((npc, index) => ({ id: `resident-${npc.hero?.id || index}`, x: npc.x - 14, y: npc.y - 14, w: 28, h: 28 }))
];

// Update in elapsed time, not display frames. Axis sliding avoids walking
// through NPC bodies; every substep remains bounded even on a delayed frame.
export const advanceMosaicPlayer = (state, district, elapsedMs = 1000 / 60, stride = state.player.speed || 2.35) => {
  const seconds = clamp(Number(elapsedMs) || 0, 0, 50) / 1000;
  const keys = state.keys || {};
  let dx = Number(Boolean(keys.arrowright || keys.d)) - Number(Boolean(keys.arrowleft || keys.a || keys.q));
  let dy = Number(Boolean(keys.arrowdown || keys.s)) - Number(Boolean(keys.arrowup || keys.w || keys.z));
  if (dx || dy) {
    state.destination = null;
    state.destinationRoute = null;
    state.pendingInteraction = null;
  }
  // A resident can continue walking after the directory was closed. Keep the
  // requested identity, not its old coordinates; menus/manual input clear it.
  if (!dx && !dy && state.pendingInteraction?.type === 'npc') {
    const target = (state.npcs || []).find(npc => npc.hero?.id === state.pendingInteraction.id);
    if (!target) {
      state.destination = null;
      state.destinationRoute = null;
      state.pendingInteraction = null;
    } else if (Math.hypot(target.x - state.player.x, target.y - state.player.y) <= MOSAIC_INTERACTION_RANGE.npc) {
      state.destination = null;
      state.destinationRoute = null;
    } else if (!state.destination || Math.hypot(target.x - state.destination.x, target.y - state.destination.y) > 14) {
      state.destination = { x: target.x, y: target.y };
    }
  }
  let remaining = Infinity;
  if (state.destination && !dx && !dy) {
    const requested = clampMosaicPosition(state.destination, district);
    // Refresh bounded routes at most every quarter second as people wander.
    // Planning and movement never move or unlock another entity.
    if (state.destinationRoute) state.destinationRoute.ageMs = (state.destinationRoute.ageMs || 0) + seconds * 1000;
    if (!state.destinationRoute || state.destinationRoute.x !== requested.x || state.destinationRoute.y !== requested.y || state.destinationRoute.ageMs >= 250) {
      const navigation = getMosaicNavigationObstacles(state);
      const origin = findMosaicWalkablePosition(state.player, district, navigation);
      const points = origin ? planMosaicPath(origin, requested, district, navigation) : [];
      if (origin && points.length && Math.hypot(origin.x - state.player.x, origin.y - state.player.y) > 0.5) points.unshift(origin);
      state.destinationRoute = { ...requested, points, ageMs: 0 };
    }
    while (state.destinationRoute.points.length && Math.hypot(state.destinationRoute.points[0].x - state.player.x, state.destinationRoute.points[0].y - state.player.y) <= 0.5) state.destinationRoute.points.shift();
    const destination = state.destinationRoute.points[0];
    if (!destination) {
      state.destination = null;
      state.destinationRoute = null;
      state.pendingInteraction = null;
      state.player.state = 'idle';
      return 0;
    }
    dx = destination.x - state.player.x;
    dy = destination.y - state.player.y;
    remaining = Math.hypot(dx, dy);
    if (remaining <= 0.5) state.destination = null;
  }
  const distance = Math.min(remaining, Math.max(0, stride) * 60 * seconds);
  const length = Math.hypot(dx, dy);
  const from = { x: state.player.x, y: state.player.y };
  if (length > 0 && distance > 0) {
    dx = dx / length * distance;
    dy = dy / length * distance;
    const steps = Math.max(1, Math.ceil(distance / 10));
    const canMove = point => !(state.obstacles || []).some(obstacle => {
      const after = obstaclePenetration(point, obstacle);
      return after > 0 && after >= obstaclePenetration(state.player, obstacle);
    }) && !(state.npcs || []).some(npc => {
      const before = Math.hypot(npc.x - state.player.x, npc.y - state.player.y);
      const after = Math.hypot(npc.x - point.x, npc.y - point.y);
      return after < 28 && after < before;
    });
    for (let index = 0; index < steps; index++) {
      const horizontal = clampMosaicPosition({ x: state.player.x + dx / steps, y: state.player.y }, district);
      if (canMove(horizontal)) state.player.x = horizontal.x;
      const vertical = clampMosaicPosition({ x: state.player.x, y: state.player.y + dy / steps }, district);
      if (canMove(vertical)) state.player.y = vertical.y;
    }
  }
  const moved = Math.hypot(state.player.x - from.x, state.player.y - from.y);
  if (Math.abs(state.player.x - from.x) > 0.01) state.player.facing = Math.sign(state.player.x - from.x);
  state.player.state = moved > 0.01 ? 'run' : 'idle';
  if (state.destination && Math.hypot(state.destinationRoute.points[0].x - state.player.x, state.destinationRoute.points[0].y - state.player.y) <= 0.5) {
    state.destinationRoute.points.shift();
    if (!state.destinationRoute.points.length) state.destination = null;
  }
  if (state.destination && distance > 0 && moved < 0.01) {
    // A passer-by can enter a route after it was planned. Keep the requested
    // place and replan around the current bodies on the next active tick.
    // Manual input, menus and an actually unreachable path still cancel it.
    state.destinationRoute = null;
  }
  if (!state.destination) state.destinationRoute = null;
  return moved;
};

export const createMosaicGuide = (saved = {}) => {
  const source = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  const distance = Number.isFinite(source.distance) ? Math.max(0, Math.min(70, source.distance)) : 0;
  const moved = source.moved === true || distance >= 70;
  const interacted = moved && source.interacted === true;
  const objectiveOpened = interacted && source.objectiveOpened === true;
  return {
    version: 1, distance: moved ? 70 : distance, moved, interacted, objectiveOpened,
    status: objectiveOpened ? 'completed' : ['paused', 'skipped'].includes(source.status) ? source.status : 'active',
    welcomeSeen: source.welcomeSeen === true
  };
};
export const advanceMosaicGuide = (guide, event, amount = 0) => {
  if (guide.status && guide.status !== 'active') return guide;
  if (event === 'move' && !guide.moved) {
    const distance = Math.min(70, guide.distance + Math.max(0, Number.isFinite(amount) ? amount : 0));
    if (distance === guide.distance) return guide;
    return { ...guide, distance, moved: distance >= 70 };
  }
  if (event === 'interact' && guide.moved && !guide.interacted) return { ...guide, interacted: true };
  if (event === 'objective' && guide.moved) return { ...guide, interacted: true, objectiveOpened: true, status: 'completed' };
  return guide;
};
export const transitionMosaicGuide = (guide, command) => {
  if (command === 'restart') return createMosaicGuide({ welcomeSeen: guide.welcomeSeen });
  if (command === 'welcome-read') return { ...guide, welcomeSeen: true };
  if (command === 'pause' && guide.status === 'active') return { ...guide, status: 'paused' };
  if (command === 'skip' && guide.status !== 'completed') return { ...guide, status: 'skipped' };
  if (command === 'resume') return { ...guide, status: guide.objectiveOpened ? 'completed' : 'active' };
  return guide;
};
export const getMosaicGuideStep = guide => !guide.moved ? 'move' : !guide.interacted ? 'interact' : !guide.objectiveOpened ? 'objective' : 'done';

// Residents keep their home zone, but arrive on separate walkable spots.
// Reserve room for a wanderer's full step around arrivals and service pads.
export const findMosaicResidentSpot = (home, district, obstacles, reserved) => {
  const origin = findMosaicWalkablePosition(home, district, obstacles) || district.spawn;
  const free = point => !isMosaicPositionBlocked(point, obstacles) && reserved.every(other =>
    Math.hypot(other.x - point.x, other.y - point.y) >= (other.clearance || 100));
  if (free(origin)) return origin;
  for (let radius = 50; radius <= 550; radius += 50) {
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8;
      const point = clampMosaicPosition({
        x: Math.round(origin.x + radius * Math.cos(angle)), y: Math.round(origin.y + radius * Math.sin(angle))
      }, district);
      if (free(point)) return point;
    }
  }
  return origin;
};
