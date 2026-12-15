import React, { useState } from 'react';
import CombatDrawer from './CombatDrawer.jsx';
import GameDisplaySettings from './GameDisplaySettings.jsx';
import { FighterGamepadGuide } from './FighterDuelHud.jsx';
import './fighter-pause.css';

const actions = {
  light: ['Léger', 'Light', 'F', 'P', 'X'],
  heavy: ['Lourd', 'Heavy', 'G', 'M', 'Y'],
  special: ['Technique', 'Skill', 'H', 'L', 'B'],
  defense: ['Défense', 'Defence', 'E', 'U', 'LT'],
  super: ['Rupture', 'Super', 'R', 'O', 'RT']
};
const types = {
  heal: ['Soin', 'Healing'], revive: ['Réanime', 'Revive'], guard: ['Protection', 'Protection'],
  buff: ['Renforcement', 'Buff'], melee: ['Contact', 'Melee'], radial: ['Autour de soi', 'Around self'],
  projectile: ['Projectile', 'Projectile'], beam: ['Rayon', 'Beam'], area: ['Zone', 'Area'],
  support: ['Soutien', 'Support'], control: ['Entrave', 'Control']
};

function FighterKit({ team, side, local, lang, portrait }) {
  const [selected, setSelected] = useState(() => Math.max(0, team.findIndex(actor => actor.active)));
  const actor = team[selected];
  const fr = lang === 'fr', cpu = side === 'cpu' && !local;
  const owner = cpu ? (fr ? 'IA' : 'CPU') : (fr ? 'J' : 'P') + (side === 'player' ? 1 : 2);
  const index = fr ? 0 : 1;
  if (!actor) return null;
  return <section className="fighter-kit" data-kit-side={side} data-kit-id={actor.id} aria-label={owner}>
    <div className="kit-roster">
      <b>{owner}</b>
      {team.map((fighter, i) => <button type="button" key={i} aria-pressed={selected === i}
        title={fighter.name} aria-label={fighter.name} onClick={() => setSelected(i)}>
        {portrait(side, i, fighter)}
      </button>)}
      <small>{actor.ko ? 'K.O.' : actor.active ? (fr ? 'En jeu' : 'Active') : (fr ? 'Réserve' : 'Reserve')}</small>
    </div>
    <h3>{actor.name}</h3>
    <small>{actor.universe}</small>
    {actor.moves.map(move => {
      const command = actions[move.type];
      const name = typeof move.name === 'string' ? move.name : move.name?.[lang];
      const kind = types[move.effect] || types[move.delivery];
      const facts = [
        kind?.[index],
        move.reduction != null && '−' + Math.round(100 * move.reduction) + (fr ? ' % dégâts' : '% damage'),
        move.cost > 0 && move.cost + (fr ? ' jauge' : ' meter'),
        move.cooldown > 0 && (fr ? 'Recharge ' : 'Cooldown ') + move.cooldown + ' s',
        move.remaining > 0 && Math.ceil(move.remaining) + (fr ? ' s restantes' : ' s left'),
        move.stock != null && 'Stock ' + move.stock,
        move.hitAt > 0 && (fr ? 'Départ ' : 'Startup ') + Math.round(1000 * move.hitAt) + ' ms'
      ].filter(Boolean);
      return <div className="kit-move" key={move.type} data-move={move.type}>
        <div>
          <strong>{name || command[index]}</strong>
          <small>{[name && command[index], ...facts].filter(Boolean).join(' · ')}</small>
        </div>
        {!cpu && <div className="kit-inputs"><kbd>{command[side === 'player' ? 2 : 3]}</kbd><kbd>{command[4]}</kbd></div>}
      </div>;
    })}
  </section>;
}

const sections = [['moves', 'Coups', 'Moves'], ['inputs', 'Commandes', 'Controls'],
  ['arena', 'Arène', 'Arena'], ['settings', 'Réglages', 'Settings']];

export default function FighterPause({ lang, teams, local, onResume, onExit, onLeave, portrait, arenaGuide,
  controls, place, showTouchControls, setShowTouchControls, pad }) {
  const [page, setPage] = useState('moves');
  const fr = lang === 'fr';
  const menuHint = pad ? 'Start' : fr ? 'Échap' : 'Esc';
  return <CombatDrawer open modal onClose={onResume} lang={lang} className="fighter-pause"
    title={place}>
    <nav className="fighter-pause-tabs" aria-label={fr ? 'Rubriques de la pause' : 'Pause sections'}>
      {sections.map(([id, french, english]) => <button type="button" key={id} data-page={id}
        aria-pressed={page === id} onClick={event => {
          setPage(id);
          event.currentTarget.closest('.combat-drawer-content').scrollTop = 0;
        }}>{fr ? french : english}</button>)}
    </nav>
    <div className="fighter-pause-body" data-current-page={page} key={page} tabIndex={0}>
      {page === 'moves' && <>
        <p className="kit-help"><span>{fr ? 'Choisis un portrait pour consulter ses coups.' : 'Select a portrait to see that fighter’s moves.'}</span>
          <kbd>{fr ? 'Clavier' : 'Keyboard'}</kbd> <kbd>{fr ? 'Manette' : 'Gamepad'}</kbd></p>
        <div className="fighter-kit-grid">
          {['player', 'cpu'].map(side => <FighterKit key={side} team={teams[side]} side={side}
            local={local} lang={lang} portrait={portrait}/>)}
        </div>
      </>}
      {page === 'inputs' && <>
        {controls}
        <FighterGamepadGuide lang={lang} opponentControl={local ? 'p2' : 'cpu'} />
      </>}
      {page === 'arena' && arenaGuide}
      {page === 'settings' && <>
        <label className="game-toggle-setting"><input type="checkbox" checked={showTouchControls}
          onChange={event => setShowTouchControls(event.target.checked)} />
          <span>{fr ? 'Afficher les commandes tactiles' : 'Show touch controls'}</span></label>
        <GameDisplaySettings lang={lang} />
      </>}
    </div>
    <div className="fighter-pause-actions">
      <small>{pad ? (fr ? 'LB / RB · Rubriques   LT / RT · Défiler   A · Choisir   B · Retour' : 'LB / RB · Sections   LT / RT · Scroll   A · Select   B · Back')
        : fr ? 'Tab · Naviguer' : 'Tab · Navigate'}</small>
      <button type="button" onClick={onExit || onLeave}>{onExit ? (fr ? 'Menu de session' : 'Session menu') :
        (fr ? 'Quitter le duel' : 'Leave duel')}</button>
      <button type="button" className="resume-duel" onClick={onResume}>{fr ? 'Reprendre' : 'Resume'} <kbd>{menuHint}</kbd></button>
    </div>
  </CombatDrawer>;
}
