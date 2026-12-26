import { getKartForHero } from './kartRoster.js';
import { applyKartLivery } from './kartLivery.js';
import { MAX_POSES } from './kartTimeTrial.js';

// Device-local, independent of the career save and cloud sync. IndexedDB can
// store typed arrays directly, without a base64 copy or localStorage writes.
export const TRIAL_DATABASE = 'multiverse-breach-kart-trials';
const STORE = 'circuits';
const STRIDE = 10;
export const MAX_TRAIL_BYTES = MAX_POSES * STRIDE * Float32Array.BYTES_PER_ELEMENT;
const EPSILON = 1e-7;

function layout(track, width = track.roadWidth) {
  // A stable id can outlive an edited road. Retire its incompatible ghost.
  const data = JSON.stringify([width, track.waypoints.map(p => [p.x, p.y]), track.checkpoints.length]);
  let hash = 2166136261;
  for (let i = 0; i < data.length; i++) hash = Math.imul(hash ^ data.charCodeAt(i), 16777619);
  return hash >>> 0;
}

export function encodeTrialRecord(track, record) {
  if (record.trackId !== track.id || record.poses.length > MAX_POSES) throw new RangeError('Invalid track or trail length');
  const frames = new Float32Array(record.poses.length * STRIDE);
  for (const [i, p] of record.poses.entries()) {
    frames.set([p.time, p.x, p.y, p.angle, p.speed, p.steerInput, p.drift, p.air, p.progress, p.cut ? 1 : 0], i * STRIDE);
  }
  return {
    version: 1, trackId: track.id, layout: layout(track), heroId: record.kartSpec.heroId,
    paint: record.kartSpec.livery?.color ?? null, time: record.time,
    gates: [...record.gates], fastest: [...record.fastest], frames
  };
}

const inRange = (number, min, max) => Number.isFinite(number) && number >= min && number <= max;

