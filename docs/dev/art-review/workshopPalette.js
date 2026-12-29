/** Selective palette previews. Source pixels and source files are never modified. */

const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const finite = value => typeof value === 'number' && Number.isFinite(value);
const smooth = (low, high, value) => low === high ? Number(value >= high) : (() => {
  const t = clamp((value - low) / (high - low));
  return t * t * (3 - 2 * t);
})();

function validatePixels(source, width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width * height > 16777216) throw new RangeError('Dimensions de palette invalides');
  if (!(source instanceof Uint8ClampedArray || source instanceof Uint8Array) || source.length !== width * height * 4) throw new TypeError('Tampon RGBA invalide');
}

export function rgbToHsv(red, green, blue) {
  const r = clamp(red / 255), g = clamp(green / 255), b = clamp(blue / 255);
  const maximum = Math.max(r, g, b), minimum = Math.min(r, g, b), difference = maximum - minimum;
  let hue = 0;
  if (difference) {
    if (maximum === r) hue = ((g - b) / difference) % 6;
    else if (maximum === g) hue = (b - r) / difference + 2;
    else hue = (r - g) / difference + 4;
    hue /= 6;
    if (hue < 0) hue += 1;
  }
  return { h: hue, s: maximum === 0 ? 0 : difference / maximum, v: maximum };
}

export function hsvToRgb(hue, saturation, value) {
  const h = ((hue % 1) + 1) % 1 * 6, s = clamp(saturation), v = clamp(value);
  const chroma = v * s, secondary = chroma * (1 - Math.abs(h % 2 - 1)), base = v - chroma;
  const order = Math.floor(h);
  const channels = [[chroma, secondary, 0], [secondary, chroma, 0], [0, chroma, secondary], [0, secondary, chroma], [secondary, 0, chroma], [chroma, 0, secondary]][order];
  return channels.map(channel => Math.round((channel + base) * 255));
}

export function parsePaletteColor(color) {
  if (typeof color !== 'string' || !/^#[\da-f]{6}$/i.test(color)) throw new TypeError('La teinte doit utiliser six chiffres hexadécimaux');
  return rgbToHsv(...[1, 3, 5].map(index => Number.parseInt(color.slice(index, index + 2), 16)));
}

export function hueDistance(a, b) {
  const distance = Math.abs(((a % 1) + 1) % 1 - ((b % 1) + 1) % 1);
  return Math.min(distance, 1 - distance);
}

export function alphaBounds(source, width, height) {
  validatePixels(source, width, height);
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (source[(y * width + x) * 4 + 3] <= 12) continue;
    left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y);
  }
  return right < left ? null : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}

function inPolygon(x, y, polygon) {
  let inside = false;
  for (let current = 0, previous = polygon.length - 1; current < polygon.length; previous = current++) {
    const [cx, cy] = polygon[current], [px, py] = polygon[previous];
    if ((cy > y) !== (py > y) && x < (px - cx) * (y - cy) / (py - cy) + cx) inside = !inside;
  }
  return inside;
}

function validateMask(config) {
  if (!config || !['chromatic', 'achromatic'].includes(config.mode)) throw new TypeError('Type de masque inconnu');
  for (const [key, value] of Object.entries(config)) if (typeof value === 'number' && (!finite(value) || value < 0 || value > 1)) throw new RangeError(`Paramètre de masque invalide ${key}`);
  if (config.mode === 'chromatic' && (!finite(config.hue) || !finite(config.hueRadius) || config.hueRadius <= 0 || config.hueRadius > 0.5)) throw new RangeError('Plage de teinte invalide');
  if (config.polygon && (!Array.isArray(config.polygon) || config.polygon.length < 3 || config.polygon.some(point => !Array.isArray(point) || point.length !== 2 || point.some(value => !finite(value) || value < 0 || value > 1)))) throw new RangeError('Zone de vêtement invalide');
  const validPolygons = polygons => Array.isArray(polygons) && polygons.every(polygon => Array.isArray(polygon) && polygon.length >= 3 && polygon.every(point => Array.isArray(point) && point.length === 2 && point.every(value => finite(value) && value >= 0 && value <= 1)));
  if (config.excludePolygons && !validPolygons(config.excludePolygons)) throw new RangeError('Exclusion de peau invalide');
  if (config.frameExclusions && (typeof config.frameExclusions !== 'object' || Object.entries(config.frameExclusions).some(([frame, polygons]) => !/^\d+$/.test(frame) || !validPolygons(polygons)))) throw new RangeError('Exclusions de cellules invalides');
}

