import { CUSTOM_BATTLE_MODES, customBattleHistory } from './customBattleHistory.js';
import { EXTINCTION_VARIANTS, extinctionVariantWins } from './immersiveHubState.js';
import { progressRatio } from './traceProgress.js';
import { raceObjectiveProgress } from './kart/visibleRaceTracks.js';

export const traceVariantNames = {
  extraction: ['Extraction', 'Extraction'], last_signal: ['Dernier signal', 'Last signal'],
  infestation: ['Infestation', 'Infestation'], hunt: ['Chasse', 'Hunt'],
  RPG: ['RPG', 'RPG'], Tactics: ['Tactique', 'Tactics'], Smash: ['Mêlée', 'Melee'], Fighter: ['Combat', 'Fighter']
};

const count = value => Number.isSafeInteger(value) && value >= 0 ? value : 0;

// Keep rates, campaign coverage and distinct completed challenges separate.
// In particular, finishing a race (or a time trial) does not prove its objective.
export function traceModes({ activityProgress, raceCareer }, summary, city, tracks) {
  const fighter = activityProgress?.fighterCareer;
  const wins = count(fighter?.wins);
  const losses = count(fighter?.losses);
  const free = customBattleHistory(activityProgress);
  const fps = activityProgress?.extinctionCareer;
  const variants = extinctionVariantWins(fps);
  const goals = raceObjectiveProgress(tracks, raceCareer);
  const campaign = id => summary.modes.find(row => row.id === id) || progressRatio(0, 0);
  return {
    rpg: campaign('RPG'),
    tactics: campaign('Tactics'),
    smash: campaign('Smash'),
    city: city.vistas,
    fighter: { ...progressRatio(wins, wins + losses), bestCombo: count(fighter?.bestCombo) },
    fps: {
      ...progressRatio(variants.length, EXTINCTION_VARIANTS.length),
      remaining: EXTINCTION_VARIANTS.filter(id => !variants.includes(id)),
      // Older saves have a lifetime win count but only one dated final report.
      incompleteHistory: count(fps?.wins) > 0 && !fps?.variantReceipts && variants.length < count(fps?.wins)
        || fps?.incompleteHistory === true
    },
    kart: progressRatio(goals.completed.size, goals.total),
    custom: {
      ...progressRatio(free.done, free.total), known: free.known,
      remaining: CUSTOM_BATTLE_MODES.filter(id => !free.formats.includes(id))
    }
  };
}

// Two entries that both display 99.9% may have different priorities.
const byProgress = ({ progress: a }, { progress: b }) =>
  b.done * a.total - a.done * b.total || (a.total - a.done) - (b.total - b.done);

export function traceCityObjectives(city) {
  const targets = [];
  const add = (kind, progress, id, label, districtId, metric = kind) => {
    if (id && districtId && progress?.total && progress.done < progress.total) {
      targets.push({ kind, progress, id, label, districtId, destination: 'city', metric });
    }
  };
  const { nextVista: vista, nextRelay: relay, nextTrial: trial, nextReport: report, lantern, letter } = city;
  if (vista) add('vista', city.vistas, vista.vistaId, vista.label + ' · ' + vista.title, vista.districtId);
  if (relay) add('relay', city.relays, relay.relayId, relay.label, relay.districtId);
  if (trial) add('trial', city.trials, 'relay-A', trial.label, trial.id);
  const crossing = city.nextCrossing;
  if (crossing) {
    const { label, id } = crossing.district;
    const reverse = crossing.id === 'back';
    add('crossing', city.crossings, crossing.id, {
      fr: label + (reverse ? ' · Retour' : ' · Aller'),
      en: label + (reverse ? ' · Return' : ' · Outbound')
    }, id);
  }
  if (report) {
    const useSteps = report.status !== 'available' && report.index * city.dossiers.total >= city.dossiers.done * report.total;
    add('report', useSteps ? progressRatio(report.index, report.total) : city.dossiers,
      report.missionId, report.giver + ' · ' + report.storyTitle, report.districtId, useSteps ? 'report' : 'reports');
  }
  if (letter?.stop) add('letter', progressRatio(letter.index, letter.total), letter.stop.id,
    { fr: 'Mirelle · La lettre sans signature', en: 'Mirelle · The unsigned letter' }, letter.stop.districtId);
  if (lantern) {
    const useSteps = lantern.progress.done * city.lanterns.total >= city.lanterns.done * lantern.progress.total;
    add('lantern', useSteps ? lantern.progress : city.lanterns, lantern.id,
      lantern.name + ' · ' + lantern.label, lantern.districtId, useSteps ? 'lantern' : 'lanterns');
  }
  return targets.sort(byProgress);
}

// Keep only the next actionable step in each collection. A duel win rate
// fluctuates, and an unavailable campaign stage cannot unlock a later one.
export function traceObjectives(data, summary, city, tracks, rows, outfits) {
  const targets = [];
  function offer(kind, progress, destination, id, label, districtId) {
    if (!progress?.total || progress.done >= progress.total || !id) return;
    targets.push({ kind, progress, destination, id, label, districtId });
  }
  const mission = summary.next;
  if (mission) offer('story', summary.story, 'story', mission.id, mission.displayName || mission.name);
  if (summary.canReviewEndings) {
    offer('endings', summary.endings, 'story', 'endings');
  }
  const circuit = tracks.find(track => track.objective && data.raceCareer?.completedObjectives?.[track.id] !== true);
  if (circuit) offer('kart', rows.kart, 'kart', circuit.id, circuit.name);
  offer('fps', rows.fps, 'fps', rows.fps.remaining[0]);
  if (rows.custom.known) offer('custom', rows.custom, 'custom', rows.custom.remaining[0]);
  targets.push(...traceCityObjectives(city));
  if (outfits) offer('outfits', outfits.progress, 'outfits', outfits.id, outfits.label);
  return targets.sort(byProgress);
}
