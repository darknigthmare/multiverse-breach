import React, { useMemo, useState } from 'react';
import { getWardrobeBoosterProgress } from '../game/wardrobeBoosterRewards.js';
import { outfitAlternatives } from '../game/boosterProgress.js';
import { progressLabel, progressRatio } from '../game/progressRatio.js';
import './WardrobeBoosterBonus.css';

const fold = value => String(value || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const PAGE_SIZE = 24;
function odds(count, lang) {
  return `1/${count} · ${(100 / count).toLocaleString(lang, { maximumFractionDigits: 4 })}%`;
}

export default function WardrobeBoosterBonus({
  pool, inventory = [], lang = 'fr', award = null, receipt = false,
  bannerId, wardrobeIndex, availableBannerIds, targetId, onPreviewOutfit
}) {
  const fr = lang !== 'en';
  const l = fr ? 'fr' : 'en';
  const [query, setQuery] = useState('');
  const [origin, setOrigin] = useState('all');
  const [page, setPage] = useState(0);
  const owned = useMemo(() => new Set(inventory), [inventory]);
  const progress = useMemo(() => getWardrobeBoosterProgress(pool, inventory), [pool, inventory]);
  const badges = useMemo(() => pool.reduce((count,row)=>count+Number(!!row.archiveBadge),0),[pool]);
  const trims = useMemo(() => pool.reduce((count,row)=>count+Number(!!row.inlayVersion),0),[pool]);
  const ready = useMemo(() => pool.reduce((count, row) => count + Number(!!row.fieldVersion), 0), [pool]);
  const percent = progressLabel(progressRatio(progress.unlocked, progress.total), l);
  const [showOwned, setShowOwned] = useState(!progress.remaining);
  const [expanded, setExpanded] = useState(Boolean(wardrobeIndex));
  const filtered = useMemo(() => {
    if (!expanded || receipt) return [];
    const search = fold(query.trim());
    const rows = pool.filter(row => (showOwned || !owned.has(row.id))
      && (origin === 'all' || row.origin === origin)
      && (!search || fold([row.actorName, row.universe, row.name.fr, row.name.en, row.sourceWork].join(' ')).includes(search)));
    const target = targetId ? rows.findIndex(row => row.id === targetId) : -1;
    if (target > 0) rows.unshift(...rows.splice(target, 1));
    return rows;
  }, [pool, owned, origin, showOwned, query, targetId, expanded, receipt]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageIndex = Math.min(page, pages - 1);
  if (receipt) return <aside className="wardrobe-booster" aria-label={fr ? 'Bonus de tenue obtenu' : 'Outfit bonus received'}>
    <strong>{award ? (fr ? 'Droit de tenue débloqué — bonus gratuit' : 'Outfit entitlement unlocked — free bonus')
      : (fr ? 'Bonus de tenue : aucune entrée restante dans ce booster' : 'Outfit bonus: no remaining entry in this booster')}</strong>
    <p>{fr ? 'Droits de tenue' : 'Outfit rights'} · {progress.unlocked}/{progress.total} · {percent}</p>
    {award && <><h4>{award.actorName} — {award.name[l]}</h4><p>{award.universe} · {award.origin === 'OFFICIAL'
      ? (fr ? 'variante officielle documentée' : 'documented official variant') : (fr ? 'création originale' : 'original concept')}</p>
      {(award.inlayVersion || award.archiveBadge) && <p>{fr
        ? 'Accessoires débloqués pour ce porteur. Équipe sa balise et son sillage séparément, sur la tenue de ton choix.'
        : 'Accessories unlocked for this wearer. Equip their beacon and wake separately with any outfit.'}</p>}
      {award.archiveBadge && <p>{fr?'Insigne A.R.C.A. offert, à équiper au vestiaire. Le porteur est à recruter séparément.'
        :'Bonus A.R.C.A. badge for the wardrobe. Recruit the wearer separately.'}</p>}
      {award.inlayVersion && <p>{fr?'Finition débloquée dans l’atelier du vestiaire. Le porteur est à recruter séparément.'
        :'Trim unlocked at the wardrobe workshop. Recruit the wearer separately.'}</p>}
      <p>{award.fieldVersion
        ? (fr ? 'Version de terrain prête à équiper dans le vestiaire du personnage. Le personnage reste à recruter si nécessaire.'
          : 'Equip the field version in this character’s wardrobe. Recruit the wearer first if needed.')
        : award.inlayVersion || award.archiveBadge ? (fr?'Le projet de tenue complète reste en attente.':'Full outfit artwork remains pending.')
        : fr ? 'Conservé dans le vestiaire. Graphismes à produire : non équipable. Aucun personnage, avantage ou statistique accordé.'
        : 'Saved in the wardrobe. Artwork pending: not equippable. No character, advantage or statistic granted.'}</p></>}
  </aside>;
  return <section className="wardrobe-booster" aria-label={fr ? 'Costumes dans ce booster' : 'Outfits in this booster'}>
    <h3>{fr ? 'Droits de tenue' : 'Outfit rights'} · {progress.unlocked}/{progress.total} · {percent}</h3>
    <p>{progress.remaining ? (fr
      ? 'Chaque ouverture, même gratuite, ajoute un droit de tenue inédit aux cinq cartes.'
      : 'Every opening, including free ones, adds a new outfit entitlement to the five cards.')
      : (fr ? 'Tous les droits de tenue sont débloqués. Aucun bonus ni remboursement supplémentaire.'
        : 'All outfit rights unlocked. No further bonus or extra refund.')}</p>
    {progress.remaining > 0 && <p className="wardrobe-booster__odds" data-outfit-remaining={progress.remaining}>
      {fr ? 'Chance par droit manquant' : 'Chance per missing right'} · <strong>{odds(progress.remaining, l)}</strong>
    </p>}
    {badges + trims > 0 && <p>{badges + trims} {fr
      ? 'droits pour héros incluent une balise et un sillage assortis. Les deux accessoires se portent séparément.'
      : 'hero rights include a matching beacon and wake. Both accessories can be worn separately.'}</p>}
    {badges>0 && <p>{badges} {fr?'droits avec insigne A.R.C.A. offert.':'rights with an A.R.C.A. badge.'}</p>}
    {trims>0 && <p>{trims} {fr?'droits avec finition à porter sur le sprite de base.':'rights with trim for the base sprite.'}</p>}
    <p>{ready ? (fr
      ? ready + ' variantes de terrain dans ce booster. Le droit permet de les porter une fois le personnage recruté. Les autres projets restent en attente.'
      : ready + ' field variants in this booster. Equip each unlocked version after recruiting its wearer. Other artwork is pending.')
      : trims || badges ? (fr?'Les tenues complètes attendent leur illustration.':'Full outfits await artwork.')
      : fr ? 'Graphismes en attente. Ces droits ne sont pas équipables et ne débloquent aucun personnage.'
      : 'Artwork pending. These entitlements cannot be equipped and do not unlock characters.'}</p>
    <details open={expanded} onToggle={event => {
      if (event.target === event.currentTarget) setExpanded(event.currentTarget.open);
    }}>
      <summary>{fr ? 'Tenues et porteurs' : 'Outfits and wearers'} ({pool.length})</summary>
      <div className="wardrobe-booster__filters">
        <label>{fr ? 'Rechercher' : 'Search'}<input type="search" value={query} maxLength={160}
          onChange={e => { setQuery(e.target.value); setPage(0); }}/></label>
        <label>{fr ? 'Origine' : 'Origin'}<select value={origin} onChange={e => { setOrigin(e.target.value); setPage(0); }}>
          <option value="all">{fr ? 'Toutes' : 'All'}</option><option value="OFFICIAL">{fr ? 'Officielles' : 'Official'}</option>
          <option value="ORIGINAL">{fr ? 'Créations du jeu' : 'Game originals'}</option></select></label>
        <label><input type="checkbox" checked={showOwned} onChange={e => { setShowOwned(e.target.checked); setPage(0); }}/>
          {fr ? 'Inclure les droits possédés' : 'Include owned entitlements'}</label>
      </div>
      <p aria-live="polite">{fr ? `${filtered.length} résultat${filtered.length === 1 ? '' : 's'} · les filtres ne changent pas les chances.`
        : `${filtered.length} match${filtered.length === 1 ? '' : 'es'} · filters do not alter draw odds.`}</p>
      <ul className="wardrobe-booster__list">{filtered.slice(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE).map(row => <li key={row.id} data-outfit={row.id} data-target={row.id === targetId}>
        <strong>{row.actorName} — {row.name[l]}</strong><span>{row.universe} · {row.sourceWork || (fr ? 'Création Nexus' : 'Nexus original')}</span>
        {row.archiveBadge && <span>{owned.has(row.id)?(fr?'Insigne disponible':'Badge available'):(fr?'Insigne à débloquer':'Badge locked')}</span>}
        {row.inlayVersion && <span>{owned.has(row.id)?(fr?'Finition disponible':'Trim available'):(fr?'Finition à débloquer':'Trim locked')}</span>}
        <span>{row.fieldVersion ? (owned.has(row.id)
          ? (fr ? 'Version de terrain disponible' : 'Field version available')
          : (fr ? 'Version de terrain à débloquer' : 'Field version locked'))
          : owned.has(row.id) ? (fr ? 'Débloqué, graphismes en attente' : 'Unlocked, artwork pending')
          : (fr ? 'À débloquer, graphismes en attente' : 'Locked, artwork pending')}</span>
        {!owned.has(row.id) && wardrobeIndex && <OutfitRoutes row={row} currentId={bannerId} lang={l}
          index={wardrobeIndex} available={availableBannerIds} onPreview={onPreviewOutfit} />}
      </li>)}</ul>
      {!filtered.length && <p role="status">{fr ? 'Aucune tenue pour ce filtre.' : 'No outfit matches this filter.'}</p>}
      <div className="wardrobe-booster__pages"><button type="button" disabled={!pageIndex} onClick={() => setPage(pageIndex - 1)}>{fr ? 'Précédent' : 'Previous'}</button>
        <span>{pageIndex + 1}/{pages}</span><button type="button" disabled={pageIndex + 1 >= pages} onClick={() => setPage(pageIndex + 1)}>{fr ? 'Suivant' : 'Next'}</button></div>
    </details>
  </section>;
}

function OutfitRoutes({ row, currentId, index, available, lang, onPreview }) {
  const others = outfitAlternatives(row, currentId, index, available);
  const fr = lang === 'fr';
  if (!others.length) return null;
  return <details className="wardrobe-booster__routes">
    <summary>{fr ? 'Comparer les offres' : 'Compare offers'} ({others.length + 1})</summary>
    <p>{fr ? 'Cette offre' : 'This offer'} · {odds(index.get(currentId).progress.remaining, lang)}</p>
    {others.map(({ banner, progress }) => (
      <button type="button" key={banner.id} data-outfit-route={banner.id} onClick={() => onPreview(banner.id, row.id)}>
        {banner.label[lang]} · {odds(progress.remaining, lang)}
        <span>{available.has(banner.id) ? (fr ? 'Voir le dossier' : 'View dossier')
          : (fr ? 'Hors rotation · aperçu' : 'Off rotation · preview')}</span>
      </button>
    ))}
  </details>;
}
