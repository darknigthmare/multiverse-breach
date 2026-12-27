import { damageTitanStructure } from './extinctionTitans.js';
import { hasExtinctionSight } from './extinctionArena.js';
import { intersectExtinctionBox } from './extinctionPerspective.js';

// The interior plan supplies the local rule. The facing of a surviving
// anchor, not the name of the world or a random seed, fixes the attack axis.
function pattern(fr, en, cueFr, cueEn, size, charge, damage, color, forward, sidestep) {
  return { fr, en, cueFr, cueEn, size, charge, damage, color, forward, sidestep, range: 24, shape: 'district' };
}
export const DISTRICT_STRIKES = Object.freeze({
  signal: pattern('Écho', 'Echo', 'DÉCALE', 'STRAFE', .55, 96, 9, '#6df9ff', .7, .021),
  defense: pattern('Bastion', 'Bastion', 'SORS', 'GET OUT', 2, 114, 12, '#ffc986', .45, .012),
  freight: pattern('Convoi', 'Convoy', 'TRAVERSE', 'CROSS', 1.07, 103, 11, '#ffd37e', 1.14, 0),
  outage: pattern('Arc', 'Arc', 'DIAGONALE', 'DIAGONAL', .66, 83, 9, '#f0aaff', 1.28, .011),
  stealth: pattern('Angle mort', 'Blind spot', 'AVANCE', 'ADVANCE', 1.24, 76, 8, '#b7caff', .42, .036),
  surge: pattern('Ressac', 'Backwash', 'SAUTE', 'JUMP', .91, 94, 10, '#63eaff', .87, .025),
  duel: pattern('Estoc', 'Thrust', 'DÉCALE', 'STRAFE', .74, 69, 10, '#ff8882', 1.47, 0),
  ascent: pattern('Faille', 'Rift', 'SAUTE', 'JUMP', 3.2, 106, 11, '#aaffbe', .64, .014),
  glide: pattern('Sillage', 'Wake', 'RECULE', 'BACK UP', 1.18, 87, 9, '#b7ff75', .91, .033)
});

export const ANCHOR_HP = 56;
const WINDOW = 15 * 60;
const live = s => s?.phase === 'running' && !s.paused && s.hp > 0 && s.assault;
const sideName = (node, fr) => node.side < 0 ? (fr ? 'O' : 'W') : 'E';
const sideId = id => id === 'echo-west' ? -1 : id === 'echo-east' ? 1 : 0;

export function startExtinctionBreach(state) {
  const { arena } = state;
  if (!state.assault || state.breach || arena?.layout !== 'resonance' || !DISTRICT_STRIKES[arena.localMode]) return false;
  const nodes = [];
  const obstacles = arena.obstacles.map(box => {
    const side = sideId(box.id);
    if (!side) return box;
    const circle = arena.circles.find(c => Math.sign(c.wx) === side);
    const node = { id: box.id, side, effect: circle.effect, hp: ANCHOR_HP,
      wx: box.x + box.w / 2, wy: box.y + box.h / 2, height: box.height, taken: false };
    nodes.push(node);
    // Keep HP outside shared geometry. Only a collapse invalidates the render
    // and path caches. Neither the source arena nor another run is changed.
    return { ...box, anchor: true };
  });
  if (nodes.length !== 2) return false;
  state.breach = { mode: arena.localMode, nodes, recovered: 0, last: -1, deadline: 0, bonus: false };
  state.arena = { ...arena, obstacles };
  return true;
}

export function activeExtinctionAnchor(state) {
  const b = state.breach;
  if (!b || b.recovered) return null;
  const live = b.nodes.filter(n => n.hp > 0);
  if (!live.length) return null;
  return live[(state.assault.bossTurn >> 1) % live.length];
}

