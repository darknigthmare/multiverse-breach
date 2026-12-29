// Authored development courses. Geometry is deliberately independent of the
// canonical layouts and of production rewards, saves and encounter engines.
export const STEP = 1 / 60;
export const FLOOR_Y = 389;
const floor = (x, width) => ({ x, y: FLOOR_Y, width, height: 190, role: 'floor' });
const block = (x, y, width, height, role = 'platform') => ({ x, y, width, height, role });

export const SCENES = Object.freeze([
  {
    id: 'final-fantasy-vii', title: 'Infrastructure Mako', universe: 'Final Fantasy VII',
    continuity: 'Original de 1997', actor: 'Cloud · ancien atlas du projet',
    accent: '#a4e7a5', base: '#303b32', trim: '#96a48c', width: 2560,
    route: 'Deux brèches, une passerelle haute et un accès industriel.',
    points: [280, 1200, 2190],
    solids: [floor(0, 650), floor(790, 710), floor(1660, 900),
      block(410, 335, 130, 54), block(535, 286, 145, 22),
      block(1070, 225, 190, 22, 'ceiling'), block(1890, 337, 100, 52)],
  },
  {
    id: 'crash-bandicoot', title: 'Sentier volcanique', universe: 'Crash Bandicoot 4',
    continuity: 'It’s About Time · 2020', actor: 'Crash · ancien atlas du projet',
    accent: '#ffc36c', base: '#593b2a', trim: '#c78445', width: 2680,
    route: 'Trois coupures du sentier sec et deux paliers de basalte.',
    points: [400, 1560, 2340],
    solids: [floor(0, 560), floor(680, 610), floor(1450, 590), floor(2180, 500),
      block(860, 346, 140, 43), block(1015, 304, 155, 20),
      block(1700, 224, 150, 22, 'ceiling')],
  },
  {
    id: 'spyro', title: 'Terrasses suspendues', universe: 'Spyro Reignited',
    continuity: 'Trilogy · 2018', actor: 'Spyro · ancien atlas du projet',
    accent: '#d8aaff', base: '#866890', trim: '#e5c7a1', width: 2780,
    route: 'Quatre terrasses séparées, un balcon et des arches ouvertes.',
    points: [450, 1850, 2510],
    solids: [floor(0, 620), floor(790, 650), floor(1610, 570), floor(2340, 440),
      block(1000, 334, 165, 55), block(1160, 281, 145, 22),
      block(1820, 219, 170, 22, 'ceiling')],
  },
  {
    id: 'portal', title: 'Salle Aperture', universe: 'Portal 2',
    continuity: 'Valve · 2011', actor: 'Chell · pose et marche en revue',
    accent: '#8de8ef', base: '#64787d', trim: '#ced9d7', width: 2420,
    route: 'Deux fosses, un palier mécanique et un cadre de sortie circulaire.',
    points: [330, 1400, 2110],
    solids: [floor(0, 800), floor(930, 630), floor(1680, 740),
      block(510, 338, 130, 51), block(1100, 232, 210, 24, 'ceiling'),
      block(1840, 338, 100, 51)],
  },
]);

export function createScene(id = SCENES[0].id) {
  const definition = SCENES.find(scene => scene.id === id) || SCENES[0];
  const quadruped = definition.id === 'spyro';
  return {
    definition, player: { x: 90, y: FLOOR_Y, vx: 0, vy: 0, width: quadruped ? 44 : 26,
      height: 70, facing: 1, grounded: true },
    visited: new Set(), checkpoint: 90, respawns: 0, complete: false,
    tick: 0, coyote: 0.09, buffer: 0, jumpHeld: false,
    progressPercent: Math.floor(90 / (definition.width - 100) * 100),
    contacts: { floor: 0, wall: 0, ceiling: 0 }, cameraX: 0,
  };
}

const overlap = (left, right, start, end) => right > start + 0.001 && left < end - 0.001;
const approach = (value, target, amount) => value < target ? Math.min(value + amount, target) : Math.max(value - amount, target);

export function respawnScene(state) {
  const p = state.player;
  Object.assign(p, { x: state.checkpoint, y: FLOOR_Y, vx: 0, vy: 0, grounded: true });
  state.respawns++;
  state.buffer = 0;
  state.coyote = 0.09;
  state.jumpHeld = false;
}