export function createPaletteMask(source, width, height, config) {
  validatePixels(source, width, height); validateMask(config);
  const bounds = alphaBounds(source, width, height), weights = new Float32Array(width * height);
  let visiblePixels = 0, selectedPixels = 0, weightedPixels = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const offset = (y * width + x) * 4;
    if (!source[offset + 3]) continue;
    visiblePixels++;
    const regionX = bounds ? (x + 0.5 - bounds.x) / bounds.width : 0, regionY = bounds ? (y + 0.5 - bounds.y) / bounds.height : 0;
    if (config.polygon && (!bounds || !inPolygon(regionX, regionY, config.polygon))) continue;
    if (config.excludePolygons?.some(polygon => inPolygon(regionX, regionY, polygon))) continue;
    const { h, s, v } = rgbToHsv(source[offset], source[offset + 1], source[offset + 2]);
    const minimumValue = config.valueMin ?? 0;
    let weight = smooth(minimumValue, minimumValue + (config.valueFeather ?? 0), v);
    if (config.mode === 'chromatic') {
      const radius = config.hueRadius, feather = Math.min(config.hueFeather ?? 0, radius);
      weight *= 1 - smooth(radius - feather, radius, hueDistance(h, config.hue));
      const minimum = config.saturationMin ?? 0;
      weight *= smooth(minimum, minimum + (config.saturationFeather ?? 0), s);
    } else {
      const maximum = config.saturationMax ?? 1;
      weight *= 1 - smooth(Math.max(0, maximum - (config.saturationFeather ?? 0)), maximum, s);
    }
    weights[y * width + x] = weight;
    if (weight > 0.01) selectedPixels++;
    weightedPixels += weight;
  }
  return { width, height, weights, bounds, visiblePixels, selectedPixels, coverage: visiblePixels ? weightedPixels / visiblePixels : 0, mode: config.mode };
}

/** A clothing region is evaluated in each frame's own alpha bounds. */
export function createPaletteAtlasMask(source, width, height, config, layout = {}) {
  validatePixels(source, width, height); validateMask(config);
  const columns = layout.columns ?? 1, rows = layout.rows ?? 1, frames = layout.frames ?? columns * rows;
  if (![columns, rows, frames].every(value => Number.isInteger(value) && value >= 1) || columns > 16 || rows > 16 || frames > columns * rows || width % columns || height % rows) throw new RangeError('Disposition d’atlas incompatible avec le PNG');
  if (columns === 1 && rows === 1) return createPaletteMask(source, width, height, config);
  const cellWidth = width / columns, cellHeight = height / rows, weights = new Float32Array(width * height), frameBounds = [];
  let visiblePixels = 0, selectedPixels = 0, weightedPixels = 0;
  for (let frame = 0; frame < frames; frame++) {
    const originX = frame % columns * cellWidth, originY = Math.floor(frame / columns) * cellHeight;
    const pixels = new Uint8ClampedArray(cellWidth * cellHeight * 4);
    for (let y = 0; y < cellHeight; y++) pixels.set(source.subarray(((originY + y) * width + originX) * 4, ((originY + y) * width + originX + cellWidth) * 4), y * cellWidth * 4);
    const frameConfig = { ...config, excludePolygons: [...(config.excludePolygons || []), ...(config.frameExclusions?.[frame] || [])] };
    const mask = createPaletteMask(pixels, cellWidth, cellHeight, frameConfig);
    for (let y = 0; y < cellHeight; y++) weights.set(mask.weights.subarray(y * cellWidth, (y + 1) * cellWidth), (originY + y) * width + originX);
    visiblePixels += mask.visiblePixels; selectedPixels += mask.selectedPixels; weightedPixels += mask.coverage * mask.visiblePixels;
    frameBounds.push(mask.bounds ? { frame, ...mask.bounds, x: mask.bounds.x + originX, y: mask.bounds.y + originY } : { frame, empty: true });
  }
  return { width, height, weights, bounds: alphaBounds(source, width, height), frameBounds, visiblePixels, selectedPixels, coverage: visiblePixels ? weightedPixels / visiblePixels : 0, mode: config.mode };
}

