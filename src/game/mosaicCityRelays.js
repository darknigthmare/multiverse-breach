import { cityPhases,cityTime } from './mosaicCityClimate.js';
import { getMosaicCityLayout } from './mosaicCityLayout.js';
import { MOSAIC_INTERACTION_RANGE } from './mosaicCityRuntime.js';

// The live clock belongs to the scene. Saving, leaving the district or
// restarting never resurrects a run half way through the course.
export function getRelayBest(progress, id) {
  const ms = progress?.cityRelays?.[id]?.bestMs;
  return Number.isSafeInteger(ms) && ms > 0 ? ms : null;
}

export const relaySeconds = ms => (ms / 1000).toFixed(2) + ' s';

// Only the two switches in the live layout can open this district's gate.
// Ignore orphaned times from older saves without rewriting the original records.
export function getCityRelayState(progress, id) {
  const record = progress?.cityRelays?.[id];
  const A = record?.A === true, B = record?.B === true;
  return { A, B, count: Number(A) + Number(B), opened: A && B,
    bestMs: A && B ? getRelayBest(progress, id) : null };
}

export function summarizeCityRelays(entries) {
  let lit = 0, opened = 0, timed = 0, next = null;
  for (const { district, relay } of entries) {
    lit += relay.count;
    if (relay.opened) opened++;
    if (relay.bestMs) timed++;
    if (!relay.opened && (!next || relay.count > next.count)) {
      next = { district, count: relay.count, relayId: relay.A ? 'relay-B' : 'relay-A' };
    }
  }
  return { lit, total: entries.length * 2, opened, districts: entries.length, timed,
    next: next && { districtId: next.district.id, relayId: next.relayId,
      universe: next.district.universe || null, label: next.district.label } };
}

export function activateMosaicRelay(progress, district, interaction, run, tick, lang) {
  const layout = getMosaicCityLayout(district, progress);
  const site = layout.sites.find(item => item.id === interaction?.id);
  if (!site || interaction.type !== 'zone' || interaction.target?.action !== 'relay'
    || interaction.target.id !== site.id || interaction.x !== site.x || interaction.y !== site.y
    || !Number.isFinite(interaction.distance) || interaction.distance < 0 || interaction.distance > MOSAIC_INTERACTION_RANGE.zone
    || !Number.isFinite(tick) || tick < 0) return null;
  const fr = lang === 'fr';
  const id = district.id;
  const other = layout.sites.find(item => item !== site);
  const save = updates => ({ ...progress, cityRelays: { ...progress.cityRelays, [id]: {
    ...progress.cityRelays?.[id], ...updates
  } } });
  if (!layout.gate.opened) {
    const next = site.active ? progress : save({ [site.label]: true });
    const message = other.active
      ? (fr ? 'Raccourci ouvert ! Interagis à nouveau pour lancer le chrono.' : 'Shortcut open! Interact again to start a time trial.')
      : (fr ? `Relais ${site.label} allumé. Rejoins ${other.label} · ${other.fr} sur le plan (M).`
        : `Relay ${site.label} lit. Find ${other.label} · ${other.en} on the map (M).`);
    return { progress: next, run: null, message };
  }
  if (!run || run.districtId !== id) {
    return { progress, run: { districtId: id, start: site.label, end: other.label, started: tick, passed: false },
      message: fr ? `Chrono lancé ! Franchis la porte puis active ${other.label}. Plan avec M.`
        : `Go! Cross the gate, then activate ${other.label}. Map with M.` };
  }
  if (site.label === run.start) return { progress, run: null,
    message: fr ? 'Chrono arrêté. Interagis pour repartir.' : 'Trial stopped. Interact to start again.' };
  if (!run.passed) return { progress, run, message: fr ? 'Passe d’abord sous la porte du raccourci.' : 'Cross the shortcut gate first.' };
  const ms = Math.round((tick - run.started) * 1000 / 60);
  if (site.label !== run.end || !Number.isSafeInteger(ms) || ms <= 0) return null;
  const best = getRelayBest(progress, id);
  const record = !best || ms < best;
  const result = record ? (fr ? 'Record personnel !' : 'Personal best!') : 'Record · ' + relaySeconds(best);
  return { progress: record ? save({ bestMs: ms }) : progress, run: null,
    message: `${run.start} → ${run.end} · ${relaySeconds(ms)} · ${result}` };
}

// Frame motion is substepped and capped at 50 ms. Reaching the open
// threshold on foot counts in either direction, including a map approach.
export function advanceMosaicRelay(run, district, gate, player, distance) {
  if (!run || run.districtId !== district.id || !gate?.opened) return null;
  if (run.passed || !Number.isFinite(distance) || distance <= 0) return run;
  return Math.abs(player.x - gate.x) <= gate.w / 2 && Math.abs(player.y - gate.y) <= gate.h / 2
    ? { ...run, passed: true } : run;
}

