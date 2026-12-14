// A recording belongs to one circuit. The pose is visual only. Checkpoint
// receipts come from the same ordered gates that award a lap in EngineRace.
const SAMPLE_PERIOD = 1 / 30;
const MAX_POSES = 2048;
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

function pose(kart, time) {
  const { x, y, angle, steerInput, speed, drift, air } = kart;
  return { time, x, y, angle, steerInput, speed, drift, air };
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
    this.laps = [];
    this.split = null;
    this.startLap(kart, 0);
  }

  startLap(kart, time) {
    this.started = time;
    this.elapsed = 0;
    this.gates = [];
    this.poses = [pose(kart, 0)];
    this.period = SAMPLE_PERIOD;
    this.cut = false;
    this.ghost = null;
  }

  passGate(gate, time) {
    const elapsed = time - this.started;
    this.gates[gate - 1] = elapsed;
    const previous = this.best?.gates[gate - 1];
    this.split = { gate, lap: this.laps.length + 1, time: elapsed, delta: previous == null ? null : elapsed - previous };
  }

  record(kart, time, force = false) {
    this.elapsed = time - this.started;
    if (this.elapsed - this.poses.at(-1).time + EPSILON < this.period && !force && !this.cut) return;
    // A player may park indefinitely. Thin the samples of a very long lap
    // instead of retaining a per-frame history for the lifetime of the tab.
    if (this.poses.length >= MAX_POSES) {
      this.poses = this.poses.filter((_, index) => index % 2 === 0);
      this.period *= 2;
    }
    const next = pose(kart, this.elapsed);
    if (this.cut) next.cut = true;
    this.cut = false;
    this.poses.push(next);
  }

  update(kart, time) {
    if (kart.finished) return;
    this.record(kart, time);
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
    this.laps.push({ ...this.split, improved, sectors });
    if (improved) {
      this.best = {
        trackId: this.trackId, kartSpec: kart.kartSpec,
        time: this.elapsed, gates: this.gates, poses: this.poses
      };
    }
    if (kart.finished) this.ghost = null;
    else this.startLap(kart, time);
  }

  getHud() {
    return {
      time: this.elapsed, best: this.best?.time ?? null,
      split: this.split, gateCount: this.gateCount, gatesPassed: this.gates.length
    };
  }

  getResult() {
    const fastest = (this.laps[0]?.sectors || []).map((_, i) =>
      Math.min(...this.laps.map(lap => lap.sectors[i])));
    return {
      best: this.best?.time ?? null, previousBest: this.previousBest,
      improved: this.laps.some(lap => lap.improved),
      fastest,
      laps: this.laps.map(lap => ({ ...lap, sectors: [...lap.sectors] }))
    };
  }
}
