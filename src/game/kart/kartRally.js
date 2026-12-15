import { crossedChoice } from './kartRoute.js';
import { KART_JUMP_SECONDS } from './kart3DMath.js';

// Drag is integrated at the same 60 Hz reference as EngineRace. The running
// surface is exposed between the two safe lanes and behind the white line.
const terrain = (fr, en, drag, grip, a, b, boost = 0.58) => ({ fr, en, drag, grip, a, b, boost });
export const RALLY_TERRAIN = Object.freeze({
  ice: terrain('Glace', 'Ice', 0.994, 0.68, '#79adc8', '#628cbe'),
  slow: terrain('Boue', 'Mud', 0.952, 1, '#854d4a', '#763a45'),
  rain: terrain('Pluie', 'Rain', 0.986, 0.78, '#385781', '#327697'),
  flux: terrain('Flux', 'Stream', 0.995, 0.74, '#743b88', '#97528e', 0.73),
  gust: terrain('Rafales', 'Gusts', 0.978, 0.76, '#49879a', '#496878'),
  steam: terrain('Vapeur', 'Steam', 0.973, 0.89, '#967764', '#74655b'),
  oil: terrain('Huile', 'Oil', 0.995, 0.65, '#363451', '#495764'),
  gear: terrain('Engrenages', 'Gears', 0.966, 0.95, '#976736', '#624530', 0.64),
  ash: terrain('Cendres', 'Ash', 0.97, 0.84, '#6c4b47', '#905744'),
  sand: terrain('Sable', 'Sand', 0.96, 0.94, '#a17742', '#825332'),
  roots: terrain('Racines', 'Roots', 0.962, 0.88, '#4b5938', '#745134'),
  mist: terrain('Brume', 'Mist', 0.987, 0.87, '#576280', '#745e8a'),
  gravity: terrain('Gravité faible', 'Low gravity', 0.996, 0.70, '#55419b', '#3c6f97', 0.76),
  resonance: terrain('Résonance', 'Resonance', 0.989, 0.84, '#7849b0', '#426c97'),
  toll: terrain('Péage', 'Toll', 0.965, 1, '#8f301e', '#60211c')
});

// Shared surfaces follow the environment. They do not confer authored status
// on a prototype. The six legacy courses retain their historical pair.
const terrainByTheme = {
  nexus: ['flux', 'resonance'], coast: ['rain', 'gust'], industrial: ['oil', 'steam'],
  desert: ['sand', 'gust'], forest: ['roots', 'slow'], snow: ['ice', 'mist'],
  city: ['rain', 'oil'], castle: ['mist', 'rain'], ruins: ['sand', 'roots'],
  infernal: ['ash', 'steam'], ocean: ['rain', 'mist'], clockwork: ['gear', 'flux'],
  orbital: ['gravity', 'resonance'], stage: ['resonance', 'flux'], voxel: ['sand', 'slow'],
  laboratory: ['steam', 'flux']
};

export function rallyJumpSide(track, index) {
  return track.rallyProfile?.[index]?.jumpSide ?? (index === 0 ? -1 : 1);
}

export function rallyBriefing(track, lang) {
  const en = lang === 'en';
  if (track?.rallyRule === 'echo') return en
    ? 'Echo · Repeat the first move at F2 for extra boost. Follow the + sign.'
    : 'Écho · À la seconde fourche, répète la première manœuvre pour un turbo bonus. Suis le signe +.';
  if (track?.rallyRule === 'relay') return en
    ? 'Relay · Switch from jump to grip or vice versa at F2 for extra boost. Follow the + sign.'
    : 'Relais · Passe du saut à l’appui ou inversement à la seconde fourche pour un turbo bonus. Suis le signe +.';
  if (track?.rallyRule === 'toll') return en
    ? 'Toll at F2. Missing both seals cancels your boost and costs 60% of your speed. No coins charged.'
    : 'Péage en F2. Manquer les deux sceaux annule ton turbo et coûte 60 % de ta vitesse. Aucune pièce prélevée.';
  if (track?.rallyRule === 'quorum') return en
    ? 'Assembly quorum. The third distinct branch grants boost and grip together.'
    : 'Quorum de l’Assemblée. La troisième voie distincte donne le turbo et l’appui simultanément.';
  return null;
}

