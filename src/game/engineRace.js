import { startingRivals } from './kart/kartStartingGrid.js';
import { racePanorama,projectPanorama } from './kart/kartPanorama.js';
import { makeCrossingDriver } from './kart/kartDriverPalette.js';
import { makePassages, crossPassage, drawPassage, passageHint } from './kart/kartPassages.js';
import { hazardOffset, rivalItem, rivalPlan } from './kart/kartRivals.js';
import { crossGlassLane,drawGlassLane,glassPaths } from './glassChallenges.js';
import { raceKartFrame } from './kart/kartProjection.js';
import { paletteSpriteImage } from './spritePalette.js';
import { formatRaceObjective, raceObjectiveLabel } from './scenePresentation.js';
import { getKartForHero, getKartDriverFrame } from './kart/kartRoster.js';
import { applyKartLivery, getKartRelativeDirection, recolorKartAtlas } from './kart/kartLivery.js';
import { getKartDriverBustBounds, getKartDriver2DPlacement } from './kart/kartDriver2D.js';
import { getKartUniverseTracks, getKartTrackEnvironment, kartRoadWidth } from './kart/kartTracks.js';
import { RALLY_TERRAIN, createKartRally, crossRallyFork, rallyBonusLane, rallyLift, rallySurface } from './kart/kartRally.js';
import { KART_JUMP_SECONDS, kartJumpHeight } from './kart/kart3DMath.js';
import { buildRouteChoices, buildRouteTurns, crossedChoice, drawRoutePad, drawRouteSign, routeLinkTarget, routeLights } from './kart/kartRoute.js';
import { createRaceGamepadState } from './raceSessionControls.js';
import { KartTimeTrial } from './kart/kartTimeTrial.js';
import { KART_MODEL_SCALE } from './kart/kartModel.js';
import { drawObjectivePin, drawObjectiveReadout, kartObjectiveGuide } from './kart/kartObjectiveGuide.js';

const MIRELLE_KART_BASE = '/sprites/generated/heroes/nexus-de-convergence/arca-mirelle-complete';

export const RACE_ASSETS = {
  kartDirections: `${MIRELLE_KART_BASE}/arca-mirelle-kart-directions.png`,
  kartActions: `${MIRELLE_KART_BASE}/arca-mirelle-kart-actions.png`,
  kartItems: `${MIRELLE_KART_BASE}/arca-mirelle-kart-items.png`,
  hudIcons: `${MIRELLE_KART_BASE}/arca-mirelle-hud-icons.png`,
  hudAvatar: `${MIRELLE_KART_BASE}/arca-mirelle-hud-avatar.png`,
  hudGarage: `${MIRELLE_KART_BASE}/arca-mirelle-kart-hud-garage.png`,
  trackNexus: `${MIRELLE_KART_BASE}/arca-mirelle-kart-track-nexus.png`
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const DRAFT_CHARGE = 0.4;
const DRAFT_WINDOW = 1.25;

const mixRaceEnvironmentColor = (color, other, amount) => {
  const a = parseInt(color.slice(1), 16), b = parseInt(other.slice(1), 16);
  return `#${[16, 8, 0].map(shift => Math.round(lerp((a >> shift) & 255, (b >> shift) & 255, amount))
    .toString(16).padStart(2, '0')).join('')}`;
};

const KART_ITEM_FRAMES = {
  boost: { col: 0, row: 0 },
  projectile: { col: 6, row: 1 },
  shield: { col: 3, row: 0 },
  trap: { col: 4, row: 2 },
  anchor: { col: 5, row: 0 },
  mirror: { col: 0, row: 4 },
  pulse: { col: 5, row: 2 },
  cache: { col: 0, row: 0 }
};

// The same earned tier drives the gauge, sparks and one-shot release.
const DRIFT_TIERS = [
  { at: 0.65, duration: 0.55, color: '#58baff', fr: 'Mini-turbo bleu', en: 'Blue mini-turbo' },
  { at: 1.10, duration: 0.78, color: '#ffb15c', fr: 'Mini-turbo orange', en: 'Orange mini-turbo' },
  { at: 1.75, duration: 1.05, color: '#d9b6ff', fr: 'Mini-turbo violet', en: 'Purple mini-turbo' }
];
const MAX_DRIFT = DRIFT_TIERS.at(-1).at;
const driftTier = charge => DRIFT_TIERS.findLastIndex(tier => charge + 1e-9 >= tier.at);
const inLaunchWindow = countdown => countdown < 0.72 && countdown > 0.18;

const buildTrackFragments = (track) => {
  const waypoints = track.waypoints || [];
  if (waypoints.length < 4) return [];
  const count = Math.min(8, Math.max(4, Math.floor(waypoints.length * 0.65)));
  return Array.from({ length: count }, (_, index) => {
    const point = waypoints[(index * 2 + 1) % waypoints.length];
    const next = waypoints[(index * 2 + 2) % waypoints.length] || waypoints[0];
    const laneAngle = Math.atan2(next.y - point.y, next.x - point.x) + Math.PI / 2;
    const offset = (index % 2 === 0 ? -1 : 1) * Math.min(26, track.roadWidth * 0.24);
    return {
      x: point.x + Math.cos(laneAngle) * offset,
      y: point.y + Math.sin(laneAngle) * offset,
      r: 24,
      collected: false,
      value: 1
    };
  });
};

export const KART_GARAGE_UPGRADES = {
  engine: {
    label: { fr: 'Noyau moteur', en: 'Engine core' },
    maxLevel: 5,
    cost: level => 18 + level * 14,
    stat: 'maxSpeed'
  },
  grip: {
    label: { fr: 'Tissage grip', en: 'Grip weave' },
    maxLevel: 5,
    cost: level => 16 + level * 12,
    stat: 'turnRate'
  },
  capacitor: {
    label: { fr: 'Capaciteur turbo', en: 'Turbo capacitor' },
    maxLevel: 5,
    cost: level => 20 + level * 15,
    stat: 'boost'
  },
  stabilizer: {
    label: { fr: 'Stabilisateur', en: 'Stabilizer' },
    maxLevel: 5,
    cost: level => 14 + level * 10,
    stat: 'hazardResist'
  }
};

const drawSheetFrame = (ctx, image, columns, rows, col, row, dx, dy, dw, dh) => {
  if (!image?.complete || !image.naturalWidth) return false;
  const frameW = image.naturalWidth / columns;
  const frameH = image.naturalHeight / rows;
  ctx.drawImage(image, col * frameW, row * frameH, frameW, frameH, dx, dy, dw, dh);
  return true;
};

const angleDelta = (from, to) => {
  let delta = (to - from + Math.PI) % TAU - Math.PI;
  if (delta < -Math.PI) delta += TAU;
  return delta;
};

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const projectPointToSegment = (a, b, x, y) => {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  const lengthSq = vx * vx + vy * vy || 1;
  const t = clamp(((x - a.x) * vx + (y - a.y) * vy) / lengthSq, 0, 1);
  const px = a.x + vx * t;
  const py = a.y + vy * t;
  return {
    x: px,
    y: py,
    t,
    distance: Math.hypot(x - px, y - py),
    angle: Math.atan2(vy, vx),
    length: Math.sqrt(lengthSq)
  };
};

const buildPathMetrics = (points = []) => {
  const segmentLengths = points.map((point, index) => distance(point, points[(index + 1) % points.length]));
  const cumulative = [];
  let totalLength = 0;
  segmentLengths.forEach(length => {
    cumulative.push(totalLength);
    totalLength += length;
  });
  return { segmentLengths, cumulative, totalLength: Math.max(1, totalLength) };
};

const closestPointOnPath = (points = [], x, y, roadWidth = 100) => {
  if (points.length < 2) return { x, y, distance: 0, factor: 1, segment: 0, t: 0, angle: 0 };
  let best = { x: points[0].x, y: points[0].y, distance: Infinity, factor: 0, segment: 0, t: 0, angle: 0 };
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const projected = projectPointToSegment(a, b, x, y);
    if (projected.distance < best.distance) {
      best = {
        ...projected,
        factor: clamp(1 - projected.distance / (roadWidth * 0.9), 0, 1),
        segment: i
      };
    }
  }
  return best;
};

export const KART_TRACK_LAYOUTS = {
  nexus_archive_loop: {
    id: 'nexus_archive_loop',
    name: { fr: 'Boucle Archive A.R.C.A.', en: 'A.R.C.A. Archive Loop' },
    family: 'nexus',
    difficulty: 1,
    tags: ['starter', 'wide', 'classic'],
    routeApproaches: [null, { segment: 4, along: 86 }],
    objective: { type: 'podium', targetRank: 3 },
    start: { x: 480, y: 474, angle: -Math.PI / 2 },
    laps: 3,
    ...kartRoadWidth(118),
    offroadDrag: 0.91,
    checkpoints: [
      { x: 480, y: 466, r: 90 },
      { x: 205, y: 300, r: 86 },
      { x: 480, y: 104, r: 92 },
      { x: 758, y: 300, r: 86 }
    ],
    waypoints: [
      { x: 480, y: 456 },
      { x: 322, y: 430 },
      { x: 178, y: 308 },
      { x: 235, y: 174 },
      { x: 480, y: 100 },
      { x: 722, y: 176 },
      { x: 785, y: 310 },
      { x: 640, y: 432 }
    ],
    boostPads: [
      { x: 336, y: 420, angle: -0.1 },
      { x: 626, y: 178, angle: 2.7 },
      { x: 750, y: 320, angle: 1.72 }
    ],
    surfaceZones: [
      { type: 'jump', x: 336, y: 420, r: 34, angle: -0.1 },
      { type: 'slow', x: 206, y: 300, r: 46 },
      { type: 'portal', x: 626, y: 178, r: 32, exit: { x: 704, y: 246, angle: 1.72 }, cooldown: 0 }
    ],
    itemBoxes: [
      { x: 254, y: 244, respawn: 0 },
      { x: 480, y: 122, respawn: 0 },
      { x: 704, y: 246, respawn: 0 },
      { x: 600, y: 438, respawn: 0 }
    ],
    hazards: [
      { x: 480, y: 300, r: 46, phase: 0 },
      { x: 178, y: 332, r: 28, phase: 1.3 },
      { x: 776, y: 284, r: 28, phase: 2.1 }
    ]
  },
  nexus_suture_eight: {
    id: 'nexus_suture_eight',
    name: { fr: 'Huit de Suture Nexus', en: 'Nexus Suture Eight' },
    family: 'nexus',
    difficulty: 2,
    tags: ['figureEight', 'technical', 'crossing'],
    routeApproaches: [{ segment: 1, along: 54 }, { segment: 10, along: 86 }],
    objective: { type: 'beatRival', rivalId: 'loom', rivalName: 'Loom-07' },
    start: { x: 480, y: 474, angle: -Math.PI / 2 },
    laps: 3,
    ...kartRoadWidth(104),
    offroadDrag: 0.88,
    checkpoints: [
      { x: 480, y: 458, r: 78 },
      { x: 236, y: 308, r: 76 },
      { x: 480, y: 276, r: 82 },
      { x: 724, y: 180, r: 76 },
      { x: 480, y: 112, r: 80 },
      { x: 236, y: 180, r: 76 },
      { x: 480, y: 276, r: 82 },
      { x: 724, y: 308, r: 76 }
    ],
    waypoints: [
      { x: 480, y: 458 },
      { x: 316, y: 424 },
      { x: 210, y: 318 },
      { x: 290, y: 214 },
      { x: 480, y: 276 },
      { x: 670, y: 180 },
      { x: 752, y: 278 },
      { x: 642, y: 396 },
      { x: 480, y: 276 },
      { x: 316, y: 162 },
      { x: 480, y: 92 },
      { x: 642, y: 164 }
    ],
    boostPads: [
      { x: 490, y: 286, angle: -0.2 },
      { x: 640, y: 392, angle: -2.4 },
      { x: 330, y: 160, angle: 0.1 }
    ],
    surfaceZones: [
      { type: 'slow', x: 480, y: 276, r: 46 },
      { type: 'jump', x: 640, y: 392, r: 34, angle: -2.4 },
      { type: 'portal', x: 330, y: 160, r: 30, exit: { x: 690, y: 310, angle: 2.5 }, cooldown: 0 }
    ],
    itemBoxes: [
      { x: 270, y: 312, respawn: 0 },
      { x: 480, y: 124, respawn: 0 },
      { x: 690, y: 310, respawn: 0 },
      { x: 480, y: 284, respawn: 0 }
    ],
    hazards: [
      { x: 480, y: 276, r: 34, phase: 0.4 },
      { x: 236, y: 202, r: 24, phase: 1.8 },
      { x: 724, y: 250, r: 24, phase: 2.7 }
    ]
  },
  anchor_market_dash: {
    id: 'anchor_market_dash',
    name: { fr: 'Marche des Ancres', en: 'Anchor Market Dash' },
    family: 'nexus',
    difficulty: 2,
    tags: ['shortcut', 'urban', 'items'],
    objective: {
      type: 'collectFragments',
      required: 3,
      markers: [
        { x: 214, y: 254, r: 28 },
        { x: 604, y: 210, r: 28 },
        { x: 742, y: 188, r: 28 },
        { x: 400, y: 448, r: 28 }
      ]
    },
    start: { x: 440, y: 488, angle: -Math.PI / 2 },
    laps: 4,
    ...kartRoadWidth(96),
    offroadDrag: 0.86,
    checkpoints: [
      { x: 440, y: 468, r: 72 },
      { x: 210, y: 422, r: 70 },
      { x: 196, y: 178, r: 70 },
      { x: 486, y: 116, r: 78 },
      { x: 760, y: 184, r: 72 },
      { x: 706, y: 408, r: 72 }
    ],
    waypoints: [
      { x: 440, y: 468 },
      { x: 270, y: 462 },
      { x: 180, y: 382 },
      { x: 206, y: 198 },
      { x: 340, y: 126 },
      { x: 520, y: 102 },
      { x: 736, y: 164 },
      { x: 792, y: 300 },
      { x: 710, y: 420 },
      { x: 540, y: 454 }
    ],
    shortcuts: [
      { from: { x: 276, y: 392 }, to: { x: 604, y: 208 }, risk: 'hazard' }
    ],
    surfaceZones: [
      { type: 'slow', x: 410, y: 300, r: 54 },
      { type: 'jump', x: 604, y: 210, r: 34, angle: -0.9 },
      { type: 'portal', x: 276, y: 392, r: 30, exit: { x: 604, y: 208, angle: -0.35 }, cooldown: 0 }
    ],
    boostPads: [
      { x: 278, y: 456, angle: -0.8 },
      { x: 760, y: 306, angle: 1.95 },
      { x: 590, y: 438, angle: 3.05 }
    ],
    itemBoxes: [
      { x: 214, y: 254, respawn: 0 },
      { x: 494, y: 116, respawn: 0 },
      { x: 742, y: 188, respawn: 0 },
      { x: 604, y: 210, respawn: 0 },
      { x: 400, y: 448, respawn: 0 }
    ],
    hazards: [
      { x: 410, y: 300, r: 26, phase: 0.2 },
      { x: 586, y: 222, r: 25, phase: 1.4 },
      { x: 760, y: 364, r: 22, phase: 2.6 }
    ]
  },
  fragment_frostway: {
    id: 'fragment_frostway',
    name: { fr: 'Glissade des Fragments', en: 'Fragment Frostway' },
    family: 'nexus',
    difficulty: 3,
    tags: ['slippery', 'wide', 'survival'],
    objective: { type: 'timeLimit', seconds: 92 },
    routeApproaches: [null, { segment: 8, along: 78 }],
    start: { x: 520, y: 486, angle: -Math.PI / 2 },
    laps: 3,
    ...kartRoadWidth(126),
    offroadDrag: 0.83,
    surfaceZones: [
      { type: 'ice', x: 236, y: 236, r: 92 },
      { type: 'ice', x: 726, y: 350, r: 86 },
      { type: 'jump', x: 576, y: 96, r: 34, angle: 0.3 },
      { type: 'slow', x: 186, y: 354, r: 42 }
    ],
    checkpoints: [
      { x: 520, y: 462, r: 82 },
      { x: 230, y: 384, r: 84 },
      { x: 238, y: 178, r: 82 },
      { x: 526, y: 94, r: 84 },
      { x: 772, y: 240, r: 82 },
      { x: 716, y: 430, r: 82 }
    ],
    waypoints: [
      { x: 520, y: 462 },
      { x: 320, y: 450 },
      { x: 184, y: 354 },
      { x: 230, y: 190 },
      { x: 394, y: 108 },
      { x: 566, y: 92 },
      { x: 758, y: 196 },
      { x: 800, y: 348 },
      { x: 704, y: 450 }
    ],
    boostPads: [
      { x: 286, y: 438, angle: -0.65 },
      { x: 576, y: 96, angle: 0.3 },
      { x: 718, y: 430, angle: -2.7 }
    ],
    itemBoxes: [
      { x: 230, y: 230, respawn: 0 },
      { x: 518, y: 96, respawn: 0 },
      { x: 736, y: 348, respawn: 0 },
      { x: 440, y: 456, respawn: 0 }
    ],
    hazards: [
      { x: 186, y: 354, r: 30, phase: 0.8 },
      { x: 764, y: 226, r: 32, phase: 2.2 },
      { x: 760, y: 394, r: 24, phase: 3.1 }
    ]
  },
  portal_hairpin_ritual: {
    id: 'portal_hairpin_ritual',
    name: { fr: 'Rituel des Virages-Portails', en: 'Portal Hairpin Ritual' },
    family: 'nexus',
    difficulty: 3,
    tags: ['hairpin', 'hazard', 'technical'],
    // Give the outer lane room to recover after the double hairpin.
    routeApproaches: [{ segment: 2, along: 125 }, { segment: 11, along: 46 }],
    objective: {
      type: 'closePortals',
      required: 2,
      markers: [
        { x: 150, y: 128, r: 34 },
        { x: 688, y: 346, r: 34 }
      ]
    },
    start: { x: 456, y: 492, angle: -Math.PI / 2 },
    laps: 3,
    ...kartRoadWidth(92),
    offroadDrag: 0.84,
    checkpoints: [
      { x: 456, y: 468, r: 70 },
      { x: 202, y: 430, r: 68 },
      { x: 254, y: 220, r: 68 },
      { x: 154, y: 122, r: 64 },
      { x: 522, y: 86, r: 74 },
      { x: 806, y: 164, r: 68 },
      { x: 692, y: 344, r: 70 },
      { x: 806, y: 438, r: 66 }
    ],
    waypoints: [
      { x: 456, y: 468 },
      { x: 252, y: 468 },
      { x: 178, y: 402 },
      { x: 254, y: 222 },
      { x: 146, y: 128 },
      { x: 314, y: 92 },
      { x: 520, y: 84 },
      { x: 748, y: 116 },
      { x: 820, y: 174 },
      { x: 686, y: 344 },
      { x: 816, y: 440 },
      { x: 612, y: 466 }
    ],
    boostPads: [
      { x: 252, y: 220, angle: -1.2 },
      { x: 520, y: 88, angle: 0.02 },
      { x: 688, y: 344, angle: -1.9 }
    ],
    surfaceZones: [
      { type: 'portal', x: 150, y: 128, r: 34, exit: { x: 806, y: 164, angle: 0.45 }, cooldown: 0 },
      { type: 'portal', x: 688, y: 346, r: 34, exit: { x: 456, y: 468, angle: -Math.PI / 2 }, cooldown: 0 },
      { type: 'slow', x: 236, y: 398, r: 42 },
      { type: 'jump', x: 520, y: 88, r: 32, angle: 0.02 }
    ],
    itemBoxes: [
      { x: 190, y: 132, respawn: 0 },
      { x: 474, y: 86, respawn: 0 },
      { x: 806, y: 164, respawn: 0 },
      { x: 806, y: 438, respawn: 0 }
    ],
    hazards: [
      { x: 236, y: 398, r: 24, phase: 0 },
      { x: 150, y: 128, r: 26, phase: 1.2 },
      { x: 820, y: 172, r: 28, phase: 2.1 },
      { x: 688, y: 346, r: 26, phase: 2.8 }
    ]
  },
  overload_bossway: {
    id: 'overload_bossway',
    name: { fr: 'Anneau de Surcharge', en: 'Overload Bossway' },
    family: 'nexus',
    difficulty: 4,
    tags: ['bossArena', 'hazard', 'wide'],
    routeApproaches: [{ segment: 1, along: 102 }],
    objective: { type: 'timeLimit', seconds: 78 },
    start: { x: 480, y: 482, angle: -Math.PI / 2 },
    laps: 2,
    ...kartRoadWidth(140),
    offroadDrag: 0.87,
    checkpoints: [
      { x: 480, y: 462, r: 94 },
      { x: 174, y: 300, r: 92 },
      { x: 480, y: 88, r: 96 },
      { x: 786, y: 300, r: 92 }
    ],
    waypoints: [
      { x: 480, y: 462 },
      { x: 286, y: 430 },
      { x: 154, y: 304 },
      { x: 286, y: 148 },
      { x: 480, y: 84 },
      { x: 674, y: 148 },
      { x: 806, y: 304 },
      { x: 674, y: 430 }
    ],
    boostPads: [
      { x: 284, y: 430, angle: -0.25 },
      { x: 480, y: 86, angle: 0.2 },
      { x: 676, y: 430, angle: -2.9 }
    ],
    surfaceZones: [
      { type: 'slow', x: 480, y: 300, r: 92 },
      { type: 'jump', x: 284, y: 430, r: 38, angle: -0.25 },
      { type: 'jump', x: 676, y: 430, r: 38, angle: -2.9 },
      { type: 'portal', x: 480, y: 86, r: 34, exit: { x: 480, y: 462, angle: -Math.PI / 2 }, cooldown: 0 }
    ],
    itemBoxes: [
      { x: 178, y: 300, respawn: 0 },
      { x: 480, y: 92, respawn: 0 },
      { x: 784, y: 300, respawn: 0 },
      { x: 480, y: 300, respawn: 0 }
    ],
    hazards: [
      { x: 480, y: 300, r: 64, phase: 0 },
      { x: 300, y: 152, r: 30, phase: 1.1 },
      { x: 660, y: 448, r: 30, phase: 2.3 }
    ]
  }
};

