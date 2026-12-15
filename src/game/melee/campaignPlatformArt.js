import { markReady, markX } from './campaignPlatforms.js';

const dark = '#071321';
const lit = '#7affdf';

function medallion(ctx, x, y, color, type, taken, ready) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = 2;
  ctx.fillStyle = dark;
  ctx.strokeStyle = taken ? lit : ready ? color : '#9babbc';
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(15, 0);
  ctx.lineTo(0, 16);
  ctx.lineTo(-15, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  if (taken) {
    ctx.moveTo(-6, 0);
    ctx.lineTo(-2, 4);
    ctx.lineTo(6, -4);
  } else if (!ready || type === 'lock') {
    ctx.arc(0, -2, 3, Math.PI, 0);
    ctx.strokeRect(-5, -2, 10, 7);
  } else if (type === 'line') {
    for (const dy of [-4, 0, 4]) {
      ctx.moveTo(-5, dy);
      ctx.lineTo(dy === 4 ? 1 : 5, dy);
    }
  } else if (type === 'memory') {
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.moveTo(0, -3);
    ctx.lineTo(0, 0);
    ctx.lineTo(3, 0);
  } else {
    ctx.moveTo(0, -7);
    ctx.lineTo(5, -2);
    ctx.lineTo(0, 8);
    ctx.lineTo(-5, -2);
    ctx.closePath();
  }
  ctx.stroke();
  ctx.restore();
}

export function drawCampaignField(ctx, engine, lang) {
  const { arena: { field }, platforms, width } = engine;
  const floor = platforms[0].y;
  const locale = lang === 'fr' ? 0 : 1;
  ctx.save();
  ctx.lineJoin = 'round';
  for (const at of field.pads) {
    const x = width * at;
    const size = width * .04;
    ctx.fillStyle = dark;
    ctx.strokeStyle = lit;
    ctx.lineWidth = 2;
    ctx.fillRect(x - size, floor - 10, 2 * size, 20);
    ctx.strokeRect(x - size, floor - 10, 2 * size, 20);
    // Leave the full launch area visible even when occupied by a character.
    for (const factor of [-.64, 0, .64]) {
      ctx.beginPath();
      ctx.moveTo(x + size * factor - 7, floor + 3);
      ctx.lineTo(x + size * factor, floor - 4);
      ctx.lineTo(x + size * factor + 7, floor + 3);
      ctx.stroke();
    }
    ctx.fillStyle = '#7affdf28';
    ctx.fillRect(x - size, floor - 42, 2 * size, 31);
  }
  for (const p of platforms) {
    for (const [index, fraction] of p.marks || []) {
      const x = markX(p, fraction);
      const taken = field.taken.has(index);
      const ready = markReady(engine, index);
      ctx.fillStyle = taken ? lit : ready ? field.color : '#9babbc';
      ctx.fillRect(x - width * .032, p.y - 5, width * .064, 6);
      medallion(ctx, x, p.y - 26, field.color, field.type, taken, ready);
    }
  }
  // Leave the upper corners to the combat controls on landscape phones.
  const cx = width / 2;
  const panel = Math.min(390, width - 438);
  const top = floor + (engine.height - floor - 48) / 2;
  if (panel > 190) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#041121e6';
    ctx.fillRect(cx - panel / 2, top, panel, 48);
    ctx.font = 'bold 16px system-ui';
    ctx.fillStyle = field.color;
    const label = field.shields ? (locale ? 'Shield charges' : 'Charges du bouclier') + ' × ' + field.shields
      : field.goal[locale] + '   ' + field.taken.size + '/' + field.count;
    ctx.fillText(label, cx, top + 20, panel - 12);
    ctx.font = 'bold 15px system-ui';
    ctx.fillStyle = lit;
    ctx.fillText(locale ? '↑ Jump on a pad    ↓ + Jump to descend' : '↑ Saut sur tremplin    ↓ + Saut pour descendre', cx, top + 40, panel - 12);
  }
  ctx.restore();
}

// A landmark behind each climb preserves the shared Nexus skyline and floor.
export function drawCampaignLandmark(ctx, engine) {
  const { arena: { field }, width, height, platforms } = engine;
  const horizon = platforms[0].y;
  ctx.save();
  ctx.fillStyle = { crystal: '#38170347', memory: '#faffeb23', line: '#041c4061', lock: '#2207216b' }[field.type];
  ctx.fillRect(0, 0, width, horizon);
  ctx.strokeStyle = field.color;
  ctx.lineWidth = 2;
  for (const fraction of field.pads) {
    const x = width * fraction;
    const radius = .19 * height;
    const y = height * (field.type === 'line' ? .27 : .42);
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = .55;
    if (field.type === 'crystal') {
      // The forge shields light on either side of the protected artifact.
      for (let i = 0; i < 6; i++) {
        ctx.lineWidth = 10;
        ctx.strokeStyle = i < field.shields ? '#ffefb1' : '#35211c';
        ctx.beginPath();
        ctx.arc(0, 0, radius, .075, Math.PI / 3 - .075);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.strokeStyle = field.color;
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
    } else if (field.type === 'memory') {
      for (const scale of [1, .79, .64]) {
        ctx.beginPath();
        ctx.moveTo(-radius * scale, radius);
        ctx.lineTo(-radius * scale, 0);
        ctx.arc(0, 0, radius * scale, Math.PI, 2 * Math.PI);
        ctx.lineTo(radius * scale, radius);
        ctx.stroke();
      }
    } else if (field.type === 'line') {
      for (const angle of [-.55, .55]) {
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 1.45, radius * .52, angle, 0, 2 * Math.PI);
        ctx.stroke();
      }
    } else {
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, -radius * 1.45);
        ctx.lineTo(radius * .27, -radius * .71);
        ctx.lineTo(0, -radius * .39);
        ctx.lineTo(-radius * .27, -radius * .71);
        ctx.closePath();
        if (field.taken.has(i)) {
          ctx.fillStyle = lit;
          ctx.fill();
        }
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
    }
    ctx.restore();
  }
  ctx.restore();
}
