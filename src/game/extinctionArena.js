import { titanTerrain } from './extinctionTitans.js';
/** World units shared by movement, jump physics and the perspective renderer.
 * Rectangles use their minimum X/Y corner; Z is height above the floor. */
const barrier = (id, x, y, w) => ({ id, x, y, w, h: 0.64, height: 0.45, kind: 'barrier', color: '#e6a247' });
const pylon = (id, x, y, w = 1.15, h = 1.35) => ({ id, x, y, w, h, height: 2.8, kind: 'pylon', color: '#485787' });
const pad = (id, x, y) => ({ id, x, y, w: 1.8, h: 1.1 });

// The opening jumps are familiar across modes. Past them, every route is
// authored around the corresponding objectives and the common return point.
function arena(id, name, route, accent, entryX, exitY, bridgeY, obstacles) {
  return {
    id, name, route, accent, minX: -7.5, maxX: 7.5, minY: -1.4, maxY: 28, eyeHeight: 1.55,
    obstacles: [
      barrier('west', -5.8, 3.1, 2.75), barrier('east', 3.05, 3.1, 2.75),
      barrier('bridge', -2.1, bridgeY, 4.2), ...obstacles
    ],
    gates: [{ id: 'A', wx: entryX, wy: 0.25 }, { id: 'B', wx: -entryX, wy: exitY }],
    boostPads: [pad('west', -5.3, 0.65), pad('east', 3.5, 0.65), pad('bridge', -0.9, bridgeY - 2.35)]
  };
}

export const EXTINCTION_ARENA = arena('extraction',
  { fr: 'Cour des relais', en: 'Relay Court' },
  { fr: 'Les balises alternent de côté. Le passage B permet de les aborder par le nord.', en: 'Beacons alternate sides. Gate B lets you approach them from the north.' },
  '#72ecf5', 6.25, 14, 12.5, [
    pylon('west-gallery', -6.7, 7.2), pylon('east-gallery', 5.55, 7.2),
    pylon('west-spire', -3.25, 15.8), pylon('east-spire', 2.1, 15.8),
    barrier('terrace', -1.6, 19.3, 3.2),
    pylon('west-arch', -5.4, 23.2), pylon('east-arch', 4.25, 23.2)
  ]);

const arenas = {
  extraction: EXTINCTION_ARENA,
  last_signal: arena('last_signal',
    { fr: 'Galeries du Signal', en: 'Signal Galleries' },
    { fr: 'Deux longues cloisons séparent les couloirs. Le passage B débouche dans la galerie est.', en: 'Two long walls split the lanes. Gate B leads to the east gallery.' },
    '#ffd37b', -6.25, 18.25, 12.5, [
      pylon('west-receiver', -6.75, 6.45), pylon('east-receiver', 5.95, 8.4),
      pylon('west-gallery', -2.95, 14.8, 1.05, 4.1), pylon('east-gallery', 2, 16.5, 1.05, 4.1),
      barrier('west-vault', -6.2, 21.25, 3.45), pylon('east-vault', 4.75, 23.6),
      pylon('tower', -0.75, 23.5, 1.5, 1.8)
    ]),
  infestation: arena('infestation',
    { fr: 'Serre fracturée', en: 'Fractured Conservatory' },
    { fr: 'Contourne le massif central ou saute les murets latéraux. Le passage B débouche à l’ouest.', en: 'Circle the central column or vault the side rails. Gate B leads to the west side.' },
    '#77f6ac', 6.25, 18.5, 12.5, [
      pylon('west-root', -6.7, 7.6), pylon('east-root', 5.65, 7.45),
      barrier('west-bed', -6.1, 15.4, 3.5), pylon('east-bed', 2.4, 14.9, 1.35, 1.6),
      pylon('heart', -0.85, 17.45, 1.7, 2.7), barrier('east-basin', 2.05, 19.7, 4.05),
      pylon('west-leaf', -4.1, 22.3, 1.4, 1.8), pylon('east-leaf', 2.3, 24.3)
    ]),
  hunt: arena('hunt',
    { fr: 'Fosse du Champion', en: 'Champion Pit' },
    { fr: 'Le centre reste dégagé pour le duel. Les gradins protègent les flancs et le tremplin central mène à la tribune.', en: 'Duel in the open centre. The stands shelter both sides and the central pad leads to the dais.' },
    '#ff8e85', -6.25, 14.75, 18.4, [
      pylon('left-stand', -5.55, 8.15, 1.4, 1.55), pylon('right-stand', 4.15, 8.15, 1.4, 1.55),
      pylon('left-arc', -4.4, 13.15, 1.25, 2.5), pylon('right-arc', 3.15, 13.15, 1.25, 2.5),
      pylon('left-dais', -5.55, 19.15), pylon('right-dais', 4.4, 19.15),
      pylon('crown', -0.95, 23.5, 1.9, 1.7)
    ])
};

