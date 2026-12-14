import React, { useMemo, useState } from 'react';
import { traceProgress, traceCityProgress, progressLabel, progressRatio } from '../game/traceProgress.js';
import { CG_GALLERY_CATALOG } from '../game/cg/cgRosterCatalog.js';
import { normalizeCgSearch } from '../game/cg/cgGallerySelection.js';
import { OC_CAMPAIGN_MISSIONS, OC_ORIGIN_LOCKS, OC_CAMPAIGN_ENDINGS } from '../game/ocCampaign.js';
import { Chevron } from './NexusPanels.jsx';
import './TraceJournal.css';

const TraceModes = React.lazy(() => import('./TraceModes.jsx'));

function Meter({ label, value, lang }) {
  return <div className="trace-meter">
    <div><strong>{label}</strong><span>{value.done} / {value.total}</span><b>{progressLabel(value, lang)}</b></div>
    <i aria-hidden="true"><i style={{ width: (value.percent || 0) + '%' }} /></i>
  </div>;
}

function CityPage({ data, lang, onNavigate }) {
  const fr = lang === 'fr';
  const { active, districts, vistas, dossiers } = useMemo(() => traceCityProgress(data, lang), [data, lang]);
  return <div className="trace-overview trace-city">
    <div className="trace-story">
      <img alt="" src="/visuals/nexus/mode-city.webp" />
      <div className="trace-story-rank">
        <strong>{progressLabel(vistas, lang)}</strong>
        <span>{fr ? 'Atlas de la Cité' : 'City atlas'} · {vistas.done} / {vistas.total}</span>
      </div>
      <div className="trace-story-next">
        <span>{fr ? 'Cité-Mosaïque' : 'Mosaic City'}</span>
        <h3>{active?.storyTitle || (fr ? 'Sur les traces des habitants' : 'In the residents’ footsteps')}</h3>
        {active && <p>{active.giver} · {active.universe}</p>}
        <button type="button" onClick={() => onNavigate('city')}>{fr ? 'Rejoindre la Cité' : 'Enter the city'} <Chevron /></button>
      </div>
    </div>
    <section className="trace-stats">
      <h3>Exploration</h3>
      <Meter label={fr ? 'Panoramas découverts' : 'Landmarks found'} value={vistas} lang={lang} />
      <Meter label={fr ? 'Quartiers explorés à 100 %' : 'Fully explored districts'} value={districts} lang={lang} />
      <h3>{fr ? 'Habitants' : 'Residents'}</h3>
      <Meter label={fr ? 'Dossiers transmis' : 'Reports delivered'} value={dossiers} lang={lang} />
      {active ? <>
        <Meter label={fr ? 'Étapes du dossier en cours' : 'Current report steps'} value={progressRatio(active.index, active.total)} lang={lang} />
        <p>{active.text}</p>
      </> : <p>{fr ? 'Ouvre les dossiers dans le terminal de la Cité. Transmets chaque conclusion à l’ancre du quartier.'
        : 'Open the reports at the city terminal. Deliver each conclusion to its district anchor.'}</p>}
    </section>
  </div>;
}

