import React, { useState } from 'react';
import { campaignApproach, advanceCampaignApproach } from '../game/tacticsForecast.js';
import { campaignTileHint } from '../game/tacticsCampaignFields.js';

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

const aimNames = { simple: ['Simple', 'Basic'], secondary: ['Secondaire', 'Secondary'], special: ['Spéciale', 'Special'] };

export function TacticsArrivalOrder({ forecast, lang, disabled, onChange }) {
  const aims = forecast?.arrivalAims || [];
  const guards = forecast?.arrivalGuards || [];
  if ((!guards.length && !aims.length) || !onChange) return null;
  const fr = lang === 'fr';
  const aim = forecast.arrivalAim;
  const order = forecast.arrivalGuard || aim;
  const threats = forecast.incoming.length;
  const behind = option => threats ? (fr ? 'Dos ' : 'Rear ') + option.exposed + '/' + threats : '';
  return (
    <div className="tactics-arrival" data-armed={!!order}>
      <label>
        <span>{fr ? 'À l’arrivée' : 'On arrival'}</span>
        <select value={order?.id || ''} disabled={disabled}
          aria-label={fr ? 'Action à l’arrivée' : 'Action on arrival'}
          onChange={event => onChange(event.target.value)}>
          <option value="">{fr ? 'Choisir sur place' : 'Decide on arrival'}</option>
          {Object.keys(aimNames).map(slot => {
            const choices = aims.filter(option => option.slot === slot);
            if (!choices.length) return null;
            const label = aimNames[slot][fr ? 0 : 1];
            return <optgroup key={slot} label={(fr ? 'Viser · ' : 'Aim · ') + (choices[0].name || label)}>
              {choices.map(option => <option key={option.id} value={option.id}>
                {label} · {option.target.name} · {impactText(option.target, fr)}
                {option.targets.length > 1 && ' (×' + option.targets.length + ')'}
              </option>)}
            </optgroup>;
          })}
          {!!guards.length && <optgroup label={fr ? 'Garde · fin du tour' : 'Guard · end turn'}>
            {guards.map(option => <option key={option.id} value={option.id}>
              {guardHeading(option.direction, lang)}{threats > 0 && ' · ' + behind(option)}
            </option>)}
          </optgroup>}
        </select>
      </label>
      {order && <div className="tactics-arrival-summary" aria-live="polite">
        <span>{aim ? (fr ? 'À confirmer' : 'Confirm later') : (fr ? 'Fin du tour' : 'End turn')}</span>
        <button type="button" disabled={disabled} onClick={() => onChange('')}
          aria-label={aim ? (fr ? 'Annuler la visée à l’arrivée' : 'Cancel aim on arrival')
            : (fr ? 'Annuler la garde à l’arrivée' : 'Cancel guard on arrival')}>{fr ? 'Annuler' : 'Cancel'}</button>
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
  if (forecast.arrivalAim) {
    const { target } = forecast.arrivalAim;
    return target.name + ' · ' + impactText(target, fr) + (tileDelta
      ? ' · ' + (tileDelta > 0 ? '+' : '') + tileDelta + (fr ? ' PV ici' : ' HP here')
      : ' · ' + (fr ? 'Menaces ' : 'Threats ') + incoming.length);
  }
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
      {forecast.arrivalAim && <div className="tactics-planned-aim">
        <strong>{forecast.arrivalAim.name} · {fr ? 'Visée prévue' : 'Planned aim'}</strong>
        {forecast.arrivalAim.targets.map(target => <div key={target.surfaceId}>
          <span>{target.name}</span><b>{impactText(target, fr)}</b>
        </div>)}
        <span>{fr ? 'Après la marche, confirme ou change de cible.' : 'After moving, confirm or change your target.'}</span>
      </div>}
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

export function TacticsCampaignPlan({ engine, lang, disabled, onCell, onClose }) {
  const [destination, setDestination] = useState('');
  const [aimId, setAimId] = useState('');
  const [pending, setPending] = useState(null);
  const fr = lang === 'fr';
  const turn = engine.turnSerial;
  const plan = campaignApproach(engine, destination);
  const aim = plan?.arrivalAims.find(entry => entry.id === aimId);
  const valid = () => pending && engine.turnSerial === turn && engine.actionPhase === 'action'
    && engine.selectedAction === pending.aim.slot && engine.getUnitAtCell(pending.aim.x, pending.aim.y)?.unit === pending.target
    && pending.life === engine.actorLifetimes.get(pending.target) && engine.canCommandActiveUnit()
    && engine.canAttackCell(engine.activeUnit, pending.target, pending.aim.slot)
    && engine.getAttackTargets(engine.activeUnit, pending.target, pending.aim.slot).some(hit => hit.unit === pending.target);
  const move = () => {
    const next = advanceCampaignApproach(engine, turn, plan.selected.id, aim?.id, onCell);
    if (next) setPending(next);
    else onClose();
  };
  const hit = valid() && engine.getDamagePreview(engine.activeUnit, pending.target, pending.aim.slot);
  return <section className="tactics-inspector tactics-campaign-plan" aria-label={fr ? 'Plan de marche' : 'Movement plan'}>
    <div className="tactics-plan-heading">
      <strong>{fr ? 'Plan de marche' : 'Movement plan'}</strong>
      <button type="button" onClick={onClose}>{fr ? 'Fermer' : 'Close'}</button>
    </div>
    {plan ? <>
      <select aria-label={fr ? 'Case d’arrivée' : 'Destination cell'} value={plan.selected.id} disabled={disabled}
        onChange={event => { setDestination(event.target.value); setAimId(''); }}>
        {plan.moves.map(cell => <option key={cell.id} value={cell.id}>
          {String.fromCharCode(65 + cell.x)}{cell.y + 1} · {cell.cost} {fr ? 'PA' : 'AP'}
          {cell.type && engine.battlefield.campaignKind && ' · ' + campaignTileHint(engine, engine.getTileAt(cell.x, cell.y), lang)}
          {cell.tileDelta ? ' · ' + (cell.tileDelta > 0 ? '+' : '') + cell.tileDelta + (fr ? ' PV' : ' HP') : ''}
          {cell.haltedBy ? (fr ? ' · Arrêt' : ' · Stop') : ''}
        </option>)}
      </select>
      <TacticsArrivalOrder forecast={{ arrivalAims: plan.arrivalAims, arrivalAim: aim, incoming: [] }}
        lang={lang} disabled={disabled} onChange={setAimId} />
      <button className="tactics-confirm-cell" type="button" onClick={move} disabled={disabled}>
        {aim ? (fr ? 'Avancer et viser' : 'Move and aim') : (fr ? 'Avancer' : 'Move')}
      </button>
    </> : hit ? <>
      <span role="status">{pending.aim.name} · {pending.aim.target.name} · {impactText(hit, fr)}</span>
      <button className="tactics-confirm-cell" type="button" disabled={disabled} onClick={() => {
        if (valid()) onCell(pending.aim.x, pending.aim.y);
        onClose();
      }}>{fr ? 'Confirmer la cible' : 'Confirm target'}</button>
    </> : <span>{fr ? 'Aucun déplacement disponible.' : 'No movement available.'}</span>}
  </section>;
}