export function rallyDirections(track, index, lang) {
  const left = rallyJumpSide(track, index) < 0;
  if (lang === 'en') return left ? 'Jump left, grip right' : 'Grip left, jump right';
  return left ? 'Saut à gauche, appui à droite' : 'Appui à gauche, saut à droite';
}

// One straight per half. Keep the whole apron, launch edge and merge on
// one connected segment, even on the crossing of a figure eight.
export function createKartRally(track) {
  const { pathMetrics, waypoints, roadWidth } = track;
  const forks = [null, null];
  const cold = track.tags?.some(tag => ['snow', 'coast', 'slippery'].includes(tag));
  // Avoid the tight exits where the outer approach is blind.
  const approaches = track.rallyProfile?.map(f => f.segment) || {
    nexus_suture_eight: [1, 10],
    portal_hairpin_ritual: [2, 6],
    overload_bossway: [1, 5]
  }[track.id];
  pathMetrics.segmentLengths.forEach((length, roadAnchor) => {
    const progress = (pathMetrics.cumulative[roadAnchor] + length / 2) / pathMetrics.totalLength;
    const index = progress < 0.5 ? 0 : 1;
    if (approaches ? approaches[index] !== roadAnchor
      : progress < 0.1 || progress > 0.9 || Math.abs(progress - 0.5) < 0.1 || forks[index]?.length >= length) return;
    const a = waypoints[roadAnchor], b = waypoints[(roadAnchor + 1) % waypoints.length];
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    const fork = {
      index, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, angle, progress, length, roadAnchor,
      span: Math.min(126, length / 2 - 4), r: roadWidth * 0.68,
      surface: track.rallyProfile?.[index].surface ?? terrainByTheme[track.environment?.theme]?.[index]
        ?? (cold === (index === 0) ? 'ice' : 'slow')
    };
    const point = (s, t, h = 0) => ({
      x: fork.x + Math.cos(angle) * s * fork.span - Math.sin(angle) * t * roadWidth,
      y: fork.y + Math.sin(angle) * s * fork.span + Math.cos(angle) * t * roadWidth,
      along: s * fork.span, across: t, h
    });
    fork.lanes = [-1, 1].map((side, i) => {
      const jump = side === rallyJumpSide(track, index);
      return {
        ...point(0, side * 0.265), roadAnchor, angle, side, id: index * 2 + i,
        jump, color: jump ? '#65f6ff' : '#ffcd70', r: roadWidth * 0.19
      };
    });
    fork.quads = buildForkDeck(fork, point);
    fork.signs = buildForkSigns(fork, point);
    forks[index] = fork;
  });
  return { forks, usedLap: [-1, -1], seen: [false, false, false, false], count: 0, missed: 0,
    bonusLane: null, links: 0 };
}

// The signs share the lane orientation and gate position in both cameras.
// Raised chevrons and horizontal bars distinguish the actions without colour.
function buildForkSigns(fork, point) {
  const signs = [];
  for (const { side, color, jump } of fork.lanes) {
    const panel = (fill, depth, ...vertices) => signs.push({
      color: fill, center: side * 0.64,
      points: vertices.map(([offset, h]) => point(-0.36 - depth / fork.span, side * 0.64 + offset, h))
    });
    panel('#24374b', 0, [-0.015, 0], [0.015, 0], [0.015, 12], [-0.015, 12]);
    panel('#071626', 0, [-0.095, 9], [0.095, 9], [0.095, 30], [-0.095, 30]);
    panel(color, 0.3, [-0.095, 28], [0.095, 28], [0.095, 30], [-0.095, 30]);
    if (jump) {
      for (const y of [12, 18]) for (const edge of [-0.061, 0.061]) {
        panel(color, 0.4, [edge, y], [0, y + 4], [0, y + 7], [edge, y + 3]);
      }
    } else {
      for (const y of [13, 18, 23]) {
        panel(color, 0.4, [-0.06, y], [0.06, y], [0.06, y + 2], [-0.06, y + 2]);
      }
    }
  }
  return signs;
}

