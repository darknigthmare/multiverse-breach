import { acceptsPad, districtFollowUp, followsRoute } from './fighterDistricts.js';
import { fighterVenue } from './fighterFields.js';
import { COMBAT_STEP_MS } from './fixedStepClock.js';
import { getUniverseStageAtmosphereDefault } from './melee/stageAtmosphereUniverseDefaults.js';

// Launch lanes are attached to the floor. Both sides can use every lane, even
// after they trade corners. The arrows indicate the only boosted directions.
export const FIGHTER_WALL = 66;
export const FIGHTER_GRAVITY = 1250;
const layouts = [
  { id: 'cross', fr: 'Ponts croisés', en: 'Crossroads', color: '#4ee8dd',
    worlds: ['Méridien Creux'],
    // Start from the outer thirds and carry speed towards the middle.
    offset: .25, inward: true, lift: 565, speed: 369 },
  { id: 'crest', fr: 'Crête', en: 'Crest', color: '#ffe391',
    worlds: ['Viridienne Ultime'],
    effects: ['vent-steam', 'foliage', 'spores', 'starfield', 'aurora', 'coffee-steam'],
    materials: ['roots', 'organic', 'moss', 'wood', 'miniature'],
    // A single central perch offers either exit.
    offset: .5, lift: 620, speed: 272 },
  { id: 'tide', fr: 'Ressac', en: 'Undertow', color: '#8cbaff',
    worlds: ['Thalassa Mnémique'],
    effects: ['cold-haze', 'gate-ripples', 'snow', 'water-ripples', 'rain'],
    materials: ['wetStone', 'glass', 'ice'],
    // Back out of close range; both strips launch away from centre.
    offset: .39, inward: false, lift: 566, speed: 258 },
  { id: 'steps', fr: 'Gradins', en: 'Terraces', color: '#ffa272',
    worlds: [],
    effects: ['dust', 'candlelight', 'desert-drift', 'embers'],
    materials: ['stone', 'dungeon', 'alchemy', 'infernal', 'ninja'],
    // The two steps sit nearer the centre than the bridges.
    offset: .33, inward: true, lift: 605, speed: 307 }
];

export function fighterArena(universe, material, width) {
  // Reuse the authored environment only for stages without a floor material.
  const effect = !material && getUniverseStageAtmosphereDefault(universe)?.effect;
  const layout = fighterVenue(universe) || layouts.find(entry => entry.worlds.includes(universe))
    || layouts.find(entry => entry.materials?.includes(material?.pattern) || entry.effects?.includes(effect)) || layouts[0];
  const span = Math.max(0, width - FIGHTER_WALL * 2);
  const half = Math.min(57, .061 * span);
  const corner = Math.min(93, .115 * span);
  const lane = (left, right, direction, lift, speed, edge = false) =>
    ({ left, right, direction, lift, speed, edge });
  const lanes = [
    lane(FIGHTER_WALL, FIGHTER_WALL + corner, 1, 594, 334, true),
    lane(width - FIGHTER_WALL - corner, width - FIGHTER_WALL, -1, 594, 334, true)
  ];
  const center = FIGHTER_WALL + layout.offset * span;
  const direction = layout.inward ? 1 : -1;
  if (layout.offset === .5) {
    lanes.push(lane(center - half * 1.5, center + half * 1.5, 0, layout.lift, layout.speed));
  } else {
    lanes.push(lane(center - half, center + half, direction, layout.lift, layout.speed),
      lane(width - center - half, width - center + half, -direction, layout.lift, layout.speed));
  }
  if (layout.relay) {
    const middle = width / 2;
    lanes.push(lane(middle - half, middle + half, 0, layout.relay.lift, layout.relay.speed));
  }
  const arena = { id: layout.id, fr: layout.fr, en: layout.en, color: layout.color, lanes };
  if (layout.field) {
    arena.field = layout.field;
    resetArenaCharges(arena);
    const interior = lanes.filter(strip => !strip.edge).sort((a, b) => a.left - b.left);
    for (const [index, strip] of interior.entries()) {
      if (arena.field.district) strip.pad = index;
      strip.reach = launchReach(strip);
    }
  }
  return arena;
}

export function fighterLane(arena, x, direction) {
  return arena.lanes.find(lane => lane.left <= x && lane.right >= x
    && (!lane.direction || lane.direction === direction));
}

