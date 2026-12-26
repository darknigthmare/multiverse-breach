import { getCustomCityCore, MOSAIC_DISTRICT_SIZE } from './mosaicCustomCores.js';
import { getCityStory } from './mosaicCityStories.js';
import { interiorPlans } from './mosaicInteriorPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';

const text = (fr, en) => ({ fr, en });
const accents = {
  stage: '#ffa6e4', bastion: '#ffcb81', mill: '#ffae78', precinct: '#a5baff', manor: '#e1beff',
  dojo: '#ff9a94', vault: '#ffe081', neon: '#71fff1', lab: '#93ffb5', tomb: '#b7ea8d', glacier: '#94e0ff'
};

// A relay is a detour, never a prerequisite for the main mission. Each
// interior teaches a different way to carry its signal across the street.
// The first reward is for leaving relay A, the second for leaving B.
const tasks = {
  signal: {
    title: text('Écho retour', 'Return echo'),
    rule: text('Passe par les deux cercles puis reviens au premier.', 'Cross both circles, then return to the first one.'),
    rewards: ['refresh', 'scan']
  },
  defense: {
    title: text('Dernier rempart', 'Last rampart'),
    rule: text('Tiens le second cercle au sol pendant 1 s sans sortir.', 'Hold the second circle on foot for 1s without leaving.'),
    rewards: ['armor', 'heal']
  },
  freight: {
    title: text('Cargaison fragile', 'Fragile cargo'),
    rule: text('Transporte la caisse à pied. Un saut ou un passage A/B annule le trajet.',
      'Carry the crate on foot. Jumping or using a gate drops the load.'),
    rewards: ['sprint', 'armor']
  },
  outage: {
    title: text('Courant de secours', 'Backup power'),
    rewards: ['refresh', 'sprint']
  },
  stealth: {
    title: text('Veille silencieuse', 'Silent watch'),
    rule: text('À l’arrivée, reste immobile sans tirer pendant une demi-seconde.',
      'At the destination, stand still without firing for half a second.'),
    rewards: ['scan', 'cleanse']
  },
  surge: {
    title: text('Fenêtre de marée', 'Tidal window'),
    rule: text('Rejoins le second cercle à marée basse ou attends la décrue sur place.',
      'Reach the second circle at low tide or wait there for the water to ebb.'),
    rewards: ['cleanse', 'heal']
  },
  duel: {
    title: text('Face-à-face', 'Face-off'),
    rule: text('Dans le second cercle, tourne-toi vers le premier, même à travers la cloison.',
      'In the second circle, face the first one, even through the wall.'),
    rewards: ['armor', 'refresh']
  },
  glide: {
    title: text('Plein élan', 'Full stride'),
    rule: text('Cours dans le second cercle. Il faut atteindre 8 m/s au sol.',
      'Run through the second circle. Reach 8 m/s on the ground.'),
    rewards: ['sprint', 'cleanse']
  },
  ascent: {
    title: text('Prise de hauteur', 'High ground'),
    rule: text('Après le premier cercle, saute avec J ou SAUT puis rejoins le sol dans le second.',
      'After the first circle, jump with J or JUMP and touch ground in the second.'),
    rewards: ['scan', 'heal']
  }
};

// Five street blocks become two outer shelters, two approaches and a
// retractable seal. A plaza exit shortens that piece. F leaves the choice of
// vaulting or going around, M runs lengthwise between two lanes. The open
// quay pulls the seal towards its bank. All measurements are in FPS metres.
const profiles = {
  N: [1.32, .68, 'chorus'], S: [1.05, 1.04, 'haven'], M: [.65, 1.76, 'gate'], F: [1.26, .78, 'current']
};
function cover(id, block, exit, cx, cy) {
  const [width, depth] = profiles[block];
  const w = width - (exit ? .15 : 0), h = depth - (exit ? .13 : 0);
  const rail = block === 'F';
  return { id, kind: rail ? 'barrier' : 'pylon', height: rail ? .45 : 2.8,
    x: cx - w / 2, y: cy - h / 2, w, h };
}

