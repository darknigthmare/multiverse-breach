import React, { useEffect, useMemo, useRef } from 'react';
import PriorityGoal from './TracePriority.jsx';
import { RACE_TRACKS } from '../game/engineRace.js';
import { visibleRaceTracks } from '../game/kart/visibleRaceTracks.js';
import { traceModes, traceObjectives, traceVariantNames } from '../game/traceModes.js';
import { journalOutfits } from '../game/traceOutfits.js';
import { progressLabel, traceCityProgress } from '../game/traceProgress.js';
import { GAME_DESTINATIONS } from '../game/gameDestinations.js';
import { Chevron } from './NexusPanels.jsx';

const activities = {
  rpg: ['Missions de campagne', 'Campaign missions'],
  tactics: ['Missions de campagne', 'Campaign missions'],
  smash: ['Missions de campagne', 'Campaign missions'],
  fighter: ['Taux de victoire', 'Win rate'],
  kart: ['Objectifs de circuit', 'Track objectives'],
  fps: ['Variantes remportées', 'Variants won'],
  city: ['Panoramas découverts', 'Landmarks found'],
  custom: ['Formats terminés', 'Formats completed']
};
function nextGoal(row, id, lang) {
  const fr = lang === 'fr';
  if (id === 'fighter') {
    if (!row.total) return fr ? 'Aucun duel enregistré' : 'No recorded duels';
    return (fr ? 'Meilleur combo · ' : 'Best combo · ') + row.bestCombo;
  }
  if (id === 'custom' && !row.known) return fr ? 'Historique indisponible' : 'History unavailable';
  if (row.remaining?.length) return (fr ? 'À valider · ' : 'Up next · ') + traceVariantNames[row.remaining[0]][fr ? 0 : 1];
  if (!row.total) return fr ? 'Indisponible' : 'Unavailable';
  if (row.done === row.total) return fr ? 'Objectifs remplis' : 'Goals achieved';
  const left = row.total - row.done;
  return fr ? left + ' à terminer' : left + ' remaining';
}

export default function TraceModes({ data, lang, summary, onNavigate }) {
  const fr = lang === 'fr';
  const receiptRef = useRef(null);
  useEffect(() => {
    if (!data.visit?.outfitPackId) return;
    const frame = requestAnimationFrame(() => receiptRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [data.visit?.outfitPackId]);
  const { rows, targets, receipt } = useMemo(() => {
    const city = traceCityProgress(data, lang);
    const tracks = visibleRaceTracks(RACE_TRACKS, new Set(data.hiddenUniverses));
    const rows = traceModes(data, summary, city, tracks);
    const outfits = journalOutfits(data);
    return { rows, targets: traceObjectives(data, summary, city, tracks, rows, outfits?.closest), receipt: outfits?.visited };
  }, [data, lang, summary]);
  return <>
    {data.visit?.outfitPackId && <div role="status" className="trace-return" ref={receiptRef} tabIndex={-1}>
      <b>{receipt ? receipt.label?.[lang] || receipt.label?.fr || receipt.label
        : (fr ? 'Offre indisponible' : 'Offer unavailable')}</b>
      {receipt && <span>{fr ? 'Droits de tenue' : 'Outfit rights'} · {receipt.progress.done}/{receipt.progress.total} · {progressLabel(receipt.progress, lang)}</span>}
    </div>}
    <PriorityGoal targets={targets} lang={lang} onNavigate={onNavigate} />
    <div className="trace-modes">
      {GAME_DESTINATIONS.map(({ id, title, art }) => {
        const row = rows[id];
        const known = row.known !== false && row.total > 0;
        const complete = known && id !== 'fighter' && row.done === row.total;
        return <button type="button" className="trace-mode" key={id} data-destination={id}
          data-complete={complete} onClick={() => onNavigate(id)}>
          <img src={art} alt="" />
          <strong>{title[lang]}<Chevron /></strong>
          <span>{activities[id][fr ? 0 : 1]}</span>
          <span className="trace-score">
            <b>{known ? progressLabel(row, lang) : '—'}</b>
            {known && <span>{row.done} / {row.total}</span>}
          </span>
          <i aria-hidden="true"><i style={{ width: (known ? row.percent : 0) + '%' }} /></i>
          <small>{nextGoal(row, id, lang)}</small>
        </button>;
      })}
    </div>
    <p>{fr ? 'Sélectionne un mode pour le rejoindre. Le taux de victoire en Combat varie à chaque duel. En Libre, termine une partie de chaque format, quel que soit le résultat.'
      : 'Select a mode to enter it. The Fighter win rate changes after each duel. In Custom, finish a match in each format, win or lose.'}
      {rows.fps.incompleteHistory && rows.fps.remaining.length > 0 && (fr
        ? ' Certaines anciennes victoires en Extinction ne précisent pas la variante. Rejoue-la pour la valider.'
        : 'Some earlier Extinction wins have no variant on record. Win that variant again to record it.')}
    </p>
  </>;
}
