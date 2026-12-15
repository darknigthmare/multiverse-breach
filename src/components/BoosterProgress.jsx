import React, { useMemo } from 'react';
import { boosterRarityRates } from '../game/boosterProgress.js';
import { progressLabel } from '../game/progressRatio.js';

export function BoosterGauge({ progress, lang }) {
  const { done, total, remaining } = progress;
  const complete = total > 0 && !remaining;
  return (
    <span className="booster-gauge" data-owned={done} data-total={total} data-complete={complete}>
      <span className="booster-gauge-count">
        <span>{done}/{total} {lang === 'fr' ? 'cartes' : 'cards'}</span>
        <strong>{progressLabel(progress, lang)}</strong>
      </span>
      <span className="booster-gauge-meter" aria-hidden="true">
        <span style={{ width: total ? `${100 * done / total}%` : '0%' }} />
      </span>
    </span>
  );
}

export function BoosterProgress({ progress, lang, receipt, onMissing }) {
  const fr = lang === 'fr';
  const heroes = progress.kinds.get('hero');
  const remaining = progress.remaining;
  return (
    <section className="booster-trace" aria-label={fr ? 'Progression du booster' : 'Booster progress'}>
      <BoosterGauge progress={progress} lang={lang} />
      {receipt && <p className="booster-trace-receipt" role="status">
        <strong>{receipt.before.done} → {progress.done} / {progress.total}</strong>
        <span>{fr
          ? `${receipt.newCards} inédite${receipt.newCards === 1 ? '' : 's'} · ${receipt.echoes} écho${receipt.echoes === 1 ? '' : 's'} · ${receipt.cost} Fragments nets`
          : `${receipt.newCards} new · ${receipt.echoes} ${receipt.echoes === 1 ? 'echo' : 'echoes'} · ${receipt.cost} net Shards`}</span>
      </p>}
      {heroes && <small>{fr ? 'Personnages' : 'Characters'} · {heroes.done}/{heroes.total}</small>}
      {remaining > 0 && onMissing && (
        <button className="booster-trace-missing" type="button" aria-haspopup="dialog" onClick={onMissing}>
          {fr ? `Voir les cartes manquantes (${remaining})` : `View missing cards (${remaining})`} <span aria-hidden="true">›</span>
        </button>
      )}
      {!remaining && progress.total > 0 && <strong className="booster-trace-complete">
        {fr ? 'Série complète · uniquement des échos pour les cinq cartes.' : 'Set complete · all five cards will be echoes.'}
      </strong>}
    </section>
  );
}

export function OutfitProgress({ progress, lang }) {
  if (!progress?.total) return null;
  return <span className="booster-outfit-progress" data-outfits-left={progress.remaining}>
    <span>{progress.done}/{progress.total} {lang === 'fr' ? 'droits de tenue' : 'outfit rights'}</span>
    <strong>{progressLabel(progress, lang)}</strong>
  </span>;
}

export function BoosterRarities({ candidates, rates, rarities, lang }) {
  const byTier = useMemo(() => boosterRarityRates(candidates, rates), [candidates, rates]);
  return <>
    <small>{lang === 'fr' ? 'Rareté par tirage libre avant garanties' : 'Free draw rarity before guarantees'}</small>
    <div className="portal-rate-grid">
      {Object.values(rarities).map(rarity => (
        <span key={rarity.id} style={{ '--rarity-color': rarity.color }}>
          {rarity.label[lang]} / {((byTier.get(rarity.id) || 0) * 100).toLocaleString(lang, { maximumFractionDigits: 4 })}%
        </span>
      ))}
    </div>
  </>;
}
