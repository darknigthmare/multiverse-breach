import { EXTINCTION_TITANS, TITAN_ATTACKS, tickTitanSiege, titanZones } from './extinctionTitans.js';
import { EXTINCTION_WARDENS, wardenZones, insideWardenZone } from './extinctionWardens.js';
import { getExtinctionCircle } from './extinctionResonance.js';
import { hasExtinctionSight, jumpExtinction } from './extinctionArena.js';
import { damageExtinctionEnemy, mitigateExtinctionProtocolDamage } from './extinctionSignatures.js';

import {
  activeExtinctionAnchor, districtStrikeZones, DISTRICT_STRIKES, slamExtinctionAnchors, tickExtinctionBreach
} from './extinctionBreach.js';

export const CHAMPION = 'Champion de Trame';
export const PROTECTOR = 'Drone Protecteur';
export const FIELD_LOADOUTS = Object.freeze(['shotgun', 'plasma', 'rocket']);

// Selection during the briefing and drops during play use exactly the same weapon.
export function extinctionFieldArm(type, lang = 'fr') {
  const fr = lang === 'fr';
  if (type === 'shotgun') return { type, name: fr ? 'Fusil à pompe' : 'Shotgun', color: '#e67e22',
    fireRate: 1.5, spread: .28, dmgMult: 2.1, maxAmmo: 8 };
  if (type === 'plasma') return { type, name: fr ? 'Fusil plasma' : 'Plasma rifle', color: '#3498db',
    fireRate: .45, spread: .05, dmgMult: .65, maxAmmo: 60 };
  if (type === 'rocket') return { type, name: fr ? 'Lance-roquettes' : 'Rocket launcher', color: '#e74c3c',
    fireRate: 2.4, spread: .15, dmgMult: 4.5, maxAmmo: 4 };
  return null;
}

export function createExtinctionAssault(level = 'standard') {
  if (!['standard', 'veteran'].includes(level)) return null;
  return { level, wave: 0, pending: null, after: null, next: 0, index: 0, bossTurn: 0, last: -1,
    phase: 0, drones: 0, dodges: 0, interrupts: 0, hits: 0, slammed: 0, slam: null,
    boost: false, diving: false, readyAt: 0 };
}

const pattern = (shape, range, size, charge, damage, color, fr, en) =>
  ({ shape, range, size, charge, damage, color, fr, en });

export const EXTINCTION_PATTERNS = Object.freeze({
  ...DISTRICT_STRIKES, ...TITAN_ATTACKS,
  rush: pattern('lane', 6, .77, 65, 5, '#ff9972', 'Charge', 'Rush'),
  sniper: pattern('lane', 23, .42, 87, 8, '#ffe577', 'Tir précis', 'Snipe'),
  quake: pattern('ring', 4.4, 4.5, 76, 8, '#d5a3ff', 'Séisme', 'Quake'),
  swarm: pattern('mark', 10, 1.58, 72, 4, '#93ff9a', 'Essaim', 'Swarm'),
  drain: pattern('mark', 14, 2.12, 87, 6, '#77dbff', 'Surcharge', 'Surge'),
  lance: pattern('lane', 22, 1.25, 82, 11, '#ff9261', 'Lance', 'Lance'),
  cross: pattern('cross', 17, .85, 86, 10, '#ffa6eb', 'Cisaille', 'Shear'),
  chord: pattern('chord', 23, .53, 94, 10, '#ffc16b', 'Accord', 'Chord'),
  crown: pattern('crown', 20, 4.1, 96, 11, '#71ffde', 'Couronne', 'Crown'),
  pincer: pattern('pincer', 18, .71, 72, 10, '#ff829e', 'Pince', 'Pincer'),
  spores: pattern('spores', 20, 1.48, 92, 9, '#b2ff78', 'Spores', 'Spores'),
  nova: pattern('ring', 13, 13, 72, 12, '#ffc45e', 'Onde', 'Pulse')
});
const byKind = { Traqueur: 'rush', Sniper: 'sniper', Briseur: 'quake', Essaim: 'swarm', [PROTECTOR]: 'drain' };
const live = state => state?.phase === 'running' && !state.paused && state.hp > 0;
const distance = (state, target) => Math.hypot(state.px - target.wx, state.py - target.wy);

