import { getExtinctionTravel, hasExtinctionSight } from './extinctionArena.js';

// Shift is a separate role action. It never spends signature resources or
// changes the four source actions of the selected fighter.
const skill = (fr, en, cooldown, effects) => ({ name: { fr, en }, cooldown, ...effects });
export const EXTINCTION_ROLES = {
  tactical: skill('Veille', 'Watch', 480, { turret: 520 }),
  hacker: skill('Scan', 'Scan', 360, { scan: 360 }),
  marine: skill('Renfort', 'Reinforce', 420, { armor: 18 }),
  horror: skill('Regain', 'Recover', 480, { heal: 20 }),
  slayer: skill('Ruée', 'Dash', 240, { step: 2.4, axis: 'forward' }),
  support: skill('Relais', 'Relay', 420, { heal: 10, armor: 10 }),
  operator: skill('Écho', 'Echo', 390, { scan: 210, turret: 180 }),
  ranger: skill('Écart', 'Sidestep', 270, { step: 2.8, axis: 'right', cover: 24 }),
  guardian: skill('Dôme', 'Dome', 480, { cover: 120 }),
  racer: skill('Sprint', 'Sprint', 330, { sprint: 150 }),
  investigator: skill('Indice', 'Trace', 360, { scan: 180, cover: 48 }),
  survivor: skill('Repli', 'Retreat', 300, { step: 2.1, axis: 'back', cover: 36 }),
  medic: skill('Soin', 'Mend', 480, { heal: 12, regen: 240 }),
  technician: skill('Balise', 'Beacon', 420, { turret: 300, armor: 8 }),
  performer: skill('Tempo', 'Tempo', 360, { sprint: 90, scan: 150 })
};
export const EXTINCTION_CONTACT_PERIOD = 70;
const COUNTER_WINDOW = 18;
const live = s => s?.phase === 'running' && !s.paused && s.hp > 0;
const seconds = ticks => Math.ceil(ticks / 6) / 10;

export function getExtinctionRole(category) {
  return Object.hasOwn(EXTINCTION_ROLES, category) ? EXTINCTION_ROLES[category] : EXTINCTION_ROLES.marine;
}

export function describeExtinctionRole(category, lang) {
  const role = getExtinctionRole(category);
  const fr = lang === 'fr', parts = [];
  const duration = ticks => String(seconds(ticks)).replace('.', fr ? ',' : '.') + ' s';
  if (role.step) {
    const direction = (fr ? { forward: 'devant', right: 'à droite', back: 'en arrière' }
      : { forward: 'forward', right: 'right', back: 'backward' })[role.axis];
    parts.push(fr ? `Pas ${direction} ou dans la direction maintenue` : `Step ${direction} or in your held direction`);
  }
  if (role.armor) parts.push(`+${role.armor} ${fr ? 'armure' : 'armor'}`);
  if (role.heal) parts.push(fr ? `+${role.heal} PV, surplus converti à moitié en armure` : `+${role.heal} HP, half of excess becomes armor`);
  if (role.regen) parts.push(fr ? '+6 PV par seconde pendant 4 s' : '+6 HP per second for 4 s');
  if (role.scan) parts.push((fr ? 'Ralentissement ' : 'Slow ') + duration(role.scan));
  if (role.turret) parts.push((fr ? 'Soutien autonome ' : 'Automatic support ') + duration(role.turret));
  if (role.cover) parts.push((fr ? 'Protection au contact ' : 'Contact protection ') + duration(role.cover));
  if (role.sprint) parts.push((fr ? 'Vitesse +35 % pendant ' : 'Speed +35% for ') + duration(role.sprint));
  return parts.join(' · ') + (fr ? ' · Recharge ' : ' · Cooldown ') + duration(role.cooldown);
}

export function extinctionContactPressure(state) {
  if (state.assault && state.jumpHeight > 1) return 0;
  let pressure = 0;
  for (const enemy of state.enemies || []) {
    if (enemy.hp > 0 && Math.hypot(enemy.wx - state.px, enemy.wy - state.py) < 1.25
      && hasExtinctionSight(state, enemy)) pressure += enemy.dmg || 0;
  }
  return pressure;
}

// The prompt and the pulse share the same range and occlusion rules. A
// successful counter is recorded only if contact still occurs on that tick.
export function getExtinctionContactCue(state) {
  if (!live(state)) return null;
  if (state.parryFeedbackUntil > state.t) return 'parried';
  const delay = EXTINCTION_CONTACT_PERIOD - state.t % EXTINCTION_CONTACT_PERIOD;
  if (delay > COUNTER_WINDOW || !extinctionContactPressure(state)) return null;
  if (state.coverUntil >= state.t + delay || state.parryAt === state.t + delay) return 'covered';
  return state.skillCooldown > 0 ? 'move' : 'counter';
}

