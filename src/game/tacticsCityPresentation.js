// The skyline is a side view of the district's own landmarks. Its silhouette
// and colours are independent of the textured, playable decks in front of it.
const climate = (sky, horizon, ground, near, accent, ridge, flora = 'none', weather = 'clear') => ({
  sky: [sky, horizon], ground, near, accent, far: sky, haze: horizon, ridge, flora, weather
});

const climates = {
  arena: climate('#663753', '#f8ae79', '#32283d', '#633046', '#fed28c', 'city'),
  cavern: climate('#292442', '#716c84', '#1d2531', '#423657', '#a8ddee', 'spires', 'none', 'mist'),
  citadel: climate('#747682', '#e7d6b3', '#45404e', '#665b63', '#ffc189', 'hills'),
  desert: climate('#996145', '#f9d496', '#8b593d', '#a66f4c', '#ffe4a3', 'mesas'),
  dream: climate('#523b75', '#d999ba', '#41314f', '#69487f', '#ffe7b0', 'valley', 'none', 'mist'),
  forest: climate('#3c685f', '#bad399', '#254736', '#37584a', '#dbc580', 'hills', 'old-forest'),
  foundry: climate('#583e42', '#dd8f52', '#382e37', '#5f4441', '#ffbc68', 'city', 'none', 'embers'),
  frost: climate('#809bab', '#d8e8f4', '#608296', '#607882', '#e2fff9', 'snow-peaks', 'conifers', 'snow'),
  garden: climate('#5a8884', '#ffe5ae', '#415e52', '#48614b', '#fcbdac', 'hills', 'broadleaf'),
  harbor: climate('#43778a', '#a6c8c0', '#20414f', '#375765', '#f9cd78', 'lowlands', 'none', 'mist'),
  highland: climate('#6b86a4', '#f9d7bb', '#3c5758', '#536c75', '#ffca76', 'valley', 'conifers'),
  island: climate('#419cbd', '#f9db99', '#2d7379', '#387f78', '#ffd69e', 'lowlands', 'broadleaf'),
  lab: climate('#324555', '#8fb5bd', '#24333b', '#394f56', '#74f6d5', 'city'),
  manor: climate('#3b3248', '#b798ae', '#332732', '#45374c', '#ffae74', 'hills', 'none', 'mist'),
  meadow: climate('#65a5b2', '#f2e7af', '#58774d', '#6f8655', '#fde2a1', 'hills', 'steppe'),
  metro: climate('#536c82', '#f3c8ac', '#303848', '#485464', '#ffcf7e', 'city'),
  neon: climate('#2c1f56', '#d96aa0', '#141b3e', '#423260', '#59edff', 'city'),
  noir: climate('#263349', '#888896', '#242e36', '#384457', '#f2ac79', 'city', 'none', 'mist'),
  orbital: climate('#102138', '#496989', '#192c43', '#25405e', '#82eafe', 'mesas'),
  ruins: climate('#676d63', '#e0cab2', '#4b4d43', '#676450', '#e9b46b', 'valley'),
  shrine: climate('#aa6568', '#ffdbac', '#4c393f', '#684d53', '#fdd492', 'hills', 'conifers'),
  stage: climate('#3e2353', '#9c517e', '#211827', '#522945', '#eea6d9', 'city'),
  village: climate('#6d90ae', '#fcd7a2', '#485145', '#645958', '#ffdb78', 'hills', 'broadleaf'),
  volcanic: climate('#713637', '#ec9c57', '#412d33', '#572d30', '#ffba74', 'basalt', 'none', 'embers')
};

export function cityPresentation(id, district, landmarks, width) {
  const biome = district.biome;
  return {
    id, biome: 'city-' + biome, architecture: 'city-' + biome, skyline: district.lookout[1],
    cityEnvironment: {
      ...climates[biome],
      silhouettes: landmarks.filter(item => item.w < width / 3).map(({ x, w, h, kind }) => ({
        u: x / width, width: Math.min(92, w * .38), height: Math.min(97, 16 + h * .37), kind
      }))
    }
  };
}

export function drawCityHorizon(ctx, profile, width, horizon, pan) {
  if (!profile.silhouettes) return false;
  const coast = ['city-island', 'city-harbor'].includes(profile.biome);
  const canopy = ['city-meadow', 'city-forest', 'city-garden', 'city-highland'].includes(profile.biome);
  const gables = ['city-village', 'city-manor', 'city-shrine'].includes(profile.biome);
  const lights = ['city-stage', 'city-neon', 'city-arena'].includes(profile.biome);
  ctx.save();
  ctx.translate(pan, horizon + 16);
  ctx.scale(width / 1040, horizon / 175);
  for (const { u, width: w, height: h, kind } of profile.silhouettes) {
    const x = u * 1040;
    ctx.fillStyle = profile.near;
    ctx.strokeStyle = profile.near;
    if (canopy || kind === 'planter') {
      ctx.fillRect(x - 3, -h, 6, h);
      ctx.beginPath();
      ctx.ellipse(x, -h, w * .65, h * .45, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (coast || kind === 'turbine') {
      ctx.fillRect(x - 2, -h, 4, h);
      ctx.beginPath();
      ctx.moveTo(x, -h);
      ctx.lineTo(x + w * .55, -h * .3);
      ctx.lineTo(x, -h * .3);
      ctx.closePath();
      ctx.lineWidth = 3;
      if (coast) ctx.fill(); else ctx.stroke();
    } else if (kind === 'gate') {
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x - w / 2, 0);
      ctx.lineTo(x - w / 2, -h);
      ctx.lineTo(x + w / 2, -h);
      ctx.lineTo(x + w / 2, 0);
      ctx.stroke();
    } else {
      ctx.fillRect(x - w / 2, -h, w, h);
      if (gables || kind === 'tower') {
        ctx.beginPath();
        ctx.moveTo(x - w * .65, -h);
        ctx.lineTo(x, -h * 1.5);
        ctx.lineTo(x + w * .65, -h);
        ctx.fill();
      }
      ctx.fillStyle = profile.accent;
      if (lights) ctx.fillRect(x - w / 2, -h, w, 2);
      for (let k = 6; k < w - 3; k += 12) ctx.fillRect(x - w / 2 + k, -h + 8, 3, 5);
    }
  }
  ctx.restore();
  return true;
}

const markers = {
  lightCover: ['I', '#91e6ff'], heavyCover: ['II', '#91e6ff'],
  hazard: ['!', '#ff9467'], heal: ['+', '#92f7c0']
};

// Small, right-aligned badges leave coordinates and the movement preview free.
// A completed marker disappears on the same turn as its objective.
export function drawCityMarker(ctx, surface, polygon, active, hazardsDisabled) {
  if (surface.type === 'hazard' && hazardsDisabled) return;
  const marker = active && surface.cityMark ? [surface.cityMark, '#ffe583'] : markers[surface.type];
  if (!marker) return;
  const [text, color] = marker;
  const x = polygon[1].x - 9, y = polygon[1].y + 8;
  ctx.save();
  ctx.fillStyle = '#091524';
  ctx.fillRect(x - 7, y - 7, 14, 14);
  ctx.fillStyle = color;
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 4);
  ctx.restore();
}