function telegraph(state, enemy, key) {
  const spec = EXTINCTION_PATTERNS[key];
  const d = distance(state, enemy);
  if (d > spec.range || !hasExtinctionSight(state, enemy)) return null;
  const veteran = state.assault.level === 'veteran';
  const ticks = Math.round(spec.charge * (veteran ? .79 : 1) * (state.scan > 0 ? 1.22 : 1));
  // Capture origin and aim once. A turning camera or moving target cannot
  // steer an already announced attack. The player can leave its footprint.
  const p = { key, source: enemy.id, wx: enemy.wx, wy: enemy.wy, x: state.px, y: state.py,
    dx: d ? (state.px - enemy.wx) / d : 0, dy: d ? (state.py - enemy.wy) / d : 1,
    started: state.t, impact: state.t + ticks + (getExtinctionCircle(state)?.effect === 'chorus' ? 30 : 0) };
  p.zones = spec.shape === 'titan' ? titanZones(p, spec)
    : spec.shape === 'district' ? districtStrikeZones(state, p, spec) : wardenZones(p, spec);
  return p;
}

export function inExtinctionStrike(state, attack) {
  if (!attack || !hasExtinctionSight(state, attack)) return false;
  if (attack.jumpable && (state.jumpHeight || 0) > .51) return false;
  if (attack.zones) return attack.zones.some(zone => insideWardenZone(zone, state.px, state.py));
  const spec = EXTINCTION_PATTERNS[attack.key];
  const x = state.px - attack.wx, y = state.py - attack.wy;
  switch (spec.shape) {
    case 'ring': return Math.hypot(x, y) <= spec.size && (state.jumpHeight || 0) <= .51;
    case 'mark': return Math.hypot(state.px - attack.x, state.py - attack.y) <= spec.size;
    case 'cross': {
      const ax = Math.abs(state.px - attack.x), ay = Math.abs(state.py - attack.y);
      return Math.min(ax, ay) <= spec.size && Math.max(ax, ay) <= 8;
    }
    default: {
      const along = x * attack.dx + y * attack.dy;
      return along >= 0 && along <= spec.range && Math.abs(x * attack.dy - y * attack.dx) <= spec.size;
    }
  }
}

function choose(state, boss, attackers) {
  const a = state.assault;
  if (boss && a.phase !== 2) {
    const form = EXTINCTION_TITANS[boss.titan] || EXTINCTION_WARDENS[boss.warden];
    const sequence = a.phase === 1 ? form?.first || ['lance', 'cross'] : form?.rupture || ['nova', 'cross', 'lance'];
    const local = activeExtinctionAnchor(state);
    const turn = local ? Math.floor(a.bossTurn / 2) : a.bossTurn;
    const key = local && a.bossTurn % 2 === (boss.titan ? 1 : 0) ? state.breach.mode : sequence[turn % sequence.length];
    const strike = telegraph(state, boss, key)
      || telegraph(state, boss, 'lance');
    if (strike) a.bossTurn++;
    return strike;
  }
  for (let i = 0; i < attackers.length; i++) {
    const index = (a.index + i) % attackers.length;
    const enemy = attackers[index], key = byKind[enemy.kind];
    const strike = key && telegraph(state, enemy, key);
    if (strike) {
      a.index = index + 1;
      return strike;
    }
  }
  return null;
}

// A second impulse clears low cover. The third press commits to a landing
// strike. Cooldown and landing reset are measured in active simulation ticks.
export function jumpExtinctionAssault(state) {
  if (!live(state)) return false;
  const a = state.assault;
  const launch = getExtinctionCircle(state);
  if (jumpExtinction(state)) {
    if (a) a.currentJump = launch?.effect === 'current';
    return true;
  }
  if (!a || !state.jumpVelocity || state.jumpHeight < .18 || a.diving) return false;
  if (a.boost) {
    state.jumpVelocity = -.34;
    a.diving = true;
    return true;
  }
  if (state.t < a.readyAt) return false;
  state.jumpVelocity = .121;
  a.boost = true;
  a.readyAt = state.t + (a.currentJump ? 60 : 100);
  a.currentJump = false;
  return true;
}