export function createExtinctionDistrict(base, universe, depth) {
  const story = getCityStory(universe);
  if (!story || !Object.hasOwn(interiorPlans, universe) || !Object.hasOwn(STREET_ROUTES, universe)) return null;
  const district = { universe, ...MOSAIC_DISTRICT_SIZE };
  const core = getCustomCityCore(district);
  if (!core) return null;
  const [blocks, exits, quays] = STREET_ROUTES[universe];
  const [style, mode, fr, en, , ...rows] = interiorPlans[universe];
  const task = tasks[mode];
  const accent = accents[style];
  const [a, b] = core.plan(district).sites;
  // Sort by real longitude, retaining A/B order even if A lies in the east.
  // Reserve the mission lane (|x| <= 1.92), launch rails and the Hunt stands.
  const westFirst = a.x <= b.x;
  const covers = [];
  const landmarks = [a, b].map((site, index) => {
    const west = westFirst === (index === 0);
    const side = west ? -1 : 1, outer = west ? 0 : 4, inner = west ? 1 : 3;
    const block = blocks[outer];
    const x = side * (2.68 + Math.min(1, Math.abs(site.x - 960) / 960) * .17);
    const y = 7.38 + (1080 - site.y) / 540;
    const front = cover(west ? 'echo-west' : 'echo-east', block, exits.includes(outer), x, y);
    const farY = base.id === 'infestation' && !west ? 13.42 : 11.59;
    covers.push(front, cover(west ? 'quay-west' : 'quay-east', blocks[inner], exits.includes(inner), side * 5, farY));
    return { ...site, effect: profiles[block][2], wx: x, wy: front.y - 1.43, radius: 1.02 };
  });
  // Make both powers useful even when the two outer blocks are identical.
  if (landmarks[0].effect === landmarks[1].effect) {
    const alternative = profiles[blocks[2]][2];
    landmarks[1].effect = alternative !== landmarks[0].effect ? alternative
      : ({ chorus: 'current', current: 'haven', haven: 'gate', gate: 'chorus' })[alternative];
  }
  const [width, h] = { N: [1.7, .72], S: [1.47, 1.17], M: [.76, 2.1], F: [2.26, .64] }[blocks[2]];
  const w = width - (exits.includes('2') ? .2 : 0);
  const offset = { W: -.26, E: .26, B: 0, '-': 0 }[quays];
  const wall = { id: 'resonance-seal', kind: 'pylon', height: 2.8, shutter: 'link', color: accent,
    x: offset - w / 2, y: depth - h / 2, w, h: h + (quays === '-' ? .24 : 0) };
  // Fewer plaza exits leave a longer escape window before power fails.
  const seconds = 9 - exits.length;
  const rule = task.rule ?? text(`Relie les cercles en ${seconds} s avant la coupure. En cas de panne, repars de l’un des deux.`,
    `Link the circles within ${seconds}s before the blackout. After a power cut, restart at either circle.`);
  const [reward, reverseReward] = task.rewards;
  return {
    name: text(story.laneFr, story.laneEn), accent, landmarks, covers, wall, reward, reverseReward,
    district: { mode, title: task.title, rule, room: text(fr, en), story: text(story.fr, story.en),
      blocks, exits, quays, seconds, plan: rows.slice(0, 9) }
  };
}

// A missed delivery releases the choice of direction. Keep an active guide
// pointing at the original start, without stealing a mission or aid pin.
function retry(state, fr, en) {
  if (state.routeChoice === 'link') {
    state.routeChoice = state.linkReverse ? 'link-reverse' : 'link';
    state.guideGateId = null;
  }
  state.linkArmed = false;
  state.linkReverse = false;
  state.delivery = null;
  state.statusText = state.lang === 'en' ? en : fr;
}

