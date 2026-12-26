import { districtRoute } from '../districtRpgSites.js';
import { interiorFor } from '../mosaicInterior.js';
import { normalizeStageTopologyId } from './stageTopologyCatalog.js';

// Rules refer to the physical A and B switches of the local street, not the
// order of the fighters. An unclaimed station is available to either side.
const pair = (fr, en) => ({ fr, en });
const challenges = {
  signal: {
    task: pair('Touche A, B, puis A, ou l’inverse.', 'Touch A, B, then A, or the reverse.'),
    count: 3, reward: 'speed', charge: 24
  },
  freight: {
    task: pair('Prends le colis en garde. Livre-le à l’autre borne.', 'Guard to collect the crate. Bring it to the other pad.'),
    count: 2, reward: 'guard', charge: 20
  },
  surge: {
    task: pair('Cours sur les deux bornes dans le même cycle.', 'Run across both pads in one cycle.'),
    count: 2, reward: 'speed', charge: 18
  },
  defense: {
    task: pair('Tiens la garde 0,5 s sur la borne allumée.', 'Guard on the lit pad for 0.5 s.'),
    hold: 500, reward: 'guard', charge: 12
  },
  stealth: {
    task: pair('Reste accroupi 0,6 s sur la borne allumée.', 'Crouch on the lit pad for 0.6 s.'),
    hold: 600, reward: 'recovery', charge: 14
  },
  duel: {
    task: pair('Tiens la borne allumée 0,8 s sans adversaire dessus.', 'Hold the lit pad uncontested for 0.8 s.'),
    hold: 800, reward: 'speed', charge: 16
  },
  outage: {
    task: pair('Occupe la borne au signal des 1,5 dernières secondes.', 'Stand on the lit pad in the last 1.5 s.'),
    window: 1500, reward: 'recovery', charge: 16
  },
  ascent: {
    task: pair('Saute depuis la borne allumée.', 'Jump from the lit pad.'),
    reward: 'speed', charge: 12
  },
  glide: {
    task: pair('Atterris sur la borne allumée après un saut.', 'Land on the lit pad after a jump.'),
    reward: 'guard', charge: 14
  }
};

// The lower floor may split across a pit. Recalculate both anchors whenever
// the transforming layout replaces its supports. A target never spans a gap.
export function projectDistrictMarks(places, platforms, width) {
  const floors = platforms.map((p, i) => ({ ...p, i })).filter(p => p.kind === 'main');
  return places.map(({ label, fraction, radius }, i) => {
    const floor = i ? floors.at(-1) : floors[0];
    const half = Math.min(Math.round(width * radius), (floor.x2 - floor.x1) / 4);
    const x = Math.max(floor.x1 + half + 4, Math.min(floor.x2 - half - 4, Math.round(width * fraction)));
    return { label, deck: floor.i, x, y: floor.y, half };
  });
}

export function districtRealm(stage, platforms, width) {
  if (stage.mode !== 'Smash' || stage.forceBaseArena || stage.dlcSuppressedArena ||
      stage.nonCombat || stage.nonCombatTrial || stage.finalePolicy || stage.tutorial ||
      stage.difficulty === 'Tutorial' || stage.isSurvival || stage.finalGameBoss ||
      stage.smashArenaId || stage.sourceScene || stage.sourceSceneId || stage.originalContent ||
      stage.chapterId || (stage.smashDistrict && stage.smashDistrict !== stage.universe) ||
      (!stage.isCustomBattle && (!stage.id || !stage.name)) ||
      normalizeStageTopologyId(stage.meleeTopologyId || stage.stageTopologyId || stage.customBattle?.stageTopologyId)) return null;
  const survey = districtRoute(stage.universe);
  if (!survey) return null;
  const [[fr, en], biome, palette, sites, route] = survey;
  const { mode } = interiorFor(stage.universe);
  const challenge = challenges[mode];
  const distance = route.slice(1).reduce((sum, [x, y], i) =>
    sum + Math.hypot(x - route[i][0], y - route[i][1]), 0);
  // The turning angle of the nearest approach shifts the contact strip.
  // Steeper entries narrow the usable span. Use the same survey in the atlas.
  const places = [sites[0], sites[2]].sort((a, b) => a[2] - b[2]).map(([a, b, x, y], i) => {
    const [ex, ey] = route[i ? 4 : 0], [ax, ay] = route[i ? 3 : 1];
    const bend = Math.atan2(ay - ey, Math.abs(ax - ex)) / Math.PI;
    const run = Math.hypot(ax - ex, ay - ey);
    return {
      label: pair(a, b),
      fraction: (i ? .683 : .186) + .139 * x / 2880 + .16 * bend,
      radius: .04 + .012 * y / 1800 + .016 * Math.min(1, run / 540) - .01 * Math.abs(bend)
    };
  });
  const bonus = {
    speed: pair('vitesse', 'speed'), recovery: pair('recharge', 'recovery'), guard: pair('garde', 'guard')
  }[challenge.reward];
  const charge = challenge.charge;
  return {
    district: true, rule: 'district_' + mode, mode, biome, title: pair(fr, en), accent: palette[3],
    task: challenge.task, reward: challenge.reward, charge, count: challenge.count || 1,
    hold: challenge.hold || 0, window: challenge.window || 0, bonus,
    hint: pair(challenge.task.fr + ' Bonus de spécial et de ' + bonus.fr + '.',
      challenge.task.en + ' Gain special charge and ' + bonus.en + '.'),
    first: Number(route[0][0] > route.at(-1)[0]),
    periodMs: (challenge.count === 3 ? 8600 : challenge.count ? 6800 : 4900) + Math.round(distance) % 1600,
    places, marks: projectDistrictMarks(places, platforms, width)
  };
}
