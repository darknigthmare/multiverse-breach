import { lightStage } from '../game/stageLighting.js';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import HeldControlButton from './HeldControlButton.jsx';
import { EngineFighter, resolveFighterCosmetics } from '../game/engineFighter';
import { readBrowserGamepads } from '../game/browserGamepads.js';
import FighterDistrictGuide from './FighterDistrictGuide.jsx';
import { fighterArena, fighterFieldChoices } from '../game/fighterArena.js';
import { DUEL_WIDTH, DUEL_HEIGHT, fighterViewport, observeFighterViewport } from '../game/fighterViewport.js';
import { createFighterGamepads, navigateFighterPause } from '../game/fighterGamepads.js';
import FighterDuelHud, { FighterChainGuide } from './FighterDuelHud.jsx';
import { fighterRiposteKeys, fighterRhythmStatus, fighterStyleInfo } from '../game/fighterRhythm.js';
import { createFighterHeldInputs, synchronizeFighterControlOwners } from '../game/fighterControlOwnership.js';
import { COMBAT_STEP_MS, createFixedStepClock } from '../game/fixedStepClock';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { ParticleSystem, getOpenAiBackdropSrc, drawUniverseBackground, preloadSpriteSheetSrcs } from '../game/renderer';
import { getRecentUniverseLevelProfile } from '../game/recentUniverseLevels';
import { getHeroSpriteSheetSrc, getSpritePreviewPosition, getSpriteSheetLayout } from '../game/spriteAssets';
import { resolveCharacterAnimationAsset } from '../game/combat/characterAnimationCatalog';
import { preloadCharacterSuperAssets } from '../game/combat/characterSuperVisuals';
import { getQuarantinedCanonSprite } from '../game/runtimeSpriteQuarantine.js';
import { getReviewedDcP0Bust } from '../game/historicalDcP0SpriteQuarantine.js';
import { getStarfireFighterCastAtlas } from '../game/combat/starfireFighterCast.js';
import { getUnlockableById } from '../game/universeUnlockables';
import { resolveActiveHudTheme } from '../game/cosmeticVisualAssets';
import sound from '../game/soundEngine';
import GameHudThemeLayer from './GameHudThemeLayer';
import CombatDrawer from './CombatDrawer.jsx';
import CombatResultDialog from './CombatResultDialog.jsx';
import FighterPause from './FighterPause.jsx';
import ReviewedActorPortrait from './ReviewedActorPortrait.jsx';
import './combat-immersion.css';
import './fighter-rhythm.css';

const CONTROL_KEYS = new Set([
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
  'q', 'Q', 'd', 'D', 'a', 'A', 'w', 'W', 'z', 'Z', 's', 'S',
  'e', 'E', 'f', 'F', 'g', 'G', 'h', 'H', 'r', 'R', 't', 'T',
  'y', 'Y',
  'j', 'J', 'k', 'K', 'l', 'L', 'i', 'I', 'u', 'U', 'o', 'O',
  'p', 'P', 'm', 'M', '1', '2', '3', '7', '8', '9', ' ', 'Shift'
]);

const DIFFICULTIES = [
  { id: 'training', label: { fr: 'ENTRAINEMENT', en: 'TRAINING' }, desc: { fr: 'IA lisible, degats reduits.', en: 'Readable AI, reduced damage.' } },
  { id: 'standard', label: { fr: 'STANDARD', en: 'STANDARD' }, desc: { fr: 'Pression et garde equilibrees.', en: 'Balanced pressure and guard.' } },
  { id: 'expert', label: { fr: 'EXPERT', en: 'EXPERT' }, desc: { fr: 'Reactions rapides, punition forte.', en: 'Fast reactions, heavy punishment.' } }
];

const emptySnapshot = {
  phase: 'idle',
  timer: 99,
  countdown: 3,
  roundNumber: 1,
  roundsToWin: 2,
  roundWins: { player: 0, cpu: 0 },
  presentation: null,
  announcement: '',
  combo: 0,
  maxCombo: 0,
  fieldSuperCharge: 0,
  fieldSuperUsed: false,
  fieldSuperId: null,
  opponentFieldSuperCharge: 0,
  opponentFieldSuperUsed: false,
  opponentFieldSuperId: null,
  assistCharge: 0,
  assistUsed: false,
  assistId: null,
  opponentAssistCharge: 0,
  opponentAssistUsed: false,
  opponentAssistId: null,
  opponentControl: 'cpu',
  fieldSupers: {
    player: { charge: 0, used: false, id: null },
    opponent: { charge: 0, used: false, id: null }
  },
  assists: {
    player: { charge: 0, used: false, ready: false, id: null },
    opponent: { charge: 0, used: false, ready: false, id: null }
  },
  cosmeticEvents: {
    intro: { active: false, remaining: 0, playerId: null, opponentId: null },
    assistId: null,
    koEffectId: null,
    victoryPoseId: null
  },
  player: { activeIndex: 0, tagCooldown: 0, fighters: [] },
  cpu: { activeIndex: 0, tagCooldown: 0, fighters: [] }
};

const hashValue = (value) => String(value).split('').reduce((total, char) => ((total * 33) + char.charCodeAt(0)) >>> 0, 5381);

const getLocalizedName = (entry, lang, fallback = '') => (
  entry?.name?.[lang]
  || entry?.name?.fr
  || entry?.name?.en
  || entry?.name
  || fallback
);

const resolveOwnedUnlockables = (kind, ids, hiddenSet) => (
  [...new Set(Array.isArray(ids) ? ids : [])]
    .map(id => getUnlockableById(kind, id))
    .filter(item => item && !hiddenSet.has(item.universe))
);

const scaleHeroForFight = (hero, level = 1) => {
  const safeLevel = Math.max(1, Number(level) || 1);
  const statFactor = 1 + (safeLevel - 1) * 0.1;
  return {
    ...hero,
    fighterLevel: safeLevel,
    stats: {
      hp: Math.round(hero.stats.hp * statFactor),
      atk: Math.round(hero.stats.atk * statFactor),
      def: Math.round(hero.stats.def * statFactor),
      spd: Math.round(hero.stats.spd * (1 + (safeLevel - 1) * 0.03))
    }
  };
};

function FighterPortrait({ hero, active = false, ko = false }) {
  const quarantine = getQuarantinedCanonSprite(hero);
  const artBlocked = Boolean(quarantine);
  const reviewedPortrait = getReviewedDcP0Bust(hero, quarantine);
  const src = artBlocked ? '' : getHeroSpriteSheetSrc(hero, 'melee');
  const layout = getSpriteSheetLayout(src);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!src) {
      setLoaded(false);
      return undefined;
    }
    let cancelled = false;
    const image = new Image();
    image.onload = () => { if (!cancelled) setLoaded(true); };
    image.onerror = () => { if (!cancelled) setLoaded(false); };
    image.src = src;
    return () => { cancelled = true; };
  }, [src]);
  const initials = String(hero?.name || '?').split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  const fallback = <b title={artBlocked ? 'Known noncanonical sprite quarantined for art review' : undefined}>{artBlocked ? 'ART' : initials}</b>;
  return (
    <span
      className={`fighter-portrait ${active ? 'active' : ''} ${ko ? 'ko' : ''}`}
      style={{
        position: reviewedPortrait ? 'relative' : undefined,
        backgroundImage: src && loaded ? `url("${src}")` : 'none',
        backgroundSize: `${layout.columns * 100}% ${layout.rows * 100}%`,
        backgroundPosition: getSpritePreviewPosition(layout),
        color: hero?.secondaryColor || '#39c5bb'
      }}
      aria-hidden="true"
    >
      {reviewedPortrait ? <ReviewedActorPortrait key={reviewedPortrait.sheet} portrait={reviewedPortrait} fallback={fallback} /> : !loaded && fallback}
    </span>
  );
}

