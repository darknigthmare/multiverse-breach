import { elapsedText } from '../game/mosaicTraverse.js';
import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { getMosaicCityLayout } from '../game/mosaicCityLayout.js';
import { drawMosaicArrival } from '../game/mosaicCityTerrain.js';
import { getCityStory } from '../game/mosaicCityStories.js';
import { filterCityAtlas, worksiteFilter } from '../game/mosaicCityAtlas.js';
import MosaicCityRelays from './MosaicCityRelays.jsx';
import MosaicPostcards from './MosaicPostcards.jsx';
import { progressLabel, progressRatio } from '../game/progressRatio.js';
import './MosaicCompass.css';

const labels = {
  trial: ['Épreuve', 'Challenge'], flow: ['Anneaux', 'Rings'], vista: ['Panorama', 'Lookout'], route: ['Trajet', 'Walking'], race: ['Chrono', 'Trial'],
  atlas: ['Atlas', 'Atlas'], crossing: ['Portail', 'Portal'],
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
      const kind = notice ? 'found' : bearing?.relayId ? 'relay'
        : bearing?.vistaId ? (bearing.crossing ? 'crossing' : 'atlas') : bearing?.kind || 'cleared';
      const next = kind === 'flow' || kind === 'trial' ? bearing.goal.next : null;
      const size = kind === 'trial' ? bearing.goal.size : null;
      const last = previous.current;
      if (last && last.title === title && last.sector === sector && last.kind === kind && last.next === next && last.size === size) return;
      previous.current = { title, sector, kind, next, size };
      setReading(previous.current);
    }
  }), []);
  const sector = reading?.sector ?? -1;
  const directions = fr ? ['Est', 'Sud-est', 'Sud', 'Sud-ouest', 'Ouest', 'Nord-ouest', 'Nord', 'Nord-est']
    : ['East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest', 'North', 'Northeast'];
  const mapped = reading?.kind === 'found' && atlas.complete;
  const label = mapped ? (fr ? 'Quartier · 100 %' : 'District · 100%') : labels[reading?.kind || 'vista'][fr ? 0 : 1];
  const title = reading?.title || (fr ? 'Ouvrir le plan' : 'Open map');
  const plan = fr ? 'Plan du quartier' : 'District map';
  const relay = reading?.kind === 'relay' || reading?.kind === 'race';
  const score = reading?.kind === 'trial' ? reading.next + '/' + reading.size
    : reading?.kind === 'flow' ? reading.next + '/5' : relay ? atlas.relay.count + '/2' : atlas.count + '/' + atlas.views.length;
  return <button type="button" className="mosaic-compass" data-guidance={reading?.kind} onClick={onOpen}
    aria-haspopup="dialog" aria-label={[plan, label, title, directions[sector], score].filter(Boolean).join(' · ')}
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
      {score}
      {reading?.kind === 'trial' ? <svg viewBox="0 0 40 9">
        <rect x="1" y="2" width="38" height="5" stroke="currentColor" fill="none" />
        <rect x="1" y="2" width={38 * reading.next/reading.size} height="5" fill="currentColor" />
      </svg> : reading?.kind === 'flow' ? <svg viewBox="0 0 40 9">
        {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={4 + 8 * i} cy="4" r="3"
          fill={i < reading.next ? 'currentColor' : 'none'} stroke="currentColor" />)}
      </svg> : relay ? <span className="mosaic-compass-relays">{['A', 'B'].map(key =>
        <b key={key} data-lit={atlas.relay[key]}>{key}</b>)}</span> : <svg viewBox="0 0 38 10">
        {atlas.views.map((item, i) => <path key={item.id} d={`M${i * 14 + 5} 1l4 4-4 4-4-4Z`}
          fill={item.seen ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" />)}
      </svg>}
    </span>
  </button>;
});

// Only draw the visible page, one district per frame. The board may close
// while a search is pending. Cancelling also releases the old page's canvases.
function useArrivalCards(open, entries) {
  const panel = useRef(null);
  useEffect(() => {
    if (!open) return;
    const queue = entries.filter(({ district }) => district.place?.biome);
    const canvases = panel.current.querySelectorAll('canvas[data-arrival]');
    let frame;
    let i = 0;
    function draw() {
      const { district, relay } = queue[i];
      const canvas = canvases[i];
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const layout = getMosaicCityLayout(district, { cityRelays: { [district.id]: relay } });
        drawMosaicArrival(ctx, district, layout);
        canvas.dataset.ready = 'true';
      }
      if (++i < queue.length) frame = requestAnimationFrame(draw);
    }
    if (queue.length) frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [open, entries]);
  return panel;
}

