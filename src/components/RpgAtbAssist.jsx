import React from 'react';
import './RpgAtbAssist.css';

export function RpgEnemyIntent({ intent, lang, speed, onCover, onCycleCover, locked }) {
  if (!intent) return null;
  const fr = lang === 'fr';
  const labels = intent.targets.map(target => target.name).join(', ');
  const ability = fr ? ({
    Attack: 'Attaque', 'Strong attack': 'Attaque puissante', Special: 'Attaque spéciale'
  })[intent.abilityName] || intent.abilityName : intent.abilityName;
  const danger = intent.atb >= 80;
  const seconds = (Math.ceil(intent.ticks / (6 * speed)) / 10).toFixed(1);
  const { cover } = intent;
  const switchTip = cover?.next && (fr ? 'Confier la garde à ' : 'Switch guard to ') + cover.next.name;
  const tip = cover && (fr
    ? `${cover.guardName} dépense ${cover.cost} ATB pour protéger ${labels} du premier impact de cette attaque. Réduction de 40 %, ou 65 % dès 80 ATB adverses. Même univers +10 %.`
    : `${cover.guardName} spends ${cover.cost} ATB to protect ${labels} from this attack’s first hit. Reduces damage by 40%, or 65% at 80 enemy ATB. Shared world +10%.`);
  return (
    <div className="rpg-forecast">
    <div className="rpg-intent" data-urgent={danger} aria-label={fr ? 'Action adverse prévue' : 'Predicted enemy action'}>
      <div>
        <strong><span>{fr ? 'Prévision' : 'Forecast'} · </span>{intent.actorName}</strong>
        <b>{intent.atb}% ATB · ≈ {fr ? seconds.replace('.', ',') : seconds} s</b>
      </div>
      <i aria-hidden="true"><span style={{ width: intent.atb + '%' }} /></i>
      <div title={ability + ' → ' + labels}>
        <span>{ability}</span>
        <span className="rpg-intent-target">→ {labels}</span>
      </div>
    </div>
    {cover?.next && onCycleCover && <button type="button" className="rpg-guard-next" title={switchTip}
      aria-label={switchTip} disabled={locked} onClick={() => onCycleCover(cover)}>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M3 9h15l-4-4M21 15H6l4 4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>}
    {cover && onCover && <button type="button" className="rpg-interpose" data-guard={cover.guardId} title={tip} aria-label={cover.active
      ? (fr ? 'Protection active' : 'Cover active') : tip} data-precise={cover.precise}
      disabled={locked || cover.active} aria-pressed={cover.active} onClick={() => onCover(cover)}>
      <span>{cover.active ? '✓ ' : '◇ '}{cover.guardName.split(' ')[0]}{cover.linked ? ' +10' : ''}</span>
      <strong>{cover.active ? (fr ? 'Garde' : 'Guard') : (fr ? 'Couvrir' : 'Cover')} −{cover.percent}%</strong>
      <span>{cover.active ? (fr ? 'En place' : 'In place') : `−${cover.cost} → ${cover.remainingAtb} ATB`}</span>
    </button>}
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
