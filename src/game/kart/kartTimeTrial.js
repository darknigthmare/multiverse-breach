// A recording belongs to one circuit. The pose is visual only. Checkpoint
// receipts come from the same ordered gates that award a lap in EngineRace.
const SAMPLE_PERIOD = 1 / 30;
export const MAX_POSES = 2048;
const EPSILON = 1e-7;

function timingGates({ waypoints, checkpoints, pathMetrics }) {
  const { cumulative, segmentLengths, totalLength } = pathMetrics;
  return checkpoints.slice(1).map((_, i) => {
    const progress = (i + 1) / checkpoints.length;
    const distance = progress * totalLength;
    const index = segmentLengths.findIndex((size, j) => cumulative[j] + size >= distance);
    const a = waypoints[index], b = waypoints[(index + 1) % waypoints.length];
    const t = (distance - cumulative[index]) / segmentLengths[index];
    return {
      gate: i + 1, progress, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t,
      angle: Math.atan2(b.y - a.y, b.x - a.x)
    };
  });
}

function pose(kart, time, progress = kart.routeProgress) {
  const { x, y, angle, steerInput, speed, drift, air } = kart;
  return { time, x, y, angle, steerInput, speed, drift, air, progress };
}

// Compare clocks at the same distance along the connected road. A recovery,
// portal or reversal must not invent a split in the gap between two samples.
function referenceTimes(best) {
  const samples = [];
  for (const point of best?.poses || []) {
    if (!samples.length || point.progress > samples.at(-1).progress) samples.push(point);
  }
  return samples;
}

export function liveTrialDelta(samples, progress, elapsed) {
  if (samples.length < 2 || progress < 0 || progress > 1) return null;
  let a = 0, b = samples.length - 1;
  while (b - a > 1) {
    const mid = (a + b) >> 1;
    if (samples[mid].progress <= progress) a = mid;
    else b = mid;
  }
  const from = samples[a], to = samples[b];
  if (to.cut || to.progress - from.progress > 0.06) return null;
  const t = (progress - from.progress) / (to.progress - from.progress);
  if (!Number.isFinite(t) || t < 0 || t > 1) return null;
  return elapsed - (from.time + t * (to.time - from.time));
}

export function sampleGhost(poses, elapsed) {
  if (!poses.length || elapsed < 0 || elapsed > poses.at(-1).time) return null;
  let a = 0;
  let b = poses.length - 1;
  while (b - a > 1) {
    const mid = (a + b) >> 1;
    if (poses[mid].time <= elapsed) a = mid;
    else b = mid;
  }
  const start = poses[a], end = poses[b];
  if (elapsed >= end.time) return end;
  // Never draw a straight-line shortcut through buildings at a portal exit
  // or after recovery. A legal turbo can cover about 14 units per sample.
  if (end.cut || Math.hypot(end.x - start.x, end.y - start.y) > 24) return start;
  const t = (elapsed - start.time) / (end.time - start.time);
  const mix = key => start[key] + (end[key] - start[key]) * t;
  const turn = end.angle - start.angle;
  return {
    time: elapsed, x: mix('x'), y: mix('y'), speed: mix('speed'),
    angle: start.angle + Math.atan2(Math.sin(turn), Math.cos(turn)) * t,
    steerInput: mix('steerInput'), drift: mix('drift'), air: mix('air')
  };
}

export class KartTimeTrial {
  constructor(track, kart, reference) {
    this.trackId = track.id;
    this.gateCount = track.checkpoints.length;
    this.markers = timingGates(track);
    this.best = reference?.trackId === track.id ? reference : null;
    this.previousBest = this.best?.time ?? null;
    this.fastest = this.best?.fastest || [];
    this.laps = [];
    this.split = null;
    this.startLap(kart, 0);
  }

  startLap(kart, time) {
    this.started = time;
    this.elapsed = 0;
    this.gates = [];
    this.poses = [pose(kart, 0, 0)];
    this.reference = referenceTimes(this.best);
    this.liveDelta = null;
    this.period = SAMPLE_PERIOD;
    this.cut = false;
    this.ghost = null;
  }

  passGate(gate, time) {
    const elapsed = time - this.started;
    this.gates[gate - 1] = elapsed;
    const previous = this.best?.gates[gate - 1];
    const sector = elapsed - (this.gates[gate - 2] || 0);
    const pb = this.fastest[gate - 1];
    this.split = { gate, lap: this.laps.length + 1, time: elapsed, delta: previous == null ? null : elapsed - previous,
      sector, sectorDelta: pb == null ? null : sector - pb };
  }

  record(kart, time, force = false) {
    this.elapsed = time - this.started;
    if (this.elapsed - this.poses.at(-1).time + EPSILON < this.period && !force && !this.cut) return;
    // A player may park indefinitely. Thin the samples of a very long lap
    // instead of retaining a per-frame history for the lifetime of the tab.
    if (this.poses.length >= MAX_POSES) {
      this.poses = this.poses.filter((point, index, points) => {
        if (index % 2) return false;
        if (points[index - 1]?.cut) point.cut = true;
        return true;
      });
      this.period *= 2;
    }
    // A reversal across the start can project to 99% while no gate is earned.
    // Keep its visual pose, without marking an entire lap as already covered.
    const progress = Math.floor(kart.routeProgress * this.gateCount) === this.gates.length
      ? kart.routeProgress : this.poses.at(-1).progress;
    const next = pose(kart, this.elapsed, force ? 1 : progress);
    if (this.cut) next.cut = true;
    this.cut = false;
    this.poses.push(next);
  }

  update(kart, time) {
    if (kart.finished) return;
    this.record(kart, time);
    this.liveDelta = Math.floor(kart.routeProgress * this.gateCount) === this.gates.length
      ? liveTrialDelta(this.reference, kart.routeProgress, this.elapsed) : null;
    const frame = this.best && sampleGhost(this.best.poses, this.elapsed);
    this.ghost = frame ? {
      ...frame, id: 'lap-ghost', kartSpec: this.best.kartSpec, color: '#87f5ff'
    } : null;
  }

  completeLap(kart, time) {
    this.record(kart, time, true);
    this.passGate(this.gateCount, time);
    const improved = !this.best || this.elapsed + EPSILON < this.best.time;
    const sectors = this.gates.map((gate, i) => gate - (this.gates[i - 1] || 0));
    const sectorRecord = sectors.some((sector, i) => sector + EPSILON < (this.fastest[i] ?? Infinity));
    if (sectorRecord) this.fastest = sectors.map((sector, i) => Math.min(sector, this.fastest[i] ?? Infinity));
    this.laps.push({ ...this.split, improved, sectors });
    if (improved) {
      this.best = {
        trackId: this.trackId, kartSpec: kart.kartSpec,
        time: this.elapsed, gates: this.gates, poses: this.poses, fastest: this.fastest
      };
    } else if (sectorRecord) this.best = { ...this.best, fastest: this.fastest };
    if (kart.finished) this.ghost = null;
    else this.startLap(kart, time);
  }

  getHud() {
    return {
      time: this.elapsed, best: this.best?.time ?? null,
      liveDelta: this.liveDelta,
      split: this.split, gateCount: this.gateCount, gatesPassed: this.gates.length
    };
  }

  getResult() {
    return {
      best: this.best?.time ?? null, previousBest: this.previousBest,
      improved: this.laps.some(lap => lap.improved),
      fastest: [...this.fastest],
      laps: this.laps.map(lap => ({ ...lap, sectors: [...lap.sectors] }))
    };
  }
}