function Arrival({ entry, fr }) {
  const { district, relay } = entry;
  if (!district.place?.biome) return null;
  return <span className="mosaic-arrival">
      <canvas data-arrival={district.id} width={600} height={350} aria-hidden="true" />
      <small data-open={relay.opened}>{relay.opened
        ? (fr ? 'Passage ouvert' : 'Shortcut open')
        : (fr ? 'Relais ' : 'Relays ') + relay.count + '/2'}</small>
    </span>;
}

export function MosaicAtlasPanel({ atlas, index, buttonRef, lang, onWalk, onTravel }) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(index.total === index.seen ? 'all' : 'missing');
  const [browsing, setBrowsing] = useState(false);
  const resultsRef = useRef(null);
  const fr = lang === 'fr';
  const percent = (done, total) => progressLabel(progressRatio(done, total), lang);
  const remaining = useMemo(() => filterCityAtlas(index, { currentId: atlas.districtId }), [index, atlas.districtId]);
  const filtered = useMemo(() => filterCityAtlas(index, { currentId: atlas.districtId, filter, query }),
    [index, atlas.districtId, filter, query]);
  const pages = Math.max(1, Math.ceil(filtered.length / 6));
  const current = Math.min(page, pages - 1);
  const visible = useMemo(() => filtered.slice(current * 6, current * 6 + 6), [filtered, current]);
  const cards = useArrivalCards(browsing, visible);
  const challenges = index.entries.filter(e => e.challenge);
  const seals=challenges.reduce((n,e)=>n+e.challenge.seals,0);
  const interiors = challenges.filter(e => e.challenge.interior);
  const cleared = interiors.filter(e => e.challenge.best).length;
  const suits=interiors.filter(e=>e.challenge.descent).length;
  const crests=interiors.filter(e=>e.challenge.sanctum?.best).length;
  const camps=interiors.filter(e=>e.challenge.sanctum?.turn).length;
  const showingLanes=['lanes','parkedLanes','builtLanes','lookouts','openLookouts','openLines','shorterLines','bestLines',
    'openPosts','fasterPosts','starPosts','openReturns','bothPosts','sixStars',
    'openHikes','resumeHikes','shorterHikes','bestHikes'].includes(filter);
  const lookouts=interiors.map(e=>e.challenge.lane).filter(lane=>lane?.observed!=null);
  const sights=lookouts.reduce((n,lane)=>n+lane.observed,0);
  const openLines=lookouts.filter(l=>l.count===2 && !l.service).length;
  const shorterLines=lookouts.filter(l=>l.service && !l.optimal).length;
  const bestLines=lookouts.filter(l=>l.optimal).length;
  const openPosts=lookouts.filter(l=>l.post&&!l.traverse).length;
  const fasterPosts=lookouts.filter(l=>l.traverse&&!l.perfectLanding).length;
  const starPosts=lookouts.filter(l=>l.perfectLanding).length;
  const openReturns=lookouts.filter(l=>l.post&&!l.back).length;
  const bothPosts=lookouts.filter(l=>l.traverse&&l.back).length;
  const sixStars=lookouts.filter(l=>l.perfectLanding&&l.perfectReturn).length;
  const openHikes=lookouts.filter(l=>l.count===2&&!l.hike&&!l.hiking).length;
  const resumeHikes=lookouts.filter(l=>l.hiking).length;
  const shorterHikes=lookouts.filter(l=>l.hike&&!l.shortest).length;
  const bestHikes=lookouts.filter(l=>l.shortest).length;
  const openLookouts=lookouts.filter(lane=>lane.count===2 && lane.observed<3).length;
  const completedLanes=interiors.filter(e=>e.challenge.lane?.count===2).length;
  const parkedLanes=interiors.filter(e=>e.challenge.lane?.parked).length;
  const projects=interiors.reduce((n,e)=>n+(e.challenge.lane?.count||0),0);
  const showingSanctums=['sanctums','camps','crests'].includes(filter);
  const matchWing=worksiteFilter(filter);
  const wings=interiors.flatMap(e=>e.challenge.wings || []);
  const arcades=['arcades','gilding','pennants','beacons','litBeacons','stations','restoredStations','scenic','driven','courts','openedCourts','orders','filledOrders'].includes(filter);
  const flags=wings.filter(w=>w.passage).length;
  const gilded=wings.filter(w=>w.passage?.gold).length;
  const orders=wings.filter(w=>w.passage?.favor).length;
  const openedCourts=wings.filter(w=>w.passage?.overture).length;
  const driven=wings.filter(w=>w.passage?.scenic).length;
  const linesRestored=wings.filter(w=>w.passage?.station).length;
  const beacons=wings.filter(w=>w.passage?.beacon).length;
  const services=wings.filter(w=>w.normal).length;
  const pins=wings.filter(w=>w.master).length;
  const counters=interiors.filter(e=>e.challenge.counter).length;
  const guards=interiors.reduce((v,e)=>v+e.challenge.wins,0);
  const goods=interiors.reduce((v,e)=>v+e.challenge.goods,0);
  const stations = challenges.filter(e => e.challenge.workshop).map(e => e.challenge);
  const completed = challenges.filter(e => e.challenge.count === e.challenge.size).length;
  const hunts = index.entries.filter(e => e.photos != null);
  const pictures = hunts.reduce((n, entry) => n + entry.photos, 0);
  const suggested = remaining[0];
  const next = suggested?.views.find(view => !view.seen);
  const travel = (id, vistaId) => {
    if (id !== atlas.districtId) onTravel(id, vistaId);
    else onWalk(atlas.views.find(view => view.id === vistaId));
  };
  const turn = to => {
    setPage(to);
    resultsRef.current?.focus({ preventScroll: true });
    resultsRef.current?.scrollIntoView({ block: 'center' });
  };
  return <section className="mosaic-atlas" aria-label={fr ? 'Atlas de la Cité' : 'City atlas'}>
    <header>
      <strong>{fr ? 'Panoramas du quartier' : 'District lookouts'}</strong>
      <span data-survey-count={atlas.count}>{atlas.count}/{atlas.views.length} · {percent(atlas.count, atlas.views.length)} {atlas.complete && '✦'}</span>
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
    <div className="mosaic-atlas-route">
      <div>
        <strong>{fr ? 'Atlas de la Cité' : 'City atlas'} · {percent(index.seen, index.total)}</strong>
        <progress value={index.seen} max={index.total} aria-label={fr ? 'Panoramas découverts' : 'Lookouts discovered'} />
        <small>{index.seen}/{index.total} {fr ? 'panoramas' : 'lookouts'} · {index.complete}/{index.entries.length} {fr ? 'quartiers relevés' : 'districts mapped'}</small>
        {challenges.length > 0 && <small data-trial-count={completed}>
          {fr ? 'Épreuves locales' : 'Local challenges'} · {completed}/{challenges.length} · {percent(completed,challenges.length)}
        </small>}
        {hunts.length > 0 && <small data-atlas-photos={pictures}>
          Photos · {pictures}/{hunts.length * 3} · {percent(pictures, hunts.length * 3)}
          {' · '}{hunts.filter(e => e.photos === 3).length}/{hunts.length} {fr ? 'triptyques' : 'triptychs'}
        </small>}
      </div>
      {next ? <button type="button" data-next-vista={next.id} onClick={() => travel(suggested.district.id, next.id)}>
        <b>{suggested.count === suggested.size - 1 ? (fr ? 'Terminer le quartier' : 'Finish mapping') : (fr ? 'Prochain panorama' : 'Next lookout')} →</b>
        {suggested.district.label} · {next.title}
      </button> : <strong>✦ {fr ? 'Tous les panoramas accessibles ont été relevés.' : 'Every accessible lookout is mapped.'}</strong>}
    </div>
    <MosaicPostcards index={index} currentId={atlas.districtId} fr={fr} onTravel={onTravel} />
    <details className="mosaic-atlas-index" onToggle={event => setBrowsing(event.currentTarget.open)}>
      <summary>{fr ? 'Parcourir les quartiers' : 'Browse districts'} · {fr ? `${remaining.length} à terminer` : `${remaining.length} unfinished`}</summary>
      <div className="mosaic-atlas-filters">
        <label>{fr ? 'Quartier, univers ou panorama' : 'District, world or lookout'}
          <input type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} />
        </label>
        <label>{fr ? 'Filtrer les quartiers' : 'Filter districts'}
          <select value={filter} onChange={event => { setFilter(event.target.value); setPage(0); }}>
            <option value="missing">{fr ? 'À terminer' : 'Unfinished'}</option>
            <option value="started">{fr ? 'En cours' : 'In progress'}</option>
            <option value="new">{fr ? 'Inexplorés' : 'Unexplored'}</option>
            <option value="complete">{fr ? 'Relevés' : 'Mapped'}</option>
            <option value="original">{fr ? 'Mondes originaux' : 'Original worlds'}</option>
            <option value="custom">{fr ? 'Centres sur mesure' : 'Handcrafted centres'}</option>
            <option value="stories">{fr ? 'Panoramas racontés' : 'Lookout stories'}</option>
            <option value="adapted">{fr ? 'Centres adaptés' : 'Adapted centres'}</option>
            {challenges.length>0 && <option value="seals">{fr?'Sceaux de rue à obtenir':'Street seals to earn'} · {challenges.length*3-seals}</option>}
            <option value="challenges">{fr ? 'Épreuves locales' : 'Local challenges'}</option>
            {interiors.length>0 && <>
              <option value="interiors">{fr?'Intérieurs jouables':'Playable interiors'} · {interiors.length}</option>
              <option value="depths">{fr?'Souterrains à terminer':'Unfinished vaults'} · {interiors.length-suits}</option>
              <option value="sanctums">{fr?'Sanctuaires ouverts à terminer':'Open sanctums to clear'} · {suits-crests}</option>
              <option value="camps">{fr?'Sanctuaires à reprendre':'Resume sanctums'} · {camps}</option>
              <option value="lanes">{fr?'Venelles · À restaurer':'Side streets · Pending'} · {interiors.length-completedLanes}</option>
              <option value="parkedLanes">{fr?'Venelles · À reprendre':'Side streets · Resume'} · {parkedLanes}</option>
              <option value="lookouts">{fr?'Belvédères · Tous':'Lookouts · All'} · {lookouts.length}</option>
              <option value="openLookouts">{fr?'Belvédères · À observer':'Lookouts · Ready'} · {openLookouts}</option>
              <option value="openLines">{fr?'Navettes · À ouvrir':'Shuttles · Ready'} · {openLines}</option>
              <option value="shorterLines">{fr?'Navettes · À améliorer':'Shuttles · Improve'} · {shorterLines}</option>
              <option value="bestLines">{fr?'Navettes · Trajet optimal':'Shuttles · Shortest trip'} · {bestLines}/{lookouts.length}</option>
              <option value="openPosts">{fr?'Traverse · À courir':'Courier · Ready'} · {openPosts}</option>
              <option value="fasterPosts">{fr?'Traverse · À perfectionner':'Courier · Improve'} · {fasterPosts}</option>
              <option value="starPosts">{fr?'Traverse · Triple étoile':'Courier · Three stars'} · {starPosts}</option>
              <option value="openReturns">{fr?'Traverse · Retour à courir':'Courier · Return available'} · {openReturns}</option>
              <option value="bothPosts">{fr?'Traverse · Aller-retour':'Courier · Both ways'} · {bothPosts}</option>
              <option value="sixStars">{fr?'Traverse · Six étoiles':'Courier · Six stars'} · {sixStars}</option>
              <option value="openHikes">{fr?'Hauts chemins · À ouvrir':'High walks · Ready'} · {openHikes}</option>
              <option value="resumeHikes">{fr?'Hauts chemins · Reprendre':'High walks · Resume'} · {resumeHikes}</option>
              <option value="shorterHikes">{fr?'Hauts chemins · À améliorer':'High walks · Improve'} · {shorterHikes}</option>
              <option value="bestHikes">{fr?'Hauts chemins · Or':'High walks · Gold'} · {bestHikes}/{lookouts.length}</option>
              <option value="builtLanes">{fr?'Venelles · Restaurées':'Side streets · Restored'} · {completedLanes}</option>
              <option value="arcades">{fr?'Arcades à traverser':'Arcades to cross'} · {wings.length-flags}</option>
              <option value="gilding">{fr?'Fanions à dorer':'Pennants to gild'} · {flags-gilded}</option>
              <option value="orders">{fr?'Étage · Commandes à prendre':'Upper floor · Open orders'} · {wings.length-orders}</option>
              <option value="filledOrders">{fr?'Étage · Commandes livrées':'Upper floor · Orders filled'} · {orders}</option>
              <option value="courts">{fr?'Atriums · À ouvrir':'Atriums · To open'} · {wings.length-openedCourts}</option>
              <option value="openedCourts">{fr?'Atriums · Passages ouverts':'Atriums · Opened passages'} · {openedCourts}</option>
              <option value="scenic">{fr?'Panorama · À conduire':'Scenic · To drive'} · {wings.length-driven}</option>
              <option value="driven">{fr?'Panorama · Réussites':'Scenic · Complete'} · {driven}</option>
              <option value="stations">{fr?'Gare · Pannes à résoudre':'Station · Repairs needed'} · {wings.length-linesRestored}</option>
              <option value="restoredStations">{fr?'Gare · Lignes rétablies':'Station · Lines restored'} · {linesRestored}</option>
              <option value="beacons">{fr?'Toits · Signaux à lancer':'Roofs · Beacons to light'} · {wings.length-beacons}</option>
              <option value="litBeacons">{fr?'Toits · Étoiles gagnées':'Roofs · Stars earned'} · {beacons}</option>
              <option value="pennants">{fr?'Fanions obtenus':'Earned pennants'} · {flags}</option>
              <option value="services">{fr?'Ateliers · Services à rendre':'Worksites · Shifts to clear'} · {wings.length-services}</option>
              <option value="masterWings">{fr?'Ateliers · Maîtrises ouvertes':'Worksites · Ready for mastery'} · {services-pins}</option>
              <option value="pins">{fr?'Broches gagnées':'Earned pins'} · {pins}</option>
              <option value="crests">{fr?'Diadèmes gagnés':'Earned crests'} · {crests}</option>
              <option value="counters">{fr?'Comptoirs ouverts':'Open counters'} · {counters}</option>
              <option value="guardians">{fr?'Gardiens à terminer':'Unfinished guardians'} · {interiors.filter(e=>e.challenge.wins<2).length}</option>
              <option value="unvisitedRooms">{fr?'Salles à terminer':'Uncleared rooms'} · {interiors.length-cleared}</option>
            </>}
            {stations.length>0 && <option value="workshops">
              {fr ? 'Ateliers interactifs' : 'Interactive workshops'} · {stations.length}
            </option>}
            <option value="unfinishedTrials">{fr ? 'Épreuves à terminer' : 'Unfinished challenges'}</option>
            <option value="hunts">{fr ? 'Rallyes photo à terminer' : 'Unfinished photo hunts'}</option>
            <option value="triptychs">{fr ? 'Triptyques débloqués' : 'Unlocked triptychs'}</option>
            <option value="all">{fr ? 'Tous' : 'All'}</option>
          </select>
        </label>
      </div>
      <p>{fr ? 'Choisis un panorama pour le rejoindre à pied en passant par les portails. Reprends la main à tout moment pour interrompre le trajet.'
        : 'Pick a lookout to walk there through the portals. Steer at any time to end the route.'}</p>
      <p ref={resultsRef} tabIndex={-1} role="status">{fr ? 'Quartiers' : 'Districts'} · {filtered.length}/{index.entries.length}
        {pages > 1 && ` · Page ${current + 1}/${pages}`}</p>
      {filter==='depths' && <p data-depths-total="">
        {fr?'Tenues Nexus de l’éclaireur':'Nexus scout suits'} · {suits}/{interiors.length} · {percent(suits,interiors.length)}
        {' · '}{fr?'Plan du quartier → Annexe et souterrain':'District map → Annex and underground'}
      </p>}
      {showingLanes && <p data-lane-total="">
        {fr?'Ouvrages restaurés':'Restored crossings'} · {projects}/{interiors.length*2} · {percent(projects,interiors.length*2)}
        {' · '}{fr?'Venelles terminées':'Complete side streets'} · {completedLanes}/{interiors.length}
        {lookouts.length>0&&<>{' · '}{fr?'Observations':'Sightings'} · {sights}/{lookouts.length*3}</>}
        {' · '}{fr?'Hauts chemins':'High walks'} · {shorterHikes+bestHikes}/{lookouts.length}
      </p>}
      {arcades && <p data-arcade-total="">
        {fr?'Fanions':'Pennants'} · {flags}/{wings.length} · {percent(flags,wings.length)}
        {' · '}{fr?'Dorures':'Gilded'} · {gilded}/{wings.length}
        {' · '}{fr?'Lignes rétablies':'Lines restored'} · {linesRestored}/{wings.length}
        {' · '}{fr?'Étoiles des toits':'Rooftop stars'} · {beacons}/{wings.length}
      </p>}
      {matchWing && !arcades && <p data-wing-total="">
        {fr?'Broches':'Pins'} · {pins}/{wings.length} · {percent(pins,wings.length)}
        {' · '}{fr?'Services rendus':'Shifts cleared'} · {services}/{wings.length}
      </p>}
      {showingSanctums && <p data-sanctum-total="">
        {fr?'Diadèmes':'Crests'} · {crests}/{interiors.length} · {percent(crests,interiors.length)}
        {' · '}{fr?'Reprises':'Saved runs'} · {camps}
        {' · '}{fr?'Libère le caveau, puis ouvre Sanctuaire depuis l’annexe.':'Clear the vault, then open Sanctum from the annex.'}
      </p>}
      {(filter==='counters' || filter==='guardians') && <p data-guardian-total="">
        {fr?'Victoires':'Victories'} · {guards}/{interiors.length*2} · {percent(guards,interiors.length*2)}
        {' · '}{fr?'Articles':'Goods'} · {goods}/{interiors.length*3}
        {' · '}{fr?'Termine le parcours et la salle pour ouvrir le comptoir.':'Finish a route and room to open the counter.'}
      </p>}
      {filter==='seals' && <p data-seal-total="">
        {fr?'Sceaux obtenus':'Street seals'} · {seals}/{challenges.length*3} · {percent(seals,challenges.length*3)}
        {' · '}{fr?'Ouvre les événements de rue sur le plan du quartier.':'Open Street events on the district map.'}
      </p>}
      {(filter==='interiors' || filter==='unvisitedRooms') && <p data-room-total="">
        {fr?'Salles terminées':'Rooms cleared'} · {cleared}/{interiors.length} · {percent(cleared,interiors.length)}
        {' · '}{fr?'Entre au deuxième repère. Pour une salle bonus, termine d’abord l’épreuve.':'Enter at the second stop. For a bonus room, clear the challenge first.'}
      </p>}
      {filter==='workshops' && <p data-workshop-total="">
        {fr?'Postes réglés':'Calibrated stations'} · {stations.reduce((sum,c)=>sum+c.count,0)}/{stations.reduce((sum,c)=>sum+c.size,0)}
        {' · '}{fr?'Sur place, lance l’épreuve depuis le plan.':'In the district, start the challenge from the map.'}
      </p>}
      {!filtered.length && <button type="button" onClick={() => { setPage(0); setFilter('all'); setQuery(''); }}>
        {fr ? 'Aucun résultat · Afficher tous les quartiers' : 'No results · Show all districts'}</button>}
      <div className="mosaic-atlas-cards" ref={cards}>
        {visible.map(entry => {
          const { district, count, size, views } = entry;
          const story = views.some(v => v.id === 'horizon' && v.seen) && getCityStory(district.universe);
          return <section className="mosaic-atlas-district" key={district.id} data-atlas-district={district.id} aria-label={district.label}>
            <button type="button" disabled={district.id === atlas.districtId} onClick={() => onTravel(district.id)}>
              {browsing && <Arrival entry={entry} fr={fr} />}
              <span>{district.label}</span>
              {district.universe && !district.label.includes(district.universe) && <small>{district.universe}</small>}
              {entry.challenge && <small>{entry.challenge.label} · {entry.challenge.count}/{entry.challenge.size}</small>}
              {entry.challenge && (filter==='seals'||entry.challenge.seals>0) && <small data-street-seals={entry.challenge.seals}>
                {fr?'Sceaux de rue':'Street seals'} · {entry.challenge.seals}/3 {entry.challenge.seals===3 && '◆'}
              </small>}
              {entry.challenge?.interior && <small data-room-label="">
                {entry.challenge.bonus && (fr?'Bonus après réussite · ':'Bonus after clear · ')}{entry.challenge.mode} · {entry.challenge.interior}
                {entry.challenge.best && (' · ✓ '+entry.challenge.best+(fr?' tours':' turns'))}
              </small>}
              {(filter==='guardians' || filter==='counters') && entry.challenge && <small data-guardian-label="">
                {entry.challenge.guardian} · {entry.challenge.counter?entry.challenge.wins+'/2':fr?'Verrouillé':'Locked'}
              </small>}
              {showingLanes && entry.challenge?.lane && <small data-lane-label="">
                {entry.challenge.lane.title} · {entry.challenge.lane.count}/2
                {entry.challenge.lane.parked && (fr?' · Reprendre':' · Resume')}
                {entry.challenge.lane.observed!=null && (entry.challenge.lane.count<2?
                  (fr?' · Belvédère après les travaux':' · Lookout after restoration'):
                  (fr?' · Belvédère ':' · Lookout ')+entry.challenge.lane.observed+'/3')}
                {entry.challenge.lane.count===2 && <>
                  {fr?' · Navette ':' · Shuttle '}{entry.challenge.lane.service || (fr?'prête':'ready')}
                  {entry.challenge.lane.optimal?' ★':''}
                  {fr?' · Hauts chemins ':' · High walks '}{entry.challenge.lane.hike || (entry.challenge.lane.hiking?(fr?'reprendre':'resume'):'◇')}
                  {entry.challenge.lane.shortest?' ★':''}
                  {entry.challenge.lane.post&&<>
                    {fr?' · Traverse ':' · Courier '}
                    {entry.challenge.lane.traverse?elapsedText(entry.challenge.lane.traverse,fr?'fr':'en'):'◇'}
                    {entry.challenge.lane.perfectLanding?' ★★★':''}
                    {' ← '}{entry.challenge.lane.back?elapsedText(entry.challenge.lane.back,fr?'fr':'en'):'◇'}
                    {entry.challenge.lane.perfectReturn?' ★★★':''}
                  </>}</>}
              </small>}
              {matchWing && entry.challenge?.wings?.filter(matchWing).map(w=>
                <small key={w.wing} data-wing-label={w.wing}>
                  {arcades?<>{w.wing+1} → {2-w.wing} · {w.location} {w.passage?.gold?'★★':w.passage?'★':''}{w.passage?.beacon?' ✦ '+w.passage.beacon:''}{w.passage?.station?' ⚡ '+w.passage.station:''}{w.passage?.scenic?' ◈ '+w.passage.scenic:''}{w.passage?.overture?' ♢ '+w.passage.overture:''}{w.passage?.favor?' ◉ '+w.passage.favor:''}</>
                    :<>{w.wing+1} · {w.label} · {w.location} {w.master?'★★':w.normal?'★':''}</>}
                </small>)}
              {showingSanctums && entry.challenge?.sanctum && <small data-sanctum-label="">
                {entry.challenge.sanctum.name}
                {!!entry.challenge.sanctum.turn && (fr?' · Reprendre au tour ':' · Resume turn ')+entry.challenge.sanctum.turn}
                {!!entry.challenge.sanctum.best && ' · ★ '+entry.challenge.sanctum.best+(fr?' tours':' turns')}
              </small>}
              {entry.challenge?.workshop && <small data-workshop-label="">
                {entry.challenge.workshop} · {entry.challenge.next || (fr?'✓ Terminé':'✓ Complete')}
              </small>}
              {entry.photos != null && <small data-photo-count={entry.photos}>
                {entry.photos === 3 ? (fr ? '✓ Triptyque' : '✓ Triptych') : 'Photos'} · {entry.photos}/3
              </small>}
              {story && <small className="mosaic-arrival-story">{fr ? story.fr : story.en}</small>}
              <b>{count}/{size} · {percent(count, size)} · {district.id === atlas.districtId ? (fr ? 'Ici' : 'Here') : (fr ? 'Rejoindre' : 'Walk here')}</b>
            </button>
            {views.map(view => <button type="button" key={view.id} data-atlas-vista={view.id} data-discovered={view.seen}
              aria-label={[district.label, view.title, view.seen ? (fr ? 'Revenir' : 'Revisit') : (fr ? 'Explorer' : 'Explore')].join(' · ')}
              onClick={() => travel(district.id, view.id)}>
              <span aria-hidden="true">{view.seen ? '◆' : '◇'} {view.number}</span>{view.title}
            </button>)}
          </section>;
        })}
      </div>
      {pages > 1 && <nav aria-label={fr ? 'Pages de l’atlas' : 'Atlas pages'}>
        <button type="button" disabled={!current} onClick={() => turn(current - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
        <span>{current + 1} / {pages}</span>
        <button type="button" disabled={current + 1 >= pages} onClick={() => turn(current + 1)}>{fr ? 'Suivant' : 'Next'}</button>
      </nav>}
    </details>
    <MosaicCityRelays currentId={atlas.districtId} entries={index.entries} lang={lang}
      onTravel={onTravel} onWalk={onWalk} />
  </section>;
}
