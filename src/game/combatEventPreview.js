import { resolveSignatureInvocation } from './signatureCatalog.js';
import { getResonanceEvent, isFullGaugeEvent } from './resonanceEventRules.js';

export function combatEventPreview(item, carrier, lang = 'fr', mode = null) {
  if (!item) return '';
  const fr = lang === 'fr';
  const signature = resolveSignatureInvocation(item, carrier);
  if (signature) return (fr ? 'Invocation liée à ' : 'Signature for ') + carrier.name;
  const rule = getResonanceEvent(item.effect);
  if (!rule) return item.desc?.[lang] || '';
  const parts = [];
  if (isFullGaugeEvent(item.effect) && !mode) parts.push(fr ? 'RPG · ATB pleine' : 'RPG · full ATB');
  if (rule.cleanse) {
    const status =
      rule.cleanse === true
        ? fr
          ? 'tous les malus'
          : 'all ailments'
        : rule.cleanse.length > 1
          ? fr
            ? 'infection et irradiation'
            : 'infection and radiation'
          : rule.cleanse[0] === 'radiated'
            ? fr
              ? 'irradiation'
              : 'radiation'
            : fr
              ? 'brouillage'
              : 'glitch';
    parts.push((fr ? 'Purge ' : 'Cleanse ') + status);
  }
  if (rule.heal) parts.push((fr ? 'Équipe +' : 'Team +') + rule.heal + (fr ? ' PV' : ' HP'));
  if (rule.regen) parts.push((fr ? 'Soin ' : 'Heal ') + '3×' + rule.regen + (fr ? ' PV en 3 s' : ' HP in 3 s'));
  if (rule.recharge) parts.push((fr ? 'Spécial ' : 'Special ') + '3×' + rule.recharge + (fr ? ' en 3 s' : ' in 3 s'));
  if (rule.ward) parts.push((fr ? 'Protection contre les coups ' : 'Hit protection ') + rule.ward + ' s');
  if (rule.rhythm) parts.push(fr ? '♫ Dégâts ×1,5 une seconde sur deux pendant 8 s' : '♫ Damage ×1.5 every other second for 8 s');
  if (rule.charge) parts.push((fr ? 'Spécial +' : 'Special +') + rule.charge);
  if (rule.rescue)
    parts.push((fr ? 'Allié le plus faible +' : 'Weakest ally +') + rule.rescue + (fr ? ' PV' : ' HP'));
  if (rule.shield) parts.push((fr ? 'Bouclier ' : 'Shield ') + rule.shield);
  if (rule.rally) parts.push((fr ? 'Dégâts +35 %' : 'Damage +35%') + ' · 8 s');
  if (rule.double) parts.push((fr ? 'Dégâts' : 'Damage') + ' ×2 · 10 s');
  if (rule.haste) parts.push((fr ? 'Vitesse +30 %' : 'Speed +30%') + ' · 8 s');
  if (rule.breach) parts.push(fr ? 'Brise le bouclier d’objet' : 'Breaks item shields');
  if (rule.dispel) parts.push(fr ? 'Dissipe les bonus d’objet' : 'Dispels item buffs');
  if (rule.slow) parts.push((fr ? 'Vitesse adverse −60 %' : 'Enemy speed −60%') + ' · 6 s');
  if (rule.weaken) parts.push((fr ? 'Dégâts adverses −40 %' : 'Enemy damage −40%') + ' · 6 s');
  if (rule.hit || rule.delayed) {
    const pulses = rule.pulses ? ' + ' + rule.pulses.length + '×' + rule.pulses[0] : '';
    const countdown = rule.delayed ? (fr ? ' après 3 s' : ' after 3 s') : '';
    parts.push('Base ' + (rule.hit || rule.delayed) + pulses + countdown);
  }
  if (rule.lastStand) parts.push('+' + rule.lastStand + (fr ? ' si le porteur a 50 % de PV ou moins' : ' at or below 50% carrier HP'));
  if (rule.perBrokenShield) parts.push('+' + rule.perBrokenShield + (fr ? ' sur la cible dont le bouclier cède' : ' against a target with a broken shield'));
  if (rule.push && (!mode || mode === 'Smash')) parts.push((fr ? 'Recul en Mêlée ' : 'Melee knockback ') + rule.push);
  if (rule.weakestFoe) parts.push(fr ? 'Ennemi au plus faible % de PV' : 'Enemy with lowest HP %');
  if (rule.perCleanse)
    parts.push('+' + rule.perCleanse + (fr ? ' par malus purgé (max. 5)' : ' per cleanse (max 5)'));
  if (rule.burn) parts.push((fr ? 'Brûlure ' : 'Burn ') + '3×' + rule.burn);
  if (rule.drain) parts.push(fr ? 'PV volés partagés' : 'Drained HP shared');
  if (rule.strongest) parts.push(fr ? 'Cible aux PV les plus élevés' : 'Highest HP target');
  return parts.join(' · ');
}
