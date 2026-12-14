import React from 'react';
import './RpgAtbAssist.css';

export function RpgEnemyIntent({ intent, lang, speed }) {
  if (!intent) return null;
  const fr = lang === 'fr';
  const labels = intent.targets.map(target => target.name).join(', ');
  const danger = intent.atb >= 80;
  const seconds = (Math.ceil(intent.ticks / (6 * speed)) / 10).toFixed(1);
  return (
    <div className="rpg-intent" data-urgent={danger} aria-label={fr ? 'Action adverse prévue' : 'Predicted enemy action'}>
      <div>
        <strong><span>{fr ? 'Prévision' : 'Forecast'} · </span>{intent.actorName}</strong>
        <b>{intent.atb}% ATB · ≈ {fr ? seconds.replace('.', ',') : seconds} s</b>
      </div>
      <i aria-hidden="true"><span style={{ width: intent.atb + '%' }} /></i>
      <div title={intent.abilityName + ' → ' + labels}>
        <span>{intent.abilityName}</span>
        <span className="rpg-intent-target">→ {labels}</span>
      </div>
    </div>
  );
}

const bonds = {
  universe: ['Même univers', 'Same universe'],
  category: ['Même catégorie', 'Same category'],
  team: ['Équipe', 'Team']
};

export function RpgAtbAssist({ assist, intent, lang, paused, onSelect }) {
  if (!assist) return null;
  const fr = lang === 'fr';
  const { cost, partners, selectedId, targetAtb, targetName, charging, locked } = assist;
  const unavailable = locked || !charging;
  const tooLate = intent?.actorId === assist.targetId && intent.ticks < assist.impactTicks;
  return (
    <div className="rpg-assist" role="group" aria-label={fr ? 'Appui ATB' : 'ATB assist'}>
      <div className="rpg-assist-title">
        <strong>{fr ? 'Appui facultatif' : 'Optional assist'} · {cost} ATB</strong>
        <span>{targetName} · {targetAtb}%</span>
      </div>
      {tooLate && !unavailable ? <div role="status">{fr
        ? 'La cible devrait agir avant l’impact. L’allié paiera même si le recul échoue.'
        : 'The target is likely to act before impact. The ally still pays if the delay fails.'}</div>
      : unavailable ? <div>{locked
        ? (fr ? 'Un seul recul par cible avant sa prochaine action.' : 'Only one delay per target before its next action.')
        : (fr ? `Disponible dès que la cible atteint ${cost} ATB.` : `Available when the target reaches ${cost} ATB.`)}</div> :
        <div>{fr
          ? 'L’allié paie à la confirmation. Si le coup blesse la cible avant son tour, elle perd de l’ATB.'
          : 'Your ally pays on confirmation. Damage the target before its turn to drain its ATB.'}</div>}
      {(!unavailable || selectedId) && <div className="rpg-assist-partners">
        <button type="button" aria-pressed={!selectedId} disabled={paused} onClick={() => onSelect(null)}>
          {fr ? 'Seul' : 'Solo'}
        </button>
        {!unavailable && partners.map(partner => (
          <button key={partner.id} type="button" aria-pressed={selectedId === partner.id}
            disabled={paused || !partner.ready} onClick={() => onSelect(partner.id)}>
            <strong>{partner.name} · {partner.atb}%</strong>
            <span>{bonds[partner.kind][fr ? 0 : 1]} · {fr ? 'jusqu’à' : 'up to'} −{partner.delay} ATB</span>
          </button>
        ))}
      </div>}
      {!assist.valid && <div role="status">{fr
        ? 'Appui indisponible. Choisis un autre allié ou attaque seul.'
        : 'Assist unavailable. Choose another ally or attack solo.'}</div>}
    </div>
  );
}
