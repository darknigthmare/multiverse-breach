import React, { useState } from 'react';
import { TACTICS_TERRAIN_OPTIONS } from '../game/tacticsBattlefields.js';

const searchable = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

function CityPlan({ field, lang }) {
  const { citySector, rows, cols } = field;
  const fr = lang === 'fr';
  const unit = 14;
  const [a, b] = citySector.goals;
  const marks = new Map([
    ...field.heroSpawns.map(s => [s.surfaceId, ['●', '#63ffcb']]),
    ...[...field.monsterSpawns, ...field.bossSpawns, field.worldBossSpawn].map(s => [s.surfaceId, ['◆', '#ff9375']]),
    ...field.obstacles.map(s => [s.surfaceId, ['■', '#111a2b']]),
    [a.surfaceId, ['A', '#ffe583']], [b.surfaceId, ['B', '#ffe583']]
  ]);
  return <figure style={{ margin: 0 }}>
    <svg viewBox={`0 0 ${cols * unit} ${rows * unit}`} role="img"
      aria-label={fr ? 'Plan des accès et des relais' : 'Approaches and relays'}
      style={{ maxWidth: 300, width: '100%', display: 'block', margin: 'auto', background: '#0a1522' }}>
      {field.surfaces.map(s => {
        const color = s.layerId === 'bridge' ? '#588497'
          : s.shape === 'stairs' || s.shape === 'ramp' ? '#80819a'
          : s.z < 0 ? '#132e4c' : s.z > .5 ? '#5d5a77' : '#283e51';
        const mark = marks.get(s.id);
        return <g key={s.id} transform={`translate(${s.x * unit} ${s.y * unit})`}>
          <rect x="0" y="0" width="13" height="13" rx="1" fill={s.cityMark ? '#352e2b' : color} />
          {mark && <text x="6.5" y="10.5" fontSize="11" fontWeight="bold" fill={mark[1]} textAnchor="middle">{mark[0]}</text>}
        </g>;
      })}
    </svg>
    <figcaption style={{ color: '#b6d2e2', marginTop: 4, fontSize: 12 }}>
      {fr ? 'Départs possibles · ● Alliés · ◆ Adversaires · ■ Obstacles · A/B Objectifs' : 'Spawn points · ● Allies · ◆ Enemies · ■ Obstacles · A/B Objectives'}
    </figcaption>
  </figure>;
}

export default function TacticsTerrainPicker({ lang, style, value, onChange, field, hiddenSet }) {
  const fr = lang === 'fr';
  const [search, setSearch] = useState('');
  const term = searchable(search);
  const options = TACTICS_TERRAIN_OPTIONS.filter(option => !hiddenSet.has(option.universe));
  const matches = options.filter(option => !term || searchable([option.universe, option.label?.fr, option.label?.en].join(' ')).includes(term));
  // A filter never changes the saved terrain or silently activates a result.
  const selected = options.find(option => option.id === value);
  const choices = selected && !matches.includes(selected) ? [selected, ...matches] : matches;
  return <div style={{ display: 'grid', alignContent: 'start', minWidth: 0, gap: 7 }}>
    <label style={{ display: 'grid', gap: 5 }}>
      <span className="fighter-section-label">{fr ? 'Univers ou lieu' : 'Universe or location'}</span>
      <input type="search" value={search} style={style} onChange={event => setSearch(event.target.value)}
        placeholder={fr ? 'Filtrer les terrains' : 'Filter terrain'} />
    </label>
    {!!term && <small role="status">{fr ? 'Terrains trouvés' : 'Matching boards'} · {matches.length}</small>}
    <label id="custom-tactics-terrain-label" className="fighter-section-label" htmlFor="custom-tactics-terrain">
      {fr ? 'TERRAIN TACTIQUE' : 'TACTICAL TERRAIN'}
    </label>
    <select id="custom-tactics-terrain" aria-describedby="custom-tactics-terrain-help" style={style}
      value={value || 'auto'} onChange={event => onChange(event.target.value)}>
      <option value="auto">{fr ? 'Automatique selon le stage' : 'Automatic for stage'}</option>
      {choices.map(option => <option key={option.id} value={option.id}>
        {option.label?.[lang] || option.label?.fr || option.id}
        {option.formatVersion === 2 ? (fr ? ' · plusieurs hauteurs' : ' · multiple heights') : ''}
      </option>)}
    </select>
    {field?.citySector && <CityPlan field={field} lang={lang} />}
    <small id="custom-tactics-terrain-help" style={{ color: '#b5d3dc', lineHeight: 1.5 }}>
      {field?.scenario?.[lang] || (fr
        ? 'Les terrains à plusieurs hauteurs permettent de passer sur et sous les ponts. Les escaliers et les rampes relient les niveaux.'
        : 'Multi-height terrains let units pass over and under bridges. Stairs and ramps connect their levels.')}
    </small>
  </div>;
}
