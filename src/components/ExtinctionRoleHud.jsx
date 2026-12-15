import React from 'react';
import { describeExtinctionRole, getExtinctionRole } from '../game/extinctionRoles.js';
import './ExtinctionRoleHud.css';

const percent = (value, max) => Math.max(0, Math.min(100, value * 100 / max)) + '%';
const contactText = {
  fr: { counter: 'MAJ · PARER', move: 'ÉLOIGNE-TOI', covered: 'PROTÉGÉ', parried: 'PARADE !' },
  en: { counter: 'SHIFT · PARRY', move: 'MOVE AWAY', covered: 'COVERED', parried: 'PARRIED!' }
};

export function ExtinctionRoleButton({ category, role, lang, onActivate, paused }) {
  const definition = getExtinctionRole(category);
  const label = definition.name[lang];
  const counter = role.cue === 'counter';
  const key = lang === 'fr' ? 'MAJ' : 'SHIFT';
  const hint = counter ? contactText[lang].counter : key + ' · ' + label.toUpperCase();
  const timer = role.remaining ? Math.ceil(role.remaining / 60) + 's' : null;
  const detail = describeExtinctionRole(category, lang);
  return <button type="button" className="btn-retro extinction-primary-action extinction-role-action"
    aria-label={hint + (timer ? ' · ' + timer : '')} aria-keyshortcuts="Shift" title={detail}
    disabled={paused || role.remaining > 0} onClick={onActivate} data-role-skill={category}
    data-contact={role.cue || undefined} style={{ '--role-progress': percent(role.cooldown - role.remaining, role.cooldown) }}>
    <strong>{counter ? (lang === 'fr' ? 'PARER' : 'PARRY') : label}</strong>
    <span>{timer || key}{role.activeTicks > 0 && <i aria-label={lang === 'fr' ? 'Effet actif' : 'Effect active'} />}</span>
  </button>;
}

export function ExtinctionContactReadout({ mission, role, lang }) {
  const cue = role.cue;
  return <span className="extinction-stat-run" data-contact={cue || undefined}>
    <i aria-hidden="true" />
    {cue ? contactText[lang][cue] : (lang === 'fr' ? 'ENNEMIS ' : 'HOSTILES ') + mission.living}
  </span>;
}

const huntHints = {
  fr: { left: '← GAUCHE', right: 'DROITE →', far: 'AVANCE', blocked: 'DÉTOUR', overlap: 'RECULE', ready: '✓ PRÊT' },
  en: { left: '← LEFT', right: 'RIGHT →', far: 'CLOSER', blocked: 'DETOUR', overlap: 'BACK UP', ready: '✓ READY' }
};

// On short screens the directive details live inside the paused map. Keep
// the current cue beside the real action, including the time left on a mark.
export function ExtinctionMarkButton({ directive, onActivate, lang, paused }) {
  const cue = directive.markCue;
  const label = lang === 'fr' ? 'T · MARQUER' : 'T · MARK';
  const hint = cue === 'marked' ? Math.ceil(directive.markTicks / 60) + ' s' : huntHints[lang][cue];
  return <button type="button" className="btn-retro extinction-primary-action" data-hunt-mark
    data-mark-cue={cue} onClick={onActivate} disabled={!directive.canMark || paused}
    title={directive.text} aria-label={label + ' · ' + directive.text} aria-keyshortcuts="T">
    <span>{label}</span>{hint && <small>{hint}</small>}
  </button>;
}

const meterLabels = {
  fr: { boss: 'NOYAU', beacon: 'BALISES', time: 'SURVIE', signal: 'PASSÉES', trail: 'PASSÉES' },
  en: { boss: 'CORE', beacon: 'BEACONS', time: 'SURVIVAL', signal: 'CLEARED', trail: 'CLEARED' }
};
export function ExtinctionMissionMeter({ mission, lang }) {
  const { kind, value, max } = mission;
  const waves = kind === 'signal' || kind === 'trail';
  return <span className="extinction-mission-meter" data-fps-meter={kind}
    title={waves ? (lang === 'fr' ? 'Vagues terminées avant le Champion' : 'Waves cleared before the Champion') : undefined}
    style={{ '--meter-progress': percent(value, max) }}>
    {meterLabels[lang][kind]} {kind === 'boss' ? Math.ceil(value * 100 / max) + '%' : value + '/' + max + (kind === 'time' ? 's' : '')}
  </span>;
}
