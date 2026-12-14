// A branch belongs to one accepted light hit against the same active rival.
// The launch token is shared with that projectile's release copy, so a late
// impact cannot cancel a newer attack or restore a departed fighter's turn.
const LINK_SECONDS = 0.5;
const HEAVY_REACH = 96;
const HEAVY_STEP = { assault: 110, bulwark: 68, ranged: 84 };

export function breakFighterChain(actor) {
  actor.chain = null;
  actor.chainSource = null;
}

export function tickFighterChain(actor, dt) {
  if (!actor.chain) return;
  actor.chain.remaining -= dt;
  if (actor.chain.remaining < 1e-8) breakFighterChain(actor);
}

export function fighterTechniqueCost(actor) {
  return actor.chain ? (actor.chain.count === 1 ? 20 : 10) : 30;
}

export function fighterBranches(actor, target) {
  const chain = actor.chain;
  if (!chain || !target || target.currentHp <= 0 || target.runtimeId !== chain.target
    || actor.sourceControlWave16?.inputProxy || actor.guarding
    || (actor.action && actor.action.chainSource !== actor.chainSource)) return null;
  const distance = Math.abs(target.x - actor.x);
  return {
    count: chain.count,
    remaining: chain.remaining,
    progress: chain.remaining / LINK_SECONDS,
    light: true,
    heavy: distance <= HEAVY_REACH + HEAVY_STEP[actor.rhythm.style],
    special: !!actor.technique && actor.meter >= fighterTechniqueCost(actor) && actor.abilityCooldowns.secondary <= 0
  };
}

export function fighterBranchKeys(branches, reverse, gamepad = false) {
  if (!branches) return '';
  const [light, heavy, special] = gamepad ? ['X', 'Y', 'B'] : reverse ? ['P', 'M', 'L'] : ['F', 'G', 'H'];
  return [light, branches.heavy && heavy, branches.special && special]
    .filter(Boolean).join(' ');
}

export function commitFighterChain(actor, target, count) {
  const action = actor.action;
  breakFighterChain(actor);
  if (!actor.chainEnabled || !target || actor.sourceControlWave16?.inputProxy
    || (action.type !== 'light' && !count)) return;
  if (action.type === 'light') {
    actor.chainSource = { target: target.runtimeId, count: count + 1 };
    action.chainSource = actor.chainSource;
  }
  if (!count) return;
  const heavy = action.type === 'heavy';
  const approach = heavy ? HEAVY_STEP[actor.rhythm.style]
    : action.delivery === 'projectile' || action.delivery === 'area' || action.delivery === 'support' ? 0 : 46;
  action.follow = { count: count + 1, target: target.runtimeId, approach, moved: 0 };
  if (heavy) {
    action.knockback += 55 * count;
    action.guardDamage += 5 * count;
  }
}

export function advanceFighterChain(actor, target, width) {
  const action = actor.action, move = action.follow;
  if (!move?.approach || action.resolved || move.target !== target?.runtimeId || !(action.hitAt > 0)) return;
  const gap = (target.x - actor.x) * action.facing;
  const delta = Math.min(gap - 62, move.approach * Math.min(1, action.elapsed / action.hitAt) - move.moved);
  if (delta <= 0) return;
  actor.x = Math.max(66, Math.min(width - 66, actor.x + action.facing * delta));
  move.moved += delta;
}

export function confirmFighterChain(actor, target, action) {
  const source = action.chainSource;
  if (!source || source !== actor.chainSource || source.target !== target.runtimeId || source.count >= 3
    || actor.guarding || actor.hitstun > 0 || actor.guardBreak > 0 || target.currentHp <= 0) return;
  actor.chain = { remaining: LINK_SECONDS, target: source.target, count: source.count, queued: null };
}

// Supplied secondary techniques are used by H/L only. G/M remains a cost-free
// close strike. Healing scales with the source factor (1.2 = 12% of max HP).
export function nexusTechniqueSpec(identity, base) {
  const support = identity.effect !== 'damage';
  const zone = identity.delivery === 'area';
  return {
    ...base, identity, nexusTechnique: true, color: identity.color, effect: identity.effect,
    duration: identity.duration, hitAt: zone ? 0.44 : identity.hitAt, delivery: identity.delivery,
    range: identity.range, areaRadius: zone ? 54 : identity.areaRadius,
    base: support ? 0 : base.base * identity.multiplier,
    cooldownSlot: 'secondary', cooldown: identity.sourceAbility.cd,
    targetSide: identity.effect === 'guard' || identity.effect === 'buff' ? 'self' : identity.targetSide,
    shape: identity.shape, maxTargets: identity.maxTargets, effectDuration: identity.effectDuration,
    healRatio: identity.healRatio || identity.multiplier / 10,
    guardReduce: identity.guardReduce, buffMultiplier: identity.buffMultiplier
  };
}

export function drawFighterTechnique(ctx, actor, groundY) {
  const action = actor.action;
  if (!action?.nexusTechnique || action.resolved) return;
  const p = Math.min(1, action.elapsed / action.hitAt);
  ctx.save();
  ctx.strokeStyle = action.color;
  ctx.lineWidth = 3;
  if (action.zoneX != null) {
    const x = action.zoneX, radius = action.areaRadius;
    ctx.fillStyle = '#130f27c9';
    ctx.beginPath();
    ctx.ellipse(x, groundY - 1, radius, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#fff1c8';
    ctx.beginPath();
    ctx.ellipse(x, groundY - 1, radius * (1 - p), 10 * (1 - p), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.translate(x, groundY - 144 + p * 118);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = action.color;
    ctx.fillRect(-8, -8, 16, 16);
    ctx.strokeRect(-10, -10, 20, 20);
  } else {
    const support = action.delivery === 'support';
    const x = actor.x + (support ? 0 : actor.facing * 50);
    const y = actor.y - 65;
    ctx.beginPath();
    ctx.arc(x, y, support ? 53 + 15 * p : 12 + 16 * p, -Math.PI / 2, Math.PI * (2 * p - 0.5));
    ctx.stroke();
    if (action.effect === 'heal') {
      ctx.fillStyle = '#a7ffd0';
      ctx.fillRect(x - 11, y - 3, 22, 6);
      ctx.fillRect(x - 3, y - 11, 6, 22);
    }
  }
  ctx.restore();
}
