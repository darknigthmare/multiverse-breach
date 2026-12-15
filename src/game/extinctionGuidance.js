import { getExtinctionLinkTarget } from './extinctionResonance.js';
import { extinctionExitHeading, getExtinctionApproachRoute, getExtinctionPassage, getExtinctionPassagePreview, getExtinctionSwitch, getExtinctionWalkingRoute, hasExtinctionSight, projectExtinctionPoint } from './extinctionArena.js';
import { EXTINCTION_DIRECTIVE_RANGE, EXTINCTION_HUNT_MARK_RANGE, getExtinctionActiveMarker, getExtinctionHuntLock, getExtinctionMargin, getExtinctionRadarPoint } from './extinctionFieldDirectives.js';
import { extinctionFocalLength, extinctionScreenY } from './extinctionPerspective.js';

const distance = (a, b) => Math.hypot(a.wx - b.wx, a.wy - b.wy);
const origin = state => ({ wx: state.px, wy: state.py });
const remainingPads = state => state.arena.boostPads.filter(pad => !state.clearedPads?.includes(pad.id));
const availableSwitch = (state, id) => state.arena.controls?.find(item => item.id === id && !item.open);
const aidCache = state => state.loot.find(item => item.id === state.guideCacheId && item.effect === 'heal' && !item.used);

// Pins live only on this run. A cleared pin advances to the next uncleared
// launch and hands guidance back to the mission once the circuit is complete.
export function extinctionGuidanceChoice(state) {
  const pin = state?.routeChoice;
  if (!pin || pin === 'mission' || pin === 'off') return pin || 'mission';
  if (pin === 'aid') return aidCache(state) ? 'aid' : 'mission';
  if (pin === 'link-reverse') return state.arena.link?.reverseReward && !state.arena.link.open && !state.linkArmed ? pin : 'mission';
  if (pin === 'link') return state.arena.link && !state.arena.link.open ? pin : 'mission';
  if (pin === 'switch-1' || pin === 'switch-2') return availableSwitch(state, pin) ? pin : 'mission';
  const remaining = remainingPads(state);
  return remaining.find(pad => pad.id === pin)?.id || remaining[0]?.id || 'mission';
}

export function selectExtinctionGuidance(state, choice) {
  if (state?.phase !== 'running' || state.hp <= 0 || !state.arena) return false;
  if (choice === 'direct' || choice === 'gate-A' || choice === 'gate-B') {
    if (extinctionGuidanceChoice(state) === 'off') return false;
    const id = choice === 'direct' ? null : choice.slice(-1);
    if (id && !getExtinctionPassagePreview(state, id)) return false;
    state.guideGateId = id;
    return true;
  }
  if (choice === 'link' || choice === 'link-reverse') {
    if (!state.arena.link || state.arena.link.open) return false;
    if (choice === 'link-reverse' && (!state.arena.link.reverseReward || state.linkArmed)) return false;
  } else if (choice === 'aid') {
    const start = origin(state);
    const nearest = state.loot.filter(item => !item.used && item.effect === 'heal')
      .sort((a, b) => distance(a, start) - distance(b, start))[0];
    if (!nearest) return false;
    state.guideCacheId = nearest.id;
  } else if (choice !== 'mission' && choice !== 'off' && !availableSwitch(state, choice)
    && !remainingPads(state).some(pad => pad.id === choice)) return false;
  state.routeChoice = choice;
  state.guideGateId = null;
  return true;
}

export function extinctionPadName(id, lang) {
  const names = lang === 'fr' ? { west: 'Ouest', east: 'Est', bridge: 'Pont' } : { west: 'West', east: 'East', bridge: 'Bridge' };
  return names[id];
}

function missionTarget(state, fr) {
  if (state.fieldOperation?.status === 'return' && state.fieldOperation.runId === state.runId) {
    const exit = state.loot.find(item => !item.used && item.id === state.fieldOperation.markerId);
    if (exit) return { point: exit, name: fr ? 'Sas de retour' : 'Return airlock' };
  }
  if (state.runMode === 'extraction') {
    const beacon = state.loot.find(item => !item.used && item.type === 'beacon' && item.wave === state.wave);
    if (beacon) return { point: beacon, name: beacon.label };
  }
  const marker = getExtinctionActiveMarker(state);
  if (marker) {
    const type = state.runMode === 'infestation' ? (fr ? 'Évent' : 'Vent') : 'Terminal';
    return { point: marker, name: type + ' ' + marker.index };
  }
  return null;
}

