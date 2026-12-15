import React from 'react';
import { fighterBonusText } from '../game/fighterArena.js';
import { fighterBranchKeys } from '../game/fighterChain.js';
import { fighterRiposteKeys, fighterStyleInfo } from '../game/fighterRhythm.js';
import { fighterRhythmCaptions } from '../game/fighterRhythmHud.js';
import './fighter-duel-hud.css';

const effects = {
  heal: ['Soigne le plus blessé', 'Heal lowest HP ally'],
  guard: ['Restaure et renforce la garde', 'Restore and fortify guard'],
  buff: ['Renforce les dégâts', 'Boost damage'],
  area: ['Zone fixe à esquiver', 'Dodgeable ground zone'],
  projectile: ['Projectile', 'Projectile'],
  melee: ['Corps à corps', 'Close strike']
};
const techniqueLabel = (technique, fr) =>
  effects[technique.effect === 'damage' ? technique.delivery : technique.effect]?.[fr ? 0 : 1] || technique.name;

export function FighterGamepadGuide({ lang, opponentControl }) {
  const fr = lang === 'fr';
  return <section className="fighter-pad-guide">
    <strong>{fr ? 'Manette standard' : 'Standard gamepad'} · {opponentControl === 'p2'
      ? (fr ? 'J1 et J2' : 'P1 and P2') : (fr ? 'J1' : 'P1')}</strong>
    <p>{fr ? 'Start ouvre et referme ce panneau. Utilise le stick gauche ou la croix pour te déplacer et t’accroupir.'
      : 'Start opens and closes this panel. Move and crouch with the left stick or D-pad.'}</p>
    <dl>{[
      ['A / ↑', fr ? 'Saut' : 'Jump'], ['LT', fr ? 'Garde' : 'Guard'],
      ['X / Y', fr ? 'Léger / lourd' : 'Light / heavy'], ['B', fr ? 'Technique' : 'Skill'],
      ['RT', fr ? 'Rupture' : 'Super'], ['LB / RB', fr ? 'Relais précédent / suivant' : 'Previous / next tag'],
      ['L3', fr ? 'Renfort' : 'Assist'], ['R3', fr ? 'Super de terrain' : 'Field super']
    ].map(([label, hint]) => <div key={label}><dt>{label}</dt><dd>{hint}</dd></div>)}</dl>
  </section>;
}

export function FighterChainGuide({ snapshot, lang, padHints = {} }) {
  const sides = ['player', 'cpu'].filter(side => snapshot[side]?.chainEnabled);
  if (!sides.length) return null;
  const fr = lang === 'fr';
  return <section className="fighter-rhythm-guide fighter-chain-guide">
    <strong>{fr ? 'Enchaînements' : 'Hit chains'}</strong>
    <p>{fr
      ? 'Si ton léger touche sans être bloqué, tu as 0,5 s pour enchaîner. Les touches dorées indiquent les suites possibles. Le lourd avance vers l’adversaire et le repousse. Trois coups maximum.'
      : 'Land an unblocked light hit to gain 0.5 s to follow up. Gold keys show available moves. Heavy steps in and knocks the opponent back. Up to three strikes.'}</p>
    <div>{sides.map(side => {
      const team = snapshot[side], technique = team.technique;
      const cpu = side === 'cpu' && snapshot.opponentControl !== 'p2';
      const [light, heavy, skill] = padHints[side] ? ['X', 'Y', 'B'] : side === 'player' ? ['F', 'G', 'H'] : ['P', 'M', 'L'];
      return <article key={side}>
        <b>{team.fighters[team.activeIndex]?.name}</b>
        <kbd>{cpu ? 'CPU' : [light, light, technique ? heavy + ' / ' + skill : heavy].join(' → ')}</kbd>
        {technique && <>
          <strong>{technique.name}</strong>
          <small>{techniqueLabel(technique, fr)} · {technique.cooldown} s</small>
          <small>{fr ? 'Coût de la technique' : 'Technique cost'} · 30 → 20 → 10 {fr ? 'après deux légers' : 'after two lights'}</small>
        </>}
      </article>;
    })}</div>
  </section>;
}

const percentage = value => Math.min(100, Math.max(0, value)) + '%';

function LandingBonus({ team, field, player, lang }) {
  const fr = lang === 'fr';
  const result = fighterBonusText(team.landingBonus, lang);
  return <div className="duel-landing" data-landing={field.id}>
    <span role="status" aria-live="polite" aria-atomic="true">
      {result && <><span className="gameplay-live-status">{player} </span>{result}</>}
    </span>
    {team.landingCooldown > 0
      ? <span>Recharge · {team.landingCooldown} s</span>
      : !result && <>
        <span>↓ <b>{fr ? 'Frein' : 'Brake'} </b>{fighterBonusText(field.short, lang)}</span>
        <span>↑ <b>{fr ? 'Saut long' : 'Long jump'} </b>{fighterBonusText(field.long, lang)}</span>
      </>}
  </div>;
}

