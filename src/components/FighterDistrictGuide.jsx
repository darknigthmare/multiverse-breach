import React from 'react';
import { fighterBonusText } from '../game/fighterArena.js';
import { followUpText } from '../game/fighterDistricts.js';

function RelayMap({ arena }) {
  const { field, lanes, color } = arena;
  const marks = lanes.filter(lane => lane.pad != null);
  const mid = lane => (lane.left + lane.right) / 2;
  return <svg viewBox="0 0 960 155" width="100%" aria-hidden="true" style={{ maxWidth: 650, display: 'block' }}>
    <rect x="0" y="0" width="960" height="155" rx="8" fill="#05101f"/>
    <path d="M66 109H894" stroke="#69849c" strokeWidth="3"/>
    {marks.map(lane => {
      const x=mid(lane), d=lane.direction || 1;
      return <g key={lane.pad}>
        {(lane.direction ? [d] : [-1, 1]).map(direction => {
          const end=x + direction * lane.reach.long;
          return <path key={direction} d={'M'+x+' 99 Q'+(x+end)/2+' '+(68-lane.lift/5)+' '+end+' 99'}
            fill="none" stroke={color} strokeOpacity=".7" strokeWidth="4" strokeDasharray="9 7"/>;
        })}
        <rect x={lane.left} y="85" width={lane.right-lane.left} height="48" rx="8" fill={color}/>
        <text x={x} y="121" fill="#061827" fontSize="33" fontWeight="bold" textAnchor="middle">
          {lane.direction < 1 && '‹ '}{String.fromCharCode(65+lane.pad)}{lane.direction > -1 && ' ›'}
        </text>
      </g>;
    })}
    {field.tile.map((row,y)=> Array.from({length:7},(_,x)=>row & (64>>x)
      ? <rect key={x} x={21+x*11} y={32+y*11} width="10" height="10" fill={color}/> : null))}
  </svg>;
}

export default function FighterDistrictGuide({ arena, snapshot, lang }) {
  const district = arena.field?.district;
  if (!district) return null;
  const fr = lang === 'fr';
  return <section className="fighter-rhythm-guide" data-district-guide={district.mode}>
    <strong>{district.rule[lang]} · {fighterBonusText(district.reward, lang)}</strong>
    <p>{district.relay[0][lang]} → {district.relay[1][lang]}</p>
    <RelayMap arena={arena}/>
    <p>{fr ? 'Gagne un premier bonus de saut. ' : 'Earn a first landing bonus. '}{district.instruction[lang]}{' '}
      {fr ? 'Atterris dans les ' + district.window + ' s après la recharge. Le chiffre de ton équipe indique les plaques valides.'
        : 'Land within ' + district.window + ' s after recharge. Your team number marks valid plates.'}</p>
    <small>{fr ? 'Un autre bonus réussi relance la paire. Le relais reste actif en changeant de combattant.'
      : 'A different successful bonus restarts the pair. A tag keeps the relay active.'}</small>
    {['player', 'cpu'].map((side,i) => {
      const team = snapshot?.[side];
      if (!team?.landingFollow) return null;
      const follow = team.landingFollow;
      return <p key={side}>{(fr ? 'Équipe ' : 'Team ') + (i+1)} · {followUpText(follow,lang)} · {team.landingCooldown
        ? (fr ? 'Recharge ' : 'Cooldown ') + team.landingCooldown
        : Math.ceil(follow.remaining)} s</p>;
    })}
  </section>;
}