// Each switch retracts one solid wall for the rest of this run. The four
// possible geometries have stable identities for the navigation caches.
export const EXTINCTION_SWITCH_RADIUS = 1.1;
const shutter = (id, x, y, w, h) => ({
  ...pylon('shutter-' + id, x, y, w, h), color: id === 1 ? '#ff9874' : '#62ffca', shutter: id
});
function switchyard(base, first, second, wx, wy) {
  return Array.from({ length: 4 }, (_, mask) => {
    const controls = [first, second].map((wall, index) => ({
      id: 'switch-' + wall.shutter, number: wall.shutter, color: wall.color,
      wx: index ? wx : 0, wy: index ? wy : first.w > first.h ? first.y - 1.1 : 4.2,
      wall, open: Boolean(mask & (1 << index))
    }));
    return { ...base, layout: 'switches', mask, controls,
      obstacles: [...base.obstacles, ...controls.filter(item => !item.open).map(item => item.wall)] };
  });
}

const switchyards = {
  extraction: switchyard(arena('extraction',
    { fr: 'Écluses jumelles', en: 'Twin Locks' },
    { fr: 'La première écluse donne accès aux balises. La seconde relie les deux rives.', en: 'The first lock opens a path to the beacons. The second connects the two banks.' },
    '#91deff', -6.25, 16, 14, [
      pylon('west-bank', -5.3, 5.4, 4.15, .86), pylon('east-bank', 1.15, 5.4, 2.8, .86),
      pylon('divider', .35, 9.15, .6, 2.6), pylon('spillway', 4.2, 11, 1.35, 4.6),
      barrier('overflow', -6.25, 12.5, 3), pylon('levee', -4.85, 17.6, 5.4, .8),
      pylon('reservoir', 2.3, 20, 1.4, 4), barrier('dock', -5.45, 23.15, 4.5)
    ]), shutter(1, -1.15, 5.4, 2.3, .86), shutter(2, .35, 7, .6, 2.15), -4.25, 8.8),
  last_signal: switchyard(arena('last_signal',
    { fr: 'Relais en chicane', en: 'Relay Switchbacks' },
    { fr: 'Ouvre la coursive est ou passe par le nord pour libérer la traverse ouest.', en: 'Open the east gallery or approach from the north to unlock the west crossing.' },
    '#ffbe76', 6.25, 16.5, 12.5, [
      pylon('east-spine', 3.35, 4.7, .65, 3.65), pylon('east-aerial', 3.35, 10.65, .65, 3.9),
      pylon('west-spine', -3.8, 7.2, .7, 6.2), pylon('west-aerial', -6.4, 13.4, 1.15, .65),
      pylon('tower', -.9, 16.55, 5.6, .75), barrier('catwalk', -5.75, 20, 4.1),
      pylon('roof', 1.95, 20.25, .85, 4.7), pylon('signal', -4.3, 23, 2.75, .9)
    ]), shutter(1, 3.35, 8.35, .65, 2.3), shutter(2, -5.25, 13.4, 2.15, .65), -1.75, 15.35),
  infestation: switchyard(arena('infestation',
    { fr: 'Roseraie des brumes', en: 'Mist Garden' },
    { fr: 'Ouvre la serre ouest. La seconde vanne raccourcit la boucle autour du bassin est.', en: 'Open the west greenhouse. The second valve cuts across the east pond loop.' },
    '#a0ef9b', -6.25, 17.5, 14, [
      pylon('hedge', -3.8, 6.65, .65, 4.25), pylon('pond', 1.95, 9.65, 1.5, .75),
      pylon('east-root', 5.65, 9.65, .95, 4), pylon('west-root', -5.6, 13, 2.1, 2.1),
      barrier('deck', 2.65, 16, 2.25), pylon('willow', -.55, 17.4, 1.1, 3.65),
      pylon('willow-east', 3.3, 21.2, 2.5, 1.45), barrier('grove', -5.1, 22.6, 3.1)
    ]), shutter(1, -3.8, 4.55, .65, 2.1), shutter(2, 3.45, 9.65, 2.2, .75), 4.65, 8.35),
  hunt: switchyard(arena('hunt',
    { fr: 'Anneau du Champion', en: 'Champion Ring' },
    { fr: 'Ouvre le parvis pour dégager la vue au centre. La porte ouest relie la piste extérieure au cercle.', en: 'Open the forecourt for a clear view of the centre. The west door links the outer track to the ring.' },
    '#ffa2d2', 6.25, 15.5, 18.4, [
      pylon('south-west', -3.85, 6.1, 2.45, .65), pylon('south-east', 1.4, 6.1, 2.45, .65),
      pylon('west-seat', -4.5, 7.15, .8, 3.4), pylon('west-aisle', -4.5, 13.15, .8, 1.95),
      pylon('east-seat', 3.7, 8.8, .8, 4.7), barrier('north-seat', -.95, 14.1, 3.85),
      pylon('box', -5.3, 18.3, 1.5, 3.25), pylon('box-east', 3.8, 18.3, 1.5, 3.25),
      pylon('podium', -2, 23.85, 4, .95)
    ]), shutter(1, -1.4, 6.1, 2.8, .65), shutter(2, -4.5, 10.55, .8, 2.6), -2.45, 11.9)
};