export const RACE_TRACKS = { ...KART_TRACK_LAYOUTS, ...getKartUniverseTracks() };

export class EngineRace {
  constructor(
    width,
    height,
    onFinish = () => {},
    trackId = 'nexus_archive_loop',
    garageUpgrades = {},
    kartLoadout = null,
    pilotSpec = null,
    { timeTrial = false, rally = false, glassSupport = 0, glass = null, referenceLap = null, onTrialRecord = null, linePlan = null, scouting = false, practice = false } = {}
  ) {
    this.lang = 'fr';
    this.width = width;
    this.height = height;
    this.onFinish = onFinish;
    this.trackId = trackId;
    this.timeTrialEnabled = timeTrial;
    this.rallyEnabled = !timeTrial && rally;
    this.glassRun = !timeTrial && !rally && glass?.mode==='race' && glassPaths.includes(glass.path) ? glass : null;
    this.glassTrack = !timeTrial && !rally && [4,7].includes(glassSupport) ? {trackId,seconds:glassSupport}:null;
    this.linePlan = timeTrial || rally ? null : linePlan;
    this.scouting = scouting;
    this.practice = practice;
    this.referenceLap = referenceLap;
    this.onTrialRecord = onTrialRecord;
    this.garageUpgrades = garageUpgrades || {};
    this.kartLoadout = kartLoadout;
    this.pilotSpec = pilotSpec || getKartForHero('arca_mirelle');
    this.renderer3D = null;
    this.kartImages = new Map();
    this.kartLiveryImages = new Map();
    this.driverImages = new Map();
    this.driverBusts = new Map();
    this.garageStats = this.computeGarageStats(this.garageUpgrades);
    this.images = {};
    if (!scouting && !practice) Object.entries(RACE_ASSETS).forEach(([key, src]) => {
      const image = new Image();
      image.src = src;
      this.images[key] = image;
    });
    this.keys = {};
    this.reset();
  }

  computeGarageStats(upgrades = {}) {
    if (this.timeTrialEnabled || this.rallyEnabled) upgrades = {};
    const engine = upgrades.engine || 0;
    const grip = upgrades.grip || 0;
    const capacitor = upgrades.capacitor || 0;
    const stabilizer = upgrades.stabilizer || 0;
    return {
      maxSpeedBonus: engine * 8,
      accelBonus: engine * 7,
      turnBonus: grip * 0.11,
      gripBonus: grip * 0.04,
      boostBonus: capacitor * 0.1,
      hazardResist: clamp(stabilizer * 0.08, 0, 0.38)
    };
  }

  updateGarage(upgrades = {}) {
    this.garageUpgrades = upgrades || {};
    this.garageStats = this.computeGarageStats(this.garageUpgrades);
  }

  createTrackState(trackId = this.trackId) {
    const baseTrack = RACE_TRACKS[trackId] || RACE_TRACKS.nexus_archive_loop;
    const track = {
      ...baseTrack,
      checkpoints: baseTrack.checkpoints.map(point => ({ ...point })),
      waypoints: baseTrack.waypoints.map(point => ({ ...point })),
      boostPads: baseTrack.boostPads.map(pad => ({ ...pad })),
      itemBoxes: baseTrack.itemBoxes.map(box => ({ ...box, respawn: 0 })),
      hazards: baseTrack.hazards.map(hazard => ({ ...hazard })),
      surfaceZones: (baseTrack.surfaceZones || []).map(zone => ({ ...zone })),
      fragmentPickups: (baseTrack.fragmentPickups || buildTrackFragments(baseTrack)).map(fragment => ({ ...fragment, collected: false })),
      shortcuts: (baseTrack.shortcuts || []).map(shortcut => ({
        ...shortcut,
        from: { ...shortcut.from },
        to: { ...shortcut.to }
      })),
      objective: baseTrack.objective ? {
        ...baseTrack.objective,
        markers: (baseTrack.objective.markers || []).map(marker => ({ ...marker, collected: false }))
      } : null
    };
    const normalized = this.normalizeTrackObjects(track);
    // The six legacy Nexus routes extend into the default top/bottom
    // run-off. Let a kart reach either painted edge before the world clamp.
    const ys = track.waypoints.map(point => point.y);
    normalized.top = Math.min(34, Math.min(...ys) - track.roadWidth / 2);
    normalized.bottom = Math.max(this.height - 34, Math.max(...ys) + track.roadWidth / 2);
    normalized.routeChoices = buildRouteChoices(normalized, closestPointOnPath);
    for (const pad of normalized.routeChoices) pad.lights = routeLights(pad);
    normalized.turns = buildRouteTurns(normalized);
    return normalized;
  }

  normalizeTrackObjects(track) {
    const snapToRoad = (point, threshold = 0.52) => {
      const road = closestPointOnPath(track.waypoints, point.x, point.y, track.roadWidth);
      if (road.distance <= track.roadWidth * threshold) return { ...point, roadAnchor: road.segment };
      return { ...point, x: road.x, y: road.y, roadAnchor: road.segment };
    };
    return {
      ...track,
      pathMetrics: buildPathMetrics(track.waypoints),
      boostPads: track.boostPads.map(pad => snapToRoad(pad, 0.45)),
      itemBoxes: track.itemBoxes.map(box => snapToRoad(box, 0.5)),
      hazards: track.hazards.map(hazard => hazard.temporary ? hazard : snapToRoad(hazard, 0.5)),
      fragmentPickups: (track.fragmentPickups || []).map(fragment => snapToRoad(fragment, 0.55)),
      surfaceZones: (track.surfaceZones || []).map(zone => {
        const anchored = snapToRoad(zone, zone.type === 'portal' ? 0.65 : 0.55);
        return zone.exit ? { ...anchored, exit: { ...zone.exit } } : anchored;
      }),
      objective: track.objective ? {
        ...track.objective,
        markers: (track.objective.markers || []).map(marker => snapToRoad(marker, 0.55))
      } : null
    };
  }

  createObjectiveState() {
    const objective = this.track.objective || { type: 'podium', targetRank: 3 };
    return {
      ...objective,
      complete: false,
      failed: false,
      collected: 0,
      label: raceObjectiveLabel(objective.type, this.lang)
    };
  }

  setTrack(trackId) {
    if (!RACE_TRACKS[trackId] || trackId === this.trackId) return;
    this.trackId = trackId;
    this.linePlan = null;
    this.reset();
  }

  reset() {
    this.track = this.createTrackState();
    const run=this.glassRun;
    this.glassLanes = run && run.venue===this.track.id && run.world===this.track.universe
      ? {path:run.path,count:0,first:null,missed:null} : null;
    this.gamepad = createRaceGamepadState();
    const start = this.track.start || { x: 480, y: 474, angle: -Math.PI / 2 };
    const startRoad = closestPointOnPath(this.track.waypoints, start.x, start.y, this.track.roadWidth);
    const startAngle = startRoad.angle;
    this.gridHeading=startAngle;
    this.panorama2D=undefined;
    this.time = 0;
    this.countdown = 2.6;
    this.raceState = 'countdown';
    this.startBoostWindow = false;
    this.launchHeld = false;
    this.finished = false;
    this.finishReported = false;
    this.message = '';
    this.messageTimer = 0;
    this.particles = [];
    this.projectiles = [];
    this.fragmentsCollected = 0;
    this.slipstreamTimer = 0;
    this.draftBursts = 0;
    this.clearDraft();
    this.objective = this.createObjectiveState();
    this.player = this.createKart({
      id: 'mirelle',
      name: this.pilotSpec?.name || 'Mirelle Suture',
      color: this.kartLoadout?.color || this.pilotSpec?.color || '#39c5bb',
      kartSpec: applyKartLivery(this.pilotSpec, this.kartLoadout),
      visualStyle: this.kartLoadout?.style || 'suture',
      x: start.x,
      y: start.y,
      angle: startAngle,
      ai: false,
      laneOffset: 0,
      maxSpeed: 266 + this.garageStats.maxSpeedBonus,
      accel: 320 + this.garageStats.accelBonus,
      turnRate: 3.2 + this.garageStats.turnBonus
    });
    this.passages = this.rallyEnabled || this.timeTrialEnabled || this.glassLanes || this.scouting || this.practice
      ? null : makePassages(this.track);
    this.trial = null;
    this.rally = null;
    if (this.practice) {
      // The school drives a closed section, never the finish-line logic.
      // Keep geometry and handling, excluding pickups and external forces.
      Object.assign(this.track, {
        routeChoices: [], surfaceZones: [], hazards: [], itemBoxes: [], boostPads: [],
        fragmentPickups: [], objective: null
      });
      this.opponents = [];
      this.objective = null;
      this.onFinish = () => {};
      return;
    }
    if (this.rallyEnabled) {
      this.rally = createKartRally(this.track);
      Object.assign(this.track, {
        forks: this.rally.forks, routeChoices: [], surfaceZones: [], hazards: [],
        itemBoxes: [], boostPads: [], fragmentPickups: [], objective: null
      });
      this.objective = null;
      this.opponents = [];
      return;
    }
    if (this.timeTrialEnabled) {
      // Keep the normal circuit, lane choices, hazards and ordered lap gates.
      // Random items and one-off fragment boosts would skew a lap comparison.
      this.track.itemBoxes = [];
      this.track.fragmentPickups = [];
      this.track.objective = null;
      this.objective = null;
      this.opponents = [];
      this.trial = new KartTimeTrial(this.track, this.player, this.referenceLap);
      return;
    }
    // Place the pursuing pair and the last row on the approach to the line.
    // Screen-space offsets used to spawn a rival on the grass at every start.
    const line = this.track.waypoints[0], back = this.track.waypoints.at(-1);
    const heading = Math.atan2(line.y - back.y, line.x - back.x);
    const gridSlot = (behind, side) => {
      const along = Math.min(behind, distance(line, back) - 7);
      const lateral = side * Math.min(32, this.track.roadWidth * 0.26);
      return {
        x: line.x - Math.cos(heading) * along - Math.sin(heading) * lateral,
        y: line.y - Math.sin(heading) * along + Math.cos(heading) * lateral,
        angle: heading
      };
    };
    this.opponents = startingRivals(this.track.universe,this.player.kartSpec)
      .map(({behind,side,...rival})=>this.createKart({...rival,...gridSlot(behind,side)}));
  }

  createKart({
    id,
    name,
    color,
    visualStyle = 'standard',
    kartSpec = null,
    x,
    y,
    angle,
    ai,
    laneOffset,
    maxSpeed = 266,
    accel = 320,
    turnRate = 3.2
  }) {
    return {
      id,
      name,
      color,
      visualStyle,
      kartSpec,
      x,
      y,
      angle,
      speed: 0,
      ai,
      laneOffset,
      maxSpeed,
      accel,
      turnRate,
      drift: 0,
      driftCharge: 0,
      boost: 0,
      air: 0,
      portalCooldown: 0,
      spin: 0,
      shield: 0,
      gripTime: 0,
      routeChoiceLaps: [],
      firstRouteKind: null,
      routeLinks: { boost: 0, shield: 0 },
      routeTotals: { boost: 0, shield: 0 },
      lapTimes: [],
      item: null,
      lap: 0,
      checkpoint: this.track.checkpoints.length > 1 ? 1 : 0,
      progress: 0,
      waypoint: 1,
      rank: 1,
      finished: false,
      finishTime: null,
      hitCooldown: 0,
      itemCooldown: 0,
      throttle: 0,
      steerInput: 0,
      routeSegment: 0,
      routeProgress: 0,
      previousRouteProgress: 0,
      routeInitialized: false,
      nextLapGate: 1,
      lapArmed: false,
      stuckTimer: 0,
      recoveryCooldown: 0
    };
  }

  setInput(keys = {}, { cancel = false, gamepads } = {}) {
    this.keys = keys;
    if (cancel) {
      this.gamepad.reset();
      this.clearDraft();
      this.launchHeld = false;
      this.startBoostWindow = false;
      this.player.steerInput = 0;
      this.player.throttle = 0;
      this.cancelDrift(this.player);
    } else if (gamepads !== undefined && !this.finished) {
      const pad = this.gamepad.read(gamepads);
      if (!keys.space && pad.interrupted) this.cancelDrift(this.player);
      if (pad.steer === undefined) return;
      this.keys = { ...keys, steer: pad.steer, throttle: pad.throttle };
      if (pad.drift) this.keys.space = true;
      if (pad.brake) this.keys.down = true;
      if (pad.item) this.useItem();
      if (pad.recover) this.recoverPlayer();
    }
  }

  cancelDrift(kart) {
    kart.driftCharge = 0;
    kart.drift = 0;
  }

  useItem() {
    this.useKartItem(this.player);
  }

  useKartItem(kart) {
    if (this.trial || this.rally) return false;
    if (!kart?.item || kart.finished || this.finished || this.countdown > 0 || kart.itemCooldown > 0) return false;
    if (this.track.raceRules?.contactItems === false && !['boost', 'shield', 'anchor'].includes(kart.item)) return false;
    const item = kart.item;
    kart.item = null;
    kart.itemCooldown = 1.1;
    if (item === 'boost') {
      kart.boost = Math.max(kart.boost, 1.45 + (kart.ai ? 0 : this.garageStats.boostBonus));
      kart.speed = Math.max(kart.speed, 215);
      if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Speed stitch · Unstable boost' : 'Suture de vitesse · Turbo instable');
      this.spawnParticles(kart.x, kart.y, '#39c5bb', 18);
      return true;
    }
    if (item === 'shield') {
      kart.shield = 4;
      if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Guard veil active' : 'Voile de garde actif');
      return true;
    }
    if (item === 'trap') {
      const back = {
        x: kart.x - Math.cos(kart.angle) * 34,
        y: kart.y - Math.sin(kart.angle) * 34
      };
      this.track.hazards.push({ ...back, r: 24, phase: this.time, temporary: 8, ownerId: kart.id });
      if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Weave knot dropped' : 'Nœud de trame largué');
      return true;
    }
    if (item === 'anchor') {
      kart.spin = 0;
      kart.hitCooldown = Math.max(kart.hitCooldown, 0.65);
      kart.shield = Math.max(kart.shield, 1.6);
      kart.speed = Math.max(kart.speed, 155);
      this.spawnParticles(kart.x, kart.y, '#d8fffb', 16);
      if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Anchor active · Line stabilised' : 'Balise active · Trajectoire stabilisée');
      return true;
    }
    if (item === 'mirror') {
      const target = this.findMirrorSwapTarget(kart);
      if (target) {
        const sourceRoad = this.getKartRoadAnchor(kart);
        const targetRoad = this.getKartRoadAnchor(target);
        const swap = { x: kart.x, y: kart.y, angle: kart.angle, speed: kart.speed };
        kart.x = target.x;
        kart.y = target.y;
        kart.angle = target.angle;
        kart.speed = Math.max(target.speed * 0.9, 120);
        target.x = swap.x;
        target.y = swap.y;
        target.angle = swap.angle;
        target.speed = Math.max(swap.speed * 0.72, 90);
        // A position swap is not a driven crossing of the finish line. Keep
        // each racer's own gate receipts, and start sampling at the new seat.
        this.reanchorKartRoute(kart, targetRoad);
        this.reanchorKartRoute(target, sourceRoad);
        kart.portalCooldown = 1.2;
        target.portalCooldown = 1.2;
        this.spawnParticles(kart.x, kart.y, '#39c5bb', 20);
        this.spawnParticles(target.x, target.y, '#39c5bb', 20);
        if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Mirror rift · Positions swapped' : 'Faille miroir · Places inversées');
      }
      return true;
    }
    if (item === 'pulse') {
      const victims = [this.player, ...this.opponents].filter(other => !other.finished && other.id !== kart.id && distance(kart, other) < 150);
      victims.forEach(other => {
        if (other.shield > 0) {
          other.shield = 0;
        } else {
          other.spin = Math.max(other.spin, 0.65);
          other.speed *= 0.62;
          other.hitCooldown = Math.max(other.hitCooldown, 0.8);
        }
        this.spawnParticles(other.x, other.y, '#9b59b6', 12);
      });
      if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Brake wave · Zone disrupted' : 'Onde de freinage · Zone perturbée');
      return true;
    }
    this.projectiles.push({
      x: kart.x + Math.cos(kart.angle) * 28,
      y: kart.y + Math.sin(kart.angle) * 28,
      vx: Math.cos(kart.angle) * 420,
      vy: Math.sin(kart.angle) * 420,
      life: 1.4,
      color: '#ffeb3b',
      ownerId: kart.id
    });
    if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Resonance needle launched' : 'Aiguille de résonance lancée');
    return true;
  }

  findMirrorSwapTarget(kart) {
    const racers = [this.player, ...this.opponents].filter(other => other.id !== kart.id && !other.finished);
    if (!racers.length) return null;
    const ahead = racers
      .filter(other => other.progress >= kart.progress)
      .sort((a, b) => a.progress - b.progress || distance(kart, a) - distance(kart, b))[0];
    return ahead || racers.sort((a, b) => distance(kart, a) - distance(kart, b))[0];
  }

  update(dt) {
    dt = clamp(dt, 0, 1 / 30);
    this.messageTimer = Math.max(0, this.messageTimer - dt);
    if (this.finished) {
      this.updateParticles(dt);
      return;
    }
    const previousCountdown = this.countdown;
    if (previousCountdown > 0) {
      const { manualAccel, brake } = this.getPlayerInput();
      this.startBoostWindow = manualAccel && !brake
        && (this.startBoostWindow || (!this.launchHeld && inLaunchWindow(previousCountdown)));
      this.launchHeld = manualAccel;
    }
    this.countdown = Math.max(0, this.countdown - dt);
    if (this.countdown === 0) {
      this.time += dt;
      if (this.raceState === 'countdown') this.raceState = 'running';
    }
    if(previousCountdown>0 && this.countdown===0 && this.glassTrack?.trackId===this.track.id){
      this.player.shield=Math.max(this.player.shield,this.glassTrack.seconds);
    }
    // Sable launches from the back row with the same perfectly timed start
    // available to the player. A passing rival creates a wake even on tracks
    // where all three slower karts used to stay behind for the entire race.
    if (previousCountdown > 0 && this.countdown === 0) {
      const sprinter = this.opponents.find(kart => kart.id === 'sable');
      if (sprinter) {
        sprinter.boost = Math.max(sprinter.boost, .95);
        sprinter.speed = Math.max(sprinter.speed, 176);
      }
    }
    if (previousCountdown > 0 && this.countdown === 0 && this.startBoostWindow) {
      this.player.boost = Math.max(this.player.boost, 0.95);
      this.player.speed = Math.max(this.player.speed, 176);
      this.spawnParticles(this.player.x, this.player.y, '#ffeb3b', 20);
      this.showMessage(this.lang === 'en' ? 'Perfect start!' : 'Départ parfait !');
    }
    this.track.hazards = this.track.hazards
      .map(hazard => {
        if (hazard.baseX === undefined) {
          hazard.baseX = hazard.x;
          hazard.baseY = hazard.y;
        }
        const road = this.getClosestRoadPoint(hazard.baseX, hazard.baseY);
        if (hazard.progress === undefined) hazard.progress = this.getRouteProgress(road);
        const currentWp = this.track.waypoints[road.segment];
        const nextWp = this.track.waypoints[(road.segment + 1) % this.track.waypoints.length];
        const dx = nextWp.x - currentWp.x;
        const dy = nextWp.y - currentWp.y;
        const len = Math.hypot(dx, dy) || 1;
        const normalX = -dy / len;
        const normalY = dx / len;
        
        const offset = hazardOffset(hazard, this.hazardTime, this.track.roadWidth || 104);
        return {
          ...hazard,
          lateralBase: (hazard.baseX - road.x) * normalX + (hazard.baseY - road.y) * normalY,
          x: hazard.baseX + normalX * offset,
          y: hazard.baseY + normalY * offset,
          temporary: hazard.temporary == null ? undefined : hazard.temporary - dt
        };
      })
      .filter(hazard => hazard.temporary == null || hazard.temporary > 0);
    this.track.itemBoxes.forEach(box => { box.respawn = Math.max(0, box.respawn - dt); });
    this.updateKart(this.player, dt);
    this.opponents.forEach(kart => this.updateAiKart(kart, dt));
    this.updateProjectiles(dt);
    this.resolveKartCollisions();
    this.updateProgressAndRanks();
    if (this.trial && this.countdown === 0) this.trial.update(this.player, this.time);
    this.updateObjectiveState();
    this.updateParticles(dt);
    if (this.player.finished && !this.finishReported) {
      this.clearDraft();
      this.finishReported = true;
      this.finished = true;
      this.raceState = 'finished';
      this.onFinish(this.getRaceSummary());
    }
  }

