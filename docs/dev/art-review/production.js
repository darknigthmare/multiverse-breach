import { createFixedStepClock, COMBAT_STEP_MS } from './runtime/fixedStepClock.js';
import { createSceneInputs } from './runtime/sceneInputs.js';
import { drawFrame, frameAt, moveFoot, onSurface } from './runtime/continuousRuntime.js';

const $ = id => document.getElementById(id);
const canvas = $('bench-canvas'), ctx = canvas.getContext('2d');
const inputs = createSceneInputs(['left', 'right', 'up', 'down']);
const clock = createFixedStepClock();
const images = new Map(), pageSize = 12;
let manifest, rows = [], selected = null, actor = null, family = null, layers = [];
let page = 0, playing = false, paused = false, time = 0, frame = 0, facing = 1;
let foot = { x: .5, y: .75 }, surfaces = [], obstacles = [], coverage = null, coveragePage = 0;
let loadTicket = 0, stageNotice = '', blockedMove = false;
let priorAttempt = null;
const keyActions = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down' };
function node(tag, text, cls) { const n = document.createElement(tag); if (text != null) n.textContent = text; if (cls) n.className = cls; return n; }
function safeUrl(src) { const u = new URL(src, document.baseURI); if (!['http:', 'https:'].includes(u.protocol)) throw new Error('URL de source non prise en charge'); return u.href; }
function link(src, text, download = false) { const n = node('a', text); n.href = safeUrl(src); n.rel = 'noopener noreferrer'; if (download) n.download = ''; return n; }
function error(message) { $('error').hidden = false; $('error').textContent = message; }
async function json(src) { const r = await fetch(safeUrl(src), { cache: 'no-store' }); if (!r.ok) throw new Error(`${src} : HTTP ${r.status}`); return r.json(); }
function image(src) {
  if (!images.has(src)) images.set(src, new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = () => reject(new Error(`Image inaccessible : ${src}`)); i.src = safeUrl(src); }));
  return images.get(src);
}
function stopInput() { inputs.clear(); clock.reset(); }
function suspend() { stopInput(); paused = true; playing = false; updatePlayback(); }
function currentAsset(row = selected) { return $('old-version').checked ? row?.old : row === selected && priorAttempt ? priorAttempt.candidate : row?.candidate; }
function benchActor() { return selected?.lane === 'stages' && !priorAttempt ? actor : selected; }
function fallbackContract(asset, old = false) {
  if (!asset?.width || !asset?.height) return null;
  const l = asset.layout || { columns: 1, rows: 1, frames: 1 }, w = asset.width / (l.columns || 1), h = asset.height / (l.rows || 1);
  // An old atlas's unrelated animation rows are deliberately not played as one move.
  return { frames: [{ index: 0, sourceRect: { x: 0, y: 0, width: w, height: h }, pivot: { x: w / 2, y: h * .88 } }], commonBodyHeight: h * .82, normalization: old ? 'Ancien appui approximatif, premier frame seulement.' : 'Appui approximatif : contrat de rendu absent.' };
}
function contract(row = selected) { const asset = currentAsset(row); if (!$('old-version').checked && row === selected && priorAttempt) return fallbackContract(asset, true); return $('old-version').checked ? row?.oldRenderContract || fallbackContract(asset, true) : row?.renderContract || fallbackContract(asset); }
function durations(row = actor || selected) { const count = contract(row)?.frames.length || 1; const d = row?.animation?.durationsMs; return Array.isArray(d) && d.length === count ? d : Array(count).fill(160); }
function updatePlayback() {
  const row = benchActor();
  const count = contract(row)?.frames.length || 0;
  $('play').disabled = count < 2; $('step').disabled = count < 2;
  $('play').textContent = playing ? 'Pause' : paused ? 'Reprendre les frames' : 'Lire les vrais frames';
  $('pause-scene').textContent = paused ? 'Reprendre le banc' : 'Suspendre le banc';
  $('pause-scene').setAttribute('aria-pressed', String(paused));
}
function togglePlay() { if (playing) suspend(); else { playing = true; paused = false; stopInput(); updatePlayback(); } }
function polygon(value) { const p = value?.polygon || value?.points || value; return Array.isArray(p) && p.length >= 3 && p.every(v => Array.isArray(v) && v.length >= 2 && v.slice(0, 2).every(Number.isFinite)) ? p : null; }
function startFoot() {
  if (!surfaces.length) return { x: .5, y: .75 };
  for (const p of surfaces) { const pt = { x: p.reduce((s, v) => s + v[0], 0) / p.length, y: p.reduce((s, v) => s + v[1], 0) / p.length }; if (onSurface(pt, surfaces, obstacles)) return pt; }
  for (let y = .2; y < .95; y += .025) for (let x = .1; x < .95; x += .025) if (onSurface({ x, y }, surfaces, obstacles)) return { x, y };
  return { x: .5, y: .75 };
}
function fitImage(img) {
  const scale = Math.min(960 / img.width, 640 / img.height), width = img.width * scale, height = img.height * scale;
  return { x: (960 - width) / 2, y: (640 - height) / 2, width, height };
}
async function setFamily(id, ticket) {
  const nextFamily = manifest.families?.find(f => f.id === id) || null;
  const nextLayers = rows.filter(r => r.lane === 'stages' && r.familyId === id && r.candidate);
  const order = ['sky', 'distant-terrain', 'architecture', 'walkable-platform', 'stone-prop', 'prop'];
  const rank = row => nextFamily?.layerEntryIds?.includes(row.id) ? nextFamily.layerEntryIds.indexOf(row.id) : Math.max(0, order.indexOf(row.role));
  nextLayers.sort((a, b) => rank(a) - rank(b));
  const loaded = await Promise.all(nextLayers.map(r => readyImage(r.candidate.src)));
  if (ticket !== loadTicket) return;
  family = nextFamily; layers = nextLayers;
  surfaces = []; obstacles = []; stageNotice = '';
  for (const [index, row] of layers.entries()) {
    const g = row.candidateGeometry;
    const fit = fitImage(loaded[index]);
    const map = p => p.map(([x, y]) => [(fit.x + x * fit.width) / 960, (fit.y + y * fit.height) / 640]);
    const support = polygon(g?.supportPolygon);
    if (support) surfaces.push(map(support));
    for (const p of g?.supportPolygons || []) { const q = polygon(p); if (q) surfaces.push(map(q)); }
    for (const p of g?.obstacles || []) { const q = polygon(p); if (q) obstacles.push(map(q)); }
  }
  if (!surfaces.length) stageNotice = 'Aucun sol mesuré sur ces images : déplacement désactivé.';
  else stageNotice = 'Sol mesuré sur la proposition visible ; proportions natives conservées, alignement des couches et placements de props à revoir, carte canonique non validée.';
  foot = startFoot();
}
async function select(row) {
  const ticket = ++loadTicket; selected = row; time = 0; frame = 0; playing = false; paused = false; stopInput();
  priorAttempt = null;
  const url = new URL(location.href); url.searchParams.set('item', row.id); history.replaceState(null, '', url);
  const versions = [...(row.attempts || row.generationEvents || []), ...(row.candidateHistory || [])].filter(e => e.candidate && e.candidate.sha256 !== row.candidate?.sha256);
  const version = $('attempt-version'); version.replaceChildren(new Option('Proposition actuelle', ''));
  versions.forEach((e, i) => version.add(new Option(`Tentative conservée ${i + 1} · ${e.candidate.sha256.slice(0, 8)}`, String(i))));
  version.disabled = !versions.length || $('old-version').checked;
  version.onchange = async () => { priorAttempt = version.value === '' ? null : versions[Number(version.value)]; suspend(); frame = 0; if (priorAttempt) await readyImage(priorAttempt.candidate.src); updatePlayback(); draw(); };
  layers = []; surfaces = []; obstacles = []; stageNotice = 'Chargement des couches…';
  $('bench-name').textContent = `${row.title || row.id} · ${row.universe || ''}`;
  $('bench-details').textContent = JSON.stringify({ continuity: row.continuity, state: row.state, animation: row.animation, generation: row.generation, attempts: row.attempts, candidateHistory: row.candidateHistory, references: row.references, review: row.review, technical: row.technical, renderContract: row.renderContract, geometry: row.candidateGeometry, canonicalFidelityApproved: row.canonicalFidelityApproved === true, runtimeIntegrated: row.runtimeIntegrated === true, runtimeIntegration: row.runtimeIntegration }, null, 2);
  const links = $('bench-links'); links.replaceChildren();
  for (const [asset, label] of [[row.candidate, 'PNG natif proposé'], [row.old, 'Ancien fichier natif']]) if (asset?.src) links.append(link(asset.src, label, true));
  versions.forEach((e, i) => links.append(link(e.candidate.src, `PNG de tentative ${i + 1}`, true)));
  if (row.runtimeIntegrated && row.runtimeIntegration?.rendererVerification?.src) {
    const proof = link(row.runtimeIntegration.rendererVerification.src, 'Contrôle du moteur d’objets');
    proof.dataset.runtimeProof = row.id; links.append(proof);
  }
  for (const [i, ref] of (row.references || []).entries()) { if (ref.src) links.append(link(ref.src, `Référence ${i + 1}`)); if (ref.url) links.append(link(ref.url, `Source publiée ${i + 1}`)); }
  try {
    if (row.lane === 'stages') {
      await setFamily(row.familyId, ticket);
      if (ticket !== loadTicket) return;
      actor ||= rows.find(r => r.category === 'sprite' && r.renderContract && r.candidate);
      if (actor?.candidate) await readyImage(actor.candidate.src);
    } else {
      if (row.category === 'sprite') actor = row;
      const asset = currentAsset(row); if (asset) await readyImage(asset.src);
    }
    if (ticket !== loadTicket) return;
    updatePlayback(); draw(); canvas.focus({ preventScroll: true });
  } catch (e) { if (ticket === loadTicket) { $('bench-status').textContent = e.message; error(e.message); } }
}
function backdrop() {
  const bg = $('background').value; ctx.fillStyle = bg === 'white' ? '#fff' : '#121923'; ctx.fillRect(0, 0, 960, 640);
  if (bg === 'checker') for (let y = 0; y < 640; y += 24) for (let x = 0; x < 960; x += 24) if ((x / 24 + y / 24) % 2) { ctx.fillStyle = '#28313d'; ctx.fillRect(x, y, 24, 24); }
}
const ready = new Map();
async function readyImage(src) { const i = await image(src); ready.set(src, i); return i; }
function available(src) { if (!ready.has(src)) readyImage(src).then(() => draw()).catch(e => error(e.message)); return ready.get(src); }
function draw() {
  if (!ctx) return; backdrop(); ctx.imageSmoothingEnabled = false;
  const old = $('old-version').checked;
  if (selected?.lane === 'stages') {
    if (old || priorAttempt) { const a = currentAsset(), i = a && available(a.src); if (i) { const f = fitImage(i); ctx.drawImage(i, f.x, f.y, f.width, f.height); } }
    else for (const row of layers) {
      const i = available(row.candidate.src); if (!i) continue;
      if (/prop/.test(row.role || '')) { ctx.drawImage(i, 704, 356, 230, 155); }
      else { const f = fitImage(i); ctx.drawImage(i, f.x, f.y, f.width, f.height); }
    }
    if ($('guides').checked && !old && !priorAttempt) for (const p of surfaces) { ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x * 960, y * 640) : ctx.moveTo(x * 960, y * 640)); ctx.closePath(); ctx.strokeStyle = '#75e4c2'; ctx.lineWidth = 2; ctx.stroke(); }
    const a = currentAsset(actor), img = a && available(a.src), con = contract(actor);
    if (img && con && !priorAttempt) drawFrame(ctx, img, con, frame % con.frames.length, foot.x * 960, foot.y * 640, Number($('body-size').value), facing);
  } else {
    const asset = currentAsset(), img = asset && available(asset.src), con = contract();
    if (img && con) drawFrame(ctx, img, con, frame % con.frames.length, 480, 540, selected?.category === 'prop' ? 270 : Number($('body-size').value));
  }
  const x = selected?.lane === 'stages' ? foot.x * 960 : 480, y = selected?.lane === 'stages' ? foot.y * 640 : 540;
  if ($('guides').checked) { ctx.strokeStyle = '#f2bb79'; ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8); ctx.stroke(); }
  const row = benchActor();
  const con = contract(row), count = con?.frames.length || 0;
  canvas.dataset.item = selected?.id || '';
  canvas.dataset.frame = String(count ? frame % count : 0);
  canvas.dataset.footX = String(foot.x); canvas.dataset.footY = String(foot.y);
  canvas.dataset.movingSurface = String(selected?.lane === 'stages' && !old && !priorAttempt && surfaces.length > 0);
  canvas.dataset.source = currentAsset(row)?.src || '';
  canvas.dataset.paused = String(paused);
  $('bench-status').textContent = selected ? `${old ? 'Ancien fichier · ' : ''}Frame ${count ? frame % count + 1 : 0}/${count} · ${paused ? 'en pause · ' : ''}animation non validée. ${old && !currentAsset(row) ? 'Ancien fichier absent pour cette proposition. ' : ''}${selected.lane === 'stages' ? stageNotice + (old ? ' Ancien sol non mesuré : déplacement bloqué.' : blockedMove ? ' Bord de surface atteint.' : '') : old && !row.oldRenderContract ? 'Appui ancien approximatif.' : ''}` : 'Sélectionner une proposition.';
  if (priorAttempt && !old) $('bench-status').textContent = 'Tentative conservée · PNG isolé ou premier frame natif seulement. Appui approximatif, déplacement désactivé pour ce décor. Proposition non approuvée.';
}
function tick(timestamp) {
  const steps = clock.advance(timestamp, { paused: paused || document.hidden });
  for (let i = 0; i < steps; i++) {
    if (playing) { time += COMBAT_STEP_MS; frame = frameAt(time, durations()); }
    if (selected?.lane === 'stages' && !$('old-version').checked && !priorAttempt && surfaces.length) {
      const held = inputs.snapshot(); let x = Number(!!held.right) - Number(!!held.left), y = Number(!!held.down) - Number(!!held.up); const length = Math.hypot(x, y);
      if (length) { x /= length; y /= length; const moved = moveFoot(foot, { x: x * .17 / 60, y: y * .17 / 60 }, surfaces, obstacles); foot = { x: moved.x, y: moved.y }; blockedMove = moved.blocked; if (x) facing = x < 0 ? -1 : 1; }
    }
  }
  draw(); requestAnimationFrame(tick);
}

