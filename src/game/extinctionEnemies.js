/**
 * Original vector silhouettes for the six Extinction entities. Local space
 * runs from -16 to +16 across and 0 to 76 down. The core sits at (0, 28).
 * Each polygon describes the right half of a plate, mirrored about x = 0.
 * Palettes come from the existing archetypes; no roster art is repurposed.
 */
const silhouettes = {
  Traqueur: {
    shell: [0, 8, 11, 0, 8, 18, 15, 26, 10, 38, 15, 52, 7, 45, 4, 61, 10, 76, 0, 63],
    plate: [0, 15, 10, 8, 6, 21, 12, 26, 5, 41, 0, 47],
    visor: [0, 25, 9, 22, 5, 31, 0, 33]
  },
  Sniper: {
    shell: [0, 0, 8, 10, 11, 23, 8, 34, 16, 57, 8, 50, 4, 76, 0, 61],
    plate: [0, 6, 6, 14, 8, 31, 5, 42, 0, 57],
    visor: [0, 15, 6, 27, 0, 39]
  },
  Briseur: {
    shell: [0, 3, 9, 3, 9, 13, 16, 10, 16, 51, 10, 55, 10, 76, 2, 76, 0, 52],
    plate: [0, 9, 7, 9, 7, 21, 14, 17, 14, 39, 9, 35, 7, 48, 0, 52],
    visor: [0, 22, 10, 22, 10, 30, 0, 36]
  },
  Essaim: {
    shell: [0, 10, 15, 0, 12, 19, 16, 38, 7, 32, 9, 48, 16, 62, 4, 57, 0, 76],
    plate: [0, 18, 14, 7, 6, 30, 11, 49, 4, 43, 0, 61],
    visor: [0, 16, 6, 28, 0, 42]
  },
  'Drone Protecteur': {
    shell: [0, 10, 7, 19, 15, 0, 16, 39, 10, 56, 7, 40, 0, 76],
    plate: [0, 15, 8, 27, 13, 13, 13, 37, 7, 35, 0, 58],
    visor: [0, 19, 6, 24, 6, 32, 0, 37]
  },
  'Champion de Trame': {
    shell: [0, 0, 4, 12, 12, 2, 10, 20, 16, 16, 16, 43, 12, 39, 15, 69, 4, 55, 0, 76],
    plate: [0, 7, 4, 18, 9, 10, 7, 24, 14, 21, 11, 34, 5, 44, 0, 63],
    visor: [0, 18, 7, 28, 0, 41]
  }
};

// The renderer and the readout must agree on clipping and reticle alignment.
export function getExtinctionEnemyFrame(projection, enemy, width, height) {
  if (!Number.isFinite(projection.camZ) || !Number.isFinite(projection.aim) || projection.camZ <= 0.24 || Math.abs(projection.aim) >= 1.45) return null;
  const size = Math.max(0.6, Math.min(1.55, enemy.size || 1));
  const scale = Math.max(0.28, Math.min(1.8, 1.6 * Math.sqrt(size) / projection.camZ));
  const x = width / 2 + projection.aim * width * 0.78;
  if (x + 16 * scale <= 0 || x - 16 * scale >= width) return null;
  return { x, y: height / 2 - 28 * scale, w: 32 * scale, h: 76 * scale, scale };
}

function plate(ctx, points, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  for (let i = points.length - 2; i >= 0; i -= 2) ctx.lineTo(-points[i], points[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

export function drawExtinctionEnemy(ctx, enemy, frame, tick) {
  const shape = silhouettes[enemy.kind] || silhouettes.Traqueur;
  const champion = enemy.kind === 'Champion de Trame';
  ctx.save();
  ctx.translate(frame.x, frame.y);
  ctx.scale(frame.scale, frame.scale);
  ctx.lineJoin = 'round';
  ctx.lineWidth = 1.6;
  plate(ctx, shape.shell, '#12172b', enemy.color);
  plate(ctx, shape.plate, enemy.color);
  // Keep the bright eye and outline visible at long range.
  if (frame.scale > 0.4) {
    ctx.fillStyle = '#071422';
    ctx.globalAlpha = 0.35;
    ctx.fillRect(-2, 12, 4, 34);
    ctx.globalAlpha = 1;
    plate(ctx, shape.visor, '#090c19');
  }
  const pulse = 1 + Math.sin(tick * 0.085) * 0.12;
  ctx.fillStyle = champion ? (enemy.shieldActive ? '#3895ed' : '#ffbe39') : '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 28, (champion ? 5 : 3.5) * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// A short glyph stays legible even when the full translated pickup name would
// cover another marker. The interaction button keeps the complete name.
const symbols = { heal: '+', ammo: '≡', weapon: '◆', ultimate: '★', summon: '◎', 'field-return': '↩' };
export function drawExtinctionPickup(ctx, item, projection, width, height) {
  const x = width / 2 + projection.aim * width * 0.78;
  const scale = Math.min(1.4, 1 / projection.camZ);
  const y = height * (width < height ? 0.59 : 0.67) + 46 * scale;
  const radius = Math.max(width < height ? 5 : 7, 13 * scale);
  if (x + radius < 0 || x - radius > width) return;
  const beacon = item.type === 'beacon';
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#071422';
  ctx.strokeStyle = item.color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (beacon) {
    ctx.moveTo(0, -radius * 1.4); ctx.lineTo(radius * 1.2, 0);
    ctx.lineTo(0, radius * 1.4); ctx.lineTo(-radius * 1.2, 0);
    ctx.closePath();
  } else ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = item.color;
  ctx.font = 'bold ' + Math.round(radius * 1.5) + 'px monospace';
  ctx.fillText(beacon ? String(item.wave) : symbols[item.effect || item.type] || '·', 0, radius * 0.5);
  if (item.label && (beacon || projection.dist < 3)) {
    ctx.font = 'bold 10px monospace';
    const half = ctx.measureText(item.label).width / 2 + 4;
    if (x > half && x < width - half) {
      ctx.fillStyle = '#071422';
      ctx.fillRect(-half, -radius * 1.4 - 16, half * 2, 13);
      ctx.fillStyle = '#fff';
      ctx.fillText(item.label, 0, -radius * 1.4 - 6);
    }
  }
  ctx.restore();
}