export function getExtinctionArena(mode, layout = 'classic', mask = 0) {
  if (!Object.hasOwn(arenas, mode)) return EXTINCTION_ARENA;
  return layout === 'switches' ? switchyards[mode][mask & 3] : arenas[mode];
}

export function getExtinctionSwitch(state) {
  if (!state?.arena?.controls || state.phase !== 'running' || state.paused || state.hp <= 0
    || state.jumpHeight || state.jumpVelocity) return null;
  return state.arena.controls.find(item => !item.open
    && Math.hypot(item.wx - state.px, item.wy - state.py) <= EXTINCTION_SWITCH_RADIUS
    && hasExtinctionWalkPath(state, item.wx, item.wy)) || null;
}

export function openExtinctionShutter(state) {
  const item = getExtinctionSwitch(state);
  if (!item) return false;
  const { id, layout, mask } = state.arena;
  state.arena = titanTerrain(getExtinctionArena(id, layout, mask | (1 << (item.number - 1))), state.siege);
  if (state.routeChoice === item.id) {
    state.routeChoice = 'mission';
    state.guideGateId = null;
  }
  return true;
}
export const EXTINCTION_PASSAGE_RADIUS = 1.05;
export const EXTINCTION_PASSAGE_TICKS = 240;

export function getExtinctionPassage(state, margin = null) {
  if (!state?.arena?.gates || state.phase !== 'running' || state.paused || state.hp <= 0
    || state.jumpHeight || state.jumpVelocity) return null;
  const entrance = state.arena.gates.find(gate => Math.hypot(gate.wx - state.px, gate.wy - state.py) <= EXTINCTION_PASSAGE_RADIUS);
  return entrance ? getExtinctionPassagePreview(state, entrance.id, margin) : null;
}

