import { drawTitan } from './extinctionTitanArt.js';
import { extinctionFocalLength, extinctionScreenY } from './extinctionPerspective.js';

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

// Four original armour profiles in the same 32 × 76 local frame. Keeping
// the core centred preserves hit testing, nameplates and occlusion.
export const wardenShells = {
  extraction: {
    shell: [0, 0, 10, 8, 11, 20, 16, 15, 16, 39, 10, 47, 13, 61, 6, 55, 0, 76],
    plate: [0, 5, 6, 11, 8, 23, 14, 21, 12, 39, 7, 45, 0, 65],
    visor: [0, 14, 9, 23, 9, 33, 0, 42]
  },
  last_signal: {
    shell: [0, 13, 4, 17, 7, 1, 10, 0, 10, 24, 13, 6, 16, 4, 16, 46, 11, 58, 9, 47, 6, 76, 0, 64],
    plate: [0, 18, 5, 20, 8, 9, 8, 30, 14, 16, 13, 39, 6, 47, 0, 57],
    visor: [0, 20, 7, 22, 7, 35, 0, 38]
  },
  infestation: {
    shell: [0, 6, 5, 0, 7, 15, 14, 8, 11, 25, 16, 21, 15, 40, 9, 48, 15, 64, 5, 55, 0, 76],
    plate: [0, 10, 4, 6, 6, 23, 11, 14, 9, 30, 14, 27, 11, 40, 4, 47, 0, 64],
    visor: [0, 17, 6, 23, 8, 32, 0, 42]
  },
  hunt: {
    shell: [0, 13, 15, 0, 12, 24, 16, 22, 16, 46, 11, 40, 14, 71, 4, 50, 0, 76],
    plate: [0, 18, 12, 6, 9, 28, 14, 26, 13, 40, 5, 37, 10, 56, 0, 45],
    visor: [0, 21, 8, 18, 6, 32, 0, 41]
  }
};

// The renderer and the readout must agree on clipping and reticle alignment.
export function getExtinctionEnemyFrame(projection, enemy, width, height, jumpHeight = 0) {
  if (!Number.isFinite(projection.camZ) || !Number.isFinite(projection.aim) || projection.camZ <= 0.24 || Math.abs(projection.aim) >= 1.45) return null;
  const size = Math.max(0.6, Math.min(1.55, enemy.size || 1));
  // Floating entities share a core at eye level. Cap close-up framing so
  // contact attacks still leave the silhouette and hit feedback legible.
  const focal = extinctionFocalLength(width);
  const scale = Math.min(height / 140, focal * Math.sqrt(size) / (54 * projection.camZ));
  const x = width / 2 + projection.aim * focal;
  const radius = (enemy.titan ? 38 : 16) * scale;
  if (x + radius <= 0 || x - radius >= width) return null;
  const core = height / 2 + Math.min(height * 0.28, jumpHeight * focal / projection.camZ);
  return { x, y: core - 28 * scale, w: radius * 2, h: 76 * scale, scale };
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

// Local lighting is clipped to each original silhouette. At a distance the
// profile and the bright core matter more than small vents and plate facets.
function shellDetails(ctx, enemy, tick) {
  const heavy = enemy.kind === 'Briseur';
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#53617a';
  ctx.fillRect(-15, 0, 2.5, 76);
  ctx.fillStyle = '#343b59';
  ctx.fillRect(-12.5, 0, 1.5, 76);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.fillStyle = enemy.color;
    ctx.fillRect(5, 44, 2, 30);
    ctx.fillRect(8, 47, 1, 26);
    ctx.fillStyle = '#060d1f';
    ctx.fillRect(3, 50, 14, 4);
    ctx.fillRect(4, 64, 9, 2);
    if (heavy) {
      ctx.fillStyle = '#535069';
      ctx.fillRect(3, 55, 7, 7);
      ctx.fillStyle = enemy.color;
      ctx.fillRect(3, 67, 7, 7);
      ctx.fillStyle = '#ece6f6';
      ctx.fillRect(4, 68, 1, 5);
    }
    ctx.fillStyle = '#8b94ac';
    ctx.fillRect(3, 55, 1, 7);
    ctx.fillStyle = '#070f21';
    ctx.fillRect(10, 38, 6, 10);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i === Math.floor(tick / 8) % 3 ? '#ffffff' : enemy.color;
      ctx.fillRect(11, 39 + i * 3, 3.5, 1.1);
    }
    ctx.restore();
  }
  ctx.restore();
}