export function stepScene(state, controls = {}) {
  if (state.complete) return [];
  const events = [];
  const p = state.player;
  state.tick++;
  const jumpPressed = Boolean(controls.jump) && !state.jumpHeld;
  state.jumpHeld = Boolean(controls.jump);
  state.buffer = jumpPressed ? 0.12 : Math.max(0, state.buffer - STEP);
  state.coyote = p.grounded ? 0.09 : Math.max(0, state.coyote - STEP);
  if (state.buffer > 0 && state.coyote > 0) {
    p.vy = -590;
    p.grounded = false;
    state.buffer = 0;
    state.coyote = 0;
    events.push('jump');
  }
  if (!controls.jump && p.vy < -310) p.vy = -310;
  const direction = Number(Boolean(controls.right)) - Number(Boolean(controls.left));
  const maximum = state.definition.id === 'spyro' ? 250 : 245;
  p.vx = approach(p.vx, direction * maximum, (direction ? 2300 : 3200) * STEP);
  if (direction) p.facing = direction;
  const half = p.width / 2;
  const oldX = p.x;
  p.x += p.vx * STEP;
  for (const solid of state.definition.solids) {
    if (!overlap(p.y - p.height, p.y, solid.y, solid.y + solid.height)) continue;
    if (p.vx > 0 && oldX + half <= solid.x + 0.01 && p.x + half > solid.x) {
      p.x = solid.x - half; p.vx = 0; state.contacts.wall++;
    } else if (p.vx < 0 && oldX - half >= solid.x + solid.width - 0.01 && p.x - half < solid.x + solid.width) {
      p.x = solid.x + solid.width + half; p.vx = 0; state.contacts.wall++;
    }
  }
  p.x = Math.max(half, Math.min(state.definition.width - half, p.x));
  const previousY = p.y;
  p.vy = Math.min(960, p.vy + 1550 * STEP);
  p.y += p.vy * STEP;
  p.grounded = false;
  const solids = state.definition.solids;
  if (p.vy >= 0) {
    let surface = Infinity;
    for (const solid of solids) {
      if (overlap(p.x - half, p.x + half, solid.x, solid.x + solid.width)
        && previousY <= solid.y + 0.01 && p.y >= solid.y) surface = Math.min(surface, solid.y);
    }
    if (surface < Infinity) {
      p.y = surface; p.vy = 0; p.grounded = true; state.contacts.floor++;
    }
  } else {
    let underside = -Infinity;
    for (const solid of solids) {
      const bottom = solid.y + solid.height;
      if (overlap(p.x - half, p.x + half, solid.x, solid.x + solid.width)
        && previousY - p.height >= bottom - 0.01 && p.y - p.height <= bottom) underside = Math.max(underside, bottom);
    }
    if (underside > -Infinity) {
      p.y = underside + p.height; p.vy = 0; state.contacts.ceiling++; events.push('ceiling');
    }
  }
  if (p.y > 690) { respawnScene(state); events.push('respawn'); }
  for (let index = 0; index < state.definition.points.length; index++) {
    const x = state.definition.points[index];
    if (!state.visited.has(index) && Math.abs(p.x - x) < 38 && Math.abs(p.y - FLOOR_Y) < 14) {
      state.visited.add(index); state.checkpoint = x; events.push('checkpoint');
    }
  }
  if (state.visited.size === 3 && p.x > state.definition.width - 100 && Math.abs(p.y - FLOOR_Y) < 18) {
    state.complete = true; p.vx = 0; p.vy = 0; events.push('complete');
  }
  const progress = Math.floor(Math.min(100, p.x / (state.definition.width - 100) * 100));
  if (progress !== state.progressPercent) { state.progressPercent = progress; events.push('progress'); }
  return events;
}

export function updateCamera(state, viewWidth, immediate = false) {
  const limit = Math.max(0, state.definition.width - viewWidth);
  const target = Math.max(0, Math.min(limit, state.player.x - viewWidth * 0.38));
  state.cameraX = immediate ? target : Math.max(0, Math.min(limit, state.cameraX + (target - state.cameraX) * 0.12));
  return state.cameraX;
}

export function sceneSnapshot(state) {
  return { id: state.definition.id, player: { ...state.player }, visited: [...state.visited],
    checkpoint: state.checkpoint, respawns: state.respawns, complete: state.complete,
    coyoteRemaining: state.coyote,
    tick: state.tick, cameraX: state.cameraX, width: state.definition.width, contacts: { ...state.contacts } };
}