export function applyPalette(source, width, height, mask, preset) {
  validatePixels(source, width, height);
  if (!mask || mask.width !== width || mask.height !== height || !(mask.weights instanceof Float32Array) || mask.weights.length !== width * height) throw new TypeError('Masque incompatible avec la source');
  const result = new Uint8ClampedArray(source);
  if (preset?.mode === 'original') return result;
  const target = parsePaletteColor(preset?.color);
  for (let pixel = 0; pixel < mask.weights.length; pixel++) {
    const offset = pixel * 4, weight = mask.weights[pixel];
    if (weight <= 0 || source[offset + 3] === 0) continue;
    const input = rgbToHsv(source[offset], source[offset + 1], source[offset + 2]);
    const saturation = mask.mode === 'achromatic' ? target.s * (0.6 + 0.4 * input.v) : target.s * (0.3 + 0.7 * input.s);
    const transformed = hsvToRgb(target.h, saturation, input.v * (0.62 + 0.38 * target.v));
    for (let channel = 0; channel < 3; channel++) result[offset + channel] = Math.round(source[offset + channel] + (transformed[channel] - source[offset + channel]) * clamp(weight));
  }
  return result;
}

export function paletteMaskPixels(source, width, height, mask) {
  validatePixels(source, width, height);
  if (!mask || mask.width !== width || mask.height !== height || mask.weights?.length !== width * height) throw new TypeError('Masque incompatible');
  const output = new Uint8ClampedArray(source.length);
  for (let pixel = 0; pixel < mask.weights.length; pixel++) {
    const offset = pixel * 4;
    output[offset] = 192; output[offset + 1] = 229; output[offset + 2] = 123;
    output[offset + 3] = Math.round(source[offset + 3] * clamp(mask.weights[pixel]));
  }
  return output;
}

function localSource(value, base) {
  if (typeof value !== 'string' || value.includes('\\') || value.split('/').includes('..')) throw new TypeError('Chemin de palette invalide');
  const url = new URL(value, base);
  if (!['http:', 'https:'].includes(url.protocol) || url.origin !== new URL(base).origin || !url.pathname.startsWith(new URL('.', base).pathname)) throw new TypeError('La palette utilise uniquement les images locales de l’atelier');
  return url.href;
}

export function resolvePaletteSource(asset, manifest) {
  const family = manifest?.families?.find(item => item.id === asset.universeId);
  if (!asset.component) return { src: asset.src, availableAsSeparateComponent: false, fallbackUsed: false, componentTechnicalReady: family?.existing?.singlePose?.technicalReady !== false, runtimePreviewAllowed: family?.existing?.singlePose?.runtimePreviewAllowed !== false };
  const component = family?.components?.[asset.component];
  if (component?.status === 'generated' && component.src) return { src: component.src, availableAsSeparateComponent: true, fallbackUsed: false, componentTechnicalReady: component.technicalReady === true, runtimePreviewAllowed: component.runtimePreviewAllowed === true };
  if (!asset.fallbackSrc) throw new TypeError('Pièce absente sans comparaison disponible');
  return { src: asset.fallbackSrc, availableAsSeparateComponent: false, fallbackUsed: true, componentTechnicalReady: false, runtimePreviewAllowed: false };
}

/** Reviewed clothing exclusions are bound to one exact atlas revision and grid. */
export function resolveAtlasPaletteProfile(asset, manifest, sourcePath, layout = {}) {
  const animation = manifest?.families?.find(item => item.id === asset.universeId)?.animation;
  const columns = layout.columns ?? 1, rows = layout.rows ?? 1, frames = layout.frames ?? columns * rows;
  if (!animation?.sha256 || animation.src !== sourcePath) return null;
  return asset.atlasProfiles?.find(profile => profile.sourceSha256 === animation.sha256 && profile.columns === columns && profile.rows === rows && profile.frames === frames) || null;
}