function technicalFailure(r) { return r.technical?.trueAlphaPassed === false || String(r.review?.visualFit || '').startsWith('failed') || /technical-failure|visual-failure|correction-required/.test(r.review?.status || '') || r.review?.blockingFindings?.length; }
function filteredRows() {
  const q = $('search').value.trim().toLocaleLowerCase(), lane = $('lane').value, status = $('status').value;
  return rows.filter(r => (!lane || r.lane === lane) && (!q || [r.title, r.id, r.actorId, r.universe, r.state, r.role].join(' ').toLocaleLowerCase().includes(q)) && (status === 'all' || status === 'generated' && !!r.candidate || status === 'blocked' && r.generation?.status === 'blocked' || status === 'technical' && technicalFailure(r)));
}
async function thumbnail(row, target) {
  if (!row.candidate) { target.append(node('p', row.generation?.status === 'blocked' ? 'Refus ou clôture documentée' : 'Pas encore produit')); return; }
  const c = document.createElement('canvas'); c.width = 360; c.height = 220; target.append(c);
  try {
    const img = await image(row.candidate.src); if (!c.isConnected) return;
    const g = c.getContext('2d'); g.fillStyle = '#18202c'; g.fillRect(0, 0, 360, 220); g.imageSmoothingEnabled = false;
    if (row.renderContract) drawFrame(g, img, row.renderContract, 0, 180, 208, row.category === 'prop' ? 170 : 180);
    else { const scale = Math.min(350 / img.width, 210 / img.height); g.drawImage(img, (360 - img.width * scale) / 2, (220 - img.height * scale) / 2, img.width * scale, img.height * scale); }
  } catch (e) { target.replaceChildren(node('p', e.message)); }
}
function cards() {
  const matches = filteredRows(), pages = Math.max(1, Math.ceil(matches.length / pageSize)); page = Math.max(0, Math.min(page, pages - 1));
  const area = $('cards'); area.replaceChildren();
  for (const row of matches.slice(page * pageSize, (page + 1) * pageSize)) {
    const card = node('article', null, 'card'), thumb = node('div', null, 'thumb'), body = node('div', null, 'body');
    body.append(node('p', `${row.universe || 'Univers à préciser'} · ${row.lane}`, 'eyebrow'), node('h3', row.title || row.id), node('p', row.state || row.role || 'Garde de combat'));
    body.append(node('p', row.generation?.status === 'blocked' ? 'Refus clos · aucun nouvel essai' : row.candidate ? technicalFailure(row) ? 'Image produite · défaut technique ouvert' : 'Image produite · revue nécessaire' : 'File de production'));
    const open = node('button', row.candidate || row.old ? 'Voir au banc' : 'Consulter les sources'); open.type = 'button'; open.onclick = () => select(row); body.append(open);
    if (row.candidate?.src) body.append(link(row.candidate.src, 'PNG natif', true));
    card.append(thumb, body); area.append(card); thumbnail(row, thumb);
  }
  $('results').textContent = `${matches.length} propositions · ${pageSize} maximum par page`;
  $('page').textContent = `${page + 1} / ${pages}`; $('previous').disabled = page === 0; $('next').disabled = page >= pages - 1;
}
function renderMetrics() {
  const t = manifest.totals || {}, metrics = [['Propositions produites', t.currentCandidates, t.plannedOutputs], ['PNG bruts archivés', t.distinctRawOutputs], ['Appels en cours', t.inFlightCalls], ['Sujets fermés après refus', t.refusedSubjects ?? t.refusedTargets], ['Erreurs techniques', t.technicalFailedCalls || 0], ['Animations / fidélité approuvées', t.canonicalApproved], ['Intégrations runtime', t.runtimeIntegrated]];
  $('metrics').replaceChildren(...metrics.map(([label, count = 0, total]) => { const m = node('div', null, 'metric'); m.append(node('strong', total ? `${count}/${total}` : String(count)), node('span', label)); if (total) m.append(node('small', `${(100 * count / total).toFixed(2)} % de cette file, pas du jeu entier`)); return m; }));
  $('scope').textContent = `${manifest.coverage?.totals?.actors || 4937} acteurs runtime et ${manifest.coverage?.totals?.districts || 525} quartiers suivis. Une proposition produite reste distincte d’une fidélité ou animation approuvée.`;
  $('checkpoint').textContent = `${manifest.checkpoint} · source ${manifest.sourceCommit?.slice(0, 12)} · originaux et historiques conservés.`;
  $('manifest-link').href = safeUrl(`continuous/checkpoints/${manifest.checkpoint}/production.json`);
}
async function loadCoverage() {
  if (coverage) return;
  $('coverage-count').textContent = 'Chargement du registre global…';
  try { coverage = await json(manifest.coverage.src); $('coverage-download').href = safeUrl(manifest.coverage.src); coverageCards(); }
  catch (e) { $('coverage-count').textContent = e.message; error(e.message); }
}
function coverageCards() {
  if (!coverage) return;
  const q = $('coverage-search').value.trim().toLocaleLowerCase(), kind = $('coverage-kind').value, filter = $('coverage-filter').value;
  const list = coverage.actors.filter(a => (!kind || a.kind === kind) && (!q || `${a.name} ${a.universe} ${a.actorId}`.toLocaleLowerCase().includes(q)) && (filter === 'all' || filter === 'missing' && a.missingRaster || filter === 'candidate' && a.candidateIds?.length || filter === 'refused' && /refus|blocked/i.test(a.status || '')));
  const pages = Math.max(1, Math.ceil(list.length / 30)); coveragePage = Math.max(0, Math.min(coveragePage, pages - 1));
  const body = $('coverage-rows'); body.replaceChildren();
  for (const a of list.slice(coveragePage * 30, (coveragePage + 1) * 30)) {
    const tr = node('tr'), name = node('td'); name.append(node('strong', a.name || a.actorId), node('small', a.universe));
    const status = node('td', a.status || 'Référence à revoir'); if (a.missingRaster) status.append(node('small', 'Raster résolu absent'));
    if (a.candidateIds?.length) status.append(node('small', `${a.candidateIds.length} proposition(s), non approuvée(s)`));
    tr.append(name, node('td', a.kind), status); body.append(tr);
  }
  $('coverage-count').textContent = `${list.length} correspondances sur ${coverage.actors.length} acteurs · ${coverage.districts?.length || 0} quartiers dans le fichier téléchargeable. Les rendus procéduraux existants ne sont pas assimilés à des sprites canoniques.`;
  $('coverage-page').textContent = `${coveragePage + 1} / ${pages}`; $('coverage-prev').disabled = !coveragePage; $('coverage-next').disabled = coveragePage >= pages - 1;
}

