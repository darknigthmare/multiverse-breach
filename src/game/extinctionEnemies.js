import { drawConstruct,constructPose } from './extinctionConstructs.js';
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

// Keep a small silhouette for targets below 48 rendered pixels. The
// active telegraph remains visible even when the plate details are omitted.
export function drawExtinctionEnemy(ctx, enemy, frame, tick, options) {
  if(enemy.titan)return drawTitan(ctx,enemy,frame,tick,options?.still);
  if(frame.scale>=.62)return drawConstruct(ctx,enemy,frame,tick,options);
  const shape=wardenShells[enemy.warden]||silhouettes[enemy.kind]||silhouettes.Traqueur;
  const champion=enemy.kind==='Champion de Trame';
  const {phase}=constructPose(enemy,tick,options?.assault,options?.still);
  ctx.save();
  ctx.translate(frame.x,frame.y);
  ctx.scale(frame.scale,frame.scale);
  ctx.lineJoin='round';
  ctx.lineWidth=2.7;
  plate(ctx,shape.shell,'#11162a','#080f23');
  ctx.lineWidth=1.1;
  plate(ctx,shape.shell,'#171e35',enemy.color);
  ctx.lineWidth=.8;
  plate(ctx,shape.plate,enemy.color,'#070e22');
  plate(ctx,shape.visor,'#090c19','#111427');
  if(phase==='windup'||phase==='fire'){
    ctx.beginPath();
    ctx.arc(0,28,10,0,Math.PI*2);
    ctx.strokeStyle=phase==='windup'?'#ffbf6a':'#ffffff';
    ctx.lineWidth=2.5;
    ctx.stroke();
  }
  ctx.fillStyle=champion?(enemy.shieldActive?'#3895ed':'#ffbe39'):'#fff';
  ctx.beginPath();ctx.arc(0,28,champion?5:3.5,0,Math.PI*2);ctx.fill();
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
