import React, { useEffect, useMemo, useRef, useState } from 'react';
import { traceProgress, traceCityProgress, progressLabel, progressRatio, worldCollections } from '../game/traceProgress.js';
import { CG_GALLERY_CATALOG } from '../game/cg/cgRosterCatalog.js';
import { resolveCurrentCgMedia } from '../game/cg/cgRevisions.js';
import { journalRecruitmentRoutes, matchJournalWorlds, recruitName } from '../game/traceRecruitment.js';
import { buildAnchorWorkshop } from '../game/anchorWorkshop.js';
import { OC_CAMPAIGN_MISSIONS, OC_ORIGIN_LOCKS, OC_CAMPAIGN_ENDINGS } from '../game/ocCampaign.js';
import { Chevron } from './NexusPanels.jsx';
import PriorityGoal from './TracePriority.jsx';
import { traceCityObjectives } from '../game/traceModes.js';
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
  const city = useMemo(() => traceCityProgress(data, lang), [data, lang]);
  const { active, districts, vistas, dossiers, relays, shortcuts, trials, lanterns, letter } = city;
  return <>
    <PriorityGoal targets={traceCityObjectives(city)} lang={lang} onNavigate={onNavigate} />
    <div className="trace-overview trace-city">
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
        <Meter label={fr ? 'Relais activés' : 'Relays activated'} value={relays} lang={lang} />
        <Meter label={fr ? 'Raccourcis ouverts' : 'Shortcuts opened'} value={shortcuts} lang={lang} />
        <Meter label={fr ? 'Chronos validés' : 'Trials cleared'} value={trials} lang={lang} />
        <Meter label={fr ? 'Traversées terminées' : 'Crossings finished'} value={city.crossings} lang={lang} />
        <Meter label={fr ? 'Séries parfaites' : 'Perfect chains'} value={city.perfectCrossings} lang={lang} />
        <h3>{fr ? 'Habitants' : 'Residents'}</h3>
        <Meter label={fr ? 'Dossiers transmis' : 'Reports delivered'} value={dossiers} lang={lang} />
        {lanterns.total > 0 && <Meter label={fr ? 'Lanternes posées' : 'Lanterns installed'} value={lanterns} lang={lang} />}
        {letter && <Meter label={fr ? 'Lettre de Mirelle' : 'Mirelle’s letter'}
          value={progressRatio(letter.index, letter.total)} lang={lang} />}
        {active ? <>
          <Meter label={fr ? 'Étapes du dossier en cours' : 'Current report steps'} value={progressRatio(active.index, active.total)} lang={lang} />
          <p>{active.text}</p>
        </> : <p>{fr ? 'Ouvre les dossiers dans le terminal de la Cité. Transmets chaque conclusion à l’ancre du quartier.'
          : 'Open the reports at the city terminal. Deliver each conclusion to its district anchor.'}</p>}
      </section>
    </div>
  </>;
}

