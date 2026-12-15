import React, { useCallback, useEffect, useRef, useState } from 'react';
import { readTitleEdition, saveTitleEdition } from '../game/nexusEditions.js';
import { Chevron, EditionPreview, ModeSelector, NexusPanel } from './NexusPanels.jsx';
import NexusGamepad from './NexusGamepad.jsx';
import './NexusTitle.css';

const TraceJournal = React.lazy(() => import('./TraceJournal.jsx'));

const paths = {
  start: 'M4 20 6 14 15 5 19 5 19 9 10 18Z M6 14 10 18 M13 7 17 11 M18 14v7 M14.5 17.5h7',
  resume: 'M6 3 20 12 6 21Z M10 10v4l3-2Z',
  modes: 'M12 1 17 6 12 11 7 6Z M6 7 11 12 6 17 1 12Z M18 7 23 12 18 17 13 12Z M12 13 17 18 12 23 7 18Z',
  collection: 'M12 6 3 3v15l9 3 9-3V3L12 6v15 M6 8l3 1 M6 12l3 1',
  gallery: 'M2 4h20v16H2Z M2 16l6-6 6 6 3-3 5 5 M15 8.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
  options: 'M3 6h5m4 0h9 M3 12h11m4 0h3 M3 18h3m4 0h11 M8 4h4v4H8Z M14 10h4v4h-4Z M6 16h4v4H6Z',
  credits: 'M12 2 21 6 20 15 12 22 4 15 3 6Z M12 7 16 11 12 15 8 11Z',
  replay: 'M3 10a9 9 0 1 1 1 7 M3 4v6h6 M12 7v5l4 3'
};

function Emblem() {
  return <svg className="nexus-emblem" width="74" height="50" viewBox="0 0 76 50" aria-hidden="true" fill="none" stroke="currentColor">
    <circle cx="38" cy="25" r="16" /><circle cx="38" cy="25" r="19" strokeDasharray="21 9" />
    <path d="M2 25h72M13 15 38 25 63 15M13 35 38 25 63 35M38 0 47 25 38 50 29 25Z" />
    <path d="M38 8 41 22 56 25 41 28 38 42 35 28 20 25 35 22Z" fill="currentColor" />
  </svg>;
}