export function launchFighter(fighter, arena, direction) {
  const lane = fighterLane(arena, fighter.x, direction);
  fighter.vx = direction * (lane?.speed || 246);
  fighter.vy = -(lane?.lift || 516);
  const autoBrake = fighter.leap?.autoBrake;
  fighter.leap = { boosted: Boolean(lane), braking: false };
  if (lane?.reach && arena.charges[fighter.side].cooldown === 0) {
    const center = (lane.left + lane.right) / 2;
    fighter.leap.targets = {
      short: center + direction * lane.reach.short,
      long: center + direction * lane.reach.long
    };
    if (lane.pad != null) {
      fighter.leap.pad = lane.pad;
      fighter.leap.direction = direction;
    }
    if (autoBrake) fighter.leap.autoBrake = true;
  }
}

// The landing ring uses the same semi-implicit gravity as applyPhysics. Convert
// the positive root to whole simulation steps. An impact can still interrupt it.
function landing(fighter, width, groundY) {
  const hz = 1000 / COMBAT_STEP_MS;
  const step = FIGHTER_GRAVITY / hz;
  const b = fighter.vy + step / 2;
  const ticks = Math.ceil((Math.sqrt(b * b + 2 * FIGHTER_GRAVITY * Math.max(0, groundY - fighter.y)) - b) / step);
  const projected = fighter.x + fighter.vx * ticks / hz;
  return Math.max(FIGHTER_WALL, Math.min(width - FIGHTER_WALL, projected));
}

const BRAKE_SPEED = .32;
const BRAKE_DROP = 325;

export function brakeFighter(fighter) {
  fighter.leap.braking = true;
  fighter.vx *= BRAKE_SPEED;
  fighter.vy = Math.max(fighter.vy, BRAKE_DROP);
}

// Targets are fixed to the centre of the launch pad, never the fighter. The
// short mark assumes holding down from the apex. Braking late carries past it.
function launchReach({ lift, speed }) {
  const hz = 1000 / COMBAT_STEP_MS;
  const ticks = Math.ceil(lift * hz / FIGHTER_GRAVITY);
  const height = ticks * (lift - FIGHTER_GRAVITY * (ticks + 1) / (2 * hz)) / hz;
  return {
    long: landing({ x: 0, y: 0, vx: speed, vy: -lift }, Infinity, 0),
    short: landing({ x: ticks * speed / hz, y: -height, vx: speed * BRAKE_SPEED, vy: BRAKE_DROP }, Infinity, 0)
  };
}

export function resetArenaCharges(arena) {
  if (!arena.field) return;
  const ready = () => ({ cooldown: 0, notice: 0, result: null });
  arena.charges = { player: ready(), cpu: ready() };
}

export function tickArenaCharges(arena, dt) {
  if (!arena.charges) return;
  for (const charge of Object.values(arena.charges)) {
    charge.cooldown = Math.max(0, charge.cooldown - dt);
    charge.notice = Math.max(0, charge.notice - dt);
    if (!charge.notice) charge.result = null;
    if (charge.follow) {
      charge.follow.remaining -= dt;
      if (charge.follow.remaining < 1e-8) charge.follow = null;
    }
  }
}

export function resolveArenaLanding(arena, fighter) {
  const { targets, braking } = fighter.leap;
  if (!targets) return;
  const charge = arena.charges[fighter.side];
  if (charge.cooldown > 0) return;
  const arc = braking ? 'short' : 'long';
  const { resource, amount } = arena.field[arc];
  charge.notice = 1.3;
  if (Math.abs(fighter.x - targets[arc]) > arena.field.radius) {
    charge.result = 'miss';
    return;
  }
  const district = arena.field.district;
  const linked = district && followsRoute(charge.follow, fighter.leap, arc);
  const gain = Math.max(0, Math.min(amount, 100 - fighter[resource]));
  const extra = linked ? Math.max(0, Math.min(district.reward.amount,
    100 - fighter.meter - (resource === 'meter' ? gain : 0))) : 0;
  if (!gain && !extra) {
    charge.result = 'full';
    return;
  }
  fighter[resource] += gain;
  charge.cooldown = arena.field.recharge;
  charge.result = { resource, amount: Math.ceil(gain) };
  if (district) {
    // A different valid jump starts a new pair. A miss does not spend the
    // old one. The second landing must happen before the window expires.
    charge.follow = linked ? null : districtFollowUp(district, fighter.leap, arc, charge.cooldown);
    if (linked) {
      fighter.meter += extra;
      charge.result.linked = true;
      charge.result.extra = Math.ceil(extra);
    }
  }
}

