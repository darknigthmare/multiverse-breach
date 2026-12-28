import React, { useState } from 'react';
import { ExtinctionControls } from './ExtinctionControls.jsx';
import { getExtinctionDirectiveMarkers, getExtinctionMargin } from '../game/extinctionFieldDirectives.js';
import { getExtinctionLinkTarget } from '../game/extinctionResonance.js';
import { getExtinctionRetreat } from '../game/extinctionHazards.js';
import { extinctionGuidanceChoice, extinctionPadName, getExtinctionPassagePlans } from '../game/extinctionGuidance.js';

function routeCaption(plan, choice, fr) {
  if (choice === 'off') return fr ? 'Tracé désactivé.' : 'Trail disabled.';
  const route = plan?.route;
  if (!route) return fr ? 'Aucun point à rejoindre pour le moment.' : 'No destination right now.';
  if (route.passage && plan.after) return route.direction + ' · ' + plan.after.name;
  if (route.aligned) return fr ? 'Noyau aligné · T / Marquer' : 'Core aligned · T / Mark';
  if (route.reached) return route.name + (fr ? ' · À portée' : ' · Within reach');
  return route.name + ' · ' + Math.ceil(plan.metres) + ' m';
}

function MapLeg({ route, x, y, onward = false }) {
  const end = route.points.at(-1);
  return (
    <g data-route-target={onward ? undefined : route.id} data-route-after={onward ? route.id : undefined}
      stroke={route.color} fill="none" strokeWidth=".26">
      <polyline strokeLinejoin="round" strokeDasharray=".6 .25"
        points={[[x, -y], ...route.points.map(p => [p.wx, -p.wy])].map(pair => pair.join(',')).join(' ')} />
      <circle cx={end.wx} cy={-end.wy} r={route.passage ? 1.65 : 1} />
      {route.core && <line data-hunt-sight x1={end.wx} y1={-end.wy}
        x2={route.core.wx} y2={-route.core.wy} stroke="#abf3ff" strokeDasharray=".2 .35" />}
    </g>
  );
}

function PassagePlans({ plans, active, fr, choose }) {
  const risks = fr ? { rift: 'Faille', margin: 'Marge', hostile: 'Ennemi' }
    : { rift: 'Rift', margin: 'Margin', hostile: 'Enemy' };
  const ticks = plans[1]?.route.passage.ticks;
  return (
    <div className="extinction-guidance-options extinction-passage-plans">
      <strong>{fr ? 'Distance à parcourir' : 'Travel distance'}
        {ticks > 0 && <small data-passage-wait>{fr ? 'Recharge' : 'Cooldown'} · {Math.ceil(ticks / 60)} s</small>}
      </strong>
      {plans.map(({ id, route, after, metres }) => {
        const risk = route?.passage?.risk;
        const otherGoal = after && after.id !== plans[0].route?.id;
        return <button type="button" key={id} data-guide-via={id} aria-pressed={active === id}
          onClick={() => choose(id)}>
          <b>{route?.direction || (fr ? 'Direct' : 'On foot')}</b>
          <small>{route ? Math.ceil(metres) + ' m' : '—'}</small>
          {otherGoal && <small>{after.name}</small>}
          {risk && <small data-passage-risk={risk}>⚠ {fr ? 'Sortie' : 'Exit'} · {risks[risk]}</small>}
        </button>;
      })}
    </div>
  );
}

/** North is the direction the player faces at spawn. Geometry comes directly
 * from the active run, including any progress on its aerial circuit. */