export function decodeTrialRecord(track, raw, lookup = getKartForHero) {
  if (raw?.version !== 1 || raw.trackId !== track.id) return null;
  // A wider shoulder keeps old trajectories and sectors valid. The hash still
  // covers every centreline point and checkpoint count, including old records.
  if (raw.layout !== layout(track) && !(track.previousRoadWidth < track.roadWidth
    && raw.layout === layout(track, track.previousRoadWidth))) return null;
  const { frames, time, gates, fastest, heroId, paint } = raw;
  const count = track.checkpoints.length;
  if (!(frames instanceof Float32Array) || frames.length < STRIDE * 2 || frames.length % STRIDE
    || frames.buffer.byteLength > MAX_TRAIL_BYTES || !inRange(time, 0.01, 86400)
    || !Array.isArray(gates) || gates.length !== count || gates.at(-1) !== time
    || !Array.isArray(fastest) || fastest.length !== count || typeof heroId !== 'string'
    || (paint !== null && (typeof paint !== 'string' || !/^#[0-9a-f]{6}$/i.test(paint)))) return null;
  for (let i = 0; i < count; i++) {
    const previous = gates[i - 1] || 0;
    if (!inRange(gates[i], previous, time) || !inRange(fastest[i], 0, gates[i] - previous + EPSILON)) return null;
  }
  // Only an installed, known pilot may supply a driver sprite or chassis.
  // Never trust URLs, meshes or asset paths from saved data.
  const pilot = lookup(heroId);
  if (!pilot || pilot.heroId !== heroId) return null;
  const poses = [];
  for (let i = 0; i < frames.length; i += STRIDE) {
    const [t, x, y, angle, speed, steerInput, drift, air, progress, cut] = frames.subarray(i, i + STRIDE);
    if (!inRange(t, 0, Math.fround(time)) || (i > 0 && t <= poses.at(-1).time)
      || !inRange(x, 0, 960) || !inRange(y, 0, 540) || !inRange(angle, -1e6, 1e6)
      || !inRange(speed, -100, 420) || !inRange(steerInput, -1, 1)
      || !inRange(drift, 0, 1) || !inRange(air, 0, 2) || !inRange(progress, 0, 1)
      || (cut !== 0 && cut !== 1)) return null;
    poses.push({ time: t, x, y, angle, speed, steerInput, drift, air, progress, cut: Boolean(cut) });
  }
  if (poses[0].time !== 0 || poses[0].progress !== 0
    || poses.at(-1).time !== Math.fround(time) || poses.at(-1).progress !== 1) return null;
  poses.at(-1).time = time;
  return { trackId: track.id, time, gates, fastest, poses, kartSpec: paint ? applyKartLivery(pilot, { color: paint }) : pilot };
}

// Merge inside the database transaction. A later finish in another tab can
// still set a sector record even if that lap was slower overall.
export function mergeTrialRecords(stored, candidate) {
  if (!stored) return candidate;
  if (stored.trackId !== candidate.trackId || stored.fastest.length !== candidate.fastest.length) {
    throw new RangeError('Cannot merge records for different circuits');
  }
  const lap = stored.time + EPSILON < candidate.time ? stored : candidate;
  const fastest = candidate.fastest.map((s, i) => Math.min(s, stored.fastest[i]));
  return fastest.every((s, i) => s === lap.fastest[i]) ? lap : { ...lap, fastest };
}

function failure(error) {
  return { status: error?.name === 'QuotaExceededError' ? 'quota' : 'unavailable' };
}

// The world ID belongs to career progress. A new centreline has a separate
// local ghost slot, so an earlier road and its best lap survive a rollback.
export function trialStorageKey(track) {
  return track.layoutRevision ? track.id + '/road-' + track.layoutRevision : track.id;
}

export function accessTrialRecord(track, action, candidate, lookup) {
  const key = trialStorageKey(track);
  return new Promise(resolve => {
    let done = false;
    let db, tx;
    const finish = result => {
      if (done) return;
      done = true;
      clearTimeout(timeout);
      db?.close();
      resolve(result);
    };
    // A blocked database must not leave the starting grid disabled.
    const timeout = setTimeout(() => {
      try { tx?.abort(); } catch { /* already settled */ }
      finish(failure());
    }, 3000);
    let open;
    try { open = globalThis.indexedDB.open(TRIAL_DATABASE, 1); }
    catch (error) { finish(failure(error)); return; }
    open.onupgradeneeded = () => {
      if (done) open.transaction.abort();
      else open.result.createObjectStore(STORE);
    };
    open.onblocked = () => finish(failure());
    open.onerror = () => finish(failure(open.error));
    open.onsuccess = () => {
      db = open.result;
      if (done) { db.close(); return; }
      try {
        tx = db.transaction(STORE, action === 'read' ? 'readonly' : 'readwrite');
        const store = tx.objectStore(STORE);
        let result = { status: 'empty', record: null };
        tx.onabort = () => finish(failure(tx.error));
        tx.oncomplete = () => finish(result);
        if (action === 'clear') {
          store.delete(key);
          return;
        }
        const request = store.get(key);
        request.onsuccess = () => {
          try {
            const raw = request.result;
            const stored = raw === undefined ? null : decodeTrialRecord(track, raw, lookup);
            // Leave malformed or incompatible records intact until the user
            // explicitly erases this circuit.
            if (raw !== undefined && !stored) { result = { status: 'invalid' }; return; }
            if (stored) result = { status: 'saved', record: stored };
            if (action !== 'save') return;
            const record = mergeTrialRecords(stored, candidate);
            const data = encodeTrialRecord(track, record);
            if (!decodeTrialRecord(track, data, lookup)) { result = { status: 'invalid' }; return; }
            store.put(data, key);
            result = { status: 'saved', record };
          } catch (error) {
            tx.abort();
            finish(failure(error));
          }
        };
      } catch (error) { finish(failure(error)); }
    };
  });
}