// An AI may take a launch in its path if it needs the resource and can
// land outside immediate reach. It uses the same strip and brake as P2.
export function arenaAiLaunch(arena, fighter, target) {
  if (!arena.field || arena.charges[fighter.side].cooldown > 0) return;
  const approach = Math.sign(target.x - fighter.x);
  const lane = arena.lanes.find(strip => strip.reach && strip.left <= fighter.x && strip.right >= fighter.x);
  if (!lane || Math.abs(fighter.x - (lane.left + lane.right) / 2) > arena.field.radius) return;
  const follow = arena.charges[fighter.side].follow;
  const direction = lane.direction || follow?.direction || approach;
  // Finish a reachable pair if there is room in the meter and no threat
  // at that destination. Never steer the CPU into a covered landing.
  if (follow && fighter.meter < 100) {
    for (const arc of ['long', 'short']) {
      if (!followsRoute(follow, { pad: lane.pad, direction }, arc)) continue;
      if (Math.abs(target.x - fighter.x - direction * lane.reach[arc]) >= 108)
        return { direction, brake: arc === 'short' };
    }
  }
  const defensive = fighter.guard < 55;
  if (!defensive && (fighter.meter >= 30 || direction !== approach)) return;
  const resource = defensive ? 'guard' : 'meter';
  const brake = arena.field.short.resource === resource;
  const distance = direction * lane.reach[brake ? 'short' : 'long'];
  if (Math.abs(target.x - fighter.x - distance) < 108) return;
  return { direction, brake };
}

function chevrons(ctx, x, y, direction) {
  for (const shift of [-8, 8]) {
    const tip = x + shift + direction * 5;
    ctx.beginPath();
    ctx.moveTo(tip - direction * 10, y - 8);
    ctx.lineTo(tip, y);
    ctx.lineTo(tip - direction * 10, y + 8);
    ctx.stroke();
  }
}

export function fighterBonusText(result, lang) {
  const fr = lang === 'fr';
  if (result === 'miss') return fr ? 'Hors cible' : 'Off target';
  if (result === 'full') return fr ? 'Déjà au max.' : 'Already full';
  if (!result) return '';
  const label = result.resource === 'guard' ? (fr ? 'garde' : 'guard') : (fr ? 'jauge' : 'meter');
  const base = result.amount ? '+' + result.amount + ' ' + label : '';
  if (!result.linked) return base;
  return (base ? base + ' ' : '') + '✓' +
    (result.extra ? ' +' + result.extra + (fr ? ' jauge' : ' meter') : '');
}

export function fighterFieldChoices(field, lang) {
  const short = fighterBonusText(field.short, lang);
  const long = fighterBonusText(field.long, lang);
  return lang === 'fr' ? '↓ Frein  ' + short + '     /     Saut long  ' + long
    : '↓ Brake  ' + short + '     /     Long jump  ' + long;
}

function drawInlay(ctx, field, x, y) {
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 7; col++) {
      if (field.tile[row] & (64 >> col)) ctx.fillRect(x + (col - 3) * 3 - 1.5, y + (row - 3) * 3 - 1.5, 3, 3);
    }
  }
}

// Use brackets and the projected ring, not colour alone. The two sides
// sit at different heights so both destinations survive a simultaneous jump.
function drawArenaTarget(ctx, actor, field, x, y, accent) {
  const aim = actor.leap.targets[actor.leap.braking ? 'short' : 'long'];
  const radius = field.radius;
  const good = Math.abs(x - aim) <= radius;
  const base = y - (actor.side === 'player' ? 25 : 37);
  ctx.beginPath();
  ctx.moveTo(aim - radius, base - 7);
  ctx.lineTo(aim - radius, base);
  ctx.lineTo(aim + radius, base);
  ctx.lineTo(aim + radius, base - 7);
  ctx.strokeStyle = '#031021';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  if (good) {
    ctx.fillStyle = accent;
    ctx.fillRect(x - 4, base - 8, 8, 8);
  }
}

