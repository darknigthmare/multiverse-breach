import { CUSTOM_BATTLE_MODES, customBattleHistory } from './customBattleHistory.js';
import { EXTINCTION_VARIANTS, extinctionVariantWins } from './immersiveHubState.js';
import { progressRatio } from './traceProgress.js';
import { raceObjectiveProgress } from './kart/visibleRaceTracks.js';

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