// The map can inspect an exit from anywhere. Only getExtinctionPassage
// checks physical presence, landing and permission to cross.
export function getExtinctionPassagePreview(state, entranceId, margin = null) {
  if (state?.phase !== 'running' || state.hp <= 0 || state.arena?.gates?.length !== 2) return null;
  const index = state.arena.gates.findIndex(gate => gate.id === entranceId);
  if (index < 0) return null;
  const to = state.arena.gates[1 - index];
  const distance = p => Math.hypot(p.wx - to.wx, p.wy - to.wy);
  let risk = null;
  if (state.glitchZones?.some(rift => rift.timer > 0 && distance(rift) < rift.r)) risk = 'rift';
  else if (margin?.active && !margin.areas.some(area => distance(area) <= area.r)) risk = 'margin';
  else if (state.enemies?.some(enemy => enemy.hp > 0 && distance(enemy) < 1.25)) risk = 'hostile';
  return { to, ticks: Math.max(0, (state.gateReadyAt || 0) - state.t), risk };
}

export const extinctionExitHeading = exit => Math.atan2(-exit.wx, 9.5 - exit.wy);

// The lockout uses the same active ticks as the mission. Movement keys remain
// owned by their input sources, but entry momentum cannot push past the exit.
export function crossExtinctionPassage(state) {
  const passage = getExtinctionPassage(state);
  if (!passage || passage.ticks) return false;
  state.px = passage.to.wx;
  state.py = passage.to.wy;
  state.angle = extinctionExitHeading(passage.to);
  state.vx = 0; state.vy = 0; state.turnVel = 0;
  state.onPad = null; state.launchPad = null;
  state.gateReadyAt = state.t + EXTINCTION_PASSAGE_TICKS;
  state.crossings = (state.crossings || 0) + 1;
  if (state.guideGateId) state.guideGateId = null;
  return true;
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const inside = (box, x, y, radius = 0) => x > box.x - radius && x < box.x + box.w + radius
  && y > box.y - radius && y < box.y + box.h + radius;
const playerRadius = 0.22;
const enemyRadius = 0.16;

export function projectExtinctionPoint(entity, state) {
  const dx = entity.wx - state.px, dy = entity.wy - state.py;
  const sin = Math.sin(state.angle), cos = Math.cos(state.angle);
  const camX = dx * cos - dy * sin, camZ = dx * sin + dy * cos;
  return { camX, camZ, aim: camZ > 0 ? camX / camZ : 99, dist: Math.hypot(dx, dy) };
}

// Slab intersection works for axis-aligned paths and long displacements.
function crosses(box, ax, ay, bx, by, radius) {
  let enter = 0, leave = 1;
  const dx = bx - ax, dy = by - ay;
  if (!dx) {
    if (ax <= box.x - radius || ax >= box.x + box.w + radius) return false;
  } else {
    const a = (box.x - radius - ax) / dx, b = (box.x + box.w + radius - ax) / dx;
    enter = Math.max(enter, Math.min(a, b));
    leave = Math.min(leave, Math.max(a, b));
  }
  if (!dy) {
    if (ay <= box.y - radius || ay >= box.y + box.h + radius) return false;
  } else {
    const a = (box.y - radius - ay) / dy, b = (box.y + box.h + radius - ay) / dy;
    enter = Math.max(enter, Math.min(a, b));
    leave = Math.min(leave, Math.max(a, b));
  }
  return enter < leave;
}

export function hasExtinctionSight(state, entity, from = null) {
  return !state.arena?.obstacles.some(box => box.height > state.arena.eyeHeight
    && crosses(box, from?.wx ?? state.px, from?.wy ?? state.py, entity.wx, entity.wy, 0));
}

export function hasExtinctionWalkPath(state, x, y) {
  const arena = state.arena || EXTINCTION_ARENA;
  return x >= arena.minX && x <= arena.maxX && y >= arena.minY && y <= arena.maxY
    && !state.arena?.obstacles.some(box => box.height > (state.jumpHeight || 0)
      && crosses(box, state.px, state.py, x, y, playerRadius));
}

// Split long dashes into short steps. Slide along the open axis at a wall.
function slide(arena, x, y, dx, dy, z, radius) {
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 0.2));
  let hitX = false, hitY = false;
  for (let i = 0; i < steps; i++) {
    const nx = clamp(x + dx / steps, arena.minX, arena.maxX);
    const ny = clamp(y + dy / steps, arena.minY, arena.maxY);
    if (arena.obstacles.some(box => box.height > z && inside(box, nx, y, radius))) hitX = true;
    else x = nx;
    if (arena.obstacles.some(box => box.height > z && inside(box, x, ny, radius))) hitY = true;
    else y = ny;
  }
  return { x, y, hitX, hitY };
}

