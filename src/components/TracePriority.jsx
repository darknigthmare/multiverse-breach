import React, { useState } from 'react';
import { progressLabel } from '../game/progressRatio.js';
import { traceVariantNames } from '../game/traceModes.js';
import { Chevron } from './NexusPanels.jsx';

const goalNames = {
  story: ['Campagne', 'Campaign'], endings: ['Fins', 'Endings'], kart: ['Kart', 'Kart'],
  custom: ['Libre', 'Custom'], fps: ['Extinction', 'Extinction'],
  reports: ['Dossiers transmis', 'Reports delivered'], report: ['Étapes du dossier', 'Case steps'],
  letter: ['Courrier', 'Mail'], lantern: ['Lanterne', 'Lantern'], lanterns: ['Lanternes posées', 'Lanterns installed'],
  trial: ['Chronos', 'Trials'], crossing: ['Traversées', 'Crossings'],
  vista: ['Panoramas', 'Landmarks'], relay: ['Relais', 'Relays'], outfits: ['Tenues', 'Outfits']
};

export default function PriorityGoal({ targets, lang, onNavigate }) {
  const [index, setIndex] = useState(0);
  if (!targets.length) return null;
  const fr = lang === 'fr';
  const active = index % targets.length;
  const { kind, id, label, progress, destination, districtId, metric = kind } = targets[active];
  const title = kind === 'endings' ? (fr ? 'Registre primordial' : 'Primordial Ledger')
    : kind === 'relay' ? label + ' · ' + (fr ? 'Relais ' : 'Relay ') + id.slice(-1)
    : kind === 'trial' ? label + (fr ? ' · Départ au relais A' : ' · Start at relay A')
    : traceVariantNames[id]?.[fr ? 0 : 1] || label?.[lang] || label?.fr || label;
  const action = destination === 'city' ? (fr ? 'Suivre la piste' : 'Follow route')
    : destination === 'outfits' ? (fr ? 'Voir le dossier' : 'View pack')
    : destination === 'story' ? (fr ? 'Voir la campagne' : 'Open campaign')
    : (fr ? 'Préparer' : 'Set up');
  const step = delta => setIndex((active + delta + targets.length) % targets.length);
  return <section className="trace-priority" aria-label={fr ? 'Objectifs à terminer' : 'Goals to finish'}>
    <div className="trace-priority-nav">
      <strong>{fr ? 'À terminer' : 'To finish'}</strong>
      {targets.length > 1 && <div>
        <button type="button" aria-label={fr ? 'Objectif précédent' : 'Previous goal'} onClick={() => step(-1)}>‹</button>
        <span>{active + 1} / {targets.length}</span>
        <button type="button" aria-label={fr ? 'Objectif suivant' : 'Next goal'} onClick={() => step(1)}>›</button>
      </div>}
    </div>
    <div className="trace-priority-line" role="status" aria-atomic="true">
      <span>{goalNames[metric][fr ? 0 : 1]} · {progress.done} / {progress.total} <b>{progressLabel(progress, lang)}</b></span>
      <strong>{title}</strong>
      <i aria-hidden="true"><i style={{ width: progress.percent + '%' }} /></i>
    </div>
    <button type="button" data-trace-goal={kind} data-goal-id={id}
      onClick={() => onNavigate(destination, { objective: { kind, id, districtId } })}>
      {action} <Chevron />
    </button>
  </section>;
}
