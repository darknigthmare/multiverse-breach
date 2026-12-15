import { resolveWardrobeEffect } from './wardrobe.js';
/** A bounded, static ground accent, not a costume, hitbox, light source or gameplay bonus. */
export function drawWardrobeEffect(ctx,x,y,actor,targetHeight=72) {
  const effect=resolveWardrobeEffect(actor,actor?.wardrobeEffect);
  if(!effect || actor?.state==='dead' || ![x,y,targetHeight].every(Number.isFinite) || targetHeight<=0)return false;
  const r=Math.min(240,Math.max(8,targetHeight*0.34));
  ctx.save();
  try {
    ctx.globalAlpha*=0.72;ctx.strokeStyle=effect.color;ctx.lineWidth=Math.max(1,r/18);
    ctx.translate(x,y-2);ctx.beginPath();
    // Static shape: no camera-time animation, no random particles, no new timing/pause contract.
    if(effect.shape==='beacon') {
      ctx.moveTo(-r,-r*.14);ctx.lineTo(-r*.65,r*.15);ctx.lineTo(-r,r*.4);
      ctx.moveTo(r,-r*.14);ctx.lineTo(r*.65,r*.15);ctx.lineTo(r,r*.4);
    } else if(effect.shape==='seal') {
      ctx.moveTo(0,-r*.3);ctx.lineTo(r,r*.08);ctx.lineTo(0,r*.45);ctx.lineTo(-r,r*.08);ctx.closePath();
    } else {ctx.ellipse(0,r*.08,r,r*.3,0,0.2,Math.PI*1.84);}
    ctx.stroke();
  } finally {ctx.restore();}
  return true;
}

/** Two static facets frame the lower silhouette. Keep the native artwork,
 * sprite filters, floor anchor and collision bounds untouched. */
export function drawPaletteShards(ctx, x, y, actor, targetHeight = 72) {
  const skin = actor?.activeSkin;
  if (!skin?.colors?.primaryColor || !skin.colors.secondaryColor
    || (skin.heroId && skin.heroId !== actor.id && skin.heroId !== actor.sourceId)
    || (skin.universe && skin.universe !== actor.universe)
    || actor.wardrobeEffect || actor.nexusOutfitId || actor.disciplineSpriteId
    || actor.state === 'dead' || actor.sourceLocked || actor.sourceSceneId
    || ![x, y, targetHeight].every(Number.isFinite) || targetHeight <= 0) return false;

  const scale = Math.min(4, Math.max(0.5, targetHeight / 72));
  ctx.save();
  try {
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    // A pixel-cut inlay remains recognisable on both snow and dark floors.
    // The two faces are drawn under the body so they never tint faces or props.
    for (const side of [-1, 1]) {
      ctx.fillStyle = skin.colors.secondaryColor;
      ctx.strokeStyle = '#0a101e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(side * 13, -3);
      ctx.lineTo(side * 24, -8);
      ctx.lineTo(side * 30, -24);
      ctx.lineTo(side * 21, -17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = skin.colors.primaryColor;
      ctx.beginPath();
      ctx.moveTo(side * 13, -3);
      ctx.lineTo(side * 22, -11);
      ctx.lineTo(side * 30, -24);
      ctx.lineTo(side * 21, -17);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(side * 26, -5);
      ctx.lineTo(side * 30, -11);
      ctx.lineTo(side * 32, -8);
      ctx.lineTo(side * 30, -4);
      ctx.closePath();
      ctx.fill();
    }
  } finally { ctx.restore(); }
  return true;
}
