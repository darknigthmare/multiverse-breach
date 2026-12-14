import { useId, useMemo, useState } from 'react';
import {
  MELEE_ACTIONS,
  MELEE_REMAPPABLE_SLOTS,
  findMeleeAxisConflict,
  formatMeleeInputCode,
  normalizeMeleeInputMaps
} from '../game/melee/meleeInputMap';
import { CHARGED_ATTACK_DATA } from '../game/melee/meleeStateMachine';
import HeldControlButton from './HeldControlButton.jsx';
import './MeleeActionHud.css';

const SLOT_LABELS = Object.freeze({
  moveLeft: { fr: 'GAUCHE', en: 'LEFT' },
  moveRight: { fr: 'DROITE', en: 'RIGHT' },
  moveUp: { fr: 'HAUT', en: 'UP' },
  moveDown: { fr: 'BAS', en: 'DOWN' },
  jump: { fr: 'SAUT', en: 'JUMP' },
  crouch: { fr: 'ACCROUPI', en: 'CROUCH' },
  attackLight: { fr: 'ATTAQUE LÉGÈRE', en: 'LIGHT ATTACK' },
  chargedAttack: { fr: 'ATTAQUE CHARGÉE', en: 'CHARGED ATTACK' },
  special: { fr: 'SPÉCIALE', en: 'SPECIAL' },
  shield: { fr: 'GARDE', en: 'GUARD' },
  taunt: { fr: 'PROVOCATION', en: 'TAUNT' },
  climb: { fr: 'GRIMPER', en: 'CLIMB' },
  drop: { fr: 'LÂCHER', en: 'DROP' },
  ledgeAttack: { fr: 'ATTAQUE AU BORD', en: 'LEDGE ATTACK' },
  pause: { fr: 'PAUSE', en: 'PAUSE' }
});

const TRIAL_SLOT_LABELS = Object.freeze({
  attackLight: { fr: 'ACTION RAPIDE', en: 'QUICK ACTION' },
  chargedAttack: { fr: 'ACTION CHARGÉE', en: 'CHARGED ACTION' },
  special: { fr: 'INTERAGIR', en: 'INTERACT' },
  shield: { fr: 'SE PROTÉGER', en: 'PROTECT' },
  taunt: { fr: 'SIGNALER', en: 'SIGNAL' },
  ledgeAttack: { fr: 'ACTION AU BORD', en: 'LEDGE ACTION' }
});

