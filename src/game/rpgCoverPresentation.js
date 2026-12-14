// The HUD owns the forecast. Only project that forecast into arena space here,
// without resolving another CPU action or charging ATB during a render.
export function drawRpgCoverLink(ctx, engine, view) {
  if (!view || engine.targeting || engine.gameOver || engine.disposed || engine.activeSummon
    || engine.enemyActionLock || engine.autoBattle || engine.signatureDirector?.busy) return;
  const guard = engine.resolveActor(view.guardId, 'player');
  const target = engine.resolveActor(view.targetId, 'player');
  const actor = engine.resolveActor(view.actorId, 'enemy');
  if (!actor || !guard || !target || actor.currentHp <= 0 ||
      !engine.cover.valid(engine, { ...view, actor, guard, target })) return;

  const from = engine.getCombatantBounds(guard).height;
  const to = engine.getCombatantBounds(target).height;
  const side = actor.x < target.x ? -1 : 1;
  const x = target.x + side * to * .42;
  const y = target.y - to * .32;
  const color = view.active ? '#8effdb' : view.precise ? '#ffdb87' : '#9feaff';
  ctx.save();
  ctx.globalAlpha = view.active ? .95 : .7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(guard.x, guard.y - 3);
  ctx.quadraticCurveTo(Math.max(guard.x, target.x) + from * .9, (guard.y + target.y) / 2, x, y);
  ctx.strokeStyle = '#071325';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  if (!view.active) ctx.setLineDash([5, 5]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.ellipse(guard.x, guard.y - 3, from * .25, from * .065, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.translate(x, y);
  ctx.scale(to / 72, to / 72);
  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(10, -7);
  ctx.quadraticCurveTo(10, 7, 0, 12);
  ctx.quadraticCurveTo(-10, 7, -10, -7);
  ctx.closePath();
  ctx.fillStyle = view.active ? '#066458' : '#0c2036';
  ctx.fill();
  ctx.stroke();
  if (view.active) {
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(-1, 3);
    ctx.lineTo(5, -4);
    ctx.stroke();
  }
  ctx.restore();
}