export function getExtinctionTravel(state, dx, dy) {
  if (state.arena) return slide(state.arena, state.px, state.py, dx, dy, state.jumpHeight || 0, playerRadius);
  return { x: clamp(state.px + dx, -7.5, 7.5), y: clamp(state.py + dy, -1.4, 28) };
}

function floorAt(state) {
  return state.arena.obstacles.find(box => inside(box, state.px, state.py, playerRadius))?.height || 0;
}

export function jumpExtinction(state) {
  if (!state?.arena || state.phase !== 'running' || state.paused || state.hp <= 0
    || state.jumpVelocity || (state.jumpHeight || 0) !== floorAt(state)) return false;
  state.jumpVelocity = 0.115;
  return true;
}

export function advanceExtinctionPlayer(state) {
  const arena = state.arena;
  const pad = arena?.boostPads.find(item => inside(item, state.px, state.py));
  if (!pad) state.onPad = null;
  if (pad && state.onPad !== pad.id && state.vy > 0.02 && jumpExtinction(state)) {
    state.vy = Math.max(state.vy, 0.32);
    state.launchPad = pad.id;
    state.onPad = pad.id;
  }
  if (state.jumpVelocity) {
    state.jumpHeight = (state.jumpHeight || 0) + state.jumpVelocity;
    state.jumpVelocity -= 0.0078;
  }
  const previousY = state.py;
  const move = getExtinctionTravel(state, state.vx, state.vy);
  state.px = move.x; state.py = move.y;
  if (move.hitX) state.vx = 0;
  if (move.hitY) state.vy = 0;
  if (!arena) return;
  const floor = floorAt(state);
  if ((state.jumpHeight || 0) > floor) {
    if (!state.jumpVelocity) state.jumpVelocity = -0.0078;
  } else {
    state.jumpHeight = floor;
    state.jumpVelocity = 0;
    state.launchPad = null;
  }
  if (state.launchPad) {
    const rail = arena.obstacles.find(box => box.id === state.launchPad);
    const finish = rail.y + rail.h + playerRadius;
    if (previousY < finish && state.py >= finish && state.px >= rail.x && state.px <= rail.x + rail.w) {
      const cleared = state.clearedPads;
      if (!cleared.includes(rail.id)) {
        cleared.push(rail.id);
        const complete = cleared.length === arena.boostPads.length;
        if (complete) state.armor += 25;
        state.statusText = state.lang === 'fr'
          ? (complete ? 'Circuit aérien réussi · +25 armure' : 'Circuit aérien · ' + cleared.length + '/3 franchis')
          : (complete ? 'Air circuit complete · +25 armor' : 'Air circuit · ' + cleared.length + '/3 cleared');
      }
      state.launchPad = null;
    }
  }
}

// Phase two is a single, irreversible transition. Place all three drones on
// playable ground even in the switchyard or in front of a resonance seal.
export function deployExtinctionShield(state, boss) {
  if (state?.phase !== 'running' || state.paused || state.hp <= 0 || !boss || boss.kind !== 'Champion de Trame' || boss.hp <= 0 ||
    boss.hp > boss.maxHp / 2 || boss.bossShieldTriggered || !state.enemies.includes(boss)) return false;
  boss.bossShieldTriggered = true;
  boss.shieldActive = true;
  for (const [i, offset] of [-1, 0, 1].entries()) {
    state.enemies.push(placeExtinctionEntity({
      id: 'protector-' + boss.id + '-' + i, kind: 'Drone Protecteur', color: '#71cdff',
      hp: 24, maxHp: 24, speed: .0036, dmg: 3.5, size: .6,
      wx: boss.wx + offset * 1.85, wy: boss.wy + (i === 1 ? 1.7 : -1.7), shotTimer: 0
    }, state.arena));
  }
  return true;
}

