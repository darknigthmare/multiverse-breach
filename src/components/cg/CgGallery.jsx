import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import useModalDialog from '../collection/useModalDialog.js';
import { CG_GALLERY_CATALOG } from '../../game/cg/cgRosterCatalog';
import {
  CG_REVISION_REGISTRY,
  resolveCgVersions
} from '../../game/cg/cgRevisions';
import {
  CG_FAMILIES,
  filterCgCatalogByRegulation
} from '../../game/cg/cgSchema';
import { cgCharacterSeries, cgGalleryStart, cgSearchText, cgSlot, cgSwipeStep, hasCgArtwork, normalizeCgSearch } from '../../game/cg/cgGallerySelection';
import { progressLabel, progressRatio } from '../../game/traceProgress.js';
import { developerToolsEnabled } from '../../game/developerWorkspace.js';
import './cgGallery.css';
import './cgImmersion.css';

export const CG_FAVORITES_STORAGE_KEY = 'multiverse-breach-cg-gallery-favorites-v1';

const FAMILY_LABELS = Object.freeze({
  Canon: { fr: 'CANON', en: 'CANON' },
  Nexus: { fr: 'NEXUS', en: 'NEXUS' },
  'Fan Art': { fr: 'FAN ART', en: 'FAN ART' },
  'What If': { fr: 'WHAT IF', en: 'WHAT IF' }
});

const TYPE_LABELS = Object.freeze({
  characterSolo: { fr: 'Personnage seul', en: 'Character solo' },
  weaponSolo: { fr: 'Arme / objet', en: 'Weapon / item' },
  decorSolo: { fr: 'Décor', en: 'Environment' },
  coherentScene: { fr: 'Scène narrative', en: 'Narrative scene' },
  actionScene: { fr: 'Scène d’action', en: 'Action scene' },
  introPose: { fr: 'Pose d’arrivée', en: 'Intro pose' },
  victoryPose: { fr: 'Pose de victoire', en: 'Victory pose' },
  defeatPose: { fr: 'Pose de repli', en: 'Defeat pose' },
  beachFamily: { fr: 'Plage familiale', en: 'Family beach' },
  maidService: { fr: 'Tenue de service', en: 'Service outfit' },
  affection: { fr: 'Affection amicale', en: 'Friendly affection' },
  goofy: { fr: 'Gag fidèle', en: 'Faithful gag' },
  alignmentSwap: { fr: 'Alignement inversé', en: 'Alignment swap' },
  genderSwap: { fr: 'Genre inversé', en: 'Gender swap' },
  iconicOutfitSwap: { fr: 'Tenue iconique inversée', en: 'Iconic outfit swap' },
  zombieVersion: { fr: 'Infection / corruption', en: 'Infection / corruption' },
  futureExperienced: { fr: 'Futur expérimenté', en: 'Experienced future' },
  firstStep: { fr: 'Premiers pas', en: 'First step' }
});

const RARITY_LABELS = Object.freeze({
  stable: { fr: 'Stable', en: 'Stable' },
  rare: { fr: 'Rare', en: 'Rare' },
  epic: { fr: 'Épique', en: 'Epic' },
  anomaly: { fr: 'Anomalie', en: 'Anomaly' }
});

const getText = (value, lang, fallback = '') => {
  if (typeof value === 'string') return value;
  return value?.[lang] || value?.fr || value?.en || fallback;
};

// A few delivered titles already include the character prefix in the subtitle.
const galleryTitle = (entry, lang) => getText(entry.title, lang, getText(entry.characterName, lang, entry.characterId))
  .replace(/^(.+?) — \1 — /u, '$1 — ');

const uniqueOptions = (entries, key, labelKey, lang) => Array.from(
  new Map(entries.map((entry) => [entry[key], getText(entry[labelKey], lang, entry[key])])).entries()
).map(([value, label]) => ({ value, label }))
  .sort((left, right) => left.label.localeCompare(right.label, lang));

const loadFavoriteIds = () => {
  if (typeof window === 'undefined') return new Set();
  try {
    const stored = JSON.parse(window.localStorage.getItem(CG_FAVORITES_STORAGE_KEY) || '[]');
    return new Set(Array.isArray(stored) ? stored.map(String) : []);
  } catch {
    return new Set();
  }
};

