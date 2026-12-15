import React from 'react';
import { getMosaicZoneAnchor } from '../game/mosaicCityRuntime.js';
import { cityFlowBest, cityFlowPoint } from '../game/mosaicCityFlow.js';
import { getRelayBest, relaySeconds } from '../game/mosaicCityRelays.js';
import { MosaicAtlasPanel } from './MosaicCompass.jsx';
import './MosaicDistrictMap.css';

export default function MosaicDistrictMap({ lang, district, layout, zones, player, run, flowRun, onFlow, progress, onWalk, atlas, atlasIndex, atlasButtonRef, onTravel }) {
  const fr = lang === 'fr';
  const { gate, sites, landmarks, paths } = layout;
  if (!gate) return null;
  const services = zones.filter(z => z.action && !['relay', 'talk'].includes(z.action))
    .map(z => ({ ...z, ...getMosaicZoneAnchor(z) }));
  const best = getRelayBest(progress, district.id);
  const pin = district.worldW / 35;
  const flow = onFlow && layout.flow;
  const targetRing = flowRun && cityFlowPoint(flow, flowRun);
  const pointers = [...(targetRing ? [targetRing] : []), ...sites, ...district.portals, ...services, gate, ...atlas.views];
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
  return <section className="mosaic-district-map" aria-label={fr ? 'Plan du quartier' : 'District map'}>
    <header><strong>{fr ? 'Plan du quartier' : 'District map'} · M</strong>
      <span>{best ? 'Record · ' + relaySeconds(best) : (fr ? 'Relais ' : 'Relays ') + sites.filter(s => s.active).length + '/2'}</span>
    </header>
    <div className="mosaic-plan-graphic">
      <svg viewBox={`0 0 ${district.worldW} ${district.worldH}`} onClick={pick} aria-hidden="true">
        {paths.map(path => <polyline key={path.id} stroke="#234458" fill="none" strokeWidth={path.width}
          strokeLinejoin="round" strokeLinecap="round" points={path.points.map(p => p.join(',')).join(' ')} />)}
        {landmarks.map(item => <rect key={item.id} x={item.x - item.w / 2} y={item.y - item.h / 2}
          width={item.w} height={item.h} rx="9" stroke="#98b7bd" strokeWidth="4"
          fill={item === gate ? item.opened ? '#80ffcb' : '#ff8d9b' : '#3a5768'} />)}
        {flow && <g>
          <polyline points={flow.points.map(p => p.x + ',' + p.y).join(' ')}
            fill="none" stroke="#d1a7ff" strokeDasharray="16 10" strokeWidth="7" />
          {flow.points.map((p, i) => {
            const order = flowRun?.reverse ? flow.points.length - i - 1 : i;
            const color = p === targetRing ? '#ffe49b' : order < flowRun?.next ? '#85ffd9' : '#d7baff';
            return <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <circle r={pin * .8} fill="#181532" stroke={color} strokeWidth="7" />
              <text y={pin * .37} fontSize={pin} textAnchor="middle" fontWeight="bold" fill={color}>{order + 1}</text>
            </g>;
          })}
        </g>}
        {services.map(s => <rect key={s.id} x={s.x - 18} y={s.y - 18} width="36" height="36" fill="#aef6ff"><title>{s.label}</title></rect>)}
        {district.portals.map(p => <circle key={p.id} cx={p.x} cy={p.y} r="30" fill="#170f2c" stroke="#cfafff" strokeWidth="12"><title>{p.label}</title></circle>)}
        {sites.map(s => <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
          <circle r={pin} fill={s.active ? '#80ffcb' : '#ffcf72'} />
          <text y={pin * .44} fill="#091d29" textAnchor="middle" fontSize={pin * 1.25} fontWeight="bold">{s.label}</text>
        </g>)}
        {atlas.views.map(view => <g key={view.id} transform={`translate(${view.x} ${view.y})`}>
          <rect x="-36" y="-36" width="72" height="72" transform="rotate(45)" fill={view.seen ? '#8effdb' : '#162638'} stroke="#ffdb86" strokeWidth="6" />
          <text textAnchor="middle" y="19" fill={view.seen ? '#102332' : '#ffdb86'} fontSize="52" fontWeight="bold">{view.number}</text>
        </g>)}
        <circle cx={player.x} cy={player.y} r="22" stroke="#061220" strokeWidth="9" fill="#ffea00" />
      </svg>
      <div className="mosaic-plan-key">
        <span>● {fr ? 'Toi' : 'You'}</span><span>○ {fr ? 'Portail' : 'Portal'}</span>
        <span className="mosaic-plan-lookout">◇ {fr ? 'Panorama' : 'Lookout'}</span>
        <span>■ {fr ? 'Borne' : 'Terminal'}</span><span className={gate.opened ? 'open' : undefined}>▬ {fr ? 'Porte' : 'Gate'}</span>
      </div>
    </div>
    <div className="mosaic-plan-instructions">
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
    {flow && <section className="mosaic-flow-panel">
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
    {atlasIndex && <MosaicAtlasPanel atlas={atlas} index={atlasIndex} buttonRef={atlasButtonRef}
      lang={lang} onWalk={onWalk} onTravel={onTravel} />}
    <details>
      <summary>{fr ? 'Rejoindre un portail ou une borne' : 'Walk to a portal or terminal'}</summary>
      <div className="mosaic-plan-actions">
        {district.portals.concat(services).map(s => <button type="button" key={s.id} onClick={() => onWalk(s)}>{s.label}</button>)}
      </div>
    </details>
  </section>;
}