// Inside the reserved 36×36 reticle, outside the ability and readiness marks.
// The gap shrinks to zero on the contact tick. Use simulation time so pausing
// or lowering the refresh rate cannot change the timing.
export function drawExtinctionContactRing(ctx, state, width, height) {
  const cue = state.contactCue;
  if (!cue || !live(state)) return;
  const protectedNow = cue === 'covered' || cue === 'parried';
  const remaining = EXTINCTION_CONTACT_PERIOD - state.t % EXTINCTION_CONTACT_PERIOD;
  const arc = protectedNow ? Math.PI : Math.PI * (1 - 0.8 * remaining / COUNTER_WINDOW);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, width / 2, height / 2);
  ctx.beginPath();
  ctx.arc(0, 0, 16.5, -Math.PI / 2 - arc, -Math.PI / 2 + arc);
  ctx.strokeStyle = '#101623';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = protectedNow ? '#71ffcb' : cue === 'counter' ? '#ffcb62' : '#ff7056';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();
}

export function absorbExtinctionContact(state) {
  if (state.parryAt === state.t) {
    state.parryAt = null;
    state.parries = (state.parries || 0) + 1;
    state.parryFeedbackUntil = state.t + 36;
    return true;
  }
  return state.coverUntil >= state.t;
}

function performStep(state, role) {
  const keys = state.moveKeys || {};
  let side = Number(Boolean(keys.strafeRight)) - Number(Boolean(keys.strafeLeft));
  let forward = Number(Boolean(keys.forward)) - Number(Boolean(keys.back));
  if (!forward && !side) {
    if (role.axis === 'right') side = 1;
    else forward = role.axis === 'back' ? -1 : 1;
  }
  const step = role.step / Math.hypot(forward, side);
  const sin = Math.sin(state.angle), cos = Math.cos(state.angle);
  const to = getExtinctionTravel(state, (sin * forward + cos * side) * step, (cos * forward - sin * side) * step);
  if (Math.hypot(to.x - state.px, to.y - state.py) < 0.06) return false;
  state.px = to.x; state.py = to.y;
  state.vx = 0; state.vy = 0;
  state.dash = 220;
  return true;
}

export function activateExtinctionRole(state, lang = 'fr') {
  if (!live(state) || state.skillCooldown > 0) return false;
  const role = getExtinctionRole(state.heroCategory);
  const parry = getExtinctionContactCue(state) === 'counter';
  if (role.step && !performStep(state, role) && !parry) {
    state.statusText = lang === 'fr' ? 'Passage bloqué · choisis une autre direction.' : 'Blocked · choose a different direction.';
    return false;
  }
  if (parry) state.parryAt = state.t + EXTINCTION_CONTACT_PERIOD - state.t % EXTINCTION_CONTACT_PERIOD;
  if (role.scan) state.scan = Math.max(state.scan || 0, role.scan);
  if (role.turret) state.turret = Math.max(state.turret || 0, role.turret);
  if (role.heal) {
    const restored = Math.min(state.maxHp - state.hp, role.heal);
    state.hp += restored;
    // At full health convert unused immediate recovery into half armor.
    state.armor = (state.armor || 0) + Math.floor((role.heal - restored) / 2);
  }
  if (role.armor) state.armor = (state.armor || 0) + role.armor;
  if (role.cover) state.coverUntil = state.t + role.cover;
  if (role.sprint) state.sprintUntil = state.t + role.sprint;
  if (role.regen) state.regenUntil = state.t + role.regen;
  state.skillCooldown = role.cooldown;
  state.statusText = role.name[lang] + (lang === 'fr' ? ' · capacité activée' : ' · ability active');
  return true;
}

export function tickExtinctionRole(state) {
  if (state.regenUntil >= state.t && state.hp > 0 && (state.regenUntil - state.t) % 60 === 0) {
    state.hp = Math.min(state.maxHp, state.hp + 6);
  }
  if (state.parryAt < state.t && state.parryAt != null) state.parryAt = null;
}

export function getExtinctionRoleReadout(state) {
  const role = getExtinctionRole(state.heroCategory);
  const activeTicks = Math.max(0, role.turret ? state.turret || 0 : 0, role.scan ? state.scan || 0 : 0,
    (state.sprintUntil || 0) - state.t, (state.coverUntil || 0) - state.t, (state.regenUntil || 0) - state.t);
  return { activeTicks, cooldown: role.cooldown, remaining: state.skillCooldown || 0,
    parries: state.parries || 0, cue: getExtinctionContactCue(state) };
}

export function getExtinctionMissionMeter(state) {
  const living = state.enemies?.filter(enemy => enemy.hp > 0) || [];
  const boss = living.find(enemy => enemy.kind === 'Champion de Trame');
  if (boss && state.runMode !== 'infestation') return { kind: 'boss', value: Math.ceil(boss.hp), max: Math.ceil(boss.maxHp), living: living.length };
  const mode = state.runMode;
  if (mode === 'infestation') return { kind: 'time', value: Math.min(60, Math.floor(state.t / 60)), max: 60, living: living.length };
  if (mode === 'extraction') return { kind: 'beacon', value: Math.min(3, state.beaconsStabilized || 0), max: 3, living: living.length };
  const max = mode === 'hunt' ? 2 : 4;
  const current = Math.max(0, Math.min(max, state.wave - (living.length ? 1 : 0)));
  return { kind: mode === 'hunt' ? 'trail' : 'signal', value: current, max, living: living.length };
}
