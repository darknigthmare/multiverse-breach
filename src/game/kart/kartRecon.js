import { EngineRace, RACE_TRACKS } from '../engineRace.js';

const lines = [
  { kind: 'boost', horizon: 330 },
  { kind: 'centre', horizon: 0 },
  { kind: 'shield', horizon: 330 },
  { kind: 'shield', horizon: 140 }
];

const nextTask = () => new Promise(resolve => setTimeout(resolve, 0));

// Simulate only the selected race. No callbacks, canvas, network, career or
// records. Yield between slices so the player can change course or leave.
export async function scoutKartRoute(id, upgrades, { signal, pause = nextTask } = {}) {
  if (!Object.hasOwn(RACE_TRACKS, id) || signal?.aborted) return null;
  let start = performance.now();
  for (const linePlan of lines) {
    const race = new EngineRace(960, 540, undefined, id, upgrades, null, null, { scouting: true, linePlan });
    try {
      for (let i = 0; i < 60 * 90 && !race.finished; i++) {
        if (i % 32 === 0 && performance.now() - start > 6) {
          await pause();
          if (signal?.aborted) return null;
          start = performance.now();
        }
        const pad = race.getScoutTarget();
        race.setInput({
          autoAccel: true, laneAssist: true,
          up: race.countdown > 0 && race.countdown < 0.6,
          left: pad?.side < 0, right: pad?.side > 0
        });
        if (race.player.item) race.useItem();
        race.update(1 / 60);
      }
      if (race.finished && race.objective.complete) {
        return { ...linePlan, time: race.player.finishTime, rank: race.player.rank };
      }
    } finally {
      race.dispose();
    }
  }
  return null;
}