  updateKart(kart, dt) {
    kart.hitCooldown = Math.max(0, kart.hitCooldown - dt);
    kart.shield = Math.max(0, kart.shield - dt);
    kart.gripTime = Math.max(0, kart.gripTime - dt);
    kart.spin = Math.max(0, kart.spin - dt);
    kart.boost = Math.max(0, kart.boost - dt);
    kart.air = Math.max(0, kart.air - dt);
    kart.portalCooldown = Math.max(0, kart.portalCooldown - dt);
    kart.itemCooldown = Math.max(0, kart.itemCooldown - dt);
    kart.recoveryCooldown = Math.max(0, kart.recoveryCooldown - dt);
    if (kart.finished) {
      kart.speed *= 0.985;
      kart.x += Math.cos(kart.angle) * kart.speed * dt;
      kart.y += Math.sin(kart.angle) * kart.speed * dt;
      return;
    }
    const input = kart.ai ? kart.aiInput : this.getPlayerInput();
    if (this.countdown > 0) {
      kart.speed *= 0.94;
      return;
    }
    const road = this.getKartRoadAnchor(kart);
    const trackFactor = road.factor;
    const onTrack = trackFactor > 0.34 || (kart.gripTime > 0 && trackFactor >= 0.15);
    const surface = kart.gripTime > 0 || (this.rally && kart.air > 0) ? 'road' : this.getSurfaceAt(kart.x, kart.y);
    // A held accelerator (including assist) must never override the brake.
    // Reverse stays available in manual mode by holding only the brake.
    const canReverse = input.brake && !input.accel;
    if (input.brake) {
      kart.throttle = canReverse && kart.speed <= 0 ? -0.68 : 0;
      if (kart.speed > 0) kart.speed = Math.max(0, kart.speed - kart.accel * dt * 1.65);
      else if (!canReverse) kart.speed = 0;
    } else {
      kart.throttle = lerp(kart.throttle, input.accel ? input.throttle ?? 1 : 0, clamp(dt * 8.5, 0, 1));
    }
    const guided = !kart.ai && this.keys.laneAssist && kart.speed > 8;
    const steering = guided ? this.getLaneSteering(kart, road, input.turn) : input.turn;
    kart.steerInput = lerp(kart.steerInput, steering || 0, clamp(dt * (guided ? 14 : 10.5), 0, 1));
    kart.speed += kart.accel * kart.throttle * dt;
    const maxSpeed = kart.maxSpeed + (kart.boost > 0 ? 118 : 0);
    kart.speed = clamp(kart.speed, -88, maxSpeed);
    // Les circuits exposent chacun leur propre penalite hors-piste. L'ancien
    // Math.max neutralisait toutes les valeurs du catalogue (0.83 a 0.91) en
    // les remontant systematiquement a 0.965, ce qui rendait les sorties de
    // route presque aussi rapides que l'asphalte.
    const offroadDrag = clamp(Number(this.track.offroadDrag) || 0.9, 0.82, 0.965);
    const rallyTerrain = this.rally && RALLY_TERRAIN[surface];
    const drag = rallyTerrain?.drag ?? (surface === 'ice' ? 0.994 : surface === 'slow' ? 0.952 : onTrack ? 0.992 : offroadDrag);
    kart.speed *= Math.pow(drag, dt * 60);
    if (kart.spin > 0) kart.speed *= 0.965;
    this.updateDrift(kart, input, dt);
    const grip = clamp((rallyTerrain?.grip ?? (surface === 'ice' ? 0.68 : 1)) + (kart.ai ? 0 : this.garageStats.gripBonus), 0.62, 1.22);
    const speedRatio = clamp(Math.abs(kart.speed) / 220, 0, 1);
    const turnPower = (0.24 + speedRatio * 1.02) * (1 + kart.drift * 0.35) * grip;
    kart.angle += kart.steerInput * kart.turnRate * turnPower * dt * (kart.speed >= 0 ? 1 : -1);
    const autoOffroadAssist = this.keys.autoAccel && kart.speed > 8 && road.factor < 0.42;
    if (!kart.ai && !guided && !input.brake && Math.abs(input.turn || 0) < 0.42 && (kart.speed > 48 || autoOffroadAssist)) {
      const lookAhead = 62 + clamp(Math.abs(kart.speed), 0, 280) * 0.28;
      const target = this.getTrackPointAhead(road, lookAhead);
      const desired = target ? Math.atan2(target.y - kart.y, target.x - kart.x) : road.angle;
      const assist = angleDelta(kart.angle, desired);
      const assistStrength = road.factor < 0.42 ? 2.25 : 1.05;
      kart.angle += clamp(assist, -0.92, 0.92) * dt * assistStrength;
    }
    const previousX = kart.x, previousY = kart.y;
    kart.x += Math.cos(kart.angle) * kart.speed * dt;
    kart.y += Math.sin(kart.angle) * kart.speed * dt;
    this.applyTrackBounds(kart, dt);
    if (this.passages && this.countdown === 0 && kart === this.player) {
      crossPassage(this.passages, previousX, previousY, kart, kart.routeSegment, this.time);
    }
    if (this.rally) crossRallyFork(this, previousX, previousY, input);
    if (!input.brake) this.applyRouteChoices(kart, previousX, previousY);
    if (!input.brake) this.applyBoostPads(kart);
    this.applySurfaceZones(kart, input.brake);
    this.applyHazards(kart);
    this.collectTrackFragments(kart);
    this.collectItem(kart);
    if (!kart.ai && !this.trial && !this.rally) this.applySlipstream(dt, input.brake, input.manualAccel);
    this.updateCheckpoints(kart);
    const wantsForward = input.accel && !input.brake;
    if (wantsForward && Math.abs(kart.speed) < 18 && road.factor < 0.38) {
      kart.stuckTimer += dt;
      if (kart.stuckTimer > 1.8) this.recoverKart(kart, this.lang === 'en' ? 'Off road · Auto recovery' : 'Hors-piste · Retour automatique');
    } else {
      kart.stuckTimer = Math.max(0, kart.stuckTimer - dt * 2);
    }
  }

  // In guided mode the player selects a line, not a fixed steering lock.
  // Follow connected segments even when the other arm of an eight is closer.
  getLaneSteering(kart, road, turn) {
    const target = this.getLanePoint(road, 61 + Math.min(kart.speed, 360) * 0.18, turn);
    const desired = Math.atan2(target.y - kart.y, target.x - kart.x);
    return clamp(angleDelta(kart.angle, desired) * 1.8, -1, 1);
  }

  getLanePoint(road, ahead, turn) {
    const target = this.getTrackPointAhead(road, ahead);
    const a = this.track.waypoints[target.segmentIndex];
    const b = this.track.waypoints[(target.segmentIndex + 1) % this.track.waypoints.length];
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    const offset = turn * this.track.roadWidth * 0.26;
    return { x: target.x - Math.sin(angle) * offset, y: target.y + Math.cos(angle) * offset, angle };
  }

  // Only the isolated scout drives these inputs. Live karts choose freely.
  getScoutTarget() {
    if (!this.linePlan || this.player.finished) return null;
    const progress = this.player.routeProgress;
    return this.track.routeChoices.find(pad => pad.kind === this.linePlan.kind
      && this.isRouteChoiceOpen(pad) && pad.progress > progress
      && (pad.progress - progress) * this.track.pathMetrics.totalLength < this.linePlan.horizon) || null;
  }

  getScoutLine() {
    const kart = this.player;
    const road = kart._roadAnchor;
    if (!this.linePlan || !road || kart.finished || this.countdown > 0 || kart.spin > 0
      || road.factor < 0.28 || Math.cos(kart.angle - road.angle) * kart.speed < -36) return [];
    const pad = this.getScoutTarget();
    const end = pad ? (pad.progress - kart.routeProgress) * this.track.pathMetrics.totalLength - pad.r : 180;
    const line = [];
    for (let d = 38; d < Math.min(end, 180); d += 28) {
      const point = this.getLanePoint(road, d, pad?.side || 0);
      // The marker must never cover the hazard warning ring.
      if (this.track.hazards.some(hazard => distance(point, hazard) < this.getHazardRadius(hazard) + 15)) continue;
      line.push(point);
    }
    return line;
  }

  updateDrift(kart, input, dt) {
    if (kart.speed <= 80 || kart.spin > 0 || input.brake) {
      this.cancelDrift(kart);
      return;
    }
    // In assisted mode a held direction selects a lane. Once settled on a
    // straight, the lane alone must not keep generating free turbos.
    const cornering = kart.ai || !this.keys.laneAssist || Math.abs(kart.steerInput) > 0.06;
    const charging = input.drift && Math.abs(input.turn) > 0.1 && cornering && kart.air <= 0;
    kart.drift = clamp(kart.drift + (charging ? dt * 1.6 : -dt * 2.3), 0, 1);
    if (charging) kart.driftCharge = Math.min(MAX_DRIFT, kart.driftCharge + dt);
    const tier = DRIFT_TIERS[driftTier(kart.driftCharge)];
    if (input.drift) {
      // Straightening between bends keeps the earned charge without gaining more.
      if (!this.scouting && charging && tier && Math.random() < 0.35) this.spawnDriftSpark(kart, tier.color);
      return;
    }
    kart.driftCharge = 0;
    if (!tier) return;
    kart.boost = Math.max(kart.boost, tier.duration + (kart.ai ? 0 : this.garageStats.boostBonus));
    this.spawnParticles(kart.x, kart.y, tier.color, 10);
    if (!kart.ai) this.showMessage(this.lang === 'en' ? tier.en : tier.fr);
  }

  updateAiKart(kart, dt) {
    if (kart.finished) return this.updateKart(kart, dt);
    const road = this.getKartRoadAnchor(kart);
    // A long racing line across the eight targets the wrong branch of the
    // crossover. Keep the next target inside its shorter connected approach.
    const speed = clamp(Math.abs(kart.speed), 0, 260);
    const lookAhead = this.track.tags.includes('crossing') ? 60 + speed * 0.22 : 78 + speed * 0.42;
    const target = this.getTrackPointAhead(road, lookAhead) || this.track.waypoints[kart.waypoint];
    const nextTarget = this.getTrackPointAhead(road, lookAhead + 42) || target;
    const laneAngle = Math.atan2(nextTarget.y - target.y, nextTarget.x - target.x) + Math.PI / 2;
    const bend = angleDelta(road.angle, laneAngle - Math.PI / 2);
    if (!kart.rivalPlan || (kart.thinkIn -= dt) <= 0) {
      kart.rivalPlan = rivalPlan(this, kart, road, bend);
      kart.thinkIn = kart.rivalPlan.reaction;
    }
    kart.racingLane = lerp(kart.racingLane ?? kart.laneOffset, kart.rivalPlan.target, Math.min(1, dt * 7));
    const targetWithLane = {
      x: target.x + Math.cos(laneAngle) * kart.racingLane,
      y: target.y + Math.sin(laneAngle) * kart.racingLane
    };
    kart.waypoint = ((target.segmentIndex ?? road.segment) + 1) % this.track.waypoints.length;
    const desired = Math.atan2(targetWithLane.y - kart.y, targetWithLane.x - kart.x);
    const delta = angleDelta(kart.angle, desired);
    kart.aiInput = {
      accel: true,
      manualAccel: false,
      brake: (Math.abs(delta) > 1.25 || (Math.abs(bend) > 1.58 && Math.abs(delta) > .84)) && kart.speed > kart.rivalPlan.brakeAt,
      turn: clamp(delta * 1.35, -1, 1),
      drift: Math.abs(delta) > 0.62 && kart.speed > 145
    };
    if (this.shouldAiUseItem(kart, delta, bend)) {
      this.useKartItem(kart);
    }
    this.updateKart(kart, dt);
  }

  shouldAiUseItem(kart, turnDelta, bend = 0) {
    return rivalItem(this, kart, turnDelta, bend);
  }

  getPlayerInput() {
    const throttle = this.keys.up || this.keys.w ? 1 : this.keys.throttle || 0;
    const manualAccel = Boolean(this.keys.manualAccel || throttle);
    const left = this.keys.left || this.keys.a;
    const right = this.keys.right || this.keys.d;
    return {
      accel: Boolean(this.keys.autoAccel || throttle),
      throttle: this.keys.autoAccel ? 1 : throttle,
      manualAccel,
      brake: Boolean(this.keys.down || this.keys.s),
      turn: left || right ? Number(Boolean(right)) - Number(Boolean(left)) : clamp(Number(this.keys.steer) || 0, -1, 1),
      drift: Boolean(this.keys.space)
    };
  }

  applyTrackBounds(kart, dt = 1 / 60) {
    kart.x = clamp(kart.x, 34, this.width - 34);
    kart.y = clamp(kart.y, this.track.top, this.track.bottom);
    const road = this.getKartRoadAnchor(kart);
    if (road.factor < 0.28) {
      const pull = clamp((0.32 - road.factor) * dt * 4.8, 0.018, 0.12);
      kart.x = lerp(kart.x, road.x, pull);
      kart.y = lerp(kart.y, road.y, pull);
      kart.speed *= Math.pow(0.975, dt * 60);
    }
  }

  getPointOnRoad(angle) {
    const waypoints = this.track.waypoints;
    const index = Math.floor((((angle + TAU) % TAU) / TAU) * waypoints.length) % waypoints.length;
    return waypoints[index] || { x: this.width / 2, y: this.height / 2 };
  }

  getTrackFactor(x, y) {
    return this.getClosestRoadPoint(x, y).factor;
  }

  getClosestRoadPoint(x, y) {
    return closestPointOnPath(this.track.waypoints || [], x, y, this.track.roadWidth);
  }

  getKartRoadAnchor(kart) {
    const points = this.track.waypoints || [];
    if (!kart || points.length < 2) return this.getClosestRoadPoint(kart?.x || 0, kart?.y || 0);
    const previous = kart._roadAnchor;
    if (previous?.sampleX === kart.x && previous?.sampleY === kart.y
      && previous.segment === kart.routeSegment) return previous;
    let best;
    if (!previous) {
      best = this.getClosestRoadPoint(kart.x, kart.y);
    } else {
      // Follow the connected road, including off-road recovery. A nearby arm
      // of a figure eight is not reachable merely because it projects closer.
      const preferred = kart.routeSegment;
      const candidates = [preferred, (preferred + 1) % points.length, (preferred + points.length - 1) % points.length];
      for (const segment of candidates) {
        const projected = projectPointToSegment(points[segment], points[(segment + 1) % points.length], kart.x, kart.y);
        const score = projected.distance + (segment === preferred ? 0 : 2);
        if (!best || score < best.score) best = { ...projected, segment, score };
      }
    }
    best.factor = clamp(1 - best.distance / (this.track.roadWidth * 0.9), 0, 1);
    best.sampleX = kart.x;
    best.sampleY = kart.y;
    kart._roadAnchor = best;
    kart.routeSegment = best.segment;
    return best;
  }

  reanchorKartRoute(kart, road) {
    if (kart.ai) kart.rivalPlan = null;
    if (this.trial && kart === this.player) this.trial.cut = true;
    const points = this.track.waypoints;
    const anchored = projectPointToSegment(points[road.segment], points[(road.segment + 1) % points.length], kart.x, kart.y);
    kart._roadAnchor = { ...anchored, segment: road.segment, sampleX: kart.x, sampleY: kart.y,
      factor: clamp(1 - anchored.distance / (this.track.roadWidth * 0.9), 0, 1) };
    kart.routeSegment = road.segment;
    kart.waypoint = (road.segment + 1) % points.length;
    kart.routeProgress = this.getRouteProgress(kart._roadAnchor);
    kart.previousRouteProgress = kart.routeProgress;
    kart.routeInitialized = true;
    kart._portalRouteTransition = null;
  }

  getRouteProgress(road) {
    const metrics = this.track.pathMetrics || buildPathMetrics(this.track.waypoints || []);
    const segmentLength = metrics.segmentLengths[road.segment] || 0;
    return clamp((metrics.cumulative[road.segment] + segmentLength * road.t) / metrics.totalLength, 0, 0.9999);
  }

  recoverKart(kart, message = null) {
    if (!kart || kart.finished || this.countdown > 0 || kart.recoveryCooldown > 0) return false;
    const road = this.getKartRoadAnchor(kart);
    kart.x = road.x;
    kart.y = road.y;
    kart.angle = road.angle;
    this.reanchorKartRoute(kart, road);
    kart.speed = Math.max(72, Math.min(Math.abs(kart.speed), 118));
    kart.spin = 0;
    kart.air = 0;
    this.cancelDrift(kart);
    kart.stuckTimer = 0;
    if (this.rally && kart === this.player) this.rally.bonusLane = null;
    kart.recoveryCooldown = 1.2;
    if (kart === this.player) this.clearDraft();
    this.spawnParticles(kart.x, kart.y, '#d8fffb', 14);
    if (!kart.ai && message) this.showMessage(message);
    return true;
  }

  recoverPlayer() {
    return this.recoverKart(this.player, this.lang === 'en' ? 'Back on track' : 'Retour sur la piste');
  }

  getTelemetry() {
    const road = this.getKartRoadAnchor(this.player);
    const guide = kartObjectiveGuide(this);
    const next = this.raceState === 'running' && this.opponents.find(other =>
      other.rank === (this.player.rank === 1 ? 2 : this.player.rank - 1));
    return {
      raceState: this.raceState,
      passage: this.countdown > 0 ? '' : passageHint(this.passages, this.player, road.segment, this.time, this.lang, true),
      objectiveFocus: guide?.title,
      draftReady: this.draftWindow > 0,
      rival: next ? {
        rank: next.rank, name: next.name,
        metres: Math.round(Math.abs(next.progress - this.player.progress) * this.track.pathMetrics.totalLength / KART_MODEL_SCALE)
      } : null,
      countdown: this.countdown,
      routeLink: this.track.routeChoices.find(pad => this.isLinkedRoute(pad)
        && pad.progress > this.player.routeProgress)?.kind || null,
      driftTier: driftTier(this.player.driftCharge) + 1,
      launchCue: this.startBoostWindow && this.countdown > 0 ? 'held' : inLaunchWindow(this.countdown) ? 'press' : '',
      trackFactor: road.factor,
      routeProgress: this.player.routeProgress
    };
  }

  getRouteGuidance() {
    const kart = this.player;
    if (this.countdown > 0 || kart.finished) return null;
    const road = kart._roadAnchor;
    if (road && Math.cos(kart.angle - road.angle) * kart.speed < -36) return { type: 'wrongWay' };
    if (road && road.factor < 0.28) return { type: 'offroad' };
    const length = this.track.pathMetrics.totalLength;
    const ahead = progress => ((progress - kart.routeProgress + 1) % 1) * length;
    const horizon = clamp(kart.speed * 1.45, 185, 410);
    for (const fork of this.rally?.forks || []) {
      const gap = ahead(fork.progress);
      if (gap < horizon && this.rally.usedLap[fork.index] !== kart.lap) {
        return { type: 'rally', fork, seen: this.rally.seen, bonusLane: rallyBonusLane(this.rally, kart.lap), gap, horizon };
      }
    }
    let next;
    for (const pad of this.track.routeChoices) {
      if (pad.side !== -1 || !this.isRouteChoiceOpen(pad)) continue;
      const gap = ahead(pad.progress);
      if (gap < horizon && (!next || gap < next.gap)) {
        next = { type: 'choice', left: pad.kind, gap, horizon, link: pad.pair === 1 ? routeLinkTarget(kart) : null };
      }
    }
    // A nearby unprotected hazard takes precedence over a later choice.
    if (kart.shield <= 0 && kart.air <= 0) {
      for (const hazard of this.track.hazards) {
        if (!Number.isFinite(hazard.progress)) continue;
        const gap = ahead(hazard.progress);
        if (gap < horizon * 0.46 && (!next || gap < next.gap)) {
          next = { type: 'hazard', gap, horizon: horizon * 0.46 };
        }
      }
    }
    if (next) return next;
    for (const turn of this.track.turns) {
      const gap = ahead(turn.progress);
      if (gap < horizon * 0.65 && (!next || gap < next.gap)) {
        next = { type: 'bend', angle: turn.angle, gap, horizon: horizon * 0.65 };
      }
    }
    return next || null;
  }

  getSurfaceAt(x, y) {
    if (this.rally) return rallySurface(this.rally.forks, x, y, this.track.roadWidth);
    const zone = (this.track.surfaceZones || []).find(surface => distance({ x, y }, surface) < surface.r);
    return zone?.type || 'road';
  }