export default function TraceJournal({ data, lang, onNavigate }) {
  const fr = lang === 'fr';
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [view, setView] = useState('summary');
  const summary = useMemo(() => traceProgress(data, OC_CAMPAIGN_MISSIONS, OC_ORIGIN_LOCKS, CG_GALLERY_CATALOG, OC_CAMPAIGN_ENDINGS), [data]);
  const { next, story } = summary;
  const worlds = useMemo(() => summary.worlds.slice().sort((a, b) => b.heroes.done - a.heroes.done ||
    a.name.localeCompare(b.name, lang)), [lang, summary]);
  const match = normalizeCgSearch(query);
  const visible = match ? worlds.filter(row => normalizeCgSearch(row.name).includes(match)) : worlds;
  const pages = Math.max(1, Math.ceil(visible.length / 6));
  const current = Math.min(page, pages - 1);
  const modes = { RPG: 'RPG', Tactics: fr ? 'Tactique' : 'Tactics', Smash: fr ? 'Mêlée' : 'Melee' };
  return <div className="trace-journal">
    <div className="trace-view">
      <button type="button" aria-pressed={view === 'summary'} onClick={() => setView('summary')}>{fr ? 'Bilan' : 'Overview'}</button>
      <button type="button" aria-pressed={view === 'city'} onClick={() => setView('city')}>{fr ? 'Cité' : 'City'}</button>
      <button type="button" aria-pressed={view === 'modes'} onClick={() => setView('modes')}>Modes</button>
      <button type="button" aria-pressed={view === 'worlds'} onClick={() => setView('worlds')}>{fr ? 'Univers' : 'Worlds'} · {worlds.length}</button>
    </div>
    {view === 'modes' ? <React.Suspense fallback={<p role="status">{fr ? 'Ouverture…' : 'Loading…'}</p>}>
      <TraceModes data={data} lang={lang} summary={summary} onNavigate={onNavigate} />
    </React.Suspense> : view === 'city' ? <CityPage data={data} lang={lang} onNavigate={onNavigate} /> : view === 'summary' ? <div className="trace-overview">
      <div className="trace-story">
        <img alt="" src={next?.image || '/visuals/nexus/mode-smash.webp'} />
        <div className="trace-story-rank">
          <strong>{progressLabel(story, lang)}</strong>
          <span>{fr ? 'Missions de campagne' : 'Campaign missions'} · {story.done} / {story.total}</span>
        </div>
        <div className="trace-story-next">
          <span>{next ? (fr ? 'Prochaine mission' : 'Next mission') : (fr ? 'Campagne' : 'Campaign')}</span>
          <h3>{next?.displayName?.[lang] || (story.total ? (fr ? 'Missions terminées' : 'Missions complete') : '—')}</h3>
          {next && <p>{next.universe} · {modes[next.mode] || next.mode}</p>}
          {story.total > 0 && <button type="button" onClick={() => onNavigate('story')}>{fr ? 'Voir la campagne' : 'Open campaign'} <Chevron /></button>}
        </div>
      </div>
      <section className="trace-stats">
        <h3>Missions</h3>
        {summary.modes.map(value => <Meter key={value.id} value={value} label={modes[value.id]} lang={lang} />)}
        <Meter value={summary.locks} label={fr ? 'Verrous d’origine' : 'Origin locks'} lang={lang} />
        <Meter value={summary.endings} label={fr ? 'Fins découvertes' : 'Endings discovered'} lang={lang} />
        <h3>Collection</h3>
        <Meter value={summary.heroes} label={fr ? 'Héros recrutés' : 'Heroes recruited'} lang={lang} />
        <Meter value={summary.art} label={fr ? 'Illustrations obtenues' : 'Artwork unlocked'} lang={lang} />
        <button type="button" onClick={() => onNavigate('cgGallery')}>{fr ? 'Galerie des illustrations' : 'Illustration gallery'} <Chevron /></button>
      </section>
    </div> : <>
      <div className="trace-search">
        <input type="search" aria-label={fr ? 'Rechercher un univers' : 'Search for a world'}
          placeholder={fr ? 'Rechercher un univers…' : 'Search for a world…'} value={query}
          onChange={event => { setQuery(event.target.value); setPage(0); }} />
        <span aria-live="polite">{visible.length} {fr ? 'univers' : 'worlds'}</span>
      </div>
      <div className="trace-worlds">
        {visible.slice(current * 6, (current + 1) * 6).map(row => <article key={row.name}>
          <h4>{row.name}</h4>
          <Meter value={row.heroes} label={fr ? 'Héros' : 'Heroes'} lang={lang} />
          {row.art.total ? <Meter value={row.art} label={fr ? 'Illustrations' : 'Artwork'} lang={lang} />
            : <p>{fr ? 'Aucune illustration disponible' : 'No artwork available'}</p>}
        </article>)}
      </div>
      {visible.length === 0 && <p role="status">{fr ? 'Aucun univers trouvé.' : 'No worlds found.'}</p>}
      {pages > 1 && <div className="trace-pages">
        <button type="button" disabled={!current} onClick={() => setPage(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
        <span>{current + 1} / {pages}</span>
        <button type="button" disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}>{fr ? 'Suivant' : 'Next'}</button>
      </div>}
    </>}
    {view === 'modes' ? null : view === 'city' ? <p>{fr ? 'Le total comprend les quartiers ouverts et les dossiers des héros recrutés, y compris leurs suites. Il évolue avec ta collection.'
      : 'Totals include open districts and reports for recruited heroes, including follow-ups. They grow with your collection.'}</p>
    : <p>{fr ? 'Progression de cette Trace sur les contenus installés et visibles. Chaque illustration compte une fois, toutes versions confondues.'
      : 'Progress for this Trace across visible installed content. Each illustration counts once across all versions.'}</p>}
  </div>;
}