// Local attacks alternate with the four forms' own opening/rupture moves.
// All geometry is frozen on announcement and shared with the floor renderer.
export function districtStrikeZones(state, p, spec) {
  const node = activeExtinctionAnchor(state);
  if (!node) return null;
  p.anchor = node.id;
  const { x, y, dx, dy } = p;
  const r = spec.size;
  const length = Math.max(.001, Math.hypot(x - node.wx, y - node.wy));
  const ax = (x - node.wx) / length, ay = (y - node.wy) / length;
  const disc = (x, y, inner = 0) => ({ kind: 'disc', x, y, r, inner });
  const lane = (x, y, dx, dy, span = 8) =>
    ({ kind: 'lane', x: x - dx * span, y: y - dy * span, dx, dy, r, length: 2 * span });
  const cx = state.arena.circles.find(c => Math.sign(c.wx) === node.side);
  switch (p.key) {
    case 'signal':
      return [lane(x, y, dx, dy), lane(x + dy * node.side * 2.4, y - dx * node.side * 2.4, dx, dy)];
    case 'defense':
      return [disc(x, y), disc(cx.wx, cx.wy, .94)];
    case 'freight':
      return [lane(x, y, 0, 1, 13)];
    case 'outage':
      return [lane(x, y, 1, 0), lane(x, y, 0, 1)];
    case 'stealth':
      return [disc(x, y), disc(x + dx * 1.95, y + dy * 1.95)];
    case 'surge':
      p.jumpable = true;
      return [lane(x, y, 1, 0, 14), lane(x, y + 2.7 * node.side, 1, 0, 14)];
    case 'duel':
      return [lane(x, y, ax || ay ? ax : dx, ax || ay ? ay : dy, 12)];
    case 'ascent':
      p.jumpable = true;
      return [disc(x, y)];
    case 'glide':
      return [-2, 0, 2].map(i => disc(x + dy * i, y - dx * i));
    default: return null;
  }
}

// A wall in front of an anchor wins, even when a fast projectile crosses both
// in the same step. Low anchors are targetable from the ground, clearable by
// jumping. A high cover or a locked seal never receives destructible damage.
export function traceExtinctionAnchor(state, x, y, dx, dy, airborne = state.jumpHeight > 0) {
  if ((!state.breach && !state.siege) || !(dx || dy)) return null;
  let nearest = Infinity, node = null;
  const hit = {};
  for (const box of state.arena.obstacles) {
    if (box.height <= state.arena.eyeHeight && (!(box.anchor || box.prism) || airborne)) continue;
    if (!intersectExtinctionBox(box, x, y, dx, dy, hit) || hit.entry < 0 || hit.entry > 1 || hit.entry >= nearest) continue;
    nearest = hit.entry;
    node = box.prism ? state.siege?.nodes.find(n => n.id === box.id)
      : box.anchor ? state.breach?.nodes.find(n => n.id === box.id) : null;
  }
  return node ? { node, t: nearest, wx: x + dx * nearest, wy: y + dy * nearest } : null;
}

function interrupt(state, node) {
  const a = state.assault;
  if (a.pending?.anchor && (!node || a.pending.anchor === node.id)) {
    a.interrupts++;
    a.pending = null;
    a.next = state.t + 54;
  }
}

export function damageExtinctionAnchor(state, node, damage) {
  if (node?.prism) return damageTitanStructure(state, node, damage);
  if (!live(state) || !state.breach?.nodes.includes(node) || node.hp <= 0 || !Number.isFinite(damage) || damage <= 0) return 0;
  const dealt = Math.min(node.hp, Math.max(1, Math.round(damage)));
  node.hp -= dealt;
  node.hit = state.t;
  state.hitMarkerTimer = 5;
  if (!node.hp) {
    node.brokenAt = state.t;
    interrupt(state, node);
    state.arena = { ...state.arena, obstacles: state.arena.obstacles.filter(box => box.id !== node.id) };
    state.statusText = state.lang === 'en' ? 'Anchor shattered · walk over the core.' : 'Ancre brisée · passe sur le cœur.';
  }
  return dealt;
}

