// Canvas and accessible target buttons use the same runtime IDs. Empty space
// never confirms a command or changes the acting character.
import { isUberProfileWave17, isJadeInformationProfileWave17 } from './combat/sourceMechanicsWave17.js';
import { isSourceBubbleCaptureProfileWave17 } from './combat/sourceBubbleCaptureWave17.js';
const seconds = (value, fr) => Number.isFinite(Number(value)) && value !== null
  ? Number(value).toLocaleString(fr ? 'fr-FR' : 'en-US', { maximumFractionDigits: 2 }) : '—';

// Present the resolved typed profile. Names alone must never imply immunity,
// target eligibility, a successful counter, or control of an arbitrary enemy.
export function getRpgSourceEffectPresentation(targeting, lang = 'fr') {
  const profile = targeting?.profile;
  if (!profile) return null;
  const fr = lang === 'fr';
  if (isSourceBubbleCaptureProfileWave17(profile)) return {
    label: fr ? 'CAPTURE NON LÉTALE · 1,25 s' : 'NONLETHAL CAPTURE · 1.25 s',
    detail: fr ? 'Sur une cible capturable uniquement. Immobilise sans blesser, soulever ou changer le camp de la cible.'
      : 'Capturable targets only. Immobilizes without damage, lifting or changing the target’s team.',
    hideDamageEstimate: true
  };
  if (isUberProfileWave17(profile)) return {
    label: fr ? 'ÜBERCHARGE · 8 s · Medic et patient connecté' : 'ÜBERCHARGE · 8 s · Medic and connected patient',
    detail: fr ? 'Charge complète et faisceau vers un allié vivant requis. Invulnérabilité du Medic et de ce patient, sans bonus offensif.'
      : 'Requires full charge and a beam connected to a living ally. Invulnerability for Medic and that patient, without an offensive bonus.',
    hideDamageEstimate: true
  };
  if (isJadeInformationProfileWave17(profile)) return {
    label: fr ? 'PHOTOGRAPHIE · information · 3 s' : 'PHOTOGRAPHY · information · 3 s',
    detail: fr ? 'Révèle la cible hostile choisie. Aucun dégât, soin ou bonus d’attaque.'
      : 'Reveals the selected hostile target. No damage, healing or attack bonus.',
    hideDamageEstimate: true
  };
  if (profile.invulnerabilityKind === 'mugman-super-art-ii') return {
    label: `${fr ? 'INVULNÉRABLE' : 'INVULNERABLE'} · ${seconds(profile.invulnerabilityDuration, fr)} s`,
    detail: targeting.summon?.kind === 'reinforcement'
      ? (fr ? 'Relais adapté vers l’appelant uniquement. Aucun dégât, soin ou bonus offensif.' : 'Adapted relay to the caller only. No damage, healing or offensive bonus.')
      : (fr ? 'Super Art II : protection personnelle après l’activation.' : 'Super Art II: personal protection after activation.'),
    hideDamageEstimate: true
  };
  if (profile.shieldKind === 'shield-pal-one-hit') return {
    label: fr ? 'SHIELD PAL · 1 coup' : 'SHIELD PAL · 1 hit',
    detail: fr ? 'Persiste jusqu’au prochain coup qui infligerait des dégâts. Ne se cumule pas.' : 'Persists until the next damaging hit. Does not stack.',
    hideDamageEstimate: true
  };
  if (profile.counterKind === 'yukikaze') return {
    label: `${fr ? 'CONTRE CONDITIONNEL' : 'CONDITIONAL COUNTER'} · ${seconds(profile.counterWindowDuration, fr)} s`,
    detail: fr ? 'Yukikaze : attend un contact adverse recevable. La riposte doit ensuite toucher ; les projections et prises ne déclenchent pas le contre.'
      : 'Yukikaze: waits for an eligible incoming contact. The retaliation must then connect; throws and grabs do not trigger it.',
    hideDamageEstimate: true
  };
  if (profile.controlKind === 'paralyzer') return {
    label: `PARALYZER · ${seconds(profile.controlDuration, fr)} s`,
    detail: fr ? 'Autorisation Sibyl spécifique à l’épisode 21. Cible explicitement éligible uniquement ; immobilisation sans dégâts.'
      : 'Episode 21 Sibyl authorization. Only an explicitly eligible target; immobilization without damage.',
    hideDamageEstimate: true
  };
  if (profile.controlKind === 'possession') return {
    label: `${fr ? 'POSSESSION' : 'POSSESSION'} · ${seconds(profile.controlDuration, fr)} s`,
    detail: fr ? `Slig éligible uniquement. Chant de ${seconds(profile.channelDuration, fr)} s, interrompu si Abe est touché. Contrôle des commandes sans changer de camp.`
      : `Eligible Slig only. ${seconds(profile.channelDuration, fr)} s chant, interrupted if Abe is hit. Input control without changing sides.`,
    hideDamageEstimate: true
  };
  if (profile.effect === 'damage' && profile.multiplier === 0
    && (profile.action?.statusEffect || profile.action?.rpgProfile?.statusEffect) === 'glitched') return {
    label: 'Glitch',
    detail: fr ? 'Recharge de l’ATB à demi-vitesse pendant 5 s. 0 PV perdus.'
      : 'ATB fills at half speed for 5 s. 0 HP lost.',
    hideDamageEstimate: true
  };
  return null;
}