function Lineup({ lang, heroes, side, snapshot, onTag, interactive = side === 'player', locked = false }) {
  const stateById = snapshot?.fighters || [];
  return (
    <div className={`fighter-lineup fighter-lineup-${side}`}>
      {heroes.map((hero, index) => {
        const state = stateById[index];
        const hpPct = state ? Math.max(0, Math.min(100, (state.currentHp / state.maxHp) * 100)) : 100;
        return (
          <button
            key={`${side}-${hero.id}-${index}`}
            type="button"
            aria-label={hero.name}
            className={`${state?.active ? 'active' : ''} ${state?.ko ? 'ko' : ''}`}
            disabled={locked || !interactive || state?.canTag !== true}
            onClick={() => onTag?.(index)}
            title={interactive
              ? (lang === 'fr' ? `Appelle ${hero.name} dans l arene.` : `Tag ${hero.name} into the arena.`)
              : (lang === 'fr' ? 'Equipe adverse controlee par A.R.C.A.' : 'Opponent team controlled by A.R.C.A.')}
          >
            <FighterPortrait hero={hero} active={state?.active} ko={state?.ko} />
            <span>
              <strong>{hero.name}</strong>
              <small>{state?.ko ? 'KO' : `LV ${hero.fighterLevel || 1}`}</small>
              <i><b style={{ width: `${hpPct}%` }} /></i>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function FighterLoadoutSelect({
  label,
  value,
  onChange,
  options,
  defaultLabel,
  emptyLabel
}) {
  return (
    <label style={{ minWidth: 0, display: 'grid', gap: 6 }}>
      <span className="fighter-section-label">{label}</span>
      <select
        value={value}
        onChange={event => onChange(event.target.value || null)}
        style={{
          width: '100%',
          minHeight: 38,
          padding: '8px 10px',
          border: '1px solid rgba(57, 197, 187, 0.32)',
          borderRadius: 4,
          background: 'rgba(0, 0, 0, 0.58)',
          color: '#e8ffff',
          font: "10px 'Share Tech Mono', monospace"
        }}
      >
        <option value="">{defaultLabel}</option>
        {options.map(option => (
          <option key={option.id} value={option.id}>{option.label}</option>
        ))}
      </select>
      <small style={{ color: '#8fa8ad', fontSize: 9 }}>
        {options.length ? `${options.length} ${options.length > 1 ? 'signatures' : 'signature'}` : emptyLabel}
      </small>
    </label>
  );
}

function FighterAssistPanel({
  lang,
  playerLabel,
  assist,
  state,
  ready,
  onTrigger
}) {
  const charge = Math.max(0, Math.min(100, Number(state?.charge) || 0));
  return (
    <section>
      <div className="fighter-side-heading">
        <span>{playerLabel}</span>
        <b>
          {!assist
            ? (lang === 'fr' ? 'VIDE' : 'EMPTY')
            : state?.used
              ? (lang === 'fr' ? 'UTILISE' : 'USED')
              : `${Math.floor(charge)}%`}
        </b>
      </div>
      <strong style={{ display: 'block', margin: '8px 0 6px', color: assist?.color || '#8fa8ad', fontSize: 10 }}>
        {assist
          ? getLocalizedName(assist, lang, assist.universe)
          : (lang === 'fr' ? 'Aucun assist equipe' : 'No assist equipped')}
      </strong>
      <div
        role="progressbar"
        aria-label={playerLabel}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.floor(charge)}
        style={{ height: 7, overflow: 'hidden', background: 'rgba(255, 255, 255, 0.1)' }}
      >
        <i
          style={{
            width: `${charge}%`,
            height: '100%',
            display: 'block',
            background: assist?.color || '#8fa8ad',
            boxShadow: ready ? `0 0 12px ${assist?.color || '#39c5bb'}` : 'none'
          }}
        />
      </div>
      <button
        type="button"
        className="btn-retro"
        disabled={!ready}
        onClick={onTrigger}
        style={{ width: '100%', marginTop: 8 }}
      >
        {lang === 'fr' ? 'Appeler le renfort' : 'Call assist'}
      </button>
    </section>
  );
}

// The second finger of a direction + jump chord does not produce a click
// on all touch devices. Fire on press, with click-only assistive activation.
function FighterJumpButton({ title, disabled, onJump }) {
  return <HeldControlButton title={title} aria-label={title} data-action="jump" disabled={disabled}
    onInput={(_, phase) => { if (phase === 'down') onJump(); }}
    onClick={event => { if (event.detail === 0) onJump(); }}>&uarr;</HeldControlButton>;
}

const actionIcons = {
  light: 'M14 2 4 14h7l-1 8 10-13h-7z',
  heavy: 'M12 3 20 8v8l-8 5-8-5V8z M8 10l4 4 4-4',
  special: 'M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z',
  super: 'M12 2l3 6 7-2-3 6 3 6-7-2-3 6-3-6-7 2 3-6-3-6 7 2z M12 11v2',
  field: 'M2 9l10-5 10 5-10 5z M2 14l10 5 10-5',
  assist: 'M12 4v16 M4 12h16',
  guard: 'M12 2 20 5v6c0 5-4 9-8 11-4-2-8-6-8-11V5z'
};

function TouchGlyph({ action, text }) {
  return <span className="fighter-touch-glyph" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d={actionIcons[action]}/>
    </svg>
    {text}
  </span>;
}

function FighterTouchSeat({ side, lang, team, shot, disabled, assist, assistReady, fieldReady, hasField,
  setHeldInput, triggerAction, triggerFieldSuper, triggerAssist }) {
  const fr = lang === 'fr';
  const seat = (fr ? 'J' : 'P') + (side === 'player' ? '1' : '2');
  const hold = action => (source, phase) => setHeldInput(action, phase === 'down', side, source);
  const direction = (action, title, glyph) => <HeldControlButton title={title} aria-label={seat + ' · ' + title}
    disabled={disabled} data-action={action} onInput={hold(action)}>{glyph}</HeldControlButton>;
  const skill = team.technique?.name;
  const actions = [
    ['light', fr ? 'Léger' : 'Light', fr ? 'Attaque légère' : 'Light attack'],
    ['heavy', fr ? 'Lourd' : 'Heavy', fr ? 'Attaque lourde' : 'Heavy attack', shot?.remaining === 0],
    ['special', fr ? 'Tech.' : 'Skill', skill || (fr ? 'Technique' : 'Skill'), shot?.remaining === 0],
    ['super', 'Super', team.superName || (fr ? 'Rupture' : 'Super'), !team.superReady],
    ...(hasField ? [['field', fr ? 'Zone' : 'Field', fr ? 'Super de terrain' : 'Field super', !fieldReady]] : []),
    ...(assist ? [['assist', fr ? 'Aide' : 'Assist', fr ? 'Appeler un renfort' : 'Call assist', !assistReady]] : [])
  ];
  return <>
    <div data-seat={side} aria-label={(fr ? 'Déplacement ' : 'Movement ') + seat}>
      <span>{seat}</span>
      {direction('left', fr ? 'Gauche' : 'Left', '←')}
      {direction('down', fr ? 'Accroupi' : 'Crouch', '↓')}
      <FighterJumpButton title={seat + (fr ? ' · Saut' : ' · Jump')} disabled={disabled} onJump={() => triggerAction('jump', side)} />
      {direction('right', fr ? 'Droite' : 'Right', '→')}
      {direction('guard', fr ? 'Garde' : 'Guard', <TouchGlyph action="guard" text={fr ? 'Garde' : 'Guard'}/>)}
    </div>
    <div data-seat={side} aria-label={'Actions ' + seat}>
      <span>{seat}</span>
      {actions.map(([type, label, name, locked]) => <button type="button" key={type} data-action={type}
        data-follow={Boolean(team.chain?.[type] || (team.rhythm?.phase === 'opening' && team.rhythm[type]))}
        aria-label={seat + ' · ' + name} title={name} disabled={disabled || locked}
        onClick={() => type === 'field' ? triggerFieldSuper(side) : type === 'assist' ? triggerAssist(side) : triggerAction(type, side)}>
        <TouchGlyph action={type} text={label}/>
      </button>)}
    </div>
  </>;
}

function FighterRhythmGuide({ lang, opponentControl, snapshot, padHints }) {
  const fr = lang === 'fr';
  const sides = ['player', 'cpu'].filter(side => snapshot[side]?.rhythm);
  if (!sides.length) return null;
  return <section className="fighter-rhythm-guide">
    <strong>{fr ? 'Parade et riposte' : 'Parry and riposte'}</strong>
    <p>{fr
      ? 'La barre orange se remplit avant le coup. Face à une frappe simple ou un projectile ordinaire, lève la garde juste avant l’impact. Le violet montre la récupération.'
      : 'The orange bar fills before a strike. Face an ordinary strike or projectile and guard just before impact. Purple shows recovery.'}</p>
    <p>{fr
      ? 'Après une parade, tu as 0,6 s pour riposter. Un coup léger prolonge l’étourdissement. Un coup lourd use davantage la garde. Relâche puis relève la garde pour parer à nouveau.'
      : 'After a parry you have 0.6 s to respond. Light hits extend stun. Heavy hits drain more guard. Release and press guard again to parry another hit.'}</p>
    <div>{sides.map(side => {
      const team = snapshot[side];
      const actor = team.fighters[team.activeIndex];
      const info = fighterStyleInfo(team.rhythm.style, lang);
      const cpu = side === 'cpu' && opponentControl !== 'p2';
      const replies = fighterRiposteKeys(team.rhythm, side === 'cpu', padHints[side]);
      const guard = padHints[side] ? 'LT' : side === 'player' ? 'E' : 'U';
      const keys = cpu ? 'CPU' : replies ? `${guard} → ${replies}` : guard;
      return <article key={side}>
        <b>{actor?.name} · {team.rhythm.canGuard ? info.name : fr ? 'Défense personnelle' : 'Personal defence'}</b>
        {team.rhythm.canGuard ? <>
          <kbd>{keys}</kbd>
          <small>{fr
            ? `Parade ${info.windowMs} ms · +${info.restore} garde`
            : `Parry ${info.windowMs} ms · +${info.restore} guard`}</small>
          {!replies && <small>{fr ? 'Parade seule, sans riposte offensive.' : 'Parry only, no offensive riposte.'}</small>}
          {team.rhythm.heavy && <small>{fr ? `Coup lourd +${info.pressure} contre la garde.` : `Heavy +${info.pressure} against guard.`}</small>}
          {team.rhythm.light && <small>{fr
            ? `Riposte légère avec avancée de ${info.step} px maximum au contact ou recul si le coup lance un projectile.`
            : `Light riposte steps in up to ${info.step} px for contact or steps back for a projectile.`}</small>}
        </> : <small>{fr ? 'La technique défensive de ce combattant remplace la parade.' : "This fighter’s own defence replaces the timed parry."}</small>}
      </article>;
    })}</div>
  </section>;
}

export default function FighterMode({
  lang = 'fr',
  heroes = [],
  unlockedHeroes = [],
  activeTeam = [],
  heroLevels = {},
  fighterCareer = {},
  portalCollection = {},
  setPortalCollection = () => {},
  hiddenUniverses = [],
  disabledAssets = {},
  onMatchComplete,
  customConfig = null,
  onExit,
  onSessionStart,
  onSessionEnd,
  sessionPaused: externalSessionPaused = false,
  onPauseRequest,
  sessionExitRequest = 0,
  dedicatedSession = false
}) {
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [pauseTeams, setPauseTeams] = useState(null);
  const [showTouchControls, setShowTouchControls] = useState(() => typeof window !== 'undefined' && (window.matchMedia?.('(any-pointer: coarse)')?.matches || window.innerWidth < 760));
  const sessionPaused = externalSessionPaused || ['controls', 'leave'].includes(activeDrawer);
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const langRef = useRef(lang);
  const padsRef = useRef(null);
  const [padHints, setPadHints] = useState({ player: false, cpu: false });
  const inputRef = useRef({ player: {}, cpu: {} });
  const inputOwnersRef = useRef(null);
  const heldInputsRef = useRef(null);
  if (!heldInputsRef.current) heldInputsRef.current = createFighterHeldInputs();
  const onMatchCompleteRef = useRef(onMatchComplete);
  const onSessionEndRef = useRef(onSessionEnd);
  const sessionPausedRef = useRef(sessionPaused);
  const simulationClockRef = useRef(null);
  const nextMatchSetupRef = useRef(null);
  const sessionExitRequestRef = useRef(sessionExitRequest);
  const [difficulty, setDifficulty] = useState('standard');
  const [opponentSeed, setOpponentSeed] = useState(1);
  const [matchNonce, setMatchNonce] = useState(0);
  const [matchStarted, setMatchStarted] = useState(Boolean(customConfig?.autoStart));
  const [summary, setSummary] = useState(null);
  const [runtimeError, setRuntimeError] = useState(false);
  const [snapshot, setSnapshot] = useState(emptySnapshot);
  const isCustomBattle = Boolean(customConfig);
  const activeHudTheme = resolveActiveHudTheme(portalCollection, hiddenUniverses);
  const opponentControl = customConfig?.opponentControl === 'p2' ? 'p2' : 'cpu';
  const fighterCosmetics = useMemo(
    () => resolveFighterCosmetics(customConfig?.cosmetics),
    [customConfig?.cosmetics]
  );
  const configuredDifficulty = DIFFICULTIES.some(option => option.id === customConfig?.difficulty)
    ? customConfig.difficulty
    : difficulty;

  useEffect(() => {
    onMatchCompleteRef.current = onMatchComplete;
  }, [onMatchComplete]);

  useEffect(() => {
    onSessionEndRef.current = onSessionEnd;
  }, [onSessionEnd]);

  useEffect(() => {
    langRef.current = lang;
    if (engineRef.current) engineRef.current.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (externalSessionPaused) setActiveDrawer(null);
  }, [externalSessionPaused]);

  const pauseDuel = () => {
    const engine = engineRef.current;
    if (!engine || engine.finished || engine.disposed || sessionPausedRef.current || document.hidden) return;
    // Capture the exact active pair, even on a tag between HUD snapshots.
    setPauseTeams({ player: engine.getMoveList('player'), cpu: engine.getMoveList('cpu') });
    setSnapshot(engine.getSnapshot());
    sessionPausedRef.current = true;
    simulationClockRef.current?.reset();
    engine.setPaused(true);
    setActiveDrawer('controls');
  };

  useEffect(() => {
    if (!matchStarted || summary || externalSessionPaused || runtimeError) return;
    const onPauseKey = event => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      // P is the second player's light attack. Escape and Pause work in both formats.
      const shortcut = event.key === 'Escape' || event.key === 'Pause' ||
        (event.key.toLowerCase() === 'p' && opponentControl !== 'p2');
      if (!shortcut || activeDrawer === 'leave') return;
      if (event.key === 'Escape' && activeDrawer === 'arsenal') return;
      if (event.key !== 'Escape' && (event.target?.isContentEditable || ['TEXTAREA', 'SELECT'].includes(event.target?.tagName))) return;
      event.stopPropagation();
      event.preventDefault();
      if (activeDrawer === 'controls') setActiveDrawer(null);
      else pauseDuel();
    };
    window.addEventListener('keydown', onPauseKey);
    return () => window.removeEventListener('keydown', onPauseKey);
  }, [activeDrawer, externalSessionPaused, matchStarted, summary, runtimeError, opponentControl]);

  // Le shell du hub pilote la pause sans reconstruire le moteur du duel.
  useEffect(() => {
    sessionPausedRef.current = sessionPaused;
    simulationClockRef.current?.reset();
    padsRef.current?.reset();
    engineRef.current?.setPaused(sessionPaused || document.hidden);
    if (sessionPaused) {
      heldInputsRef.current.clear();
      inputRef.current = { player: {}, cpu: {} };
    }
  }, [sessionPaused]);

  // Une demande de sortie confirmee depuis le menu pause ramene le duel au lobby.
  useEffect(() => {
    if (sessionExitRequestRef.current === sessionExitRequest) return;
    sessionExitRequestRef.current = sessionExitRequest;
    engineRef.current?.dispose();
    setActiveDrawer(null);
    setMatchStarted(false);
    setSummary(null);
    setSnapshot(emptySnapshot);
    heldInputsRef.current.clear();
    inputRef.current = { player: {}, cpu: {} };
    onSessionEndRef.current?.({ reason: 'abandoned' });
  }, [sessionExitRequest]);

  useEffect(() => {
    if (customConfig?.autoStart) setMatchStarted(true);
  }, [customConfig?.autoStart]);

  const hiddenSet = useMemo(() => new Set(hiddenUniverses), [hiddenUniverses]);
  const disabledStageSet = useMemo(
    () => new Set((disabledAssets.stages || []).map(String)),
    [disabledAssets.stages]
  );
  const ownedArchives = useMemo(() => (
    (Array.isArray(portalCollection.archives) ? portalCollection.archives : [])
      .filter(archive => (
        archive?.id
        && !hiddenSet.has(archive.universe)
        && !disabledStageSet.has(String(archive.id))
      ))
  ), [disabledStageSet, hiddenSet, portalCollection.archives]);
  const ownedBattleMusic = useMemo(
    () => resolveOwnedUnlockables('battleMusic', portalCollection.battleMusic, hiddenSet),
    [hiddenSet, portalCollection.battleMusic]
  );
  const ownedStageMusic = useMemo(
    () => resolveOwnedUnlockables('stageMusic', portalCollection.stageMusic, hiddenSet),
    [hiddenSet, portalCollection.stageMusic]
  );
  const ownedFieldSupers = useMemo(
    () => resolveOwnedUnlockables('fieldSuper', portalCollection.fieldSupers, hiddenSet),
    [hiddenSet, portalCollection.fieldSupers]
  );
  const customLoadout = portalCollection.customLoadout || {};
  const configValue = (key, fallback) => (
    customConfig && Object.prototype.hasOwnProperty.call(customConfig, key)
      ? customConfig[key]
      : fallback
  );
  const selectedArchiveId = configValue('archiveId', customLoadout.archive);
  const selectedBattleMusicId = configValue('battleMusicId', customLoadout.battleMusic);
  const selectedStageMusicId = configValue('stageMusicId', customLoadout.stageMusic);
  const selectedFieldSuperId = configValue('fieldSuperId', customLoadout.fieldSuper);
  const activeArchive = useMemo(
    () => ownedArchives.find(archive => archive.id === selectedArchiveId) || null,
    [ownedArchives, selectedArchiveId]
  );
  const activeBattleMusic = useMemo(
    () => ownedBattleMusic.find(track => track.id === selectedBattleMusicId) || null,
    [ownedBattleMusic, selectedBattleMusicId]
  );
  const activeStageMusic = useMemo(
    () => ownedStageMusic.find(track => track.id === selectedStageMusicId) || null,
    [ownedStageMusic, selectedStageMusicId]
  );
  const activeFieldSuper = useMemo(
    () => ownedFieldSupers.find(fieldSuper => fieldSuper.id === selectedFieldSuperId) || null,
    [ownedFieldSupers, selectedFieldSuperId]
  );

  const updateCustomLoadout = (slot, id) => {
    setPortalCollection(previous => ({
      ...(previous || {}),
      customLoadout: {
        ...(previous?.customLoadout || {}),
        [slot]: id || null
      }
    }));
    sound.playSfx('click');
  };

  const unlockedSet = useMemo(() => new Set(unlockedHeroes), [unlockedHeroes]);
  const playerHeroes = useMemo(() => {
    const configuredIds = Array.isArray(customConfig?.playerTeamIds)
      ? customConfig.playerTeamIds
      : [];
    const sourceIds = configuredIds.length ? configuredIds : activeTeam;
    const selected = sourceIds
      .map(id => heroes.find(hero => hero.id === id))
      .filter(hero => hero && (
        configuredIds.length
        || hero.id === 'player_anchor'
        || unlockedSet.has(hero.id)
      ))
      .slice(0, 3);
    const fallback = heroes.find(hero => unlockedSet.has(hero.id)) || heroes[0];
    return (selected.length ? selected : [fallback].filter(Boolean))
      .map(hero => scaleHeroForFight(hero, heroLevels[hero.id] || 1));
  }, [activeTeam, customConfig?.playerTeamIds, heroLevels, heroes, unlockedSet]);

  const averageLevel = useMemo(() => Math.max(1, Math.round(
    playerHeroes.reduce((total, hero) => total + (hero.fighterLevel || 1), 0) / Math.max(1, playerHeroes.length)
  )), [playerHeroes]);

  const opponentHeroes = useMemo(() => {
    const configuredIds = Array.isArray(customConfig?.opponentTeamIds)
      ? customConfig.opponentTeamIds
      : [];
    if (configuredIds.length) {
      return configuredIds
        .map(id => heroes.find(hero => hero.id === id))
        .filter(Boolean)
        .slice(0, 3)
        .map(hero => scaleHeroForFight(hero, heroLevels[hero.id] || averageLevel));
    }
    const selectedIds = new Set(playerHeroes.map(hero => hero.id));
    let pool = heroes.filter(hero => !selectedIds.has(hero.id));
    if (pool.length < playerHeroes.length) pool = heroes;
    const sorted = [...pool].sort((left, right) => {
      const leftScore = hashValue(`${opponentSeed}-${left.id}`);
      const rightScore = hashValue(`${opponentSeed}-${right.id}`);
      return leftScore - rightScore;
    });
    return sorted.slice(0, Math.max(1, playerHeroes.length)).map(hero => scaleHeroForFight(hero, averageLevel));
  }, [averageLevel, customConfig?.opponentTeamIds, heroLevels, heroes, opponentSeed, playerHeroes]);

  const district = customConfig?.fighterDistrict;
  const availableDistrict = district && !hiddenSet.has(district) && heroes.some(hero =>
    hero.universe === district && (hero.id === 'player_anchor' || unlockedSet.has(hero.id))
    && !disabledAssets.heroes?.includes(hero.id)
  ) ? district : null;
  const arenaUniverse = useMemo(() => (
    availableDistrict || activeArchive?.universe
      || playerHeroes.find(hero => getRecentUniverseLevelProfile(hero.universe))?.universe
      || opponentHeroes.find(hero => getRecentUniverseLevelProfile(hero.universe))?.universe
      || playerHeroes.find(hero => hero.universe)?.universe
      || opponentHeroes.find(hero => hero.universe)?.universe
      || 'Nexus de Convergence'
  ), [activeArchive, availableDistrict, opponentHeroes, playerHeroes]);
  const arenaLevelProfile = useMemo(() => getRecentUniverseLevelProfile(arenaUniverse), [arenaUniverse]);
  const arena = useMemo(() => fighterArena(arenaUniverse, arenaLevelProfile?.material, 960), [arenaLevelProfile, arenaUniverse]);
  const fighterMusicStage = useMemo(() => ({
    id: `fighter-${arenaUniverse}-${opponentHeroes.map(hero => hero.id).join('-') || 'echo'}`,
    name: arenaLevelProfile?.combat?.name || `A.R.C.A. Impact Arena - ${arenaUniverse}`,
    universe: arenaUniverse,
    mode: 'Fighter',
    bossName: opponentHeroes.length === 1 ? opponentHeroes[0]?.name : '',
    tags: ['duel', 'loreArena']
  }), [arenaLevelProfile, arenaUniverse, opponentHeroes]);
  const battleMusicStage = useMemo(() => (
    activeBattleMusic
      ? {
          ...activeBattleMusic.musicStage,
          name: getLocalizedName(activeBattleMusic, lang, activeBattleMusic.musicStage?.name),
          bossName: opponentHeroes.length === 1 ? opponentHeroes[0]?.name : ''
        }
      : fighterMusicStage
  ), [activeBattleMusic, fighterMusicStage, lang, opponentHeroes]);
  const lobbyMusicStage = useMemo(() => (
    activeStageMusic
      ? {
          ...activeStageMusic.musicStage,
          name: getLocalizedName(activeStageMusic, lang, activeStageMusic.musicStage?.name)
        }
      : {
          ...fighterMusicStage,
          id: `fighter-lobby-${fighterMusicStage.id}`,
          tags: ['customStage', 'loreArena']
        }
  ), [activeStageMusic, fighterMusicStage, lang]);

  useEffect(() => {
    if (matchStarted) return undefined;
    sound.playStageBgm(lobbyMusicStage, activeStageMusic?.state || 'grid');
    return () => sound.stopBgm();
  }, [activeStageMusic, lobbyMusicStage, matchStarted]);

  // Parent navigation, pause and reward writes can rebuild equivalent objects.
  // Stage the next configuration separately; only an explicit match boundary
  // owns the engine lifetime. In-flight actions/results must survive re-renders.
  useEffect(() => {
    nextMatchSetupRef.current = {
      activeBattleMusic,
      activeFieldSuper,
      arenaLevelProfile,
      arenaUniverse,
      battleMusicStage,
      configuredDifficulty,
      fighterCosmetics,
      fighterMusicStage,
      roundsToWin: customConfig?.roundsToWin || 2,
      isCustomBattle,
      opponentControl,
      opponentHeroes,
      playerHeroes
    };
  }, [
    activeBattleMusic,
    activeFieldSuper,
    arenaLevelProfile,
    arenaUniverse,
    battleMusicStage,
    configuredDifficulty,
    customConfig?.roundsToWin,
    fighterCosmetics,
    fighterMusicStage,
    isCustomBattle,
    opponentControl,
    opponentHeroes,
    playerHeroes
  ]);
  const matchReady = playerHeroes.length > 0 && opponentHeroes.length > 0;

  useEffect(() => {
    if (!matchStarted || !matchReady) return undefined;
    const {
      activeBattleMusic,
      activeFieldSuper,
      arenaLevelProfile,
      arenaUniverse,
      battleMusicStage,
      configuredDifficulty,
      fighterCosmetics,
      fighterMusicStage,
      roundsToWin,
      isCustomBattle,
      opponentControl,
      opponentHeroes,
      playerHeroes
    } = nextMatchSetupRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    heldInputsRef.current.clear();
    inputRef.current = { player: {}, cpu: {} };
    setSummary(null);
    setSnapshot(emptySnapshot);
    const cosmeticSpriteSheets = ['player', 'cpu'].flatMap(side => (
      Object.values(fighterCosmetics[side] || {})
        .map(cosmetic => cosmetic?.animation?.sheet || cosmetic?.visual?.sheet)
        .filter(Boolean)
    ));
    preloadSpriteSheetSrcs([
      ...playerHeroes.map(hero => getHeroSpriteSheetSrc(hero, 'melee')),
      ...opponentHeroes.map(hero => getHeroSpriteSheetSrc(hero, 'melee')),
      ...[...playerHeroes, ...opponentHeroes].map(hero => resolveCharacterAnimationAsset(hero)?.sheet).filter(Boolean),
      ...[...playerHeroes, ...opponentHeroes].map(hero => getStarfireFighterCastAtlas(hero)?.sheet).filter(Boolean),
      ...cosmeticSpriteSheets
    ]);

    const particles = new ParticleSystem();
    preloadCharacterSuperAssets([...playerHeroes, ...opponentHeroes]);
    let active = true;
    setRuntimeError(false);
    const engine = new EngineFighter(
      DUEL_WIDTH,
      DUEL_HEIGHT,
      playerHeroes,
      opponentHeroes,
      particles,
      type => sound.playSfx(type),
      (result, report) => {
        if (!active || engine.disposed) return;
        const resolved = {
          ...report,
          result,
          rewards: isCustomBattle
            ? { gold: 0, shards: 0, seasonXp: 0 }
            : report.rewards
        };
        setActiveDrawer(null);
        setSummary(resolved);
        setSnapshot(engine.getSnapshot());
        sound.setStageMusicState(result, { ...battleMusicStage, result });
        onMatchCompleteRef.current?.(resolved);
        // Keep the dedicated scene mounted until the player acknowledges the
        // result. Rewards are still reported once by onMatchComplete above.
      },
      {
        difficulty: configuredDifficulty,
        lang: langRef.current,
        opponentControl,
        universe: arenaUniverse,
        levelProfile: arenaLevelProfile,
        fieldSuper: activeFieldSuper,
        fieldSupers: {
          player: activeFieldSuper,
          opponent: opponentControl === 'p2' ? activeFieldSuper : null
        },
        cosmetics: fighterCosmetics,
        roundsToWin
      }
    );
    engineRef.current = engine;
    synchronizeFighterControlOwners(engine, inputRef, inputOwnersRef, heldInputsRef.current);
    engine.setPaused(sessionPausedRef.current || document.hidden);
    sound.playStageBgm(battleMusicStage, activeBattleMusic?.state || 'battle');

    const viewport = observeFighterViewport(canvas);
    let camera;
    const gamepads = createFighterGamepads();
    padsRef.current = gamepads;
    setPadHints({ player: false, cpu: false });
    let focused = true;
    const connected = { player: false, cpu: false };
    const onFocus = () => { focused = true; gamepads.reset(); };
    const onDisconnect = event => gamepads.reset(event.gamepad?.index);
    let animationId = 0;
    const simulationClock = createFixedStepClock();
    simulationClockRef.current = simulationClock;
    let snapshotClock = 0;
    let playerCue, opponentCue;
    const hudCue = actor => actor?.chain || (actor && fighterRhythmStatus(actor).phase);
    let visualElapsedSeconds = 0;
    const readReducedMotion = createReducedMotionReader();
    const loop = now => {
      if (!active || engine.disposed) return;
      try {
        const isPaused = sessionPausedRef.current || document.hidden;
        if (engine.paused !== isPaused) engine.setPaused(isPaused);
        const pads = gamepads.read(engine, focused && !document.hidden ? readBrowserGamepads() : [], isPaused);
        for (const side of ['player', 'cpu']) {
          if (pads[side]?.used || (connected[side] && !pads[side])) {
            const usingPad = Boolean(pads[side]);
            setPadHints(prev => prev[side] === usingPad ? prev : { ...prev, [side]: usingPad });
          }
          connected[side] = Boolean(pads[side]);
        }
        if (pads.menu) {
          if (isPaused) setActiveDrawer(current => current === 'controls' || current === 'leave' ? null : current);
          else pauseDuel();
          animationId = requestAnimationFrame(loop);
          return;
        }
        if (isPaused && pads.navigation) navigateFighterPause(canvas.closest('.fighter-mode-shell'), pads.navigation);
        const steps = simulationClock.advance(now, { paused: sessionPausedRef.current || document.hidden });
        const dt = steps * COMBAT_STEP_MS / 1000;
        if (sessionPausedRef.current || document.hidden) {
          animationId = requestAnimationFrame(loop);
          return;
        }
        synchronizeFighterControlOwners(engine, inputRef, inputOwnersRef, heldInputsRef.current);
        for (const side of ['player', 'cpu']) {
          engine.setSideInput(side, pads[side] ? { ...inputRef.current[side], ...pads[side].movement } : inputRef.current[side]);
        }
        for (let step = 0; step < steps; step += 1) {
          engine.update(COMBAT_STEP_MS / 1000);
          synchronizeFighterControlOwners(engine, inputRef, inputOwnersRef, heldInputsRef.current);
          particles.update();
        }
        visualElapsedSeconds += dt;
        const ctx = canvas.getContext('2d');
        if (ctx && viewport.size.width) {
          const reducedMotion = readReducedMotion();
          camera = fighterViewport(viewport.size, engine, camera, dt, reducedMotion);
          const { scale, x, y } = camera;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          // The panorama follows the floor line and is cropped once, without
          // stretching the sprites or painting a second backdrop in CSS.
          const panoramaHeight = Math.ceil((y + engine.groundY * scale) / .80);
          drawUniverseBackground(ctx, arenaUniverse, canvas.width, panoramaHeight, 'Combat', {
            stage: fighterMusicStage,
            elapsedSeconds: visualElapsedSeconds,
            reducedMotion
          });
          lightStage(ctx,canvas.width,panoramaHeight,fighterMusicStage?.accent,visualElapsedSeconds,reducedMotion);
          ctx.save();
          ctx.setTransform(scale, 0, 0, scale, x, y);
          engine.draw(ctx, visualElapsedSeconds * 60, { reducedMotion, canvasCaptions: false, externalHud: true, camera });
          particles.draw(ctx);
          ctx.restore();
        }
        snapshotClock += dt;
        // Update immediately at phase boundaries, including the short
        // impact freeze where either player may buffer a single follow-up.
        const player = engine.getActive('player'), cpu = engine.getActive('cpu');
        const nextPlayer = hudCue(player), nextOpponent = hudCue(cpu);
        const timing = player?.action || cpu?.action || player?.chain || cpu?.chain;
        if (snapshotClock >= (timing ? 0.05 : 0.1) || playerCue !== nextPlayer || opponentCue !== nextOpponent) {
          playerCue = nextPlayer;
          opponentCue = nextOpponent;
          snapshotClock = 0;
          setSnapshot(engine.getSnapshot());
        }
        animationId = requestAnimationFrame(loop);
      } catch (error) {
        // A stopped renderer must not leave inputs active or award a victory.
        console.error('Fighter render loop failed', error);
        engine.dispose();
        heldInputsRef.current.clear();
        inputRef.current = { player: {}, cpu: {} };
        setRuntimeError(true);
        if (!engine.completionReported) onSessionEndRef.current?.({ reason: 'error' });
      }
    };
    animationId = requestAnimationFrame(loop);

    const clearInputs = () => {
      gamepads.reset();
      heldInputsRef.current.clear();
      inputRef.current = { player: {}, cpu: {} };
      engine.clearInputs();
    };
    const onBlur = () => { focused = false; clearInputs(); };
    const setHeldInputForSide = (side, control, event) => {
      synchronizeFighterControlOwners(engine, inputRef, inputOwnersRef, heldInputsRef.current);
      heldInputsRef.current.holdKey(event, side, control);
      inputRef.current = heldInputsRef.current.snapshot();
    };
    const onKeyDown = event => {
      if (event.repeat || event.defaultPrevented || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName) || event.target?.isContentEditable || event.target?.closest?.('[data-combat-drawer].is-paused')) return;
      if ([' ', 'Enter'].includes(event.key) && event.target?.closest?.('button')) return;
      if (!CONTROL_KEYS.has(event.key) || (opponentControl !== 'p2' && event.key.toLowerCase() === 'p')) return;
      if (sessionPausedRef.current || document.hidden || engine.disposed || engine.finished) return;
      event.preventDefault();
      const key = event.key.toLowerCase();
      const side = opponentControl === 'p2' && (key.startsWith('arrow') || ['u', 'p', 'm', 'l', 'o', 'i', 'k', '7', '8', '9'].includes(key)) ? 'cpu' : 'player';
      setPadHints(prev => prev[side] ? { ...prev, [side]: false } : prev);

      if (key === 'q') setHeldInputForSide('player', 'left', event);
      else if (key === 'd') setHeldInputForSide('player', 'right', event);
      else if (key === 's') setHeldInputForSide('player', 'down', event);
      else if (key === 'e') setHeldInputForSide('player', 'guard', event);

      if (opponentControl === 'p2') {
        if (key === 'arrowleft') setHeldInputForSide('cpu', 'left', event);
        else if (key === 'arrowright') setHeldInputForSide('cpu', 'right', event);
        else if (key === 'arrowdown') setHeldInputForSide('cpu', 'down', event);
        else if (key === 'u') setHeldInputForSide('cpu', 'guard', event);
      } else {
        if (['arrowleft', 'a'].includes(key)) setHeldInputForSide('player', 'left', event);
        else if (key === 'arrowright') setHeldInputForSide('player', 'right', event);
        else if (key === 'arrowdown') setHeldInputForSide('player', 'down', event);
        else if (key === 'shift' || key === 'i') setHeldInputForSide('player', 'guard', event);
      }

      if (event.repeat) return;

      if (key === 'z') engine.triggerSideAction('player', 'jump');
      else if (key === 'f') engine.triggerSideAction('player', 'light');
      else if (key === 'g') engine.triggerSideAction('player', 'heavy');
      else if (key === 'h') engine.triggerSideAction('player', 'special');
      else if (key === 'r') engine.triggerSideAction('player', 'super');
      else if (key === 't') engine.triggerFieldSuper('player');
      else if (key === 'y') engine.triggerAssist('player');
      else if (['1', '2', '3'].includes(key)) engine.triggerSideAction('player', 'tag', Number(key) - 1);

      if (opponentControl === 'p2') {
        if (key === 'arrowup') engine.triggerSideAction('cpu', 'jump');
        else if (key === 'p') engine.triggerSideAction('cpu', 'light');
        else if (key === 'm') engine.triggerSideAction('cpu', 'heavy');
        else if (key === 'l') engine.triggerSideAction('cpu', 'special');
        else if (key === 'o') engine.triggerSideAction('cpu', 'super');
        else if (key === 'i') engine.triggerFieldSuper('cpu');
        else if (key === 'k') engine.triggerAssist('cpu');
        else if (['7', '8', '9'].includes(key)) engine.triggerSideAction('cpu', 'tag', Number(key) - 7);
      } else {
        if (['arrowup', 'w', ' '].includes(key)) engine.triggerPlayerAction('jump');
        else if (key === 'j') engine.triggerPlayerAction('light');
        else if (key === 'k') engine.triggerPlayerAction('heavy');
        else if (key === 'l') engine.triggerPlayerAction('special');
        else if (key === 'u') engine.triggerPlayerAction('super');
        else if (key === 'o') engine.triggerFieldSuper();
      }
      synchronizeFighterControlOwners(engine, inputRef, inputOwnersRef, heldInputsRef.current);
    };
    const onKeyUp = event => {
      // Release the recorded physical owner even if its character or focus
      // changed. Native activation and editing still receive the key release.
      synchronizeFighterControlOwners(engine, inputRef, inputOwnersRef, heldInputsRef.current);
      heldInputsRef.current.releaseKey(event);
      inputRef.current = heldInputsRef.current.snapshot();
    };
    const onVisibilityChange = () => {
      simulationClockRef.current?.reset();
      engine.setPaused(sessionPausedRef.current || document.hidden);
      if (document.hidden) clearInputs();
    };
    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp, { passive: false });
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    window.addEventListener('gamepaddisconnected', onDisconnect);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      active = false;
      engine.dispose();
      cancelAnimationFrame(animationId);
      viewport.dispose();
      if (padsRef.current === gamepads) padsRef.current = null;
      if (simulationClockRef.current === simulationClock) simulationClockRef.current = null;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('gamepaddisconnected', onDisconnect);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      sound.stopBgm();
      if (engineRef.current === engine) engineRef.current = null;
      heldInputsRef.current.clear();
      inputRef.current = { player: {}, cpu: {} };
    };
  }, [matchNonce, matchStarted, matchReady]);

  const startMatch = () => {
    if (sessionPausedRef.current || document.hidden || !playerHeroes.length || !opponentHeroes.length) return;
    if (summary) onSessionEndRef.current?.({ reason: 'completed', report: summary });
    engineRef.current?.dispose();
    heldInputsRef.current.clear();
    inputRef.current = { player: {}, cpu: {} };
    setRuntimeError(false);
    onSessionStart?.();
    setSummary(null);
    setSnapshot(emptySnapshot);
    setMatchNonce(value => value + 1);
    setMatchStarted(true);
    sound.playSfx('special');
  };

  const returnToLobby = () => {
    if (externalSessionPaused) return;
    setActiveDrawer(null);
    onSessionEndRef.current?.(summary
      ? { reason: 'completed', report: summary }
      : { reason: 'abandoned' });
    engineRef.current?.dispose();
    setRuntimeError(false);
    setMatchStarted(false);
    setSummary(null);
    setSnapshot(emptySnapshot);
    heldInputsRef.current.clear();
    inputRef.current = { player: {}, cpu: {} };
    sound.playSfx('click');
    const exitHandler = typeof customConfig?.onExit === 'function'
      ? customConfig.onExit
      : onExit;
    if (typeof exitHandler === 'function') exitHandler();
  };

  const rerollOpponents = () => {
    setOpponentSeed(value => value + 1);
    sound.playSfx('coin');
  };

  const triggerAction = (action, side = 'player') => {
    if (sessionPausedRef.current || document.hidden) return;
    setPadHints(prev => prev[side] ? { ...prev, [side]: false } : prev);
    engineRef.current?.triggerSideAction(side, action);
  };

  const triggerFieldSuper = (side = 'player') => {
    if (sessionPausedRef.current || document.hidden) return;
    engineRef.current?.triggerFieldSuper(side);
  };

  const triggerAssist = (side = 'player') => {
    if (sessionPausedRef.current || document.hidden) return;
    engineRef.current?.triggerAssist(side);
  };

  const setHeldInput = (key, active, side = 'player', source) => {
    if (sessionPausedRef.current || document.hidden || !engineRef.current || engineRef.current.disposed || engineRef.current.finished) {
      heldInputsRef.current.clear();
      inputRef.current = { player: {}, cpu: {} };
      engineRef.current?.clearInputs();
      return;
    }
    synchronizeFighterControlOwners(engineRef.current, inputRef, inputOwnersRef, heldInputsRef.current);
    if (active) setPadHints(prev => prev[side] ? { ...prev, [side]: false } : prev);
    heldInputsRef.current.setTouch(side, key, active, source);
    inputRef.current = heldInputsRef.current.snapshot();
  };

  const triggerTag = (index, side = 'player') => {
    if (sessionPausedRef.current || document.hidden) return;
    engineRef.current?.triggerSideAction(side, 'tag', index);
    synchronizeFighterControlOwners(engineRef.current, inputRef, inputOwnersRef, heldInputsRef.current);
  };

  const playerSnapshot = snapshot.player || emptySnapshot.player;
  const cpuSnapshot = snapshot.cpu || emptySnapshot.cpu;
  const playerShot = playerSnapshot.fighters[playerSnapshot.activeIndex]?.reservedShot;
  const opponentShot = cpuSnapshot.fighters[cpuSnapshot.activeIndex]?.reservedShot;
  const shotStatus = shot => shot && <div className="fighter-side-heading" role="status">
    <span>{lang === 'fr' ? 'Silex' : 'Flintlock'} {shot.remaining}/{shot.capacity}</span>
  </div>;
  const phaseLabels = lang === 'fr'
    ? { intro: 'ENTRÉES', countdown: 'PRÉPARATION', running: 'DUEL ACTIF', roundResult: 'RÉSULTAT DE MANCHE', fatality: 'FINALE', victory: 'VICTOIRE', defeat: 'DÉFAITE', outro: 'SORTIES' }
    : { intro: 'ENTRANCES', countdown: 'READY', running: 'LIVE FIGHT', roundResult: 'ROUND RESULT', fatality: 'FINISHER', victory: 'VICTORY', defeat: 'DEFEAT', outro: 'EXITS' };
  const presentation = !summary && !runtimeError ? snapshot.presentation : null;
  const presentationResultLabel = presentation?.phase === 'victory'
    ? (lang === 'fr' ? 'RÉSULTAT DU MATCH' : 'MATCH RESULT')
    : phaseLabels[snapshot.phase] || snapshot.phase.toUpperCase();
  const actorResultLabels = lang === 'fr'
    ? { intro: 'Entrée', outro: 'Sortie', fatality: 'Finale', victory: 'Victoire', defeat: 'Défaite', roundVictory: 'Manche gagnée', roundDefeat: 'Manche perdue' }
    : { intro: 'Entrance', outro: 'Exit', fatality: 'Finisher', victory: 'Victory', defeat: 'Defeat', roundVictory: 'Round won', roundDefeat: 'Round lost' };
  const roundStatus = lang === 'fr' ? `Manche ${snapshot.roundNumber}` : `Round ${snapshot.roundNumber}`;
  const scoreStatus = `Score ${snapshot.roundWins?.player || 0} ${lang === 'fr' ? 'à' : 'to'} ${snapshot.roundWins?.cpu || 0}`;
  const playerFieldState = snapshot.fieldSupers?.player || {
    charge: snapshot.fieldSuperCharge,
    used: snapshot.fieldSuperUsed,
    id: snapshot.fieldSuperId
  };
  const opponentFieldState = snapshot.fieldSupers?.opponent || {
    charge: snapshot.opponentFieldSuperCharge,
    used: snapshot.opponentFieldSuperUsed,
    id: snapshot.opponentFieldSuperId
  };
  const fieldSuperCharge = Math.max(0, Math.min(100, Number(playerFieldState.charge) || 0));
  const opponentFieldSuperCharge = Math.max(0, Math.min(100, Number(opponentFieldState.charge) || 0));
  const fieldSuperReady = Boolean(
    activeFieldSuper
    && !playerFieldState.used
    && fieldSuperCharge >= 100
    && snapshot.phase === 'running' && !sessionPaused && playerSnapshot.commandReady
  );
  const opponentFieldSuperReady = Boolean(
    opponentControl === 'p2'
    && activeFieldSuper
    && !opponentFieldState.used
    && opponentFieldSuperCharge >= 100
    && snapshot.phase === 'running' && !sessionPaused && cpuSnapshot.commandReady
  );
  const playerAssist = fighterCosmetics.player.npcAssist;
  const opponentAssist = fighterCosmetics.cpu.npcAssist;
  const playerAssistState = snapshot.assists?.player || {
    charge: snapshot.assistCharge,
    used: snapshot.assistUsed,
    id: snapshot.assistId
  };
  const opponentAssistState = snapshot.assists?.opponent || {
    charge: snapshot.opponentAssistCharge,
    used: snapshot.opponentAssistUsed,
    id: snapshot.opponentAssistId
  };
  const playerAssistReady = Boolean(
    playerAssist
    && !playerAssistState.used
    && Number(playerAssistState.charge) >= 100
    && snapshot.phase === 'running' && !sessionPaused && playerSnapshot.commandReady
  );
  const opponentAssistReady = Boolean(
    opponentControl === 'p2'
    && opponentAssist
    && !opponentAssistState.used
    && Number(opponentAssistState.charge) >= 100
    && snapshot.phase === 'running' && !sessionPaused && cpuSnapshot.commandReady
  );

  if (!matchStarted) {
    return (
      <section className={`fighter-mode-shell fighter-immersive-lobby ${activeHudTheme ? 'game-hud-themed-interface' : ''}`} aria-labelledby="fighter-mode-title" style={{ '--combat-backdrop': getOpenAiBackdropSrc(arenaUniverse, 'Combat') ? `url("${getOpenAiBackdropSrc(arenaUniverse, 'Combat')}")` : 'none' }}>
        <GameHudThemeLayer theme={activeHudTheme} mode="combat" />
        <header className="fighter-mode-header">
          <div>
            <span>PROTOCOLE DUEL A.R.C.A.</span>
            <h3 id="fighter-mode-title">{lang === 'fr' ? 'Combat de resonance' : 'Resonance Fighter'}</h3>
            <p>{lang === 'fr'
              ? 'Saute dans le sens des chevrons pour franchir ton rival. Les réservistes conservent leurs PV et entrent sur commande ou après un K.-O.'
              : 'Jump in the direction of the chevrons to vault your rival. Bench fighters keep their health and enter manually or after a K.O.'}</p>
          </div>
          <div className="fighter-career-summary">
            <span>{lang === 'fr' ? 'ARCHIVE DUEL' : 'FIGHT ARCHIVE'}</span>
            <strong>{fighterCareer.wins || 0}V / {fighterCareer.losses || 0}D</strong>
            <small>{lang === 'fr' ? 'Meilleur combo' : 'Best combo'}: {fighterCareer.bestCombo || 0}</small>
          </div>
        </header>

        <div className="fighter-arena-preview">
          <span>{lang === 'fr' ? 'PROCHAINE ARÈNE' : 'NEXT ARENA'}</span>
          <strong>{arenaUniverse}</strong>
          <small>{arena.field?.place[lang] || arenaLevelProfile?.combat?.name || (lang === 'fr' ? 'Duel de convergence' : 'Convergence duel')} · {arena[lang]}</small>
          {arena.field?.district && <small>{arena.field.district.rule[lang]} · {arena.field.district.instruction[lang]}</small>}
        </div>
        <div className="fighter-versus-grid">
          <section>
            <span className="fighter-section-label">{lang === 'fr' ? 'CELLULE JOUEUR' : 'PLAYER CELL'}</span>
            <Lineup lang={lang} heroes={playerHeroes} side="player" snapshot={{ fighters: [], tagCooldown: 0 }} />
          </section>
          <div className="fighter-versus-mark" aria-hidden="true">VS</div>
          <section>
            <span className="fighter-section-label">
              {opponentControl === 'p2'
                ? (lang === 'fr' ? 'CELLULE JOUEUR 2' : 'PLAYER 2 CELL')
                : (lang === 'fr' ? 'CELLULE ECHO CPU' : 'CPU ECHO CELL')}
            </span>
            <Lineup lang={lang} heroes={opponentHeroes} side="cpu" snapshot={{ fighters: [], tagCooldown: 0 }} />
          </section>
        </div>

        <section
          aria-label={lang === 'fr' ? 'Deblocages du combat custom' : 'Custom battle unlockables'}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 12,
            padding: 14,
            border: '1px solid rgba(255, 69, 0, 0.24)',
            borderRadius: 6,
            background: 'rgba(3, 4, 10, 0.72)'
          }}
        >
          <FighterLoadoutSelect
            label={lang === 'fr' ? 'STAGE CUSTOM' : 'CUSTOM STAGE'}
            value={activeArchive?.id || ''}
            onChange={id => updateCustomLoadout('archive', id)}
            options={ownedArchives.map(archive => ({
              id: archive.id,
              label: `${archive.universe} / ${archive.mode || (lang === 'fr' ? 'Stage' : 'Stage')}`
            }))}
            defaultLabel={lang === 'fr' ? 'NEXUS / ARENE AUTO' : 'NEXUS / AUTO ARENA'}
            emptyLabel={lang === 'fr' ? 'Stage a obtenir dans les boosters.' : 'Find a stage in boosters.'}
          />
          <FighterLoadoutSelect
            label={lang === 'fr' ? 'MUSIQUE DU COMBAT' : 'BATTLE MUSIC'}
            value={activeBattleMusic?.id || ''}
            onChange={id => updateCustomLoadout('battleMusic', id)}
            options={ownedBattleMusic.map(track => ({
              id: track.id,
              label: getLocalizedName(track, lang, track.universe)
            }))}
            defaultLabel={lang === 'fr' ? 'AUTO / IMPACT A.R.C.A.' : 'AUTO / A.R.C.A. IMPACT'}
            emptyLabel={lang === 'fr' ? 'Piste a obtenir dans les boosters.' : 'Find a track in boosters.'}
          />
          <FighterLoadoutSelect
            label={lang === 'fr' ? 'MUSIQUE DU STAGE / LOBBY' : 'STAGE / LOBBY MUSIC'}
            value={activeStageMusic?.id || ''}
            onChange={id => updateCustomLoadout('stageMusic', id)}
            options={ownedStageMusic.map(track => ({
              id: track.id,
              label: getLocalizedName(track, lang, track.universe)
            }))}
            defaultLabel={lang === 'fr' ? 'AUTO / SIGNAL NEXUS' : 'AUTO / NEXUS SIGNAL'}
            emptyLabel={lang === 'fr' ? 'Theme a obtenir dans les boosters.' : 'Find a theme in boosters.'}
          />
          <FighterLoadoutSelect
            label={lang === 'fr' ? 'SUPER DE TERRAIN' : 'FIELD SUPER'}
            value={activeFieldSuper?.id || ''}
            onChange={id => updateCustomLoadout('fieldSuper', id)}
            options={ownedFieldSupers.map(fieldSuper => ({
              id: fieldSuper.id,
              label: getLocalizedName(fieldSuper, lang, fieldSuper.universe)
            }))}
            defaultLabel={lang === 'fr' ? 'AUCUN / EMPLACEMENT LIBRE' : 'NONE / EMPTY SLOT'}
            emptyLabel={lang === 'fr' ? 'Super a obtenir dans les boosters.' : 'Find a super in boosters.'}
          />
        </section>

        <div className="fighter-preflight-bar">
          <div>
            {opponentControl === 'p2' ? (
              <>
                <span className="fighter-section-label">{lang === 'fr' ? 'CONTROLE ADVERSE' : 'OPPONENT CONTROL'}</span>
                <strong style={{ color: '#ff8c00' }}>{lang === 'fr' ? 'JOUEUR 2 LOCAL' : 'LOCAL PLAYER 2'}</strong>
              </>
            ) : (
              <>
                <span className="fighter-section-label">{lang === 'fr' ? 'PRESSION IA' : 'AI PRESSURE'}</span>
                <div className="fighter-difficulty-control" role="group" aria-label={lang === 'fr' ? 'Difficulte du duel' : 'Fight difficulty'}>
                  {DIFFICULTIES.map(option => (
                    <button
                      key={option.id}
                      type="button"
                      className={configuredDifficulty === option.id ? 'active' : ''}
                      onClick={() => { setDifficulty(option.id); sound.playSfx('click'); }}
                      title={option.desc[lang]}
                    >
                      {option.label[lang]}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="fighter-preflight-actions">
            {!customConfig?.opponentTeamIds?.length && opponentControl === 'cpu' && (
              <button type="button" className="btn-retro" onClick={rerollOpponents} title={lang === 'fr' ? 'Genere une nouvelle cellule adverse parmi les univers actifs.' : 'Generate another opponent cell from active universes.'}>
                {lang === 'fr' ? 'AUTRES ADVERSAIRES' : 'NEW OPPONENTS'}
              </button>
            )}
            <button type="button" className="btn-retro fighter-launch-button" onClick={startMatch} disabled={!playerHeroes.length || !opponentHeroes.length}>
              {lang === 'fr' ? 'OUVRIR L ARENE' : 'OPEN THE ARENA'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`fighter-mode-shell fighter-mode-active combat-immersive-surface ${activeHudTheme ? 'game-hud-themed-interface' : ''}`}
      aria-labelledby="fighter-mode-title" data-battle-completed={Boolean(summary)} data-touch-controls={showTouchControls}
      data-fighter-presenting={Boolean(presentation)} data-dedicated={dedicatedSession}>
      <GameHudThemeLayer theme={activeHudTheme} mode="combat" />
      <span className="gameplay-live-status" id="fighter-mode-title">{arenaUniverse}</span>
      {!summary && !runtimeError && <nav className="duel-tools" aria-label={lang === 'fr' ? 'Menu du duel' : 'Duel menu'}>
        <button type="button" className="duel-pause-button" onClick={pauseDuel}
          aria-haspopup="dialog" aria-expanded={activeDrawer === 'controls'}
          aria-label={lang === 'fr' ? 'Mettre le duel en pause' : 'Pause duel'}
          title={lang === 'fr' ? 'Pause et coups (Échap)' : 'Pause and moves (Esc)'}>
          <span aria-hidden="true"/>
        </button>
        {(activeFieldSuper || playerAssist || opponentAssist) && <button type="button" className="duel-arsenal-button"
          onClick={() => setActiveDrawer(activeDrawer === 'arsenal' ? null : 'arsenal')}
          disabled={sessionPaused} aria-expanded={activeDrawer === 'arsenal'}
          aria-label={lang === 'fr' ? 'Renforts et supers' : 'Assists and supers'}>✦</button>}
      </nav>}

      {runtimeError && <div className="combat-runtime-error" role="alert" data-fighter-runtime-error="true" style={{ padding: 16 }}>
        <p>{lang === 'fr'
          ? 'Le combat a été arrêté après une erreur. Aucun résultat supplémentaire ne sera enregistré.'
          : 'The fight stopped after an error. No additional result will be recorded.'}</p>
        <button type="button" className="btn-retro" onClick={startMatch}>
          {lang === 'fr' ? 'RECOMMENCER LE COMBAT' : 'RESTART FIGHT'}
        </button>
        <button type="button" className="btn-retro" onClick={returnToLobby}>
          {lang === 'fr' ? 'RETOUR AU MENU' : 'BACK TO MENU'}
        </button>
      </div>}
      <div className="fighter-battle-grid">
        <div className="fighter-canvas-panel">
          <div className={presentation ? 'fighter-presentation-caption' : 'gameplay-live-status'} role="status" aria-live="polite" aria-atomic="true" lang={lang}>
            {presentation ? <>
              <strong className="fighter-presentation-heading">{presentationResultLabel}</strong>
              <span className="gameplay-live-status">{roundStatus}. {scoreStatus}.</span>
              <div className="fighter-presentation-entries" data-solo={presentation.entries.length === 1}>
                {presentation.entries.map(({ side, fighterName, fighterId, actorPhase, script }) => (
                  <p key={side}>
                    <b>{fighterName || fighterId}</b>
                    <span lang={script?.nameLocalized && script.nameLocalized.en === script.nameLocalized.fr ? 'fr' : undefined}>
                      {script?.nameLocalized?.[lang] || script?.name || actorResultLabels[actorPhase]}
                    </span>
                  </p>
                ))}
              </div>
            </> : `${roundStatus}. ${presentationResultLabel}. ${scoreStatus}. ${snapshot.timer} ${lang === 'fr' ? 'secondes' : 'seconds'}.`}
          </div>
          {!presentation && !summary && !runtimeError && <FighterDuelHud field={arena.field} snapshot={snapshot} lang={lang} padHints={padHints} />}
          <canvas
            ref={canvasRef}
            width={DUEL_WIDTH}
            height={DUEL_HEIGHT}
            className="fighter-mode-canvas combat-stage-canvas"
            aria-label={lang === 'fr' ? 'Arene de combat A.R.C.A. jouable' : 'Playable A.R.C.A. fighting arena'}
            data-fighter-arena={arena.id}
            data-fighter-field={arena.field?.id}
            aria-description={arena.field && arena.field.place[lang] + '. ' + fighterFieldChoices(arena.field, lang)
              + (arena.field.district ? '. ' + arena.field.district.instruction[lang] : '')}
            data-fighter-phase={snapshot.phase}
            data-fighter-timer={snapshot.timer}
            data-fighter-round={snapshot.roundNumber}
            data-player-active={playerSnapshot.activeIndex}
            data-opponent-active={cpuSnapshot.activeIndex}
            data-player-rhythm={playerSnapshot.rhythm?.phase}
            data-opponent-rhythm={cpuSnapshot.rhythm?.phase}
          />
          <p className="gameplay-live-status">
            {lang === 'fr'
              ? 'Chaque manche : PV et garde restaurés, jauge personnelle à 0, super terrain à 20 %, assist à 40 %.'
              : 'Each round: full HP and guard, personal meter at 0, field super at 20%, assist at 40%.'}
          </p>
          {summary && (
            <CombatResultDialog label={lang === 'fr' ? 'RAPPORT DE DUEL' : 'DUEL REPORT'}>
            <div
              className={`fighter-result-banner ${summary.result}`}
              data-victory-pose={summary.victoryPose?.style || 'standard'}
              style={{
                borderColor: summary.victoryPose?.color || undefined,
                boxShadow: summary.victoryPose
                  ? `inset 0 0 42px ${summary.victoryPose.color || '#39c5bb'}22`
                  : undefined
              }}
            >
              <div>
                <strong>
                  {summary.result === 'victory'
                    ? (opponentControl === 'p2'
                        ? (lang === 'fr' ? 'VICTOIRE JOUEUR 1' : 'PLAYER 1 VICTORY')
                        : (lang === 'fr' ? 'VICTOIRE DE CELLULE' : 'CELL VICTORY'))
                    : opponentControl === 'p2'
                      ? (lang === 'fr' ? 'VICTOIRE JOUEUR 2' : 'PLAYER 2 VICTORY')
                      : (lang === 'fr' ? 'REPLI DE CELLULE' : 'CELL RETREAT')}
                </strong>
                <span>RANG {summary.grade} / {summary.score} PTS / COMBO {summary.maxCombo} / {summary.duration}s</span>
                {summary.exchanges && <small className="fighter-exchange-summary">
                  {lang === 'fr' ? 'Parades / ripostes réussies' : 'Parries / landed ripostes'} · {lang === 'fr' ? 'J1' : 'P1'} {summary.exchanges.player.parries} / {summary.exchanges.player.ripostes}
                  {' · '}{opponentControl === 'p2' ? (lang === 'fr' ? 'J2' : 'P2') : 'CPU'} {summary.exchanges.cpu.parries} / {summary.exchanges.cpu.ripostes}
                </small>}
                {summary.victoryPose && (
                  <small style={{ display: 'block', marginTop: 5, color: summary.victoryPose.color || '#39c5bb' }}>
                    {getLocalizedName(summary.victoryPose, lang, lang === 'fr' ? 'Pose de victoire' : 'Victory pose')}
                  </small>
                )}
              </div>
              <div>
                {isCustomBattle
                  ? <span>{lang === 'fr' ? 'SIMULATION / AUCUN GAIN DE CAMPAGNE' : 'SIMULATION / NO CAMPAIGN REWARDS'}</span>
                  : summary.result === 'victory' && <span>+{summary.rewards.gold} OR / +{summary.rewards.shards} FRAGMENTS</span>}
                <button type="button" className="btn-retro" onClick={startMatch}>{lang === 'fr' ? 'REVANCHE' : 'REMATCH'}</button>
                <button type="button" className="btn-retro" onClick={returnToLobby}>
                  {isCustomBattle
                    ? (lang === 'fr' ? 'CONFIGURATION' : 'SETUP')
                    : (lang === 'fr' ? 'CELLULES' : 'CELLS')}
                </button>
              </div>
            </div>
            </CombatResultDialog>
          )}
        </div>


      </div>

      {!summary && <div className="fighter-hud-lineups">

          <section>
            <div className="fighter-side-heading">
              <span>{lang === 'fr' ? 'REMPLACANTS' : 'TAG ROSTER'}</span>
              <b>{playerSnapshot.tagCooldown > 0 ? `${playerSnapshot.tagCooldown.toFixed(1)}s`
                : !sessionPaused && playerSnapshot.fighters.some(fighter => fighter.canTag) ? (lang === 'fr' ? 'PRÊT' : 'READY')
                  : (lang === 'fr' ? 'INDISPONIBLE' : 'UNAVAILABLE')}</b>
            </div>
            {shotStatus(playerShot)}
            <Lineup lang={lang} heroes={playerHeroes} side="player" snapshot={playerSnapshot} interactive={snapshot.phase === 'running'} locked={sessionPaused} onTag={index => triggerTag(index)} />
          </section>
          <section>
            <div className="fighter-side-heading">
              <span>{lang === 'fr' ? 'CELLULE ADVERSE' : 'OPPONENT CELL'}</span>
              <b>{cpuSnapshot.fighters.filter(fighter => !fighter.ko).length}/{cpuSnapshot.fighters.length}</b>
            </div>
            {shotStatus(opponentShot)}
            <Lineup
              lang={lang}
              heroes={opponentHeroes}
              side="cpu"
              snapshot={cpuSnapshot}
              interactive={opponentControl === 'p2' && snapshot.phase === 'running'}
              locked={sessionPaused}
              onTag={index => triggerTag(index, 'cpu')}
            />
          </section>
      </div>}
      <div
        className="fighter-touch-controls"
        hidden={Boolean(summary)}
        data-opponent-control={opponentControl}
        aria-label={lang === 'fr' ? 'Commandes tactiles de combat' : 'Touch fighting controls'}
      >
        {['player', ...(opponentControl === 'p2' ? ['cpu'] : [])].map(side => (
          <FighterTouchSeat key={side} side={side} lang={lang} team={snapshot[side]}
            shot={side === 'player' ? playerShot : opponentShot}
            assist={side === 'player' ? playerAssist : opponentAssist}
            assistReady={side === 'player' ? playerAssistReady : opponentAssistReady}
            fieldReady={side === 'player' ? fieldSuperReady : opponentFieldSuperReady} hasField={Boolean(activeFieldSuper)}
            disabled={sessionPaused || Boolean(summary) || runtimeError}
            setHeldInput={setHeldInput} triggerAction={triggerAction} triggerAssist={triggerAssist} triggerFieldSuper={triggerFieldSuper}/>
        ))}
      </div>

      <CombatDrawer open={activeDrawer === 'arsenal' && !summary} onClose={() => setActiveDrawer(null)}
        title={lang === 'fr' ? 'Renforts & supers' : 'Assists & supers'} lang={lang}>
        <aside className="fighter-side-panel">
          <section>
            <div className="fighter-side-heading">
              <span>{lang === 'fr' ? 'SUPER TERRAIN J1' : 'P1 FIELD SUPER'}</span>
              <b>
                {!activeFieldSuper
                  ? (lang === 'fr' ? 'VIDE' : 'EMPTY')
                  : playerFieldState.used
                    ? (lang === 'fr' ? 'UTILISE' : 'USED')
                    : `${Math.floor(fieldSuperCharge)}%`}
              </b>
            </div>
            <strong style={{ display: 'block', margin: '8px 0 6px', color: activeFieldSuper?.color || '#8fa8ad', fontSize: 10 }}>
              {activeFieldSuper
                ? getLocalizedName(activeFieldSuper, lang, activeFieldSuper.universe)
                : (lang === 'fr' ? 'Aucun super equipe' : 'No field super equipped')}
            </strong>
            <div
              role="progressbar"
              aria-label={lang === 'fr' ? 'Charge du super de terrain' : 'Field super charge'}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={Math.floor(fieldSuperCharge)}
              style={{ height: 7, overflow: 'hidden', background: 'rgba(255, 255, 255, 0.1)' }}
            >
              <i
                style={{
                  width: `${fieldSuperCharge}%`,
                  height: '100%',
                  display: 'block',
                  background: activeFieldSuper?.color || '#8fa8ad',
                  boxShadow: fieldSuperReady ? `0 0 12px ${activeFieldSuper?.color || '#ffea00'}` : 'none'
                }}
              />
            </div>
            <button
              type="button"
              className="btn-retro"
              disabled={!fieldSuperReady}
              onClick={() => triggerFieldSuper('player')}
              style={{ width: '100%', marginTop: 8 }}
            >
              {lang === 'fr' ? 'Déclencher le terrain' : 'Trigger field'}
            </button>
          </section>
          {opponentControl === 'p2' && (
            <section>
              <div className="fighter-side-heading">
                <span>{lang === 'fr' ? 'SUPER TERRAIN J2' : 'P2 FIELD SUPER'}</span>
                <b>
                  {!activeFieldSuper
                    ? (lang === 'fr' ? 'VIDE' : 'EMPTY')
                    : opponentFieldState.used
                      ? (lang === 'fr' ? 'UTILISE' : 'USED')
                      : `${Math.floor(opponentFieldSuperCharge)}%`}
                </b>
              </div>
              <strong style={{ display: 'block', margin: '8px 0 6px', color: activeFieldSuper?.color || '#8fa8ad', fontSize: 10 }}>
                {activeFieldSuper
                  ? getLocalizedName(activeFieldSuper, lang, activeFieldSuper.universe)
                  : (lang === 'fr' ? 'Aucun super equipe' : 'No field super equipped')}
              </strong>
              <div
                role="progressbar"
                aria-label={lang === 'fr' ? 'Charge du super de terrain joueur 2' : 'Player 2 field super charge'}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow={Math.floor(opponentFieldSuperCharge)}
                style={{ height: 7, overflow: 'hidden', background: 'rgba(255, 255, 255, 0.1)' }}
              >
                <i
                  style={{
                    width: `${opponentFieldSuperCharge}%`,
                    height: '100%',
                    display: 'block',
                    background: activeFieldSuper?.color || '#8fa8ad',
                    boxShadow: opponentFieldSuperReady ? `0 0 12px ${activeFieldSuper?.color || '#ffea00'}` : 'none'
                  }}
                />
              </div>
              <button
                type="button"
                className="btn-retro"
                disabled={!opponentFieldSuperReady}
                onClick={() => triggerFieldSuper('cpu')}
                style={{ width: '100%', marginTop: 8 }}
              >
                {lang === 'fr' ? 'Déclencher le terrain' : 'Trigger field'}
              </button>
            </section>
          )}
          {playerAssist && (
            <FighterAssistPanel
              lang={lang}
              playerLabel={lang === 'fr' ? 'ASSIST J1' : 'P1 ASSIST'}
              assist={playerAssist}
              state={playerAssistState}
              ready={playerAssistReady}
              onTrigger={() => triggerAssist('player')}
            />
          )}
          {opponentControl === 'p2' && opponentAssist && (
            <FighterAssistPanel
              lang={lang}
              playerLabel={lang === 'fr' ? 'ASSIST J2' : 'P2 ASSIST'}
              assist={opponentAssist}
              state={opponentAssistState}
              ready={opponentAssistReady}
              onTrigger={() => triggerAssist('cpu')}
            />
          )}
        </aside>
      </CombatDrawer>
      {activeDrawer === 'controls' && !summary && pauseTeams && <FighterPause
        lang={lang} teams={pauseTeams} local={opponentControl === 'p2'} pad={padHints.player || padHints.cpu}
        place={arena.field?.place[lang] || arenaLevelProfile?.combat?.name || arenaUniverse}
        portrait={(side, i, fighter) => <FighterPortrait
          hero={(side === 'player' ? playerHeroes : opponentHeroes)[i] || fighter} active={fighter.active} ko={fighter.ko} />}
        onResume={() => setActiveDrawer(null)}
        onExit={onPauseRequest && (() => { setActiveDrawer(null); onPauseRequest(); })}
        onLeave={() => setActiveDrawer('leave')}
        showTouchControls={showTouchControls} setShowTouchControls={setShowTouchControls}
        arenaGuide={<>
          <FighterDistrictGuide arena={arena} snapshot={snapshot} lang={lang}/>
          <section className="fighter-rhythm-guide" data-arena-guide={arena.id}>
            <strong>{arena[lang]} · {lang === 'fr' ? 'Saut directionnel' : 'Directional jump'}</strong>
            <p>{lang === 'fr'
              ? 'Maintiens une direction au moment de sauter. Suis les chevrons pour prolonger le saut. Les plaques dorées permettent de sortir du coin.'
              : 'Hold a direction as you jump. Follow the chevrons for a longer leap. Use the gold plates to escape a corner.'}</p>
            <p>{lang === 'fr'
              ? 'L’anneau indique où tu vas retomber. Maintiens bas en descente pour atterrir plus tôt. Une frappe peut interrompre le saut.'
              : 'The ring predicts your landing. Hold down as you descend to land early. A hit can interrupt your jump.'}</p>
            {arena.field && <>
              <strong>{arena.field.place[lang]} · {fighterFieldChoices(arena.field, lang)}</strong>
              <p>{lang === 'fr'
                ? 'Saute du centre d’une plaque à emblème. Vise le repère au-dessus de l’anneau. Pour le saut court, maintiens bas avant le sommet. Le bonus se recharge en ' + arena.field.recharge + ' s pour toute l’équipe.'
                : 'Jump from the centre of a marked plate. Line up the ring with the bracket above it. Hold down before the apex for a short jump. The bonus recharges in ' + arena.field.recharge + ' s for the whole team.'}</p>
            </>}
          </section>
        </>}
        controls={<>
          <p>{lang === 'fr' ? 'Pause et reprise avec Échap ou Start.' : 'Pause and resume with Esc or Start.'}
            {opponentControl !== 'p2' && (lang === 'fr' ? ' P fonctionne aussi en solo.' : ' P also works in solo play.')}</p>
          <section className="fighter-control-list">
            <span>{opponentControl === 'p2' ? (lang === 'fr' ? 'COMMANDES J1' : 'P1 CONTROLS') : (lang === 'fr' ? 'COMMANDES' : 'CONTROLS')}</span>
            <div><b>Q / D</b><small>{lang === 'fr' ? 'Gauche / droite' : 'Left / right'}</small></div>
            <div><b>Z / S</b><small>{lang === 'fr' ? 'Saut / accroupi' : 'Jump / crouch'}</small></div>
            <div><b>E</b><small>{lang === 'fr' ? 'Garde' : 'Guard'}</small></div>
            <div><b>F / G</b><small>{lang === 'fr' ? 'Léger / lourd' : 'Light / heavy'}</small></div>
            <div><b>H / R</b><small>{lang === 'fr' ? 'Technique / rupture' : 'Skill / super'}</small></div>
            <div><b>T</b><small>{lang === 'fr' ? 'Super de terrain' : 'Field super'}</small></div>
            {playerAssist && <div><b>Y</b><small>{lang === 'fr' ? 'Assist PNJ' : 'NPC assist'}</small></div>}
            <div><b>1 / 2 / 3</b><small>Tag</small></div>
          </section>
          {opponentControl === 'p2' && (
            <section className="fighter-control-list">
              <span>{lang === 'fr' ? 'COMMANDES J2' : 'P2 CONTROLS'}</span>
              <div><b>← / →</b><small>{lang === 'fr' ? 'Gauche / droite' : 'Left / right'}</small></div>
              <div><b>↑ / ↓</b><small>{lang === 'fr' ? 'Saut / accroupi' : 'Jump / crouch'}</small></div>
              <div><b>U</b><small>{lang === 'fr' ? 'Garde' : 'Guard'}</small></div>
              <div><b>P / M</b><small>{lang === 'fr' ? 'Léger / lourd' : 'Light / heavy'}</small></div>
              <div><b>L / O</b><small>{lang === 'fr' ? 'Technique / rupture' : 'Skill / super'}</small></div>
              <div><b>I</b><small>{lang === 'fr' ? 'Super de terrain' : 'Field super'}</small></div>
              {opponentAssist && <div><b>K</b><small>{lang === 'fr' ? 'Assist PNJ' : 'NPC assist'}</small></div>}
              <div><b>7 / 8 / 9</b><small>Tag</small></div>
            </section>
          )}

          <FighterChainGuide lang={lang} snapshot={snapshot} padHints={padHints} />
          <FighterRhythmGuide lang={lang} snapshot={snapshot} opponentControl={opponentControl} padHints={padHints} />
        </>}
      />}
      <CombatDrawer open={activeDrawer === 'leave' && !summary} onClose={() => setActiveDrawer(null)} modal
        title={lang === 'fr' ? 'Quitter le duel ?' : 'Leave the duel?'} lang={lang}>
        <p>{lang === 'fr' ? 'Le duel en cours restera inachevé. Ta collection et tes victoires acquises sont conservées.' : 'The current duel will remain incomplete. Your collection and previous wins are preserved.'}</p>
        <div className="combat-pause-actions"><button type="button" className="btn-retro" onClick={() => setActiveDrawer(null)}>{lang === 'fr' ? 'CONTINUER LE DUEL' : 'CONTINUE DUEL'}</button>
          <button type="button" className="btn-retro" onClick={returnToLobby}>{lang === 'fr' ? 'CONFIRMER LA SORTIE' : 'CONFIRM EXIT'}</button></div>
      </CombatDrawer>
    </section>
  );
}