// Spawn positions and drops must stay on the playable floor even at high waves.
export function placeExtinctionEntity(entity, arena = EXTINCTION_ARENA) {
  const radius = (arena.controls || arena.district) && entity.type ? playerRadius : enemyRadius;
  return placeOnFloor(entity, arena, radius + 0.01);
}

function placeOnFloor(entity, arena, r) {
  let wx = clamp(entity.wx, arena.minX, arena.maxX);
  let wy = clamp(entity.wy, arena.minY, arena.maxY);
  // The end of a closed door can touch the jamb. Never push a spawn
  // straight into its neighbour or leave a cache inside a joined wall.
  if (arena.controls && arena.obstacles.some(box => inside(box, wx, wy, r))) {
    const edges = arena.obstacles.flatMap(box => [
      [box.x - r, wy], [box.x + box.w + r, wy], [wx, box.y - r], [wx, box.y + box.h + r]
    ]);
    const cost = ([x, y]) => Math.hypot(wx - x, wy - y);
    const [x, y] = edges.sort((a, b) => cost(a) - cost(b)).find(([x, y]) =>
      x >= arena.minX && x <= arena.maxX && y >= arena.minY && y <= arena.maxY
      && !arena.obstacles.some(box => inside(box, x, y, r)));
    return { ...entity, wx: x, wy: y };
  }
  for (const box of arena.obstacles) {
    if (!inside(box, wx, wy, r)) continue;
    const edges = [[box.x - r, wy], [box.x + box.w + r, wy], [wx, box.y - r], [wx, box.y + box.h + r]];
    const cost = ([x, y]) => Math.hypot(wx - x, wy - y);
    [wx, wy] = edges.sort((a, b) => cost(a) - cost(b))[0];
  }
  return { ...entity, wx, wy };
}

// All actors share a small visibility graph. Only a blocked pursuit needs a
// detour; the original speed, orbit, control and slowing rules remain in force.
const graphs = new WeakMap();
const walkingGraphs = new WeakMap();
function openPath(arena, ax, ay, bx, by, radius = enemyRadius) {
  return !arena.obstacles.some(box => crosses(box, ax, ay, bx, by, radius));
}
function navigationGraph(arena, radius) {
  const cache = radius === playerRadius ? walkingGraphs : graphs;
  if (cache.has(arena)) return cache.get(arena);
  const gap = radius + (radius === playerRadius ? 0.32 : 0.085);
  const nodes = [];
  for (const box of arena.obstacles) {
    for (const x of [box.x - gap, box.x + box.w + gap]) {
      for (const y of [box.y - gap, box.y + box.h + gap]) {
        nodes.push({ x: clamp(x, arena.minX, arena.maxX), y: clamp(y, arena.minY, arena.maxY), edges: [] });
      }
    }
  }
  for (const a of nodes) for (const [index, b] of nodes.entries()) {
    if (a !== b && openPath(arena, a.x, a.y, b.x, b.y, radius)) a.edges.push([index, Math.hypot(b.x - a.x, b.y - a.y)]);
  }
  cache.set(arena, nodes);
  return nodes;
}

function routeField(arena, goal, radius, links) {
  const nodes = navigationGraph(arena, radius);
  const costs = nodes.map(node => openPath(arena, node.x, node.y, goal.wx, goal.wy, radius)
    ? Math.hypot(node.x - goal.wx, node.y - goal.wy) : Infinity);
  const visited = new Set();
  while (visited.size < nodes.length) {
    let best = -1;
    for (let i = 0; i < nodes.length; i++) {
      if (!visited.has(i) && (best < 0 || costs[i] < costs[best])) best = i;
    }
    if (!Number.isFinite(costs[best])) break;
    visited.add(best);
    for (const [next, distance] of nodes[best].edges) {
      if (costs[next] <= costs[best] + distance) continue;
      costs[next] = costs[best] + distance;
      if (links) links[next] = best;
    }
  }
  return { nodes, costs };
}

