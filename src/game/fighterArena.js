import { COMBAT_STEP_MS } from './fixedStepClock.js';
import { getUniverseStageAtmosphereDefault } from './melee/stageAtmosphereUniverseDefaults.js';

// Launch lanes are attached to the floor. Both sides can use every lane, even
// after they trade corners. The arrows indicate the only boosted directions.
export const FIGHTER_WALL = 66;
export const FIGHTER_GRAVITY = 1250;
const layouts = [
  { id: 'cross', fr: 'Ponts croisés', en: 'Crossroads', color: '#4ee8dd',
    worlds: ['Aevum Fracture', 'Neon Requiem', 'Meridian Clockwork', 'Méridien Creux', 'Helios 56'],
    // Start from the outer thirds and carry speed towards the middle.
    offset: .25, inward: true, lift: 565, speed: 369 },
  { id: 'nexus-relay', fr: 'Relais A.R.C.A.', en: 'A.R.C.A. relay', color: '#56f7dc',
    worlds: ['Nexus de Convergence'],
    // An unbraked approach from either side connects to the central relay.
    offset: .22, inward: true, lift: 554, speed: 264,
    relay: { lift: 600, speed: 329 } },
  { id: 'ilyr-resonance', fr: 'Voies de résonance', en: 'Resonance lanes', color: '#c77dff',
    worlds: ['Ilyr Concordat'],
    // Five stations. Leave the rostrum via a high arc, then use a low
    // return arc from the outer stations to re-enter from either flank.
    offset: .28, inward: true, lift: 530, speed: 412,
    relay: { lift: 648, speed: 180 } },
  { id: 'crest', fr: 'Crête', en: 'Crest', color: '#ffe391',
    worlds: ['The Aether Crown', 'Iron Tempest', 'Mandate of Nine Heavens', 'Aetherion: Seven Laws of Magic', 'Mythos Primordia', 'Viridienne Ultime'],
    effects: ['vent-steam', 'foliage', 'spores', 'starfield', 'aurora', 'coffee-steam'],
    materials: ['roots', 'organic', 'moss', 'wood', 'miniature'],
    // A single central perch offers either exit.
    offset: .5, lift: 620, speed: 272 },
  { id: 'tide', fr: 'Ressac', en: 'Undertow', color: '#8cbaff',
    worlds: ['The Crownless Sea', 'The Drowned Testament', 'Thalassa Mnémique', 'Aegea: War of the Moirai', 'Nine Realms: Last Twilight'],
    effects: ['cold-haze', 'gate-ripples', 'snow', 'water-ripples', 'rain'],
    materials: ['wetStone', 'glass', 'ice'],
    // Back out of close range; both strips launch away from centre.
    offset: .39, inward: false, lift: 566, speed: 258 },
  { id: 'steps', fr: 'Gradins', en: 'Terraces', color: '#ffa272',
    worlds: ['Kemet: The Devoured Sun', 'Imperium Aeternum', 'Tawantinsuyu: The Split Sun', 'Yomi no Kage', 'Infernum: Nine Pits', 'Valedor: The Shattered Crown'],
    effects: ['dust', 'candlelight', 'desert-drift', 'embers'],
    materials: ['stone', 'dungeon', 'alchemy', 'infernal', 'ninja'],
    // The two steps sit nearer the centre than the bridges.
    offset: .33, inward: true, lift: 605, speed: 307 }
];

export function fighterArena(universe, material, width) {
  // Reuse the authored environment only for stages without a floor material.
  const effect = !material && getUniverseStageAtmosphereDefault(universe)?.effect;
  const layout = layouts.find(entry => entry.worlds.includes(universe))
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
  return { id: layout.id, fr: layout.fr, en: layout.en, color: layout.color, lanes };
}

export function fighterLane(arena, x, direction) {
  return arena.lanes.find(lane => lane.left <= x && lane.right >= x
    && (!lane.direction || lane.direction === direction));
}

export function launchFighter(fighter, arena, direction) {
  const lane = fighterLane(arena, fighter.x, direction);
  fighter.vx = direction * (lane?.speed || 246);
  fighter.vy = -(lane?.lift || 516);
  fighter.leap = { boosted: Boolean(lane), braking: false };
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

export function drawFighterArena(ctx, arena, fighters, width, groundY) {
  const y = groundY + 13;
  ctx.save();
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
    if (lane.direction) chevrons(ctx, x, y + 16, lane.direction);
    else {
      chevrons(ctx, x - 30, y + 16, -1);
      chevrons(ctx, x + 30, y + 16, 1);
    }
  }
  for (const actor of fighters) {
    if (!actor?.leap) continue;
    const x = landing(actor, width, groundY);
    const accent = actor.side === 'player' ? '#62fff1' : '#ff9866';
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
