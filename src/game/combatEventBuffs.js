// Event power-ups have independent clocks. Reusing one refreshes its duration;
// distinct sources multiply without ever changing a unit's prepared stats.
const EVENT_BUFFS = Object.freeze({
  resonance_rhythm: Object.freeze({ ticks: 480, damage: 1, speed: 1 }),
  resonance_rally: Object.freeze({ ticks: 480, damage: 1.35, speed: 1 }),
  resonance_haste: Object.freeze({ ticks: 480, damage: 1, speed: 1.3 }),
  resonance_slow: Object.freeze({ ticks: 360, damage: 1, speed: 0.4 }),
  resonance_weaken: Object.freeze({ ticks: 360, damage: 0.6, speed: 1 }),
  iris_invuln: Object.freeze({ ticks: 240, damage: 1, speed: 1 }),
  quad_damage: Object.freeze({ ticks: 600, damage: 2, speed: 1 }),
  magia_erebea: Object.freeze({ ticks: 900, damage: 1.5, speed: 1.2 })
});

export function grantCombatEventBuff(unit, effect, ticks) {
  const definition = EVENT_BUFFS[effect];
  if (!definition || !unit || unit.currentHp <= 0) return false;
  unit.combatEventBuffs ||= {};
  const requested = Number.isSafeInteger(ticks) && ticks > 0 ? Math.min(ticks, definition.ticks) : definition.ticks;
  unit.combatEventBuffs[effect] = Math.max(requested, unit.combatEventBuffs[effect] || 0);
  return true;
}

export function tickCombatEventBuffs(unit) {
  for (const effect of Object.keys(unit?.combatEventBuffs || {})) {
    const remaining = Math.max(0, (Number(unit.combatEventBuffs[effect]) || 0) - 1);
    if (remaining > 0) unit.combatEventBuffs[effect] = remaining;
    else delete unit.combatEventBuffs[effect];
  }
}

function getEventMultiplier(unit, stat) {
  return Object.entries(unit?.combatEventBuffs || {}).reduce((multiplier, [effect, remaining]) => (
    remaining > 0 ? multiplier * (EVENT_BUFFS[effect]?.[stat] || 1) : multiplier
  ), 1);
}

// Four one-second accents, each followed by one second to reposition.
// Reading the remaining simulation ticks keeps preview and damage in sync.
export function isEventAccent(unit) {
  const ticks = unit?.combatEventBuffs?.resonance_rhythm;
  return ticks > 0 && (ticks - 1) % 120 >= 60;
}

export const getCombatEventDamageMultiplier = unit =>
  getEventMultiplier(unit, 'damage') * (isEventAccent(unit) ? 1.5 : 1);
export const getCombatEventSpeedMultiplier = unit => getEventMultiplier(unit, 'speed');