const styleText = `
.palette-workshop{display:grid;gap:18px;min-width:0;color:inherit}
.palette-workshop p{margin:0;line-height:1.55}.palette-workshop .palette-muted{color:#adb3a6;font-size:.88rem}
.palette-workshop .palette-controls{display:flex;flex-wrap:wrap;gap:14px;align-items:end}
.palette-workshop label{display:grid;gap:7px;min-width:0;max-width:100%;font-size:.86rem}
.palette-workshop select,.palette-workshop input[type=color],.palette-workshop button{font:inherit;min-height:44px;border:1px solid #48503f;background:#1a1f17;color:inherit;border-radius:4px;padding:9px 12px;max-width:100%}
.palette-workshop select{min-width:min(220px,100%)}.palette-workshop input[type=color]{width:70px;padding:4px}
.palette-workshop :is(button,input,select):focus-visible{outline:2px solid #c0e57b;outline-offset:3px}
.palette-workshop .palette-previews{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:14px;min-width:0}
.palette-workshop figure{margin:0;min-width:0;display:grid;gap:8px}.palette-workshop figcaption{font-size:.88rem}
.palette-workshop canvas{display:block;width:100%;height:auto;max-height:360px;object-fit:contain;background:#151b19;border:1px solid #394135;border-radius:4px}
.palette-workshop .palette-check{display:flex;align-items:center;gap:9px;min-height:44px}.palette-workshop .palette-check input{width:18px;height:18px}
.palette-workshop .palette-status{min-height:1.5em;color:#d4e4ba;font-size:.9rem}.palette-workshop [hidden]{display:none!important}
.palette-workshop button:disabled,.palette-workshop select:disabled{opacity:.55}
`;

function element(tag, className = '', text) {
  const node = document.createElement(tag); if (className) node.className = className; if (text !== undefined) node.textContent = text; return node;
}

function canvasFromPixels(pixels, width, height) {
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels), width, height), 0, 0);
  return canvas;
}

function paintPreview(canvas, image, background = 'checker') {
  const context = canvas.getContext('2d'); context.clearRect(0, 0, canvas.width, canvas.height);
  if (background === 'white' || background === 'dark') { context.fillStyle = background === 'white' ? '#ffffff' : '#101719'; context.fillRect(0, 0, canvas.width, canvas.height); }
  else {
    const cell = 18;
    for (let y = 0; y < canvas.height; y += cell) for (let x = 0; x < canvas.width; x += cell) {
      context.fillStyle = (Math.floor(x / cell) + Math.floor(y / cell)) % 2 ? '#202821' : '#2c342c'; context.fillRect(x, y, cell, cell);
    }
  }
  if (!image) return;
  const scale = Math.min((canvas.width - 24) / image.width, (canvas.height - 24) / image.height);
  const width = image.width * scale, height = image.height * scale;
  context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
}

