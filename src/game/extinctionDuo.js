import { NEXUS_FIELD_RETURN_RANGE } from './nexusFieldOperation.js';

// Local extraction only. Player one owns movement, aim, loot and the radio
// handshake. Player two owns a separate three-key console on the same screen.
export const operatorKeys = ['U', 'I', 'O'];

export function createOperator(run, enabled) {
  if (!enabled || run.runMode !== 'extraction') return null;
  const site = run.arena.universe || run.arena.id || '';
  const channel = [...site].reduce((sum, ch) => (sum + ch.codePointAt(0)) % 6, 0);
  return { channel, readyAt: 0, lockUntil: 0, signal: null, synced: 0, assists: 0, misses: 0, revision: 0 };
}

const live = run => run?.operator && run.phase === 'running' && !run.paused && run.hp > 0;
const inRange = (run, item) => item && !item.used && Math.hypot(run.px - item.wx, run.py - item.wy) < NEXUS_FIELD_RETURN_RANGE;
const signalBeacon = run => run.loot.find(item => item.id === run.operator.signal.id);

// E starts a new call, never collects a beacon in the same press. A completed
// call stays accepted so the normal relay and witness rules can still run.
export function callOperator(run, item) {
  const op = run.operator;
  if (!op || item.type !== 'beacon') return false;
  if (!live(run) || run.wave !== item.wave || !inRange(run, item)) return true;
  if (op.synced === item.wave) return false;
  if (op.signal || op.synced + 1 !== item.wave) return true;
  const start = (op.channel + item.wave) % 3;
  const step = op.channel < 3 ? 1 : 2;
  const keys = [start, (start + step) % 3, (start + 2 * step) % 3, (start + step) % 3];
  op.signal = { id: item.id, keys: keys.slice(0, item.wave + 1), cursor: 0 };
  op.lockUntil = 0;
  op.revision++;
  return true;
}

export function tickOperator(run) {
  if (!live(run)) return false;
  const op = run.operator;
  if (op.signal && !inRange(run, signalBeacon(run))) {
    op.signal = null;
    op.revision++;
    return true;
  }
  return run.t === op.lockUntil || run.t === op.readyAt;
}

export function operate(run, key, revision) {
  if (!live(run) || !operatorKeys[key] || !Number.isInteger(key)) return false;
  const op = run.operator;
  if (revision !== op.revision) return false;
  if (op.signal) {
    if (run.t < op.lockUntil || !inRange(run, signalBeacon(run))) return false;
    const signal = op.signal;
    if (signal.keys[signal.cursor] !== key) {
      signal.cursor = 0;
      op.lockUntil = run.t + 45;
      op.misses++;
      op.revision++;
      return 'miss';
    }
    if (++signal.cursor === signal.keys.length) {
      op.synced++;
      op.signal = null;
      op.revision++;
      return 'sync';
    }
    return 'note';
  }
  // The support cooldown never blocks the next call. Do not spend a charge
  // on a stray key between the final note and player one's confirmation.
  if (op.synced > run.beaconsStabilized || run.t < op.readyAt) return false;
  if (key === 0) {
    if (run.armor >= 60) return false;
    run.armor = Math.min(60, run.armor + 12);
  }
  if (key === 1) run.scan = Math.max(run.scan, 240);
  if (key === 2) run.turret = Math.max(run.turret, 180);
  op.readyAt = run.t + 600;
  op.assists++;
  op.revision++;
  return 'support';
}

export function operatorView(run) {
  const op = run.operator;
  const mode = op.signal ? 'signal' : op.synced > run.beaconsStabilized ? 'confirm' : 'support';
  const ticks = mode === 'signal' ? op.lockUntil - run.t : op.readyAt - run.t;
  return { mode, armorFull: run.armor >= 60, revision: op.revision, keys: op.signal?.keys, cursor: op.signal?.cursor,
    seconds: Math.max(0, Math.ceil(ticks / 60)), synced: op.synced, assists: op.assists, misses: op.misses };
}

export function operatorReport(run) {
  const { synced, assists, misses } = run.operator;
  return { synced, assists, misses, arena: run.arena.universe || run.arena.id };
}

export function duoBrief(lang) {
  return lang === 'fr'
    ? 'J1 commande le tir et le déplacement. À chaque balise, appuie sur E ou Loot et reste à portée. J2 reproduit le signal sur U, I, O ou sur l’écran. J1 confirme avec E ou Loot. Éliminez le Champion ensemble.'
    : 'P1 moves and fires. At each beacon press E or Loot and stay in range. P2 plays back the signal with U, I, O or on screen. P1 confirms with E or Loot. Defeat the Champion together.';
}

export function duoSupport(lang) {
  return lang === 'fr'
    ? 'Entre les appels, J2 choisit une aide toutes les 10 s. U ajoute 12 points d’armure (60 max.), I ralentit les ennemis pendant 4 s et O active la tourelle pendant 3 s.'
    : 'Between calls, P2 selects one support action every 10s. U adds 12 armor (max 60), I slows enemies for 4s and O activates the turret for 3s.';
}