export function getRpgSourceStatusPresentation(actor, lang = 'fr') {
  const fr = lang === 'fr', protection = actor?.sourceProtectionWave16, control = actor?.sourceControlWave16;
  if (protection?.active) {
    if (protection.kind === 'mugman-super-art-ii') return `${fr ? 'INVULNÉRABLE' : 'INVULNERABLE'} ${seconds(protection.remaining, fr)} s`;
    if (protection.kind === 'shield-pal-one-hit') return `SHIELD PAL · ${protection.charges} ${fr ? 'coup' : 'hit'}`;
    if (protection.kind === 'yukikaze') return `${fr ? 'CONTRE EN ATTENTE' : 'COUNTER READY'} ${seconds(protection.remaining, fr)} s`;
  }
  if (control?.active) {
    if (control.phase === 'channeling') return `${fr ? 'CHANT' : 'CHANT'} ${seconds(control.channelRemaining, fr)} s`;
    return `${control.kind === 'paralyzer' ? 'PARALYZER' : 'POSSESSION'} ${seconds(control.remaining, fr)} s`;
  }
  return null;
}

export function pickRpgTarget(targeting, x, y) {
  if (!targeting || !Number.isFinite(x) || !Number.isFinite(y)) return null;
  return targeting.eligibleTargets.map(target => ({ target, distance: Math.hypot((x - target.x) / (target.hitWidth || 42), (y - target.y) / (target.hitHeight || 48)) }))
    .filter(entry => entry.distance <= 1)
    .sort((a, b) => a.distance - b.distance)[0]?.target.id || null;
}

// The simulation supplies the exact footprint. Clip it to the caster's
// reach so a disk or the corners of a wide line cannot promise extra hits.
function drawRpgFootprint(ctx, actor, targeting, color) {
  const { zone, profile } = targeting;
  if (!zone || !actor) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(actor.x, actor.y, profile.range, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(zone.x, zone.y);
  ctx.beginPath();
  if (zone.shape === 'area') {
    ctx.arc(0, 0, zone.radius, 0, Math.PI * 2);
  } else {
    ctx.rotate(zone.angle);
    if (zone.shape === 'line') {
      ctx.rect(0, -zone.halfWidth, zone.range, 2 * zone.halfWidth);
    } else {
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, zone.range, -zone.halfAngle, zone.halfAngle);
      ctx.closePath();
    }
  }
  ctx.fillStyle = color + '21';
  ctx.fill();
  ctx.strokeStyle = color + 'bc';
  ctx.setLineDash([8, 4]);
  ctx.stroke();
  ctx.restore();
}