// Shared world-space polygons for canvas and WebGL. The two coloured
// ribbons split around a striped median, then return to a single surface.
function buildForkDeck(fork, point) {
  const quads = [];
  const quad = (color, ...points) => quads.push({ color, points });
  const surface = RALLY_TERRAIN[fork.surface];
  for (let n = 0; n < 8; n++) {
    const start = n / 8, end = (n + 1) / 8;
    for (let i = -3; i < 3; i++) {
      const a = i * 0.46 / 3, b = (i + 1) * 0.46 / 3;
      quad(n % 2 ? surface.b : surface.a,
        point(start, a), point(end, a), point(end, b), point(start, b));
    }
  }
  for (const { side, jump, color } of fork.lanes) {
    const p = (t, u, h = 0) => point(t, side * (u + 0.265 - t ** 2 * 0.068),
      h + (jump && t <= 0 ? rampHeight(t) : 0));
    for (let n = -8; n < 8; n++) {
      const a = n / 8, b = (n + 1) / 8;
      if (n < 0) quad(jump ? '#09546b' : '#854717', p(a, -0.19), p(b, -0.19), p(b, 0.19), p(a, 0.19));
      for (const edge of [-1, 1]) {
        quad(color, p(a, edge * 0.17, 0.2), p(b, edge * 0.17, 0.2), p(b, edge * 0.19, 0.2), p(a, edge * 0.19, 0.2));
      }
    }
    for (const a of [-0.8, -0.55, -0.3]) {
      for (const edge of [-1, 1]) {
        const apex = jump ? 0.1 : 0;
        quad(color, p(a, edge * 0.13, 0.75), p(a + 0.075, edge * 0.13, 0.75),
          p(a + apex + 0.075, 0, 0.75), p(a + apex, 0, 0.75));
      }
    }
    quad('#f9fffa', p(-0.045, -0.19, 0.3), p(0, -0.19, 0.3), p(0, 0.19, 0.3), p(-0.045, 0.19, 0.3));
  }
  for (let n = -6; n < 3; n++) {
    const a = n / 10, b = (n + 1) / 10;
    quad(n % 2 ? '#ff533e' : '#28182a', point(a, -0.068, 0.4), point(b, -0.068, 0.4),
      point(b, 0.068, 0.4), point(a, 0.068, 0.4));
  }
  if (fork.surface === 'toll') {
    // Mark both valid exits with the Auditors’ seals. Keep the striped
    // median empty so the toll cannot be mistaken for a collectible.
    for (const { side } of fork.lanes) {
      const x = side * 0.25;
      quad('#ffe5a7', point(-0.95, x - 0.09, 0.8), point(-0.88, x, 0.8),
        point(-0.95, x + 0.09, 0.8), point(-1, x, 0.8));
    }
  }
  return quads;
}

const rampHeight = t => 5.2 * (1 + t) ** 2;

// Lift the chassis while climbing the cyan ribbon, then smoothly hand it
// over to the same airborne arc as a regular jump pad.
export function rallyLift(forks, player) {
  for (const fork of forks) {
    if (fork.roadAnchor !== player.routeSegment) continue;
    const dx = player.x - fork.x, dy = player.y - fork.y;
    const t = (dx * Math.cos(fork.angle) + dy * Math.sin(fork.angle)) / fork.span;
    if (t < -1 || t > 0) continue;
    const lane = fork.lanes.find(p => p.jump);
    const across = dy * Math.cos(fork.angle) - dx * Math.sin(fork.angle);
    if (lane.side * across > lane.r * 0.4) return rampHeight(t);
  }
  return player.air > 0 ? 5.2 * player.air / KART_JUMP_SECONDS : 0;
}

