import { paginateCatalog } from './catalogPagination.js';

// Keep the same hero and unlock checks upstream. Search both readings of
// a story so two incarnations with the same name remain distinguishable.
export function getNarrativePage(groups, { page, pageSize, query }) {
  return paginateCatalog(groups, {
    page, pageSize, query,
    getSearchText: group => [
      group.label, group.desc, group.kicker, group.primaryUniverse,
      ...group.arcs.flatMap(arc => [arc.title?.fr, arc.title?.en, arc.mode])
    ].filter(Boolean).join(' ')
  });
}

// A personal dossier can reference earlier world missions. Keep those steps
// in order, but never borrow their completion to mark the hero's own trial done.
export function getPersonalStoryTimeline(arc, linkedStages, completedStages, lang) {
  const fr = lang === 'fr';
  const final = linkedStages.find(stage => stage.id === arc.stageId);
  const complete = Boolean(final && completedStages.includes(final.id));
  const scenes = linkedStages.filter(stage => stage !== final).map(stage => ({
    type: 'mission',
    label: fr ? 'MISSION LIÉE' : 'LINKED MISSION',
    text: stage.displayName?.[lang] || stage.name,
    stage,
    status: completedStages.includes(stage.id) ? 'done' : 'active'
  }));
  const [clue, choice, objective] = arc.missions;
  return [
    { type: 'intro', label: fr ? 'ORIGINE' : 'ORIGIN', text: arc.intro[lang],
      status: complete || scenes.some(scene => scene.status === 'done') ? 'done' : 'active' },
    ...scenes,
    { type: 'mission', label: fr ? 'MISSION PERSONNELLE' : 'PERSONAL MISSION',
      text: [clue[lang], choice[lang], objective[lang]].join(' '), stage: final,
      status: complete ? 'done' : final ? 'active' : 'locked' },
    { type: 'outro', label: fr ? 'DÉNOUEMENT' : 'AFTERMATH', text: complete ? arc.outro[lang]
      : (fr ? 'Termine la mission personnelle pour inscrire cette Trace.' : 'Complete the personal mission to record this Trace.'),
      status: complete ? 'done' : 'locked' }
  ];
}