export default function NexusTitle({ lang, saveIssue, editions, ownedHeroes, onOpenWardrobe, hasCreatedProfile, hasFinishedPrologue, playerName, progressSummary,
  account, eventVariant, onLaunchEvent, onNewTrace, onContinue, onOpenCollection, onReplayPrologue,
  onOpenMode, dialog, setDialog, blocked, children }) {
  const fr = lang === 'fr';
  const [key, setKey] = useState(readTitleEdition);
  const index = Math.max(0, editions.findIndex(edition => edition.key === key));
  const item = editions[index];
  const nav = useRef(null);
  const close = () => {
    if (dialog === 'journal') progressSummary?.onDismissJournal?.();
    setDialog(null);
  };
  const changeEdition = useCallback(delta => {
    if (editions.length < 2) return;
    const next = editions[(index + editions.length + delta) % editions.length];
    setKey(next.key);
    saveTitleEdition(next.key);
  }, [editions, index]);
  const step = editions.length > 1 ? changeEdition : null;
  const start = () => hasCreatedProfile ? setDialog('newTrace') : onNewTrace();
  const entries = [
    hasCreatedProfile && ['resume', fr ? 'Continuer' : 'Continue', onContinue],
    !hasCreatedProfile && ['start', fr ? 'Nouvelle Trace' : 'New Trace', start],
    ['modes', fr ? 'Modes de jeu' : 'Game modes', () => setDialog('modes')],
    hasCreatedProfile && ['collection', 'Collection', onOpenCollection],
    item && ['gallery', fr ? 'Galerie' : 'Gallery', () => setDialog('art')],
    ['options', 'Options', () => setDialog('options')],
    hasFinishedPrologue && ['replay', fr ? 'Revoir le prologue' : 'Replay prologue', onReplayPrologue],
    hasCreatedProfile && ['start', fr ? 'Nouvelle Trace' : 'New Trace', start],
    ['credits', fr ? 'Crédits et licences' : 'Credits & licenses', () => setDialog('credits')]
  ].filter(Boolean);

  useEffect(() => {
    if (dialog || blocked) return;
    const onKey = event => {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
        !nav.current || nav.current.closest('[inert]') ||
        !(event.target === document.body || nav.current.contains(event.target))) return;
      const actions = [...nav.current.children];
      const current = actions.indexOf(event.target);
      if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        const offset = event.key === 'ArrowDown' ? 1 : -1;
        actions[current < 0 ? 0 : (current + offset + actions.length) % actions.length].focus();
      } else if (step && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      } else if (current < 0 && event.key === 'Enter' && !event.repeat) {
        event.preventDefault();
        actions[0].click();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dialog, blocked, step]);

  return <>
    <NexusGamepad nav={nav} lang={lang} dialog={dialog} blocked={blocked} step={step}
      hasJournal={hasFinishedPrologue && Boolean(progressSummary?.journal)} />
    <img className="nexus-title-art" key={item?.key} src={item?.scene || '/backgrounds/multiverse-breach-title-arca-v1.png'}
      fetchPriority="high" alt="" />
    <div className={'nexus-title-stage' + (hasCreatedProfile ? ' has-profile' : '')}>
      <div className="nexus-title-column">
        <div className="nexus-brand"><Emblem /><span>A.R.C.A.</span></div>
        <h1 aria-label={fr ? 'Brèche multiverselle' : 'Multiverse Breach'} lang={lang}>
          <span>{fr ? 'Brèche' : 'Multiverse'}</span>
          <small>{fr ? 'Multiverselle' : 'Breach'}</small>
        </h1>
        <div className="nexus-rule" aria-hidden="true"><i /></div>
        {hasCreatedProfile && <div className="nexus-profile-line">
          <strong>{playerName}</strong>
          <span>{account ? 'Cloud' : (fr ? 'Trace locale' : 'Local Trace')}</span>
          {hasFinishedPrologue ? <span>Cycle {progressSummary.seasonLevel}</span>
            : <span>Prologue</span>}
        </div>}
        {saveIssue && <p className="nexus-save-notice">{fr
          ? 'Sauvegarde suspendue. Ouvre le menu Système pour récupérer ta Trace.'
          : 'Saving paused. Open the System menu to recover your Trace.'}</p>}
        <nav ref={nav} aria-label={fr ? 'Menu principal' : 'Main menu'}>
          {entries.map(([id, label, onClick]) => <button type="button" key={id} data-action={id} onClick={onClick}>
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinejoin="round">
              <path d={paths[id]} />
            </svg>
            {label}
            <Chevron />
          </button>)}
        </nav>
        {hasFinishedPrologue && <div className="nexus-progress" aria-label={fr ? 'Progression' : 'Progress'}>
          <b>{progressSummary.completedStages}</b> {fr ? 'Brèches stables' : 'Stable breaches'}
          <b>{progressSummary.unlockedHeroes}</b> Signatures
          {progressSummary.journal && <button type="button" data-action="progress" onClick={() => setDialog('journal')}>
            {fr ? 'Progression' : 'Progress'} <Chevron />
          </button>}
        </div>}
      </div>
      {eventVariant && <aside className="nexus-live" data-title-event={eventVariant.id || 'active'}>
        <strong>{eventVariant.title}</strong>
        <span>{eventVariant.windowLabel} · {eventVariant.tokenCount} {fr ? 'Échos' : 'Echoes'}</span>
        {hasFinishedPrologue && eventVariant.playable && <button type="button" onClick={onLaunchEvent}>
          {fr ? 'Engager l’opération' : 'Deploy operation'} · {eventVariant.stageTitle}
        </button>}
      </aside>}
      {item && <section className="nexus-feature" aria-label={fr ? 'Illustration de l’accueil' : 'Title artwork'}>
        {step && <button type="button" aria-label={fr ? 'Illustration précédente' : 'Previous artwork'} onClick={() => step(-1)}><Chevron back /></button>}
        <button type="button" className="nexus-caption" onClick={() => setDialog('art')} aria-live="polite">
          <span>{item.heroName}</span>
          <strong>{item.name[lang]}</strong>
          {step && <div aria-hidden="true">{editions.map(entry => <i key={entry.key} className={entry === item ? 'selected' : ''} />)}</div>}
        </button>
        {step && <button type="button" aria-label={fr ? 'Illustration suivante' : 'Next artwork'} onClick={() => step(1)}><Chevron /></button>}
      </section>}
    </div>
    {dialog === 'journal' && progressSummary.journal && <NexusPanel variant="journal" lang={lang}
      label={fr ? 'Journal de la Trace' : 'Trace journal'} onClose={close}>
      <React.Suspense fallback={<p role="status">{fr ? 'Ouverture du journal…' : 'Opening journal…'}</p>}>
        <TraceJournal lang={lang} data={progressSummary.journal} onNavigate={(tab, options) => { close(); onOpenMode(tab, options); }} />
      </React.Suspense>
    </NexusPanel>}
    {dialog === 'art' && item && <EditionPreview lang={lang} item={item} onClose={close} onStep={step}
      onWardrobe={hasFinishedPrologue && hasCreatedProfile && ownedHeroes.includes(item.heroId) && onOpenWardrobe
        ? () => { close(); onOpenWardrobe(item.heroId); } : null} />}
    {dialog === 'modes' && <ModeSelector lang={lang} onClose={close} hasProfile={hasCreatedProfile}
      onStart={() => { close(); if (hasCreatedProfile) onContinue(); else start(); }}
      onSelect={hasCreatedProfile && hasFinishedPrologue && onOpenMode ? id => { close(); onOpenMode(id); } : null}>
      {children}
    </ModeSelector>}
  </>;
}