$('filters').addEventListener('submit', e => e.preventDefault());
for (const id of ['search', 'lane', 'status']) $(id).addEventListener(id === 'search' ? 'input' : 'change', () => { page = 0; cards(); });
$('previous').onclick = () => { page--; cards(); }; $('next').onclick = () => { page++; cards(); };
$('coverage-panel').addEventListener('toggle', () => { if ($('coverage-panel').open) loadCoverage(); });
for (const id of ['coverage-search', 'coverage-kind', 'coverage-filter']) $(id).addEventListener(id === 'coverage-search' ? 'input' : 'change', () => { coveragePage = 0; coverageCards(); });
$('coverage-prev').onclick = () => { coveragePage--; coverageCards(); }; $('coverage-next').onclick = () => { coveragePage++; coverageCards(); };
$('play').onclick = togglePlay;
$('pause-scene').onclick = () => { if (paused) { paused = false; stopInput(); updatePlayback(); } else suspend(); draw(); };
$('step').onclick = () => { suspend(); const count = contract(benchActor())?.frames.length || 1; frame = (frame + 1) % count; draw(); };
for (const id of ['background', 'body-size', 'guides']) $(id).addEventListener('change', draw);
try { $('old-version').checked = localStorage.getItem('mb-art-review-old-version') === 'true'; } catch { /* Optional display preference. */ }
$('old-version').addEventListener('change', () => { try { localStorage.setItem('mb-art-review-old-version', String($('old-version').checked)); } catch { /* Storage may be denied. */ } $('attempt-version').disabled = $('old-version').checked || $('attempt-version').options.length < 2; suspend(); frame = 0; updatePlayback(); draw(); });
$('expand').onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await $('bench').requestFullscreen(); } catch (e) { $('bench-status').textContent = `Plein écran indisponible : ${e.message}`; } };
canvas.addEventListener('keydown', e => {
  if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) { if ((contract(benchActor())?.frames.length || 0) > 1) togglePlay(); else { paused = !paused; stopInput(); updatePlayback(); } } return; }
  const action = keyActions[e.code]; if (!action) return; e.preventDefault(); if (!e.repeat && !paused) inputs.hold(`key:${e.code}`, action);
});
window.addEventListener('keyup', e => inputs.release(`key:${e.code}`));
canvas.addEventListener('blur', stopInput);
for (const button of document.querySelectorAll('[data-direction]')) {
  button.addEventListener('pointerdown', e => { if (paused) return; e.preventDefault(); button.setPointerCapture?.(e.pointerId); inputs.hold(`pointer:${e.pointerId}`, button.dataset.direction); });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(event, e => inputs.release(`pointer:${e.pointerId}`));
}
window.addEventListener('blur', suspend);
document.addEventListener('visibilitychange', () => { if (document.hidden) suspend(); else clock.reset(); });
window.addEventListener('pagehide', suspend);
async function boot() {
  try { manifest = await json('./continuous-production.json'); rows = manifest.entries || []; renderMetrics(); const requested = rows.find(r => r.id === new URL(location.href).searchParams.get('item')); if (requested) { $('search').value = requested.id; $('status').value = 'all'; } cards(); const first = requested || rows.find(r => r.candidate && r.renderContract); if (first) await select(first); requestAnimationFrame(tick); }
  catch (e) { error(`Chargement impossible : ${e.message}`); $('checkpoint').textContent = 'Le checkpoint ne peut pas être chargé. Aucun résultat de production n’est inventé.'; }
}
boot();