const STATE_LABELS = Object.freeze({
  idle: { fr: 'PRÊT', en: 'READY' },
  walk: { fr: 'MARCHE', en: 'WALK' },
  run: { fr: 'COURSE', en: 'RUN' },
  crouchIdle: { fr: 'ACCROUPI', en: 'CROUCHING' },
  jumpStart: { fr: 'SAUT', en: 'JUMP' },
  jumpRise: { fr: 'ASCENSION', en: 'RISING' },
  jumpApex: { fr: 'SOMMET', en: 'APEX' },
  fastFall: { fr: 'CHUTE RAPIDE', en: 'FAST FALL' },
  land: { fr: 'RÉCEPTION', en: 'LANDING' },
  turn: { fr: 'DEMI-TOUR', en: 'TURN' },
  crouchEnter: { fr: 'ACCROUPI', en: 'CROUCHING' },
  crouchExit: { fr: 'RELÈVE', en: 'STANDING' },
  crouchLight: { fr: 'COUP BAS', en: 'LOW HIT' },
  crouchCharge: { fr: 'CHARGE BASSE', en: 'LOW CHARGE' },
  attackLight1: { fr: 'ENCHAÎNEMENT 1/3', en: 'COMBO 1/3' },
  attackLight2: { fr: 'ENCHAÎNEMENT 2/3', en: 'COMBO 2/3' },
  attackLight3: { fr: 'ENCHAÎNEMENT 3/3', en: 'COMBO 3/3' },
  aerialNeutral: { fr: 'COUP AÉRIEN', en: 'AIR HIT' },
  aerialForward: { fr: 'COUP AVANT', en: 'FORWARD AIR' },
  aerialDown: { fr: 'PLONGÉE', en: 'DOWN AIR' },
  attackRecovery: { fr: 'REPRISE', en: 'RECOVERY' },
  chargeRecovery: { fr: 'REPRISE', en: 'RECOVERY' },
  chargeRelease: { fr: 'COUP CHARGÉ', en: 'CHARGED HIT' },
  shieldHit: { fr: 'BLOCAGE', en: 'BLOCK' },
  shieldEnter: { fr: 'GARDE', en: 'GUARD' },
  shieldExit: { fr: 'FIN DE GARDE', en: 'GUARD END' },
  perfectShield: { fr: 'PARADE PARFAITE', en: 'PERFECT BLOCK' },
  ledgeClimb: { fr: 'REMONTÉE', en: 'CLIMB' },
  ledgeJump: { fr: 'SAUT DU BORD', en: 'LEDGE JUMP' },
  ledgeDrop: { fr: 'LÂCHER PRISE', en: 'DROP' },
  ledgeAttack: { fr: 'RIPOSTE AU BORD', en: 'LEDGE ATTACK' },
  special: { fr: 'SPÉCIALE', en: 'SPECIAL' },
  taunt1: { fr: 'PROVOCATION', en: 'TAUNT' },
  victory: { fr: 'VICTOIRE', en: 'VICTORY' },
  defeat: { fr: 'DÉFAITE', en: 'DEFEAT' },
  fall: { fr: 'CHUTE', en: 'FALLING' },
  chargeStart: { fr: 'AMORCE DE CHARGE', en: 'CHARGE START' },
  chargeLoop: { fr: 'CHARGE', en: 'CHARGING' },
  shieldHold: { fr: 'EN GARDE', en: 'GUARDING' },
  shieldBreak: { fr: 'GARDE BRISÉE', en: 'GUARD BROKEN' },
  ledgeCatch: { fr: 'PRISE DU BORD', en: 'LEDGE CATCH' },
  ledgeHang: { fr: 'SUSPENDU', en: 'LEDGE HANG' },
  hitStun: { fr: 'ÉTOURDI', en: 'STUNNED' },
  dead: { fr: 'HORS COMBAT', en: 'DOWN' }
});

const TOUCH_CONTROLS = Object.freeze([
  { id: 'moveLeft', glyph: '\u25c0' },
  { id: 'moveRight', glyph: '\u25b6' },
  { id: 'jump', glyph: '\u2191' },
  { id: 'crouch', glyph: '\u2193' },
  { id: 'attackLight', glyph: 'L' },
  { id: 'chargedAttack', glyph: 'C' },
  { id: 'shield', glyph: 'G' },
  { id: 'special', glyph: 'S' },
  { id: 'taunt', glyph: 'T' }
]);

const LEDGE_CONTROLS = Object.freeze([
  { id: 'climb', glyph: '↥' },
  { id: 'drop', glyph: '↓' },
  { id: 'jump', glyph: '↑' },
  { id: 'ledgeAttack', glyph: '◆' }
]);

const shortLabels = {
  crouch: ['BAS', 'DUCK'], attackLight: ['LÉGER', 'LIGHT'], chargedAttack: ['CHARGE', 'CHARGE'],
  taunt: ['DÉFI', 'TAUNT'], ledgeAttack: ['RIPOSTE', 'STRIKE']
};

const panelStyle = {
  color: '#dffcff',
  background: 'linear-gradient(180deg, rgba(5, 18, 24, 0.97), rgba(1, 7, 11, 0.96))',
  border: '1px solid rgba(57, 197, 187, 0.48)',
  borderRadius: 5,
  boxShadow: 'inset 0 0 24px rgba(57, 197, 187, 0.06), 0 8px 22px rgba(0, 0, 0, 0.3)',
  display: 'grid',
  gap: 9,
  maxWidth: 760,
  padding: 10,
  fontFamily: "'Share Tech Mono', 'Courier New', monospace",
  fontSize: 10,
  lineHeight: 1.25
};

const retroButtonStyle = {
  minHeight: 34,
  border: '1px solid rgba(57, 197, 187, 0.42)',
  borderRadius: 3,
  color: '#dffcff',
  background: 'rgba(5, 20, 26, 0.9)',
  font: "700 9px 'Share Tech Mono', 'Courier New', monospace",
  letterSpacing: '0.04em',
  cursor: 'pointer'
};

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