export function slamExtinctionAnchors(state) {
  for (const n of [...(state.breach?.nodes || []), ...(state.siege?.nodes || [])]) {
    if (!n.hp) continue;
    const dx = n.wx - state.px, dy = n.wy - state.py;
    if (Math.hypot(dx, dy) <= 3 && traceExtinctionAnchor(state, state.px, state.py, dx, dy, false)?.node === n) {
      damageExtinctionAnchor(state, n, n.maxHp || ANCHOR_HP);
    }
  }
}

const rewards = {
  current: ['Sprint 5 s', 'Sprint 5s'],
  haven: ['Armure +15', 'Armor +15'],
  chorus: ['Ultime +30', 'Ultimate +30'],
  gate: ['Scan 3 s', 'Scan 3s']
};

function collect(state, node) {
  const b = state.breach;
  node.taken = true;
  b.recovered++;
  if (b.recovered === 1) {
    b.deadline = state.t + WINDOW;
    state.assault.bossTurn = 0;
    interrupt(state);
  } else if (state.t <= b.deadline) {
    b.bonus = true;
    state.armor = (state.armor || 0) + 20;
  }
  if (node.effect === 'current') state.sprintUntil = Math.max(state.t, state.sprintUntil || 0) + 300;
  if (node.effect === 'haven') state.armor = (state.armor || 0) + 15;
  if (node.effect === 'chorus' && state.protocols) state.protocols.charge = Math.min(100, state.protocols.charge + 30);
  if (node.effect === 'gate') state.scan = (state.scan || 0) + 180;
  const fr = state.lang !== 'en';
  state.statusText = rewards[node.effect][fr ? 0 : 1] + (b.bonus ? (fr ? ' · Armure +20' : ' · Armor +20') : '');
}

export function tickExtinctionBreach(state) {
  const b = state.breach;
  if (!b || !live(state) || state.t <= b.last) return;
  b.last = state.t;
  if (state.jumpHeight || state.jumpVelocity) return;
  for (const node of b.nodes) {
    if (!node.hp && !node.taken && Math.hypot(node.wx - state.px, node.wy - state.py) <= .96 &&
        hasExtinctionSight(state, node)) collect(state, node);
  }
}

export function extinctionBreachBrief(arena, lang) {
  const spec = DISTRICT_STRIKES[arena?.localMode];
  if (!spec) return '';
  const fr = lang === 'fr';
  return spec[lang] + ' · ' + (fr ? spec.cueFr : spec.cueEn) + ' · ' + (fr
    ? 'Les deux ancres orange alimentent cette attaque. Tire ou frappe le sol à proximité. Passe à pied sur le cœur libéré pour couper l’attaque. Deux cœurs en 15 s donnent 20 points d’armure en plus.'
    : 'Two orange anchors power this attack. Shoot or slam nearby. Walk over a released core to disable the attack. Collect both within 15s for 20 extra armor.');
}

export function extinctionBreachObjective(state, lang) {
  const b = state.breach;
  if (!b) return '';
  const fr = lang === 'fr';
  if (b.recovered === 2) return (fr ? 'Cœurs 2/2 · attaque coupée' : 'Cores 2/2 · attack disabled') + (b.bonus ? ' · +20' : '');
  const due = b.deadline - state.t;
  const active = b.nodes.filter(n => !n.taken);
  const target = active.find(n => !n.hp) || active.find(n => n.id === state.assault.pending?.anchor)
    || active.find(n => n.hp < ANCHOR_HP) || active[0];
  const distance = Math.ceil(Math.hypot(state.px - target.wx, state.py - target.wy));
  const where = sideName(target, fr) + ' ' + distance + ' m';
  const prefix = b.recovered === 1 ? (due > 0 ? '+20 · ' + Math.ceil(due / 60) + ' s' : '1/2') : DISTRICT_STRIKES[b.mode][lang];
  const action = !target.hp ? (fr ? 'Cœur ' : 'Core ') + where : (fr ? 'Tire ' : 'Shoot ') +
    (active.every(n => n.hp === ANCHOR_HP) && active.length === 2 && !state.assault.pending?.anchor
      ? (fr ? '◇ O ou E' : '◇ W or E') : '◇ ' + where + ' · ' + target.hp);
  return prefix + ' · ' + action;
}
