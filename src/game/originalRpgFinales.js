// These interactions belong to the named campaign stages. Custom battles
// deliberately keep the selected boss's normal kit and victory rules.
const encounters = {
  'yomi_no_kage:porte_de_yomi_aux_mille_ombres': {
    reducesProcession: true,
    title: ['Les trois sceaux de Yomi', 'The three seals of Yomi'],
    verb: ['Tracer le sceau', 'Trace the seal'],
    options: [['Nom', 'Name'], ['Ombre', 'Shadow'], ['Souffle', 'Breath']],
    steps: [
      { sequence: [2, 0], hint: ['Inspire, puis prononce le nom.', 'Breathe in, then speak the name.'] },
      { sequence: [0, 1], hint: ['Rends son nom à l’ombre.', 'Give the shadow its name back.'] },
      { sequence: [1, 2, 0], hint: ['De l’ombre au souffle, du souffle au nom.', 'From shadow to breath, from breath to name.'] }
    ]
  },
  'meridian_clockwork:chronophage_of_the_last_meridian': {
    initialSeconds: 120, restoredSeconds: 20,
    title: ['Les douze ancrages', 'The twelve anchors'],
    verb: ['Briser quatre ancrages', 'Break four anchors'],
    options: Array.from({ length: 12 }, (_, i) => [String(i + 1), String(i + 1)]),
    steps: [
      { sequence: [11, 2, 5, 8], hint: ['Pars de minuit. Avance de trois heures à chaque cran.', 'Start at midnight. Move clockwise by three hours each time.'] },
      { sequence: [0, 9, 6, 3], hint: ['Pars de 1 h. Recule de trois heures à chaque cran.', 'Start at 1. Move back three hours each time.'] },
      { sequence: [7, 10, 1, 4], hint: ['Pars de 8 h. Avance de trois heures à chaque cran.', 'Start at 8. Move clockwise by three hours each time.'] }
    ]
  },
  'aevum_fracture:moteur_de_l_histoire_unique': {
    freeOrder: true,
    title: ['Quatre vérités incompatibles', 'Four incompatible truths'],
    verb: ['Conserver les deux versions', 'Preserve both versions'],
    options: [['Le pont a tenu', 'The bridge held'], ['La ville a disparu', 'The city vanished'],
      ['Le pont est tombé', 'The bridge fell'], ['La ville a survécu', 'The city survived']],
    steps: [
      { sequence: [0, 2], unordered: true, hint: ['Retrouve les deux destins du pont.', 'Find both fates of the bridge.'] },
      { sequence: [1, 3], unordered: true, hint: ['Garde les deux histoires de la ville.', 'Keep both histories of the city.'] }
    ]
  }
};

export function createOriginalFinale(stage) {
  if (!stage || stage.customBattle || stage.mode !== 'RPG' || !Object.hasOwn(encounters, stage.bossId)) return null;
  const rule = encounters[stage.bossId];
  return { bossId: stage.bossId, universe: stage.universe, rule, step: 0, fixed: [],
    ticks: rule.initialSeconds ? rule.initialSeconds * 60 : null };
}

export function isFinaleBoss(finale, unit) {
  return Boolean(finale && unit?.isWorldBoss && unit.id === finale.bossId && unit.universe === finale.universe
    && unit.production?.id === finale.bossId && finale.step < finale.rule.steps.length);
}

export function finaleHpFloor(finale, unit) {
  if (!isFinaleBoss(finale, unit)) return 0;
  const total = finale.rule.steps.length;
  return Math.max(1, Math.ceil(unit.maxHp * (total - finale.step - 1) / total));
}

export function finaleSnapshot(finale, enemies) {
  if (!finale) return null;
  const boss = enemies.find(unit => isFinaleBoss(finale, unit));
  if (!boss) return null;
  const { step, rule } = finale;
  const floor = finaleHpFloor(finale, boss);
  const next = rule.freeOrder ? rule.steps.find(entry => !finale.fixed.includes(entry.sequence[0])) : rule.steps[step];
  return {
    title: rule.title, verb: rule.verb, options: rule.options, step, total: rule.steps.length,
    fixed: [...finale.fixed],
    seconds: finale.ticks === null ? null : Math.ceil(finale.ticks / 60),
    bonus: rule.restoredSeconds,
    spirits: rule.reducesProcession ? rule.steps.length - step : null,
    hint: rule.freeOrder && step === 0
      ? ['Choisis le pont ou la ville. Garde ses deux destins.', 'Choose the bridge or the city. Keep both of its fates.']
      : next.hint,
    length: next.sequence.length,
    floor, locked: boss.currentHp <= floor
  };
}

export function advanceFinaleStep(finale, step, input) {
  if (!finale || step !== finale.step || !Array.isArray(input)) return false;
  const { rule, fixed } = finale;
  const candidates = rule.freeOrder ? rule.steps.filter(entry => !fixed.includes(entry.sequence[0])) : [rule.steps[step]];
  const match = candidates.find(entry => entry && input.length === entry.sequence.length
    && entry.sequence.every((key, i) => entry.unordered ? input.includes(key) : input[i] === key));
  if (!match) return false;
  fixed.push(...match.sequence);
  finale.step++;
  if (rule.restoredSeconds && finale.step < rule.steps.length) finale.ticks += rule.restoredSeconds * 60;
  return true;
}