const bindingCodes = (sideMap, slot) => {
  const source = slot.polarity
    ? sideMap?.[slot.action]?.[slot.polarity]
    : sideMap?.[slot.action];
  return (Array.isArray(source) ? source : [source]).filter(Boolean);
};

const formatCode = (code, isFrench) => {
  const formatted = formatMeleeInputCode(code);
  if (isFrench) return formatted;
  return formatted
    .replace(/^FLECHE /, 'ARROW ')
    .replace('ESPACE', 'SPACE')
    .replace('SHIFT G', 'LEFT SHIFT')
    .replace('SHIFT D', 'RIGHT SHIFT');
};

const readableState = (actor, isFrench) => {
  if (!actor) return isFrench ? 'EN ATTENTE' : 'STANDBY';
  if (Number(actor.shieldBreakTimer) > 0) return STATE_LABELS.shieldBreak[isFrench ? 'fr' : 'en'];
  if (actor.state === 'perfectShield') return STATE_LABELS.perfectShield[isFrench ? 'fr' : 'en'];
  if (actor.guarding) return isFrench ? 'EN GARDE' : 'GUARDING';
  if (actor.charging) return isFrench ? 'CHARGE' : 'CHARGING';
  if (actor.ledge) return isFrench ? 'SUSPENDU' : 'LEDGE HANG';
  const state = String(actor.state || 'idle');
  const localized = STATE_LABELS[state]?.[isFrench ? 'fr' : 'en'];
  return localized || state.replace(/([a-z])([A-Z])/g, '$1 $2').toUpperCase();
};

