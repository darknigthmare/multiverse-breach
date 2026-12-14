import React from 'react';
import { getExtinctionDirectiveMarkers, getExtinctionMargin } from '../game/extinctionFieldDirectives.js';

/** North is the direction the player faces at spawn. Geometry comes directly
 * from the active run, including any progress on its aerial circuit. */
export default function ExtinctionArenaPlan({ arena, lang, state }) {
  const fr = lang === 'fr';
  const side = arena.gates[0].wx < 0 ? (fr ? 'gauche' : 'left') : (fr ? 'droite' : 'right');
  const active = state?.phase === 'running';
  const angle = active ? state.angle * 180 / Math.PI : 0;
  const margin = active && getExtinctionMargin(state);
  const markers = active ? getExtinctionDirectiveMarkers(state) : [];
  if (active && state.fieldOperation?.status === 'return') {
    const exit = state.loot.find(item => !item.used && item.id === state.fieldOperation.markerId);
    if (exit) markers.push(exit);
  }
  return (
    <div className="extinction-arena-plan" data-arena-plan={arena.id} style={{ '--arena-accent': arena.accent }}>
      <svg viewBox="-8 -28.5 16 30.5" aria-hidden="true" focusable="false">
        <rect x={arena.minX} y={-arena.maxY} width={arena.maxX - arena.minX} height={arena.maxY - arena.minY}
          rx=".45" fill="#06101f" stroke={arena.accent} strokeWidth=".14" />
        {margin?.areas?.map((area, index) => <circle key={index} cx={area.wx} cy={-area.wy} r={area.r}
          fill="#98faff16" stroke={margin.active ? '#99faff' : '#ffe49d'} strokeWidth=".14" />)}
        {state?.glitchZones?.map(zone => <circle key={zone.id} cx={zone.wx} cy={-zone.wy} r={zone.r}
          fill="#ff814066" stroke="#ff996d" strokeWidth=".15" />)}
        {arena.obstacles.map(box => <rect key={box.id} x={box.x} y={-box.y - box.h} width={box.w} height={box.h}
          fill={box.kind === 'barrier' ? '#ffbf69' : '#94a6bf'} />)}
        {arena.boostPads.map(box => <rect key={box.id} x={box.x} y={-box.y - box.h} width={box.w} height={box.h}
          fill={state?.clearedPads?.includes(box.id) ? '#55ff97' : '#44ebff'} />)}
        {arena.gates.map(gate => <g key={gate.id} transform={`translate(${gate.wx}, ${-gate.wy})`}>
          <circle r="1.32" fill="#6419a3" stroke="#edc4ff" strokeWidth=".2" />
          <text x="0" y=".69" fill="#fff" textAnchor="middle" fontSize="2" fontWeight="bold">{gate.id}</text>
        </g>)}
        {markers.map(marker => <circle key={marker.id} cx={marker.wx} cy={-marker.wy} r=".55"
          fill={marker.status === 'secured' ? '#8cffa5' : '#ffeb82'} />)}
        <path d="M0 -1.1 L.88 .92 L0 .56 L-.88 .92 Z" fill="white" stroke="#142037" strokeWidth=".14"
          transform={`translate(${active ? state.px : 0}, ${active ? -state.py : 0}) rotate(${angle})`} />
      </svg>
      <div>
        <strong>{arena.name[lang]}</strong>
        <span>{arena.route[lang]}</span>
        <span>{fr ? `Au départ, passage A à ${side}. Appuie sur E ou PASSAGE dans le cercle violet pour rejoindre l’autre côté.`
          : `Gate A starts on your ${side}. Press E or tap GATE inside the violet ring to cross.`}</span>
        {active && <span>{fr ? 'Retour après 4 s de jeu. La flèche blanche indique ta position et ton regard.'
          : 'Return after 4 s of play. The white arrow shows your position and heading.'}</span>}
        {markers.length > 0 && <span>{fr ? 'Jaune · objectif en cours. Vert · objectif sécurisé.' : 'Yellow · active objective. Green · secured objective.'}</span>}
      </div>
    </div>
  );
}