  applySurfaceZones(kart, braking = false) {
    (this.track.surfaceZones || []).forEach(zone => {
      if (distance(kart, zone) > zone.r) return;
      if (zone.type === 'jump' && !braking && kart.air <= 0 && kart.speed > 0) {
        kart.air = KART_JUMP_SECONDS;
        kart.boost = Math.max(kart.boost, 0.42 + (kart.ai ? 0 : this.garageStats.boostBonus * 0.55));
        kart.speed = Math.max(kart.speed, 188);
        this.spawnParticles(kart.x, kart.y, '#d8fffb', 10);
        if (!kart.ai) this.showMessage(this.lang === 'en' ? 'Rift ramp · Aerial boost' : 'Tremplin de faille · Turbo aérien');
      }
      if (zone.type === 'portal' && kart.portalCooldown <= 0 && zone.exit) {
        const entryRoad = this.getKartRoadAnchor(kart);
        const entryProgress = this.getRouteProgress(entryRoad);
        const sourceProgress = this.getRouteProgress(this.getClosestRoadPoint(zone.x, zone.y));
        const sourceGap = Math.abs(((entryProgress - sourceProgress + 1.5) % 1) - 0.5);
        // At an intersection, only the branch containing this entrance owns
        // the portal; the other arm must remain an ordinary road crossing.
        if (sourceGap * this.track.pathMetrics.totalLength > zone.r + this.track.roadWidth * 0.2) return;
        const exitRoad = this.getClosestRoadPoint(zone.exit.x, zone.exit.y);
        const exitProgress = this.getRouteProgress(exitRoad);
        const goesForward = exitProgress >= entryProgress || zone.crossesStart === true;
        if (!goesForward && kart._backwardPortals?.get(zone) === kart.lap) return;
        this.updateCheckpoints(kart);
        if (kart.finished) return;
        // The ritual markers sit exactly on the portal entrances. The end
        // of the frame sees the exit, too late to credit a clean entry.
        const seals = this.objective?.collected;
        if (kart === this.player && this.objective?.type === 'closePortals') this.updateObjectiveState();
        const forwardEntry = kart.speed * Math.cos(kart.angle - entryRoad.angle) > 0;
        if (!goesForward) {
          kart._backwardPortals ||= new Map();
          kart._backwardPortals.set(zone, kart.lap);
        }
        kart.x = zone.exit.x;
        kart.y = zone.exit.y;
        kart.angle = zone.exit.angle ?? kart.angle;
        this.reanchorKartRoute(kart, exitRoad);
        if (goesForward && forwardEntry) {
          // Only a declared forward link can stand in for skipped gates. A
          // backwards portal is usable once per lap, never a synthetic lap.
          kart._portalRouteTransition = { from: entryProgress, to: exitProgress, crossesStart: zone.crossesStart === true };
        }
        kart.portalCooldown = 1.8;
        kart.boost = Math.max(kart.boost, 0.38 + (kart.ai ? 0 : this.garageStats.boostBonus * 0.45));
        this.spawnParticles(kart.x, kart.y, '#39c5bb', 18);
        if (!kart.ai && seals === this.objective?.collected) {
          this.showMessage(this.lang === 'en' ? 'Portal crossed' : 'Portail traversé');
        }
      }
    });
  }

  isRouteChoiceOpen(choice, kart = this.player) {
    return !kart.finished && kart.routeChoiceLaps[choice.pair] !== kart.lap;
  }

  isLinkedRoute(choice) {
    return choice.pair === 1 && choice.kind === routeLinkTarget(this.player);
  }

  applyRouteChoices(kart, previousX, previousY) {
    for (const pad of this.track.routeChoices) {
      if (!this.isRouteChoiceOpen(pad, kart) || !crossedChoice(pad, previousX, previousY, kart)) continue;
      const linked = pad.pair === 1 && pad.kind === routeLinkTarget(kart);
      if (pad.pair === 0) kart.firstRouteKind = pad.kind;
      if (linked) kart.routeLinks[pad.kind]++;
      kart.routeChoiceLaps[pad.pair] = kart.lap;
      kart.routeTotals[pad.kind]++;
      if(this.glassLanes && kart===this.player && this.countdown===0)crossGlassLane(this.glassLanes,pad,kart.lap);
      const boost = pad.kind === 'boost';
      if (boost) {
        kart.boost = Math.max(kart.boost, 1.05 + (linked ? 0.6 : 0) + (kart.ai ? 0 : this.garageStats.boostBonus));
        kart.speed = Math.min(kart.maxSpeed + 118, kart.speed + 68);
      } else {
        const duration = linked ? 4 : 2.5;
        kart.shield = Math.max(kart.shield, duration);
        kart.gripTime = Math.max(kart.gripTime, duration);
      }
      this.spawnParticles(pad.x, pad.y, boost ? '#65f6ff' : '#ffcd70', 16);
      if (!kart.ai) {
        const en = this.lang === 'en';
        if (linked) this.showMessage(boost
          ? (en ? 'Turbo link · +0.6 s' : 'Double turbo · +0,6 s')
          : (en ? 'Grip + shield · 4 s' : 'Adhérence + bouclier · 4 s'));
        else this.showMessage(en
          ? (boost ? 'Turbo lane' : 'Grip + shield · 2.5 s')
          : (boost ? 'Voie turbo' : 'Adhérence + bouclier · 2,5 s'));
      }
      break;
    }
  }

  applyBoostPads(kart) {
    this.track.boostPads.forEach(pad => {
      if (distance(kart, pad) < 34) {
        kart.boost = Math.max(kart.boost, 0.65 + (kart.ai ? 0 : this.garageStats.boostBonus * 0.5));
        kart.speed = Math.max(kart.speed, 205);
      }
    });
  }

  get hazardTime() {
    // On a flying lap the obstacles repeat the recorded lap's cycle.
    return this.trial ? this.time - this.trial.started : this.time;
  }

  getHazardRadius(hazard) {
    return hazard.r + Math.sin(this.hazardTime * 3.2 + (hazard.phase || 0)) * 6;
  }

  applyHazards(kart) {
    if (kart.air > 0 || kart.hitCooldown > 0) return;
    this.track.hazards.forEach(hazard => {
      const activeRadius = this.getHazardRadius(hazard);
      if (distance(kart, hazard) < activeRadius && kart.hitCooldown <= 0) {
        if (kart.shield > 0) {
          kart.shield = 0;
          kart.hitCooldown = 0.55;
          this.spawnParticles(kart.x, kart.y, '#d9b6ff', 14);
        } else {
          const resist = kart.ai ? 0 : this.garageStats.hazardResist;
          this.cancelDrift(kart);
          kart.speed *= -0.25 + resist * 0.18;
          kart.spin = Math.max(0.28, 0.72 - resist);
          kart.hitCooldown = Math.max(0.55, 1.15 - resist);
          this.spawnParticles(kart.x, kart.y, '#e74c3c', 18);
        }
      }
    });
  }

  collectItem(kart) {
    if (kart.item) return;
    const box = this.track.itemBoxes.find(box => box.respawn <= 0 && distance(kart, box) < 32);
    if (!box) return;
    box.respawn = 5.5;
    kart.item = this.rollItem(kart);
    this.spawnParticles(box.x, box.y, '#ffeb3b', 12);
    if (!kart.ai) this.showMessage(`${this.lang === 'en' ? 'Collected' : 'Objet'} · ${this.getItemName(kart.item)}`);
  }

  collectTrackFragments(kart) {
    if (kart.ai) return;
    (this.track.fragmentPickups || []).forEach(fragment => {
      if (fragment.collected || distance(kart, fragment) >= fragment.r) return;
      fragment.collected = true;
      this.fragmentsCollected += fragment.value || 1;
      kart.boost = Math.max(kart.boost, 0.18 + this.garageStats.boostBonus * 0.35);
      this.spawnParticles(fragment.x, fragment.y, '#ffeb3b', 10);
      this.showMessage(`${this.lang === 'en' ? 'Track fragment' : 'Fragment de piste'} ${this.fragmentsCollected}/${this.track.fragmentPickups.length}`);
    });
  }

  clearDraft() {
    this.draftCharge = 0;
    this.draftTapped = false;
    this.draftWindow = 0;
    this.draftSpent = false;
    this.draftHeld = false;
  }

  // A tap may start and end between two simulation frames.
  requestDraftTap() {
    if (this.draftWindow > 0 && !this.draftHeld) this.draftTapped = true;
  }

  applySlipstream(dt = 1 / 60, braking = false, manualAccel = false) {
    const target = this.opponents.find(kart => {
      if (kart.finished) return false;
      const dx = kart.x - this.player.x;
      const dy = kart.y - this.player.y;
      const forward = Math.cos(this.player.angle) * dx + Math.sin(this.player.angle) * dy;
      const lateral = Math.abs(-Math.sin(this.player.angle) * dx + Math.cos(this.player.angle) * dy);
      return forward > 32 && forward < 150 && lateral < 48 && Math.abs(angleDelta(this.player.angle, kart.angle)) < 0.62;
    });
    // Keep the passive tow independent. A spin can cancel a manual burst
    // but must not alter the simulated line for a player who never taps.
    const towing = !braking && target && this.player.speed > 120;
    if (towing) {
      this.slipstreamTimer = Math.min(1.6, this.slipstreamTimer + dt);
      if (this.slipstreamTimer > 0.72) {
        this.player.boost = Math.max(this.player.boost, 0.3 + this.garageStats.boostBonus * 0.45);
        this.player.speed = Math.max(this.player.speed, 190);
      }
    } else {
      this.slipstreamTimer = Math.max(0, this.slipstreamTimer - 2.4 * dt);
    }
    if (braking || this.player.spin > 0 || this.player.speed <= 120) {
      this.clearDraft();
      return;
    }
    // Holding the accelerator or using auto-accel never spends a burst.
    const pressed = this.draftTapped || (manualAccel && !this.draftHeld);
    this.draftHeld = manualAccel;
    this.draftTapped = false;
    if (pressed && this.draftWindow > 0) {
      this.draftWindow = 0;
      this.draftBursts++;
      this.player.boost = Math.max(this.player.boost, .9);
      this.player.speed = Math.min(this.player.maxSpeed + 118, this.player.speed + 42);
      this.spawnParticles(this.player.x, this.player.y, '#83ffcb', 14);
      this.showMessage(this.lang === 'en' ? 'Slipstream burst!' : 'Relance par aspiration !');
    }
    this.draftWindow = Math.max(0, this.draftWindow - dt);
    this.draftCharge = towing ? Math.min(DRAFT_CHARGE, this.draftCharge + dt)
      : Math.max(0, this.draftCharge - 2.4 * dt);
    if (!this.draftSpent && this.draftCharge >= DRAFT_CHARGE - 1e-8) {
      this.draftWindow = DRAFT_WINDOW;
      this.draftSpent = true;
    }
    if (!this.draftCharge && !this.draftWindow) this.draftSpent = false;
  }

  rollItem(kart) {
    if (this.track.raceRules?.contactItems === false) return ['boost', 'shield', 'anchor'][Math.floor(Math.abs(this.time * 997 + kart.x + kart.y) % 3)];
    const pool = kart.rank >= 3
      ? ['boost', 'boost', 'projectile', 'shield', 'trap', 'anchor', 'mirror', 'pulse']
      : ['projectile', 'shield', 'trap', 'boost', 'anchor', 'pulse'];
    return pool[Math.floor((this.time * 997 + kart.x + kart.y) % pool.length)];
  }

  getItemName(item) {
    if (this.lang === 'en') return {
      boost: 'Speed stitch',
      shield: 'Guard veil',
      trap: 'Weave knot',
      projectile: 'Resonance needle',
      anchor: 'Anchor beacon',
      mirror: 'Mirror rift',
      pulse: 'Brake pulse'
    }[item] || 'Cache';
    return {
      boost: 'Suture de vitesse',
      shield: 'Voile de garde',
      trap: 'Nœud de trame',
      projectile: 'Aiguille de résonance',
      anchor: 'Balise d’ancrage',
      mirror: 'Faille miroir',
      pulse: 'Onde de freinage'
    }[item] || 'Cache';
  }

  updateCheckpoints(kart) {
    const road = this.getKartRoadAnchor(kart);
    const routeProgress = this.getRouteProgress(road);
    const previousProgress = kart.previousRouteProgress;
    const checkpointCount = Math.max(1, this.track.checkpoints.length);
    kart.routeProgress = routeProgress;
    kart.checkpoint = Math.min(checkpointCount - 1, Math.floor(routeProgress * checkpointCount));
    kart.previousRouteProgress = routeProgress;
    // Rear grid slots can begin on the final segment. Merely seeing progress
    // near 1 must not award them a free lap at their first start-line crossing.
    if (!kart.routeInitialized) {
      kart.routeInitialized = true;
      return;
    }
    if (kart.finished) return;
    const advanceGates = (from, to) => {
      while (kart.nextLapGate < checkpointCount
        && from <= kart.nextLapGate / checkpointCount
        && to >= kart.nextLapGate / checkpointCount) {
        if (this.trial && !kart.finished) this.trial.passGate(kart.nextLapGate, this.time);
        kart.nextLapGate += 1;
      }
    };
    const transition = kart._portalRouteTransition;
    kart._portalRouteTransition = null;
    const from = transition ? transition.from : previousProgress;
    const to = transition ? transition.to : routeProgress;
    const delta = (to - from + 1) % 1;
    const forward = transition ? to > from || transition.crossesStart : delta > 0 && delta < 0.22;
    const wraps = forward && to < from;
    if (!forward) {
      // Backing over the line cannot leave an armed lap waiting to be cashed
      // by immediately driving forward over that same line again.
      if (!transition && from < 0.22 && to > 0.78) {
        kart.nextLapGate = 1;
        if (this.trial) {
          this.trial.gates = [];
          this.trial.split = null;
        }
      }
      kart.lapArmed = kart.nextLapGate >= checkpointCount;
      return;
    }
    advanceGates(from, wraps ? 1 : to);
    if (wraps) {
      const crossedStart = kart.nextLapGate >= checkpointCount;
      kart.nextLapGate = 1;
      if (crossedStart) {
        kart.lap += 1;
        kart.lapTimes.push(this.time - (kart.lastLapTime || 0));
        kart.lastLapTime = this.time;
        if (kart.lap >= this.track.laps) {
          kart.finished = true;
          kart.finishTime = this.time;
        }
        if (this.trial) {
          const previousBest = this.trial.best;
          this.trial.completeLap(kart, this.time);
          if (this.trial.best !== previousBest) this.onTrialRecord?.(this.trial.best);
          if (!kart.finished) {
            const label = this.lang === 'en' ? 'Lap' : 'Tour';
            this.showMessage(`${label} ${kart.lap} · ${kart.lapTimes.at(-1).toFixed(2)} s`);
          }
        } else if (!kart.ai) this.showMessage(kart.finished
          ? (this.lang === 'en' ? 'Final seal closed' : 'Dernier verrou scellé')
          : `${this.lang === 'en' ? 'Lap' : 'Tour'} ${kart.lap + 1}/${this.track.laps}`);
      }
      advanceGates(0, to);
    }
    kart.lapArmed = kart.nextLapGate >= checkpointCount && !kart.finished;
  }

  updateProgressAndRanks() {
    const racers = [this.player, ...this.opponents];
    racers.forEach(kart => {
      if (kart.finished) {
        // Coasting beyond the line must never change a podium or a rival result.
        kart.progress = this.track.laps;
        return;
      }
      const road = this.getKartRoadAnchor(kart);
      kart.routeProgress = this.getRouteProgress(road);
      // The back rows start just short of the line. They haven't driven
      // almost a whole lap while waiting for the countdown.
      const beforeStart = kart.lap === 0 && kart.nextLapGate === 1 && kart.routeProgress > 0.75;
      kart.progress = kart.lap + kart.routeProgress - Number(beforeStart);
    });
    racers
      .sort((a, b) => {
        if (a.finished && b.finished) return a.finishTime - b.finishTime || b.routeProgress - a.routeProgress;
        if (a.finished || b.finished) return a.finished ? -1 : 1;
        return b.progress - a.progress || b.speed - a.speed;
      })
      .forEach((kart, index) => { kart.rank = index + 1; });
  }

  updateObjectiveState() {
    if (!this.objective || this.objective.complete || this.objective.failed) return;
    if (this.objective.type === 'collectFragments') {
      (this.objective.markers || []).forEach(marker => {
        if (!marker.collected && distance(this.player, marker) < marker.r) {
          marker.collected = true;
          this.objective.collected += 1;
          this.spawnParticles(marker.x, marker.y, '#ffeb3b', 18);
          this.showMessage(`${this.lang === 'en' ? 'Fragment collected' : 'Fragment récupéré'} ${this.objective.collected}/${this.objective.required}`);
        }
      });
      this.objective.complete = this.objective.collected >= this.objective.required;
      return;
    }
    if (this.objective.type === 'closePortals') {
      (this.objective.markers || []).forEach(marker => {
        if (!marker.collected && distance(this.player, marker) < marker.r) {
          marker.collected = true;
          this.objective.collected += 1;
          this.spawnParticles(marker.x, marker.y, '#39c5bb', 18);
          this.showMessage(`${this.lang === 'en' ? 'Portal sealed' : 'Portail fermé'} ${this.objective.collected}/${this.objective.required}`);
        }
      });
      this.objective.complete = this.objective.collected >= this.objective.required;
      return;
    }
    if (this.objective.type === 'timeLimit') {
      this.objective.failed = this.time > this.objective.seconds;
      this.objective.complete = this.player.finished && this.time <= this.objective.seconds;
      if (this.objective.failed) this.showMessage(this.lang === 'en' ? 'Overload · Secondary objective failed' : 'Surcharge · Objectif secondaire perdu');
      return;
    }
    if (this.objective.type === 'beatRival') {
      const rival = this.opponents.find(kart => kart.id === this.objective.rivalId);
      this.objective.complete = this.player.finished && (!rival || this.player.rank < rival.rank);
      this.objective.failed = this.player.finished && !this.objective.complete;
      return;
    }
    if (this.objective.type === 'podium') {
      this.objective.complete = this.player.finished && this.player.rank <= (this.objective.targetRank || 3);
      this.objective.failed = this.player.finished && !this.objective.complete;
    }
  }

  getObjectiveStatus(lang = this.lang) {
    if (this.rally) return (lang === 'en' ? 'Branches' : 'Voies') + ' · ' + this.rally.count + '/4';
    if (this.trial) {
      if (!this.trial.best) return lang === 'en' ? 'Set a reference lap' : 'Établis ton premier chrono';
      return lang === 'en' ? 'Beat the ghost' : 'Bats le fantôme';
    }
    return formatRaceObjective(this.objective, this.time, lang);
  }

  updateProjectiles(dt) {
    this.projectiles.forEach(projectile => {
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      projectile.life -= dt;
      [this.player, ...this.opponents].forEach(kart => {
        if (kart.finished || kart.id === projectile.ownerId) return;
        if (projectile.life > 0 && distance(projectile, kart) < 28 && kart.hitCooldown <= 0) {
          if (kart.shield > 0) {
            kart.shield = 0;
            kart.hitCooldown = 0.45;
          } else {
            kart.speed *= 0.22;
            kart.spin = 0.8;
            kart.hitCooldown = 1.2;
          }
          projectile.life = 0;
          this.spawnParticles(kart.x, kart.y, '#ffeb3b', 16);
        }
      });
    });
    this.projectiles = this.projectiles.filter(projectile => projectile.life > 0);
  }

  resolveKartCollisions() {
    const racers = [this.player, ...this.opponents];
    for (let i = 0; i < racers.length; i += 1) {
      for (let j = i + 1; j < racers.length; j += 1) {
        const a = racers[i];
        const b = racers[j];
        if (a.finished || b.finished) continue;
        const d = distance(a, b);
        if (d > 0 && d < 34) {
          const nx = (a.x - b.x) / d;
          const ny = (a.y - b.y) / d;
          const push = (34 - d) * 0.5;
          a.x += nx * push;
          a.y += ny * push;
          b.x -= nx * push;
          b.y -= ny * push;
          const transfer = (a.speed - b.speed) * 0.12;
          a.speed -= transfer;
          b.speed += transfer;
        }
      }
    }
  }