export default function TraceJournal({ data, lang, onNavigate }) {
  const fr = lang === 'fr';
  const visit = data.visit?.heroId ? data.visit : null;
  const [query, setQuery] = useState(visit?.query ?? '');
  const [view, setView] = useState(visit ? 'worlds' : data.visit?.outfitPackId ? 'modes' : 'summary');
  const [metric, setMetric] = useState(visit?.metric ?? 'heroes');
  const [filter, setFilter] = useState(visit?.filter ?? 'all');
  const routes = useMemo(() => journalRecruitmentRoutes(data), [data]);
  const styles = useMemo(() => buildAnchorWorkshop(data.portalCollection, data.hiddenUniverses),
    [data.portalCollection, data.hiddenUniverses]);
  const returnTarget = useRef(null);
  const receipt = useRef(null);
  const summary = useMemo(() => traceProgress(data, OC_CAMPAIGN_MISSIONS, OC_ORIGIN_LOCKS, CG_GALLERY_CATALOG, OC_CAMPAIGN_ENDINGS), [data]);
  const { next, story } = summary;
  const { ordered: worlds, progress } = useMemo(() => worldCollections(summary.worlds, metric, filter, lang),
    [summary, metric, filter, lang]);
  const visible = matchJournalWorlds(worlds, metric, query, lang);
  const [page, setPage] = useState(() => {
    const index = visit ? visible.findIndex(row => row.name === visit.world) : -1;
    return index < 0 ? visit?.page ?? 0 : Math.floor(index / 6);
  });
  const visited = visit && summary.worlds.find(row => row.name === visit.world);
  const acquired = visited && data.unlockedHeroes.includes(visit.heroId);
  useEffect(() => {
    if (!visit) return;
    // Let the parent modal claim initial focus before restoring the selected row.
    const frame = requestAnimationFrame(() => (returnTarget.current || receipt.current)?.focus());
    return () => cancelAnimationFrame(frame);
  }, [visit]);
  const pages = Math.max(1, Math.ceil(visible.length / 6));
  const current = Math.min(page, pages - 1);
  const modes = { RPG: 'RPG', Tactics: fr ? 'Tactique' : 'Tactics', Smash: fr ? 'Mêlée' : 'Melee' };
  return <div className="trace-journal">
    <div className="trace-view">
      <button type="button" aria-pressed={view === 'summary'} onClick={() => setView('summary')}>{fr ? 'Bilan' : 'Overview'}</button>
      <button type="button" aria-pressed={view === 'city'} onClick={() => setView('city')}>{fr ? 'Cité' : 'City'}</button>
      <button type="button" aria-pressed={view === 'modes'} onClick={() => setView('modes')}>Modes</button>
      <button type="button" aria-pressed={view === 'worlds'} onClick={() => setView('worlds')}>{fr ? 'Univers' : 'Worlds'} · {summary.worlds.length}</button>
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
          <h3>{summary.blocked ? (fr ? 'Prochaine mission indisponible' : 'Next mission unavailable')
            : next?.displayName?.[lang] || (story.total ? (fr ? 'Missions terminées' : 'Missions complete') : '—')}</h3>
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
        <Meter value={styles.owned} label={fr ? 'Styles de l’Ancre obtenus' : 'Anchor style categories owned'} lang={lang} />
        <button type="button" className="trace-anchor-link" onClick={() => onNavigate('anchorProfile')}>
          {fr ? 'Personnaliser l’Ancre' : 'Customize Anchor'} <Chevron />
        </button>
      </section>
    </div> : <>
      <section className="trace-world-controls">
        <div className="trace-world-stat">
          <span>{metric === 'heroes'
            ? (fr ? 'Univers · équipe complète' : 'Worlds · full roster')
            : (fr ? 'Univers · galerie complète' : 'Worlds · full gallery')}</span>
          <strong>{progressLabel(progress, lang)}</strong>
          <span>{progress.done} / {progress.total}</span>
        </div>
        <div className="trace-choices" role="group" aria-label="Collection">
          {['heroes', 'art'].map(id => <button type="button" key={id} data-metric={id}
            aria-pressed={metric === id} onClick={() => { setMetric(id); setPage(0); }}>
            {id === 'heroes' ? (fr ? 'Héros' : 'Heroes') : (fr ? 'Illustrations' : 'Artwork')}
          </button>)}
        </div>
        <div className="trace-choices" role="group" aria-label={fr ? 'Avancement' : 'Completion'}>
          {[['all', 'Tous', 'All'], ['partial', 'En cours', 'In progress'], ['last', 'Une recrue', 'One recruit'], ['complete', 'Terminés', 'Complete']].map(([id, label, en]) =>
            <button type="button" key={id} data-filter={id} aria-pressed={filter === id}
              onClick={() => { setFilter(id); setPage(0); }}>{fr ? label : en}</button>)}
        </div>
      </section>
      <div className="trace-search">
        <input type="search" aria-label={fr ? 'Rechercher un univers' : 'Search for a world'}
          placeholder={fr ? 'Univers ou recrue…' : 'World or recruit…'} value={query}
          onChange={event => { setQuery(event.target.value); setPage(0); }} />
        <span aria-live="polite">{visible.length} {fr ? 'univers' : visible.length === 1 ? 'world' : 'worlds'}</span>
      </div>
      {visited && <div ref={receipt} className="trace-return" role="status" tabIndex={-1}>
        <b>{visited.name} · {progressLabel(visited[visit.metric], lang)}</b>
        <span>{acquired ? (fr ? 'Recrutement confirmé' : 'Recruitment confirmed')
          : (fr ? 'Retour du portail' : 'Back from the portal')}</span>
      </div>}
      <div className="trace-worlds">
        {visible.slice(current * 6, (current + 1) * 6).map(row => {
          const remaining = metric === 'art' ? row.targets.filter(hero => hero.art) : row.targets;
          const done = row[metric].done === row[metric].total;
          const picture = row.preview && resolveCurrentCgMedia(row.preview, data).thumbnailPath;
          return <article key={metric + row.name} data-complete={done}>
            {picture && <img alt="" className="trace-world-scene" src={picture} decoding="async" />}
            <h4>{row.name}{done && <span aria-hidden="true"> ✓</span>}</h4>
            <Meter value={row.heroes} label={fr ? 'Héros' : 'Heroes'} lang={lang} />
            {row.art.total ? <Meter value={row.art} label={fr ? 'Illustrations' : 'Artwork'} lang={lang} />
              : <p>{fr ? 'Aucune illustration disponible' : 'No artwork available'}</p>}
            {metric === 'art' && picture && <button type="button" className="trace-open-world"
              aria-label={`${fr ? 'Voir les illustrations' : 'View artwork'} · ${row.name}`}
              onClick={() => onNavigate('cgGallery', { artworkId: row.preview.id })}>
              {fr ? 'Voir les illustrations' : 'View artwork'} <Chevron />
            </button>}
            {remaining.length > 0 && <details className="trace-targets" open={filter === 'last' || visit?.world === row.name || undefined}>
              <summary>{fr ? 'À recruter' : 'To recruit'} · {remaining.length}</summary>
              <ul>{remaining.map(hero => <li key={hero.id}>
                <span>{recruitName(hero, lang)}</span>
                {hero.art > 0 && <span>+{hero.art} {fr ? (hero.art === 1 ? 'illustration' : 'illustrations') : (hero.art === 1 ? 'image' : 'images')}</span>}
                {routes.get(hero.id) === 'recruit' ? <button type="button" className="trace-recruit"
                  data-recruit={hero.id} ref={visit?.heroId === hero.id ? returnTarget : null}
                  aria-label={(fr ? 'Voir le booster pour ' : 'View booster for ') + recruitName(hero, lang)}
                  onClick={() => onNavigate('recruit', { recruitment: {
                    heroId: hero.id, world: row.name, query, metric, filter, page: current
                  } })}>{fr ? 'Voir le booster' : 'View booster'} <Chevron /></button>
                  : routes.get(hero.id) === 'story' && <button type="button" className="trace-recruit"
                    onClick={() => onNavigate('story')}>{fr ? 'Campagne' : 'Campaign'} <Chevron /></button>}
              </li>)}</ul>
            </details>}
          </article>;
        })}
      </div>
      {visible.length === 0 && <p role="status">{fr ? 'Aucun univers trouvé.' : 'No worlds found.'}
        <button type="button" className="trace-reset" onClick={() => {
          setMetric('heroes'); setFilter('all'); setPage(0); setQuery('');
        }}>{fr ? 'Tout afficher' : 'Show all'}</button></p>}
      {pages > 1 && <div className="trace-pages">
        <button type="button" disabled={!current} onClick={() => setPage(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
        <span>{current + 1} / {pages}</span>
        <button type="button" disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}>{fr ? 'Suivant' : 'Next'}</button>
      </div>}
    </>}
    {view === 'modes' ? null : view === 'city' ? <p>{fr ? 'Le total comprend les quartiers ouverts et les dossiers des héros recrutés, y compris leurs suites. Il évolue avec ta collection.'
      : 'Totals include open districts and reports for recruited heroes, including follow-ups. They grow with your collection.'}</p>
    : view === 'worlds' ? <p>{fr
      ? 'Les collections entamées les plus proches de 100 % apparaissent en premier. Le compteur porte sur les univers visibles. En mode Illustrations, seuls ceux qui ont des images publiées comptent.'
      : 'In-progress collections closest to 100% come first. The counter covers visible worlds. Artwork counts only worlds with published pictures.'}</p>
    : <p>{fr ? 'Progression de cette Trace sur les contenus installés et visibles. Chaque illustration compte une fois, toutes versions confondues.'
      : 'Progress for this Trace across visible installed content. Each illustration counts once across all versions.'}</p>}
  </div>;
}
