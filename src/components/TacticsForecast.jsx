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
    <label className="tactics-facing-control">
      <select aria-label={french ? 'Orientation' : 'Facing'} value={choices.some(option => option.id === selectedId) ? selectedId : ''}
        disabled={disabled} onChange={event => onSelect?.(event.target.value)}
        style={{ ...style, width: '100%' }}>
        <option value="" disabled>{french ? 'Choisir une direction' : 'Choose a direction'}</option>
        {choices.map(option => <option key={option.id} value={option.id}>
          {guardHeading(option.direction, lang)}{option.stay ? french ? ' · actuelle' : ' · current' : ''}
        </option>)}
      </select>
    </label>
  );
}

export function TacticsArrivalGuard({ forecast, lang, disabled, onChange }) {
  if (!forecast?.arrivalGuards?.length || !onChange) return null;
  const fr = lang === 'fr';
  const order = forecast.arrivalGuard;
  const threats = forecast.incoming.length;
  const behind = option => threats ? (fr ? 'Dos ' : 'Rear ') + option.exposed + '/' + threats : '';
  return (
    <div className="tactics-arrival" data-armed={!!order}>
      <label>
        <span>{fr ? 'À l’arrivée' : 'On arrival'}</span>
        <select value={order?.id || ''} disabled={disabled}
          aria-label={fr ? 'Action à l’arrivée' : 'Action on arrival'}
          onChange={event => onChange(event.target.value)}>
          <option value="">{fr ? 'Garde facultative' : 'Optional guard'}</option>
          <optgroup label={fr ? 'Garde · fin du tour' : 'Guard · end turn'}>
            {forecast.arrivalGuards.map(option => <option key={option.id} value={option.id}>
              {guardHeading(option.direction, lang)}{threats > 0 && ' · ' + behind(option)}
            </option>)}
          </optgroup>
        </select>
      </label>
      {order && <div className="tactics-arrival-summary" aria-live="polite">
        <span>{fr ? 'Fin du tour' : 'End turn'}</span>
        <button type="button" disabled={disabled} onClick={() => onChange('')}
          aria-label={fr ? 'Annuler la garde à l’arrivée' : 'Cancel guard on arrival'}>{fr ? 'Annuler' : 'Cancel'}</button>
      </div>}
    </div>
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

export function TacticsSummary({ forecast, fr }) {
  if (!forecast) return null;
  const { kind, targets, incoming, haltedBy, tileDelta, lethal, reduction, guardFront, remainingMovement } = forecast;
  if (kind === 'action') return targets.length === 1
    ? impactText(targets[0], fr) : (fr ? 'Cibles ' : 'Targets ') + targets.length;
  if (kind === 'guard') return (fr ? 'Garde −' : 'Guard −') + percent(reduction)
    + ' · ' + guardFront.length + (fr ? ' case' : ' cell') + (guardFront.length === 1 ? '' : 's');
  if (lethal) return fr ? 'KO à l’arrivée' : 'KO on arrival';
  if (forecast.arrivalGuard) return (tileDelta ? (tileDelta > 0 ? '+' : '') + tileDelta + (fr ? ' PV · ' : ' HP · ') : '')
    + (fr ? 'Garde −' : 'Guard −') + percent(reduction) + (incoming.length
      ? ' · ' + (fr ? 'Dos ' : 'Rear ') + forecast.arrivalGuard.exposed + '/' + incoming.length : '');
  if (haltedBy) return fr ? 'Garde adverse · arrêt' : 'Enemy guard · stop';
  const risk = tileDelta
    ? (tileDelta > 0 ? '+' : '') + tileDelta + (fr ? ' PV' : ' HP')
    : (fr ? 'Menaces ' : 'Threats ') + incoming.length;
  return risk + ' · ' + remainingMovement + (fr ? ' PA après' : ' AP left');
}

export default function TacticsForecast({ forecast, lang }) {
  if (!forecast) return null;
  const fr = lang === 'fr';
  const { direction, kind, reduction, tileDelta, lethal } = forecast;
  const aim = kind === 'action', guard = kind === 'guard';
  const entries = aim ? forecast.targets : forecast.incoming;
  const arrow = direction && guardHeading(direction, lang);
  const title = aim ? forecast.name || (fr ? 'Cibles' : 'Targets')
    : guard || forecast.arrivalGuard ? (fr ? 'Garde ' : 'Guard ') + arrow + '  −' + percent(reduction)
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
      {(guard || forecast.arrivalGuard) && <span>{fr ? 'Les cases encadrées stoppent l’ennemi jusqu’au prochain tour de cette unité. Dos exposé.'
        : 'Outlined cells stop enemies until this unit’s next turn. Back exposed.'}</span>}
      {forecast.haltedBy && !lethal && <strong style={{ color: '#ffbc88' }}>
        {forecast.haltedBy} · {forecast.arrivalGuard ? (fr ? 'Garde à l’arrêt.' : 'Guard at the stop.') : fr ? 'Déplacement terminé à l’arrivée. Action disponible.'
          : 'Movement ends on arrival. Action available.'}
        {forecast.lostMovement > 0 && ' −' + forecast.lostMovement + (fr ? ' PA' : ' AP')}
      </strong>}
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
      {!!forecast.arrivalGuards?.length && <span>{fr
        ? 'Choisis une garde pour finir ton tour à l’arrivée. « Dos » compte les menaces qui la contournent.'
        : 'Choose a guard to end your turn on arrival. Rear counts threats that bypass your guard.'}</span>}
    </div>
  );
}