  spawnParticles(x, y, color, count) {
    if (this.scouting) return;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * TAU + this.time;
      const speed = 35 + (i % 5) * 17;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.35 + (i % 4) * 0.08,
        color
      });
    }
  }

  spawnDriftSpark(kart, color) {
    const angle = kart.angle + Math.PI + (Math.random() - 0.5) * 1.2;
    const speed = 25 + Math.random() * 30;
    this.particles.push({
      x: kart.x - Math.cos(kart.angle) * 12,
      y: kart.y - Math.sin(kart.angle) * 12,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.2 + Math.random() * 0.15,
      color
    });
  }

  updateParticles(dt) {
    this.particles.forEach(particle => {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.life -= dt;
    });
    this.particles = this.particles.filter(particle => particle.life > 0);
  }

  showMessage(message) {
    this.message = message;
    this.messageTimer = 2;
  }

  getRaceSummary() {
    const time = this.player.finishTime || this.time;
    if (this.rally) return {
      mode: 'Rally', trackId: this.track.id, pilot: this.player.name, time,
      laps: this.track.laps, lapTimes: [...this.player.lapTimes],
      rally: { count: this.rally.count, seen: [...this.rally.seen], missed: this.rally.missed }
    };
    if (this.trial) return {
      mode: 'TimeTrial', trackId: this.track.id, pilot: this.player.name, time,
      laps: this.track.laps, lapTimes: [...this.player.lapTimes],
      routeTotals: { ...this.player.routeTotals }, routeLinks: { ...this.player.routeLinks }, trial: this.trial.getResult()
    };
    const rank = this.player.rank;
    const objectiveComplete = Boolean(this.objective?.complete);
    const grade = rank === 1 && objectiveComplete && time < 88 ? 'S' : rank === 1 && objectiveComplete ? 'A' : rank <= 2 ? 'B' : 'C';
    const gradeMultiplier = { S: 1.9, A: 1.45, B: 1.08, C: 0.78 }[grade] || 0.7;
    const objectiveMultiplier = objectiveComplete ? 1.22 : 0.82;
    const trackFactor = 1 + (this.track.difficulty || 1) * 0.22;
    const trackFragments = this.fragmentsCollected || 0;
    const fragments = Math.max(6, Math.round(12 * gradeMultiplier * objectiveMultiplier * trackFactor));
    const xp = Math.max(18, Math.round(42 * gradeMultiplier * objectiveMultiplier * trackFactor));
    const garageParts = Math.max(4, Math.round(8 * gradeMultiplier * objectiveMultiplier + (rank === 1 ? 5 : 0) + trackFragments * 0.6));
    return {
      mode: 'Race',
      ...(this.glassLanes?.count===2?{glassSeal:this.glassLanes.path}:{}),
      trackId: this.track.id,
      trackName: this.track.name.fr,
      pilot: this.player.name,
      time,
      rank,
      grade,
      laps: this.track.laps,
      lapTimes: [...this.player.lapTimes],
      routeTotals: { ...this.player.routeTotals },
      routeLinks: { ...this.player.routeLinks },
      objective: this.getObjectiveStatus(),
      objectiveComplete,
      trackFragments,
      draftBursts: this.draftBursts,
      ...(this.passages && { precision: this.passages.best, precisionLap: this.passages.bestLap }),
      rewards: {
        fragments: fragments + trackFragments,
        xp,
        garageParts,
        unlockHint: objectiveComplete && grade !== 'C' ? 'Progression garage stabilisee' : 'Objectif incomplet: recompense reduite'
      }
    };
  }

  draw(ctx, dt = 1 / 60) {
    ctx.clearRect(0, 0, this.width, this.height);
    const guide = kartObjectiveGuide(this);
    if (this.renderer3D) {
      this.renderer3D.draw(this, dt, guide);
      this.draw3DOverlay(ctx, guide);
      return;
    }
    this.drawRaceCameraBackdrop(ctx);
    this.drawRearRoad(ctx);
    this.drawProjectedRaceObjects(ctx, guide);
    this.drawRearPlayerKart(ctx);
    this.drawSlipstreamWindLines(ctx);
    this.drawHud(ctx, guide);
  }

  drawDriftGauge(ctx, x, y, width) {
    const charge = this.player.driftCharge;
    const tierIndex = driftTier(charge);
    const english = this.lang === 'en';
    let label = english ? 'DRIFT CHARGE' : 'CHARGE MINI-TURBO';
    if (this.startBoostWindow && this.countdown > 0) label = english ? 'HOLD ACC' : 'MAINTIENS ACC';
    else if (this.countdown > 0 && inLaunchWindow(this.countdown)) label = english ? 'PRESS ACC!' : 'APPUIE SUR ACC !';
    else if (tierIndex >= 0) label = `TURBO ${tierIndex + 1}/3 · ${english ? 'RELEASE' : 'RELÂCHE'}`;
    else if (this.draftWindow > 0) label = english ? 'TAP ACC · BURST' : 'APPUIE SUR ACC';
    else if (this.player.air > 0) label = english ? 'TRICK BOOST' : 'TURBO AÉRIEN';
    else if (this.player.gripTime > 0) label = `${english ? 'GRIP' : 'ADHÉRENCE'} · ${this.player.gripTime.toFixed(1)} s`;
    else if (this.draftCharge && !this.draftSpent) label = english ? 'DRAFTING' : 'ASPIRATION';
    else if (this.slipstreamTimer > 0.72) label = english ? 'SLIPSTREAM' : 'ASPIRATION ACTIVE';
    else if (this.player.boost > 0) label = 'TURBO';
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = DRIFT_TIERS[tierIndex]?.color || (this.draftWindow ? '#87ffcc' : '#effffc');
    ctx.fillText(label, x + width / 2, y + 7, width);
    if ((this.draftWindow && tierIndex < 0) || (!charge && this.draftCharge && !this.draftSpent)) {
      const fraction = this.draftWindow ? this.draftWindow / DRAFT_WINDOW : this.draftCharge / DRAFT_CHARGE;
      ctx.fillStyle = '#334956';
      ctx.fillRect(x, y + 17, width, 5);
      ctx.fillStyle = this.draftWindow ? '#87ffcc' : '#73bfff';
      ctx.fillRect(x, y + 17, fraction * width, 5);
      ctx.restore();
      return;
    }
    const barWidth = (width - 8) / 3;
    DRIFT_TIERS.forEach(({ at, color }, index) => {
      const prev = DRIFT_TIERS[index - 1]?.at || 0;
      const left = x + index * (barWidth + 4);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(left, y + 17, barWidth, 5);
      ctx.fillStyle = color;
      ctx.fillRect(left, y + 17, barWidth * clamp((charge - prev) / (at - prev), 0, 1), 5);
    });
    ctx.restore();
  }

  drawCountdown(ctx, width, height, centerY) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.fillRect(0, 0, width, height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff3b8';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText(String(Math.ceil(this.countdown)), width / 2, centerY);
    if (this.startBoostWindow || inLaunchWindow(this.countdown)) {
      ctx.font = 'bold 16px sans-serif';
      ctx.fillStyle = '#071523';
      ctx.fillRect(width / 2 - 72, centerY + 30, 144, 25);
      ctx.fillStyle = '#90fff3';
      ctx.fillText(this.startBoostWindow ? '✓ ACC' : 'ACC !', width / 2, centerY + 43);
    }
    ctx.restore();
  }

  // WebGL owns world rendering only. The existing simulation, UI, minimap,
  // clock, finish guard and career remain shared by both presentations.
  draw3DOverlay(ctx, guide) {
    // CSS-pixel layout follows the actual HUD and controls, independently of
    // the simulation's 960×540 coordinate space and the WebGL backing buffer.
    const width = this.overlayViewport?.width || this.width;
    const height = this.overlayViewport?.height || this.height;
    const top = this.overlayViewport?.top ?? 88;
    const bottom = this.overlayViewport?.bottom ?? 80;
    const compact = height <= 500 || height - top - bottom < 265;
    const minimap = {
      x: width - (width <= 480 ? 128 : 150) - 12,
      y: top,
      width: width <= 480 ? 128 : 150,
      height: compact ? 72 : 94
    };
    const boost = { x: 12, y: Math.max(top, height - bottom - 36), width: Math.min(180, width - 154), height: 36 };
    const fullMap = guide && !compact ? { ...minimap, height: minimap.height + 38 } : minimap;
    this.overlayLayout = { width, height, minimap: fullMap, boost };
    ctx.save();
    ctx.scale(this.width / width, this.height / height);
    this.drawTopDownMinimap(ctx, minimap, guide, compact);
    ctx.fillStyle = 'rgba(5,12,22,0.78)';
    ctx.fillRect(boost.x, boost.y, boost.width, boost.height);
    this.drawDriftGauge(ctx, boost.x + 10, boost.y + 7, boost.width - 20);
    const signal = this.getRouteGuidance();
    drawRouteSign(ctx, signal, this.lang, 12, top, Math.min(270, minimap.x - 22));
    if(this.glassLanes)drawGlassLane(this,ctx,signal,12,top,Math.min(270,minimap.x-22));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    if (this.countdown > 0) {
      this.drawCountdown(ctx, width, height, top + Math.max(0, height - top - bottom) * .45);
    } else if (this.messageTimer > 0) {
      const messageWidth = Math.min(300, minimap.x - 24);
      const messageY = signal ? top + 40 : top;
      ctx.font = 'bold 13px sans-serif';
      const lines = [''];
      for (const word of this.message.split(/\s+/)) {
        const last = lines.length - 1;
        const candidate = `${lines[last]} ${word}`.trim();
        if (lines[last] && ctx.measureText(candidate).width > messageWidth - 20) lines.push(word);
        else lines[last] = candidate;
      }
      if (messageY + 16 + lines.length * 18 < boost.y) {
        ctx.fillStyle = 'rgba(5,12,22,.82)';
        ctx.fillRect(12, messageY, messageWidth, 16 + lines.length * 18);
        ctx.fillStyle = '#effffc';
        lines.forEach((line, index) => ctx.fillText(line, 12 + messageWidth / 2, messageY + 20 + index * 18));
      }
    }
    ctx.restore();
  }

  dispose() {
    this.renderer3D?.dispose();
    this.renderer3D = null;
    this.kartImages.clear();
    this.kartLiveryImages.clear();
    this.driverImages.clear();
    this.driverBusts.clear();
    this.panorama2D=undefined;
    this.referenceLap = null;
    this.onTrialRecord = null;
    this.trial = null;
    this.setInput({});
  }

  drawSlipstreamWindLines(ctx) {
    if (this.slipstreamTimer <= 0.72) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(57, 197, 187, 0.45)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([40, 110]);
    const offset = (this.time * 980) % 150;
    
    // Left side lines
    for (let i = 0; i < 4; i += 1) {
      const y = 140 + i * 86;
      ctx.beginPath();
      ctx.moveTo(offset, y);
      ctx.lineTo(offset + 320, y + (i - 1.5) * 20);
      ctx.stroke();
    }
    
    // Right side lines
    for (let i = 0; i < 4; i += 1) {
      const y = 140 + i * 86;
      ctx.beginPath();
      ctx.moveTo(this.width - offset, y);
      ctx.lineTo(this.width - offset - 320, y + (i - 1.5) * 20);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawRaceCameraBackdrop(ctx) {
    // Universe courses share their art profile across the WebGL and sprite
    // views. The six historical Nexus courses retain their original backdrop.
    if (this.track.environment) {
      this.drawUniverseRaceBackdrop(ctx, getKartTrackEnvironment(this.track));
      return;
    }
    const trackId = this.trackId || '';
    let skyColor1 = '#020106';
    let skyColor2 = '#081527';
    let skyColor3 = '#13242c';
    let skyColor4 = '#05030a';
    let gridColor1 = 'rgba(57,197,187,0.14)';
    let gridColor2 = 'rgba(255,235,59,0.12)';

    if (trackId.includes('void') || trackId.includes('glitch')) {
      // Volcanic / Danger theme
      skyColor1 = '#090101';
      skyColor2 = '#2a0a0e';
      skyColor3 = '#420f12';
      skyColor4 = '#080101';
      gridColor1 = 'rgba(231,76,60,0.18)';
      gridColor2 = 'rgba(230,126,34,0.14)';
    } else if (trackId.includes('portal') || trackId.includes('ritual')) {
      // Void / Portal theme
      skyColor1 = '#000808';
      skyColor2 = '#0a2e2f';
      skyColor3 = '#0f4244';
      skyColor4 = '#010c0d';
      gridColor1 = 'rgba(57,197,187,0.22)';
      gridColor2 = 'rgba(46,204,113,0.14)';
    } else {
      // Synthwave / Neon Classic theme
      skyColor1 = '#08010f';
      skyColor2 = '#1b022b';
      skyColor3 = '#2c043e';
      skyColor4 = '#04010a';
      gridColor1 = 'rgba(57,197,187,0.18)';
      gridColor2 = 'rgba(241,12,241,0.12)';
    }

    const sky = ctx.createLinearGradient(0, 0, 0, this.height);
    sky.addColorStop(0, skyColor1);
    sky.addColorStop(0.34, skyColor2);
    sky.addColorStop(0.58, skyColor3);
    sky.addColorStop(1, skyColor4);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, this.width, this.height);

    const horizon = this.getRaceCameraHorizon();
    const trackImage = this.images.trackNexus;
    if (trackImage?.complete && trackImage.naturalWidth) {
      ctx.globalAlpha = 0.12;
      ctx.drawImage(trackImage, 0, -this.height * 0.42, this.width, this.height * 1.7);
      ctx.globalAlpha = 1;
    }

    ctx.fillStyle = gridColor1;
    for (let i = 0; i < 9; i += 1) {
      const x = (i / 8) * this.width;
      ctx.beginPath();
      ctx.moveTo(this.width / 2, horizon + 8);
      ctx.lineTo(x, this.height);
      ctx.lineTo(x + 1, this.height);
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = gridColor2;
    ctx.lineWidth = 1;
    for (let y = horizon + 24; y < this.height; y += 34) {
      const width = (y - horizon) * 1.9;
      ctx.beginPath();
      ctx.moveTo(this.width / 2 - width, y);
      ctx.lineTo(this.width / 2 + width, y);
      ctx.stroke();
    }
  }

  drawUniverseRaceBackdrop(ctx, environment) {
    const horizon = this.getRaceCameraHorizon();
    const sky = ctx.createLinearGradient(0, 0, 0, horizon + 22);
    sky.addColorStop(0, environment.sky);
    sky.addColorStop(1, environment.fog || environment.sky);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, this.width, this.height);
    const ground = ctx.createLinearGradient(0, horizon, 0, this.height);
    ground.addColorStop(0, mixRaceEnvironmentColor(environment.ground, environment.fog || environment.sky, .36));
    ground.addColorStop(1, environment.ground);
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizon, this.width, this.height - horizon);

    if (['coast', 'ocean'].includes(environment.theme)) {
      ctx.fillStyle = mixRaceEnvironmentColor(environment.sky, environment.accent, .34);
      ctx.fillRect(0, horizon - 3, this.width, this.height * .075);
      ctx.fillStyle = `${environment.shoulder}99`;
      for (let index = 0; index < 4; index += 1) {
        ctx.fillRect(0, horizon + 5 + index * 9, this.width, 1 + index * .4);
      }
    } else if (['industrial', 'laboratory', 'orbital', 'clockwork'].includes(environment.theme)) {
      ctx.strokeStyle = `${environment.shoulder}35`;
      ctx.lineWidth = 1;
      for (let index = -4; index <= 4; index += 1) {
        ctx.beginPath();
        ctx.moveTo(this.width / 2 + index * 16, horizon);
        ctx.lineTo(this.width / 2 + index * this.width * .18, this.height);
        ctx.stroke();
      }
    }

    if(this.panorama2D===undefined)this.panorama2D=racePanorama(this.track,environment,ctx.canvas?.ownerDocument);
    if(this.panorama2D)projectPanorama(ctx,this.panorama2D,this.player.angle-this.gridHeading,this.width,horizon);

    // Very large sky landmarks form the 2D panorama. This is a simplified
    // silhouette of the shared landmark, not another canonical scene asset.
    (environment.landmarks || []).filter(landmark => landmark.kind === 'halo-ring' || landmark.height > 700)
      .forEach(landmark => this.drawUniverseLandmark2D(ctx, landmark, {
        x: this.width * .64 + Math.sin(this.player.angle) * this.width * .055,
        y: horizon + this.height * .10,
        width: this.width * .38, height: this.height * .90,
        rotation: -.18 + Math.sin(this.player.angle) * .05, alpha: .86
      }));
  }

  getUniverseLandmarkProjections() {
    if (!this.track.environment) return [];
    return (getKartTrackEnvironment(this.track).landmarks || []).flatMap(landmark => {
      if (landmark.kind === 'halo-ring' || landmark.height > 700) return [];
      const point = this.projectToRearCamera({ x: landmark.x, y: landmark.z });
      if (!point) return [];
      const width = clamp((landmark.width || 38) * (landmark.scale || 1) * point.scale, 10, this.width * .46);
      const height = clamp((landmark.height || 80) * (landmark.scale || 1) * point.scale, 14, this.height * .7);
      // The continuous sprite road is wider than its world-space centerline.
      // Keep scenery outside its visible verge without moving simulation data.
      const side = point.lateral >= 0 ? 1 : -1;
      const center = this.width / 2 + this.getRoadCurveOffset(point.t);
      const verge = center + side * (this.getRearRoadHalfWidth(point.t) + width * .42 + 8);
      const x = side < 0 ? Math.min(point.x, verge) : Math.max(point.x, verge);
      if (x + width < 0 || x - width > this.width) return [];
      return [{ landmark, projection: { ...point, x, width, height, alpha: lerp(.64, 1, point.t) } }];
    }).sort((a, b) => b.projection.forward - a.projection.forward);
  }

  drawUniverseRaceLandmarks(ctx) {
    this.getUniverseLandmarkProjections().forEach(({ landmark, projection }) => {
      this.drawUniverseLandmark2D(ctx, landmark, projection);
    });
  }

  drawUniverseLandmark2D(ctx, landmark, projection) {
    const { width: w, height: h } = projection;
    if (!(w > 0 && h > 0)) return;
    const color = landmark.color || '#647687';
    const accent = landmark.accent || color;
    const shadow = mixRaceEnvironmentColor(color, '#081019', .56);
    const light = mixRaceEnvironmentColor(color, '#ffffff', .22);
    ctx.save();
    ctx.translate(projection.x, projection.y);
    if (projection.rotation) ctx.rotate(projection.rotation);
    ctx.globalAlpha = projection.alpha ?? 1;
    const polygon = (points, fill) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      points.forEach(([x, y], index) => index ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h));
      ctx.closePath(); ctx.fill();
    };
    const box = (x, y, width, height, fill) => {
      ctx.fillStyle = fill; ctx.fillRect(x * w, y * h, width * w, height * h);
    };
    const oval = (x, y, rx, ry, fill) => {
      ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x * w, y * h, rx * w, ry * h, 0, 0, TAU); ctx.fill();
    };
    const line = (points, stroke = accent, thickness = 2) => {
      ctx.strokeStyle = stroke; ctx.lineWidth = thickness; ctx.beginPath();
      points.forEach(([x, y], index) => index ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h));
      ctx.stroke();
    };
    const kind = landmark.kind;
    if (kind === 'quorum') {
      oval(0, -.08, .46, .08, shadow);
      for (const i of [-2, -1, 0, 1, 2]) {
        const x = i * .19, top = -.94 + Math.abs(i) * .17;
        polygon([[x - .09, -.07], [x - .04, top], [x + .04, top], [x + .09, -.07]], i % 2 ? color : light);
        polygon([[x - .05, top], [x, top - .06], [x + .05, top]], accent);
      }
      oval(0, -.44, .055, .17, '#77f2ff');
    } else if (kind === 'toll-gate') {
      for (const x of [-.5, .38]) box(x, -1, .12, 1, color);
      box(-.5, -.94, 1, .11, shadow);
      for (const i of [-1, 0, 1]) {
        const x = i * .24;
        box(x - .012, -.83, .024, .36, accent);
        box(x - .085, -.58, .17, .29, color);
        box(x - .048, -.42, .096, .06, '#ffe5a7');
      }
    } else if (['ring', 'halo-ring', 'portal'].includes(kind)) {
      ctx.strokeStyle = color; ctx.lineWidth = Math.max(3, w * (kind === 'halo-ring' ? .045 : .09));
      ctx.beginPath(); ctx.ellipse(0, -h * .5, w * .43, h * .46, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = accent; ctx.lineWidth = Math.max(1, w * .012);
      ctx.beginPath(); ctx.ellipse(0, -h * .5, w * .39, h * .46, 0, 0, TAU); ctx.stroke();
      if (kind !== 'halo-ring') for (let index = 0; index < 7; index += 1) {
        const angle = index / 7 * TAU;
        oval(Math.cos(angle) * .43, -.5 + Math.sin(angle) * .46, .025, .025, accent);
      }
    } else if (kind === 'forerunner') {
      polygon([[-.5, 0], [-.34, -.84], [-.15, -1], [.32, -.9], [.5, 0]], color);
      polygon([[-.36, -.04], [-.22, -.68], [.18, -.72], [.32, -.04]], shadow);
      polygon([[-.14, 0], [-.11, -.45], [.1, -.48], [.17, 0]], '#08131b');
      line([[-.31, -.12], [-.2, -.67], [.17, -.7], [.29, -.14]], accent, Math.max(1, w * .018));
      polygon([[.32, -.9], [.5, 0], [.37, -.05], [.22, -.84]], light);
    } else if (kind === 'bulkhead') {
      box(-.5, -1, 1, 1, shadow); box(-.38, -.86, .76, .86, color);
      box(-.2, -.63, .4, .63, '#101c22');
      for (let index = 0; index < 4; index += 1) {
        const inset = index * .065;
        line([[-.48 + inset, 0], [-.48 + inset, -.96 + inset], [.48 - inset, -.96 + inset], [.48 - inset, 0]], index % 2 ? shadow : light, Math.max(2, w * .025));
      }
      box(-.14, -.72, .28, .035, accent);
    } else if (kind === 'sandstone-terrace' || kind === 'pyramid') {
      if (kind === 'pyramid') {
        polygon([[-.5, 0], [0, -1], [.5, 0]], color);
        polygon([[0, -1], [.5, 0], [.1, 0]], shadow);
      } else {
        polygon([[-.5, 0], [-.4, -.86], [-.16, -1], [-.14, 0]], color);
        polygon([[.14, 0], [.16, -1], [.4, -.86], [.5, 0]], color);
        box(-.2, -.55, .4, .1, shadow); box(-.5, -.1, 1, .1, light);
      }
    } else if (['crystal', 'spire'].includes(kind)) {
      polygon([[-.25, 0], [-.5, -.65], [0, -1], [.46, -.62], [.2, 0]], color);
      polygon([[0, -1], [.46, -.62], [.2, 0], [.05, -.62]], light);
      line([[-.25, -.05], [.05, -.62], [0, -.98]], accent, Math.max(1, w * .025));
    } else if (['tree', 'palm', 'voxel-tree', 'mushroom'].includes(kind)) {
      box(-.065, -.62, .13, .62, kind === 'mushroom' ? light : shadow);
      if (kind === 'palm') {
        for (const side of [-1, 1]) {
          polygon([[0, -.82], [side * .46, -.68], [side * .3, -.94]], color);
          polygon([[0, -.82], [side * .45, -.48], [side * .22, -.76]], color);
        }
        polygon([[-.06, -.75], [0, -1], [.1, -.8]], light);
      } else if (kind === 'voxel-tree') {
        box(-.48, -.84, .96, .42, color); box(-.3, -1, .6, .24, light);
      } else if (kind === 'mushroom') {
        oval(0, -.7, .49, .28, color);
        oval(-.2, -.77, .09, .07, accent); oval(.19, -.65, .11, .07, accent);
      } else {
        oval(-.19, -.6, .3, .25, color); oval(.2, -.67, .29, .26, color);
        oval(0, -.83, .31, .18, light);
      }
    } else if (['rock', 'mountain', 'canyon', 'checker-hill'].includes(kind)) {
      const outline = [[-.5, 0], [-.42, -.56], [-.18, -.87], [.12, -1], [.39, -.58], [.5, 0]];
      polygon(outline, color);
      polygon([[.12, -1], [.39, -.58], [.5, 0], [.12, -.18], [-.02, -.64]], shadow);
      if (kind === 'checker-hill') {
        ctx.save(); ctx.beginPath();
        outline.forEach(([x, y], index) => index ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h));
        ctx.closePath(); ctx.clip();
        for (let row = 0; row < 5; row += 1) for (let column = 0; column < 5; column += 1) {
          if ((row + column) % 2 === 0) box(-.5 + column * .2, -1 + row * .2, .2, .2, light);
        }
        ctx.restore(); line([[-.42, -.56], [-.18, -.87], [.12, -1], [.39, -.58]], accent, Math.max(3, h * .06));
      }
    } else if (['industrial', 'reactor', 'pipe'].includes(kind)) {
      box(-.3, -.87, .6, .87, color); oval(0, -.87, .3, .11, light);
      box(.17, -.83, .13, .79, shadow); box(-.2, -.62, .37, .12, accent);
      if (kind !== 'pipe') {
        box(-.5, -.25, 1, .25, shadow);
        box(-.47, -.8, .14, .65, color); box(.33, -.62, .14, .47, color);
        line([[-.42, -.81], [-.42, -.94], [-.16, -.94]], accent);
      }
    } else if (['arch', 'gate', 'temple', 'ruins', 'castle'].includes(kind)) {
      box(-.5, -.78, .22, .78, color); box(.28, -.78, .22, .78, color);
      box(-.5, -.9, 1, .16, light);
      if (kind === 'temple') polygon([[-.5, -.9], [0, -1], [.5, -.9]], color);
      else if (kind === 'castle') {
        box(-.28, -.58, .56, .58, shadow);
        for (const x of [-.5, -.34, .28, .44]) box(x, -1, .07, .14, color);
      } else if (kind === 'ruins') {
        box(-.5, -.9, .2, .12, shadow); box(.35, -.78, .15, .16, shadow);
      } else line([[-.38, -.68], [-.38, -.8], [.38, -.8], [.38, -.68]], accent);
    } else if (['ship', 'frigate', 'antenna', 'dish'].includes(kind)) {
      if (kind === 'ship' || kind === 'frigate') {
        polygon([[-.5, -.33], [.5, -.24], [.33, 0], [-.3, 0]], color);
        box(-.15, -.62, .43, .3, shadow); box(-.01, -1, .04, .5, light);
        if (kind === 'ship') polygon([[.03, -.97], [.03, -.51], [.34, -.51]], accent);
      } else {
        box(-.04, -.94, .08, .94, shadow);
        if (kind === 'dish') oval(0, -.76, .45, .21, color);
        else line([[-.4, -.68], [.4, -.68], [0, -.87], [-.28, -.87], [.28, -.87]], light);
      }
    } else {
      box(-.46, -.82, .92, .82, color); box(.25, -.82, .21, .82, shadow);
      if (['house', 'hangar'].includes(kind)) polygon([[-.5, -.82], [0, -1], [.5, -.82]], light);
      else box(-.4, -1, .8, .18, light);
      if (kind === 'clock-tower') {
        oval(0, -.71, .23, .15, shadow);
        line([[0, -.82], [0, -.71], [.14, -.66]], accent, Math.max(1, w * .023));
      } else if (kind !== 'block') {
        for (let index = 0; index < 3; index += 1) box(-.3, -.68 + index * .19, .47, .045, accent);
      }
    }
    ctx.restore();
  }

  getRaceCameraHorizon() {
    return this.height * 0.34;
  }

  getRoadCurveOffset(depthT) {
    // The far end of the fallback road should already bend past the next
    // apex. A single waypoint can even point the wrong way after a lane change.
    const farWeight = Math.pow(1 - clamp(depthT, 0, 1), 1.35);
    const upcoming = this.getTrackPointAhead(this.getPlayerRoadAnchor(), 85 + farWeight * 240);
    const desired = Math.atan2(upcoming.y - this.player.y, upcoming.x - this.player.x);
    const delta = angleDelta(this.player.angle, desired);
    const driftPull = this.player.drift * Math.sign(delta || this.player.steerInput || 1) * 0.12;
    // Le bas de la route doit rester verrouille sous le kart. La courbe se
    // developpe vers l'horizon, sinon la chaussee glisse lateralement sous le
    // joueur et donne l'impression que le vehicule roule hors du decor.
    return clamp(
      (delta * 0.68 + driftPull) * farWeight * 300,
      -this.width * 0.42,
      this.width * 0.42
    );
  }

  drawRearRoad(ctx) {
    const environment = this.track.environment ? getKartTrackEnvironment(this.track) : null;
    const segments = this.getProjectedTrackSegments();
    // Une perspective continue reste toujours presente. Les segments issus de
    // la vraie topologie ne sont ajoutes que s'ils couvrent reellement la
    // profondeur de l'ecran; sur les virages serres, leur projection
    // euclidienne pouvait se reduire a une bande horizontale ou disparaitre.
    this.drawFallbackRearRoad(ctx);
    const startProjection = this.projectToRearCamera(this.track.start || this.track.waypoints[0]);
    if (startProjection) this.drawProjectedFinishLine(ctx, startProjection);
    const projectedPoints = segments.flatMap(segment => [segment.a, segment.b]);
    const minY = projectedPoints.length ? Math.min(...projectedPoints.map(point => point.y)) : 0;
    const maxY = projectedPoints.length ? Math.max(...projectedPoints.map(point => point.y)) : 0;
    const hasNearRoad = projectedPoints.some(point => point.t >= 0.62);
    const hasFarRoad = projectedPoints.some(point => point.t <= 0.28);
    const hasUsefulCoverage = segments.length >= 6
      && hasNearRoad
      && hasFarRoad
      && maxY - minY >= this.height * 0.24;
    if (!hasUsefulCoverage || this.rally) {
      if (environment) this.drawUniverseRaceLandmarks(ctx);
      return;
    }

    ctx.save();
    ctx.globalAlpha = 0.58;
    const orderedSegments = segments
      .slice()
      .sort((a, b) => b.depth - a.depth);

    orderedSegments.forEach(segment => {
        const aWidth = segment.aWidth || segment.width;
        const bWidth = segment.bWidth || segment.width;

        // Left and right edges of start point A
        const axL = segment.a.x - aWidth * 0.5;
        const ayL = segment.a.y;
        const axR = segment.a.x + aWidth * 0.5;
        const ayR = segment.a.y;

        // Left and right edges of end point B
        const bxL = segment.b.x - bWidth * 0.5;
        const byL = segment.b.y;
        const bxR = segment.b.x + bWidth * 0.5;
        const byR = segment.b.y;

        // Draw main road surface polygon
        ctx.fillStyle = environment
          ? segment.index % 2 === 0 ? environment.road : mixRaceEnvironmentColor(environment.road, '#ffffff', .06)
          : segment.index % 2 === 0 ? '#34394a' : '#3d4356';
        ctx.beginPath();
        ctx.moveTo(axL, ayL);
        ctx.lineTo(bxL, byL);
        ctx.lineTo(bxR, byR);
        ctx.lineTo(axR, ayR);
        ctx.closePath();
        ctx.fill();

        // Draw red/white rumble strip borders
        const aBorderW = Math.max(3, aWidth * 0.055);
        const bBorderW = Math.max(3, bWidth * 0.055);
        ctx.fillStyle = environment
          ? segment.index % 2 === 0 ? environment.shoulder : mixRaceEnvironmentColor(environment.shoulder, environment.road, .35)
          : segment.index % 2 === 0 ? '#e74c3c' : '#ffffff';

        // Left border
        ctx.beginPath();
        ctx.moveTo(axL - aBorderW, ayL);
        ctx.lineTo(bxL - bBorderW, byL);
        ctx.lineTo(bxL, byL);
        ctx.lineTo(axL, ayL);
        ctx.closePath();
        ctx.fill();

        // Right border
        ctx.beginPath();
        ctx.moveTo(axR, ayR);
        ctx.lineTo(bxR, byR);
        ctx.lineTo(bxR + bBorderW, byR);
        ctx.lineTo(axR + aBorderW, ayR);
        ctx.closePath();
        ctx.fill();

        // Draw center dashed yellow line
        if (segment.index % 2 === 0) {
          ctx.strokeStyle = environment?.accent || '#ffeb3b';
          ctx.lineWidth = Math.max(1.5, ((aWidth + bWidth) * 0.5) * 0.016);
          ctx.beginPath();
          ctx.moveTo(segment.a.x, segment.a.y);
          ctx.lineTo(segment.b.x, segment.b.y);
          ctx.stroke();
        }
      });

    ctx.lineCap = 'round';
    [
      { side: -1, color: environment ? `${environment.shoulder}e0` : 'rgba(57,197,187,0.88)', width: 4.5 },
      { side: 1, color: environment ? `${environment.shoulder}e0` : 'rgba(57,197,187,0.88)', width: 4.5 },
      { side: 0, color: environment ? `${environment.accent}b3` : 'rgba(255,235,59,0.7)', width: 2.5, dash: [18, 18] }
    ].forEach(edge => {
      ctx.strokeStyle = edge.color;
      ctx.lineWidth = edge.width;
      ctx.setLineDash(edge.dash || []);
      ctx.beginPath();
      orderedSegments
        .slice()
        .sort((a, b) => b.depth - a.depth)
        .forEach((segment, index) => {
          const width = (segment.aWidth || segment.width) * 0.5;
          const x = segment.a.x + edge.side * width;
          const y = segment.a.y;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
      ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.restore();
    if (environment) this.drawUniverseRaceLandmarks(ctx);
  }

  getPlayerRoadAnchor() {
    if ((this.track.waypoints || []).length < 2) return null;
    return this.getKartRoadAnchor(this.player);
  }

  getTrackPointAhead(anchor, distanceAhead) {
    const points = this.track.waypoints || [];
    if (!anchor || points.length < 2) return null;
    let segmentIndex = anchor.segment;
    let t = anchor.t;
    let remaining = distanceAhead;
    for (let guard = 0; guard < points.length * 3; guard += 1) {
      const point = points[segmentIndex];
      const next = points[(segmentIndex + 1) % points.length];
      const segmentLength = Math.max(1, distance(point, next));
      const available = segmentLength * (1 - t);
      if (remaining <= available) {
        const localT = t + remaining / segmentLength;
        return {
          x: lerp(point.x, next.x, localT),
          y: lerp(point.y, next.y, localT),
          segmentIndex
        };
      }
      remaining -= available;
      segmentIndex = (segmentIndex + 1) % points.length;
      t = 0;
    }
    return points[segmentIndex] ? { ...points[segmentIndex], segmentIndex } : null;
  }

  getProjectedTrackSegments() {
    const points = this.track.waypoints || [];
    if (points.length < 2) return [];
    const anchor = this.getPlayerRoadAnchor();
    if (!anchor) return [];
    const samples = [];
    for (let forward = 22; forward <= 720; forward += 46) {
      const sample = this.getTrackPointAhead(anchor, forward);
      if (sample) samples.push(sample);
    }

    const projected = samples.map(sample => ({
      source: sample,
      p: this.projectToRearCamera(sample)
    }));
    const segments = [];
    for (let i = 0; i < projected.length; i += 1) {
      const current = projected[i];
      const next = projected[(i + 1) % projected.length];
      if (!current.p || !next.p) continue;
      if (Math.abs(current.p.forward - next.p.forward) > 130) continue;
      const dx = next.p.x - current.p.x;
      const dy = next.p.y - current.p.y;
      const len = Math.hypot(dx, dy) || 1;
      const aWidth = this.getRearRoadVisualWidth(current.p.scale, current.p.t);
      const bWidth = this.getRearRoadVisualWidth(next.p.scale, next.p.t);
      segments.push({
        a: current.p,
        b: next.p,
        width: (aWidth + bWidth) * 0.5,
        aWidth,
        bWidth,
        depth: (current.p.forward + next.p.forward) * 0.5,
        index: current.source.segmentIndex,
        normalX: -dy / len,
        normalY: dx / len
      });
    }
    return segments;
  }

  getRearRoadVisualWidth(scale, perspectiveT) {
    const cameraWidthBoost = lerp(1.35, 3.35, perspectiveT ** 0.85);
    return clamp(this.track.roadWidth * scale * cameraWidthBoost, 42, this.width * 0.92);
  }

  drawProjectedFinishLine(ctx, p) {
    const width = Math.max(64, this.getRearRoadVisualWidth(p.scale, p.t) * 0.82);
    const height = Math.max(6, 7 * p.scale);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(-0.04 + Math.sin(this.time * 2) * 0.01);
    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    ctx.fillRect(-width / 2, -height / 2, width, height);
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    const cells = 12;
    for (let i = 0; i < cells; i += 1) {
      if (i % 2 === 0) ctx.fillRect(-width / 2 + (i * width) / cells, -height / 2, width / cells, height);
    }
    ctx.restore();
  }

  // Use one projection for paint, lane signs, roadside props and the kart.
  // A wider camera on the broad Nexus tracks keeps both fork signs visible.
  // Its framing stays fixed when the shoulders are extended.
  getRearRoadHalfWidth(t) {
    const framing = lerp(96, this.track.previousRoadWidth ?? 96, .8);
    return lerp(42, 470, t ** 1.08) * this.track.roadWidth / framing;
  }

  drawFallbackRearRoad(ctx) {
    const environment = this.track.environment ? getKartTrackEnvironment(this.track) : null;
    const horizon = this.getRaceCameraHorizon();
    const centerX = this.width / 2;
    const roadBottom = this.height + 32;
    const segments = 18;
    for (let i = segments; i > 0; i -= 1) {
      const t0 = (i - 1) / segments;
      const t1 = i / segments;
      const y0 = lerp(horizon, roadBottom, t0 ** 1.65);
      const y1 = lerp(horizon, roadBottom, t1 ** 1.65);
      const w0 = this.getRearRoadHalfWidth(t0);
      const w1 = this.getRearRoadHalfWidth(t1);
      const c0 = centerX + this.getRoadCurveOffset(t0);
      const c1 = centerX + this.getRoadCurveOffset(t1);
      if (environment) {
        const shoulder0 = lerp(3, 22, t0), shoulder1 = lerp(3, 22, t1);
        ctx.fillStyle = environment.shoulder;
        ctx.beginPath();
        ctx.moveTo(c0 - w0 - shoulder0, y0);
        ctx.lineTo(c0 + w0 + shoulder0, y0);
        ctx.lineTo(c1 + w1 + shoulder1, y1);
        ctx.lineTo(c1 - w1 - shoulder1, y1);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = environment
        ? i % 2 === 0 ? environment.road : mixRaceEnvironmentColor(environment.road, '#ffffff', .055)
        : i % 2 === 0 ? '#303443' : '#272b39';
      ctx.beginPath();
      ctx.moveTo(c0 - w0, y0);
      ctx.lineTo(c0 + w0, y0);
      ctx.lineTo(c1 + w1, y1);
      ctx.lineTo(c1 - w1, y1);
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = environment ? `${environment.shoulder}cc` : 'rgba(57,197,187,0.72)';
    ctx.lineWidth = 4;
    [-1, 1].forEach(side => {
      ctx.beginPath();
      for (let i = 0; i <= segments; i += 1) {
        const t = i / segments;
        const y = lerp(horizon, roadBottom, t ** 1.65);
        const w = this.getRearRoadHalfWidth(t);
        const c = centerX + this.getRoadCurveOffset(t);
        if (i === 0) ctx.moveTo(c + side * w, y);
        else ctx.lineTo(c + side * w, y);
      }
      ctx.stroke();
    });

    ctx.strokeStyle = environment ? `${environment.accent}99` : 'rgba(255,235,59,0.5)';
    ctx.lineWidth = 3;
    ctx.setLineDash([24, 26]);
    ctx.beginPath();
    for (let i = 0; i <= segments; i += 1) {
      const t = i / segments;
      const y = lerp(horizon, roadBottom, t ** 1.65);
      const c = centerX + this.getRoadCurveOffset(t);
      if (i === 0) ctx.moveTo(c, y);
      else ctx.lineTo(c, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

  }

  projectToRearCamera(point) {
    const dx = point.x - this.player.x;
    const dy = point.y - this.player.y;
    const forward = Math.cos(this.player.angle) * dx + Math.sin(this.player.angle) * dy;
    const lateral = -Math.sin(this.player.angle) * dx + Math.cos(this.player.angle) * dy;
    if (forward < 18 || forward > 690) return null;
    const t = 1 - clamp(forward / 690, 0, 1);
    const horizon = this.getRaceCameraHorizon();
    const y = lerp(horizon + 4, this.height - 86, t ** 1.58);
    const roadHalf = lerp(42, 390, t ** 1.08);
    const x = this.width / 2 + lateral * (roadHalf / 125);
    const scale = lerp(0.22, 1.42, t ** 1.12);
    if (x < -this.width * 1.5 || x > this.width * 2.5) return null;
    return { x, y, scale, t, forward, lateral };
  }

  // A road attachment has a segment and a position across that segment.
  // Never project an overpass onto the other arm of a figure eight.
  projectRoadObject(point, index, behind = 16) {
    const {waypoints,pathMetrics,roadWidth}=this.track;
    const a=waypoints[index];
    const location=a?{...projectPointToSegment(a,waypoints[(index+1)%waypoints.length],point.x,point.y),segment:index}:
      this.getClosestRoadPoint(point.x,point.y);
    const origin=this.getPlayerRoadAnchor();
    const delta=this.getRouteProgress(location)-this.getRouteProgress(origin);
    const gap=((delta+1.5)%1-.5)*pathMetrics.totalLength;
    if(gap < -behind)return null;
    const across=(point.y-location.y)*Math.cos(location.angle)-(point.x-location.x)*Math.sin(location.angle);
    const p=this.projectRallyRoad(gap,across/roadWidth);
    return p?{...p,forward:gap,lateral:across}:null;
  }

  // Place the split on the same curved scanlines as the continuous 2D road.
  // Projecting straight onto the camera plane would cut across a hairpin.
  projectRallyRoad(gap, across, h = 0, signCenter = null) {
    const horizon = this.getRaceCameraHorizon();
    const range = this.height + 32 - horizon;
    const t = ((this.height - 92 - horizon) / range) ** (1 / 1.65) - gap / 510;
    if (t < 0 || t > 1.15) return null;
    // A sign follows the scanline at its foot. Scale its face uniformly,
    // otherwise the wide road projection stretches the arrows sideways.
    const lateral = 2 * (signCenter ?? across) * this.getRearRoadHalfWidth(t);
    const face = signCenter == null ? 0 : (across - signCenter) * this.track.roadWidth * 3 * t;
    return {
      x: this.width / 2 + this.getRoadCurveOffset(t) + lateral + face,
      y: horizon + range * t ** 1.65 - h * (signCenter == null ? 2 : 3) * t,
      t,scale:lerp(.19,1.42,t**1.12),roadScale:2*this.getRearRoadHalfWidth(t)/this.track.roadWidth
    };
  }

  drawProjectedRaceObjects(ctx, guide) {
    for (const turn of this.track.turns) {
      const gap = ((turn.progress - this.player.routeProgress + 1.5) % 1 - .5) * this.track.pathMetrics.totalLength;
      if (gap < -210 || gap > 510) continue;
      const inside = turn.inner / this.track.roadWidth, outside = turn.outer / this.track.roadWidth;
      for (const { start, end, color } of turn.kerbs) {
        const a = this.projectRallyRoad(gap + start, inside), b = this.projectRallyRoad(gap + end, inside);
        const c = this.projectRallyRoad(gap + end, outside), d = this.projectRallyRoad(gap + start, outside);
        if (!a || !b || !c || !d) continue;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
        ctx.closePath();
        ctx.fill();
      }
    }
    for (const fork of this.rally?.forks || []) {
      const gap = (fork.progress - this.player.routeProgress) * this.track.pathMetrics.totalLength;
      if (gap < -fork.span - 160 || gap > 430 + fork.span) continue;
      for (const layer of [fork.quads, fork.signs]) {
        for (const { points, color, center } of layer) {
          const corners = points.map(p => this.projectRallyRoad(gap + p.along, p.across, p.h, center));
          if (corners.includes(null)) continue;
          ctx.fillStyle = color;
          ctx.beginPath();
          corners.forEach(p => ctx.lineTo(p.x, p.y));
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    const projected = [];
    for (const point of this.getScoutLine()) {
      const p = this.projectToRearCamera(point);
      if (p) projected.push({ type: 'scout', p, source: point });
    }
    const marker = this.trial?.markers[this.player.nextLapGate - 1];
    if (marker) {
      const gap = ((marker.progress - this.player.routeProgress + 1) % 1) * this.track.pathMetrics.totalLength;
      const p = this.projectToRearCamera(marker);
      if (p && gap < 490) projected.push({ type: 'timer', p, source: marker });
    }
    for (const gate of this.passages?.gates || []) {
      if (this.passages.seen & (1 << gate.id)) continue;
      const p = this.projectRoadObject(gate,gate.index);
      if (p && p.forward < 490) projected.push({ type: 'passage', p, source: gate });
    }
    for (const pad of this.track.routeChoices) {
      if (!this.isRouteChoiceOpen(pad)) continue;
      const gap = ((pad.progress - this.player.routeProgress + 1) % 1) * this.track.pathMetrics.totalLength;
      if (gap > 490) continue;
      const p = this.projectToRearCamera(pad);
      if (p) projected.push({ type: 'choice', p, source: pad });
      if (this.isLinkedRoute(pad)) {
        for (const light of pad.lights) {
          const point = this.projectToRearCamera(light);
          if (point) projected.push({ type: 'link', p: point, source: pad });
        }
      }
    }
    (this.track.surfaceZones || []).forEach(zone => {
      const p = this.projectToRearCamera(zone);
      if (p) projected.push({ type: 'surface', p, source: zone });
    });
    (this.objective?.markers || []).forEach(marker => {
      if (marker.collected) return;
      const p = this.projectToRearCamera(marker);
      if (p) projected.push({ type: 'objective', p, source: marker });
    });
    this.track.boostPads.forEach(pad => {
      const p = this.projectToRearCamera(pad);
      if (p) projected.push({ type: 'boost', p, source: pad });
    });
    this.track.itemBoxes.forEach(box => {
      if (box.respawn > 0) return;
      const p = this.projectToRearCamera(box);
      if (p) projected.push({ type: 'item', p, source: box });
    });
    (this.track.fragmentPickups || []).forEach(fragment => {
      if (fragment.collected) return;
      const p = this.projectToRearCamera(fragment);
      if (p) projected.push({ type: 'fragment', p, source: fragment });
    });
    this.track.hazards.forEach(hazard => {
      const p = this.projectToRearCamera(hazard);
      if (p) projected.push({ type: 'hazard', p, source: hazard });
    });
    this.projectiles.forEach(projectile => {
      const p = this.projectToRearCamera(projectile);
      if (p) projected.push({ type: 'projectile', p, source: projectile });
    });
    this.opponents.forEach(kart => {
      const p = this.projectToRearCamera(kart);
      if (p) projected.push({ type: 'opponent', p, source: kart });
    });
    const ghost = this.trial?.ghost;
    if (ghost) {
      const p = this.projectToRearCamera(ghost);
      if (p) projected.push({ type: 'ghost', p, source: ghost });
    }
    projected
      // Painter order: les elements eloignes passent avant les proches.
      .sort((a, b) => b.p.forward - a.p.forward)
      .forEach(entry => {
        if (entry.type === 'timer') {
          const { x, y, scale, t } = entry.p;
          const half = this.track.roadWidth * lerp(42, 390, t ** 1.08) / 250;
          ctx.save();
          ctx.fillStyle = '#9bf8ff';
          ctx.fillRect(x - half, y, half * 2, 2 * scale);
          for (const side of [-1, 1]) ctx.fillRect(x + side * half, y - 28 * scale, 4 * scale, 28 * scale);
          ctx.restore();
        }
        if (entry.type === 'passage') {
          const radius = entry.source.radius * entry.p.roadScale;
          drawPassage(ctx, entry.p.x, entry.p.y, radius, 0, .45);
        }
        if (entry.type === 'choice') {
          const radius = entry.source.r * lerp(42, 390, entry.p.t ** 1.08) / 125;
          drawRoutePad(ctx, entry.source, entry.p, radius);
        }
        if (entry.type === 'scout') {
          const { x, y, scale } = entry.p;
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(scale, scale * 0.62);
          ctx.rotate(entry.source.angle - this.player.angle);
          ctx.beginPath();
          ctx.moveTo(-10, 5);
          ctx.lineTo(0, -4);
          ctx.lineTo(10, 5);
          ctx.strokeStyle = '#220d41';
          ctx.lineWidth = 9;
          ctx.stroke();
          ctx.strokeStyle = '#efb1ff';
          ctx.lineWidth = 5;
          ctx.stroke();
          ctx.restore();
        }
        if (entry.type === 'link') {
          const { x, y, scale } = entry.p;
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(scale, scale * 0.62);
          ctx.fillStyle = entry.source.kind === 'boost' ? '#65f6ff' : '#ffcd70';
          ctx.fillRect(-10, -3, 20, 6);
          ctx.fillRect(-3, -10, 6, 20);
          ctx.restore();
        }
        if (entry.type === 'opponent') this.drawProjectedOpponent(ctx, entry.source, entry.p);
        if (entry.type === 'ghost') {
          ctx.save();
          ctx.globalAlpha = 0.55;
          this.drawProjectedOpponent(ctx, { ...entry.source, name: this.lang === 'en' ? 'Ghost' : 'Fantôme' }, entry.p);
          ctx.restore();
        }
        if (entry.type === 'surface') this.drawProjectedSurfaceZone(ctx, entry.source, entry.p);
        if (entry.type === 'objective') this.drawProjectedObjectiveMarker(ctx, entry.source, entry.p);
        if (guide?.point && entry.source === guide.point) {
          const rise = entry.type === 'opponent' ? 76 + kartJumpHeight(entry.source.air) : 52;
          drawObjectivePin(ctx, entry.p.x, entry.p.y - rise * entry.p.scale, Math.max(7, 14 * entry.p.scale), guide.color);
        }
        if (entry.type === 'boost') this.drawProjectedBoostPad(ctx, entry.p);
        if (entry.type === 'item') this.drawProjectedItemBox(ctx, entry.p);
        if (entry.type === 'fragment') this.drawProjectedTrackFragment(ctx, entry.p);
        if (entry.type === 'hazard') this.drawProjectedHazard(ctx, entry.source, entry.p);
        if (entry.type === 'projectile') this.drawProjectedProjectile(ctx, entry.source, entry.p);
      });
    this.drawParticles(ctx);
  }

  drawProjectedBoostPad(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(p.scale, p.scale * 0.42);
    ctx.fillStyle = 'rgba(57,197,187,0.34)';
    ctx.strokeStyle = '#39c5bb';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-38, -16, 76, 32, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#d8fffb';
    ctx.fillRect(-24, -4, 48, 8);
    ctx.restore();
  }

  drawProjectedSurfaceZone(ctx, zone, p) {
    const colors = {
      ice: ['rgba(168,247,239,0.16)', '#a8f7ef'],
      slow: ['rgba(160,70,255,0.14)', '#9b59b6'],
      jump: ['rgba(255,235,59,0.14)', '#ffeb3b'],
      portal: ['rgba(57,197,187,0.14)', '#39c5bb']
    };
    const [fill, stroke] = colors[zone.type] || ['rgba(255,255,255,0.1)', '#d8fffb'];
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(p.scale, p.scale * 0.42);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(18, zone.r * 0.86), Math.max(8, zone.r * 0.34), 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    if (zone.type === 'jump') {
      ctx.fillStyle = stroke;
      ctx.fillRect(-18, -3, 36, 6);
    }
    if (zone.type === 'portal') {
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(12, zone.r * 0.42), Math.max(5, zone.r * 0.2), 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawProjectedItemBox(ctx, p) {
    const pulse = 1 + Math.sin(this.time * 5) * 0.08;
    ctx.save();
    ctx.translate(p.x, p.y - 20 * p.scale);
    ctx.scale(p.scale * pulse, p.scale * pulse);
    const frame = Math.floor(this.time * 6) % 4;
    if (!drawSheetFrame(ctx, this.images.kartItems, 7, 6, frame, 0, -24, -24, 48, 48)) {
      ctx.rotate(this.time * 1.3);
      ctx.fillStyle = 'rgba(255,235,59,0.22)';
      ctx.strokeStyle = '#ffeb3b';
      ctx.lineWidth = 3;
      ctx.fillRect(-18, -18, 36, 36);
      ctx.strokeRect(-18, -18, 36, 36);
      ctx.fillStyle = '#ffeb3b';
      ctx.font = 'bold 22px Share Tech Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('?', 0, 8);
    }
    ctx.restore();
  }

  drawProjectedTrackFragment(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y - 18 * p.scale);
    ctx.scale(p.scale, p.scale);
    ctx.rotate(this.time * 1.8);
    ctx.fillStyle = 'rgba(255,235,59,0.22)';
    ctx.strokeStyle = '#ffeb3b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(12, 0);
    ctx.lineTo(0, 14);
    ctx.lineTo(-12, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawProjectedObjectiveMarker(ctx, marker, p) {
    const isPortal = this.objective?.type === 'closePortals';
    ctx.save();
    ctx.translate(p.x, p.y - 24 * p.scale);
    ctx.scale(p.scale, p.scale);
    ctx.globalAlpha = 0.85 + Math.sin(this.time * 8) * 0.1;
    ctx.strokeStyle = isPortal ? '#39c5bb' : '#ffeb3b';
    ctx.fillStyle = isPortal ? 'rgba(57,197,187,0.2)' : 'rgba(255,235,59,0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isPortal ? '#a8f7ef' : '#ffeb3b';
    ctx.font = 'bold 18px Share Tech Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(isPortal ? 'P' : 'F', 0, 7);
    ctx.restore();
  }

  drawProjectedHazard(ctx, hazard, p) {
    const activeRadius = this.getHazardRadius(hazard) * p.scale;
    ctx.fillStyle = 'rgba(231,76,60,0.2)';
    ctx.strokeStyle = hazard.temporary ? '#ffeb3b' : '#e74c3c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, activeRadius * 1.35, activeRadius * 0.48, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  drawProjectedProjectile(ctx, projectile, p) {
    ctx.save();
    ctx.translate(p.x, p.y - 18 * p.scale);
    ctx.scale(p.scale, p.scale);
    ctx.rotate(Math.atan2(projectile.vy, projectile.vx));
    if (!drawSheetFrame(ctx, this.images.kartItems, 7, 6, 6, 1, -30, -12, 60, 24)) {
      ctx.fillStyle = projectile.color;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  drawProjectedOpponent(ctx, kart, p) {
    if (kart.air > 0) p = { ...p, y: p.y - kartJumpHeight(kart.air) * p.scale };
    const direction = getKartRelativeDirection(kart.angle, this.player.angle);
    if (this.drawCharacterKart2D(ctx, kart, p.x, p.y + 32 * p.scale, 94 * p.scale, 80 * p.scale, direction)) {
      ctx.save();
      ctx.fillStyle = '#eefdf9';
      ctx.font = `${Math.max(8, 10 * p.scale)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(kart.name, p.x, p.y - 62 * p.scale);
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.translate(p.x, p.y - 20 * p.scale);
    ctx.scale(p.scale, p.scale);
    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.beginPath();
    ctx.ellipse(0, 30, 28, 8, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = kart.color;
    ctx.strokeStyle = '#050307';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-22, -22, 44, 56, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#111723';
    ctx.fillRect(-14, -12, 28, 20);
    ctx.fillStyle = '#ffeb3b';
    ctx.fillRect(-16, 24, 32, 6);
    if (kart.boost > 0) {
      ctx.fillStyle = kart.color;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(-16, 34);
      ctx.lineTo(0, 66);
      ctx.lineTo(16, 34);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    ctx.fillStyle = '#d8fffb';
    ctx.font = `${Math.max(8, 10 * p.scale)}px Share Tech Mono, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(kart.name, p.x, p.y - 62 * p.scale);
  }

  drawRearPlayerKart(ctx) {
    const isDrifting = this.player.drift > 0.12;
    const sprite = this.images.kartDirections;
    let centerX = this.width / 2 + clamp(this.player.drift * Math.sign(this.getPlayerInput().turn || 0) * 34, -34, 34);
    if (this.rally || this.practice || this.passages) {
      const road = this.getPlayerRoadAnchor();
      const offset = (this.player.y - road.y) * Math.cos(road.angle) - (this.player.x - road.x) * Math.sin(road.angle);
      centerX = clamp(this.projectRallyRoad(0, offset / this.track.roadWidth).x, 109, this.width - 109);
    }
    const groundY = this.height - 92;
    const lift = kartJumpHeight(this.player.air) + (this.rally ? rallyLift(this.rally.forks, this.player) : 0);
    const baseY = groundY - lift * 2;
    if (lift > 0) {
      ctx.fillStyle = 'rgba(0,0,0,0.36)';
      ctx.beginPath();
      ctx.ellipse(centerX, groundY, 88 - lift, 12, 0, 0, TAU);
      ctx.fill();
    }
    const kartW = 218;
    const kartH = 142;
    const turn = this.getPlayerInput().turn || 0;
    const direction = this.player.spin > 0 ? Math.floor(this.time * 10) % 8 : turn < -.25 ? 7 : turn > .25 ? 1 : 0;
    const personalDrawn = this.drawCharacterKart2D(ctx, this.player, centerX, baseY + 8, kartW, kartH, direction);
    if (personalDrawn) {
      // Chassis is the exact orthographic export of the 3D model. Its pilot is
      // composed separately from that character's registered sprite.
    } else if (this.player.kartSpec?.heroId === 'arca_mirelle' && sprite?.complete && sprite.naturalWidth) {
      const cols = 4;
      const rows = 4;
      const frameW = sprite.naturalWidth / cols;
      const frameH = sprite.naturalHeight / rows;
      const turn = this.getPlayerInput().turn || 0;
      const row = 1;
      const col = this.player.spin > 0
        ? 3
        : turn < -0.25 || (isDrifting && turn < 0)
          ? 0
          : turn > 0.25 || (isDrifting && turn > 0)
            ? 3
            : Math.floor(this.time * (this.player.boost > 0 ? 10 : 5)) % 2 + 1;
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sprite, col * frameW, row * frameH, frameW, frameH, centerX - kartW / 2, baseY - kartH + 8, kartW, kartH);
      this.drawRearKartActionOverlay(ctx, centerX, baseY, kartW, kartH);
      ctx.restore();
    } else {
      ctx.fillStyle = this.player.color;
      ctx.strokeStyle = '#050307';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(centerX - 58, baseY - 88, 116, 98, 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#10131c';
      ctx.fillRect(centerX - 36, baseY - 64, 72, 36);
    }
    if (this.player.boost > 0) {
      ctx.save();
      const fireGrad = ctx.createLinearGradient(centerX, baseY + 8, centerX, this.height + 60);
      fireGrad.addColorStop(0, 'rgba(57, 197, 187, 0.95)');
      fireGrad.addColorStop(0.35, 'rgba(57, 197, 187, 0.55)');
      fireGrad.addColorStop(1, 'rgba(57, 197, 187, 0)');
      ctx.fillStyle = fireGrad;
      ctx.beginPath();
      const wobble = Math.sin(this.time * 26) * 12;
      ctx.moveTo(centerX - 36, baseY + 8);
      ctx.lineTo(centerX + wobble, this.height + 50);
      ctx.lineTo(centerX + 36, baseY + 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    if (this.player.air > 0) {
      ctx.strokeStyle = 'rgba(255,235,59,0.78)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(centerX, baseY - 58, 102, 50, 0, 0, TAU);
      ctx.stroke();
    }
    if (this.player.shield > 0) {
      ctx.save();
      const grad = ctx.createRadialGradient(centerX, baseY - 42, 20, centerX, baseY - 42, 120);
      grad.addColorStop(0, 'rgba(155, 89, 182, 0.02)');
      grad.addColorStop(0.75, 'rgba(155, 89, 182, 0.16)');
      grad.addColorStop(1, 'rgba(217, 182, 255, 0.86)');
      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(217, 182, 255, 0.92)';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = '#9b59b6';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.ellipse(centerX, baseY - 42, 122 + Math.sin(this.time * 9.5) * 4, 76 + Math.cos(this.time * 9.5) * 4, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  getCharacterImage(cache, source) {
    if (!source) return null;
    if (!cache.has(source)) {
      const image = new Image();
      image.src = source;
      cache.set(source, image);
    }
    const image = cache.get(source);
    return image.complete && image.naturalWidth > 0 ? image : null;
  }

  getCharacterDriverBust(spec, source, driver, ownerDocument = globalThis.document) {
    const frame = getKartDriverFrame(spec, source);
    if (!frame) return null;
    const key = `${spec.inlay?.id || ''}:${spec.spritePalette?.id || ''}|${spec.heroId}|${source}|${JSON.stringify(frame)}`;
    if (this.driverBusts.has(key)) return this.driverBusts.get(key);
    const makeCanvas = (width, height) => {
      const canvas = ownerDocument?.createElement('canvas')
        || (typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(width, height) : null);
      if (!canvas) return null;
      canvas.width = width; canvas.height = height;
      return canvas;
    };
    try {
      const trim = frame.trim || {};
      const fw = driver.naturalWidth / frame.columns, fh = driver.naturalHeight / frame.rows;
      const sw = Math.max(1, fw - (trim.left || 0) - (trim.right || 0));
      const sh = Math.max(1, fh - (trim.top || 0) - (trim.bottom || 0));
      const ratio = Math.min(1, 512 / Math.max(sw, sh));
      const cell = makeCanvas(Math.max(1, Math.round(sw * ratio)), Math.max(1, Math.round(sh * ratio)));
      const context = cell?.getContext('2d', { willReadFrequently: true });
      if (!context) return null;
      context.drawImage(paletteSpriteImage(driver, spec, frame), frame.col * fw + (trim.left || 0), frame.row * fh + (trim.top || 0), sw, sh, 0, 0, cell.width, cell.height);
      const bounds = getKartDriverBustBounds(context.getImageData(0, 0, cell.width, cell.height).data,
        cell.width, cell.height, frame.upperBodyRatio);
      if (!bounds) { this.driverBusts.set(key, null); return null; }
      const image = makeCanvas(bounds.width, bounds.height);
      const target = image?.getContext('2d');
      if (!target) return null;
      target.drawImage(cell, bounds.x, bounds.y, bounds.width, bounds.height, 0, 0, bounds.width, bounds.height);
      const bust = { image, width: bounds.width, height: bounds.height, source, heroId: spec.heroId };
      this.driverBusts.set(key, bust);
      return bust;
    } catch {
      this.driverBusts.set(key, null);
      return null;
    }
  }

  drawCharacterKart2D(ctx, kart, x, bottom, width, height, direction = 0) {
    const spec = kart.kartSpec;
    const fitted = spec?.vehicleIdentity?.fit || (this.practice && !!spec?.vehicleIdentity);
    const image = fitted
      ? raceKartFrame(spec,direction % 8,this.kartImages,ctx.canvas?.ownerDocument)
      : this.getCharacterImage(this.kartImages, spec?.sprite2D?.src);
    if (!image) return false;
    const liveryKey = `${spec.sprite2D.src}|${spec.livery?.sourceColor || ''}|${spec.color}`;
    if (!fitted && spec.livery && !this.kartLiveryImages.has(liveryKey)) {
      try { this.kartLiveryImages.set(liveryKey, recolorKartAtlas(image, spec)); }
      catch { this.kartLiveryImages.set(liveryKey, image); }
    }
    const kartImage = this.kartLiveryImages.get(liveryKey) || image;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    let helmet;
    if(spec.crossingDriver){
      const key=[spec.crossingDriver,spec.spritePalette?.id,direction].join('|');
      if(!this.driverBusts.has(key))this.driverBusts.set(key,makeCrossingDriver(spec,ctx.canvas?.ownerDocument,direction));
      helmet=this.driverBusts.get(key);
      if(helmet) {
        const seat=getKartDriver2DPlacement(helmet,x,bottom,width,height,direction,spec.driverAnchor);
        ctx.drawImage(helmet,seat.x,seat.y,seat.width,seat.height);
      }
    }
    if(!helmet)for (const source of spec.driverSprite?.sources || []) {
      const driver = this.getCharacterImage(this.driverImages, source);
      if (!driver) continue;
      const bust = this.getCharacterDriverBust(spec, source, driver, ctx.canvas?.ownerDocument);
      if (!bust) continue;
      const seat = getKartDriver2DPlacement(bust, x, bottom, width, height, direction, spec.driverAnchor);
      ctx.drawImage(bust.image, seat.x, seat.y, seat.width, seat.height);
      break;
    }
    const fw = fitted ? image.width : image.naturalWidth / 8;
    ctx.drawImage(kartImage, fitted ? 0 : (direction % 8) * fw, 0, fw, fitted ? image.height : image.naturalHeight, x - width / 2, bottom - height, width, height);
    ctx.restore();
    return true;
  }

  drawRearKartActionOverlay(ctx, centerX, baseY, kartW = 218, kartH = 142) {
    const actions = this.images.kartActions;
    if (!actions?.complete || !actions.naturalWidth) return;
    const turn = this.getPlayerInput().turn || 0;
    let row = -1;
    if (this.player.spin > 0) row = 4;
    else if (this.player.boost > 0) row = 1;
    else if (this.player.drift > 0.18) row = 2;
    if (row < 0) return;
    const col = this.player.spin > 0
      ? Math.floor(this.time * 12) % 4
      : turn < -0.2
        ? 0
        : turn > 0.2
          ? 3
          : Math.floor(this.time * 8) % 4;
    ctx.save();
    ctx.globalAlpha = this.player.spin > 0 ? 0.9 : 0.76;
    ctx.imageSmoothingEnabled = false;
    drawSheetFrame(ctx, actions, 4, 6, col, row, centerX - kartW * 0.53, baseY - kartH + 3, kartW * 1.06, kartH * 1.06);
    ctx.restore();
  }

  drawTopDownMinimap(ctx, bounds = { x: this.width - 172, y: 92, width: 150, height: 94 }, guide, compact = false) {
    if (guide && compact) bounds = { ...bounds, height: bounds.height - 20 };
    ctx.fillStyle = 'rgba(2,1,8,0.78)';
    ctx.fillRect(bounds.x, bounds.y, bounds.width, bounds.height);
    ctx.strokeStyle = 'rgba(255,235,59,0.45)';
    ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
    ctx.save();
    ctx.beginPath();
    ctx.rect(bounds.x, bounds.y, bounds.width, bounds.height);
    ctx.clip();
    ctx.translate(bounds.x, bounds.y);
    ctx.scale(bounds.width / this.width, bounds.height / this.height);
    ctx.strokeStyle = '#ffeb3b';
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    this.track.waypoints.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
    ctx.stroke();
    if (this.track.shortcuts?.length) {
      ctx.strokeStyle = 'rgba(57,197,187,0.55)';
      ctx.lineWidth = 10;
      this.track.shortcuts.forEach(shortcut => {
        ctx.beginPath();
        ctx.moveTo(shortcut.from.x, shortcut.from.y);
        ctx.lineTo(shortcut.to.x, shortcut.to.y);
        ctx.stroke();
      });
    }
    (this.track.surfaceZones || []).forEach(zone => {
      ctx.fillStyle = zone.type === 'ice'
        ? 'rgba(168,247,239,0.62)'
        : zone.type === 'slow'
          ? 'rgba(155,89,182,0.62)'
          : zone.type === 'portal'
            ? 'rgba(57,197,187,0.62)'
            : 'rgba(255,235,59,0.62)';
      ctx.beginPath();
      ctx.arc(zone.x, zone.y, Math.max(12, zone.r * 0.34), 0, TAU);
      ctx.fill();
    });
    (this.objective?.markers || []).forEach(marker => {
      if (marker.collected) return;
      ctx.fillStyle = this.objective.type === 'closePortals' ? '#39c5bb' : '#ffeb3b';
      ctx.beginPath();
      ctx.arc(marker.x, marker.y, 18, 0, TAU);
      ctx.fill();
    });
    (this.track.fragmentPickups || []).forEach(fragment => {
      if (fragment.collected) return;
      ctx.fillStyle = '#ffeb3b';
      ctx.beginPath();
      ctx.arc(fragment.x, fragment.y, 10, 0, TAU);
      ctx.fill();
    });
    for (const gate of this.passages?.gates || []) {
      if (!(this.passages.seen & (1 << gate.id))) drawPassage(ctx, gate.x, gate.y, gate.radius, gate.angle + Math.PI / 2);
    }
    for (const pad of this.track.routeChoices) {
      if (!this.isRouteChoiceOpen(pad)) continue;
      ctx.fillStyle = pad.kind === 'boost' ? '#65f6ff' : '#ffcd70';
      ctx.fillRect(pad.x - 13, pad.y - 13, 26, 26);
      if (this.isLinkedRoute(pad)) {
        ctx.beginPath();
        ctx.arc(pad.x, pad.y, 36, 0, TAU);
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 10;
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#efb1ff';
    for (const point of this.getScoutLine()) ctx.fillRect(point.x - 9, point.y - 9, 18, 18);
    for (const fork of this.rally?.forks || []) {
      for (const lane of fork.lanes) {
        ctx.fillStyle = this.rally.seen[lane.id] ? '#557180' : lane.color;
        ctx.fillRect(lane.x - 15, lane.y - 15, 30, 30);
      }
    }
    for (const gate of this.trial?.markers || []) {
      ctx.fillStyle = gate.gate === this.player.nextLapGate ? '#f6ffff' : '#49b0e0';
      ctx.fillRect(gate.x - 11, gate.y - 11, 22, 22);
    }
    const ghost = this.trial?.ghost;
    if (ghost) {
      ctx.strokeStyle = ghost.color;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(ghost.x, ghost.y, 24, 0, TAU);
      ctx.stroke();
    }
    [this.player, ...this.opponents].forEach(kart => {
      ctx.fillStyle = kart.color;
      ctx.beginPath();
      ctx.arc(kart.x, kart.y, kart.id === 'mirelle' ? 18 : 12, 0, TAU);
      ctx.fill();
    });
    ctx.restore();
    if (guide) drawObjectiveReadout(ctx, guide, bounds, this.width, this.height, compact);
  }

  drawBackdrop(ctx) {
    if (this.track.environment) {
      const environment = getKartTrackEnvironment(this.track);
      ctx.fillStyle = environment.ground;
      ctx.fillRect(0, 0, this.width, this.height);
      environment.landmarks.filter(landmark => landmark.kind !== 'halo-ring').forEach(landmark => {
        ctx.save();
        ctx.translate(landmark.x, landmark.z);
        ctx.rotate(landmark.rotation || 0);
        ctx.fillStyle = landmark.color;
        const scale = landmark.scale || 1;
        ctx.fillRect(-landmark.width * scale / 2, -landmark.depth * scale / 2, landmark.width * scale, landmark.depth * scale);
        ctx.restore();
      });
      return;
    }
    const gradient = ctx.createRadialGradient(this.width / 2, this.height / 2, 80, this.width / 2, this.height / 2, 620);
    gradient.addColorStop(0, '#13242c');
    gradient.addColorStop(0.45, '#070b16');
    gradient.addColorStop(1, '#020106');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.width, this.height);
    const trackImage = this.images.trackNexus;
    if (trackImage?.complete && trackImage.naturalWidth) {
      ctx.globalAlpha = 0.16;
      ctx.drawImage(trackImage, 0, 0, this.width, this.height);
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = 'rgba(57,197,187,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + Math.sin(this.time + x) * 8, this.height);
      ctx.stroke();
    }
  }

  drawTrack(ctx) {
    if (this.track.environment) {
      const environment = getKartTrackEnvironment(this.track);
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      this.track.waypoints.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
      ctx.closePath();
      ctx.strokeStyle = environment.shoulder; ctx.lineWidth = this.track.roadWidth + 12; ctx.stroke();
      ctx.strokeStyle = environment.road; ctx.lineWidth = this.track.roadWidth; ctx.stroke();
      ctx.strokeStyle = `${environment.accent}99`; ctx.lineWidth = 2; ctx.setLineDash([18, 18]); ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.translate(this.width / 2, this.height / 2 + 4);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1f2230';
    ctx.lineWidth = 154;
    ctx.beginPath();
    ctx.ellipse(0, 0, 286, 188, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#303443';
    ctx.lineWidth = 118;
    ctx.beginPath();
    ctx.ellipse(0, 0, 286, 188, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,235,59,0.32)';
    ctx.setLineDash([18, 18]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 286, 188, 0, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(57,197,187,0.58)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 364, 266, 0, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 208, 110, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillRect(442, 452, 76, 6);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    for (let i = 0; i < 8; i += 1) {
      ctx.fillRect(442 + i * 10, 452, 5, 6);
    }
  }

  drawObjects(ctx) {
    (this.track.surfaceZones || []).forEach(zone => {
      ctx.save();
      ctx.translate(zone.x, zone.y);
      ctx.fillStyle = zone.type === 'ice'
        ? 'rgba(168,247,239,0.16)'
        : zone.type === 'slow'
          ? 'rgba(155,89,182,0.15)'
          : zone.type === 'portal'
            ? 'rgba(57,197,187,0.16)'
            : 'rgba(255,235,59,0.14)';
      ctx.strokeStyle = zone.type === 'ice'
        ? '#a8f7ef'
        : zone.type === 'slow'
          ? '#9b59b6'
          : zone.type === 'portal'
            ? '#39c5bb'
            : '#ffeb3b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, zone.r, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
    this.track.boostPads.forEach(pad => {
      ctx.save();
      ctx.translate(pad.x, pad.y);
      ctx.rotate(pad.angle);
      ctx.fillStyle = 'rgba(57,197,187,0.35)';
      ctx.strokeStyle = '#39c5bb';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-32, -12, 64, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d8fffb';
      ctx.fillRect(-18, -3, 36, 6);
      ctx.restore();
    });
    this.track.itemBoxes.forEach(box => {
      if (box.respawn > 0) return;
      const pulse = 1 + Math.sin(this.time * 5) * 0.08;
      ctx.save();
      ctx.translate(box.x, box.y);
      ctx.scale(pulse, pulse);
      const frame = Math.floor(this.time * 6) % 4;
      if (!drawSheetFrame(ctx, this.images.kartItems, 7, 6, frame, 0, -18, -18, 36, 36)) {
        ctx.rotate(this.time * 1.6);
        ctx.fillStyle = 'rgba(255,235,59,0.18)';
        ctx.strokeStyle = '#ffeb3b';
        ctx.lineWidth = 2;
        ctx.fillRect(-14, -14, 28, 28);
        ctx.strokeRect(-14, -14, 28, 28);
        ctx.fillStyle = '#ffeb3b';
        ctx.font = 'bold 17px Share Tech Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('?', 0, 6);
      }
      ctx.restore();
    });
    this.track.hazards.forEach(hazard => {
      const activeRadius = this.getHazardRadius(hazard);
      ctx.fillStyle = 'rgba(231,76,60,0.14)';
      ctx.strokeStyle = hazard.temporary ? '#ffeb3b' : '#e74c3c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hazard.x, hazard.y, activeRadius, 0, TAU);
      ctx.fill();
      ctx.stroke();
    });
    this.projectiles.forEach(projectile => {
      ctx.save();
      ctx.translate(projectile.x, projectile.y);
      ctx.rotate(Math.atan2(projectile.vy, projectile.vx));
      if (!drawSheetFrame(ctx, this.images.kartItems, 7, 6, 6, 1, -22, -9, 44, 18)) {
        ctx.fillStyle = projectile.color;
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  drawKart(ctx, kart) {
    ctx.save();
    ctx.translate(kart.x, kart.y);
    ctx.rotate(kart.angle + Math.PI / 2 + (kart.spin > 0 ? Math.sin(this.time * 26) * kart.spin : 0));
    const isPlayer = kart.id === 'mirelle';
    const sprite = isPlayer ? this.images.kartDirections : null;
    if (isPlayer && kart.visualStyle === 'suture' && sprite?.complete && sprite.naturalWidth) {
      const cols = 4;
      const rows = 4;
      const frameW = sprite.naturalWidth / cols;
      const frameH = sprite.naturalHeight / rows;
      const directionIndex = Math.round((((kart.angle % TAU) + TAU) % TAU) / (TAU / rows)) % rows;
      const motionFrame = Math.floor(this.time * (kart.boost > 0 ? 12 : 7)) % cols;
      ctx.drawImage(sprite, motionFrame * frameW, directionIndex * frameH, frameW, frameH, -29, -34, 58, 68);
    } else {
      ctx.fillStyle = kart.color;
      ctx.strokeStyle = '#050307';
      ctx.lineWidth = 3;
      if (kart.visualStyle === 'needle') {
        ctx.beginPath();
        ctx.moveTo(0, -34);
        ctx.lineTo(18, 25);
        ctx.lineTo(0, 32);
        ctx.lineTo(-18, 25);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (kart.visualStyle === 'drift') {
        ctx.beginPath();
        ctx.roundRect(-23, -25, 46, 52, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#10131c';
        ctx.fillRect(-19, 7, 38, 12);
      } else if (kart.visualStyle === 'bastion') {
        ctx.beginPath();
        ctx.roundRect(-24, -30, 48, 60, 5);
        ctx.fill();
        ctx.stroke();
        ctx.strokeRect(-17, -23, 34, 18);
      } else if (kart.visualStyle === 'wing') {
        ctx.beginPath();
        ctx.moveTo(0, -32);
        ctx.lineTo(14, -8);
        ctx.lineTo(30, 17);
        ctx.lineTo(12, 13);
        ctx.lineTo(8, 30);
        ctx.lineTo(-8, 30);
        ctx.lineTo(-12, 13);
        ctx.lineTo(-30, 17);
        ctx.lineTo(-14, -8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (kart.visualStyle === 'pulse') {
        ctx.beginPath();
        ctx.ellipse(0, 0, 23, 31, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#d8fffb';
        ctx.beginPath();
        ctx.arc(0, -3, 12, 0, TAU);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.roundRect(-18, -28, 36, 56, 8);
        ctx.fill();
        ctx.stroke();
      }
      if (!['drift', 'pulse'].includes(kart.visualStyle)) {
        ctx.fillStyle = '#10131c';
        ctx.fillRect(-12, -14, 24, 18);
      }
      ctx.fillStyle = '#ffeb3b';
      ctx.fillRect(-10, -30, 20, 6);
    }
    if (kart.boost > 0) {
      ctx.fillStyle = kart.color;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(-16, 28);
      ctx.lineTo(0, 58 + Math.sin(this.time * 30) * 8);
      ctx.lineTo(16, 28);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    if (kart.air > 0) {
      ctx.strokeStyle = 'rgba(255,235,59,0.74)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 38, 24, 0, 0, TAU);
      ctx.stroke();
    }
    if (kart.shield > 0) {
      ctx.strokeStyle = 'rgba(217,182,255,0.86)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = kart.ai ? '#aaa' : '#d8fffb';
    ctx.font = 'bold 10px Share Tech Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(kart.name || '').slice(0, 24), kart.x, kart.y - 34);
  }

  drawParticles(ctx) {
    this.particles.forEach(particle => {
      ctx.globalAlpha = clamp(particle.life * 2.4, 0, 1);
      ctx.fillStyle = particle.color;
      ctx.fillRect(particle.x - 2, particle.y - 2, 4, 4);
    });
    ctx.globalAlpha = 1;
  }

  drawHud(ctx, guide) {
    const player = this.player;
    const hudX = 14;
    // The projected rally signs pass under this corner on the approach.
    // Keep the time and missed turns beside lap and speed, above the horizon.
    const hudY = this.rally ? 56 : 104;
    const hudHeight = this.rally ? 134 : 174;
    const labelX = hudX + (this.rally ? 14 : 50);
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(2,1,8,0.78)';
    ctx.fillRect(hudX, hudY, 250, hudHeight);
    ctx.strokeStyle = '#62c9c2';
    ctx.strokeRect(hudX, hudY, 250, hudHeight);
    if (!this.rally) drawSheetFrame(ctx, this.images.hudIcons, 5, 7, 0, 0, hudX + 8, hudY + 10, 34, 34);
    ctx.font = 'bold 15px Share Tech Mono, monospace';
    ctx.fillStyle = '#90fff3';
    const en = this.lang === 'en';
    const guidance = this.getRouteGuidance();
    const fork = guidance?.fork;
    const rallyLabel = fork
      ? `F${fork.index + 1} · ${RALLY_TERRAIN[fork.surface][en ? 'en' : 'fr']}`
      : en ? 'A.R.C.A. RALLY' : 'RALLYE A.R.C.A.';
    const trialLabel = en ? 'TIME TRIAL' : 'CONTRE-LA-MONTRE';
    const raceLabel = `A.R.C.A. RACE // ${player.rank}/4`;
    ctx.fillText(this.rally ? rallyLabel : this.trial ? trialLabel : raceLabel, labelX, hudY + 24, this.rally ? 224 : 190);
    ctx.font = '12px Share Tech Mono, monospace';
    ctx.fillStyle = '#d8fffb';
    ctx.fillText(`${en ? 'Lap' : 'Tour'} ${Math.min(player.lap + 1, this.track.laps)}/${this.track.laps}`, labelX, hudY + 46);
    ctx.fillText(`${en ? 'Speed' : 'Vitesse'} ${Math.round(Math.abs(player.speed))}`, labelX, hudY + 66);
    if (this.trial) {
      const { time, liveDelta } = this.trial.getHud();
      ctx.fillText(`${en ? 'Time' : 'Chrono'} ${time.toFixed(2)} s`, hudX + 50, hudY + 86);
      const delta = liveDelta;
      ctx.fillStyle = delta == null ? '#d8fffb' : delta > 0 ? '#ffbb70' : '#72ffd3';
      const value = delta == null ? '—' : `${delta > 0 ? '+' : ''}${delta.toFixed(2)} s`;
      ctx.fillText(`${en ? 'Gap' : 'Écart'} ${value}`, hudX + 50, hudY + 106);
    } else if (this.rally) {
      ctx.fillText(this.time.toFixed(2) + ' s', hudX + 138, hudY + 46, 100);
      ctx.fillText((en ? 'Missed' : 'Ratés') + ' · ' + this.rally.missed, hudX + 138, hudY + 66, 100);
    } else {
      ctx.fillText(`Cache ${player.item ? this.getItemName(player.item) : en ? 'empty' : 'vide'}`, hudX + 50, hudY + 86, 150);
      ctx.fillText(`Fragments ${this.fragmentsCollected}/${this.track.fragmentPickups.length}`, hudX + 50, hudY + 106);
    }
    if (player.item) {
      const itemFrame = KART_ITEM_FRAMES[player.item] || KART_ITEM_FRAMES.cache;
      drawSheetFrame(ctx, this.images.kartItems, 7, 6, itemFrame.col, itemFrame.row, hudX + 204, hudY + 62, 34, 34);
    } else if (!this.trial && !this.rally) {
      drawSheetFrame(ctx, this.images.hudIcons, 5, 7, 1, 6, hudX + 204, hudY + 62, 34, 34);
    }
    this.drawDriftGauge(ctx, hudX + 14, hudY + hudHeight - 53, 224);
    ctx.fillStyle = this.objective?.complete ? '#39c5bb' : this.objective?.failed ? '#e74c3c' : '#d8fffb';
    ctx.font = '12px Share Tech Mono, monospace';
    ctx.fillText(this.getObjectiveStatus(), hudX + 14, hudY + hudHeight - 16, 224);

    this.drawTopDownMinimap(ctx, undefined, guide);
    drawRouteSign(ctx, guidance, this.lang, 336, 85, 288);
    if(this.glassLanes)drawGlassLane(this,ctx,guidance,336,85,288);

    if (this.countdown > 0) {
      this.drawCountdown(ctx, this.width, this.height, this.height / 2);
    }
    if (this.messageTimer > 0) {
      ctx.fillStyle = 'rgba(2,1,8,0.82)';
      ctx.strokeStyle = '#39c5bb';
      ctx.lineWidth = 1;
      ctx.fillRect(300, 26, 360, 42);
      ctx.strokeRect(300, 26, 360, 42);
      ctx.fillStyle = '#d8fffb';
      ctx.font = 'bold 13px Share Tech Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(this.message, 480, 52);
      ctx.textAlign = 'left';
    }
    ctx.restore();
  }
}
