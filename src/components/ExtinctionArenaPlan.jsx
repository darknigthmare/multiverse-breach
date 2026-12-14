import React, { useState } from 'react';
import { getExtinctionDirectiveMarkers, getExtinctionMargin } from '../game/extinctionFieldDirectives.js';
import { extinctionGuidanceChoice, extinctionPadName, getExtinctionGuidance } from '../game/extinctionGuidance.js';

function routeCaption(state, route, choice, fr) {
  if (choice === 'off') return fr ? 'Tracé désactivé.' : 'Trail disabled.';
  if (!route) return fr ? 'Aucun point à rejoindre pour le moment.' : 'No destination right now.';
  if (route.reached) return route.name + (fr ? ' · À portée' : ' · Within reach');
  let total = 0, x = state.px, y = state.py;
  for (const point of route.points) {
    total += Math.hypot(point.wx - x, point.wy - y);
    x = point.wx; y = point.wy;
  }
  return route.name + ' · ' + Math.ceil(total) + ' m';
}

/** North is the direction the player faces at spawn. Geometry comes directly
 * from the active run, including any progress on its aerial circuit. */
export default function ExtinctionArenaPlan({ arena, lang, state, onGuide }) {
  const fr = lang === 'fr';
  const side = arena.gates[0].wx < 0 ? (fr ? 'gauche' : 'left') : (fr ? 'droite' : 'right');
  const active = state?.phase === 'running';
  const angle = active ? state.angle * 180 / Math.PI : 0;
  const margin = active && getExtinctionMargin(state);
  const markers = active ? getExtinctionDirectiveMarkers(state) : [];
  const [choice, setChoice] = useState(() => extinctionGuidanceChoice(state));
  const route = active && getExtinctionGuidance(state, lang);
  const options = active && [
    ['mission', fr ? 'Objectif' : 'Mission'],
    ['aid', fr ? 'Soins' : 'Aid', !state.loot.some(item => item.effect === 'heal' && !item.used)],
    ['off', fr ? 'Sans tracé' : 'Trail off'],
    ...['west', 'bridge', 'east'].map(id => [id, extinctionPadName(id, lang), state.clearedPads.includes(id)])
  ];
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
        {route && <g data-route-target={route.id} stroke={route.color} fill="none" strokeWidth=".26">
          <polyline strokeLinejoin="round" strokeDasharray=".6 .25"
            points={[[state.px, -state.py], ...route.points.map(p => [p.wx, -p.wy])].map(pair => pair.join(',')).join(' ')} />
          <circle cx={route.points.at(-1).wx} cy={-route.points.at(-1).wy} r="1" />
        </g>}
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
      {active && onGuide && <section className="extinction-guidance" aria-label={fr ? 'Guidage au sol' : 'Ground guidance'}>
        <div><strong>{fr ? 'Guidage au sol' : 'Ground guidance'}</strong>
          <output style={{ color: route?.color }}>{routeCaption(state, route, choice, fr)}</output>
        </div>
        <div className="extinction-guidance-options">
          {options.map(([id, label, disabled], index) => <React.Fragment key={id}>
            {index === 3 && <strong>{fr ? 'Circuit aérien' : 'Air circuit'} · {state.clearedPads.length}/3 · +25 {fr ? 'armure' : 'armor'}</strong>}
            <button type="button" data-guide={id} disabled={disabled} aria-pressed={choice === id}
              onClick={() => { if (onGuide(id)) setChoice(id); }}>
              {disabled && index >= 3 && '✓ '}{label}
            </button>
          </React.Fragment>)}
        </div>
        <p>{route?.circuit
          ? (fr ? 'Suis les chevrons jusqu’à la dalle puis avance vers le nord. Après chaque saut réussi, le tracé passe à la dalle suivante.'
            : 'Follow the chevrons to the pad, then head north. Clearing a rail selects the next pad.')
          : (fr ? 'Le triangle au bord du radar pointe vers le prochain virage. Choisis une dalle pour guider tes sauts.'
            : 'The triangle on the radar rim points to the next turn. Select a pad for jump guidance.')}</p>
      </section>}
    </div>
  );
}