export function drawRpgTargeting(ctx, targeting, actors, lang = 'fr') {
  if (!targeting) return;
  const actor = actors.find(unit => (unit.battleId || unit.runtimeId || unit.id) === targeting.actorId);
  const affectedColor = targeting.effect === 'control' ? '#d0acff' : '#a2ffc3';
  ctx.save();
  ctx.lineWidth = 2;
  drawRpgFootprint(ctx, actor, targeting, affectedColor);
  if (actor && targeting.assist?.valid && targeting.assist.selectedId) {
    const partner = actors.find(unit => (unit.battleId || unit.runtimeId || unit.id) === targeting.assist.selectedId);
    if (partner) {
      ctx.save();
      ctx.strokeStyle = '#84f1e2';
      ctx.fillStyle = '#52ddd338';
      ctx.beginPath();
      ctx.ellipse(partner.x, partner.y + 1, 23, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const offset = targeting.side === 'enemy' ? 32 : -32;
      ctx.beginPath();
      ctx.moveTo(actor.x, actor.y);
      ctx.quadraticCurveTo((actor.x + partner.x) / 2 + offset, partner.y, partner.x, partner.y);
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.restore();
    }
  }
  const sourceEffect = getRpgSourceEffectPresentation(targeting, lang);
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  const labels = [];
  targeting.eligibleTargets.forEach(target => {
    const affected = targeting.previewTargetIds.includes(target.id);
    ctx.strokeStyle = affected ? affectedColor : '#f5d572';
    ctx.fillStyle = affected ? affectedColor : '#f5d572';
    if (affected && actor && !targeting.zone) {
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(actor.x, actor.y); ctx.lineTo(target.x, target.y); ctx.stroke();
    }
    ctx.setLineDash(affected ? [] : [4, 4]);
    ctx.beginPath(); ctx.ellipse(target.x, target.y, target.hitWidth || 42, target.hitHeight || 48, 0, 0, Math.PI * 2); ctx.stroke();
    const estimate = targeting.estimates?.find(entry => entry.id === target.id);
    if (targeting.zone && targeting.selectedTargetIds.includes(target.id)) {
      // Distinguish the selected aim point from secondary recipients.
      ctx.beginPath();
      ctx.moveTo(target.x - 8, target.y); ctx.lineTo(target.x + 8, target.y);
      ctx.moveTo(target.x, target.y - 8); ctx.lineTo(target.x, target.y + 8);
      ctx.strokeStyle = '#fff'; ctx.setLineDash([]); ctx.stroke();
    }
    const runtimeActor = actors.find(unit => (unit.battleId || unit.runtimeId || unit.id) === target.id);
    const status = getRpgSourceStatusPresentation(runtimeActor, lang);
    const shortcut = target.shortcut ? `[${target.shortcut}] ` : '';
    const label = `${shortcut}${affected ? '✓ ' : ''}${target.name}${affected && estimate?.amount > 0 && !sourceEffect?.hideDamageEstimate ? ` (${estimate.min}–${estimate.max})` : ''}${status ? ` · ${status}` : ''}`;
    const halfWidth = Math.min(ctx.canvas.width / 2, ctx.measureText(label).width / 2 + 4);
    const labelX = Math.max(halfWidth, Math.min(ctx.canvas.width - halfWidth, target.x));
    const originY = Math.max(40, target.y - (target.hitHeight || 48) - 8);
    let labelY = originY;
    const overlaps = y => labels.some(box => Math.abs(box.x - labelX) < box.halfWidth + halfWidth + 2 && Math.abs(box.y - y) < 19);
    while (labelY >= 40 && overlaps(labelY)) labelY -= 19;
    if (labelY < 40) {
      labelY = originY;
      while (labelY + 24 <= ctx.canvas.height && overlaps(labelY)) labelY += 19;
    }
    labels.push({ x: labelX, y: labelY, halfWidth, label, color: affected ? affectedColor : '#f5d572' });
  });
  // Draw labels last so another unit's outline cannot cut through a name.
  labels.forEach(({ x, y, halfWidth, label, color }) => {
    ctx.fillStyle = '#07121deb'; ctx.fillRect(x - halfWidth, y - 12, halfWidth * 2, 17);
    ctx.fillStyle = color; ctx.fillText(label, x, y, ctx.canvas.width - 8);
  });
  ctx.restore();
}
