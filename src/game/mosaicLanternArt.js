import { getMosaicZoneAnchor, MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';

// One display at each public destination and a smaller echo beside the
// issuing district's entrance. Bound the cost even with a complete roster.
export function getLanternDisplays(book, district) {
  return ['archives', 'forge'].flatMap(route => {
    const local = district.id !== route;
    const pieces = book.installed.filter(item => item.record.route === route && (!local || item.home.id === district.id));
    if (!pieces.length) return [];
    const [x, y] = local ? (route === 'archives' ? [650, 828] : [990, 828])
      : route === 'archives' ? [1350, 140] : [335, 160];
    return [{ x, y, route, local, count: pieces.length, colors: pieces.slice(-6).map(q => q.color) }];
  });
}

function halo(ctx, x, y, radius, color) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, color + 'a0');
  glow.addColorStop(1, color + '00');
  ctx.fillStyle = glow;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

function disc(ctx, x, y, r, fill, line) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fillStyle = fill;
  ctx.fill();
  if (line) { ctx.strokeStyle = line; ctx.stroke(); }
}

function lantern(ctx, x, y, color, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  halo(ctx, 0, 0, 35, color);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#fae0a9';
  ctx.beginPath(); ctx.arc(0, -13, 5, Math.PI, 2 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#192032'; ctx.fillRect(-10, -14, 20, 28);
  ctx.fillStyle = color; ctx.fillRect(-8, -10, 16, 20);
  ctx.fillStyle = '#fff9d7';
  ctx.fillRect(-2, -8, 4, 16); ctx.fillRect(-6, -2, 12, 4);
  ctx.fillStyle = '#ffebaa'; ctx.fillRect(-11, -14, 22, 2); ctx.fillRect(-11, 12, 22, 2);
  ctx.fillRect(-1, 14, 2, 6);
  ctx.restore();
}

function display(ctx, arrangement, t) {
  const { x, y, route, local, colors, count } = arrangement;
  ctx.save();
  ctx.translate(x, y + MOSAIC_PERSON_FOOT_OFFSET);
  // The public beacon leaves a trail of light from the district entrance
  // towards the fixed Gallery return at (820, 910).
  if (local && route === 'forge') {
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(-62 - i * 24, 29 + i * 11);
      ctx.rotate(-.44);
      const color = colors[i % colors.length];
      halo(ctx, 0, 0, 14 + 3 * Math.cos(i - t * 2), color);
      ctx.lineWidth = 3; ctx.strokeStyle = '#fff4b8';
      ctx.beginPath(); ctx.moveTo(3, -5); ctx.lineTo(-3, 0); ctx.lineTo(3, 5); ctx.stroke();
      ctx.restore();
    }
  }
  if (local) ctx.scale(.64, .64);
  ctx.lineWidth = 2;
  if (route === 'archives') {
    disc(ctx, 0, 0, 51, '#0f1828', '#e0b477');
    disc(ctx, 0, 0, 44, '#1b3647', '#725345');
    for (let i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      const color = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(0, -44); ctx.lineTo(9, -32); ctx.lineTo(0, -8); ctx.lineTo(-9, -32);
      ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#100f1c'; ctx.stroke();
      disc(ctx, 0, -31, 2, '#fff8dd');
    }
    disc(ctx, 0, 0, 13, '#fff5b6', '#fcd47d');
    halo(ctx, 0, 0, 64, colors.at(-1));
  } else {
    ctx.strokeStyle = '#f4c986';
    ctx.beginPath(); ctx.moveTo(-74, -24); ctx.quadraticCurveTo(0, -1, 74, -24); ctx.stroke();
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#403748'; ctx.fillRect(side * 74 - 4, -28, 8, 54);
      disc(ctx, side * 74, -29, 5, '#efd594');
    }
    for (let i = 0; i < 5; i++) {
      const offset = (i - 2) * 28;
      lantern(ctx, offset, 5 - offset * offset * .002 + 2 * Math.sin(t * 2 + i), colors[i % colors.length], .9);
    }
  }
  ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
  ctx.fillStyle = '#fff1c7';
  ctx.fillText('✦ ' + count, 0, route === 'archives' ? 66 : 42);
  ctx.restore();
}

export function drawLanternTrail(ctx, displays, zones, quest, time, interaction, lang) {
  for (const item of displays) display(ctx, item, time);
  for (const zone of zones) {
    if (zone.action !== 'lantern') continue;
    const { x, y } = getMosaicZoneAnchor(zone);
    const goal = quest?.targetId === zone.id;
    const color = zone.color;
    ctx.save();
    ctx.translate(x, y + MOSAIC_PERSON_FOOT_OFFSET);
    ctx.lineWidth = 2;
    ctx.strokeStyle = goal ? '#ffe5a0' : '#979eb9';
    ctx.beginPath(); ctx.ellipse(0, 0, 33, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#101427'; ctx.fill(); ctx.stroke();
    if (goal) {
      halo(ctx, 0, -23, 64, color);
      for (let i = 0; i < 5; i++) {
        const k = (time * .45 + i * .2) % 1;
        disc(ctx, Math.sin(i * 7) * 28, -72 * k, 1.6, '#fff4bf');
      }
    }
    ctx.translate(0, -29 + Math.sin(time * 2.5) * 3);
    if (zone.isBench) lantern(ctx, 0, 0, color, 1.5);
    else {
      disc(ctx, 0, 0, 19, '#0f172a', goal ? '#ffe6a7' : color);
      ctx.fillStyle = goal ? '#fff6cf' : '#a8c8d9';
      ctx.font = 'bold 25px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(zone.symbol, 0, 8);
    }
    if (interaction?.type === 'zone' && interaction.id === zone.id) {
      const fr = lang === 'fr';
      const label = !goal ? (fr ? 'Cherche ' : 'Find ') + quest.marker.symbol
        : zone.isBench ? (fr ? 'E · Assembler' : 'E · Assemble') : (fr ? 'E · Prendre ' : 'E · Take ') + zone.symbol;
      ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center';
      const width = ctx.measureText(label).width + 12;
      ctx.fillStyle = '#091526'; ctx.fillRect(-width / 2, -49, width, 17);
      ctx.fillStyle = '#ffedb6'; ctx.fillText(label, 0, -37);
    }
    ctx.restore();
  }
}

export function drawLanternCompanion(ctx, player, quest, time) {
  if (!quest || !quest.record.collected.length) return;
  const x = player.x - (player.facing || 1) * 32;
  const y = player.y - 16 + 3 * Math.sin(time * 2);
  lantern(ctx, x, y, quest.color, .86);
  for (let i = 0; i < 3; i++) disc(ctx, x - 7 + i * 7, y + 22, 2.5, i < quest.record.collected.length ? '#fffac7' : '#152539', '#ecbb68');
}

export function drawLanternMap(ctx, quest, district, state, x, y, sx, sy) {
  if (!quest || district.id !== quest.destination) return;
  const goal = quest.marker || (quest.stage === 'meet' && state.npcs.find(npc => npc.hero.id === quest.hero.id));
  if (!goal) return;
  ctx.save();
  ctx.translate(x + goal.x * sx, y + goal.y * sy);
  ctx.fillStyle = '#ffdc87'; ctx.strokeStyle = '#301c34'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 3 : 8;
    ctx.lineTo(Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
