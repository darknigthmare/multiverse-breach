import { getRewardSignatureCodex, synchronizeSignatureText, withSignatureSearchText } from '../game/signatureCodex.js';
import useModalDialog from './collection/useModalDialog.js';
import SignatureCodexPanel from './SignatureCodexPanel.jsx';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { boosterProgress, filterBoosterCards, heroDrawRates } from '../game/boosterProgress.js';
import { openingChance, openingChanceLabel } from '../game/boosterCardOdds.js';
import { progressLabel } from '../game/progressRatio.js';
import { BoosterGauge, BoosterRarities, OutfitProgress } from './BoosterProgress.jsx';
import WardrobeBoosterBonus from './WardrobeBoosterBonus.jsx';
import { createPortal } from 'react-dom';
import { getRewardCatalogPage } from '../game/portalCatalogView';
import { getBoosterFreeDrawRates } from '../game/portalBoosterEngine';
import { getBoosterPrice } from '../game/portalBoosterEconomy';
import { getPortalBoosterArt, getPortalBoosterPackArt } from '../game/portalBoosterCatalog';
import { getOcBoosterContentUpdate } from '../game/ocBoosterContentUpdates';
import { resolvePortalBoosterEditorialWave } from '../game/portalBoosterEditorialWaves';
import PortalCatalogPager from './PortalCatalogPager.jsx';
import { isPortalEquipment } from '../game/portalEquipment.js';
import PortalEquipmentPreview from './PortalEquipmentPreview.jsx';

const localize = (value, lang) => typeof value === 'string' ? value : value?.[lang] || value?.fr || value?.en || '';
const percentage = (rate, lang) => `${((Number(rate) || 0) * 100).toLocaleString(lang, { maximumFractionDigits: 4 })}%`;
const rateLabel = (rate, lang) => `${percentage(rate, lang)} ${lang === 'fr' ? 'par slot libre' : 'per free slot'}`;