export function drawRelayMap(ctx, state, layout, x, y, sx, sy, width, lang) {
  if (!layout.gate) return;
  ctx.save();
  const run = state.relayRun;
  const gate = layout.gate;
  const target = run?.passed ? layout.sites.find(s => s.label === run.end) : gate;
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const site of layout.sites) {
    const rx = x + site.x * sx, ry = y + site.y * sy;
    ctx.fillStyle = site.active ? '#80ffcb' : '#ffcf72';
    ctx.beginPath(); ctx.arc(rx, ry, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0c1227';
    ctx.fillText(site.label, rx, ry + 0.5);
  }
  ctx.fillStyle = gate.opened ? '#80ffcb' : '#ff8d9b';
  ctx.fillRect(x + (gate.x - gate.w / 2) * sx, y + gate.y * sy - 1.5, gate.w * sx, 3);
  if (run && target) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(x + target.x * sx, y + target.y * sy, 9, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.font = 'bold 11px monospace';
  const label = run ? `${relaySeconds((state.t - run.started) * 1000 / 60)} → ${run.passed ? run.end : (lang === 'fr' ? 'Porte' : 'Gate')}`
    : lang === 'fr' ? 'M · Plan' : 'M · Map';
  const w = Math.min(ctx.measureText(label).width + 14, width);
  const top = y >= 21 ? y - 18 : y + 1;
  ctx.fillStyle = 'rgba(4,11,25,.92)';
  ctx.fillRect(x + width - w, top, w, 17);
  ctx.fillStyle = '#e8fffa';
  ctx.fillText(label, x + width - w / 2, top + 9, w - 6);
  // Keep the entire rally timer readable on small displays.
  if(!run && state.climate && width-w>=43){
    const spare=Math.min(56,width-w);
    ctx.fillStyle='rgba(4,11,25,.92)';
    ctx.fillRect(x+width-w-spare,top,spare,17);
    ctx.fillStyle=cityPhases[state.climate.phase].color;
    ctx.fillText(cityTime(state.climate.minute),x+width-w-spare/2,top+9,spare-5);
    ctx.fillRect(x+width-w-1,top+4,1,9);
  }
  ctx.restore();
}

export function drawRelayPrompt(ctx, state, layout, interaction, lang, minimap) {
  if (!layout.gate || (interaction && interaction.target.action !== 'relay')) return;
  const fr = lang === 'fr';
  const site = layout.sites.find(item => item.id === interaction?.id);
  const { player, relayRun: run } = state;
  const nearLock = !layout.gate.opened && Math.hypot(player.x - layout.gate.x, player.y - layout.gate.y) < 111;
  if (!site && !nearLock) return;
  let hint;
  if (!site) hint = fr ? 'Porte fermée · Relais A + B' : 'Gate locked · Relays A + B';
  else if (!site.active) hint = (fr ? 'E · Allumer ' : 'E · Light ') + site.label;
  else if (!layout.gate.opened) hint = (fr ? 'Rejoins ' : 'Find ') + layout.sites.find(s => !s.active).label + ' · M';
  else if (!run) hint = fr ? 'E · Lancer le chrono' : 'E · Start time trial';
  else if (run.start === site.label) hint = fr ? 'E · Arrêter le chrono' : 'E · Stop trial';
  else if (!run.passed) hint = fr ? 'Franchis la porte' : 'Cross the gate';
  else hint = fr ? 'E · Valider le temps' : 'E · Finish trial';
  ctx.save();
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const w = ctx.measureText(hint).width + 16;
  const x = Math.max(state.camera.x + w / 2, Math.min(player.x, state.camera.x + ctx.canvas.width - w / 2));
  // The minimap is in screen space, including its 18 px trial clock above it.
  const mapLeft = state.camera.x + (minimap?.x ?? ctx.canvas.width - 168);
  const mapTop = state.camera.y + (minimap?.y ?? ctx.canvas.height - 106) - 18;
  const aboveMap = x + w / 2 >= mapLeft && player.y + 60 >= mapTop;
  const y = aboveMap ? Math.max(state.camera.y + 12, Math.min(player.y - 100, mapTop - 15)) : player.y + 49;
  ctx.fillStyle = '#05121ff2';
  ctx.fillRect(x - w / 2, y - 11, w, 22);
  ctx.strokeStyle = site ? '#87ffdb' : '#ffc383';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - w / 2, y - 11, w, 22);
  ctx.fillStyle = '#f3ffff';
  ctx.fillText(hint, x, y + .5);
  ctx.restore();
}
