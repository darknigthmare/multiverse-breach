/** World units shared by movement, jump physics and the perspective renderer.
 * Rectangles use their minimum X/Y corner; Z is height above the floor. */
const barrier = (id, x, y, w) => ({ id, x, y, w, h: 0.64, height: 0.45, kind: 'barrier', color: '#e6a247' });
const pylon = (id, x, y) => ({ id, x, y, w: 1.15, h: 1.35, height: 2.8, kind: 'pylon', color: '#485787' });
const pad = (id, x, y) => ({ id, x, y, w: 1.8, h: 1.1 });

export const EXTINCTION_ARENA = {
  minX: -7.5, maxX: 7.5, minY: -1.4, maxY: 28, eyeHeight: 1.55,
  obstacles: [
    barrier('west', -5.8, 3.1, 2.75), barrier('east', 3.05, 3.1, 2.75),
    pylon('west-gallery', -6.7, 7.2), pylon('east-gallery', 5.55, 7.2),
    barrier('bridge', -2.1, 12.5, 4.2),
    pylon('west-spire', -3.25, 15.8), pylon('east-spire', 2.1, 15.8),
    barrier('terrace', -1.6, 19.3, 3.2),
    pylon('west-arch', -5.4, 23.2), pylon('east-arch', 4.25, 23.2)
  ],
  boostPads: [pad('west', -5.3, 0.65), pad('east', 3.5, 0.65), pad('bridge', -0.9, 10.15)]
};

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

// Spawn positions and drops must stay on the playable floor even at high waves.
export function placeExtinctionEntity(entity, arena = EXTINCTION_ARENA) {
  const r = enemyRadius + 0.01;
  let wx = clamp(entity.wx, arena.minX, arena.maxX);
  let wy = clamp(entity.wy, arena.minY, arena.maxY);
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
function openPath(arena, ax, ay, bx, by) {
  return !arena.obstacles.some(box => crosses(box, ax, ay, bx, by, enemyRadius));
}
function navigationGraph(arena) {
  if (graphs.has(arena)) return graphs.get(arena);
  const gap = enemyRadius + 0.085;
  const nodes = [];
  for (const box of arena.obstacles) {
    for (const x of [box.x - gap, box.x + box.w + gap]) {
      for (const y of [box.y - gap, box.y + box.h + gap]) nodes.push({ x, y, edges: [] });
    }
  }
  for (const a of nodes) for (const [index, b] of nodes.entries()) {
    if (a !== b && openPath(arena, a.x, a.y, b.x, b.y)) a.edges.push([index, Math.hypot(b.x - a.x, b.y - a.y)]);
  }
  graphs.set(arena, nodes);
  return nodes;
}

// One routing field per player position, reused across all hostiles on a tick.
const routing = new WeakMap();
function pursuitCosts(state) {
  const previous = routing.get(state);
  if (previous && previous.px === state.px && previous.py === state.py) return previous;
  const nodes = navigationGraph(state.arena);
  const goal = placeExtinctionEntity({ wx: state.px, wy: state.py }, state.arena);
  const costs = nodes.map(node => openPath(state.arena, node.x, node.y, goal.wx, goal.wy)
    ? Math.hypot(node.x - goal.wx, node.y - goal.wy) : Infinity);
  const visited = new Set();
  while (visited.size < nodes.length) {
    let best = -1;
    for (let i = 0; i < nodes.length; i++) {
      if (!visited.has(i) && (best < 0 || costs[i] < costs[best])) best = i;
    }
    visited.add(best);
    for (const [next, distance] of nodes[best].edges) costs[next] = Math.min(costs[next], costs[best] + distance);
  }
  const field = { nodes, costs, px: state.px, py: state.py };
  routing.set(state, field);
  return field;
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