export default function PortalBoosterDossier({
  banner, candidates, lang, available, selected, duplicateStreak, pityLimit,
  isCandidateOwned, onSelect, onClose, kindLabels, kindOrder, rarities, Artwork, getRewardDetail,
  inventory, wardrobeIndex, availableBannerIds, outfitTarget, onPreviewOutfit,
  compareCard, onTrackCard, armory, initialEquipmentId = null,
  initialMissingOnly = false, targetOffers = [], onPreviewOffer, hasFreeCredit = false
}) {
  const fr = lang === 'fr';
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const overlayRef = useRef(null);
  const overviewRef = useRef(null);
  const rewardsRef = useRef(null);
  const outfitsRef = useRef(null);
  const outfits = wardrobeIndex?.get(banner.id);
  useModalDialog({ overlayRef, dialogRef, initialFocusRef: closeRef, onClose });
  const [view, setView] = useState(initialMissingOnly ? 'missing' : 'all');
  const [query, setQuery] = useState('');
  const [pageSize, setPageSize] = useState(12);
  const [kind, setKind] = useState('all');
  const [page, setPage] = useState(0);
  const [comparison, setComparison] = useState(null);
  const equipment = useMemo(() => armory ? candidates.filter(isPortalEquipment) : [], [armory, candidates]);
  const [inspection, setInspection] = useState(() => initialEquipmentId ? { id: initialEquipmentId, key: 0 } : null);
  const armoryRef = useRef(null);
  const armoryTrigger = useRef(null);
  const comparisonRef = useRef(null);
  const trigger = useRef(null);
  const rates = useMemo(() => getBoosterFreeDrawRates(candidates), [candidates]);
  const update = useMemo(() => resolvePortalBoosterEditorialWave({
    packId: banner.id,
    universe: banner.universe,
    candidates,
    authoredUpdate: getOcBoosterContentUpdate(banner.id)
  }), [banner.id, banner.universe, candidates]);
  const featuredIds = useMemo(() => new Set(update?.featuredCardIds || update?.newCardIds || []), [update]);
  const progress = useMemo(() => boosterProgress(candidates, isCandidateOwned), [candidates, isCandidateOwned]);
  const eligible = progress.kinds.has('hero');
  const pityReady = duplicateStreak >= pityLimit;
  const discovery = useMemo(() => openingChance({ candidates, owned: progress.owned, banner, pityReady },
    card => !progress.owned.has(card.id)), [candidates, progress, banner, pityReady]);
  const options = useMemo(() => comparison && compareCard ? compareCard(comparison) : [],
    [comparison, compareCard]);
  const status = !eligible ? (fr ? 'AUCUN PERSONNAGE ÉLIGIBLE' : 'NO ELIGIBLE CHARACTER')
    : available ? (fr ? 'DISPONIBLE' : 'AVAILABLE') : (fr ? 'HORS ROTATION · APERÇU' : 'OFF ROTATION · PREVIEW');
  const heroRates = useMemo(() => heroDrawRates(candidates, progress.owned, duplicateStreak >= pityLimit),
    [candidates, progress, duplicateStreak, pityLimit]);
  const newHeroChance = useMemo(() => {
    let chance = 0;
    for (const [id, rate] of heroRates) if (!progress.owned.has(id)) chance += rate;
    return chance;
  }, [heroRates, progress]);
  const target = targetOffers.find(offer => offer.banner.id === banner.id);
  const targetId = target?.card.id;
  const orderedCandidates = useMemo(() => withSignatureSearchText(candidates).sort((a, b) => (
    Number(b.id === targetId) - Number(a.id === targetId) ||
    Number(featuredIds.has(b.id)) - Number(featuredIds.has(a.id))
  )), [candidates, featuredIds, targetId]);
  const filtered = useMemo(() => filterBoosterCards(orderedCandidates, progress.owned, view),
    [orderedCandidates, progress, view]);
  const rewardPage = useMemo(() => getRewardCatalogPage(filtered, { query, kind, page, pageSize }),
    [filtered, query, kind, page, pageSize]);
  const kindCounts = useMemo(() => filtered.reduce((counts, reward) => {
    counts[reward.kind] = (counts[reward.kind] || 0) + 1;
    return counts;
  }, {}), [filtered]);
  const art = getPortalBoosterPackArt(banner.id) || getPortalBoosterArt(banner.universe);
  const ownedCount = progress.done;
  const focusSection = ref => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  const inspect = (origin, id) => {
    armoryTrigger.current = origin;
    // The inspector has its own filters. Reopening the same catalog card
    // must still select that card after browsing a different item inside it.
    setInspection(previous => ({ id, key: (previous?.key || 0) + 1 }));
  };
  useEffect(() => {
    if (inspection) focusSection(armoryRef);
  }, [inspection]);
  const compare = (origin, card) => {
    trigger.current = origin;
    if (comparison === card) focusSection(comparisonRef);
    else setComparison(card);
  };
  useEffect(() => {
    if (outfitTarget) focusSection(outfitsRef);
    else if (initialMissingOnly) focusSection(rewardsRef);
  }, [initialMissingOnly, outfitTarget]);
  useEffect(() => {
    if (comparison) focusSection(comparisonRef);
  }, [comparison]);
  const showCards = (nextView, nextKind = 'all') => {
    setView(nextView);
    setQuery('');
    setPage(0);
    setKind(nextKind);
    focusSection(rewardsRef);
  };
  const changePage = value => {
    setPage(value);
    window.requestAnimationFrame(() => focusSection(rewardsRef));
  };
  const pager = position => <PortalCatalogPager
    lang={lang} label={lang === 'fr' ? 'Cartes du booster' : 'Booster cards'} controlsId="booster-dossier-cards" position={position}
    {...rewardPage} pageSize={pageSize} onPageChange={changePage}
    onPageSizeChange={value => { setPageSize(value); setPage(0); }}
  />;

  const content = (
    <div ref={overlayRef} className="booster-art-lightbox booster-dossier-overlay" style={{ '--portal-color': banner.color }} onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section ref={dialogRef} tabIndex={-1} className="booster-art-preview-dialog booster-dossier-dialog" role="dialog" aria-modal="true" aria-labelledby="booster-dossier-title" aria-describedby="booster-dossier-overview-title" data-booster-dossier={banner.id}>
        <header>
          <div>
            <strong id="booster-dossier-title">{lang === 'fr' ? 'Dossier du booster' : 'Booster dossier'}</strong>
          </div>
          <button ref={closeRef} type="button" className="booster-art-preview-close" onClick={onClose} aria-label={lang === 'fr' ? 'Fermer le dossier du booster' : 'Close booster dossier'}>×</button>
        </header>
        <div className="booster-dossier-content" tabIndex={0} role="region" aria-label={lang === 'fr' ? 'Contenu du dossier du booster' : 'Booster dossier contents'}>
          <nav className="booster-dossier-sections" aria-label={lang === 'fr' ? 'Sections du dossier' : 'Dossier sections'}>
            <button type="button" className="btn-retro" onClick={() => focusSection(overviewRef)}>{lang === 'fr' ? 'GARANTIES ET SÉLECTION' : 'GUARANTEES AND SELECTION'}</button>
            <button type="button" className="btn-retro" onClick={() => showCards('all')}>{lang === 'fr' ? 'TOUTES LES CARTES' : 'EVERY CARD'} ({candidates.length})</button>
            {progress.remaining > 0 && <button type="button" className="btn-retro" onClick={() => showCards('missing')}>
              {fr ? 'CARTES MANQUANTES' : 'MISSING CARDS'} ({progress.remaining})
            </button>}
            {equipment.length > 0 && <button type="button" className="btn-retro"
              onClick={event => inspect(event.currentTarget, equipment[0].id)}>
              {fr ? 'COMPARER L’ÉQUIPEMENT' : 'COMPARE GEAR'} ({equipment.length})
            </button>}
            {outfits?.pool.length > 0 && <button type="button" className="btn-retro" onClick={() => focusSection(outfitsRef)}>
              <OutfitProgress progress={outfits.progress} lang={lang} />
            </button>}
          </nav>
          <section aria-labelledby="booster-dossier-overview-title" className="booster-dossier-overview">
            <h2 ref={overviewRef} tabIndex={-1} id="booster-dossier-overview-title">{localize(banner.label, lang)}</h2>
            <p className="booster-dossier-preview-note">{lang === 'fr' ? 'DOSSIER COMPLET · CONSULTATION SANS ACHAT' : 'COMPLETE DOSSIER · NO PURCHASE ON PREVIEW'}</p>
            {target && <section className="booster-target" data-recruit-target={target.card.rewardId}>
              <div className="booster-target-portrait"><Artwork reward={target.card} lang={lang} /></div>
              <div>
                <small>{fr ? 'JOURNAL · PERSONNAGE RECHERCHÉ' : 'JOURNAL · WANTED CHARACTER'}</small>
                <strong>{localize(target.card.name, lang)}</strong>
                <p>{fr ? 'Sur le tirage du personnage garanti' : 'On the guaranteed character draw'} · {percentage(target.rate, lang)}</p>
                {!available && <p>{fr ? 'Cette offre est hors rotation.' : 'This offer is off rotation.'}</p>}
              </div>
              {targetOffers.filter(offer => offer !== target && offer.available).map(offer =>
                <button className="btn-retro" type="button" key={offer.banner.id} onClick={() => onPreviewOffer(offer.banner.id)}>
                  {fr ? 'Consulter' : 'Preview'} · {localize(offer.banner.label, lang)} · {percentage(offer.rate, lang)}
                </button>)}
            </section>}
            <BoosterGauge progress={progress} lang={lang} />
            {eligible && progress.remaining > 0 && <div className="booster-discovery">
              <strong>{openingChanceLabel(discovery, lang)}</strong>
              <span>{progress.remaining === 1
                ? (fr ? 'Dernière carte de la série en une ouverture' : 'Final card in one opening')
                : (fr ? 'Au moins une carte inédite en une ouverture' : 'At least one new card in one opening')}</span>
              <button type="button" className="btn-retro" onClick={event => {
                if (progress.remaining === 1 && compareCard) {
                  compare(event.currentTarget, candidates.find(card => !progress.owned.has(card.id)));
                } else showCards('missing');
              }}>
                {progress.remaining === 1 && compareCard ? (fr ? 'Comparer les offres' : 'Compare offers')
                  : (fr ? 'Choisir une carte' : 'Choose a card')}
              </button>
            </div>}
            <div className="booster-dossier-intro">
            {art && <img src={art} alt={localize(banner.label, lang)} className="booster-dossier-art" />}
            <div>
              <p>{localize(banner.desc, lang)}</p>
              {!banner.candidatePool && <p>{localize(banner.meta, lang)}</p>}
              <div className="portal-focus-stats">
                <span>{banner.universe}</span>
                <span>{ownedCount}/{candidates.length} {lang === 'fr' ? 'cartes obtenues' : 'owned cards'}</span>
                <span>{hasFreeCredit ? (fr ? '1 crédit · 0 Fragments' : '1 credit · 0 Shards')
                  : `${getBoosterPrice(banner)} ${fr ? 'Fragments' : 'Shards'}`}</span>
                <span>{status}</span>
              </div>
              {update && <p data-content-update={update.id}>
                <strong>{lang === 'fr' ? 'MISE EN AVANT' : 'SPOTLIGHT'} V{update.version}</strong> · <time dateTime={update.releasedAt}>{update.releasedAt}</time><br />
                {localize(update.summary, lang)}
              </p>}
              <BoosterRarities candidates={candidates} rates={rates} rarities={rarities} lang={lang} />
              {eligible && <p>{lang === 'fr'
                ? `GARANTIES : 5 cartes / 1 personnage / 1 Rare ou mieux${banner.guaranteeNonHeroRare ? ' hors personnage' : ''}.`
                : `GUARANTEES: 5 cards / 1 character / 1 Rare or better${banner.guaranteeNonHeroRare ? ' non-character reward' : ''}.`}</p>}
              <p className="booster-new-hero-chance">{fr
                ? `Personnage inédit sur le tirage garanti · ${percentage(newHeroChance, lang)}`
                : `New character on the guaranteed draw · ${percentage(newHeroChance, lang)}`}</p>
              <p>{duplicateStreak >= pityLimit
                ? (lang === 'fr' ? 'Compas Nexus actif : le personnage garanti cherche une signature absente.' : 'Nexus Compass active: the guaranteed character seeks a missing signature.')
                : (lang === 'fr' ? `Compas Nexus dans ${pityLimit - duplicateStreak} écho(s) de personnage.` : `Nexus Compass in ${pityLimit - duplicateStreak} character echo(es).`)}</p>
              <small>{lang === 'fr' ? 'Aucune mission ni aucun mode ne se débloque par achat. Remboursement des échos plafonné à 70 % du prix payé.' : 'Purchases never unlock missions or modes. Echo refunds are capped at 70% of the paid price.'}</small>
            </div>
            </div>
            <details className="booster-kind-breakdown">
              <summary>{fr ? 'Progression par type de carte' : 'Progress by card type'}</summary>
              <div>{kindOrder.filter(id => progress.kinds.has(id)).map(id => {
                const group = progress.kinds.get(id);
                const completed = group.done === group.total;
                return <button type="button" key={id} onClick={() => showCards(completed ? 'owned' : 'missing', id)}>
                  <span>{kindLabels[id]?.[lang] || id}</span>
                  <strong>{group.done}/{group.total} · {progressLabel(group, lang)}</strong>
                  <small>{completed ? (fr ? 'Voir les cartes obtenues' : 'View owned cards') : (fr ? 'Voir les manquantes' : 'View missing cards')}</small>
                </button>;
              })}</div>
            </details>
            <footer className="booster-dossier-actions">
              <button type="button" className="btn-retro" onClick={onClose}>{lang === 'fr' ? 'RETOUR AU CATALOGUE' : 'BACK TO CATALOG'}</button>
              <button type="button" className="btn-retro" disabled={!eligible || !available} onClick={() => onSelect(banner.id)} data-select-previewed-booster={banner.id}>
                {!eligible || !available ? status : selected ? (lang === 'fr' ? 'REVENIR AU BOOSTER SÉLECTIONNÉ' : 'RETURN TO SELECTED BOOSTER') : (lang === 'fr' ? 'SÉLECTIONNER SANS ACHETER' : 'SELECT WITHOUT BUYING')}
              </button>
            </footer>
          </section>
          {inspection && equipment.length > 0 && <section className="portal-armory" ref={armoryRef}
            tabIndex={-1} aria-labelledby="portal-equipment-title">
            <PortalEquipmentPreview key={inspection.key} armory={armory} items={equipment} initialId={inspection.id}
              banner={banner} available={available} lang={lang} candidates={candidates} owned={progress.owned}
              pityReady={pityReady} onTrackCard={onTrackCard} onReturn={() => {
                if (!armoryTrigger.current) return onClose();
                setInspection(null);
                requestAnimationFrame(() => focusSection(armoryTrigger.current?.isConnected ? armoryTrigger : rewardsRef));
              }} />
          </section>}
          <section aria-labelledby="booster-dossier-rewards-title" className="booster-dossier-rewards">
            <h3 ref={rewardsRef} tabIndex={-1} id="booster-dossier-rewards-title">{lang === 'fr' ? 'CATALOGUE COMPLET DES CARTES' : 'COMPLETE CARD CATALOG'} ({candidates.length})</h3>
            {comparison && <section className="booster-compare" ref={comparisonRef} tabIndex={-1}
              data-compare-card={comparison.id} aria-labelledby="booster-compare-title">
              <h3 id="booster-compare-title">{localize(comparison.name, lang)}</h3>
              <small>{kindLabels[comparison.kind]?.[lang] || comparison.kind} · {comparison.universe}</small>
              <p>{fr
                ? 'Chance de tirer cette carte parmi les cinq, garanties et Compas Nexus inclus.'
                : 'Chance of finding this card among the five, including guarantees and the Nexus Compass.'}</p>
              {options.map(offer => <div key={offer.banner.id} data-card-route={offer.banner.id}>
                <div className="booster-route-name">
                  {offer.art && <img width="48" height="72" alt="" src={offer.art} />}
                  <div>
                    <strong>{localize(offer.banner.label, lang)}</strong>
                    <small>{!offer.available ? (fr ? 'Hors rotation' : 'Off rotation')
                      : offer.chance === null ? (fr ? 'Indisponible' : 'Unavailable')
                        : offer.cost === 0 ? (fr ? '1 crédit · 0 Fragments' : '1 credit · 0 Shards')
                          : offer.cost + (fr ? ' Fragments' : ' Shards')}</small>
                    {offer.remaining === 1 && <small className="booster-final-card">
                      {fr ? 'Dernière carte de la série' : 'Final card in this set'}
                    </small>}
                  </div>
                </div>
                <b>{openingChanceLabel(offer.chance, lang)}</b>
                {offer.available && offer.chance > 0 && <button type="button" className="btn-retro"
                  aria-label={(fr ? 'Suivre sans acheter' : 'Track without buying') + ' · ' + localize(offer.banner.label, lang)}
                  onClick={() => onTrackCard(offer.banner.id, offer.card.id)}>
                  {fr ? 'Suivre sans acheter' : 'Track without buying'}
                </button>}
              </div>)}
              {!options.length && <p>{fr ? 'Cette carte n’est plus disponible.' : 'This card is no longer available.'}</p>}
              <button type="button" className="btn-retro" onClick={() => {
                setComparison(null);
                requestAnimationFrame(() => focusSection(trigger.current?.isConnected ? trigger : rewardsRef));
              }}>{fr ? 'Revenir à la carte' : 'Back to card'}</button>
            </section>}
            <div className="booster-dossier-filters">
              <input type="search" value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} placeholder={lang === 'fr' ? 'Nom ou univers...' : 'Name or universe...'} aria-label={lang === 'fr' ? 'Rechercher dans toutes les cartes du booster' : 'Search every card in this booster'} />
              <select value={view} aria-label={fr ? 'Possession des cartes' : 'Card ownership'}
                onChange={event => { setView(event.target.value); setKind('all'); setPage(0); }}>
                <option value="all">{fr ? 'Toutes les cartes' : 'All cards'} ({progress.total})</option>
                <option value="missing">{fr ? 'Manquantes' : 'Missing'} ({progress.remaining})</option>
                <option value="owned">{fr ? 'Obtenues' : 'Owned'} ({progress.done})</option>
              </select>
              <select value={kind} onChange={event => { setKind(event.target.value); setPage(0); }} aria-label={lang === 'fr' ? 'Type de carte' : 'Card type'}>
                <option value="all">{lang === 'fr' ? 'TOUS LES TYPES' : 'ALL TYPES'} ({filtered.length})</option>
                {kindOrder.filter(id => kindCounts[id]).map(id => <option key={id} value={id}>{kindLabels[id]?.[lang] || id} ({kindCounts[id]})</option>)}
              </select>
            </div>
            <p className="booster-drop-rate-note">{lang === 'fr'
              ? 'Probabilité par slot libre, avant retrait des cartes déjà tirées. Les garanties et le Compas Nexus peuvent modifier le tirage. Toutes les cartes sont consultables dans les pages ci-dessous.'
              : 'Probability per free slot, before removing previously drawn cards. Guarantees and the Nexus Compass may alter the draw. Every card is accessible through the pages below.'}</p>
            {pager('top')}
            <div id="booster-dossier-cards" className="booster-reward-manifest-grid">
              {rewardPage.items.map(reward => <article key={reward.id} data-dossier-card={reward.id} className="booster-reward-manifest-group">
                <div style={{ height: 112, overflow: 'hidden', display: 'grid', placeItems: 'center' }}><Artwork reward={reward} lang={lang} /></div>
                <h4>{localize(reward.name, lang)}</h4>
                <small>{kindLabels[reward.kind]?.[lang] || reward.kind} · {reward.universe}</small>
                <p>{synchronizeSignatureText(getRewardDetail(reward, lang), getRewardSignatureCodex(reward))}</p>
                {getRewardSignatureCodex(reward) && <SignatureCodexPanel codex={getRewardSignatureCodex(reward)} lang={lang} />}
                <p style={{ color: reward.rarity.color }}>{localize(reward.rarity.label, lang)} · {rateLabel(rates.get(reward.id), lang)}</p>
                {reward.kind === 'hero' && <p>{fr ? 'Tirage du personnage garanti' : 'Guaranteed character draw'} · {percentage(heroRates.get(reward.id), lang)}</p>}
                <small>{progress.owned.has(reward.id) ? (lang === 'fr' ? 'OBTENUE' : 'OWNED') : (lang === 'fr' ? 'À OBTENIR' : 'NOT OWNED')}{featuredIds.has(reward.id) ? (lang === 'fr' ? ' · SÉLECTION' : ' · FEATURED') : ''}</small>
                {armory && isPortalEquipment(reward) && <button type="button" className="btn-retro"
                  data-inspect-equipment={reward.id}
                  aria-label={(fr ? 'Comparer l’équipement' : 'Compare gear') + ' · ' + localize(reward.name, lang)}
                  onClick={event => inspect(event.currentTarget, reward.id)}>
                  {fr ? 'Comparer l’équipement' : 'Compare gear'}
                </button>}
                {compareCard && !progress.owned.has(reward.id) && <button type="button" className="btn-retro booster-compare-trigger"
                  aria-label={(fr ? 'Chances par booster' : 'Odds per booster') + ' · ' + localize(reward.name, lang)}
                  onClick={event => compare(event.currentTarget, reward)}>{fr ? 'Chances par booster' : 'Odds per booster'}</button>}
              </article>)}
            </div>
            {rewardPage.total === 0 && <p role="status">{lang === 'fr' ? 'Aucune carte ne correspond à ces filtres.' : 'No cards match these filters.'}</p>}
            {rewardPage.pageCount > 1 && pager('bottom')}
          </section>
          {outfits?.pool.length > 0 && <section ref={outfitsRef} tabIndex={-1} className="booster-dossier-outfits">
            <h3>{localize(banner.label, lang)} · {available
              ? (fr ? 'Disponible' : 'Available') : (fr ? 'Hors rotation' : 'Off rotation')}</h3>
            <button type="button" className="btn-retro" onClick={() => focusSection(overviewRef)}>
              {fr ? 'Voir l’offre et les garanties' : 'View offer and guarantees'}
            </button>
            <WardrobeBoosterBonus pool={outfits.pool} inventory={inventory} lang={lang}
              bannerId={banner.id} wardrobeIndex={wardrobeIndex} availableBannerIds={availableBannerIds}
              targetId={outfitTarget?.id} onPreviewOutfit={onPreviewOutfit} />
          </section>}
          <button type="button" className="btn-retro booster-dossier-back-to-overview" onClick={() => focusSection(overviewRef)}>{lang === 'fr' ? 'REVOIR LES GARANTIES ET LA SÉLECTION' : 'REVIEW GUARANTEES AND SELECTION'}</button>
        </div>
      </section>
    </div>
  );
  return typeof document === 'undefined' || !document.body ? content : createPortal(content, document.body);
}