export default function MeleeControlsPanel({
  lang = 'fr',
  maps,
  localP2 = false,
  onRemap,
  onReset,
  runtimeActor,
  team = [],
  touchMode = false,
  superProfile = null,
  onTouchAction,
  trial = false,
  presentation = 'all',
  disabled = false
}) {
  const isFrench = lang === 'fr';
  const showSettings = presentation === 'all' || presentation === 'settings';
  const showMeters = presentation === 'all' || presentation === 'hud';
  const showTouch = presentation === 'all' || presentation === 'touch';
  const copy = isFrench
    ? {
        title: 'COMMANDES MÊLÉE',
        guard: 'GARDE',
        state: 'ÉTAT',
        charge: 'CHARGE',
        reset: 'RÉINITIALISER',
        bindings: 'AFFECTATIONS',
        touch: 'COMMANDES TACTILES',
        press: 'APPUYEZ SUR UNE TOUCHE',
        conflict: 'est déjà affectée à',
        retry: 'Choisissez une autre touche.',
        cancelled: 'Remappage annule.',
        instructions: 'Sélectionnez une affectation pour changer sa touche.',
        resetDone: 'Réinitialisation des commandes demandée.',
        player: 'JOUEUR 1',
        player2: 'JOUEUR 2'
      }
    : {
        title: 'MELEE CONTROLS',
        guard: 'GUARD',
        state: 'STATE',
        charge: 'CHARGE',
        reset: 'RESET',
        bindings: 'BINDINGS',
        touch: 'TOUCH CONTROLS',
        press: 'PRESS A KEY',
        conflict: 'is already assigned to',
        retry: 'Choose another key.',
        cancelled: 'Remapping cancelled.',
        instructions: 'Select a binding to change its key.',
        resetDone: 'Control reset requested.',
        player: 'PLAYER 1',
        player2: 'PLAYER 2'
      };
  if (trial) {
    copy.title = isFrench ? 'COMMANDES ÉPREUVE' : 'TRIAL CONTROLS';
    copy.guard = isFrench ? 'PROTECTION' : 'PROTECTION';
    copy.instructions = isFrench
      ? 'Utilise l action adaptée à l objectif affiché, sans chercher un adversaire.'
      : 'Use the action required by the displayed objective; there is no opponent.';
  }
  const titleId = useId();
  const liveId = useId();
  const normalizedMaps = useMemo(() => normalizeMeleeInputMaps(maps), [maps]);
  const [capture, setCapture] = useState(null);
  const [announcement, setAnnouncement] = useState('');

  const guardMaximum = Math.max(1, Number(runtimeActor?.guardMeterMax) || 100);
  const guardValue = clamp(Number(runtimeActor?.guardMeter) || 0, 0, guardMaximum);
  const guardPercent = Math.round((guardValue / guardMaximum) * 100);
  const chargeSeconds = clamp(Number(runtimeActor?.chargeHoldSeconds) || 0, 0, CHARGED_ATTACK_DATA.maxHoldSeconds);
  const chargePercent = Math.round((chargeSeconds / CHARGED_ATTACK_DATA.maxHoldSeconds) * 100);
  const superCharge = clamp(Number(runtimeActor?.specialCharge) || 0, 0, 100);
  const atLedge = runtimeActor?.currentHp > 0 && Boolean(runtimeActor.ledge);
  const touchControls = atLedge ? LEDGE_CONTROLS : TOUCH_CONTROLS;
  const airborne = ['jumpStart','jumpRise','jumpApex','fall','fastFall','ledgeDrop','ledgeJump',
    'aerialNeutral','aerialForward','aerialDown'].includes(runtimeActor?.state);
  const guardBroken = runtimeActor?.shieldBreakTimer > 0;
  const secondJump = (runtimeActor?.airJumps || 0) > 0;
  const alert = guardBroken || (airborne && !secondJump) || guardPercent < 25;
  const heldCharge = runtimeActor?.charging;
  const keyLabel = id => formatCode(normalizedMaps.player[MELEE_ACTIONS[id]]?.[0], isFrench);
  const briefLabel = control => !trial && shortLabels[control.id]?.[isFrench ? 0 : 1];
  const touchLevels = runtimeActor && !trial
    ? { shield: guardPercent, chargedAttack: chargePercent, special: Math.floor(superCharge) } : {};

  const slotLabel = slot => (
    (trial ? TRIAL_SLOT_LABELS[slot.id] : null)?.[isFrench ? 'fr' : 'en']
    || SLOT_LABELS[slot.id]?.[isFrench ? 'fr' : 'en']
    || slot.id
  );
  const sideLabel = side => side === 'cpu' ? copy.player2 : copy.player;

  const beginCapture = (side, slot) => {
    if (capture?.side === side && capture?.slot === slot.id) {
      setCapture(null);
      setAnnouncement(copy.cancelled);
      return;
    }
    setCapture({ side, slot: slot.id });
    setAnnouncement(`${sideLabel(side)} / ${slotLabel(slot)}: ${copy.press}. Escape ${isFrench ? 'annule' : 'cancels'}.`);
  };

  const handleCaptureKey = event => {
    if (!capture) return;
    event.preventDefault();
    event.stopPropagation();
    // The activation key may still be held when capture opens. Wait for a
    // fresh press, while consuming repeats so they cannot click or escape.
    if (event.repeat) return;
    if (event.code === 'Escape') {
      setCapture(null);
      setAnnouncement(copy.cancelled);
      return;
    }
    if (!event.code || event.code === 'Unidentified') return;
    const targetSlot = MELEE_REMAPPABLE_SLOTS.find(slot => slot.id === capture.slot);
    const label = targetSlot ? slotLabel(targetSlot) : capture.slot;
    const conflict = findMeleeAxisConflict(normalizedMaps, capture.side, capture.slot, event.code);
    if (conflict) {
      setAnnouncement(`${sideLabel(capture.side)} / ${label}: ${formatCode(event.code, isFrench)} ${copy.conflict} ${slotLabel(conflict)}. ${copy.retry}`);
      return;
    }
    onRemap?.(capture.side, capture.slot, event.code);
    setCapture(null);
    setAnnouncement(`${sideLabel(capture.side)} / ${label}: ${formatCode(event.code, isFrench)}.`);
  };

  const resetBindings = () => {
    setCapture(null);
    setAnnouncement(copy.resetDone);
    onReset?.();
  };

  const renderBindings = (side, label) => (
    <fieldset
      style={{
        minWidth: 0,
        margin: 0,
        padding: '7px 8px 8px',
        border: '1px solid rgba(57, 197, 187, 0.22)',
        borderRadius: 4
      }}
    >
      <legend style={{ padding: '0 5px', color: side === 'cpu' ? '#ffbd69' : '#62f3e8', letterSpacing: '0.1em' }}>
        {label} / {copy.bindings}
      </legend>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 4 }}>
        {MELEE_REMAPPABLE_SLOTS.map(slot => {
          const active = capture?.side === side && capture?.slot === slot.id;
          const codes = bindingCodes(normalizedMaps[side], slot);
          const codeLabel = codes.map(code => formatCode(code, isFrench)).join(' / ') || '\u2014';
          const labelText = slotLabel(slot);
          return (
            <button
              key={`${side}-${slot.id}`}
              type="button"
              aria-pressed={active}
              aria-describedby={liveId}
              aria-label={`${label} / ${labelText}: ${active ? copy.press : codeLabel}`}
              onClick={() => beginCapture(side, slot)}
              style={{
                ...retroButtonStyle,
                minWidth: 0,
                minHeight: 31,
                padding: '4px 6px',
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) auto',
                alignItems: 'center',
                gap: 5,
                borderColor: active ? '#ffe66d' : 'rgba(57, 197, 187, 0.32)',
                color: active ? '#fff7b2' : '#dffcff',
                boxShadow: active ? 'inset 0 0 10px rgba(255, 230, 109, 0.16)' : 'none'
              }}
            >
              <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'left', whiteSpace: 'nowrap' }}>
                {labelText}
              </span>
              <kbd
                style={{
                  maxWidth: 96,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  padding: '2px 4px',
                  color: active ? '#ffe66d' : '#62f3e8',
                  background: 'rgba(0, 0, 0, 0.45)',
                  border: '1px solid currentColor',
                  borderRadius: 2,
                  font: 'inherit',
                  whiteSpace: 'nowrap'
                }}
              >
                {active ? '\u2026' : codeLabel}
              </kbd>
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  return (
    <section
      className={`melee-controls-panel melee-controls-${presentation}`}
      aria-labelledby={showSettings ? titleId : undefined}
      aria-label={!showSettings ? copy.title : undefined}
      onKeyDownCapture={handleCaptureKey}
      onBlur={event => {
        if (capture && !event.currentTarget.contains(event.relatedTarget)) {
          setCapture(null);
          setAnnouncement(copy.cancelled);
        }
      }}
      style={presentation === 'all' || presentation === 'settings' ? panelStyle : undefined}
    >
      {showSettings && <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <h2 id={titleId} style={{ margin: 0, color: '#62f3e8', fontSize: 12, letterSpacing: '0.12em' }}>
          {copy.title}
        </h2>
        <button type="button" onClick={resetBindings} style={{ ...retroButtonStyle, minHeight: 29, padding: '4px 8px', color: '#ffbd69', borderColor: 'rgba(255, 189, 105, 0.5)' }}>
          {copy.reset}
        </button>
      </header>}

      {showMeters && <div className="melee-live-meters melee-action-card"
        data-stance={atLedge ? 'ledge' : heldCharge ? 'charging' : airborne ? 'air' : 'ground'}
        data-alert={alert}>
        <div className="melee-action-heading">
          <strong>{atLedge
            ? (runtimeActor.ledge.side === 'left' ? '→ ' : '← ') + (isFrench ? 'RETOUR AU BORD' : 'LEDGE OPTIONS')
            : readableState(runtimeActor, isFrench)}</strong>
          {guardBroken ? <b>{(Math.ceil(runtimeActor.shieldBreakTimer * 10) / 10).toFixed(1)} s</b>
            : airborne && !atLedge ? <b>{secondJump ? (isFrench ? '↑ SAUT AÉRIEN' : '↑ AIR JUMP')
              : (isFrench ? 'SAUT ÉPUISÉ' : 'NO JUMPS')}</b>
              : !trial && team.length > 0 && <span>{isFrench ? 'ÉQUIPE' : 'TEAM'} {team.filter(a => a.currentHp > 0).length}/{team.length}</span>}
        </div>
        {atLedge && !touchMode && <div className="melee-ledge-keys">
          {LEDGE_CONTROLS.map(control => <span key={control.id}>
            <kbd>{keyLabel(control.id)}</kbd>{briefLabel(control) || slotLabel(control)}
          </span>)}
        </div>}
        {atLedge && touchMode && <div className="melee-edge-note">
          {isFrench ? 'Choisir une sortie avec les commandes tactiles.' : 'Choose a ledge action below.'}
        </div>}
        <div className="melee-gauges">
          <div className="melee-gauge" data-low={guardPercent < 25}>
            <div><b>{copy.guard}</b><span>{guardPercent}%</span></div>
            <progress aria-label={copy.guard} value={guardValue} max={guardMaximum} />
          </div>
          <div className="melee-gauge melee-power" data-full={heldCharge ? chargePercent === 100 : superCharge >= 100}>
            {heldCharge || trial ? <>
              <div><b>{copy.charge}</b><span>{chargePercent}%</span></div>
              <progress aria-label={copy.charge} value={chargePercent} max={100} />
            </> : <>
              <div><b>{superProfile ? 'SUPER' : (isFrench ? 'ÉNERGIE' : 'POWER')}</b><span>{Math.floor(superCharge)}%</span></div>
              <progress aria-label={superProfile ? 'Super ' + superProfile.name : isFrench ? 'Énergie' : 'Power'} value={superCharge} max={100} />
            </>}
          </div>
        </div>
        {!atLedge && !trial && (heldCharge || superProfile) && <div className="melee-technique">
          {heldCharge
            ? <strong>{isFrench ? 'Relâcher pour frapper' : 'Release to strike'}</strong>
            : <><strong>{superProfile.name}</strong>
              <span>{isFrench ? 'Technique' : 'Skill'} 30% · Super {superProfile.meterCost || 100}%</span></>}
        </div>}
      </div>}

      {showSettings && <p id={liveId} role="status" aria-live="polite" aria-atomic="true" style={{ minHeight: 13, margin: 0, color: capture ? '#ffe66d' : '#8fa8ad' }}>
        {announcement || copy.instructions}
      </p>}

      {showSettings && <div style={{ display: 'grid', gridTemplateColumns: localP2 ? 'repeat(auto-fit, minmax(270px, 1fr))' : '1fr', gap: 7 }}>
        {renderBindings('player', copy.player)}
        {localP2 && renderBindings('cpu', copy.player2)}
      </div>}

      {showTouch && <fieldset className="melee-touch-field" style={{ margin: 0, padding: '7px 8px 8px', border: '1px solid rgba(57, 197, 187, 0.22)', borderRadius: 4 }}>
        <legend style={{ padding: '0 5px', color: '#62f3e8', letterSpacing: '0.1em' }}>{copy.touch}</legend>
        <div className="melee-touch-buttons" data-ledge={atLedge} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 5 }}>
          {touchControls.map(control => {
            const label = (trial ? TRIAL_SLOT_LABELS[control.id] : null)?.[isFrench ? 'fr' : 'en']
              || SLOT_LABELS[control.id]?.[isFrench ? 'fr' : 'en']
              || control.id;
            const level = touchLevels[control.id];
            const spent = control.id === 'jump' && airborne && !secondJump && !atLedge;
            return (
              <HeldControlButton
                key={control.id}
                type="button"
                aria-label={label}
                aria-description={spent ? (isFrench ? 'Saut aérien épuisé' : 'No air jumps left')
                  : level != null ? level + '%' : undefined}
                data-touch-slot={control.id}
                data-meter={level}
                data-warning={spent || (control.id === 'shield' && guardPercent < 25)}
                disabled={disabled}
                title={label}
                onInput={(source, phase) => onTouchAction?.(control.id, phase, source)}
                style={{
                  ...retroButtonStyle,
                  '--melee-level': level != null ? level + '%' : undefined,
                  minHeight: 42,
                  padding: '5px 6px',
                  display: 'grid',
                  placeItems: 'center',
                  gap: 2,
                  touchAction: 'none',
                  userSelect: 'none'
                }}
              >
                <b aria-hidden="true" style={{ color: '#62f3e8', fontSize: 14 }}>{spent ? '×' : control.glyph}</b>
                <small style={{ font: 'inherit', fontSize: 9 }}>{briefLabel(control) || label}</small>
              </HeldControlButton>
            );
          })}
        </div>
      </fieldset>}
    </section>
  );
}
