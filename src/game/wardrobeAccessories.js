import { paintBeacon, paintWake } from './wardrobeGearPixels.js';
import { createReducedMotionReader } from './reducedMotion.js';

const reducedMotion = createReducedMotionReader();

// The save stores one optional string per hero. A plain outfit remains a plain
// ID, including old imports. Only an accessorized look needs the envelope.
// Never serialize artwork, inventory or a claim that the wearer owns a right.
const prefix = 'nexus-gear-v1:';
export function hasAccessories(value) {
  return typeof value === 'string' && value.startsWith(prefix);
}

export function readNexusGear(actor, value) {
  const empty = { outfit: null, beacon: null, wake: null };
  if (typeof value !== 'string') return empty;
  if (!hasAccessories(value)) return { ...empty, outfit: value };
  if (value.length > 4096) return empty;
  try {
    const parts = JSON.parse(value.slice(prefix.length));
    if (!Array.isArray(parts) || parts.length !== 5) return empty;
    const [universe, wearer, outfit, beacon, wake] = parts;
    if (wearer !== actor.id || universe !== actor.universe || hasAccessories(outfit)
        || ![outfit, beacon, wake].every(id => id === null || typeof id === 'string')) return empty;
    return { outfit, beacon, wake };
  } catch {
    return empty;
  }
}

export function writeNexusGear(actor, { outfit, beacon, wake }) {
  if (!beacon && !wake) return outfit ?? null;
  return prefix + JSON.stringify([actor.universe, actor.id, outfit, beacon, wake]);
}

// Each row reuses the thread and stamp of the corresponding trim. Personal
// archive badges have their own stitched pattern, even within a collection.
const forms = {
  nexus: [['Phare', 'Lighthouse'], ['Anneaux', 'Rings']],
  cross: [['Boussole', 'Compass'], ['Courants', 'Currents']],
  convergence: [['Astrolabe', 'Astrolabe'], ['Équinoxe', 'Equinox']],
  expedition: [['Cerf-volant', 'Kite'], ['Alizés', 'Trade winds']],
  nocturne: [['Croissant', 'Crescent'], ['Orbite', 'Orbit']],
  commando: [['Éclaireur', 'Scout'], ['Chevrons', 'Chevrons']],
  badge: [['Cachet', 'Seal'], ['Empreinte', 'Imprint']]
};

export function accessoryName(item, slot, lang, compact = false) {
  const name = forms[item.key][slot === 'beacon' ? 0 : 1][lang === 'fr' ? 0 : 1];
  if (compact && !item.sourceName) return name;
  return name + ' · ' + (item.sourceName || item.name)[lang];
}

export function drawNexusGear(ctx, x, y, actor, time, facing, height) {
  if (!actor.nexusGear || actor.sourceLocked || actor.sourceSceneId || actor.state === 'dead') return;
  const { beacon, wake, actorId, universe } = actor.nexusGear;
  if ((actor.heroId || actor.id) !== actorId || actor.universe !== universe) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((facing < 0 ? -1 : 1) * height / 100, height / 100);
  const phase = reducedMotion() || !Number.isFinite(time) ? 0 : time;
  if (wake && actor.state !== 'jump' && actor.state !== 'fall') paintWake(ctx, wake, phase);
  if (beacon) {
    ctx.translate(-42, -81);
    paintBeacon(ctx, beacon, phase);
  }
  ctx.restore();
}