function landing(state, onKill) {
  const a = state.assault;
  if (state.jumpVelocity || !a.boost) return;
  a.boost = false;
  if (!a.diving) return;
  a.diving = false;
  a.slammed++;
  slamExtinctionAnchors(state);
  a.slam = { wx: state.px, wy: state.py, time: state.t };
  for (const enemy of state.enemies) {
    if (enemy.hp > 0 && distance(state, enemy) <= 3 && hasExtinctionSight(state, enemy)) {
      damageExtinctionEnemy(state, enemy, 26, onKill, 3);
    }
  }
}

export function tickExtinctionAssault(state, onKill) {
  const a = state?.assault;
  if (!a || !live(state) || !Number.isSafeInteger(state.t) || state.t <= a.last) return;
  a.last = state.t;
  landing(state, onKill);
  tickExtinctionBreach(state);
  const attackers = state.enemies.filter(e => e.hp > 0);
  const boss = attackers.find(e => e.kind === CHAMPION);
  a.drones = attackers.filter(e => e.kind === PROTECTOR).length;
  if (boss?.shieldActive && !a.drones) boss.shieldActive = false;
  const phase = !boss ? 0 : !boss.bossShieldTriggered ? 1 : a.drones ? 2 : 3;
  if (state.siege) tickTitanSiege(state, phase, f => {
    for (const enemy of attackers) {
      if (distance({ px: f.wx, py: f.wy }, enemy) <= f.radius && hasExtinctionSight(state, enemy, f)) {
        damageExtinctionEnemy(state, enemy, 12, onKill);
      }
    }
  });
  if (a.wave !== state.wave || phase !== a.phase) {
    Object.assign(a, { phase, wave: state.wave, pending: null, after: null,
      bossTurn: 0, index: 0, next: state.t + (phase ? 18 : 42) });
  }
  if (a.after && state.t >= a.after.impact + 22) a.after = null;
  if (a.slam && state.t >= a.slam.time + 18) a.slam = null;
  if (!a.pending && state.t >= a.next && attackers.length) {
    a.pending = choose(state, boss, attackers);
    a.next = state.t + 10;
  }
  const p = a.pending;
  const circle = getExtinctionCircle(state);
  const gate = circle?.effect === 'gate';
  const entered = gate && !a.insideGate;
  a.insideGate = gate;
  if (!p) return;
  if (entered && state.t >= (a.gateReady || 0)) {
    a.interrupts++;
    a.gateReady = state.t + 300;
    a.pending = null;
    a.next = state.t + 60;
    state.statusText = state.lang === 'en' ? 'Gate · counterfire interrupted' : 'Passage · riposte interrompue';
    return;
  }
  const enemy = attackers.find(e => e.id === p.source);
  if (!enemy) {
    a.pending = null;
    a.interrupts++;
    a.next = state.t + 32;
    return;
  }
  if (state.t < p.impact) return;
  a.pending = null;
  a.next = state.t + (phase === 3 ? 26 : phase ? 39 : 63);
  const hit = inExtinctionStrike(state, p);
  a.after = { ...p, hit };
  if (!hit) {
    a.dodges++;
    if (state.siege && enemy.titan && TITAN_ATTACKS[p.key]) {
      state.siege.exposedUntil = state.t + 120;
      enemy.exposedUntil = state.siege.exposedUntil;
    }
    return;
  }
  const raw = EXTINCTION_PATTERNS[p.key].damage * (a.level === 'veteran' ? 1.5 : 1);
  const amount = mitigateExtinctionProtocolDamage(state, circle?.effect === 'haven' ? raw / 2 : raw);
  const absorbed = Math.min(state.armor || 0, Math.ceil(amount * .5));
  state.armor = (state.armor || 0) - absorbed;
  state.hp = Math.max(0, state.hp - (amount - absorbed));
  a.hits++;
}

export function assaultReadout(state, lang) {
  const a = state.assault, fr = lang === 'fr';
  const jump = a.diving ? (fr ? 'CHUTE' : 'DIVE') : a.boost ? (fr ? 'FRAPPE' : 'SLAM')
    : state.jumpVelocity && state.t >= a.readyAt ? (fr ? 'IMPULSION' : 'BOOST') : (fr ? 'SAUT' : 'JUMP');
  return { jump, phase: a.phase, hits: a.hits, interrupts: a.interrupts, dodges: a.dodges,
    slammed: a.slammed, cooldown: Math.max(0, Math.ceil((a.readyAt - state.t) / 60)) };
}
