import React, { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import useModalDialog from './collection/useModalDialog.js';
import { GAME_DESTINATIONS } from '../game/gameDestinations.js';
import './NexusPanels.css';

export function Chevron({ back = false }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d={back ? 'M15 4 7 12 15 20' : 'M9 4 17 12 9 20'} />
  </svg>;
}

export function NexusPanel({ lang, label, variant, onClose, onKeyDown, children }) {
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const initialFocusRef = useRef(null);
  const headingId = useId();
  useModalDialog({ overlayRef, dialogRef, initialFocusRef, onClose, onKeyDown });
  return createPortal(<div ref={overlayRef} className="nexus-overlay" onClick={event => {
    if (event.target === event.currentTarget) onClose();
  }}>
    <section role="dialog" aria-modal="true" aria-labelledby={headingId} ref={dialogRef}
      className={'nexus-panel nexus-panel--' + variant}>
      <header>
        <h2 id={headingId}>{label}</h2>
        <button type="button" ref={initialFocusRef} onClick={onClose}>
          <Chevron back />{lang === 'fr' ? 'Retour' : 'Back'}
        </button>
      </header>
      {children}
    </section>
  </div>, document.body);
}

export function EditionPreview({ item, lang, onClose, onStep, onWardrobe }) {
  const fr = lang === 'fr';
  return <NexusPanel lang={lang} onClose={onClose} variant="edition" label={item.heroName} onKeyDown={event => {
    if (!onStep || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    onStep(event.key === 'ArrowRight' ? 1 : -1);
  }}>
    <img className="nexus-edition-scene" src={item.scene} alt={item.name[lang]} />
    <footer aria-live="polite">
      {onStep && <button type="button" onClick={() => onStep(-1)} aria-label={fr ? 'Précédente' : 'Previous'}><Chevron back /></button>}
      <img className="nexus-edition-pose" src={item.src} alt={fr ? 'Tenue en pied' : 'Full outfit'} />
      <div>
        <span>{item.universe}</span>
        <h3>{item.name[lang]}</h3>
        <p>{item.story[lang]}</p>
      </div>
      {onWardrobe && <button className="nexus-wardrobe-link" type="button" onClick={onWardrobe}>
        {fr ? 'Ouvrir le vestiaire' : 'Open wardrobe'}
      </button>}
      {onStep && <button type="button" onClick={() => onStep(1)} aria-label={fr ? 'Suivante' : 'Next'}><Chevron /></button>}
    </footer>
  </NexusPanel>;
}

export function ModeSelector({ lang, onClose, onSelect, onStart, hasProfile, children }) {
  const grid = useRef(null);
  const fr = lang === 'fr';
  const move = event => {
    if (!onSelect || !event.key.startsWith('Arrow')) return;
    const cards = [...grid.current.children];
    const index = cards.indexOf(event.target);
    if (index < 0 && event.target.closest('.intro-title-rotation')) return;
    const columns = getComputedStyle(grid.current).gridTemplateColumns.split(' ').length;
    const delta = { ArrowDown: columns, ArrowUp: -columns, ArrowLeft: -1, ArrowRight: 1 }[event.key];
    event.preventDefault();
    cards[index < 0 ? 0 : (cards.length + index + delta) % cards.length].focus();
  };
  return <NexusPanel lang={lang} label={fr ? 'Modes de jeu' : 'Game modes'} onClose={onClose} onKeyDown={move} variant="modes">
    {!onSelect && <div className="nexus-modes-intro">
      <span>{fr ? 'Termine le prologue pour accéder aux modes de jeu.' : 'Finish the prologue to access game modes.'}</span>
      <button type="button" onClick={onStart}>{hasProfile ? (fr ? 'Reprendre' : 'Resume') : (fr ? 'Nouvelle Trace' : 'New Trace')}</button>
    </div>}
    <div className="nexus-mode-grid" ref={grid}>
      {GAME_DESTINATIONS.map((entry, i) => {
        const Tag = onSelect ? 'button' : 'article';
        return <Tag key={entry.id} data-mode={entry.id} {...(onSelect && { type: 'button', onClick: () => onSelect(entry.id) })}>
          <img src={entry.art} alt="" />
          <small>{String(i + 1).padStart(2, '0')}</small>
          <strong>{entry.title[lang]}</strong>
          <span>{entry.detail[lang]}</span>
          {onSelect && <Chevron />}
        </Tag>;
      })}
    </div>
    {children}
  </NexusPanel>;
}