const isExternalReference = (reference) => /^https?:\/\//i.test(reference);
const clampZoom = (value) => Math.min(3, Math.max(1, Number(value) || 1));
const EMPTY_LIST = Object.freeze([]);
const PANEL_ID = 'cg-gallery-family-panel';
const getFamilyTabId = (family) => `cg-gallery-family-${family.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
const getImageAlt = (entry, title, locale) => {
  if (entry.rightsClass === 'project-original') {
    return locale === 'fr'
      ? `${title}, création originale du projet avec OpenAI`
      : `${title}, original OpenAI project creation`;
  }
  return locale === 'fr'
    ? `${title}, fan-art OpenAI original non officiel`
    : `${title}, original unofficial OpenAI fan art`;
};

export default function CgGallery({
  lang = 'fr',
  entries = CG_GALLERY_CATALOG,
  revisionRegistry = CG_REVISION_REGISTRY,
  unlockedHeroes = EMPTY_LIST,
  hiddenUniverses = EMPTY_LIST,
  disabledHeroIds = EMPTY_LIST,
  initialArtworkId,
  onClose
}) {
  const developerWorkspace = developerToolsEnabled(import.meta.env.DEV, globalThis.location?.search);
  const locale = lang === 'en' ? 'en' : 'fr';
  const fullCatalog = useMemo(() => (Array.isArray(entries) ? entries : []), [entries]);
  const catalog = useMemo(() => filterCgCatalogByRegulation(fullCatalog, {
    hiddenUniverses,
    disabledHeroes: disabledHeroIds
  }), [disabledHeroIds, fullCatalog, hiddenUniverses]);
  const closeLightboxRef = useRef(null);
  const familyTabRefs = useRef(new Map());
  const lightboxRef = useRef(null);
  const activeThumbnailRef = useRef(null);
  const swipe = useRef(null);
  const [seriesOrigin, setSeriesOrigin] = useState(null);
  const [query, setQuery] = useState('');
  const [characterFilter, setCharacterFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [rarityFilter, setRarityFilter] = useState('all');
  const [publishedAtFilter, setPublishedAtFilter] = useState('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState(loadFavoriteIds);
  const [selectedCgId, setSelectedCgId] = useState(null);
  const [fullscreenMessage, setFullscreenMessage] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [artOnly, setArtOnly] = useState(false);
  const [zoom, setZoom] = useState(1);
  const nativeSize = zoom === null;
  const [selectedRevisionId, setSelectedRevisionId] = useState(null);
  const [comparisonMode, setComparisonMode] = useState(null);

  const progression = useMemo(() => ({
    unlockedHeroes: Array.isArray(unlockedHeroes) ? unlockedHeroes : []
  }), [unlockedHeroes]);

  const galleryEntries = useMemo(() => catalog.map((entry) => {
    const versions = resolveCgVersions(entry, progression, revisionRegistry);
    return {
      definition: entry,
      publishedAt: revisionRegistry[entry.id]?.at(-1)?.publishedAt || entry.publishedAt,
      unlocked: versions.length > 0,
      media: versions[0] || null,
      versions,
      searchText: cgSearchText(entry, TYPE_LABELS[entry.type])
    };
  }), [catalog, progression, revisionRegistry]);

  const [start] = useState(() => cgGalleryStart(galleryEntries, initialArtworkId));
  const [activeFamily, setActiveFamily] = useState(start.family);
  const [universeFilter, setUniverseFilter] = useState(start.universe);
  const [availability, setAvailability] = useState(start.availability);
  const [previewCgId, setPreviewCgId] = useState(start.preview);

  const universeOptions = useMemo(
    () => uniqueOptions(catalog, 'universeKey', 'universeName', locale),
    [catalog, locale]
  );
  const characterOptions = useMemo(
    () => uniqueOptions(catalog.filter(entry => universeFilter === 'all' || entry.universeKey === universeFilter), 'characterId', 'characterName', locale),
    [catalog, locale, universeFilter]
  );
  const typeOptions = useMemo(() => Array.from(new Set(catalog.map((entry) => entry.type)))
    .map((value) => ({ value, label: getText(TYPE_LABELS[value], locale, value) })), [catalog, locale]);
  const rarityOptions = useMemo(() => Array.from(new Set(catalog.map((entry) => entry.rarity)))
    .map((value) => ({ value, label: getText(RARITY_LABELS[value], locale, value) })), [catalog, locale]);
  const publishedAtOptions = useMemo(() => Array.from(new Set(galleryEntries.map((entry) => entry.publishedAt)))
    .sort((left, right) => right.localeCompare(left)), [galleryEntries]);

  const searchTerms = useMemo(() => normalizeCgSearch(query).split(' ').filter(Boolean), [query]);
  const matchingEntries = useMemo(() => galleryEntries.filter(({ definition, publishedAt, unlocked, versions, searchText }) => {
    if (availability === 'unlocked' && !unlocked) return false;
    if (availability === 'locked' && unlocked) return false;
    if (availability === 'variants' && versions.length < 2) return false;
    if (!searchTerms.every(term => searchText.includes(term))) return false;
    if (universeFilter !== 'all' && definition.universeKey !== universeFilter) return false;
    if (characterFilter !== 'all' && definition.characterId !== characterFilter) return false;
    if (typeFilter !== 'all' && definition.type !== typeFilter) return false;
    if (rarityFilter !== 'all' && definition.rarity !== rarityFilter) return false;
    if (publishedAtFilter !== 'all' && publishedAt !== publishedAtFilter) return false;
    if (favoritesOnly && !favoriteIds.has(definition.id)) return false;
    return true;
  }), [
    availability,
    searchTerms,
    characterFilter,
    favoriteIds,
    favoritesOnly,
    galleryEntries,
    publishedAtFilter,
    rarityFilter,
    typeFilter,
    universeFilter
  ]);

  const byFamily = useMemo(() => Object.fromEntries(CG_FAMILIES.map(family => [
    family, matchingEntries.filter(record => record.definition.family === family)
  ])), [matchingEntries]);
  const filteredEntries = byFamily[activeFamily];
  const viewableEntries = useMemo(() => filteredEntries.filter(hasCgArtwork), [filteredEntries]);
  const previewRecord = viewableEntries.find(record => record.definition.id === previewCgId)
    || viewableEntries[0]
    || filteredEntries[0] || null;
  const previewSeries = useMemo(() => hasCgArtwork(previewRecord)
    ? cgCharacterSeries(galleryEntries, previewRecord.definition) : [], [galleryEntries, previewRecord]);

  const selectedRecord = selectedCgId
    ? galleryEntries.find(({ definition }) => definition.id === selectedCgId) || null
    : null;
  const selectedCg = selectedRecord?.definition || null;
  const series = useMemo(() => cgCharacterSeries(galleryEntries, selectedCg), [galleryEntries, selectedCg]);
  const filmstrip = seriesOrigin ? series : viewableEntries;
  const filmIndex = filmstrip.findIndex(record => record.definition.id === selectedCgId);
  const canStep = filmstrip.length > (filmIndex < 0 ? 0 : 1);
  const canSwipe = canStep && zoom === 1 && !comparisonMode;
  const selectedVersions = selectedRecord?.versions || EMPTY_LIST;
  const currentVersion = selectedVersions[0] || null;
  const selectedVersion = selectedVersions.find(({ revisionId }) => revisionId === selectedRevisionId) || currentVersion;
  const selectedMedia = selectedVersion;
  const previousComparisonVersion = selectedVersion && !selectedVersion.isCurrent
    ? selectedVersion
    : selectedVersions[1] || null;
  const baseComparisonRecord = selectedCg?.type === 'characterSolo'
    ? null
    : series.find(({ definition }) => definition.type === 'characterSolo') || null;
  const baseComparisonCg = baseComparisonRecord?.definition || null;
  const baseComparisonMedia = baseComparisonRecord?.media || null;
  const compareWithPrevious = comparisonMode === 'previous' && Boolean(previousComparisonVersion);
  const compareWithBase = comparisonMode === 'base' && Boolean(baseComparisonMedia?.imagePath);
  const comparisonLeftMedia = compareWithPrevious ? currentVersion : baseComparisonMedia;
  const comparisonLeftCg = compareWithPrevious ? selectedCg : baseComparisonCg;
  const comparisonRightMedia = compareWithPrevious ? previousComparisonVersion : selectedMedia;
  const versionLabel = (version) => version?.isCurrent
    ? (locale === 'fr' ? 'Version actuelle' : 'Current version')
    : (locale === 'fr' ? 'Variante antérieure' : 'Previous variant');
  const unlockedCount = galleryEntries.filter((entry) => entry.unlocked).length;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // An absent DLC is not a request to forget its favourites. Keep the stable
    // IDs so reinstalling a pack restores the player's choices.
    const serializableIds = [...favoriteIds];
    try {
      window.localStorage.setItem(CG_FAVORITES_STORAGE_KEY, JSON.stringify(serializableIds));
    } catch {
      // Storage can be unavailable in private/restricted browser contexts.
    }
  }, [favoriteIds]);

  useEffect(() => {
    if (selectedCgId && !selectedMedia?.imagePath) {
      setSelectedCgId(null);
      setSeriesOrigin(null);
      setArtOnly(false);
    }
  }, [selectedCgId, selectedMedia?.imagePath]);

  useEffect(() => {
    if (activeThumbnailRef.current?.parentElement?.contains(document.activeElement)) {
      activeThumbnailRef.current.focus({ preventScroll: true });
    }
    activeThumbnailRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [selectedCgId, seriesOrigin, artOnly]);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const syncFullscreen = () => setIsFullscreen(Boolean(lightboxRef.current)
      && document.fullscreenElement === lightboxRef.current);
    syncFullscreen();
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, [selectedCgId]);

  useModalDialog({
    open: Boolean(selectedCg && selectedMedia?.imagePath),
    overlayRef: lightboxRef, dialogRef: lightboxRef, initialFocusRef: closeLightboxRef,
    onClose: () => closeLightbox(),
    onKeyDown: event => {
      if (event.ctrlKey || event.metaKey || event.altKey
        || event.target?.closest?.('input, select, textarea, [contenteditable="true"]')) return;
      // Keep native scrolling when zoomed and inside the open record.
      if (zoom === 1 && !event.target?.closest?.('.cg-lightbox__details')
        && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault();
        stepIllustration(event.key === 'ArrowLeft' ? -1 : 1);
      }
      if (event.key === '1') {
        event.preventDefault();
        setZoom(nativeSize ? 1 : null);
      }
      if (!nativeSize && (event.key === '+' || event.key === '=')) {
        event.preventDefault();
        setZoom((current) => clampZoom(current + 0.25));
      }
      if (!nativeSize && event.key === '-') {
        event.preventDefault();
        setZoom((current) => clampZoom(current - 0.25));
      }
      if (event.key === '0') {
        event.preventDefault();
        setZoom(1);
      }
    }
  });

  const toggleFavorite = (cgId) => {
    setFavoriteIds((current) => {
      const next = new Set(current);
      if (next.has(cgId)) next.delete(cgId);
      else next.add(cgId);
      return next;
    });
  };

  const openLightbox = (record) => {
    if (!hasCgArtwork(record)) return;
    swipe.current = null;
    if (!seriesOrigin) setPreviewCgId(record.definition.id);
    setZoom(1);
    setSelectedRevisionId(null);
    setComparisonMode(null);
    setFullscreenMessage('');
    setSelectedCgId(record.definition.id);
  };

  const stepIllustration = delta => {
    if (!canStep) return;
    const index = filmIndex < 0 ? (delta > 0 ? 0 : filmstrip.length - 1)
      : (filmIndex + delta + filmstrip.length) % filmstrip.length;
    openLightbox(filmstrip[index]);
  };

  const toggleSeries = () => {
    if (seriesOrigin) {
      openLightbox(viewableEntries.find(record => record.definition.id === seriesOrigin) || viewableEntries[0]);
      setSeriesOrigin(null);
    } else {
      setSeriesOrigin(selectedCgId);
    }
  };

  const handleFamilyKeyDown = (event, family) => {
    const currentIndex = CG_FAMILIES.indexOf(family);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % CG_FAMILIES.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + CG_FAMILIES.length) % CG_FAMILIES.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = CG_FAMILIES.length - 1;
    else return;

    event.preventDefault();
    const nextFamily = CG_FAMILIES[nextIndex];
    setActiveFamily(nextFamily);
    familyTabRefs.current.get(nextFamily)?.focus();
  };

  const closeLightbox = () => {
    swipe.current = null;
    if (typeof document !== 'undefined' && document.fullscreenElement === lightboxRef.current) {
      void Promise.resolve(document.exitFullscreen?.()).catch(() => {});
    }
    setSelectedCgId(null);
    setSeriesOrigin(null);
    setArtOnly(false);
    setZoom(1);
    setSelectedRevisionId(null);
    setComparisonMode(null);
  };

  const toggleFullscreen = async () => {
    if (typeof document === 'undefined' || !lightboxRef.current) return;
    const viewer = lightboxRef.current;
    try {
      if (document.fullscreenElement === viewer) await document.exitFullscreen?.();
      else if (viewer.requestFullscreen) await viewer.requestFullscreen();
      else throw new Error('fullscreen-unavailable');
      if (lightboxRef.current !== viewer) return;
      setIsFullscreen(document.fullscreenElement === viewer);
      setFullscreenMessage('');
    } catch {
      if (lightboxRef.current !== viewer) return;
      setFullscreenMessage(locale === 'fr' ? 'Le plein écran système est indisponible. La visionneuse reste ouverte sur toute la fenêtre.' : 'System fullscreen is unavailable. The viewer still fills the window.');
    }
  };

  const resetFilters = () => {
    setQuery('');
    setAvailability('all');
    setUniverseFilter('all');
    setCharacterFilter('all');
    setTypeFilter('all');
    setRarityFilter('all');
    setPublishedAtFilter('all');
    setFavoritesOnly(false);
  };

  return (
    <section className="cg-gallery cg-gallery-immersive" aria-labelledby="cg-gallery-title">
      <header className="cg-gallery__header">
        <div>
          <span className="cg-gallery__eyebrow">A.R.C.A. / CG ARCHIVE</span>
          <h1 id="cg-gallery-title">{locale === 'fr' ? 'Galerie CG' : 'CG Gallery'}</h1>
          <details className="cg-gallery__about"><summary>{locale === 'fr' ? 'À propos des illustrations' : 'About the illustrations'}</summary><p>
            {locale === 'fr'
              ? 'Illustrations originales du projet créées avec OpenAI. Les fan-arts sont non officiels et ne reproduisent aucun visuel éditeur.'
              : 'Original project illustrations created with OpenAI. Fan art is unofficial and does not reproduce publisher artwork.'}
          </p></details>
        </div>
        <div className="cg-gallery__header-actions">
          <span>{unlockedCount}/{catalog.length} {locale === 'fr' ? 'déverrouillées' : 'unlocked'} · {progressLabel(progressRatio(unlockedCount, catalog.length), locale)}</span>
          {onClose ? (
            <button type="button" className="cg-gallery__secondary-button" onClick={onClose}>
              {locale === 'fr' ? 'FERMER' : 'CLOSE'}
            </button>
          ) : null}
        </div>
      </header>

      <nav className="cg-gallery__tabs" role="tablist" aria-label={locale === 'fr' ? 'Familles de CG' : 'CG families'}>
        {CG_FAMILIES.map((family) => (
          <button
            key={family}
            type="button"
            role="tab"
            id={getFamilyTabId(family)}
            aria-controls={PANEL_ID}
            aria-selected={activeFamily === family}
            tabIndex={activeFamily === family ? 0 : -1}
            className={activeFamily === family ? 'is-active' : ''}
            onClick={() => setActiveFamily(family)}
            onKeyDown={(event) => handleFamilyKeyDown(event, family)}
            ref={(node) => {
              if (node) familyTabRefs.current.set(family, node);
              else familyTabRefs.current.delete(family);
            }}
          >
            {getText(FAMILY_LABELS[family], locale, family)}
            <small>{byFamily[family].filter(hasCgArtwork).length} / {byFamily[family].length}</small>
          </button>
        ))}
      </nav>

      <details className="cg-gallery__filter-drawer"><summary>
        {locale === 'fr' ? 'Filtres' : 'Filters'} · {filteredEntries.length} illustrations
        {universeFilter !== 'all' && <> · {universeOptions.find(option => option.value === universeFilter)?.label}</>}
        {availability === 'unlocked' && <> · {locale === 'fr' ? 'Obtenues' : 'Unlocked'}</>}
      </summary>
      <div className="cg-gallery__filters" aria-label={locale === 'fr' ? 'Filtres de galerie' : 'Gallery filters'}>
        <label className="cg-gallery__search">
          <span>{locale === 'fr' ? 'RECHERCHE' : 'SEARCH'}</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)}
            placeholder={locale === 'fr' ? 'Nom, titre, univers, CG…' : 'Name, title, universe, CG…'} />
        </label>
        <label>
          <span>{locale === 'fr' ? 'ACCÈS' : 'ACCESS'}</span>
          <select value={availability} onChange={event => setAvailability(event.target.value)}>
            <option value="all">{locale === 'fr' ? 'Tout' : 'All'}</option>
            <option value="unlocked">{locale === 'fr' ? 'Déverrouillées' : 'Unlocked'}</option>
            <option value="locked">{locale === 'fr' ? 'Verrouillées' : 'Locked'}</option>
            <option value="variants">{locale === 'fr' ? 'Avec variantes antérieures' : 'With previous variants'}</option>
          </select>
        </label>
        <label>
          <span>{locale === 'fr' ? 'UNIVERS' : 'UNIVERSE'}</span>
          <select value={universeFilter} onChange={(event) => {
            setUniverseFilter(event.target.value);
            setCharacterFilter('all');
          }}>
            <option value="all">{locale === 'fr' ? 'Tous' : 'All'}</option>
            {universeOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label>
          <span>{locale === 'fr' ? 'PERSONNAGE' : 'CHARACTER'}</span>
          <select value={characterFilter} onChange={(event) => setCharacterFilter(event.target.value)}>
            <option value="all">{locale === 'fr' ? 'Tous' : 'All'}</option>
            {characterOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label>
          <span>TYPE</span>
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
            <option value="all">{locale === 'fr' ? 'Tous' : 'All'}</option>
            {typeOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label>
          <span>{locale === 'fr' ? 'RARETÉ' : 'RARITY'}</span>
          <select value={rarityFilter} onChange={(event) => setRarityFilter(event.target.value)}>
            <option value="all">{locale === 'fr' ? 'Toutes' : 'All'}</option>
            {rarityOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label>
          <span>DATE</span>
          <select value={publishedAtFilter} onChange={(event) => setPublishedAtFilter(event.target.value)}>
            <option value="all">{locale === 'fr' ? 'Toutes' : 'All'}</option>
            {publishedAtOptions.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label className="cg-gallery__favorite-filter">
          <input
            type="checkbox"
            checked={favoritesOnly}
            onChange={(event) => setFavoritesOnly(event.target.checked)}
          />
          <span>{locale === 'fr' ? 'FAVORIS' : 'FAVORITES'}</span>
        </label>
        <button type="button" className="cg-gallery__reset" onClick={resetFilters}>
          {locale === 'fr' ? 'RÉINITIALISER' : 'RESET'}
        </button>
      </div>
      </details>

      <div className="cg-gallery__result-heading" aria-live="polite">
        <strong>{getText(FAMILY_LABELS[activeFamily], locale, activeFamily)}</strong>
        {previewSeries.length > 1 && <button type="button" className="cg-gallery__series"
          aria-label={`${locale === 'fr' ? 'Voir la série' : 'View series'} · ${getText(previewRecord.definition.characterName, locale)} · ${previewSeries.length}`}
          onClick={() => {
            openLightbox(previewRecord);
            setSeriesOrigin(previewRecord.definition.id);
          }}>
          {locale === 'fr' ? 'Série' : 'Series'} · {previewSeries.length}
        </button>}
        <span>{viewableEntries.length}/{filteredEntries.length} {locale === 'fr' ? 'accessibles' : 'available'}</span>
      </div>

      <div className="cg-gallery__stage">
        {hasCgArtwork(previewRecord) ? <button type="button" className="cg-gallery__stage-open" onClick={() => openLightbox(previewRecord)} aria-label={`${locale === 'fr' ? 'Agrandir' : 'Enlarge'} ${galleryTitle(previewRecord.definition, locale)}`}>
          <img src={previewRecord.media.imagePath} alt={getImageAlt(previewRecord.definition, galleryTitle(previewRecord.definition, locale), locale)} decoding="async" draggable="false" />
          <span>
            <strong>{galleryTitle(previewRecord.definition, locale)}</strong>
            <small>{cgSlot(previewRecord.definition.type)} · {getText(previewRecord.definition.universeName, locale)}</small>
          </span>
          <b>{locale === 'fr' ? 'Agrandir' : 'Enlarge'} ↗</b>
        </button> : <div className="cg-gallery__stage-empty" role="status">
          {filteredEntries.length ? <>
            <strong>{locale === 'fr' ? 'Archives de la Trame' : 'Thread archives'}</strong>
            <p>{locale === 'fr' ? 'Déverrouille les héros de cette sélection pour révéler leurs illustrations.' : 'Unlock the heroes in this selection to reveal their illustrations.'}</p>
          </> : <>
            <strong>{locale === 'fr' ? 'Aucune CG publiée dans cette vue.' : 'No CG published in this view.'}</strong>
            {matchingEntries.length ? <button type="button" className="cg-gallery__reset" onClick={() => setActiveFamily(matchingEntries[0].definition.family)}>
              {locale === 'fr' ? 'Voir les résultats dans' : 'Show results in'} {matchingEntries[0].definition.family}
            </button> : <button type="button" className="cg-gallery__reset" onClick={resetFilters}>
              {locale === 'fr' ? 'Réinitialiser les filtres' : 'Reset filters'}
            </button>}
          </>}
        </div>}
      </div>

      <div
        id={PANEL_ID}
        className="cg-gallery__grid"
        role="tabpanel"
        aria-labelledby={getFamilyTabId(activeFamily)}
      >
        {filteredEntries.map((record) => {
          const entry = record.definition;
          const favorite = favoriteIds.has(entry.id);
          const characterName = getText(entry.characterName, locale, entry.characterId);
          const title = galleryTitle(entry, locale);
          return (
            <article
              key={entry.id}
              className={`cg-gallery-card ${record.unlocked ? 'is-unlocked' : 'is-locked'} ${previewRecord?.definition.id === entry.id ? 'is-previewed' : ''}`}
              data-cg-family={entry.family}
              data-cg-type={entry.type}
              data-cg-character={entry.characterId}
              data-cg-unlocked={record.unlocked ? 'true' : 'false'}
            >
              <button
                type="button"
                className="cg-gallery-card__open"
                disabled={!record.unlocked}
                onClick={() => setPreviewCgId(entry.id)}
                aria-pressed={previewRecord?.definition.id === entry.id}
                aria-label={record.unlocked
                  ? `${locale === 'fr' ? 'Afficher' : 'Preview'} ${title}`
                  : `${title}, ${locale === 'fr' ? 'verrouillé' : 'locked'}`}
              >
                <span className="cg-gallery-card__media">
                  {record.media?.thumbnailPath ? (
                    <img
                      src={record.media.thumbnailPath}
                      alt={getImageAlt(entry, title, locale)}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  ) : (
                    <span className="cg-gallery-card__lock" aria-hidden="true">
                      <b>◇</b>
                      <small>{locale === 'fr' ? 'HÉROS REQUIS' : 'HERO REQUIRED'}</small>
                    </span>
                  )}
                </span>
                <span className="cg-gallery-card__copy">
                  <small>{getText(entry.universeName, locale, entry.universeKey)}</small>
                  <strong>{characterName}</strong>
                  <span>{getText(TYPE_LABELS[entry.type], locale, entry.type)} / {getText(RARITY_LABELS[entry.rarity], locale, entry.rarity)}</span>
                  {record.versions.length > 1 ? (
                    <span className="cg-gallery-card__version-note">
                      {record.versions.length - 1} {locale === 'fr' ? 'variante(s) antérieure(s)' : 'previous variant(s)'}
                    </span>
                  ) : null}
                </span>
              </button>
              <button
                type="button"
                className={`cg-gallery-card__favorite ${favorite ? 'is-favorite' : ''}`}
                aria-pressed={favorite}
                aria-label={favorite
                  ? (locale === 'fr' ? `Retirer ${title} des favoris` : `Remove ${title} from favorites`)
                  : (locale === 'fr' ? `Ajouter ${title} aux favoris` : `Add ${title} to favorites`)}
                onClick={() => toggleFavorite(entry.id)}
              >
                {favorite ? '★' : '☆'}
              </button>
              {!record.unlocked ? (
                <p className="cg-gallery-card__unlock-note">
                  {locale === 'fr' ? 'Déverrouiller le héros dans la progression.' : 'Unlock the hero through progression.'}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>

      {selectedCg && selectedMedia?.imagePath ? createPortal(
        <div
          ref={lightboxRef}
          className="cg-lightbox"
          role="dialog"
          tabIndex={-1}
          aria-modal="true"
          aria-labelledby="cg-lightbox-title"
          onMouseDown={(event) => event.target === event.currentTarget && closeLightbox()}
        >
          <section className={`cg-lightbox__panel${artOnly ? ' is-art-only' : ''}`}>
            <header className="cg-lightbox__toolbar">
              <div>
                <span>{getText(selectedCg.universeName, locale, selectedCg.universeKey)} · {selectedCg.family} · <b className="cg-lightbox__position">
                  {cgSlot(selectedCg.type)}{seriesOrigin && filmIndex >= 0 && <> · {filmIndex + 1} / {filmstrip.length}</>}
                </b></span>
                <strong id="cg-lightbox-title" aria-live="polite">{galleryTitle(selectedCg, locale)}</strong>
              </div>
              <div className="cg-lightbox__controls">
                {series.length > 1 && (
                  <button type="button" className="cg-lightbox__series" aria-pressed={Boolean(seriesOrigin)} onClick={toggleSeries}>
                    {seriesOrigin
                      ? (locale === 'fr' ? 'RETOUR À LA SÉLECTION' : 'BACK TO SELECTION')
                      : `${locale === 'fr' ? 'SÉRIE DU PERSONNAGE' : 'CHARACTER SERIES'} · ${series.length}`}
                  </button>
                )}
                {selectedVersions.length > 1 ? (
                  <>
                    <label className="cg-lightbox__version-select">
                      <span>Version</span>
                      <select
                        value={selectedVersion.revisionId}
                        onChange={(event) => {
                          setSelectedRevisionId(event.target.value);
                          setComparisonMode(null);
                          setZoom(1);
                        }}
                      >
                        {selectedVersions.map((version, index) => (
                          <option key={version.revisionId} value={version.revisionId}>
                            {versionLabel(version)}{!version.isCurrent && selectedVersions.length > 2 ? ` ${index}` : ''} — {version.publishedAt}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button
                      type="button"
                      aria-pressed={compareWithPrevious}
                      onClick={() => setComparisonMode((current) => current === 'previous' ? null : 'previous')}
                    >
                      {compareWithPrevious
                        ? (locale === 'fr' ? 'VERSION SEULE' : 'VERSION ONLY')
                        : (locale === 'fr' ? 'COMPARER À LA VARIANTE ANTÉRIEURE' : 'COMPARE TO PREVIOUS VARIANT')}
                    </button>
                  </>
                ) : null}
                {baseComparisonMedia?.imagePath ? (
                  <button
                    type="button"
                    aria-pressed={compareWithBase}
                    onClick={() => setComparisonMode((current) => current === 'base' ? null : 'base')}
                  >
                    {compareWithBase
                      ? (locale === 'fr' ? 'VARIANTE SEULE' : 'VARIANT ONLY')
                      : (locale === 'fr' ? 'COMPARER À CG01' : 'COMPARE TO CG01')}
                  </button>
                ) : null}
                <button type="button" onClick={() => setZoom((current) => clampZoom(current - 0.25))} disabled={nativeSize || zoom <= 1} aria-label={locale === 'fr' ? 'Réduire le zoom' : 'Zoom out'}>−</button>
                <button type="button" onClick={() => setZoom(1)} aria-keyshortcuts="0" aria-label={locale === 'fr' ? 'Réinitialiser le zoom' : 'Reset zoom'}>
                  {nativeSize ? (locale === 'fr' ? 'Ajuster' : 'Fit') : `${Math.round(zoom * 100)}%`}
                </button>
                <button type="button" onClick={() => setZoom((current) => clampZoom(current + 0.25))} disabled={nativeSize || zoom >= 3} aria-label={locale === 'fr' ? 'Augmenter le zoom' : 'Zoom in'}>+</button>
                <button type="button" onClick={() => setZoom(nativeSize ? 1 : null)} aria-pressed={nativeSize}
                  aria-label={locale === 'fr' ? 'Taille réelle 1:1' : 'Actual size 1:1'} aria-keyshortcuts="1">1:1</button>
                <button type="button" onClick={toggleFullscreen} aria-pressed={isFullscreen} data-cg-fullscreen>
                  {isFullscreen
                    ? (locale === 'fr' ? 'QUITTER LE PLEIN ÉCRAN' : 'EXIT FULLSCREEN')
                    : (locale === 'fr' ? 'PLEIN ÉCRAN' : 'FULLSCREEN')}
                </button>
                <button ref={closeLightboxRef} type="button" onClick={closeLightbox}>{locale === 'fr' ? 'FERMER' : 'CLOSE'}</button>
              </div>
            </header>
            {fullscreenMessage && <p className="cg-fullscreen-message" role="status">{fullscreenMessage}</p>}

            <div className="cg-lightbox__layout">
              <div className={`cg-lightbox__viewport ${compareWithBase || compareWithPrevious ? 'is-comparing' : ''}${nativeSize ? ' is-native' : ''}`}
                data-swipe={canSwipe}
                onPointerDown={event => {
                  swipe.current = canSwipe && event.isPrimary && event.pointerType === 'touch'
                    ? { pointerId: event.pointerId, clientX: event.clientX, clientY: event.clientY } : null;
                }}
                onPointerCancel={() => { swipe.current = null; }}
                onPointerUp={event => {
                  const step = cgSwipeStep(swipe.current, event);
                  swipe.current = null;
                  if (canSwipe && step) stepIllustration(step);
                }}
                tabIndex={0} role="region" aria-label={locale === 'fr' ? 'Illustration agrandie, zone défilante' : 'Enlarged artwork, scrollable area'}
                aria-keyshortcuts="+ - 0 1">
                {(compareWithBase || compareWithPrevious) && comparisonLeftMedia?.imagePath ? (
                  <div className="cg-lightbox__comparison">
                    <figure tabIndex={0} role="region" aria-label={compareWithPrevious ? versionLabel(currentVersion) : 'CG01 / BASE'}>
                      <img
                        src={comparisonLeftMedia.imagePath}
                        alt={getImageAlt(comparisonLeftCg, `${galleryTitle(comparisonLeftCg, locale)}${compareWithPrevious ? `, ${versionLabel(currentVersion)}` : ''}`, locale)}
                        style={{ '--cg-lightbox-zoom': zoom }}
                        decoding="async"
                        draggable="false"
                      />
                      <figcaption>{compareWithPrevious ? versionLabel(currentVersion) : 'CG01 / BASE'}</figcaption>
                    </figure>
                    <figure tabIndex={0} role="region" aria-label={compareWithPrevious ? versionLabel(previousComparisonVersion) : getText(TYPE_LABELS[selectedCg.type], locale, selectedCg.type)}>
                      <img
                        src={comparisonRightMedia.imagePath}
                        alt={getImageAlt(selectedCg, `${galleryTitle(selectedCg, locale)}, ${versionLabel(comparisonRightMedia)}`, locale)}
                        style={{ '--cg-lightbox-zoom': zoom }}
                        decoding="async"
                        draggable="false"
                      />
                      <figcaption>{compareWithPrevious
                        ? `${versionLabel(previousComparisonVersion)} — ${previousComparisonVersion.publishedAt}`
                        : getText(TYPE_LABELS[selectedCg.type], locale, selectedCg.type)}</figcaption>
                    </figure>
                  </div>
                ) : (
                  <img
                    src={selectedMedia.imagePath}
                    alt={getImageAlt(selectedCg, `${galleryTitle(selectedCg, locale)}${selectedVersions.length > 1 ? `, ${versionLabel(selectedVersion)}` : ''}`, locale)}
                    style={{ '--cg-lightbox-zoom': zoom }}
                    decoding="async"
                    draggable="false"
                  />
                )}
              </div>

              <button type="button" className="cg-lightbox__art-only" aria-pressed={artOnly}
                aria-label={locale === 'fr' ? 'Illustration seule' : 'Artwork only'}
                title={artOnly ? (locale === 'fr' ? 'Afficher les commandes' : 'Show controls') : (locale === 'fr' ? 'Masquer les commandes' : 'Hide controls')}
                onClick={() => setArtOnly(current => !current)}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={artOnly ? 'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6' : 'M3 9V3h6m12 6V3h-6M3 15v6h6m12-6v6h-6'} />
                </svg>
              </button>
              <details className="cg-lightbox__details"><summary title={locale === 'fr' ? 'Dossier, crédits et sources' : 'Record, credits and sources'}>
                <span className="cg-lightbox__details-label">{locale === 'fr' ? 'Dossier, crédits et sources' : 'Record, credits and sources'}</span>
                <span className="cg-lightbox__details-icon" aria-hidden="true">i</span>
              </summary>
                <div className="cg-lightbox__details-content">
                <div className="cg-lightbox__badges">
                  <span>{selectedCg.family}</span>
                  <span>{getText(TYPE_LABELS[selectedCg.type], locale, selectedCg.type)}</span>
                  <span>{getText(RARITY_LABELS[selectedCg.rarity], locale, selectedCg.rarity)}</span>
                  <span>{selectedCg.contentRating}</span>
                  {selectedVersions.length > 1 ? <span>{versionLabel(selectedVersion)}</span> : null}
                </div>
                <p className="cg-lightbox__notice">
                  {selectedCg.rightsClass === 'project-original'
                    ? (locale === 'fr' ? 'Création originale du projet.' : 'Original project creation.')
                    : (locale === 'fr' ? 'Fan-art original non officiel. Cette illustration n’est pas un visuel éditeur.' : 'Original unofficial fan art. This illustration is not publisher artwork.')}
                </p>
                {developerWorkspace && <section>
                  <h2>{locale === 'fr' ? 'Résumé du prompt' : 'Prompt summary'}</h2>
                  <p>{getText(selectedVersion.promptSummary, locale)}</p>
                </section>}
                <dl>
                  {developerWorkspace && <>
                  <div><dt>{locale === 'fr' ? 'Continuité' : 'Continuity'}</dt><dd>{selectedCg.continuityId}</dd></div>
                  <div><dt>{locale === 'fr' ? 'Statut' : 'Status'}</dt><dd>{selectedCg.canonStatus}</dd></div>
                  <div><dt>{locale === 'fr' ? 'Âge' : 'Age'}</dt><dd>{selectedCg.ageStatus}</dd></div>
                  <div><dt>{locale === 'fr' ? 'Consentement' : 'Consent'}</dt><dd>{selectedCg.consentStatus}</dd></div>
                  </>}
                  <div><dt>Date</dt><dd>{selectedVersion.publishedAt}</dd></div>
                  <div><dt>{locale === 'fr' ? 'Crédits' : 'Credits'}</dt><dd>{getText(selectedCg.credits, locale)}</dd></div>
                  {developerWorkspace && <div><dt>Prompt ID</dt><dd>{selectedVersion.promptId}</dd></div>}
                </dl>
                <section>
                  <h2>{locale === 'fr' ? 'Références documentaires' : 'Documentary references'}</h2>
                  <ul className="cg-lightbox__references">
                    {selectedVersion.sourceRefs.filter(reference => developerWorkspace || isExternalReference(reference)).map((reference) => (
                      <li key={reference}>
                        {isExternalReference(reference) ? (
                          <a href={reference} target="_blank" rel="noreferrer noopener">{reference}</a>
                        ) : <code>{reference}</code>}
                      </li>
                    ))}
                  </ul>
                </section>
                <button
                  type="button"
                  className={`cg-lightbox__favorite ${favoriteIds.has(selectedCg.id) ? 'is-favorite' : ''}`}
                  aria-pressed={favoriteIds.has(selectedCg.id)}
                  onClick={() => toggleFavorite(selectedCg.id)}
                >
                  {favoriteIds.has(selectedCg.id) ? '★ ' : '☆ '}
                  {locale === 'fr' ? 'FAVORI' : 'FAVORITE'}
                </button>
                </div>
              </details>
            </div>
            <div className="cg-lightbox__navigation">
              <button type="button" onClick={() => stepIllustration(-1)} disabled={!canStep}
                aria-label={locale === 'fr' ? 'Illustration précédente' : 'Previous illustration'} aria-keyshortcuts="ArrowLeft">‹</button>
              <nav className="cg-lightbox__filmstrip" aria-label={seriesOrigin
                ? (locale === 'fr' ? 'Série du personnage' : 'Character series')
                : (locale === 'fr' ? 'Illustrations de la sélection' : 'Illustrations in this selection')}>
                {filmstrip.map(record => {
                  const active = record.definition.id === selectedCgId;
                  return <button key={record.definition.id} type="button" aria-pressed={active}
                    ref={active ? activeThumbnailRef : null}
                    onClick={() => openLightbox(record)} aria-label={galleryTitle(record.definition, locale)}>
                    <img src={record.media.thumbnailPath || record.media.imagePath} alt="" loading="lazy" />
                    {seriesOrigin && <span>{cgSlot(record.definition.type)}</span>}
                  </button>;
                })}
              </nav>
              <button type="button" onClick={() => stepIllustration(1)} disabled={!canStep}
                aria-label={locale === 'fr' ? 'Illustration suivante' : 'Next illustration'} aria-keyshortcuts="ArrowRight">›</button>
            </div>
          </section>
        </div>, document.body
      ) : null}
    </section>
  );
}