export default function ExtinctionArenaPlan({ arena, lang, state, onGuide }) {
  const fr = lang === 'fr';
  const side = arena.gates[0].wx < 0 ? (fr ? 'gauche' : 'left') : (fr ? 'droite' : 'right');
  const active = state?.phase === 'running';
  const angle = active ? state.angle * 180 / Math.PI : 0;
  const margin = active && getExtinctionMargin(state);
  const retreat = active && getExtinctionRetreat(state, margin);
  const markers = active ? getExtinctionDirectiveMarkers(state) : [];
  const [selection, setSelection] = useState(() => ({
    choice: extinctionGuidanceChoice(state), via: state?.guideGateId ? 'gate-' + state.guideGateId : 'direct'
  }));
  const { choice, via } = selection;
  const { link, district } = arena;
  const echo = district?.mode === 'signal';
  const step = state?.delivery?.returning ? 2 : state?.linkArmed ? 1 : 0;
  const twoStarts = link?.reverseReward && !link.open && !state?.linkArmed;
  const benefit = state?.linkReverse && !link?.open ? link?.reverseBenefit : link?.benefit;
  const plans = active ? getExtinctionPassagePlans(state, lang) : [];
  const plan = plans.find(p => p.id === via);
  const route = plan?.route;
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
    <div className="extinction-arena-plan" data-arena-plan={arena.id} data-arena-layout={arena.layout || 'classic'} style={{ '--arena-accent': arena.accent }}>
      <svg viewBox="-8 -28.5 16 30.5" aria-hidden="true" focusable="false">
        <rect x={arena.minX} y={-arena.maxY} width={arena.maxX - arena.minX} height={arena.maxY - arena.minY}
          rx=".45" fill="#06101f" stroke={arena.accent} strokeWidth=".14" />
        {margin?.areas?.map((area, index) => <circle key={index} cx={area.wx} cy={-area.wy} r={area.r}
          fill="#98faff16" stroke={margin.active ? '#99faff' : '#ffe49d'} strokeWidth=".14" />)}
        {arena.circles?.map(c => <g key={c.effect} data-map-circle={c.effect}
          transform={`translate(${c.wx} ${-c.wy}) scale(${c.radius})`}>
          <circle r="1" stroke={arena.accent} strokeWidth=".14" fill="#071128" />
          <polygon points={c.glyph.map(([x, y]) => x + ',' + -y).join(' ')} fill={arena.accent} />
          {c.number && <text x={c.wx < 0 ? -1.75 : 1.75} y=".45" textAnchor="middle" fontSize="1.45"
            fill="#fff" fontWeight="bold">{c.number}</text>}
        </g>)}
        {state?.glitchZones?.map(zone => <circle key={zone.id} cx={zone.wx} cy={-zone.wy} r={zone.r}
          fill="#ff814066" stroke="#ff996d" strokeWidth=".15" />)}
        {arena.obstacles.map(box => <rect key={box.id} x={box.x} y={-box.y - box.h} width={box.w} height={box.h}
          fill={box.shutter ? box.color : box.kind === 'barrier' ? '#ffbf69' : '#94a6bf'} />)}
        {arena.boostPads.map(box => <rect key={box.id} x={box.x} y={-box.y - box.h} width={box.w} height={box.h}
          fill={state?.clearedPads?.includes(box.id) ? '#55ff97' : '#44ebff'} />)}
        {retreat && <polyline data-retreat-route stroke="#99faff" strokeWidth=".32" fill="none"
          strokeLinejoin="round" points={[[state.px, -state.py], ...retreat.points.map(p => [p.wx, -p.wy])]
            .map(pair => pair.join(',')).join(' ')} />}
        {route && <MapLeg route={route} x={state.px} y={state.py} />}
        {plan?.after && <MapLeg route={plan.after} x={route.passage.to.wx} y={route.passage.to.wy} onward />}
        {arena.controls?.map(({ id, open, number, color, wx, wy, wall }) => <g key={id} data-map-switch={number} data-open={open}>
          {open && <rect x={wall.x} y={-wall.y - wall.h} width={wall.w} height={wall.h}
            stroke={color} strokeDasharray=".28 .21" strokeWidth=".11" fill="none" />}
          <rect x={wx - 1} y={-wy - 1} width="2" height="2" rx=".32" stroke={color} strokeWidth=".15" fill={open ? '#06101f' : color} />
          <text x={wx} y={-wy + .62} fill={open ? color : '#06101f'} textAnchor="middle" fontSize="1.8" fontWeight="bold">
            {open ? '✓' : number}
          </text>
        </g>)}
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
        {district && <div className="extinction-district" data-fps-district={district.mode}>
          <strong>{district.title[lang]} · {district.room[lang]}</strong>
          <span>{district.rule[lang]}</span>
          {district.mode === 'freight' && active && state.linkArmed && !link.open && <b>
            {fr ? 'Un détour par A/B fera tomber la caisse.' : 'The A/B detour will drop your cargo.'}
          </b>}
          {!active && <details>
            <summary>{fr ? 'Carnet de la Cité' : 'City journal'}</summary>
            {district.story[lang]}
          </details>}
        </div>}
        {arena.circles && <>
          <span>{fr ? 'Reste au sol dans un cercle pour profiter de son effet.' : 'Stay grounded inside a circle to use its effect.'}</span>
          {arena.circles.map(c => <span key={c.effect}>
            <b style={{ color: arena.accent }}>{c.number && c.number + ' · '}{c.wx < 0 ? (fr ? 'Ouest' : 'West') : (fr ? 'Est' : 'East')}</b>
            {c.call && ' · ' + c.call[lang]} · {c.label[lang]}
          </span>)}
          {twoStarts ? <div className="extinction-link-choice" data-map-link="choice">
            <strong>{fr ? 'Raccourci ↔' : 'Shortcut ↔'}</strong>
            <span>{district
              ? (fr ? 'Le premier cercle fixe le bonus. Le tracé se règle dans Directive.' : 'The first circle sets your bonus. Change the trail in Directive.')
              : (fr ? 'Le premier cercle fixe le bonus. Rejoins l’autre pour le recevoir.' :
                'The first circle locks your bonus. Reach the other one to claim it.')}</span>
            <span><b>1 → 2{echo && ' → 1'}</b> {link.benefit[lang]}</span>
            <span><b>2 → 1{echo && ' → 2'}</b> {link.reverseBenefit[lang]}</span>
          </div> : link && <span data-map-link={link.open ? 'open' : 'closed'}>
            {link.open ? (fr ? 'Raccourci ouvert' : 'Shortcut open')
              : state?.linkArmed ? (fr ? 'Rejoins le cercle ' : 'Reach circle ') + getExtinctionLinkTarget(state).number
              : (fr ? 'Traverse 1 puis 2 pour ouvrir le raccourci ↔' : 'Cross 1 then 2 to open the ↔ shortcut')}
            {' · '}{benefit[lang]}
          </span>}
        </>}
        <span>{arena.route[lang]}</span>
        <span>{fr ? `Au départ, passage A à ${side}. Appuie sur E ou PASSAGE dans le cercle violet pour rejoindre l’autre côté.`
          : `Gate A starts on your ${side}. Press E or tap GATE inside the violet ring to cross.`}</span>
        {arena.controls && <span>{fr
          ? 'Sur un carré numéroté, utilise E ou OUVRIR. La porte de même couleur reste ouverte pour tous.'
          : 'Stand on a numbered square and press E or tap OPEN. The matching door stays open for everyone.'}</span>}
        {active && <span>{fr ? 'Retour après 4 s de jeu. La flèche blanche indique ta position et ton regard.'
          : 'Return after 4 s of play. The white arrow shows your position and heading.'}</span>}
        {retreat && <span>{fr ? 'Repli · ligne cyan vers un abri' : 'Retreat · cyan line to shelter'} · {Math.ceil(retreat.metres)} m</span>}
        {markers.length > 0 && <span>{fr ? 'Jaune · objectif en cours. Vert · objectif sécurisé.' : 'Yellow · active objective. Green · secured objective.'}</span>}
      </div>
      {active && onGuide && <section className="extinction-guidance" aria-label={fr ? 'Guidage au sol' : 'Ground guidance'}>
        <div><strong>{fr ? 'Guidage au sol' : 'Ground guidance'}</strong>
          <output style={{ color: route?.color }}>{routeCaption(plan, choice, fr)}</output>
        </div>
        <div className="extinction-guidance-options">
          {options.map(([id, label, disabled], index) => <React.Fragment key={id}>
            {index === 3 && <strong>{fr ? 'Circuit aérien' : 'Air circuit'} · {state.clearedPads.length}/3 · +25 {fr ? 'armure' : 'armor'}</strong>}
            <button type="button" data-guide={id} disabled={disabled} aria-pressed={choice === id}
              onClick={() => { if (onGuide(id)) setSelection({ choice: id, via: 'direct' }); }}>
              {disabled && index >= 3 && '✓ '}{label}
            </button>
          </React.Fragment>)}
        </div>
        {link && !link.open && <div className="extinction-guidance-options extinction-link-guides">
          <strong>{fr ? 'Raccourci ↔' : 'Shortcut ↔'}</strong>
          {(twoStarts ? ['link', 'link-reverse'] : ['link']).map((id, i) =>
            <button key={id} type="button" data-guide={id} aria-pressed={choice === id}
              onClick={() => { if (onGuide(id)) setSelection({ choice: id, via: 'direct' }); }}>
              {twoStarts ? (fr ? 'Guider vers ' : 'Guide to ') + (i + 1) + ' · ' + arena.circles[i].call[lang]
                : (fr ? 'Suivre le raccourci' : 'Guide to shortcut') + ' · ' + step + (echo ? '/3' : '/2')}
            </button>)}
        </div>}
        {arena.controls && <div className="extinction-guidance-options extinction-switch-guides">
          <strong>{fr ? 'Portes ouvertes' : 'Doors open'} · {arena.controls.filter(item => item.open).length}/2</strong>
          {arena.controls.map(({ id, number, open, color }) => <button type="button" key={id} data-guide={id}
            disabled={open} aria-pressed={choice === id} style={{ '--arena-accent': color, borderColor: color }}
            onClick={() => { if (onGuide(id)) setSelection({ choice: id, via: 'direct' }); }}>
            {open && '✓ '}{fr ? 'Commande' : 'Switch'} {number}
          </button>)}
        </div>}
        {plans.length > 1 && <PassagePlans plans={plans} fr={fr} active={via}
          choose={id => { if (onGuide(id)) setSelection({ choice, via: id }); }} />}
        {(route?.core || plan?.after?.core) && <p>{fr
          ? 'Le cercle indique où le noyau devient visible à portée de marquage. Les points bleus montrent la ligne de vue. Le tracé suit le Champion en mouvement.'
          : 'The circle marks a clear view within marking range. Blue dots show the sight line. The trail follows the moving Champion.'}</p>}
        <p>{route?.passage
          ? (fr ? 'Rejoins le cercle violet puis utilise E ou PASSAGE. Le guidage reprend à la sortie. Les dangers peuvent évoluer.'
            : 'Reach the violet ring and use E or GATE. Guidance resumes at the exit. Hazards can change.')
          : choice === 'link' || choice === 'link-reverse'
          ? (fr ? 'Suis les chevrons. Traverse les deux cercles au sol pour ouvrir le passage et reprendre ta mission.'
            : 'Follow the chevrons. Cross both rings on foot to open the path and resume your mission.')
          : route?.control
          ? (fr ? 'Suis les chevrons vers la commande, puis utilise E ou OUVRIR. Le tracé revient ensuite à ton objectif.'
            : 'Follow the chevrons to the switch and press E or tap OPEN. Guidance then resumes to your objective.')
          : route?.core
          ? (fr ? 'Suis la flèche du radar pour te tourner vers le noyau. Quand le cercle devient vert, marque-le avec T ou MARQUER.'
            : 'Follow the radar arrow to face the core. When the ring turns green, press T or MARK.')
          : route?.circuit
          ? (fr ? 'Suis les chevrons jusqu’à la dalle puis avance vers le nord. Après chaque saut réussi, le tracé passe à la dalle suivante.'
            : 'Follow the chevrons to the pad, then head north. Clearing a rail selects the next pad.')
          : (fr ? 'Le triangle au bord du radar pointe vers le prochain virage. Choisis une dalle pour guider tes sauts.'
            : 'The triangle on the radar rim points to the next turn. Select a pad for jump guidance.')}</p>
      </section>}
      <ExtinctionControls lang={lang} />
    </div>
  );
}