// The survey line is below the playable plane. Its five diamonds use
// the same horizontal order and relief as the street route.
function drawSurvey(ctx, arena, width, y) {
  const { points } = arena.field.district;
  ctx.beginPath();
  const pin = ([x, height]) => [width * .11 + x * width * .78 / 1920, y + 46 + height * .028];
  for (const [i, point] of points.entries()) {
    if (i) ctx.lineTo(...pin(point));
    else ctx.moveTo(...pin(point));
  }
  ctx.strokeStyle = '#061124';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.strokeStyle = arena.color;
  ctx.lineWidth = 2;
  ctx.stroke();
  for (const point of points) {
    const [x, h] = pin(point);
    ctx.save();
    ctx.translate(x, h);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#061124';
    ctx.fillRect(-6, -6, 12, 12);
    ctx.fillStyle = arena.color;
    ctx.fillRect(-4, -4, 8, 8);
    ctx.restore();
  }
}

function drawRelayMarks(ctx, arena, lane, x, y, occupied) {
  const accent = occupied ? '#081827' : arena.color;
  ctx.fillStyle = accent;
  ctx.font = '900 17px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String.fromCharCode(65 + lane.pad), x, y + 22);
  for (const [side, dx, number, tint] of [['player', -1, 1, '#62fff1'], ['cpu', 1, 2, '#ff9866']]) {
    const { follow, cooldown } = arena.charges[side];
    if (!follow || cooldown > 0 || !acceptsPad(follow, lane.pad, lane.direction)) continue;
    // Notches are on opposite ends, with the team number inside the tab.
    const tip = x + dx * (lane.right - lane.left) / 2;
    ctx.fillStyle = tint;
    ctx.fillRect(tip - 9, y - 10, 18, 19);
    ctx.fillStyle = '#081827';
    ctx.font = '900 14px system-ui, sans-serif';
    ctx.fillText(number, tip, y + 5);
  }
}

export function drawFighterArena(ctx, arena, fighters, width, groundY) {
  const y = groundY + 13;
  ctx.save();
  if (arena.field?.district) drawSurvey(ctx, arena, width, y);
  for (const lane of arena.lanes) {
    const x = (lane.left + lane.right) / 2;
    const occupied = fighters.some(actor => actor && actor.currentHp > 0 && actor.y >= groundY - 2
      && actor.x >= lane.left && actor.x <= lane.right);
    const accent = lane.edge ? '#e9cf90' : arena.color;
    ctx.fillStyle = occupied ? accent : '#081827';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lane.left, y);
    ctx.lineTo(lane.right, y);
    ctx.lineTo(lane.right + 8, y + 32);
    ctx.lineTo(lane.left - 8, y + 32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.fillRect(lane.left, y - 5, lane.right - lane.left, 3);
    ctx.strokeStyle = occupied ? '#081827' : accent;
    ctx.lineWidth = 5;
    const inlay = arena.field && !lane.edge;
    if (lane.pad != null) {
      drawRelayMarks(ctx, arena, lane, x, y, occupied);
      // A two-way relay has arrows on both sides instead of an emblem.
      if (lane.direction) {
        ctx.fillStyle = occupied ? '#081827' : accent;
        drawInlay(ctx, arena.field, x - lane.direction * 28, y + 16);
      }
    } else if (inlay) {
      ctx.fillStyle = ctx.strokeStyle;
      drawInlay(ctx, arena.field, x - lane.direction * 19, y + 16);
    }
    if (lane.direction) chevrons(ctx, x + (inlay ? lane.direction * (lane.pad == null ? 17 : 28) : 0), y + 16, lane.direction);
    else {
      chevrons(ctx, x - 30, y + 16, -1);
      chevrons(ctx, x + 30, y + 16, 1);
    }
  }
  for (const actor of fighters) {
    if (!actor?.leap) continue;
    const x = landing(actor, width, groundY);
    const accent = actor.side === 'player' ? '#62fff1' : '#ff9866';
    if (actor.leap.targets) drawArenaTarget(ctx, actor, arena.field, x, y, accent);
    ctx.fillStyle = '#031021';
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(x, y - 10, actor.leap.boosted ? 30 : 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.fillRect(x - 3, y - 14, 6, 8);
  }
  ctx.restore();
}