function tide(state) {
  const cycle = state.arena.district.seconds * 30;
  const phase = state.t % cycle;
  return { low: phase < 60, remaining: phase < 60 ? 60 - phase : cycle - phase };
}

function facing(state) {
  const start = state.arena.circles[state.linkReverse ? 1 : 0];
  const delta = Math.atan2(start.wx - state.px, start.wy - state.py) - state.angle;
  return Math.atan2(Math.sin(delta), Math.cos(delta));
}

// Runs on active simulation ticks only, including the ones spent outside
// both circles. The arena/preview remains immutable throughout a delivery.
export function tickExtinctionDelivery(state, arrived) {
  const { mode, seconds } = state.arena.district;
  const delivery = state.delivery;
  if (delivery.lastTick === state.t) return false;
  delivery.lastTick = state.t;
  if (mode === 'freight' && (state.jumpVelocity || state.jumpHeight || (state.crossings || 0) !== delivery.crossings)) {
    retry(state, 'Caisse perdue · Repars de 1 ou 2', 'Cargo lost · Restart at 1 or 2');
    return false;
  }
  if (mode === 'outage' && state.t - delivery.start > seconds * 60) {
    retry(state, 'Panne · Repars de 1 ou 2', 'Power cut · Restart at 1 or 2');
    return false;
  }
  if (mode === 'ascent' && state.jumpVelocity > 0) delivery.jumped = true;
  if (mode === 'stealth' || mode === 'defense') {
    const quiet = !state.muzzle && Math.hypot(state.vx, state.vy) < .02;
    delivery.held = arrived && (mode === 'defense' || quiet) ? delivery.held + 1 : 0;
    return delivery.held >= (mode === 'defense' ? 60 : 30);
  }
  if (!arrived) return false;
  if (mode === 'signal' && !delivery.returning) {
    delivery.returning = true;
    if (state.routeChoice === 'link') state.guideGateId = null;
    state.statusText = state.lang === 'en' ? 'Echo received · Return to start' : 'Écho reçu · Reviens au départ';
    return false;
  }
  if (mode === 'surge') return tide(state).low;
  if (mode === 'duel') return Math.abs(facing(state)) <= Math.PI / 5;
  if (mode === 'glide') return Math.hypot(state.vx, state.vy) * 60 >= 8;
  if (mode === 'ascent') return delivery.jumped;
  return true;
}

export function getExtinctionDeliveryHint(state, lang) {
  const { mode, seconds } = state.arena.district;
  const d = state.delivery;
  const fr = lang === 'fr';
  if (mode === 'signal') return d.returning ? (fr ? 'Retour' : 'Return') : (fr ? 'Aller' : 'Outbound');
  if (mode === 'defense') return (fr ? 'Tenir ' : 'Hold ') + Math.floor(d.held * 100 / 60) + '%';
  if (mode === 'stealth') return (fr ? 'Silence à l’arrêt ' : 'Stay still & quiet ') + Math.floor(d.held * 100 / 30) + '%';
  if (mode === 'freight') return fr ? 'À pied sans saut' : 'Walk, no jumps';
  if (mode === 'outage') return Math.ceil((seconds * 60 - (state.t - d.start)) / 60) + ' s';
  if (mode === 'glide') return (fr ? 'Courir ' : 'Run ') + Math.floor(Math.hypot(state.vx, state.vy) * 60) + '/8 m/s';
  if (mode === 'ascent') return d.jumped ? (fr ? 'Saut ✓' : 'Jump ✓') : (fr ? 'Saute' : 'Jump');
  if (mode === 'duel') {
    const angle = facing(state);
    return (fr ? 'Face au départ ' : 'Face start ') + (angle < 0 ? '↶' : '↷') + Math.round(Math.abs(angle) * 180 / Math.PI) + '°';
  }
  const { low, remaining } = tide(state);
  return (low ? (fr ? 'Marée basse ' : 'Low tide ') : (fr ? 'Décrue dans ' : 'Low in ')) + Math.ceil(remaining / 60) + ' s';
}
