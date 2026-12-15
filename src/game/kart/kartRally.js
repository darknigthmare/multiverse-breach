import { crossedChoice } from './kartRoute.js';
import { KART_JUMP_SECONDS } from './kart3DMath.js';

// One straight per half. Keep the whole apron, launch edge and merge on
// one connected segment, even on the crossing of a figure eight.
export function createKartRally(track) {
  const { pathMetrics, waypoints, roadWidth } = track;
  const forks = [null, null];
  const cold = track.tags?.some(tag => ['snow', 'coast', 'slippery'].includes(tag));
  // Avoid the tight exits where the outer approach is blind.
  const approaches = {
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
      surface: cold === (index === 0) ? 'ice' : 'slow'
    };
    const point = (s, t, h = 0) => ({
      x: fork.x + Math.cos(angle) * s * fork.span - Math.sin(angle) * t * roadWidth,
      y: fork.y + Math.sin(angle) * s * fork.span + Math.cos(angle) * t * roadWidth,
      along: s * fork.span, across: t, h
    });
    fork.lanes = [-1, 1].map((side, i) => {
      const jump = i === index;
      return {
        ...point(0, side * 0.265), roadAnchor, angle, side, id: index * 2 + i,
        jump, color: jump ? '#65f6ff' : '#ffcd70', r: roadWidth * 0.19
      };
    });
    fork.quads = buildForkDeck(fork, point);
    forks[index] = fork;
  });
  return { forks, usedLap: [-1, -1], seen: [false, false, false, false], count: 0, missed: 0 };
}

// Shared world-space polygons for canvas and WebGL. The two coloured
// ribbons split around a striped median, then return to a single surface.
function buildForkDeck(fork, point) {
  const quads = [];
  const quad = (color, ...points) => quads.push({ color, points });
  const ice = fork.surface === 'ice';
  for (let n = 0; n < 8; n++) {
    const start = n / 8, end = (n + 1) / 8;
    for (let i = -3; i < 3; i++) {
      const a = i * 0.46 / 3, b = (i + 1) * 0.46 / 3;
      quad(n % 2 ? (ice ? '#628cbe' : '#763a45') : (ice ? '#79adc8' : '#854d4a'),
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

export function crossRallyFork(engine, x, y, input) {
  const { rally, player } = engine;
  const en = engine.lang === 'en';
  for (const fork of rally.forks) {
    if (rally.usedLap[fork.index] === player.lap || !crossedChoice(fork, x, y, player)) continue;
    rally.usedLap[fork.index] = player.lap;
    // Steering alone cannot claim the opposite lane. With lane assist a
    // neutral stick on a bend must not collect either branch automatically.
    const lane = fork.lanes.find(p => crossedChoice(p, x, y, player)
      && (!engine.keys.laneAssist || input.turn * p.side > 0));
    if (!lane) {
      player.speed *= 0.55;
      rally.missed++;
      engine.showMessage(en ? 'Missed fork · Hold left or right' : 'Voie manquée · Maintiens ← ou →');
      return;
    }
    if (!rally.seen[lane.id]) rally.count++;
    rally.seen[lane.id] = true;
    if (lane.jump) {
      player.air = KART_JUMP_SECONDS;
      player.boost = Math.max(player.boost, 0.58);
      player.speed = Math.max(player.speed, 215);
    } else {
      player.gripTime = Math.max(player.gripTime, 1.65);
    }
    engine.spawnParticles(player.x, player.y, lane.color, 9);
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