export function drawExtinctionEnemy(ctx, enemy, frame, tick) {
  if (enemy.titan) return drawTitan(ctx, enemy, frame, tick);
  const shape = wardenShells[enemy.warden] || silhouettes[enemy.kind] || silhouettes.Traqueur;
  const champion = enemy.kind === 'Champion de Trame';
  ctx.save();
  ctx.translate(frame.x, frame.y);
  ctx.scale(frame.scale, frame.scale);
  ctx.lineJoin = 'round';
  // The heavy units hover on two independently pulsing light jets.
  if (enemy.kind === 'Briseur' && frame.scale > 0.75) {
    for (const x of [-6, 6]) {
      const length = 10 + Math.sin(tick * 0.22 + x) * 2.5;
      ctx.beginPath();
      ctx.moveTo(x - 3, 75);
      ctx.lineTo(x, 75 + length);
      ctx.lineTo(x + 3, 75);
      ctx.fillStyle = enemy.color;
      ctx.globalAlpha = 0.58;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#f1deff';
      ctx.fillRect(x - 1, 75, 2, length * 0.45);
    }
  }
  ctx.lineWidth = 2.7;
  plate(ctx, shape.shell, '#11162a', '#080f23');
  ctx.lineWidth = 1.1;
  plate(ctx, shape.shell, '#171e35', enemy.color);
  const detail = frame.scale > 0.75;
  if (detail) shellDetails(ctx, enemy, tick);
  ctx.lineWidth = 0.8;
  plate(ctx, shape.plate, enemy.color, '#070e22');
  if (detail) {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#050d2f65';
    ctx.fillRect(0, 0, 16, 70);
    ctx.fillStyle = '#fff8e653';
    ctx.fillRect(-12, 0, 2, 46);
    ctx.fillRect(-7, 0, 1.2, 65);
    ctx.fillStyle = '#0a122a9a';
    ctx.fillRect(-3, 7, 6, 10);
    ctx.fillStyle = '#f1e8ec';
    ctx.fillRect(-1, 10, 2, 5);
    for (const y of [38, 41, 44]) {
      ctx.beginPath();
      ctx.moveTo(-8, y - 4); ctx.lineTo(0, y + 1); ctx.lineTo(8, y - 4);
      ctx.strokeStyle = '#161b35'; ctx.stroke();
    }
    ctx.restore();
  }
  // Keep the bright eye and outline visible at long range.
  if (frame.scale > 0.4) {
    ctx.fillStyle = '#071422';
    ctx.globalAlpha = 0.35;
    ctx.fillRect(-2, 12, 4, 34);
    ctx.globalAlpha = 1;
    plate(ctx, shape.visor, '#090c19', '#111427');
  }
  const pulse = 1 + Math.sin(tick * 0.085) * 0.12;
  if (detail) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = enemy.color;
    ctx.beginPath();
    ctx.arc(0, 28, 5.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#0a1327';
    ctx.fill();
  }
  ctx.fillStyle = champion ? (enemy.shieldActive ? '#3895ed' : '#ffbe39') : '#ffffff';
  ctx.beginPath();
  ctx.arc(0, 28, (champion ? 5 : 3.5) * pulse, 0, Math.PI * 2);
  ctx.fill();
  if (detail) {
    ctx.fillStyle = '#13223c';
    ctx.fillRect(-1, 25.5, 2, 5);
    ctx.fillStyle = '#fff';
    ctx.fillRect(-1.8, 25, 1.5, 1.5);
  }
  ctx.restore();
}

// A short glyph stays legible even when the full translated pickup name would
// cover another marker. The interaction button keeps the complete name.
const symbols = { heal: '+', ammo: '≡', weapon: '◆', ultimate: '★', summon: '◎', 'field-return': '↩' };
export function drawExtinctionPickup(ctx, item, projection, width, height, jumpHeight = 0, tick = 0) {
  const x = width / 2 + projection.aim * extinctionFocalLength(width);
  const beacon = item.type === 'beacon';
  const ground = extinctionScreenY(projection.camZ, 0, width, height, jumpHeight);
  const altitude = (beacon ? 1.14 : 0.53) + 0.035 * Math.sin(tick * 0.078);
  const y = Math.min(height * 0.78, extinctionScreenY(projection.camZ, altitude, width, height, jumpHeight));
  const radius = Math.min(18, Math.max(width < height ? 5 : 7, (beacon ? 0.22 : 0.14) * extinctionFocalLength(width) / projection.camZ));
  if (x + radius < 0 || x - radius > width) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = item.color;
  ctx.globalAlpha = 0.38;
  ctx.fillRect(-radius * 0.18, 0, radius * 0.36, ground - y);
  ctx.beginPath();
  ctx.ellipse(0, ground - y, radius * 1.45, radius * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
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
  if (width >= 360 && item.label && (beacon || projection.dist < 3)) {
    ctx.font = 'bold 10px monospace';
    const half = ctx.measureText(item.label).width / 2 + 4;
    if (x > half && x < width - half) {
      const labelY = beacon && ground - y > radius * 1.4 + 18 ? radius * 1.4 + 4 : -radius * 1.4 - 16;
      ctx.fillStyle = '#071422';
      ctx.fillRect(-half, labelY, half * 2, 13);
      ctx.fillStyle = '#fff';
      ctx.fillText(item.label, 0, labelY + 10);
    }
  }
  ctx.restore();
}
