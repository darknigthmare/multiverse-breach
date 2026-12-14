// Fighter-only rules. Time is measured in active simulation seconds, so
// presentations, hit stop and pause cannot spend a defensive opportunity.
const STYLES = {
  assault: { fr: 'Assaut', en: 'Rush', timing: 7 / 60, restore: 6, step: 48, pressure: 15 },
  bulwark: { fr: 'Rempart', en: 'Bulwark', timing: 7 / 60, restore: 16, step: 24, pressure: 24 },
  ranged: { fr: 'Distance', en: 'Range', timing: 9 / 60, restore: 5, step: 24, pressure: 12 }
};
const RIPOSTE = 0.6;
const REARM = 0.45;

export function createFighterRhythm(ranged, stats, defense) {
  const canGuard = !defense?.provenance?.identityAuthored
    || (defense.effect === 'guard' && defense.targetSide === 'self');
  const style = stats.def >= 10 && stats.def >= stats.atk * 0.8 ? 'bulwark' : ranged ? 'ranged' : 'assault';
  return { style, canGuard, held: false, window: 0, rearm: 0, opening: 0, rival: null, queued: null };
}

export function clearFighterGuard(fighter) {
  const rhythm = fighter.rhythm;
  rhythm.held = false;
  rhythm.window = 0;
  rhythm.queued = null;
}

export function closeFighterOpening(fighter) {
  const rhythm = fighter.rhythm;
  rhythm.opening = 0;
  rhythm.rival = null;
  rhythm.queued = null;
  rhythm.window = 0;
}

export function advanceFighterRhythm(fighter, dt) {
  const r = fighter.rhythm;
  for (const key of ['window', 'rearm', 'opening']) {
    r[key] = r[key] > dt + 1e-8 ? r[key] - dt : 0;
  }
  if (!r.opening) r.rival = null;
}

// A press during recovery cannot become an automatic perfect guard later.
// Releasing one of several input owners does not create a second press.
export function sampleFighterGuard(fighter, requested, active) {
  const r = fighter.rhythm;
  if (!active) r.window = 0;
  else if (r.canGuard && !r.held && !r.rearm && !r.opening) {
    r.window = STYLES[r.style].timing;
    r.rearm = REARM;
  }
  r.held = requested;
}

export function isFighterStrike(action) {
  return ['light', 'heavy', 'special'].includes(action?.type)
    && (!action.effect || action.effect === 'damage') && action.base > 0
    && (!action.delivery || ['melee', 'projectile', 'contact'].includes(action.delivery))
    && !action.sequenceTargetId && !action.sequenceParent && !action.meleeSignature && !action.sourceCounterWave16
    && !action.sourceSligRifle && !action.reservedShot;
}

export function perfectFighterGuard(defender, attacker, action, projectile) {
  const r = defender.rhythm;
  // The native defence, shield and single-use ammunition contracts win.
  // Direct hits must belong to the current swing. Flights keep a release copy.
  if (!r.window || !r.canGuard || !defender.guarding || defender.battleItemShield > 0
    || defender.sourceProtectionWave16?.active || !isFighterStrike(action)
    || (projectile ? !action.sourceCommittedSideWave16 : attacker.action !== action)) return false;
  r.window = 0;
  r.opening = RIPOSTE;
  r.rival = attacker.runtimeId;
  defender.guard = Math.min(100, defender.guard + STYLES[r.style].restore);
  // Breaking contact stalls a melee attacker only. A remote projectile
  // cannot interrupt a later move by its owner.
  if (!projectile) {
    attacker.hitstun = Math.max(attacker.hitstun, 0.42);
    attacker.state = 'hit';
    attacker.vx = 0;
  }
  return true;
}

// Commit only after the native action passes its costs and cooldowns.
// The movement and guard bonuses stay bound to this opponent.
export function commitFighterRiposte(fighter, target, action) {
  const r = fighter.rhythm;
  if (r.opening > 0 && target?.runtimeId === r.rival && isFighterStrike(action)
    && (action.type === 'light' || action.type === 'heavy')) {
    const style = STYLES[r.style];
    const distance = Math.abs(target.x - fighter.x);
    const step = action.delivery === 'projectile'
      ? -Math.min(36, Math.max(0, action.range - distance))
      : Math.min(style.step, Math.max(0, distance - 62));
    action.riposte = { target: r.rival, step: action.type === 'light' ? step : 0,
      pressure: action.type === 'heavy' ? style.pressure : 0, moved: 0 };
  }
  closeFighterOpening(fighter);
}

export function advanceFighterRiposte(fighter, target, action, width) {
  const move = action.riposte;
  if (!move?.step || move.target !== target?.runtimeId || action.resolved || !(action.hitAt > 0)) return;
  const gap = (target.x - fighter.x) * action.facing;
  if (gap <= 0) return;
  const progress = Math.min(1, action.elapsed / action.hitAt);
  const delta = Math.min(Math.max(0, gap - 62), move.step * progress - move.moved);
  fighter.x = Math.max(66, Math.min(width - 66, fighter.x + action.facing * delta));
  move.moved += delta;
}

// Distinguish startup and recovery using the committed move's own time,
// without predicting hits. Native sequences can remain active after startup.
export function fighterRhythmStatus(fighter) {
  const r = fighter.rhythm, action = fighter.action;
  let phase = 'ready', progress = 1, remaining = 0;
  if (fighter.currentHp <= 0 || fighter.state === 'dead') phase = 'ko';
  else if (fighter.guardBreak > 0) {
    phase = 'broken'; remaining = fighter.guardBreak; progress = remaining / 1.15;
  } else if (fighter.hitstun > 0) {
    phase = 'stunned'; remaining = fighter.hitstun; progress = Math.min(1, remaining / 0.42);
  } else if (action) {
    if (action.elapsed < action.hitAt) {
      phase = action.riposte ? 'counter' : action.effect && action.effect !== 'damage' ? 'cast' : 'startup';
      remaining = action.hitAt - action.elapsed;
      progress = action.elapsed / action.hitAt;
    } else {
      phase = !action.resolved && (action.meleeSignature || action.sequenceTargetId) ? 'sequence' : 'recovery';
      remaining = action.duration - action.elapsed;
      progress = remaining / Math.max(0.001, action.duration - action.hitAt);
    }
  } else if (r.opening > 0) {
    phase = 'opening'; remaining = r.opening; progress = remaining / RIPOSTE;
  } else if (r.window > 0 && fighter.guarding) {
    phase = 'perfect'; remaining = r.window; progress = remaining / STYLES[r.style].timing;
  } else if (fighter.guarding) {
    phase = 'guard'; progress = fighter.guard / 100;
  } else if (r.rearm > 0) {
    phase = 'rearm'; remaining = r.rearm; progress = 1 - remaining / REARM;
  }
  return { style: r.style, canGuard: r.canGuard, light: r.light, heavy: r.heavy, phase,
    progress: Math.max(0, Math.min(1, progress)), remaining: Math.max(0, remaining) };
}

export function fighterStyleInfo(style, lang) {
  const data = STYLES[style];
  return data && { name: data[lang === 'fr' ? 'fr' : 'en'], windowMs: Math.round(data.timing * 1000),
    step: data.step, pressure: data.pressure, restore: data.restore };
}

export function fighterRiposteKeys(rhythm, reverse, gamepad = false) {
  return [rhythm.light && (gamepad ? 'X' : reverse ? 'P' : 'F'), rhythm.heavy && (gamepad ? 'Y' : reverse ? 'M' : 'G')]
    .filter(Boolean).join(' / ');
}