/** Mount an isolated palette editor. It writes no files and uses no persistent storage. */
export async function mountPaletteEditor(container, options = {}) {
  if (!container || typeof container.append !== 'function') throw new TypeError('Conteneur de palettes absent');
  const base = new URL('.', import.meta.url).href;
  let destroyed = false, token = 0, family = null, selected = null, configuration, workshopAssets, active = null, background = 'checker';
  const states = new Map(), sourceCache = new Map(), assetCanvases = new Map(), imageCache = new WeakMap(), abort = new AbortController();
  if (!document.getElementById('workshop-palette-style')) { const style = element('style'); style.id = 'workshop-palette-style'; style.textContent = styleText; document.head.append(style); }
  const root = element('div', 'palette-workshop'); root.dataset.paletteEditor = 'true';
  const explanation = element('p', 'palette-muted', 'Teintes d’atelier en mémoire. Les PNG d’origine restent intacts. Les coutures, reflets et variantes restent à valider avant intégration.');
  const controls = element('div', 'palette-controls');
  const assetLabel = element('label', '', 'Pièce à personnaliser'), assetSelect = element('select'); assetSelect.dataset.paletteAsset = 'true'; assetLabel.append(assetSelect);
  const presetLabel = element('label', '', 'Variante de couleur'), presetSelect = element('select'); presetSelect.dataset.palettePreset = 'true'; presetLabel.append(presetSelect);
  const colorLabel = element('label', '', 'Teinte libre'), colorInput = element('input'); colorInput.type = 'color'; colorInput.value = '#5479d5'; colorInput.dataset.paletteColor = 'true'; colorLabel.append(colorInput);
  const backgroundLabel = element('label', '', 'Fond de contrôle'), backgroundSelect = element('select'); backgroundSelect.dataset.paletteBackground = 'true'; backgroundLabel.append(backgroundSelect);
  backgroundSelect.replaceChildren(...[['checker', 'Damier'], ['white', 'Blanc'], ['dark', 'Sombre']].map(([value, label]) => { const option = element('option', '', label); option.value = value; return option; }));
  const maskLabel = element('label', 'palette-check'), maskInput = element('input'); maskInput.type = 'checkbox'; maskInput.checked = true; maskInput.dataset.paletteMask = 'true'; maskLabel.append(maskInput, document.createTextNode('Afficher le masque'));
  const reset = element('button', '', 'Rétablir cette pièce'); reset.type = 'button'; reset.dataset.paletteReset = 'true';
  controls.append(assetLabel, presetLabel, colorLabel, backgroundLabel, maskLabel, reset);
  const status = element('p', 'palette-status', 'Chargement des palettes…'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  const note = element('p', 'palette-muted');
  const previews = element('div', 'palette-previews');
  const figures = ['Original conservé', 'Variante en mémoire', 'Zone sélectionnée'].map((title, index) => {
    const figure = element('figure'), canvas = element('canvas'); canvas.width = 420; canvas.height = 360; canvas.dataset.palettePreview = ['original', 'custom', 'mask'][index]; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', title);
    figure.append(canvas, element('figcaption', '', title)); previews.append(figure); paintPreview(canvas, null); return { figure, canvas };
  });
  root.append(explanation, controls, status, note, previews); container.append(root);
  function interact(event) {
    if (options.onInteraction) options.onInteraction(event);
    else root.dispatchEvent(new CustomEvent('atelier:menu-open', { bubbles: true, detail: { source: 'palette' } }));
  }
  for (const type of ['focusin', 'pointerdown', 'input']) root.addEventListener(type, interact, { signal: abort.signal });
  function enable(enabled) { assetSelect.disabled = !configuration; for (const control of [presetSelect, colorInput, backgroundSelect, maskInput, reset]) control.disabled = !enabled; }
  function stateFor(id) { if (!states.has(id)) states.set(id, { presetId: 'original', color: '#5479d5', showMask: true }); return states.get(id); }
  function assetFor(id) { return configuration.assets.find(asset => asset.id === id); }
  function maskForImage(image, asset, layout) {
    const columns = layout.columns ?? 1, rows = layout.rows ?? 1;
    const address = image?.currentSrc || image?.src;
    if (!address) return null;
    const url = new URL(address, base), rootUrl = new URL(base);
    if (url.origin !== rootUrl.origin || !url.pathname.startsWith(rootUrl.pathname)) return null;
    const sourcePath = url.pathname.slice(rootUrl.pathname.length);
    if (columns === 1 && rows === 1 && sourcePath === asset.src) return configuration.masks[asset.maskId];
    const profile = resolveAtlasPaletteProfile(asset, workshopAssets, sourcePath, layout);
    return profile ? { ...configuration.masks[asset.maskId], frameExclusions: profile.frameExclusions || {}, profileSourceSha256: profile.sourceSha256 } : null;
  }
  function updateControls() {
    if (!selected) return;
    const state = stateFor(selected); presetSelect.value = state.presetId; colorInput.value = state.color; maskInput.checked = state.showMask; colorLabel.hidden = state.presetId !== 'custom'; figures[2].figure.hidden = !state.showMask;
  }
  async function loadSource(asset) {
    const resolved = resolvePaletteSource(asset, workshopAssets), url = localSource(resolved.src, base);
    const key = `${url}|${asset.maskId}`;
    if (!sourceCache.has(key)) {
      sourceCache.set(key, (async () => {
        const image = new Image(); image.decoding = 'async'; image.src = url; await image.decode();
        if (!image.naturalWidth || !image.naturalHeight) throw new Error('Image vide');
        const sourceCanvas = document.createElement('canvas'); sourceCanvas.width = image.naturalWidth; sourceCanvas.height = image.naturalHeight;
        const context = sourceCanvas.getContext('2d', { willReadFrequently: true }); context.drawImage(image, 0, 0);
        const source = context.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height).data;
        const mask = createPaletteMask(source, sourceCanvas.width, sourceCanvas.height, configuration.masks[asset.maskId]);
        return { source, original: sourceCanvas, mask, width: sourceCanvas.width, height: sourceCanvas.height, maskCanvas: canvasFromPixels(paletteMaskPixels(source, sourceCanvas.width, sourceCanvas.height, mask), sourceCanvas.width, sourceCanvas.height), ...resolved };
      })().catch(error => { sourceCache.delete(key); throw error; }));
    }
    return sourceCache.get(key);
  }
  function paintAll() {
    paintPreview(figures[0].canvas, active?.original, background);
    paintPreview(figures[1].canvas, selected ? assetCanvases.get(selected) : null, background);
    paintPreview(figures[2].canvas, active?.maskCanvas, background);
  }
  function render() {
    if (destroyed || !active || !selected) return;
    const asset = assetFor(selected), state = stateFor(selected), definition = configuration.presets.find(preset => preset.id === state.presetId);
    const preset = state.presetId === 'custom' ? { ...definition, color: state.color } : definition;
    const pixels = applyPalette(active.source, active.width, active.height, active.mask, preset);
    const canvas = canvasFromPixels(pixels, active.width, active.height); assetCanvases.set(selected, canvas);
    paintAll();
    updateControls();
    const coverage = new Intl.NumberFormat('fr', { style: 'percent', maximumFractionDigits: 1 }).format(active.mask.coverage);
    status.textContent = `${asset.label} · ${coverage} de la silhouette sélectionnée${active.fallbackUsed ? ' · comparaison groupée, pièce séparée encore absente' : active.availableAsSeparateComponent && !active.componentTechnicalReady ? ' · nouvelle pièce à revoir techniquement' : ''}.`;
    root.dataset.paletteState = 'ready'; root.dataset.paletteSelected = selected; root.dataset.paletteVariant = state.presetId;
    note.textContent = [configuration.masks[asset.maskId].note, asset.note].filter(Boolean).join(' ');
    options.onChange?.({ assetId: selected, universeId: asset.universeId, src: active.src, canvas, presetId: state.presetId, mode: preset?.mode === 'original' ? 'original' : 'custom', maskCoverage: active.mask.coverage, availableAsSeparateComponent: active.availableAsSeparateComponent, fallbackUsed: active.fallbackUsed, componentTechnicalReady: active.componentTechnicalReady, runtimePreviewAllowed: active.runtimePreviewAllowed });
  }
  async function selectAsset(id) {
    const request = ++token; selected = id; active = null;
    for (const figure of figures) paintPreview(figure.canvas, null, background);
    note.textContent = '';
    if (!id) { enable(false); root.dataset.paletteState = 'empty'; delete root.dataset.paletteSelected; delete root.dataset.paletteVariant; status.textContent = 'Aucune pièce personnalisable prévue pour cette scène. Les équipements Crash et Portal sont disponibles dans leurs scènes.'; return; }
    enable(false); status.textContent = 'Chargement de la pièce et calcul de sa sélection…'; root.dataset.paletteState = 'loading';
    try {
      const loaded = await loadSource(assetFor(id));
      if (destroyed || request !== token) return;
      active = loaded; enable(true); render();
    } catch {
      if (destroyed || request !== token) return;
      status.textContent = 'Cette image ne peut pas être prévisualisée. Les fichiers d’origine restent conservés.'; root.dataset.paletteState = 'unavailable'; enable(false);
    }
  }
  function fillAssets() {
    const assets = configuration.assets.filter(asset => !family || asset.universeId === family);
    assetSelect.replaceChildren(...assets.map(asset => { const option = element('option', '', asset.label); option.value = asset.id; return option; }));
    if (selected && assets.some(asset => asset.id === selected)) assetSelect.value = selected;
    else selected = assets[0]?.id || null;
    return selectAsset(selected);
  }
  assetSelect.addEventListener('change', () => selectAsset(assetSelect.value), { signal: abort.signal });
  presetSelect.addEventListener('change', () => { if (!selected) return; stateFor(selected).presetId = presetSelect.value; render(); }, { signal: abort.signal });
  colorInput.addEventListener('input', () => { if (!selected) return; const state = stateFor(selected); state.presetId = 'custom'; state.color = colorInput.value; render(); }, { signal: abort.signal });
  backgroundSelect.addEventListener('change', () => { background = backgroundSelect.value; paintAll(); }, { signal: abort.signal });
  maskInput.addEventListener('change', () => { if (!selected) return; stateFor(selected).showMask = maskInput.checked; updateControls(); }, { signal: abort.signal });
  reset.addEventListener('click', () => { if (!selected) return; states.set(selected, { presetId: 'original', color: '#5479d5', showMask: true }); render(); }, { signal: abort.signal });
  enable(false);
  try {
    const [presetResponse, assetResponse] = await Promise.all([fetch(localSource(options.manifestUrl || './palette-presets.json', base)), fetch(localSource(options.assetsUrl || './workshop-assets.json', base))]);
    if (!presetResponse.ok || !assetResponse.ok) throw new Error('Manifeste absent');
    [configuration, workshopAssets] = await Promise.all([presetResponse.json(), assetResponse.json()]);
    if (destroyed) return { destroy() {}, setFamily() {}, getAssetCanvas() { return null; }, getState() { return { destroyed: true }; } };
    if (configuration.version !== 1 || !Array.isArray(configuration.assets) || !Array.isArray(configuration.presets) || !configuration.masks) throw new Error('Manifeste de palettes invalide');
    for (const asset of configuration.assets) { if (!asset.id || !asset.universeId || !configuration.masks[asset.maskId]) throw new Error('Pièce de palette invalide'); validateMask(configuration.masks[asset.maskId]); localSource(asset.src, base); if (asset.fallbackSrc) localSource(asset.fallbackSrc, base); }
    presetSelect.replaceChildren(...configuration.presets.map(preset => { const option = element('option', '', preset.label); option.value = preset.id; if (preset.mode !== 'original') parsePaletteColor(preset.color); return option; }));
    await fillAssets();
  } catch {
    configuration = null; workshopAssets = null;
    status.textContent = 'Les données de personnalisation sont indisponibles. La scène reste utilisable.'; root.dataset.paletteState = 'unavailable'; enable(false);
  }
  return {
    setFamily(nextFamily) { if (destroyed || !configuration) return Promise.resolve(); family = nextFamily || null; return fillAssets(); },
    getAssetCanvas(id) { return assetCanvases.get(id) || null; },
    recolorImage(image, assetId, layout = {}) {
      if (destroyed || !configuration) return null;
      const asset = assetFor(assetId); if (!asset) throw new TypeError('Pièce de palette inconnue');
      const width = image?.naturalWidth || image?.width, height = image?.naturalHeight || image?.height;
      if (!width || !height || image.complete === false) throw new TypeError('Image originale non décodée');
      const state = stateFor(assetId), definition = configuration.presets.find(preset => preset.id === state.presetId);
      const maskConfig = maskForImage(image, asset, layout);
      if (!maskConfig && definition.mode !== 'original') return null;
      const signature = `${image.currentSrc || image.src || 'canvas'}|${width}x${height}|${assetId}|${layout.columns || 1}:${layout.rows || 1}:${layout.frames || (layout.columns || 1) * (layout.rows || 1)}|${maskConfig?.profileSourceSha256 || 'single'}`;
      if (!imageCache.has(image)) imageCache.set(image, new Map());
      const cache = imageCache.get(image);
      if (!cache.has(signature)) {
        const sourceCanvas = document.createElement('canvas'); sourceCanvas.width = width; sourceCanvas.height = height;
        const context = sourceCanvas.getContext('2d', { willReadFrequently: true }); context.drawImage(image, 0, 0);
        const source = context.getImageData(0, 0, width, height).data;
        cache.set(signature, { source, mask: createPaletteAtlasMask(source, width, height, maskConfig || configuration.masks[asset.maskId], layout), lastKey: null, canvas: null });
        while (cache.size > 4) cache.delete(cache.keys().next().value);
      }
      const entry = cache.get(signature);
      const preset = state.presetId === 'custom' ? { ...definition, color: state.color } : definition;
      const key = `${state.presetId}|${preset.color || ''}`;
      if (entry.lastKey !== key) { entry.canvas = canvasFromPixels(applyPalette(entry.source, width, height, entry.mask, preset), width, height); entry.lastKey = key; }
      return entry.canvas;
    },
    canRecolorImage(image, assetId, layout = {}) {
      if (destroyed || !configuration || !image || image.complete === false || !(image.naturalWidth || image.width) || !(image.naturalHeight || image.height)) return false;
      const asset = assetFor(assetId); if (!asset) return false;
      if (stateFor(assetId).presetId === 'original') return true;
      return Boolean(maskForImage(image, asset, layout));
    },
    getState() { return { family, background, assetId: selected, ready: Boolean(active), state: selected ? { ...stateFor(selected) } : null, pieces: Object.fromEntries([...states].map(([id, state]) => [id, { ...state }])) }; },
    destroy() { if (destroyed) return; destroyed = true; token++; abort.abort(); sourceCache.clear(); assetCanvases.clear(); root.remove(); }
  };
}