function padLeg(state, pad, lang) {
  const rail = state.arena.obstacles.find(box => box.id === pad.id);
  const centre = pad.x + pad.w / 2;
  const before = { wx: centre, wy: pad.y - 0.55 };
  const landing = { wx: centre, wy: rail.y + rail.h + 0.65 };
  const aligned = Math.abs(state.px - centre) < pad.w * 0.38 && state.py >= before.wy - 0.4 && state.py < pad.y + pad.h;
  const launched = state.launchPad === pad.id;
  const leg = launched || aligned ? [] : getExtinctionWalkingRoute(state, before);
  if (!launched && !aligned && !leg.length) return null;
  // Only a pad's last leg crosses a rail. The player still has to approach
  // from the south and move north for the simulation to trigger the jump.
  return { name: extinctionPadName(pad.id, lang), id: pad.id, circuit: true, reached: false,
    points: [...leg, landing], color: '#70f8ff' };
}

function destinationLeg(state, choice, lang) {
  if (choice === 'link' || choice === 'link-reverse') {
    const point = getExtinctionLinkTarget(state);
    const reached = !state.jumpHeight && !state.jumpVelocity && distance(origin(state), point) <= point.radius;
    const points = reached ? [point] : getExtinctionWalkingRoute(state, point);
    return points.length ? { name: point.call[lang || 'fr'], id: 'link-' + point.number,
      reached, points, color: state.arena.accent } : null;
  }
  const control = availableSwitch(state, choice);
  if (control) {
    const reached = getExtinctionSwitch(state)?.id === choice;
    const points = reached ? [control] : getExtinctionWalkingRoute(state, control);
    return points.length ? { name: (lang === 'fr' ? 'Commande ' : 'Switch ') + control.number,
      id: choice, control, reached, points, color: control.color } : null;
  }
  if (choice !== 'mission' && choice !== 'aid') return padLeg(state, state.arena.boostPads.find(pad => pad.id === choice), lang);
  const start = origin(state);
  if (choice === 'mission' && state.runMode === 'hunt') {
    const lock = getExtinctionHuntLock(state);
    if (!lock || lock.cue === 'marked' || lock.cue === 'overlap') return null;
    const reached = lock.cue !== 'blocked' && lock.cue !== 'far';
    const points = reached ? [start] : getExtinctionApproachRoute(state, lock.boss, EXTINCTION_HUNT_MARK_RANGE);
    if (!points.length) return null;
    return { name: lang === 'fr' ? 'Marquage' : 'Marking', id: 'hunt-core', points, reached,
      core: { wx: lock.boss.wx, wy: lock.boss.wy }, aligned: lock.cue === 'ready',
      color: lock.cue === 'ready' ? '#91e9bd' : '#ffe28a' };
  }
  const target = choice === 'aid'
    ? { point: aidCache(state), name: lang === 'fr' ? 'Soins' : 'Aid' }
    : missionTarget(state, lang === 'fr');
  if (!target) return null;
  const { point, name } = target;
  const reached = distance(start, point) < EXTINCTION_DIRECTIVE_RANGE;
  const points = reached ? [point] : getExtinctionWalkingRoute(state, point);
  return points.length ? { name, id: point.id, circuit: false, reached, points, color: choice === 'aid' ? '#88ffa7' : '#ffe28a' } : null;
}

function gateLeg(state, gate, lang, margin) {
  const passage = getExtinctionPassagePreview(state, gate.id, margin);
  if (!passage) return null;
  const reached = getExtinctionPassage(state)?.to.id === passage.to.id;
  const points = reached ? [gate] : getExtinctionWalkingRoute(state, gate);
  if (!points.length) return null;
  const direction = gate.id + ' → ' + passage.to.id;
  return { id: 'gate-' + gate.id, name: (lang === 'fr' ? 'Passage ' : 'Gate ') + direction, reached,
    points, passage, direction, color: passage.risk ? '#ffae73' : '#e5acff' };
}