// One routing field per player position, reused across all hostiles on a tick.
const routing = new WeakMap();
function pursuitCosts(state) {
  const previous = routing.get(state);
  if (previous && previous.arena === state.arena && previous.px === state.px && previous.py === state.py) return previous;
  const goal = placeExtinctionEntity({ wx: state.px, wy: state.py }, state.arena);
  const field = { ...routeField(state.arena, goal, enemyRadius), arena: state.arena, px: state.px, py: state.py };
  routing.set(state, field);
  return field;
}

// Walking guidance never assumes a jump or passage. Only the moving start
// needs a new sight check while the selected destination stays in place.
const walking = new WeakMap();
export function getExtinctionWalkingRoute(state, goal) {
  const { arena, px, py } = state;
  if (!arena || ![px, py, goal?.wx, goal?.wy].every(Number.isFinite)
    || goal.wx < arena.minX || goal.wx > arena.maxX || goal.wy < arena.minY || goal.wy > arena.maxY) return [];
  if (openPath(arena, px, py, goal.wx, goal.wy, playerRadius)) return [goal];
  let field = walking.get(state);
  if (!field || field.arena !== arena || field.wx !== goal.wx || field.wy !== goal.wy) {
    const links = [];
    field = { arena, wx: goal.wx, wy: goal.wy, links, ...routeField(arena, goal, playerRadius, links) };
    walking.set(state, field);
  }
  let first = -1, shortest = Infinity;
  for (const [i, node] of field.nodes.entries()) {
    const total = Math.hypot(px - node.x, py - node.y) + field.costs[i];
    if (total >= shortest || !openPath(arena, px, py, node.x, node.y, playerRadius)) continue;
    shortest = total;
    first = i;
  }
  if (first < 0) return [];
  const route = [];
  for (let i = first; i != null; i = field.links[i]) {
    const node = field.nodes[i];
    route.push({ wx: node.x, wy: node.y });
  }
  route.push(goal);
  return route;
}

// A moving objective may hug a wall more closely than the player can. Use
// player clearance for the underlying walk, then stop as soon as the view
// opens inside the requested radius. Never lead the player into the actor.
export function getExtinctionApproachRoute(state, target, range, { requireSight = true } = {}) {
  const goal = placeOnFloor(target, state.arena, playerRadius + 0.01);
  const walk = getExtinctionWalkingRoute(state, goal);
  let start = { wx: state.px, wy: state.py };
  for (let i = 0; i < walk.length; i++) {
    const dx = walk[i].wx - start.wx, dy = walk[i].wy - start.wy;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / .25));
    for (let j = 1; j <= steps; j++) {
      const point = { wx: start.wx + dx * j / steps, wy: start.wy + dy * j / steps };
      const gap = Math.hypot(point.wx - target.wx, point.wy - target.wy);
      if (gap <= range && (!requireSight || (gap > 0 && hasExtinctionSight(state, target, point)))) {
        return [...walk.slice(0, i), point];
      }
    }
    start = walk[i];
  }
  return [];
}

export function advanceExtinctionPursuit(state, enemy, speed, orbit) {
  const arena = state.arena;
  let dx = state.px - enemy.wx, dy = state.py - enemy.wy;
  if (arena && !openPath(arena, enemy.wx, enemy.wy, state.px, state.py)) {
    const { nodes, costs } = pursuitCosts(state);
    let best = Infinity;
    for (const [i, node] of nodes.entries()) {
      const length = Math.hypot(node.x - enemy.wx, node.y - enemy.wy);
      if (length < 0.04 || length + costs[i] >= best || !openPath(arena, enemy.wx, enemy.wy, node.x, node.y)) continue;
      best = length + costs[i]; dx = node.x - enemy.wx; dy = node.y - enemy.wy;
    }
    orbit = 0;
  }
  const distance = Math.max(0.2, Math.hypot(dx, dy));
  const vx = dx / distance * speed + orbit, vy = dy / distance * speed;
  if (!arena) return { ...enemy, wx: enemy.wx + vx, wy: enemy.wy + vy };
  const move = slide(arena, enemy.wx, enemy.wy, vx, vy, 0, enemyRadius);
  return { ...enemy, wx: move.x, wy: move.y };
}