// F1 earns the opportunity only. Recovery, skipping the first
// gate or crossing a lap boundary cannot grant a bonus on the next approach.
export function rallyBonusLane(rally, lap) {
  return rally.usedLap[0] === lap && rally.usedLap[1] !== lap ? rally.bonusLane : null;
}

export function crossRallyFork(engine, x, y, input) {
  const { rally, player } = engine;
  const en = engine.lang === 'en';
  for (const fork of rally.forks) {
    if (rally.usedLap[fork.index] === player.lap || !crossedChoice(fork, x, y, player)) continue;
    const target = rallyBonusLane(rally, player.lap);
    rally.usedLap[fork.index] = player.lap;
    rally.bonusLane = null;
    // Steering alone cannot claim the opposite lane. With lane assist a
    // neutral stick on a bend must not collect either branch automatically.
    const lane = fork.lanes.find(p => crossedChoice(p, x, y, player)
      && (!engine.keys.laneAssist || input.turn * p.side > 0));
    if (!lane) {
      rally.missed++;
      if (fork.surface === 'toll') {
        player.boost = 0;
        player.speed *= 0.4;
        engine.showMessage(en ? 'Toll · Boost lost, speed −60%' : 'Péage · Turbo perdu, vitesse −60 %');
        return;
      }
      player.speed *= 0.55;
      engine.showMessage(en ? 'Missed fork · Hold left or right' : 'Voie manquée · Maintiens ← ou →');
      return;
    }
    const rule = engine.track.rallyRule;
    if (fork.index === 0 && (rule === 'relay' || rule === 'echo')) {
      const jump = rule === 'echo' ? lane.jump : !lane.jump;
      rally.bonusLane = rally.forks[1].lanes.find(p => p.jump === jump).id;
    }
    const newLane = !rally.seen[lane.id];
    if (newLane) rally.count++;
    rally.seen[lane.id] = true;
    if (lane.jump) {
      player.air = KART_JUMP_SECONDS;
      player.boost = Math.max(player.boost, RALLY_TERRAIN[fork.surface].boost);
      player.speed = Math.max(player.speed, 215);
    } else {
      player.gripTime = Math.max(player.gripTime, 1.65);
    }
    engine.spawnParticles(player.x, player.y, lane.color, 9);
    if (target === lane.id) {
      rally.links++;
      player.boost = Math.max(player.boost, lane.jump ? 0.94 : 0.48);
      const bonus = rule === 'echo' ? (en ? 'Echo' : 'Écho') : (en ? 'Relay' : 'Relais');
      engine.showMessage(bonus + ' · Turbo + · ' + rally.count + '/4');
      return;
    }
    if (newLane && rally.count === 3 && engine.track.rallyRule === 'quorum') {
      player.boost = Math.max(player.boost, 0.85);
      player.gripTime = Math.max(player.gripTime, 1.65);
      engine.showMessage(en ? 'Quorum · Boost + grip · 3/4' : 'Quorum · Turbo + appui · 3/4');
      return;
    }
    const label = lane.jump ? (en ? 'Launch' : 'Envol') : (en ? 'Grip' : 'Appui');
    engine.showMessage(label + ' · ' + rally.count + '/4');
    return;
  }
}

export function rallySurface(forks, x, y, width) {
  for (const fork of forks) {
    const dx = x - fork.x, dy = y - fork.y;
    const distance = dx * Math.cos(fork.angle) + dy * Math.sin(fork.angle);
    if (distance >= 0 && distance < fork.span && Math.abs(dy * Math.cos(fork.angle) - dx * Math.sin(fork.angle)) <= width * 0.46) return fork.surface;
  }
  return 'road';
}
