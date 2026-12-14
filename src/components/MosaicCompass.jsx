import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import './MosaicCompass.css';

const labels = {
  vista: ['Panorama', 'Lookout'], route: ['Trajet', 'Walking'], race: ['Chrono', 'Trial'],
  relay: ['Relais', 'Relay'], lantern: ['Lanterne', 'Lantern'], mission: ['Mission', 'Mission'],
  letter: ['Courrier', 'Mail'], found: ['Découverte', 'Discovered'], cleared: ['Quartier relevé', 'District mapped']
};

// Keep the world canvas and the rest of the terminal out of the render path
// for a change of direction. Eight sectors also give the arrow a text label.
export default forwardRef(function MosaicCompass({ atlas, lang, onOpen }, ref) {
  const [reading, setReading] = useState(null);
  const previous = useRef(null);
  const fr = lang === 'fr';
  useImperativeHandle(ref, () => ({
    update(bearing, notice) {
      const title = notice || bearing?.goal.title || '';
      const sector = notice || !bearing || bearing.nearby ? -1 : bearing.sector;
      const kind = notice ? 'found' : bearing?.kind || 'cleared';
      const last = previous.current;
      if (last && last.title === title && last.sector === sector && last.kind === kind) return;
      previous.current = { title, sector, kind };
      setReading(previous.current);
    }
  }), []);
  const sector = reading?.sector ?? -1;
  const directions = fr ? ['Est', 'Sud-est', 'Sud', 'Sud-ouest', 'Ouest', 'Nord-ouest', 'Nord', 'Nord-est']
    : ['East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest', 'North', 'Northeast'];
  const label = labels[reading?.kind || 'vista'][fr ? 0 : 1];
  const title = reading?.title || (fr ? 'Ouvrir le plan' : 'Open map');
  const plan = fr ? 'Plan du quartier' : 'District map';
  return <button type="button" className="mosaic-compass" data-guidance={reading?.kind} onClick={onOpen}
    aria-haspopup="dialog" aria-label={[plan, label, title, directions[sector], atlas.count + '/3'].filter(Boolean).join(' · ')}
    title={title + ' · ' + plan + ' (M)'}>
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#081725" stroke="#5d8291" />
      <path d="M20 0v6M20 34v6M0 20h6M34 20h6" stroke="currentColor" strokeWidth="2"/>
      {sector >= 0 ? <g transform={`rotate(${sector * 45} 20 20)`}>
        <path d="M7 20l13-5 13 5-13 5Z" fill="#577c93" />
        <path d="M20 15l13 5-13 5Z" fill="currentColor" />
        <circle cx="20" cy="20" r="2" fill="#09182b" />
      </g> : <path d="M20 8l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="currentColor" />}
    </svg>
    <span className="mosaic-compass-copy">
      <b>{label}{sector >= 0 && ' · ' + directions[sector]}</b>
      <em>{title}</em>
    </span>
    <span className="mosaic-compass-score" aria-hidden="true">
      {atlas.count}/3
      <svg viewBox="0 0 38 10">
        {atlas.views.map((item, i) => <path key={item.id} d={`M${i * 14 + 5} 1l4 4-4 4-4-4Z`}
          fill={item.seen ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" />)}
      </svg>
    </span>
  </button>;
});

export function MosaicAtlasPanel({ atlas, index, buttonRef, lang, onWalk, onTravel }) {
  const [page, setPage] = useState(0);
  const fr = lang === 'fr';
  const pages = Math.max(1, Math.ceil(index.entries.length / 6));
  const current = Math.min(page, pages - 1);
  return <section className="mosaic-atlas" aria-label={fr ? 'Atlas de la Cité' : 'City atlas'}>
    <header>
      <strong>{fr ? 'Panoramas du quartier' : 'District lookouts'}</strong>
      <span data-survey-count={atlas.count}>{atlas.count}/{atlas.views.length} {atlas.complete && '✦'}</span>
    </header>
    <p>{fr ? 'Passe sur les roses des vents pour révéler leurs histoires. Choisis un repère pour t’y rendre à pied.'
      : 'Walk across the compass roses to reveal their stories. Choose a landmark to walk there.'}</p>
    <div className="mosaic-atlas-cards">
      {atlas.views.map(view => <button ref={view.number === 1 ? buttonRef : null} key={view.id} data-vista={view.id} data-discovered={view.seen} type="button" onClick={() => onWalk(view)}>
        <span>{view.seen ? '◆' : '◇'} {view.number} · {view.title}</span>
        {view.seen && <small>{view.note}</small>}
        <b>{view.seen ? (fr ? 'Revenir' : 'Revisit') : (fr ? 'Explorer' : 'Explore')} →</b>
      </button>)}
    </div>
    <details className="mosaic-atlas-index">
      <summary>{fr ? 'Atlas de la Cité' : 'City atlas'} · {index.seen}/{index.total}
        {index.complete > 0 && (fr ? ` · Quartiers complets ${index.complete}` : ` · Districts mapped ${index.complete}`)}</summary>
      {!index.entries.length && <p>{fr ? 'Tes premières découvertes apparaîtront ici.' : 'Your first discoveries will appear here.'}</p>}
      <div className="mosaic-atlas-cards">
        {index.entries.slice(current * 6, current * 6 + 6).map(({ district, count, size }) => <button type="button"
          key={district.id} disabled={district.id === atlas.districtId} onClick={() => onTravel(district.id)}>
          <span>{district.label}</span>
          <b>{count}/{size} · {district.id === atlas.districtId ? (fr ? 'Ici' : 'Here') : (fr ? 'Rejoindre' : 'Walk here')}</b>
        </button>)}
      </div>
      {pages > 1 && <nav aria-label={fr ? 'Pages de l’atlas' : 'Atlas pages'}>
        <button type="button" disabled={!current} onClick={() => setPage(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
        <span>{current + 1} / {pages}</span>
        <button type="button" disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}>{fr ? 'Suivant' : 'Next'}</button>
      </nav>}
    </details>
  </section>;
}