function DuelSide({ team, assist, side, cpu, lang, gamepad, field }) {
  const actor = team.fighters[team.activeIndex];
  if (!actor || !team.rhythm) return null;
  const fr = lang === 'fr', reverse = side === 'cpu';
  const { rhythm, chain, technique } = team;
  const counters = fighterRiposteKeys(rhythm, reverse, gamepad);
  const [labelFr, labelEn, phaseColor] = fighterRhythmCaptions[
    rhythm.phase === 'opening' && !counters ? 'perfect' : rhythm.phase
  ];
  const phase = chain ? (fr ? 'SUITE' : 'LINK') : fr ? labelFr : labelEn;
  const keys = cpu ? '' : chain ? fighterBranchKeys(chain, reverse, gamepad) : rhythm.phase === 'opening' ? counters : '';
  const style = rhythm.canGuard ? fighterStyleInfo(rhythm.style, lang).name : fr ? 'Technique' : 'Skill';
  const health = 100 * actor.currentHp / actor.maxHp;
  const available = technique && technique.remaining <= 0 && technique.cost <= actor.meter;
  const player = cpu ? 'CPU' : (fr ? 'J' : 'P') + (reverse ? 2 : 1);
  const status = technique?.remaining > 0 ? (Math.ceil(technique.remaining * 10) / 10).toFixed(1) + ' s' : technique?.cost;
  const ready = actor.meter >= 100;
  return <div className="duel-side" data-side={side} data-gamepad={Boolean(gamepad)} data-phase={chain ? 'chain' : rhythm.phase}
    style={{ '--phase': chain ? '#ffd375' : phaseColor, '--life': health <= 25 ? '#ff816d' : '#60e4ba' }}>
    <div className="duel-name">
      <b>{player}</b><strong>{actor.name}</strong>
      <small>{style}</small>
      <output>{Math.ceil(actor.currentHp)}<span> / {actor.maxHp}</span></output>
    </div>
    <div className="duel-health" role="meter" aria-label={player + (fr ? ' PV' : ' HP')}
      aria-valuenow={Math.ceil(actor.currentHp)} aria-valuemin={0} aria-valuemax={actor.maxHp}>
      <i style={{ width: percentage(health) }}/>
    </div>
    <div className="duel-stock">
      <span>{gamepad ? '[LT]' : fr ? 'GARDE' : 'GUARD'} <b>{Math.floor(actor.guard)}</b></span>
      <i><em style={{ width: percentage(actor.guard) }}/></i>
      <span>{ready && !cpu ? gamepad ? '[RT]' : reverse ? '[O]' : '[R]' : fr ? 'JAUGE' : 'METER'} <b>{Math.floor(actor.meter)}</b></span>
      <i><em style={{ width: percentage(actor.meter) }}/></i>
    </div>
    <div className="duel-timing">
      <b>{phase}</b>{keys && <kbd>{keys}</kbd>}
      <span>{team.combo > 1 ? '×' + team.combo : ''}</span>
      {technique && <small data-ready={available}>
        {!cpu && <b>{gamepad ? 'B' : reverse ? 'L' : 'H'}</b>}<span>{technique.name}</span> {status}
      </small>}
      {!technique && actor.activeAbility && <small>{actor.activeAbility.name}</small>}
    </div>
    <div className="duel-identity">
      <span>{style}</span>
      <strong>{technique?.name || actor.activeAbility?.name || team.superName}</strong>
    </div>
    {field && <LandingBonus field={field} team={team} player={player} lang={lang}/>}
    <div className="duel-phase"><i style={{ width: percentage((chain?.progress ?? rhythm.progress) * 100) }}/></div>
    {assist?.id && <small className="duel-assist">{gamepad ? '[L3]' : fr ? 'RENFORT' : 'ASSIST'} · {assist.used ? '—' : Math.floor(assist.charge) + '%'}</small>}
  </div>;
}

export default function FighterDuelHud({ snapshot, lang, padHints = {}, field }) {
  if (!snapshot.player?.rhythm || !snapshot.cpu?.rhythm) return null;
  return <div className="fighter-duel-hud">
    <DuelSide field={field} team={snapshot.player} side="player" gamepad={padHints.player} lang={lang} assist={snapshot.assists?.player}/>
    <div className="duel-clock">
      <small>{lang === 'fr' ? 'MANCHE' : 'ROUND'} {snapshot.roundNumber}</small>
      <b data-low={snapshot.timer <= 10}>{snapshot.timer}</b>
      <span>{snapshot.roundWins.player} – {snapshot.roundWins.cpu}</span>
    </div>
    <DuelSide field={field} team={snapshot.cpu} side="cpu" gamepad={padHints.cpu} cpu={snapshot.opponentControl !== 'p2'} lang={lang} assist={snapshot.assists?.opponent}/>
  </div>;
}