export function getExtinctionGuidance(state, lang = state?.lang) {
  if (state?.phase !== 'running' || state.hp <= 0 || !state.arena) return null;
  const choice = extinctionGuidanceChoice(state);
  if (choice === 'off') return null;
  const gate = state.guideGateId && state.arena.gates.find(g => g.id === state.guideGateId);
  return gate ? gateLeg(state, gate, lang, getExtinctionMargin(state)) : destinationLeg(state, choice, lang);
}

export function extinctionRouteLength(state, route) {
  if (!route || route.reached) return 0;
  let previous = origin(state), total = 0;
  for (const point of route.points) {
    total += distance(previous, point);
    previous = point;
  }
  return total;
}

// Calculate the second leg only on the paused map. It starts at the real
// exit, so no metre is charged or drawn across the teleport itself. The
// nearest open vent can differ after the crossing and is resolved again.
export function getExtinctionPassagePlans(state, lang = state?.lang) {
  if (state?.phase !== 'running' || state.hp <= 0 || !state.arena) return [];
  const choice = extinctionGuidanceChoice(state);
  if (choice === 'off') return [];
  const direct = destinationLeg(state, choice, lang);
  const margin = getExtinctionMargin(state);
  const plans = [{ id: 'direct', route: direct, metres: extinctionRouteLength(state, direct) }];
  for (const gate of state.arena.gates) {
    const route = gateLeg(state, gate, lang, margin);
    if (!route) continue;
    const exit = route.passage.to;
    const next = { ...state, px: exit.wx, py: exit.wy, angle: extinctionExitHeading(exit),
      jumpHeight: 0, jumpVelocity: 0, launchPad: null, guideGateId: null };
    const after = destinationLeg(next, choice, lang);
    const metres = extinctionRouteLength(state, route) + extinctionRouteLength(next, after);
    plans.push({ id: route.id, route, after, metres });
  }
  return plans;
}

// Render before the wall pass, so cover occludes the ground projection and
// contact alerts, hazard decals, actors and the HUD all retain priority.
export function drawExtinctionGroundTrail(ctx, state, route, width, height) {
  if (!route || route.reached) return;
  const focal = extinctionFocalLength(width);
  const jump = state.jumpHeight || 0;
  let previous = origin(state);
  ctx.save();
  ctx.strokeStyle = '#091423';
  ctx.fillStyle = route.color;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';
  for (const point of route.points) {
    const length = distance(previous, point);
    if (length < 0.01) continue;
    const dx = (point.wx - previous.wx) / length, dy = (point.wy - previous.wy) / length;
    for (let d = 0.35; d < length; d += 1.1) {
      // Anchor marks to the destination to avoid sliding along with the camera.
      const centre = { wx: point.wx - dx * d, wy: point.wy - dy * d };
      const p = projectExtinctionPoint(centre, state);
      if (p.camZ < 1 || Math.abs(p.aim) > 0.9 || !hasExtinctionSight(state, centre)) continue;
      ctx.beginPath();
      for (const [along, side] of [[-.17, -.23], [.01, 0], [-.17, .23], [-.01, .23], [.18, 0], [-.01, -.23]]) {
        const c = projectExtinctionPoint({ wx: centre.wx + along * dx - side * dy, wy: centre.wy + along * dy + side * dx }, state);
        ctx.lineTo(width / 2 + c.aim * focal, extinctionScreenY(c.camZ, 0, width, height, jump));
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    previous = point;
  }
  ctx.restore();
}

export function drawExtinctionRouteRadar(ctx, state, route, radar) {
  if (!route) return;
  const { x, y, radius } = radar;
  const mark = getExtinctionRadarPoint(state, route.reached && route.core ? route.core : route.points[0], radius);
  if (!mark) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = route.color;
  ctx.fillStyle = route.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (route.reached && (!route.core || route.aligned)) {
    ctx.arc(0, 0, radius - 4, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.moveTo(0, 0);
    for (const point of route.reached ? [route.core] : route.points) {
      const p = getExtinctionRadarPoint(state, point, radius);
      ctx.lineTo(p.x, p.y);
      if (p.clamped) break;
    }
    ctx.stroke();
    ctx.rotate(Math.atan2(mark.y, mark.x));
    ctx.beginPath();
    ctx.moveTo(radius - 1, 0);
    ctx.lineTo(radius - 11, -6);
    ctx.lineTo(radius - 9, 0);
    ctx.lineTo(radius - 11, 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#071423';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();
}
