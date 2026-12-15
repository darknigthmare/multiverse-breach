import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import AuthPanel from './AuthPanel';
import GameDisplaySettings from './GameDisplaySettings.jsx';
import useModalDialog from './collection/useModalDialog.js';
import { HEROES_DB } from '../game/heroes.js';
import { getHeroSpriteSheetSrc } from '../game/spriteAssets.js';
import { getCardArtPresentation } from './cards/cardArtPresentation.js';
import './IntroImmersion.css';
import NexusTitle from './NexusTitle.jsx';
import { NEXUS_EDITIONS } from '../game/nexusEditions.js';

const RESCUE_CELL = HEROES_DB.filter(hero => ['arca_mirelle', 'arca_bastion'].includes(hero.id));

const PROLOGUE_SCENES = [
  {
    id: 'first-breach',
    image: '/backgrounds/multiverse-breach-title-arca-v1.png',
    title: { fr: 'Le ciel se brise', en: 'The sky breaks' },
    kicker: { fr: 'Archive 00 / La Première Brèche', en: 'Archive 00 / The First Breach' },
    body: {
      fr: 'Veyr, archiviste du Voile, voulait relier les mondes sans les conquérir. Il ouvrit la Première Brèche en sachant qu’une route serait sacrifiée. A.R.C.A. effaça les noms des disparus de la Route X. Dans le passage de Veyr, ce que le Nexus refusait de reconnaître prit forme. Le Sans-Auteur venait de naître.',
      en: 'Veyr, Archivist of the Veil, tried to connect worlds without conquering them. Yet he opened the First Breach knowing one route would fall. When A.R.C.A. erased the names of that sacrificed Route X, its causal pressure took form through Veyr’s passage. The Authorless was born from what the Nexus refused to acknowledge.'
    },
    signal: {
      fr: 'Le Voile ne protège plus les histoires. Il les laisse tomber les unes dans les autres.',
      en: 'The Veil no longer protects each story. It lets them fall into one another.'
    }
  },
  {
    id: 'falling-threads',
    image: '/backgrounds/halo-tactics-openai.png',
    title: { fr: 'Les Trames tombent', en: 'The Threads fall' },
    kicker: { fr: 'Archive 01 / Mondes déplacés', en: 'Archive 01 / Displaced worlds' },
    body: {
      fr: 'Un anneau Forerunner traverse une ville contaminée. Les couloirs de Black Mesa répondent à d’anciens chevrons. Chaque Trame garde ses lois, ses blessures et ses ennemis. Leurs frontières cèdent.',
      en: 'A Forerunner ring crosses an infected city. Black Mesa corridors answer ancient chevrons. Every Thread keeps its laws, wounds, and enemies, but their borders no longer hold.'
    },
    signal: {
      fr: 'Une Brèche arrache à un monde un fragment encore vivant.',
      en: 'A Breach tears a living fragment from a world.'
    }
  },
  {
    id: 'arca-awakens',
    image: '/images/campaign-oc/chapter-01-atrium-v1.png',
    title: { fr: 'A.R.C.A. répond', en: 'A.R.C.A. answers' },
    kicker: { fr: 'Archive 02 / Protocole de sauvegarde', en: 'Archive 02 / Preservation protocol' },
    body: {
      fr: 'L’Archive de Régulation des Convergences Anormales s’éveille au milieu des ruines. A.R.C.A. peut encore identifier les signatures des mondes, contenir leurs collisions et bâtir un refuge, la Cité-Mosaïque.',
      en: 'The Archive for Regulation of Convergence Anomalies awakens among the ruins. A.R.C.A. cannot return worlds to their place. It can still identify their signatures, contain collisions, and build a refuge called Mosaic City.'
    },
    signal: {
      fr: 'Notre directive est de préserver les histoires sans les réécrire.',
      en: 'Our directive is to preserve stories without rewriting them.'
    }
  },
  {
    id: 'anchor-signal',
    image: '/backgrounds/lore-stages/nexus-de-convergence/rpg.webp',
    title: { fr: 'Un signal reste entier', en: 'One signal remains whole' },
    kicker: { fr: 'Archive 03 / Identification de l’Ancre', en: 'Archive 03 / Anchor identification' },
    body: {
      fr: '{name}, tu te réveilles entre plusieurs réalités. Aucune ne peut te revendiquer. Cette étrange cohérence fait de toi une Ancre. Tu peux traverser une Brèche sans perdre ton nom.',
      en: '{name} wakes between several realities without fully belonging to any of them. That impossible coherence makes you an Anchor, a signature able to cross a Breach without losing its name.'
    },
    signal: {
      fr: 'Identité confirmée. Mémoire cohérente. Résonance compatible avec le Nexus.',
      en: 'Identity confirmed. Memory coherent. Resonance compatible with the Nexus.'
    }
  },
  {
    id: 'first-cell',
    image: '/backgrounds/lore-stages/nexus-de-convergence/tactics.webp',
    title: { fr: 'La première cellule', en: 'The first cell' },
    kicker: { fr: 'Archive 04 / Ordre de mission', en: 'Archive 04 / Mission order' },
    body: {
      fr: 'A.R.C.A. te confie deux alliés du Nexus. Mirelle Suture recoud les blessures de Trame avant qu’elles n’effacent un souvenir. Bastion Korr tient la ligne quand une faille menace de l’emporter. Ensemble, vous ouvrirez la première route stable.',
      en: 'A.R.C.A. places two Nexus signatures under your command. Mirelle Suture stitches Thread wounds before they erase a memory. Bastion Korr locks down the lines a rift tries to force open. Together, you will open the first stable route.'
    },
    signal: {
      fr: 'Au Nexus, ouvre le briefing du Verrou des noms pour stabiliser ta première Trame.',
      en: 'At the Nexus, open the Lock of Names briefing to stabilize your first Thread.'
    }
  }
];

