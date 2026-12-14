import { fighterRiposteKeys, fighterRhythmStatus, fighterStyleInfo } from './fighterRhythm.js';

export const fighterRhythmCaptions = {
  ready: ['PRÊT', 'READY', '#b1c9d0'],
  ko: ['K.O.', 'K.O.', '#ff8b82'],
  broken: ['GARDE BRISÉE', 'GUARD BREAK', '#ff8378'],
  stunned: ['ÉTOURDI', 'STUNNED', '#ff9c7a'],
  counter: ['CONTRE', 'COUNTER', '#ffe66e'],
  cast: ['TECHNIQUE', 'SKILL', '#d0afff'],
  startup: ['ATTAQUE', 'ATTACK', '#ffb346'],
  sequence: ['ENCHAÎNEMENT', 'SEQUENCE', '#ffb346'],
  recovery: ['RÉCUPÉRATION', 'RECOVERY', '#baa1eb'],
  opening: ['RIPOSTE', 'RIPOSTE', '#6affde'],
  perfect: ['PARADE', 'PARRY', '#6affde'],
  guard: ['GARDE', 'GUARD', '#80e0ff'],
  rearm: ['REPRISE', 'RESET', '#9ca6c3']
};

export function drawFighterRhythm(ctx, actor, width, lang, opponentControl, hasAssist) {
  const { phase, progress, style, canGuard } = fighterRhythmStatus(actor);
  const reverse = actor.side === 'cpu';
  const cpu = reverse && opponentControl !== 'p2';
  const key = fighterRiposteKeys(actor.rhythm, reverse);
  const [fr, en, color] = fighterRhythmCaptions[phase === 'opening' && !key ? 'perfect' : phase];
  const suffix = phase === 'opening' && !cpu ? '   ' + key : '';
  const label = (lang === 'fr' ? fr : en) + suffix;
  const left = reverse ? width - 372 : hasAssist ? 162 : 28;
  const span = hasAssist ? 210 : 344;
  const y = 133;
  ctx.save();
  ctx.fillStyle = '#05101ae6';
  ctx.fillRect(left, y, span, 27);
  ctx.fillStyle = '#223146';
  ctx.fillRect(left, y + 23, span, 4);
  ctx.fillStyle = color;
  const fill = span * progress;
  ctx.fillRect(reverse ? left + span - fill : left, y + 23, fill, 4);
  ctx.font = 'bold 16px "Share Tech Mono", monospace';
  ctx.textAlign = reverse ? 'left' : 'right';
  ctx.fillText(label, reverse ? left + 7 : left + span - 7, y + 12, span - 82);
  ctx.fillStyle = '#cde4ed';
  ctx.font = 'bold 13px "Share Tech Mono", monospace';
  ctx.textAlign = reverse ? 'right' : 'left';
  const name = canGuard ? fighterStyleInfo(style, lang).name : lang === 'fr' ? 'Technique' : 'Skill';
  ctx.fillText(name.toUpperCase(), reverse ? left + span - 7 : left + 7, y + 12, 67);
  ctx.restore();
  drawFighterShield(ctx, actor, phase);
}

export function drawFighterShield(ctx, actor, phase = fighterRhythmStatus(actor).phase) {
  ctx.save();
  // The shield edge sits beside the sprite. It shrinks to a thin blue line
  // when the timed guard expires, independently from the guard stock bar.
  if (actor.guarding && phase !== 'broken') {
    const x = actor.x + actor.facing * 43;
    ctx.strokeStyle = phase === 'opening' || phase === 'perfect' ? '#6affde' : '#80e0ff';
    ctx.lineWidth = phase === 'guard' ? 2 : 4;
    ctx.beginPath();
    ctx.moveTo(x - actor.facing * 11, actor.y - 118);
    ctx.lineTo(x + actor.facing * 9, actor.y - 98);
    ctx.lineTo(x + actor.facing * 9, actor.y - 35);
    ctx.lineTo(x - actor.facing * 11, actor.y - 16);
    ctx.stroke();
  }
  ctx.restore();
}
