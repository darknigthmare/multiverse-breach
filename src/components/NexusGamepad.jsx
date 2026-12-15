import React, { useEffect, useEffectEvent, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { readBrowserGamepads } from '../game/browserGamepads.js';
import { getDialogControls } from '../game/dialogFocus.js';
import { createNexusGamepad, nexusFocusIndex } from '../game/nexusGamepad.js';

function focus(control) {
  control.focus({ preventScroll: true });
  control.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
}

function activate(root, action, turnArtwork) {
  const title = root.matches('.nexus-title');
  if (action === 'back') {
    root.querySelector('.intro-dialog-dismiss, .nexus-panel > header button')?.click();
    return;
  }
  if (action === 'journal') {
    const link = title && root.querySelector('[data-action="progress"]');
    if (link) { focus(link); link.click(); }
    return;
  }
  if (action === 'previous' || action === 'next') {
    const delta = action === 'previous' ? -1 : 1;
    const tabs = [...root.querySelectorAll('.trace-view button:enabled')];
    if (tabs.length) {
      const index = tabs.findIndex(tab => tab.getAttribute('aria-pressed') === 'true');
      const next = tabs[(index + delta + tabs.length) % tabs.length];
      focus(next);
      next.click();
    } else if (title || root.matches('.nexus-panel--edition')) turnArtwork(delta);
    return;
  }
  if (action === 'scrollDown' || action === 'scrollUp') {
    root.scrollBy({ top: root.clientHeight * (action === 'scrollUp' ? -0.6 : 0.6), behavior: 'instant' });
    return;
  }
  const controls = getDialogControls(root);
  if (!controls.length) return;
  // The language switch precedes the main menu in the DOM.
  if (title && controls[0].matches('.intro-language-button')) controls.push(controls.shift());
  const current = document.activeElement;
  const index = controls.indexOf(current);
  if (index === -1) { focus(controls[0]); return; }
  if (action === 'accept') {
    // After scrolling through text, reveal an off-screen command before accepting it.
    const bounds = current.getBoundingClientRect();
    const panel = root.getBoundingClientRect();
    const hints = root.querySelector('.nexus-pad-hints')?.getBoundingClientRect();
    if (bounds.bottom <= panel.top || bounds.top >= (hints?.top ?? panel.bottom)) focus(current);
    else current.click();
    return;
  }
  if (current.type === 'range' && (action === 'left' || action === 'right')) {
    if (action === 'left') current.stepDown();
    else current.stepUp();
    current.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  const grid = current.closest('.nexus-mode-grid, .trace-modes');
  const columns = grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 1;
  const first = grid ? controls.indexOf(grid.firstElementChild) : 0;
  focus(controls[nexusFocusIndex(index, controls.length, action, columns, first, grid?.childElementCount)]);
}

function titleLayer(nav, dialog) {
  if (!dialog) return nav.current?.closest('.nexus-title');
  const panel = { art: 'edition', modes: 'modes', journal: 'journal' }[dialog];
  return document.querySelector(panel ? '.nexus-panel--' + panel : '.intro-title-dialog');
}

export default function NexusGamepad({ nav, lang, dialog, blocked, step, hasJournal }) {
  const [layer, setLayer] = useState(null);
  const usingPad = useRef(false);
  const turnArtwork = useEffectEvent(delta => step?.(delta));
  useEffect(() => {
    const input = createNexusGamepad();
    const root = titleLayer(nav, dialog);
    let frame;
    let retryAt = 0;
    let sleeping = !document.hasFocus();
    function device(pad) {
      usingPad.current = pad;
      setLayer(pad && !blocked ? root : null);
    }
    const reset = () => { retryAt = 0; input.reset(); };
    const manual = () => { reset(); device(false); };
    const blur = () => { sleeping = true; reset(); };
    const wake = () => { sleeping = false; reset(); };
    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (sleeping || document.hidden || !root?.isConnected || now < retryAt) return;
      const { action, connected } = input.read(readBrowserGamepads(), now);
      if (!connected) {
        if (usingPad.current) device(false);
        retryAt = now + 250;
        return;
      }
      if (!blocked && root.closest('[inert]')) { reset(); return; }
      if (!action) return;
      // Waking the demo consumes this press. All other overlays own their input.
      device(true);
      if (!dialog) window.dispatchEvent(new Event('nexus-pad-activity'));
      if (!blocked) activate(root, action, turnArtwork);
    }
    device(usingPad.current);
    frame = requestAnimationFrame(tick);
    const listeners = { keydown: manual, pointerdown: manual, blur, focus: wake, gamepadconnected: reset, gamepaddisconnected: reset };
    for (const [type, handler] of Object.entries(listeners)) window.addEventListener(type, handler);
    document.addEventListener('visibilitychange', reset);
    return () => {
      cancelAnimationFrame(frame);
      for (const [type, handler] of Object.entries(listeners)) window.removeEventListener(type, handler);
      document.removeEventListener('visibilitychange', reset);
    };
  }, [nav, dialog, blocked]);

  if (!layer) return null;
  const fr = lang === 'fr';
  const gallery = step && (!dialog || dialog === 'art');
  return createPortal(<div className="nexus-pad-hints">
    <span><kbd>A</kbd>{fr ? 'Choisir' : 'Select'}</span>
    {dialog && <span><kbd>B</kbd>{fr ? 'Retour' : 'Back'}</span>}
    {!dialog && hasJournal && <span><kbd>X</kbd>Journal</span>}
    {gallery && <span><kbd>LB</kbd><kbd>RB</kbd>{fr ? 'Illustration' : 'Artwork'}</span>}
    {dialog === 'journal' && <span><kbd>LB</kbd><kbd>RB</kbd>{fr ? 'Onglets' : 'Tabs'}</span>}
    {dialog === 'options' && <span><kbd>← →</kbd>{fr ? 'Régler' : 'Adjust'}</span>}
  </div>, layer.closest('.nexus-overlay, .intro-title-dialog-backdrop') || layer);
}
