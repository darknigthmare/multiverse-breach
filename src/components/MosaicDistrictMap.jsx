import { paintTram } from '../game/mosaicTramArt.js';
import { elapsedText } from '../game/mosaicTraverse.js';
import { arcadeRecord,laneSummary } from '../game/mosaicArcades.js';
import { worksiteRecord } from '../game/mosaicWorksites.js';
import MosaicCityClock from './MosaicCityClock.jsx';
import WatchTicket from './WatchTicket.jsx';
import BalconyTicket from './BalconyTicket.jsx';
import MosaicDistrictTrial, { TrialMapPins } from './MosaicDistrictTrial.jsx';
import { districtTrial, visitWorksite } from '../game/mosaicDistrictTrials.js';
import React, { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { localHatches, localMapDestinations, localMapInk, localMapRoute, scenicStops } from '../game/mosaicLocalMap.js';
import { drawMosaicDistrictPlan } from '../game/mosaicCityTerrain.js';
import { getMosaicZoneAnchor, MOSAIC_PERSON_FOOT_OFFSET } from '../game/mosaicCityRuntime.js';
import { cityFlowBest, cityFlowPoint } from '../game/mosaicCityFlow.js';
import { getRelayBest, relaySeconds } from '../game/mosaicCityRelays.js';
import { MosaicAtlasPanel } from './MosaicCompass.jsx';
import MosaicPhotoRally from './MosaicPhotoRally.jsx';
import './MosaicDistrictMap.css';

const serviceIcons = {
  codex: 'M-24-19L0-13L24-19V16L0 22L-24 16ZM0-13V22',
  mission: 'M4-24L-16 4H-3L-6 24L16-6H2Z',
  anchor: 'M0-24V19M-16-9H16M-21 5Q-11 30 0 17Q11 30 21 5',
  exhibit: 'M-22-17H22V12H-22ZM-13 22H13M0 12V22M0-8L7-2L0 5L-7-2Z',
  'character-mission': 'M0-21V6M0 17V23'
};

function IllustratedPlan({ district, layout }) {
  const surface = useRef(null);
  const { worldW, worldH } = district;
  useLayoutEffect(() => {
    const canvas = surface.current;
    const ctx = canvas.getContext('2d');
    ctx.save();
    // The overlay and pointer coordinates follow the actor centre. Artwork
    // is painted at the feet. Shift the picture, keeping hit testing intact.
    ctx.scale(canvas.width / worldW, canvas.height / worldH);
    ctx.translate(0, -MOSAIC_PERSON_FOOT_OFFSET);
    drawMosaicDistrictPlan(ctx, district, layout);
    ctx.restore();
  }, [district, layout, worldW, worldH]);
  return <foreignObject width={worldW} height={worldH} pointerEvents="none">
    <canvas className="mosaic-plan-art" ref={surface} width={worldW / 2} height={worldH / 2} />
  </foreignObject>;
}

function SurveyPaper({ district, ink, patternId, paths }) {
  return <>
    <defs>
      <pattern id={patternId} width="128" height="128" patternUnits="userSpaceOnUse">
        <path d={localHatches[ink.hatch]} stroke={ink.accent} strokeWidth="3" fill="none" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={ink.paper} />
    <rect width="100%" height="100%" fill={`url(#${patternId})`} opacity=".11" />
    {district.universe === 'Halo' && <g stroke={ink.accent} opacity=".2" fill="none">
      <ellipse cx="960" cy="590" rx="958" ry="470" strokeWidth="22" transform="rotate(-16 960 590)" />
      <ellipse cx="960" cy="590" rx="926" ry="441" strokeWidth="8" transform="rotate(-16 960 590)" />
    </g>}
    <g fill="none" stroke={ink.accent} strokeOpacity=".52" strokeLinejoin="round" strokeLinecap="round">
      {paths.map(path => <polyline key={path.id} strokeWidth={path.width + 10}
        points={path.points.map(p => p.join(',')).join(' ')} />)}
    </g>
  </>;
}

export default function MosaicDistrictMap(props) {
  return props.layout.gate ? <DistrictPlan key={props.district.id} {...props} /> : null;
}

function ShuttleTicket({line,fr,onRide}){
  const bus=useRef(null);
  useLayoutEffect(()=>{
    const c=bus.current.getContext('2d');
    c.clearRect(0,0,240,200);
    c.save();c.translate(120,174);c.scale(2,2);
    paintTram(c,line.plan,'R',line.open?[0]:[]);
    c.restore();
  },[line]);
  return <section className="mosaic-shuttle" aria-label={fr?'Navette du quartier':'District shuttle'}>
    <div className="mosaic-pass">
      <canvas ref={bus} width={240} height={200} aria-hidden="true"/>
      <div>
        <small>{line.open ? (fr?'En service':'In service') : (fr?'Travaux en cours':'Under construction')}{line.optimal?' ★':''}</small>
        <strong>{line.story.name[fr?0:1]}</strong>
        <p>{line.open ? line.story.coda[fr?0:1] : line.record.done===3
          ? (fr?'Termine un service dans la venelle avec T pour ouvrir la ligne.':'Finish a shuttle run with T in the side street to open the line.')
          : (fr?'Fais adopter le second projet dans la venelle pour commencer le service.':'Approve the second project in the side street to start service.')}</p>
      </div>
      {line.open&&<button type="button" className="mosaic-round-trip" data-transit-stop="tour" onClick={()=>onRide('tour')}>
        {fr?'Tour du quartier · 6 arrêts':'District tour · 6 stops'} <span aria-hidden="true">↻</span>
      </button>}
    </div>
    {line.open&&<>
      <div className="mosaic-stop-list">{line.stops.map(stop=>
        <button type="button" data-transit-stop={stop.code} key={stop.code} onClick={()=>onRide(stop.code)}>
          <b>{stop.code}</b><span>{stop[fr?'fr':'en']}</span>
        </button>)}</div>
      <p>{fr?'Monte pour un tour ou choisis un arrêt direct. E, Interagir ou une direction pour descendre. Explore à pied pour valider les étapes.'
        :'Ride the loop or pick one stop. Press E, Interact or move to get off. Walk to log discoveries.'}</p>
    </>}
  </section>;
}

function DistrictPlan({ lang, line, onRide, onWatch, onWatchCue, sessionPaused, district, layout, zones, player, run, flowRun, onFlow, progress, onWalk, atlas, atlasIndex, atlasButtonRef, onTravel, obstacles, onTakePhoto, trialRun, onTrial, clock, residents, onResident }) {
  const fr = lang === 'fr';
  const { gate, sites, landmarks, paths, promenades = [] } = layout;
  const ink = localMapInk(district);
  const patternId = useId();
  const [picked, setPicked] = useState('');
  const [illustrated, setIllustrated] = useState(false);
  const [zoom, setZoom] = useState(false);
  const viewport = useRef(null);
  const routes = useRef(null);
  const services = zones.filter(z => z.action && !['relay', 'talk'].includes(z.action))
    .map(z => ({ ...z, ...getMosaicZoneAnchor(z) }));
  const best = getRelayBest(progress, district.id);
  const pin = district.worldW / 35;
  const flow = onFlow && layout.flow;
  const targetRing = flowRun && cityFlowPoint(flow, flowRun);
  const stops = ink && localMapDestinations(district, layout, atlas, services, lang, flowRun);
  const scenery = useMemo(() => ink ? scenicStops(district, layout, obstacles, lang) : [],
    [ink, district, layout, obstacles, lang]);
  const trial = ink && onTrial && (trialRun?.trial || districtTrial(district,layout,scenery));
  const worksites=trial && !trialRun && !run && !flowRun?[0,1].map(wing=>
    visitWorksite(trial,district,layout,obstacles,wing)).filter(Boolean):[];
  const lane=worksites.length===2 && laneSummary(progress,district.id,worksites[0].trial.interior,lang);
  const destination = stops?.find(item => item.key === picked) ?? scenery.find(item => item.key === picked);
  const focus = destination?.prop;
  const point = destination?.point;
  const preview = point && localMapRoute(player, point, district, obstacles);
  const walkingSeconds = preview && Math.ceil(preview.length / ((player.speed || 2.35) * 60));
  const centerX = point?.x ?? player.x;
  const centerY = point?.y ?? player.y;
  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!zoom || !frame) return;
    frame.scrollLeft = centerX * frame.scrollWidth / district.worldW - frame.clientWidth / 2;
    frame.scrollTop = centerY * frame.scrollHeight / district.worldH - frame.clientHeight / 2;
  }, [zoom, centerX, centerY, district.worldW, district.worldH]);
  const pointers = [...(trialRun ? trialRun.trial.points : []), ...(targetRing ? [targetRing] : []), ...sites, ...district.portals, ...services, gate, ...atlas.views, ...promenades,
    ...(ink && flow ? flow.points : [])];
  const crossing = useMemo(() => {
    if (!flow) return [];
    if (!ink) return [flow.points.map(p => p.x + ',' + p.y).join(' ')];
    return flow.points.slice(1).map((next, i) => localMapRoute(flow.points[i], next, district, obstacles)?.path).filter(Boolean);
  }, [district, ink, flow, obstacles]);
  const pick = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX - bounds.left) * district.worldW / bounds.width;
    const y = (event.clientY - bounds.top) * district.worldH / bounds.height;
    const nearest = pointers.map(point => ({ point, distance: Math.hypot(point.x - x, point.y - y) }))
      .sort((a, b) => a.distance - b.distance)[0];
    onWalk(nearest.distance <= pin * 1.35 ? nearest.point : { x, y });
  };
  const target = run ? run.passed ? run.end : 'gate' : null;
  const help = !gate.opened
    ? (fr ? 'Active A et B dans l’ordre de ton choix pour ouvrir le raccourci.' : 'Activate A and B in either order to open the shortcut.')
    : run
      ? (fr ? `Chrono en pause. ${run.passed ? 'Active ' + run.end : 'Franchis la porte'}. Retourne à ${run.start} pour arrêter.`
        : `Clock paused. ${run.passed ? 'Activate ' + run.end : 'Cross the gate'}. Return to ${run.start} to stop.`)
      : (fr ? 'Raccourci ouvert ! Active un relais pour lancer le chrono, franchis la porte puis active l’autre relais.'
        : 'Shortcut open! Start the timer at either relay, cross the gate, then activate the other relay.');
  return <section className="mosaic-district-map" data-map-biome={ink ? district.place.biome : undefined}
    style={ink ? { '--map-paper': ink.paper, '--map-street': ink.street, '--map-accent': ink.accent } : undefined}
    aria-label={fr ? 'Plan du quartier' : 'District map'}>
    <header><strong>{ink ? district.universe : fr ? 'Plan du quartier' : 'District map'} · M</strong>
      <span>{best ? 'Record · ' + relaySeconds(best) : (fr ? 'Relais ' : 'Relays ') + sites.filter(s => s.active).length + '/2'}</span>
    </header>
    {clock && <MosaicCityClock clock={clock} lang={lang} district={district} layout={layout} residents={residents}
      scenery={scenery} onResident={onResident} onTrial={onTrial} progress={progress} blocked={!!run || !!flowRun || !!trialRun} />}
    <div className="mosaic-plan-graphic">
      {ink && <div className="mosaic-survey-title">
        <div>
          <strong>{district.place.landmark}</strong>
          <span>{gate.opened ? (fr ? 'Passage ouvert' : 'Open passage') : (fr ? 'Passage fermé' : 'Closed passage')}</span>
        </div>
        <div className="mosaic-survey-controls">
          <button type="button" aria-pressed={illustrated} onClick={() => setIllustrated(value => !value)}>
            {fr ? 'Vue illustrée' : 'Illustrated map'}
          </button>
          <button type="button" aria-pressed={zoom} onClick={() => setZoom(value => !value)}>
            {zoom ? (fr ? 'Vue globale' : 'Fit map') : (fr ? 'Agrandir' : 'Zoom in')}
          </button>
        </div>
      </div>}
      <div className="mosaic-plan-viewport" ref={viewport} data-zoom={zoom} tabIndex={zoom ? 0 : undefined}
        role={zoom ? 'region' : undefined} aria-label={zoom ? (fr ? 'Plan agrandi' : 'Magnified map') : undefined}>
      <svg viewBox={`0 0 ${district.worldW} ${district.worldH}`} onClick={pick} aria-hidden="true">
        {illustrated && <IllustratedPlan district={district} layout={layout} />}
        {!illustrated && ink && <SurveyPaper district={district} ink={ink} paths={paths} patternId={patternId} />}
        {!illustrated && paths.map(path => <polyline key={path.id} stroke={ink?.street || '#234458'} fill="none" strokeWidth={path.width}
          strokeLinejoin="round" strokeLinecap="round" points={path.points.map(p => p.join(',')).join(' ')} />)}
        {landmarks.map(item => illustrated && item !== gate ? null : <rect key={item.id} x={item.x - item.w / 2} y={item.y - item.h / 2}
          width={item.w} height={item.h} rx="9" stroke={ink?.accent || '#98b7bd'} strokeWidth="4"
          fill={item === gate ? item.opened ? '#80ffcb' : '#ff8d9b' : ink?.structure || '#3a5768'} />)}
        {ink && <path transform={`translate(${gate.x} ${gate.y})`} stroke="#101c2a" strokeWidth="7" fill="none"
          d={gate.opened ? 'M-18 2L-5 15L19-13' : 'M-14-14L14 14M-14 14L14-14'} />}
        {preview && <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <polyline points={preview.path} stroke="#071722" strokeWidth="30" />
          <polyline points={preview.path} stroke="#a2ffdb" strokeWidth="14" />
        </g>}
        {flow && !trialRun && <g>
          {crossing.map((leg, i) => <polyline key={i} points={leg}
            fill="none" stroke="#d1a7ff" strokeDasharray="16 10" strokeWidth="7" />)}
          {flow.points.map((p, i) => {
            const order = flowRun?.reverse ? flow.points.length - i - 1 : i;
            const color = p === targetRing ? '#ffe49b' : order < flowRun?.next ? '#85ffd9' : '#d7baff';
            return <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <circle r={pin * .8} fill="#181532" stroke={color} strokeWidth="7" />
              <text y={pin * .37} fontSize={pin} textAnchor="middle" fontWeight="bold" fill={color}>{order + 1}</text>
            </g>;
          })}
        </g>}
        {services.map(s => ink ? <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
          <title>{s.label}</title>
          <rect x="-37" y="-37" width="74" height="74" rx="10" stroke="#062234" strokeWidth="7" fill="#aef6ff" />
          <path d={serviceIcons[s.action] || 'M-16 0H16M0-16V16'} fill="none" stroke="#051e2a" strokeWidth="7" strokeLinejoin="round" />
        </g> : <rect key={s.id} x={s.x - 18} y={s.y - 18} width="36" height="36" fill="#aef6ff"><title>{s.label}</title></rect>)}
        {district.portals.map(p => <circle key={p.id} cx={p.x} cy={p.y} r="30" fill="#170f2c" stroke="#cfafff" strokeWidth="12"><title>{p.label}</title></circle>)}
        {sites.map(s => <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
          <circle r={pin} fill={s.active ? '#80ffcb' : '#ffcf72'} />
          <text y={pin * .44} fill="#091d29" textAnchor="middle" fontSize={pin * 1.25} fontWeight="bold">{s.label}</text>
        </g>)}
        {promenades.map(p => <g key={p.id} transform={`translate(${p.x} ${p.y})`}>
          <title>{fr ? p.fr : p.en}</title>
          <circle r="49" fill="#071625" stroke={p.seen ? '#80ffcb' : '#ffda82'} strokeWidth="7" />
          <text y="14" fontSize="43" fontWeight="bold" fill={p.seen ? '#80ffcb' : '#ffda82'} textAnchor="middle">P{p.number}</text>
        </g>)}
        {atlas.views.map(view => <g key={view.id} transform={`translate(${view.x} ${view.y})`}>
          <rect x="-36" y="-36" width="72" height="72" transform="rotate(45)" fill={view.seen ? '#8effdb' : '#162638'} stroke="#ffdb86" strokeWidth="6" />
          <text textAnchor="middle" y="19" fill={view.seen ? '#102332' : '#ffdb86'} fontSize="52" fontWeight="bold">{view.number}</text>
        </g>)}
        {worksites.map(({site,trial:task})=>{
          const p=task.points[1];
          return <g key={site.id} transform={'translate('+p.x+' '+p.y+')'} style={{cursor:'pointer'}}
            onClick={e=>{e.stopPropagation();onTrial('worksite',site.wing);}}>
            <path d="M-46 40V-22L0-56L46-22V40Z" fill="#0c1a2e" stroke={p.color} strokeWidth="8"/>
            <text y="23" textAnchor="middle" fill={p.color} fontSize="57" fontWeight="bold">{site.wing+1}</text>
          </g>;
        })}
        {trialRun && <TrialMapPins run={trialRun} />}
        {focus && <rect data-map-scenery={focus.id} x={focus.x - focus.w / 2} y={focus.y - focus.h / 2}
          width={focus.w} height={focus.h} rx="10" stroke="#ffe597" strokeWidth="10" fill="#ffdd7022" />}
        {preview && <circle cx={point.x} cy={point.y} r="76" stroke="#a2ffdb" fill="none" strokeWidth="11" strokeDasharray="60 19" />}
        <circle cx={player.x} cy={player.y} r={ink ? 31 : 22} stroke="#061220" strokeWidth="9" fill="#ffea00" />
      </svg>
      </div>
      <div className="mosaic-plan-key">
        <span>● {fr ? 'Toi' : 'You'}</span><span>○ {fr ? 'Portail' : 'Portal'}</span>
        <span className="mosaic-plan-lookout">◇ {fr ? 'Panorama' : 'Lookout'}</span>
        <span>■ {fr ? 'Borne' : 'Terminal'}</span><span className={gate.opened ? 'open' : undefined}>▬ {fr ? 'Porte' : 'Gate'}</span>
      </div>
    </div>
    {onWatch && !trialRun && !run && !flowRun && <WatchTicket district={district} progress={progress} lang={lang}
      paused={sessionPaused} save={onWatch} onCue={onWatchCue}/>}
    {onWatch && !trialRun && !run && !flowRun && <BalconyTicket world={district.universe} lang={lang}
      paused={sessionPaused} onCue={onWatchCue}/>}
    {worksites.length>0 && <div className="mosaic-wing-list">{worksites.map(({site,trial:task})=>{
      const score=worksiteRecord(progress,district.id,task.interior,site.wing);
      return <button type="button" key={site.id} data-worksite-walk={site.wing} onClick={()=>onTrial('worksite',site.wing)}>
        <b>{site.wing+1} · {site.name[fr?0:1]} {score.master?'★★':score.normal?'★':''}</b>
        <span>{site.location[fr?0:1]}</span>
        <span>{fr?'S’y rendre':'Walk there'} →</span>
      </button>;
    })}</div>}
    {worksites.length===2 && <div className="mosaic-wing-list">{worksites.map(({site,trial:task})=>{
      const pass=arcadeRecord(progress,district.id,task.interior,site.wing);
      return <button type="button" key={site.id} data-arcade-walk={site.wing} onClick={()=>onTrial('arcade',site.wing)}>
        <b>Arcades · {1+site.wing} → {2-site.wing} {pass?.gold?'★★':pass?'★':''}{pass?.beacon?' ✦':''}</b>
        <span>{fr?'Livraison et signal sur les toits':'Delivery and rooftop beacon'}</span>
        <span>{fr?'Entrée':'Entrance'} · {site.location[fr?0:1]}</span>
      </button>;
    })}</div>}
    {lane && <div className="mosaic-wing-list mosaic-lane-visit">
      <button type="button" data-lane-walk onClick={()=>onTrial('lane',0)}>
        <b>{fr?'Venelle':'Side street'} · {lane.title} · {lane.count}/2</b>
        <span>{lane.count===2 && lane.observed!=null?(fr?'Belvédère · ':'Lookout · ')+lane.observed+'/3':
          lane.parked?(fr?'Reprendre la visite':'Resume visit'):(fr?'Rejoindre la rue':'Walk to the lane')} →</span>
        {lane.count===2&&<span>{fr?'Navette':'Shuttle'} · {lane.service||'T'} {lane.optimal?'★':''}
          {' · '}{fr?'Hauts chemins':'High walks'} · {lane.hiking?(fr?'Reprendre':'Resume'):lane.hike||'J'} {lane.shortest?'★':''}
          {lane.post&&<> · {fr?'Traverse':'Courier'} · {lane.traverse?elapsedText(lane.traverse,fr?'fr':'en'):'C'}
            {lane.perfectLanding?' ★★★':''}
            {' ← '}{lane.back?elapsedText(lane.back,fr?'fr':'en'):'Y'}{lane.perfectReturn?' ★★★':''}</>}</span>}
      </button>
    </div>}
    {lane && line && onRide && <ShuttleTicket line={line} onRide={onRide} fr={fr} />}
    {trial && <MosaicDistrictTrial trial={trial} district={district} player={player} obstacles={obstacles} progress={progress}
      run={trialRun} lang={lang} blocked={!!run || !!flowRun} onSelect={onTrial} onWalk={onWalk} />}
    <div className="mosaic-plan-instructions">
      {ink && <div className="mosaic-local-routes">
        <label>
          {fr ? 'Itinéraire à pied' : 'Walking route'}
          <select ref={routes} value={destination?.key || ''} onChange={event => {
            const key = event.target.value;
            setPicked(key);
            if (key.startsWith('scenery/')) setIllustrated(true);
          }}>
            <option value="">{fr ? 'Choisir une destination' : 'Choose a destination'}</option>
            {stops.map(stop => <option key={stop.key} value={stop.key}>{stop.label}</option>)}
            {scenery.length > 0 && <optgroup label={fr ? 'Au pied des décors' : 'Scenic stops'}>
              {scenery.map(stop => <option key={stop.key} value={stop.key}>{stop.label}</option>)}
            </optgroup>}
          </select>
        </label>
        <div aria-live="polite">
          {destination && (preview ? <button type="button" onClick={() => onWalk(point)} data-map-walk={destination.key}>
            <strong>{fr ? 'Rejoindre' : 'Walk to'} · {destination.label}</strong>
            <small>{walkingSeconds ? (fr ? 'À pied · environ ' : 'On foot · about ') + walkingSeconds + ' s'
              : fr ? 'Sur place' : 'Already here'}</small>
          </button> : <span>{fr ? 'Passage inaccessible.' : 'No clear route.'}</span>)}
        </div>
      </div>}
      {!!promenades.length && <section className="mosaic-walk-stops" aria-label={fr ? 'Promenade' : 'District walk'}>
        <strong>{fr ? 'Promenade' : 'District walk'} · {promenades.filter(p => p.seen).length}/{promenades.length}</strong>
        {promenades[0]?.noteFr && promenades.some(p => !p.seen) && <small>
          {fr ? 'Passe à pied sur une étape pour lire sa note ici.' : 'Walk to a stop to uncover its note here.'}
        </small>}
        {promenades.map(p => <button key={p.id} type="button" aria-pressed={point === p}
          onClick={() => setPicked('walk/' + p.id)}>
          <b>{p.seen ? '✓' : 'P'}{p.number}</b>
          <span>{fr ? p.fr : p.en}
            {p.seen && p.noteFr && <small className="mosaic-walk-note">{fr ? p.noteFr : p.noteEn}</small>}
          </span>
        </button>)}
      </section>}
      <p>{help}</p>
      <div className="mosaic-plan-actions">
        {sites.map(s => <button key={s.id} type="button" data-relay={s.label} data-objective={target === s.label} onClick={() => onWalk(s)}>
          <strong>{s.label} · {fr ? s.fr : s.en}</strong>
          <small>{s.active ? (fr ? 'Allumé' : 'Lit') : (fr ? 'À activer' : 'Unlit')} · {fr ? 'Rejoindre' : 'Walk here'}</small>
        </button>)}
        {gate.opened && <button type="button" data-relay="gate" data-objective={target === 'gate'} onClick={() => onWalk(gate)}>
          {fr ? 'Franchir la porte' : 'Cross the gate'}
        </button>}
      </div>
      <p>{fr ? 'Touche un lieu pour marcher. Sur place, utilise E ou Interagir.' : 'Tap a place to walk. Use E or Interact once there.'}</p>
    </div>
    {flow && !trialRun && <section className="mosaic-flow-panel">
      <header><strong>{fr ? 'Traversée' : 'Crossing'} · {fr ? flow.fr : flow.en}</strong>
        <span>{flowRun ? flowRun.next + '/5' : (fr ? '5 anneaux' : '5 rings')}</span>
      </header>
      <p>{run ? (fr ? 'Termine le chrono du relais pour démarrer.' : 'Finish the relay trial to start.')
        : fr ? 'Pars du premier anneau. Traverse les quatre suivants avant que le cercle à tes pieds ne se vide pour accélérer. Si tu perds ton élan, le prochain anneau le relance.'
          : 'Start at the first ring. Reach each of the next four before the circle at your feet runs out to speed up. Miss the beat? The next ring restores your momentum.'}</p>
      {!run && <div className="mosaic-plan-actions">
        {flowRun ? <>
          <button type="button" data-flow="next" onClick={() => onWalk(targetRing)}>
            {fr ? 'Rejoindre l’anneau ' : 'Walk to ring '}{flowRun.next + 1}
          </button>
          <button type="button" data-flow="stop" onClick={() => onFlow(null)}>{fr ? 'Arrêter la traversée' : 'Stop crossing'}</button>
        </> : [false, true].map(reverse => {
          const score = cityFlowBest(progress, district.id, reverse);
          const label = reverse ? (fr ? 'Retour' : 'Return') : (fr ? 'Aller' : 'Outbound');
          return <button type="button" key={label} data-flow={reverse ? 'back' : 'out'} onClick={() => onFlow(reverse)}>
            <strong>{label} · {reverse ? '5 → 1' : '1 → 5'}</strong>
            <small>{score ? relaySeconds(score.ms) + (fr ? ' · Série ' : ' · Chain ') + score.chain + '/4'
              : fr ? 'Rejoindre le départ' : 'Walk to start'}</small>
          </button>;
        })}
      </div>}
    </section>}
    {ink && onTakePhoto && <MosaicPhotoRally district={district} layout={layout} stops={scenery}
      progress={progress} player={player} obstacles={obstacles} fr={fr} onTake={onTakePhoto}
      onLocate={key => {
        setPicked(key);
        setIllustrated(true);
        routes.current.focus({ preventScroll: true });
        routes.current.scrollIntoView({ block: 'center' });
      }} />}
    {atlasIndex && <MosaicAtlasPanel atlas={atlas} index={atlasIndex} buttonRef={atlasButtonRef}
      lang={lang} onWalk={onWalk} onTravel={onTravel} />}
    {!ink && <details>
      <summary>{fr ? 'Rejoindre un portail ou une borne' : 'Walk to a portal or terminal'}</summary>
      <div className="mosaic-plan-actions">
        {district.portals.concat(services).map(s => <button type="button" key={s.id} onClick={() => onWalk(s)}>{s.label}</button>)}
      </div>
    </details>}
  </section>;
}