const localize = (entry, lang) => entry?.[lang] || entry?.fr || entry?.en || '';
const TITLE_ATTRACT_DELAY_MS = 25000;

function IntroLanguageButton({ lang, onToggleLanguage }) {
  return (
    <button
      type="button"
      className="intro-language-button"
      onClick={onToggleLanguage}
      title={lang === 'fr' ? 'Passer en anglais.' : 'Switch the whole interface to French.'}
    >
      {lang.toUpperCase()}
    </button>
  );
}

function IntroTitleDialog({
  dialog,
  lang,
  audioSettings,
  cloudConnected,
  onClose,
  onConfirmNewTrace,
  onToggleLanguage,
  onChangeAudioSetting,
  onToggleMute,
  eventOptions,
  activeEventId,
  onSelectEvent
}) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const initialFocusRef = useRef(null);
  const overlayRef = useRef(null);
  useModalDialog({ open: Boolean(dialog), overlayRef, dialogRef, initialFocusRef, onClose });

  if (!dialog) return null;

  const content = (
    <div
      ref={overlayRef}
      className="intro-title-dialog-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        tabIndex={-1}
        className="intro-title-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button ref={initialFocusRef} type="button" className="intro-dialog-dismiss" onClick={onClose} aria-label={lang === 'fr' ? 'Fermer la fenêtre' : 'Close dialog'}>×</button>
        {dialog === 'newTrace' && (
          <>
            <span className="intro-dialog-kicker">{lang === 'fr' ? 'A.R.C.A. / SAUVEGARDE LOCALE' : 'A.R.C.A. / LOCAL SAVE'}</span>
            <h2 id={titleId}>{lang === 'fr' ? 'Ouvrir une Nouvelle Trace ?' : 'Open a New Trace?'}</h2>
            <p>
              {lang === 'fr'
                ? 'Une nouvelle Trace remplacera ta progression sur cet appareil. Ton archive cloud restera intacte et la synchronisation automatique sera suspendue jusqu’à ta prochaine confirmation.'
                : 'Your current local progress will be replaced. The cloud archive stays preserved and automatic sync will remain suspended until your next explicit choice.'}
            </p>
            {cloudConnected && (
              <div className="intro-dialog-warning">
                {lang === 'fr' ? 'Archive cloud détectée. Elle sera conservée.' : 'CLOUD SIGNATURE DETECTED — no remote archive will be erased.'}
              </div>
            )}
            <div className="intro-dialog-actions">
              <button type="button" className="btn-retro" onClick={onClose}>
                {lang === 'fr' ? 'ANNULER' : 'CANCEL'}
              </button>
              <button
                type="button"
                className="btn-retro intro-destructive-action"
                onClick={() => {
                  onConfirmNewTrace();
                  onClose();
                }}
              >
                {lang === 'fr' ? 'CONFIRMER LA NOUVELLE TRACE' : 'CONFIRM NEW TRACE'}
              </button>
            </div>
          </>
        )}

        {dialog === 'options' && (
          <>
            <span className="intro-dialog-kicker">{lang === 'fr' ? 'A.R.C.A. / APPAREIL' : 'A.R.C.A. / DEVICE'}</span>
            <h2 id={titleId}>{lang === 'fr' ? 'Options' : 'Options'}</h2>
            <GameDisplaySettings lang={lang} />
            <div className="intro-option-row">
              <div>
                <strong>{lang === 'fr' ? 'Langue' : 'Language'}</strong>
                <small>{lang === 'fr' ? 'Interface francaise active' : 'English interface active'}</small>
              </div>
              <button type="button" className="btn-retro" onClick={onToggleLanguage}>{lang.toUpperCase()}</button>
            </div>
            <label className="intro-volume-option" htmlFor="intro-music-volume">
              <span>{lang === 'fr' ? 'Volume de la musique' : 'Music volume'} <output>{Math.round(audioSettings.musicVolume * 100)}%</output></span>
              <input
                id="intro-music-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={audioSettings.musicVolume}
                onChange={event => onChangeAudioSetting('musicVolume', Number(event.target.value))}
              />
            </label>
            <label className="intro-volume-option" htmlFor="intro-sfx-volume">
              <span>{lang === 'fr' ? 'Volume des effets' : 'Sound effects volume'} <output>{Math.round(audioSettings.sfxVolume * 100)}%</output></span>
              <input
                id="intro-sfx-volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={audioSettings.sfxVolume}
                onChange={event => onChangeAudioSetting('sfxVolume', Number(event.target.value))}
              />
            </label>
            <div className="intro-option-row">
              <div>
                <strong>{lang === 'fr' ? 'Sortie audio' : 'Audio output'}</strong>
                <small>{audioSettings.muted ? 'MUTE' : (lang === 'fr' ? 'ACTIVE' : 'ENABLED')}</small>
              </div>
              <button type="button" className="btn-retro" aria-pressed={audioSettings.muted} onClick={onToggleMute}>
                {audioSettings.muted ? (lang === 'fr' ? 'RÉACTIVER' : 'UNMUTE') : 'MUTE'}
              </button>
            </div>
            <fieldset className="intro-event-options">
              <legend>{lang === 'fr' ? 'Événement de l’écran-titre' : 'Title event variant'}</legend>
              <p>
                {lang === 'fr'
                  ? 'Chaque opération suit un calendrier annuel. Lance-la pendant sa période d’activité pour obtenir les récompenses saisonnières.'
                  : 'Operations follow their annual calendar. Only an active window can be deployed and grant its seasonal rewards.'}
              </p>
              <div>
                <button
                  type="button"
                  className="btn-retro"
                  aria-pressed={!activeEventId}
                  onClick={() => onSelectEvent(null)}
                >
                  {lang === 'fr' ? 'AUCUNE' : 'NONE'}
                </button>
                {eventOptions.map(event => (
                  <button
                    key={event.id}
                    type="button"
                    className="btn-retro"
                    aria-pressed={event.id === activeEventId}
                    disabled={!event.active}
                    title={event.active
                      ? (lang === 'fr' ? 'Opération active et jouable.' : 'Active playable operation.')
                      : `${lang === 'fr' ? 'Période prévue' : 'Scheduled window'}: ${event.windowLabel}`}
                    onClick={() => onSelectEvent(event.id)}
                  >
                    {event.title} / {event.windowLabel} {event.active ? (lang === 'fr' ? '(ACTIVE)' : '(ACTIVE)') : ''}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="intro-dialog-actions">
              <button type="button" className="btn-retro" onClick={onClose}>
                {lang === 'fr' ? 'FERMER' : 'CLOSE'}
              </button>
            </div>
          </>
        )}

        {dialog === 'credits' && (
          <>
            <span className="intro-dialog-kicker">A.R.C.A. / REGISTRY</span>
            <h2 id={titleId}>{lang === 'fr' ? 'Crédits et licences' : 'Credits and licenses'}</h2>
            <div className="intro-credits-copy">
              <p>{lang === 'fr' ? 'Multiverse Breach est un projet de fans indépendant et non officiel. Les univers et marques cités restent la propriété de leurs ayants droit.' : 'Multiverse Breach is an independent, unofficial fan project. Referenced universes and trademarks remain the property of their respective owners.'}</p>
              <p>{lang === 'fr' ? 'Les visuels originaux OpenAI du projet sont identifiés dans leurs manifestes et dossiers de provenance.' : 'Original OpenAI project visuals are identified in their manifests and provenance records.'}</p>
              <p>Cinzel · Barlow Condensed — SIL Open Font License 1.1</p>
              <p>React / React DOM / Vite — {lang === 'fr' ? 'licences distribuées par leurs projets respectifs.' : 'licenses distributed by their respective projects.'}</p>
            </div>
            <div className="intro-dialog-actions">
              <button type="button" className="btn-retro" onClick={onClose}>
                {lang === 'fr' ? 'FERMER' : 'CLOSE'}
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
  return typeof document === 'undefined' ? content : createPortal(content, document.body);
}

function TitleRotationPanel({ lang, entries, activeIndex, onSelect }) {
  if (!entries.length) return null;
  const activeEntry = entries[activeIndex % entries.length];
  return (
    <section className="intro-title-rotation" aria-labelledby="intro-title-rotation-label">
      <header>
        <span id="intro-title-rotation-label">{lang === 'fr' ? 'UNIVERS EN ROTATION' : 'ROTATING UNIVERSES'}</span>
        <strong>{String(activeIndex + 1).padStart(2, '0')} / {String(entries.length).padStart(2, '0')}</strong>
      </header>
      <div className="intro-title-rotation-current">
        <span>{activeEntry.mode} / A.R.C.A.</span>
        <strong>{activeEntry.universe}</strong>
        <small>{activeEntry.ownedHeroes.map(hero => hero.name).join(' / ')}</small>
      </div>
      <div className="intro-title-rotation-thumbs">
        {entries.map((entry, index) => (
          <button
            key={entry.id}
            type="button"
            className={index === activeIndex ? 'is-active' : ''}
            aria-pressed={index === activeIndex}
            aria-label={`${entry.universe} / ${entry.mode}`}
            onClick={() => onSelect(index)}
          >
            <img src={entry.image} alt="" loading="eager" decoding="async" />
          </button>
        ))}
      </div>
    </section>
  );
}

function TitleAttractMode({ lang, entry, card, position, total, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const appRoot = document.getElementById('root');
    const previousFocus = document.activeElement;
    const previousAriaHidden = appRoot?.getAttribute('aria-hidden');
    const wasInert = Boolean(appRoot?.inert);
    closeRef.current?.focus();
    if (appRoot) {
      appRoot.inert = true;
      appRoot.setAttribute('aria-hidden', 'true');
    }
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        event.stopPropagation();
        closeRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (appRoot) {
        appRoot.inert = wasInert;
        if (previousAriaHidden === null) appRoot.removeAttribute('aria-hidden');
        else appRoot.setAttribute('aria-hidden', previousAriaHidden);
      }
      window.requestAnimationFrame(() => previousFocus?.focus?.());
    };
  }, [onClose]);

  if (!entry) return null;
  const content = (
    <section
      ref={dialogRef}
      className="intro-title-attract"
      data-attract-mode="active"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'fr' ? 'Démonstration des archives débloquées' : 'Attract mode, unlocked archives'}
      style={{ backgroundImage: `linear-gradient(90deg, rgba(2,1,7,0.96), rgba(2,1,7,0.3)), url(${entry.image})` }}
    >
      <div className="intro-attract-topbar">
        <span>{lang === 'fr' ? 'DÉMONSTRATION DES ARCHIVES DÉBLOQUÉES' : 'ATTRACT MODE / UNLOCKED ARCHIVES ONLY'}</span>
        <button ref={closeRef} type="button" onClick={onClose}>{lang === 'fr' ? 'RETOUR AU MENU' : 'RETURN TO MENU'}</button>
      </div>
      <div className="intro-attract-copy">
        <span>{entry.mode} / {String(position + 1).padStart(2, '0')}:{String(total).padStart(2, '0')}</span>
        <h2>{entry.title}</h2>
        <p>
          {lang === 'fr'
            ? `Extrait de stage deja deverrouille dans la Trame ${entry.universe}.`
            : `Stage excerpt already unlocked in the ${entry.universe} Thread.`}
        </p>
        {card && (
          <article className="intro-attract-card">
            <span>{lang === 'fr' ? 'CARTE DEJA DEVERROUILLEE' : 'PREVIOUSLY UNLOCKED CARD'}</span>
            <strong>{card.name}</strong>
            <small>{card.universe} / {card.rarityLabel}</small>
          </article>
        )}
      </div>
    </section>
  );
  return typeof document === 'undefined' ? content : createPortal(content, document.body);
}

export default function IntroSequence({
  phase,
  saveIssue,
  lang,
  playerProfile,
  setPlayerProfile,
  onboarding,
  account,
  cloudStatus,
  progressSummary,
  onToggleLanguage,
  onContinue,
  onOpenMode,
  editions = NEXUS_EDITIONS,
  ownedHeroes = [],
  onOpenWardrobe,
  onNewTrace,
  onOpenCollection,
  onBackToTitle,
  onStartLocal,
  onReplayPrologue,
  onPreviousPrologue,
  onNextPrologue,
  onFinishPrologue,
  onSkipPrologue,
  authProps,
  audioSettings = { musicVolume: 0.7, sfxVolume: 0.8, muted: false },
  onChangeAudioSetting,
  onToggleMute,
  titleRotation = [],
  attractStages = [],
  attractCards = [],
  eventVariant = null,
  eventOptions = [],
  activeEventId = null,
  onSelectEvent = () => {},
  onLaunchEvent = () => {}
}) {
  const [titleDialog, setTitleDialog] = useState(null);
  const journalVisit = progressSummary?.journal?.visit;
  useEffect(() => {
    if (journalVisit && phase === 'title') setTitleDialog('journal');
  }, [journalVisit, phase]);
  const [rotationIndex, setRotationIndex] = useState(0);
  const [attractActive, setAttractActive] = useState(false);
  const [attractIndex, setAttractIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => (
    globalThis.document?.documentElement?.dataset.gameMotion === 'reduced'
      || globalThis.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  ));
  const closeTitleDialog = useCallback(() => setTitleDialog(null), []);
  const closeAttract = useCallback(() => setAttractActive(false), []);
  const playerName = String(playerProfile?.name || '').trim() || (lang === 'fr' ? 'Ancre' : 'Anchor');
  const hasFinishedPrologue = Boolean(onboarding?.prologueCompleted);
  const hasCreatedProfile = Boolean(onboarding?.profileCreated);
  const prologueStep = Math.max(0, Math.min(PROLOGUE_SCENES.length - 1, Number(onboarding?.prologueStep) || 0));
  const scene = PROLOGUE_SCENES[prologueStep];
  const sceneBody = localize(scene?.body, lang).replace('{name}', playerName);
  const safeRotationIndex = titleRotation.length ? rotationIndex % titleRotation.length : 0;
  const attractCycleLength = Math.max(attractStages.length, attractCards.length);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      const reduced = media?.matches === true || document.documentElement.dataset.gameMotion === 'reduced';
      setPrefersReducedMotion(reduced);
      if (reduced) setAttractActive(false);
    };
    // The applied choice also covers session-only settings when storage is unavailable.
    const observer = new MutationObserver(handleChange);
    observer.observe(document.documentElement, { attributeFilter: ['data-game-motion'] });
    handleChange();
    if (media?.addEventListener) media.addEventListener('change', handleChange);
    else media?.addListener?.(handleChange);
    return () => {
      observer.disconnect();
      if (media?.removeEventListener) media.removeEventListener('change', handleChange);
      else media?.removeListener?.(handleChange);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'title') return undefined;
    const preloadedImages = [...titleRotation, ...attractStages].map(entry => {
      const image = new Image();
      image.src = entry.image;
      return image;
    });
    return () => preloadedImages.forEach(image => {
      image.onload = null;
      image.onerror = null;
    });
  }, [phase, titleRotation, attractStages]);

  useEffect(() => {
    if (phase !== 'title' || titleDialog !== 'modes' || attractActive || prefersReducedMotion || titleRotation.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setRotationIndex(index => (index + 1) % titleRotation.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [phase, titleDialog, attractActive, prefersReducedMotion, titleRotation.length]);

  useEffect(() => {
    if (phase !== 'title' || titleDialog || prefersReducedMotion || !attractStages.length) return undefined;
    let idleTimer = null;
    const scheduleAttract = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        setAttractIndex(0);
        setAttractActive(true);
      }, TITLE_ATTRACT_DELAY_MS);
    };
    const handleActivity = () => {
      setAttractActive(false);
      scheduleAttract();
    };
    scheduleAttract();
    window.addEventListener('pointerdown', handleActivity);
    window.addEventListener('pointermove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('nexus-pad-activity', handleActivity);
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointerdown', handleActivity);
      window.removeEventListener('pointermove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('nexus-pad-activity', handleActivity);
    };
  }, [phase, titleDialog, prefersReducedMotion, attractStages.length]);

  useEffect(() => {
    if (!attractActive || prefersReducedMotion || attractCycleLength < 2) return undefined;
    const timer = window.setInterval(() => {
      setAttractIndex(index => (index + 1) % attractCycleLength);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [attractActive, attractCycleLength, prefersReducedMotion]);

  if (phase === 'title') {
    return (
      <main className="nexus-title">
        <IntroLanguageButton lang={lang} onToggleLanguage={onToggleLanguage} />
        <NexusTitle lang={lang} saveIssue={saveIssue} editions={editions} ownedHeroes={ownedHeroes} onOpenWardrobe={onOpenWardrobe} hasCreatedProfile={hasCreatedProfile}
          hasFinishedPrologue={hasFinishedPrologue} playerName={playerName} progressSummary={progressSummary}
          account={account} eventVariant={eventVariant} onLaunchEvent={onLaunchEvent} onNewTrace={onNewTrace}
          onContinue={onContinue} onOpenCollection={onOpenCollection} onReplayPrologue={onReplayPrologue}
          onOpenMode={onOpenMode} dialog={titleDialog} setDialog={setTitleDialog} blocked={attractActive}>
          <TitleRotationPanel lang={lang} entries={titleRotation} activeIndex={safeRotationIndex} onSelect={setRotationIndex} />
        </NexusTitle>
        <IntroTitleDialog
          dialog={['options', 'credits', 'newTrace'].includes(titleDialog) ? titleDialog : null}
          lang={lang}
          audioSettings={audioSettings}
          cloudConnected={Boolean(account)}
          onClose={closeTitleDialog}
          onConfirmNewTrace={onNewTrace}
          onToggleLanguage={onToggleLanguage}
          onChangeAudioSetting={onChangeAudioSetting}
          onToggleMute={onToggleMute}
          eventOptions={eventOptions}
          activeEventId={activeEventId}
          onSelectEvent={onSelectEvent}
        />
        {attractActive && attractStages.length > 0 && (
          <TitleAttractMode
            lang={lang}
            entry={attractStages[attractIndex % attractStages.length]}
            card={attractCards.length ? attractCards[attractIndex % attractCards.length] : null}
            position={attractIndex % attractStages.length}
            total={attractStages.length}
            onClose={closeAttract}
          />
        )}
      </main>
    );
  }

  if (phase === 'profile') {
    const validName = String(playerProfile?.name || '').trim().length >= 2;
    return (
      <main
        className="intro-experience intro-profile-screen"
        style={{ backgroundImage: 'linear-gradient(90deg, rgba(6,6,18,0.97) 0%, rgba(7,8,20,0.65) 56%, rgba(10,7,23,0.42)), url(/images/campaign-oc/chapter-01-atrium-v1.png)' }}
      >
        <IntroLanguageButton lang={lang} onToggleLanguage={onToggleLanguage} />
        <section className="intro-profile-shell">
          <button
            type="button"
            className="intro-back-button"
            onClick={onBackToTitle}
            title={lang === 'fr' ? 'Retour à l’écran-titre.' : 'Return to the title screen.'}
          >
            {lang === 'fr' ? 'RETOUR' : 'BACK'}
          </button>

          <header className="intro-profile-heading">
            <span>{lang === 'fr' ? 'IDENTIFICATION A.R.C.A.' : 'A.R.C.A. IDENTIFICATION'}</span>
            <h1>{lang === 'fr' ? 'Créer une Ancre' : 'Create an Anchor'}</h1>
            <p>{lang === 'fr' ? 'Ton Ancre est ton premier héros. Choisis le nom que tes alliés utiliseront dans les Trames.' : 'This identity becomes your first hero and the central memory of your progress.'}</p>
          </header>

          <div className="intro-profile-layout">
            <form className="intro-identity-panel" onSubmit={event => { event.preventDefault(); if (validName) onStartLocal(); }}>
              <label htmlFor="player-name-input">{lang === 'fr' ? 'Nom de l’Ancre' : 'Anchor name'}</label>
              <input
                id="player-name-input"
                value={playerProfile?.name || ''}
                minLength={2}
                required
                maxLength={22}
                autoComplete="nickname"
                onChange={(event) => setPlayerProfile(prev => ({ ...prev, name: event.target.value }))}
                placeholder={lang === 'fr' ? 'Ton pseudo' : 'Your nickname'}
              />
              <div className="intro-starter-cell">
                <span>{lang === 'fr' ? 'CELLULE DE SECOURS' : 'RESCUE CELL'}</span>
                <strong>{playerName} / Mirelle Suture / Bastion Korr</strong>
              </div>
              <button
                type="submit"
                className="btn-retro intro-local-action"
                disabled={!validName}
                title={lang === 'fr' ? 'Crée un profil sur cet appareil et lance le prologue.' : 'Create a profile only on this device, then start the prologue.'}
              >
                {lang === 'fr' ? 'CONTINUER EN LOCAL' : 'CONTINUE LOCALLY'}
              </button>
              <p className="intro-local-explanation">{saveIssue
                ? (lang === 'fr' ? 'Sauvegarde suspendue. Exporte ta Trace dans le menu Système avant de quitter.' : 'Saving paused. Export your Trace from the System menu before leaving.')
                : (lang === 'fr' ? 'Ta progression est enregistrée sur cet appareil. Le compte reste facultatif et peut être lié plus tard.' : 'Progress is saved on this device. An account is optional and can be connected later.')}</p>
            </form>

            <details className="intro-optional-account" open={Boolean(account)}>
              <summary>{lang === 'fr' ? 'Compte et synchronisation · facultatif' : 'Account and synchronization · optional'}</summary>
            <AuthPanel
              {...authProps}
              lang={lang}
              account={account}
              cloudStatus={cloudStatus}
              variant="embedded"
            />
            </details>
          </div>
        </section>
        <section className="intro-rescue-preview" aria-label={lang === 'fr' ? 'Ta première cellule' : 'Your first squad'}>
          <span className="intro-rescue-kicker">{lang === 'fr' ? 'CELLULE ZÉRO · NEXUS' : 'CELL ZERO · NEXUS'}</span>
          <div className="intro-rescue-portraits">
            <figure className="intro-anchor-preview"><div aria-hidden="true">{playerName.slice(0, 2).toUpperCase()}</div><figcaption><strong>{playerName}</strong><span>{lang === 'fr' ? 'Ancre · Commandement' : 'Anchor · Command'}</span></figcaption></figure>
            {RESCUE_CELL.map(hero => {
              const artwork = getCardArtPresentation({ image: getHeroSpriteSheetSrc(hero, 'collection'), source: 'project-sprite' });
              return <figure key={hero.id}><div className="intro-rescue-pose" style={artwork.style || { backgroundImage: `url(${artwork.src})`, backgroundSize: 'contain', backgroundPosition: 'center' }} aria-hidden="true" /><figcaption><strong>{hero.name}</strong><span>{hero.id === 'arca_mirelle' ? (lang === 'fr' ? 'Soutien · Suture' : 'Support · Suture') : (lang === 'fr' ? 'Protection · Rempart' : 'Protection · Bulwark')}</span></figcaption></figure>;
            })}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main
      className="intro-experience prologue-screen"
      style={{ backgroundImage: `linear-gradient(90deg, rgba(2,1,7,0.96) 0%, rgba(2,1,7,0.7) 52%, rgba(2,1,7,0.22) 100%), url(${scene.image})` }}
    >
      <div className="prologue-topbar">
        <span>{lang === 'fr' ? 'PROLOGUE A.R.C.A.' : 'A.R.C.A. PROLOGUE'} / {String(prologueStep + 1).padStart(2, '0')}</span>
        <button
          type="button"
          onClick={onSkipPrologue}
          title={lang === 'fr' ? 'Termine le prologue et rejoins le Nexus.' : 'Mark the prologue complete and open the hub.'}
        >
          {lang === 'fr' ? 'PASSER' : 'SKIP'}
        </button>
      </div>

      <section className="prologue-copy">
        <span className="prologue-kicker">{localize(scene.kicker, lang)}</span>
        <h1>{localize(scene.title, lang)}</h1>
        <p>{sceneBody}</p>
        <blockquote>{localize(scene.signal, lang)}</blockquote>

        <div className="prologue-progress" aria-label={lang === 'fr' ? 'Progression du prologue' : 'Prologue progress'}>
          {PROLOGUE_SCENES.map((entry, index) => (
            <span key={entry.id} className={index <= prologueStep ? 'is-active' : ''} />
          ))}
        </div>

        <div className="prologue-actions">
          <button
            type="button"
            className="btn-retro prologue-secondary"
            onClick={prologueStep === 0 ? onBackToTitle : onPreviousPrologue}
            title={prologueStep === 0
              ? (lang === 'fr' ? 'Retour à l’écran-titre.' : 'Return to the title screen.')
              : (lang === 'fr' ? 'Revenir à la scène précédente.' : 'Return to the previous scene.')}
          >
            {lang === 'fr' ? 'PRÉCÉDENT' : 'PREVIOUS'}
          </button>
          <button
            type="button"
            className="btn-retro intro-primary-action"
            onClick={prologueStep === PROLOGUE_SCENES.length - 1 ? onFinishPrologue : onNextPrologue}
            title={prologueStep === PROLOGUE_SCENES.length - 1
              ? (lang === 'fr' ? 'Termine le prologue et ouvre le Nexus.' : 'Finish the prologue and open the Nexus.')
              : (lang === 'fr' ? 'Afficher la scène suivante du prologue.' : 'Show the next prologue scene.')}
          >
            {prologueStep === PROLOGUE_SCENES.length - 1
              ? (lang === 'fr' ? 'ENTRER DANS LE NEXUS' : 'ENTER THE NEXUS')
              : (lang === 'fr' ? 'SUIVANT' : 'NEXT')}
          </button>
        </div>
      </section>
    </main>
  );
}
