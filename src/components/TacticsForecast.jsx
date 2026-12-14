import React from 'react';

const percent = value => Math.round(value * 100) + '%';
const directions = ['↖', '↑', '↗', '←', '•', '→', '↙', '↓', '↘'];
function guardHeading({ x, y }, lang) {
  const index = 4 + y * 3 + x;
  const names = lang === 'fr'
    ? ['Nord-ouest', 'Nord', 'Nord-est', 'Ouest', '', 'Est', 'Sud-ouest', 'Sud', 'Sud-est']
    : ['Northwest', 'North', 'Northeast', 'West', '', 'East', 'Southwest', 'South', 'Southeast'];
  return directions[index] + ' ' + names[index];
}
export function TacticsGuardSelector({ choices, selectedId, disabled, onSelect, style, lang }) {
  if (!choices?.length) return null;
  const french = lang === 'fr';
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      {french ? 'Orientation' : 'Facing'}
      <select aria-label={french ? 'Orientation' : 'Facing'} value={choices.some(option => option.id === selectedId) ? selectedId : ''}
        disabled={disabled} onChange={event => onSelect?.(event.target.value)}
        style={{ ...style, flex: '1 1 150px' }}>
        <option value="" disabled>{french ? 'Choisir une direction' : 'Choose a direction'}</option>
        {choices.map(option => <option key={option.id} value={option.id}>
          {guardHeading(option.direction, lang)}{option.stay ? french ? ' · actuelle' : ' · current' : ''}
        </option>)}
      </select>
    </label>
  );
}

const effects = {
  guard: ['Garde', 'Guard'], buff: ['Renfort', 'Buff'], cleanse: ['Purification', 'Cleanse'],
  control: ['Contrôle', 'Control'], heal: ['Soin', 'Heal'], revive: ['Relève', 'Revive'],
  damage: ['Attaque', 'Attack']
};
function impactText(entry, fr) {
  if (entry.invulnerable) return fr ? 'Immunité' : 'Immune';
  const hp = fr ? ' PV' : ' HP';
  if (entry.healing > 0) return '+' + Math.round(entry.healing) + hp;
  if (Number.isFinite(entry.min)) {
    const range = entry.min === entry.max ? entry.min : entry.min + '–' + entry.max;
    return '−' + range + hp + (entry.min >= entry.hp ? ' · KO' : '');
  }
  if (entry.buff) return '+' + percent(entry.buff - 1);
  if (entry.guard) return (fr ? 'Garde ' : 'Guard ') + percent(entry.guard);
  return effects[entry.effect]?.[fr ? 0 : 1] || (fr ? 'Effet' : 'Effect');
}

export default function TacticsForecast({ forecast, lang }) {
  if (!forecast) return null;
  const fr = lang === 'fr';
  const { direction, kind, reduction, tileDelta, lethal } = forecast;
  const aim = kind === 'action', guard = kind === 'guard';
  const entries = aim ? forecast.targets : forecast.incoming;
  const arrow = direction && guardHeading(direction, lang);
  const title = aim ? forecast.name || (fr ? 'Cibles' : 'Targets')
    : guard ? (fr ? 'Garde ' : 'Guard ') + arrow + '  −' + percent(reduction)
      : (fr ? 'Arrivée ' : 'Arrival ') + arrow;
  const tint = guard ? '#8bf0ff' : aim ? '#ffe5a8' : '#8df3ce';
  return (
    <div data-tactics-forecast={kind} role="status" style={{
      display: 'grid', gap: 5, borderLeft: '3px solid ' + tint, background: '#0d2937',
      padding: '7px 9px', overflowWrap: 'anywhere', fontSize: 13
    }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 4 }}>
        <strong style={{ color: tint }}>{title}</strong>
        {aim ? <span>{fr ? 'Portée ' : 'Range '}{forecast.range} · {fr ? 'Cibles ' : 'Targets '}{entries.length}</span>
          : <span>{fr ? 'Menaces actuelles ' : 'Current threats '}{entries.length}</span>}
      </div>
      {guard && <span>{fr ? 'Garde jusqu’au prochain tour de cette unité. Dos exposé.'
        : 'Guard until this unit’s next turn. Back exposed.'}</span>}
      {!!tileDelta && <strong style={{ color: tileDelta > 0 ? '#7ef2ae' : '#ffb198' }}>
        {tileDelta > 0 && '+'}{tileDelta}{fr ? ' PV sur cette case' : ' HP on this cell'}{lethal && ' · KO'}
      </strong>}
      {!entries.length && aim && <span>{fr ? 'Aucune cible valide ici.' : 'No valid target here.'}</span>}
      {entries.map(entry => {
        const modifiers = [
          entry.facing?.label === 'BACK' && (fr ? 'Dos +25 %' : 'Back +25%'),
          entry.facing?.label === 'FLANK' && (fr ? 'Flanc +12 %' : 'Flank +12%'),
          entry.terrain?.labels?.includes('HIGH') && (fr ? 'Hauteur +15 %' : 'Height +15%'),
          entry.terrain?.labels?.includes('RISK') && (fr ? 'Danger −12 %' : 'Hazard −12%'),
          entry.cover > 0 && (fr ? 'Couvert −' : 'Cover −') + percent(entry.cover),
          entry.guard > 0 && Number.isFinite(entry.min) && (fr ? 'Garde −' : 'Guard −') + percent(entry.guard)
        ].filter(Boolean);
        return <div key={entry.surfaceId} style={{ borderTop: '1px solid #284655', paddingTop: 3 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0 8px' }}>
            <span>{entry.name}</span>
            <strong style={{ color: entry.min > 0 ? '#ffb49a' : '#a7f1cb' }}>{impactText(entry, fr)}</strong>
          </div>
          {!!modifiers.length && <span style={{ color: '#cae6f4' }}>{modifiers.join(' · ')}</span>}
        </div>;
      })}
      {!aim && !!entries.length && <span style={{ color: '#b2d0db', fontSize: 11 }}>
        {fr ? 'Attaques de base depuis les positions actuelles.' : 'Basic attacks from current positions.'}
      </span>}
    </div>
  );
}
