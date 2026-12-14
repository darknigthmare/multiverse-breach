import React, { useMemo, useRef, useState } from 'react';
import { filterCityRelays } from '../game/mosaicCityAtlas.js';
import { getMosaicCityLayout } from '../game/mosaicCityLayout.js';
import { relaySeconds, summarizeCityRelays } from '../game/mosaicCityRelays.js';
import { progressLabel, progressRatio } from '../game/progressRatio.js';

const pageSize = 4;
const filters = [
  ['locked', 'Portes fermées', 'Locked gates'],
  ['trial', 'Premier chrono', 'First trial'],
  ['timed', 'Records', 'Personal bests'],
  ['all', 'Tous', 'All']
];

export default function MosaicCityRelays({ currentId, entries, lang, onTravel, onWalk }) {
  const fr = lang === 'fr';
  const totals = useMemo(() => summarizeCityRelays(entries), [entries]);
  const [filter, setFilter] = useState(totals.next ? 'locked' : totals.timed < totals.districts ? 'trial' : 'timed');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const heading = useRef(null);
  const results = useMemo(() => filterCityRelays(entries, { currentId, filter, query }), [entries, currentId, filter, query]);
  const pages = Math.max(1, Math.ceil(results.length / pageSize));
  const current = Math.min(page, pages - 1);
  function turn(number) {
    setPage(number);
    heading.current.focus({ preventScroll: true });
    heading.current.scrollIntoView({ block: 'center' });
  }
  const metrics = [
    [fr ? 'Relais allumés' : 'Relays lit', totals.lit, totals.total],
    [fr ? 'Raccourcis ouverts' : 'Shortcuts open', totals.opened, totals.districts],
    [fr ? 'Chronos validés' : 'Trials cleared', totals.timed, totals.districts]
  ];
  return <details className="mosaic-relay-index">
    <summary>{fr ? 'Relais et raccourcis' : 'Relays and shortcuts'} · {totals.opened}/{totals.districts}
      {' · '}{progressLabel(progressRatio(totals.opened, totals.districts), lang)}</summary>
    <div className="mosaic-relay-stats">
      {metrics.map(([label, count, total]) => <div key={label}>
        <strong>{label}</strong>
        <span>{count}/{total} · {progressLabel(progressRatio(count, total), lang)}</span>
        <progress value={count} max={total} aria-label={label} />
      </div>)}
    </div>
    <p>{fr ? 'Choisis A ou B pour marcher sur ses traces. Sur place, appuie sur E ou Interagir pour l’allumer. Les deux relais ouvrent la porte.'
      : 'Choose A or B to follow the trail. At the relay, press E or Interact to light it. Light both to open the gate.'}</p>
    <p>{fr ? 'Pour le chrono, active un relais allumé, traverse la porte et active l’autre relais. Changer de quartier arrête le chrono.'
      : 'Once the gate is open, activate one relay, cross the gate and activate the other. Leaving the district stops the clock.'}</p>
    <div className="mosaic-relay-filters">
      <label>{fr ? 'Quartier ou univers' : 'District or world'}
        <input type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} />
      </label>
      <label>{fr ? 'Objectif' : 'Goal'}
        <select value={filter} onChange={event => { setFilter(event.target.value); setPage(0); }}>
          {filters.map(([id, french, english]) => <option key={id} value={id}>{fr ? french : english}</option>)}
        </select>
      </label>
    </div>
    <p role="status" ref={heading} tabIndex={-1}>{fr ? 'Quartiers' : 'Districts'} · {results.length}/{entries.length}
      {pages > 1 && ` · Page ${current + 1}/${pages}`}</p>
    {!results.length && <button type="button" onClick={() => { setQuery(''); setFilter('all'); setPage(0); }}>
      {fr ? 'Aucun résultat · Afficher tous les quartiers' : 'No results · Show all districts'}</button>}
    <div className="mosaic-relay-list">
      {results.slice(current * pageSize, (current + 1) * pageSize).map(({ district, relay }) => {
        const here = district.id === currentId;
        const { sites } = getMosaicCityLayout(district);
        return <section key={district.id} data-relay-district={district.id} aria-label={district.label}>
          <header><strong>{district.label} {here && (fr ? '· Ici' : '· Here')}</strong>
            <span>{relay.count}/2 · {relay.bestMs ? relaySeconds(relay.bestMs)
              : relay.opened ? (fr ? 'Porte ouverte' : 'Gate open') : (fr ? 'Porte fermée' : 'Gate locked')}</span>
          </header>
          {sites.map(site => {
            const lit = relay[site.label];
            return <button key={site.id} type="button" data-relay-pin={site.label} data-lit={lit}
              onClick={() => here ? onWalk(site) : onTravel(district.id, site.id)}>
              <b>{site.label} · {fr ? site.fr : site.en}</b>
              <small>{lit ? (fr ? '◆ Allumé' : '◆ Lit') : (fr ? '◇ À allumer' : '◇ Unlit')} · {fr ? 'Rejoindre' : 'Walk here'} →</small>
            </button>;
          })}
        </section>;
      })}
    </div>
    {pages > 1 && <nav aria-label={fr ? 'Pages des relais' : 'Relay pages'}>
      <button type="button" disabled={!current} onClick={() => turn(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
      <span>{current + 1}/{pages}</span>
      <button type="button" disabled={current + 1 >= pages} onClick={() => turn(current + 1)}>{fr ? 'Suivant' : 'Next'}</button>
    </nav>}
  </details>;
}
