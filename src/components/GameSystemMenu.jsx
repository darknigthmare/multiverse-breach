import React, { useState } from 'react';
import ArchiveDrawer from './collection/ArchiveDrawer.jsx';
import GameDisplaySettings from './GameDisplaySettings.jsx';
import GameSystemSections from './GameSystemSections.jsx';
import './game-system.css';

export function SaveRecovery({ lang, saveIssue, onExportSave, onExportBackup }) {
  const fr = lang === 'fr';
  const preserveOriginal = ['invalid-save', 'backup-failed'].includes(saveIssue);
  const message = preserveOriginal
    ? (fr ? 'Trace illisible ou copie de secours impossible. L’original est intact. Exporte la Trace conservée avant tout import ou nouvelle partie.' : 'Unreadable Trace or backup unavailable. The original is intact. Export the preserved Trace before importing or starting over.')
    : saveIssue === 'save-conflict'
      ? (fr ? 'Une autre fenêtre a modifié la Trace. Exporte tes changements avant de recharger pour conserver les deux versions.' : 'Another window changed the Trace. Export your changes before reloading to keep both versions.')
      : (fr ? 'Stockage local indisponible. Les achats de rotation sont bloqués. Exporte cette Trace avant de quitter ou de recharger.' : 'Local storage unavailable. Rotation purchases are blocked. Export this Trace before leaving or reloading.');
  return <section className="game-save-recovery">
    <h3>{fr ? 'Sauvegarde suspendue' : 'Saving paused'}</h3>
    <p>{message}</p>
    <button type="button" className="btn-retro" onClick={onExportSave}>{fr ? 'Exporter cette Trace' : 'Export this Trace'}</button>
    <button type="button" className="btn-retro" onClick={onExportBackup}>{fr ? 'Exporter la Trace conservée' : 'Export preserved Trace'}</button>
    <button type="button" className="btn-retro" onClick={() => window.location.reload()}>{fr ? 'Recharger la sauvegarde conservée' : 'Reload preserved save'}</button>
  </section>;
}

export default function GameSystemMenu({ lang = 'fr', saveIssue, onExportSave, onExportBackup, children }) {
  const [open, setOpen] = useState(false);
  const fr = lang === 'fr';
  const warning = fr ? 'Sauvegarde suspendue' : 'Saving paused';
  const announcement = saveIssue === 'persistence-failed'
    ? (fr ? 'Sauvegarde locale impossible. Dans le menu Système, choisis « Exporter cette Trace » avant de quitter.' : 'Local saving failed. In the System menu, choose “Export this Trace” before leaving.')
    : (fr ? 'Sauvegarde suspendue. Ouvre le menu Système pour récupérer ta Trace.' : 'Saving paused. Open the System menu to recover your Trace.');
  const label = fr ? 'Système : audio, affichage, compte, sauvegardes et packs DLC' : 'System: audio, display, account, saves and DLC packs';
  return <>
    {saveIssue && <span className="game-save-announcement" role="alert">{announcement}</span>}
    <button type="button" className="game-system-trigger" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}
      aria-label={saveIssue ? label + '. ' + warning : label} title={saveIssue ? announcement : (fr ? 'Menu système' : 'System menu')}>
      <span aria-hidden="true">☰</span>
      {saveIssue && <span aria-hidden="true" className="game-save-badge">!</span>}
    </button>
    {open && <ArchiveDrawer title={lang === 'fr' ? 'SYSTÈME' : 'SYSTEM'} lang={lang} onClose={() => setOpen(false)} className="game-system-menu">
      {saveIssue && <SaveRecovery lang={lang} saveIssue={saveIssue} onExportSave={onExportSave} onExportBackup={onExportBackup} />}
      <GameSystemSections lang={lang}>
        <div className="game-system-controls">{children}</div>
        <GameDisplaySettings lang={lang} />
      </GameSystemSections>
    </ArchiveDrawer>}
  </>;
}
