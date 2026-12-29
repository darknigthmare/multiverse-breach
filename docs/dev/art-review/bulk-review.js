const $ = (selector) => document.querySelector(selector);
const PAGE_SIZE = 12;
const laneNames = { 'missing-characters': 'Sprites aux chemins absents', 'character-repairs': 'Personnages à reprendre', 'stage-repairs': 'Stages à reprendre' };
const statusNames = { generated: 'Généré · revue requise', blocked: 'Génération refusée', 'not-started': 'À produire' };
const classificationNames = { 'verified-missing': 'Absence vérifiée', 'verified-missing-resolved-raster': 'Chemin de sprite absent', placeholder: 'Ressource provisoire', 'reviewed-mismatch': 'Écart constaté', 'reference-needed': 'Référence à compléter' };
const params = new URLSearchParams(location.search);
const state = { data: null, rows: [], page: Math.max(1, Number(params.get('page')) || 1), item: null, background: 'checker', token: 0, opener: null };
const node = (tag, text, className) => { const element = document.createElement(tag); if (text !== undefined) element.textContent = text; if (className) element.className = className; return element; };
const display = (value) => typeof value === 'string' ? value : JSON.stringify(value, null, 2);
const fraction = (value, total) => `${value} / ${total} · ${total ? (100 * value / total).toLocaleString('fr-FR', { maximumFractionDigits: 2 }) : '0'} %`;
const srcUrl = (value) => { const url = new URL(value, location.href); if (url.origin !== location.origin || !url.pathname.startsWith(new URL('.', location.href).pathname)) throw new Error('Chemin hors de l’atelier'); return url.href; };
const counts = (entries) => ({ planned: entries.length, generated: entries.filter((row) => row.generation.status === 'generated').length, blocked: entries.filter((row) => row.generation.status === 'blocked').length, technical: entries.filter((row) => row.technical?.passed === true).length, visualFailures: entries.filter((row) => String(row.review?.visualFit || '').startsWith('failed')).length, visualReviewed: entries.filter((row) => row.generation.status === 'generated' && row.review?.status === 'reviewed-with-limits').length, approved: entries.filter((row) => row.canonicalFidelityApproved === true).length, integrated: entries.filter((row) => row.runtimeIntegrated === true).length });
const imageCache = new Map();
function loadImage(src) {
  if (!imageCache.has(src)) imageCache.set(src, new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error(`Image indisponible : ${src}`)); image.src = srcUrl(src); }));
  return imageCache.get(src);
}
function setUrl() {
  const query = new URLSearchParams();
  for (const [key, selector] of [['q', '#search'], ['batch', '#batch'], ['lane', '#lane'], ['universe', '#universe'], ['status', '#status']]) if ($(selector).value) query.set(key, $(selector).value);
  if (!$('#batch').value) query.set('batch', 'all');
  if (state.page > 1) query.set('page', state.page);
  if (state.item) query.set('item', state.item.id);
  history.replaceState(null, '', `${location.pathname}${query.size ? `?${query}` : ''}`);
}
function options(selector, values, names = {}) {
  for (const value of [...new Set(values)].sort((a, b) => a.localeCompare(b, 'fr'))) { const option = node('option', names[value] || value); option.value = value; $(selector).append(option); }
}
function scopedEntries() { return state.data.entries.filter((row) => !$('#batch').value || row.batch === $('#batch').value); }
function renderCounts() {
  const selected = scopedEntries(); const totals = counts(selected);
  const batch = state.data.batches.find((value) => value.id === $('#batch').value);
  const calls = selected.reduce((sum, row) => sum + Number(row.generation.attempts || 0), 0);
  const outputs = new Set(selected.flatMap((row) => [row.candidate, ...(row.attempts || [])]).filter((asset) => asset?.sha256).map((asset) => asset.sha256)).size;
  const refusals = selected.reduce((sum, row) => sum + (row.generationEvents?.length ? row.generationEvents.filter((event) => (event.generation || event).status === 'blocked').length : Number(row.generation.status === 'blocked')), 0);
  $('#production-scope').textContent = `${batch ? batch.title : 'Cumul de toutes les vagues'} · ${selected.length} cibles, ${calls} appels consignés, ${outputs} PNG conservés, ${refusals} refus d’appel (corrections comprises). Les autres filtres ne changent pas ces dénominateurs.`;
  const reportBatch = batch || state.data.batches.at(-1);
  $('#batch-report').href = `./${reportBatch.report}`; $('#batch-report').textContent = `Bilan et limites · ${reportBatch.title}`;
  $('#batch-bible').href = `./${reportBatch.bible}`;
  $('#totals').replaceChildren(...[['generated', 'Propositions actuelles'], ['technical', 'Fichiers contrôlés'], ['blocked', 'Cibles avec génération refusée'], ['visualFailures', 'Propositions rejetées visuellement'], ['approved', 'Fidélités approuvées'], ['integrated', 'Intégrations au jeu']].map(([key, title]) => {
    const metric = node('div', undefined, 'metric'); metric.dataset.metric = key; metric.append(node('strong', totals[key]), node('span', title), node('small', fraction(totals[key], totals.planned))); return metric;
  }));
  const selectedLanes = state.data.lanes.filter((lane) => !$('#batch').value || lane.batch === $('#batch').value);
  $('#lanes').replaceChildren(...[...new Set(selectedLanes.map((lane) => lane.id))].map((id) => {
    const lane = selectedLanes.find((value) => value.id === id);
    const rows = selected.filter((row) => row.lane === lane.id); const total = counts(rows); const card = node('article', undefined, 'lane'); card.dataset.lane = lane.id;
    const progress = document.createElement('progress'); progress.max = total.planned || 1; progress.value = total.generated; progress.setAttribute('aria-label', `Production ${laneNames[lane.id] || lane.id}`);
    card.append(node('h3', laneNames[lane.id] || lane.id), node('p', `Produits : ${fraction(total.generated, total.planned)}`), progress, node('p', `Fichiers contrôlés : ${fraction(total.technical, total.planned)} · Refus : ${total.blocked}`), node('p', `Revues visuelles consignées : ${fraction(total.visualReviewed, total.generated)} des images produites`), node('p', `Rejets visuels explicites : ${total.visualFailures}`), node('p', `Fidélité approuvée : ${fraction(total.approved, total.planned)} · Intégrés : ${total.integrated}`)); return card;
  }));
  $('#audit').replaceChildren(...selectedLanes.map((lane) => { const section = node('section'); section.append(node('h3', `${lane.batch} / ${laneNames[lane.id] || lane.id}`), node('p', lane.scope), node('pre', display(lane.audit))); return section; }));
  for (const audit of state.data.globalAudits || []) if (!$('#batch').value || audit.batch === $('#batch').value) { const paragraph = node('p'); const link = node('a', `Télécharger ${audit.title} · ${audit.batch} ↓`); link.href = srcUrl(audit.src); link.download = audit.src.split('/').pop(); paragraph.append(link); $('#audit').append(paragraph); }
  renderRetries();
}
function filterRows() {
  const query = $('#search').value.trim().toLocaleLowerCase('fr');
  state.rows = scopedEntries().filter((row) => {
    const status = $('#status').value;
    return (!$('#lane').value || row.lane === $('#lane').value) && (!$('#universe').value || row.universe === $('#universe').value) && (!query || [row.title, row.actorId, row.stageId, row.id, row.universe, row.continuity, row.classification].join(' ').toLocaleLowerCase('fr').includes(query)) && (!status || (status === 'comparison' ? !!row.old : status === 'retry' ? !!row.retryOf : status === 'approved' ? row.canonicalFidelityApproved === true : row.generation.status === status));
  });
  state.page = Math.min(state.page, Math.max(1, Math.ceil(state.rows.length / PAGE_SIZE)));
}
function renderCards() {
  filterRows(); const start = (state.page - 1) * PAGE_SIZE;
  $('#cards').replaceChildren(...state.rows.slice(start, start + PAGE_SIZE).map((row) => {
    const card = node('article', undefined, 'card'); card.dataset.id = row.id; card.dataset.lane = row.lane; card.dataset.batch = row.batch;
    const button = node('button', undefined, 'card-open'); button.type = 'button'; button.setAttribute('aria-label', `Comparer ${row.title}`);
    const thumb = node('div', undefined, `thumb ${row.category === 'sprite' ? 'sprite' : 'scene'}`);
    if (row.candidate?.src) { const image = document.createElement('img'); image.src = srcUrl(row.candidate.src); image.alt = `Proposition : ${row.title}`; image.loading = 'lazy'; image.decoding = 'async'; thumb.append(image); }
    else thumb.append(node('span', row.generation.status === 'blocked' ? 'Génération refusée\nAnciennes ressources conservées' : 'Proposition à produire', 'placeholder'));
    const failed = String(row.review?.visualFit || '').startsWith('failed');
    thumb.append(node('span', failed ? 'Écart visuel · à revoir' : statusNames[row.generation.status] || row.generation.status, 'badge'));
    const copy = node('div', undefined, 'card-copy'); copy.append(node('p', row.universe, 'eyebrow'), node('h3', row.title), node('p', row.continuity));
    const foot = node('div', undefined, 'card-foot'); foot.append(node('span', classificationNames[row.classification] || row.classification), node('span', 'Comparer ↗')); copy.append(foot); button.append(thumb, copy); card.append(button);
    button.addEventListener('click', () => { state.opener = button; void openReview(row.id); }); return card;
  }));
  $('#results').textContent = `${state.rows.length} proposition${state.rows.length > 1 ? 's' : ''} / ${scopedEntries().length} dans la sélection`;
  $('#empty').hidden = state.rows.length > 0;
  $('#page-number').textContent = `Page ${state.page} / ${Math.max(1, Math.ceil(state.rows.length / PAGE_SIZE))}`;
  $('#previous').disabled = state.page <= 1; $('#next').disabled = state.page * PAGE_SIZE >= state.rows.length; setUrl();
}
function imageBounds(image, region) {
  const canvas = document.createElement('canvas'); canvas.width = region.width; canvas.height = region.height;
  const context = canvas.getContext('2d', { willReadFrequently: true }); context.drawImage(image, region.x, region.y, region.width, region.height, 0, 0, region.width, region.height);
  const bytes = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let left = canvas.width, right = -1, top = canvas.height, bottom = -1;
  for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) if (bytes[(y * canvas.width + x) * 4 + 3] > 16) { left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y); }
  return right < left ? { x: 0, y: 0, width: canvas.width, height: canvas.height } : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}
function regionFor(asset, old, frameOnly = false) {
  const layout = old && asset.layout;
  const columns = Number(layout?.columns || 1), rows = Number(layout?.rows || 1);
  const frame = old ? Number($('#frame').value || 0) : 0;
  if (!layout || ($('#full-atlas').checked && !frameOnly)) return { x: 0, y: 0, width: asset.width, height: asset.height };
  const width = asset.width / columns, height = asset.height / rows;
  return { x: (frame % columns) * width, y: Math.floor(frame / columns) * height, width, height };
}
async function visual(asset, label, old, sprite, token) {
  const figure = node('figure'); const surface = node('div', undefined, 'surface'); const caption = node('figcaption', label);
  figure.append(surface, caption);
  if (!asset?.src) { surface.append(node('p', old ? 'Aucune ancienne ressource attribuée à cet acteur.' : state.item?.generation.status === 'blocked' ? 'Génération refusée. Aucun remplacement créé.' : 'Aucune proposition produite.', 'placeholder')); return figure; }
  caption.append(node('small', `${asset.width} × ${asset.height} · SHA-256 ${asset.sha256}`));
  try {
    const image = await loadImage(asset.src); if (token !== state.token) return figure;
    const region = regionFor(asset, old); const canvas = document.createElement('canvas'); canvas.width = Math.round(region.width); canvas.height = Math.round(region.height);
    canvas.getContext('2d').drawImage(image, region.x, region.y, region.width, region.height, 0, 0, canvas.width, canvas.height); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', label); surface.append(canvas);
    if (sprite) {
      const scaleRegion = regionFor(asset, old, true);
      const bounds = imageBounds(image, scaleRegion); const scale = 72 / bounds.height; const small = document.createElement('canvas'); small.width = 150; small.height = 110;
      const context = small.getContext('2d'); context.imageSmoothingEnabled = false;
      context.drawImage(image, scaleRegion.x, scaleRegion.y, scaleRegion.width, scaleRegion.height, 75 - (bounds.x + bounds.width / 2) * scale, 94 - (bounds.y + bounds.height) * scale, scaleRegion.width * scale, scaleRegion.height * scale);
      small.setAttribute('role', 'img'); small.setAttribute('aria-label', `${label}, silhouette de 72 pixels`); const stage = node('div', undefined, 'scale-preview'); stage.append(small, node('p', label)); $('#scales').append(stage);
    }
  } catch (error) { surface.append(node('p', error.message, 'placeholder')); }
  return figure;
}
async function renderComparison() {
  const token = ++state.token; const row = state.item; $('#scales').replaceChildren(); $('#comparison').replaceChildren(); $('#scale-section').hidden = row.category !== 'sprite';
  // Sequential rendering retains the same before/after order in the 72 px previews.
  const old = await visual(row.old, 'Ancienne ressource', true, row.category === 'sprite', token);
  const candidate = await visual(row.candidate, 'Nouvelle proposition', false, row.category === 'sprite', token);
  if (token === state.token) $('#comparison').replaceChildren(old, candidate);
}
function download(asset, label, container = $('#downloads')) {
  if (!asset?.src) return;
  const link = node('a', label); link.href = srcUrl(asset.src); link.download = asset.src.split('/').pop(); container.append(link);
}
async function openReview(id) {
  const row = state.data.entries.find((entry) => entry.id === id); if (!row) return;
  state.item = row; setUrl(); $('#review-title').textContent = row.title; $('#review-universe').textContent = `${row.batch} / ${row.universe} / ${laneNames[row.lane] || row.lane}`; $('#continuity').textContent = row.continuity;
  $('#retry-links').replaceChildren();
  const previous = row.retryOf && state.data.entries.find((item) => item.id === row.retryOf.entryId);
  const following = state.data.entries.filter((item) => item.retryOf?.entryId === row.id);
  for (const [item, label] of [...(previous ? [[previous, 'Voir l’essai précédent conservé']] : []), ...following.map((item) => [item, 'Voir la nouvelle proposition'])]) {
    const link = node('a', `${label} · ${item.batch} ↗`); link.href = `./bulk-review.html?item=${encodeURIComponent(item.id)}`; $('#retry-links').append(link, document.createTextNode(' '));
  }
  $('#evidence').replaceChildren(...(row.evidence || []).map((text) => node('li', display(text))));
  $('#notes').replaceChildren(...(row.review?.notes || []).map((text) => node('li', display(text))));
  $('#approval').textContent = `${String(row.review?.visualFit || '').startsWith('failed') ? 'Écart visuel constaté : cette proposition n’est pas retenue. ' : ''}Fidélité canonique approuvée : ${row.canonicalFidelityApproved === true ? 'oui' : 'non'}. Intégration dans le jeu : ${row.runtimeIntegrated === true ? 'oui' : 'non'}. ${row.generation.status === 'blocked' ? `Refus : ${row.generation.reason || 'voir le journal de génération'}` : ''}`;
  const { prompt, ...generation } = row.generation; $('#generation').textContent = JSON.stringify({ ...generation, events: row.generationEvents, sourceCommit: row.sourceCommit || state.data.sourceCommit, actorId: row.actorId, stageId: row.stageId, classification: row.classification }, null, 2);
  $('#prompt').textContent = typeof prompt === 'string' ? prompt : display(prompt || 'Aucune consigne enregistrée.'); $('#technical').textContent = display(row.technical || {});
  $('#downloads').replaceChildren(); download(row.old, 'Ancien fichier original ↓'); download(row.candidate, 'PNG généré original ↓');
  $('#attempts-section').hidden = !row.attempts?.length;
  $('#attempts').replaceChildren(...(row.attempts || []).map((attempt) => { const figure = node('figure'); const image = document.createElement('img'); image.src = srcUrl(attempt.src); image.alt = attempt.title || 'Essai précédent'; image.loading = 'lazy'; const caption = node('figcaption', display(attempt.notes || attempt.reason || 'Essai conservé sans remplacement du fichier original.')); download(attempt, 'Télécharger cet essai ↓', caption); figure.append(image, caption); return figure; }));
  $('#references').replaceChildren(...(row.references || []).map((ref) => {
    const figure = node('figure');
    if (ref.src) { const link = document.createElement('a'); link.href = srcUrl(ref.src); link.target = '_blank'; link.rel = 'noopener noreferrer'; const image = document.createElement('img'); image.src = srcUrl(ref.src); image.alt = ref.scope || 'Référence'; image.loading = 'lazy'; link.append(image); figure.append(link); }
    const caption = node('figcaption', ref.scope || 'Référence'); if (ref.url) { try { const url = new URL(ref.url); if (['https:', 'http:'].includes(url.protocol)) { const link = node('a', ' Ouvrir la source ↗'); link.href = url.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; caption.append(link); } } catch { /* Invalid external URL stays visible in the registry. */ } }
    caption.append(node('p', `SHA-256 : ${ref.sha256 || 'pas de fichier local'}`)); figure.append(caption); return figure;
  }));
  const layout = row.old?.layout; const frameCount = Math.max(1, Number(layout?.frames || (layout?.columns || 1) * (layout?.rows || 1)));
  $('#frame').replaceChildren(...Array.from({ length: frameCount }, (_, index) => { const option = node('option', `Pose ${index}`); option.value = index; return option; }));
  $('#full-atlas').checked = false; $('#full-atlas').parentElement.hidden = !layout || frameCount <= 1; $('#frame-label').hidden = !layout || frameCount <= 1;
  const index = state.rows.indexOf(row); $('#previous-item').disabled = index <= 0; $('#next-item').disabled = index < 0 || index >= state.rows.length - 1; $('#item-number').textContent = index >= 0 ? `${index + 1} / ${state.rows.length}` : 'Lien direct';
  if (!$('#review').open) { $('#review').showModal(); $('#close').focus(); }
  await renderComparison();
}
function closeReview() { $('#review').close(); }
$('#review').addEventListener('close', () => { state.item = null; ++state.token; setUrl(); if (state.opener?.isConnected) state.opener.focus(); });
$('#close').addEventListener('click', closeReview);
for (const selector of ['#frame', '#full-atlas']) $(selector).addEventListener('change', () => { void renderComparison(); });
for (const button of document.querySelectorAll('[data-background] button,button[data-background]')) if (button.dataset.background) button.addEventListener('click', () => {
  state.background = button.dataset.background; $('#comparison').dataset.background = state.background; $('#scales').dataset.background = state.background;
  for (const other of document.querySelectorAll('button[data-background]')) other.setAttribute('aria-pressed', String(other === button));
});
for (const [selector, delta] of [['#previous-item', -1], ['#next-item', 1]]) $(selector).addEventListener('click', () => { const index = state.rows.indexOf(state.item); const row = state.rows[index + delta]; if (row) { $('#review').scrollTop = 0; void openReview(row.id); } });
$('#filters').addEventListener('submit', (event) => event.preventDefault());
for (const selector of ['#search', '#lane', '#universe', '#status']) $(selector).addEventListener(selector === '#search' ? 'input' : 'change', () => { state.page = 1; renderCards(); });
$('#reset').addEventListener('click', () => { HTMLFormElement.prototype.reset.call($('#filters')); $('#batch').value = state.data.defaultBatch; state.page = 1; renderCounts(); renderCards(); renderRoster(); });
$('#batch').addEventListener('change', () => { state.page = 1; renderCounts(); renderCards(); renderRoster(); });
for (const [selector, delta] of [['#previous', -1], ['#next', 1]]) $(selector).addEventListener('click', () => { state.page += delta; renderCards(); });
$('#reload').addEventListener('click', () => location.reload());
const rosterState = { data: null, page: 1, loading: false };
function rosterCandidates(row) { return (row.candidates || []).filter((candidate) => !$('#batch').value || candidate.batch === $('#batch').value); }
function renderRoster() {
  if (!rosterState.data) return;
  const query = $('#roster-search').value.trim().toLocaleLowerCase('fr'); const issue = $('#roster-issue').value;
  const rows = rosterState.data.entries.filter((row) => (!query || [row.name, row.actorId, row.universe, row.continuity].join(' ').toLocaleLowerCase('fr').includes(query)) && (issue === 'all' || (issue === 'missing' ? row.missingPaths.length > 0 : issue === 'quarantined' ? row.quarantinedPaths.length > 0 : rosterCandidates(row).length > 0)));
  rosterState.page = Math.min(rosterState.page, Math.max(1, Math.ceil(rows.length / 25)));
  $('#roster-results').textContent = `${rows.length} acteurs / ${rosterState.data.totals.actors}. Source ${rosterState.data.sourceCommit.slice(0, 12)}. Aucune certification visuelle globale.`;
  $('#roster-rows').replaceChildren(...rows.slice((rosterState.page - 1) * 25, rosterState.page * 25).map((row) => {
    const tr = node('tr'); const identity = node('td'); identity.append(node('strong', display(row.name)), node('small', `${row.universe} · ${row.kind}`), node('small', row.continuity || 'Continuité à préciser'));
    const status = node('td', row.missingPaths.length ? 'Chemin résolu absent' : row.quarantinedPaths.length ? 'En quarantaine' : 'Pas d’absence détectée par cet audit');
    for (const path of [...row.missingPaths, ...row.quarantinedPaths]) status.append(node('small', path));
    const batch = node('td');
    const candidates = rosterCandidates(row);
    for (const candidate of candidates) { const paragraph = node('p'); const link = node('a', `${candidate.batch} · ${statusNames[candidate.status] || candidate.status}`); link.href = `./bulk-review.html?batch=${encodeURIComponent(candidate.batch)}&item=${encodeURIComponent(candidate.id)}`; link.addEventListener('click', (event) => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button === 0) { event.preventDefault(); state.opener = link; void openReview(candidate.id); } }); paragraph.append(link); batch.append(paragraph); }
    if (!candidates.length) batch.textContent = 'Hors de la sélection courante'; tr.append(identity, status, batch); return tr;
  }));
  $('#roster-page').textContent = `Page ${rosterState.page} / ${Math.max(1, Math.ceil(rows.length / 25))}`; $('#roster-previous').disabled = rosterState.page <= 1; $('#roster-next').disabled = rosterState.page * 25 >= rows.length;
}
$('#roster-panel').addEventListener('toggle', async () => {
  if (!$('#roster-panel').open || rosterState.data || rosterState.loading) return;
  rosterState.loading = true; $('#roster-results').textContent = 'Chargement des acteurs…';
  try { const response = await fetch('./bulk-backlog.json'); if (!response.ok) throw new Error('Registre indisponible'); rosterState.data = await response.json(); renderRoster(); }
  catch { $('#roster-results').textContent = 'Impossible de charger le registre. Refermer puis ouvrir ce panneau pour réessayer.'; }
  finally { rosterState.loading = false; }
});
for (const selector of ['#roster-search', '#roster-issue']) $(selector).addEventListener(selector === '#roster-search' ? 'input' : 'change', () => { rosterState.page = 1; renderRoster(); });
for (const [selector, delta] of [['#roster-previous', -1], ['#roster-next', 1]]) $(selector).addEventListener('click', () => { rosterState.page += delta; renderRoster(); });
const retryState = { data: null, page: 1, loading: false };
function renderRetries() {
  if (!retryState.data) return;
  const batch = $('#batch').value;
  const scoped = retryState.data.entries.filter((row) => !batch || row.batch === batch || row.retries.some((item) => item.batch === batch) || (row.referenceDeferral && retryState.data.batch === batch));
  const category = $('#retry-category').value;
  const rows = scoped.filter((row) => category === 'all' || row.category === category);
  retryState.page = Math.min(retryState.page, Math.max(1, Math.ceil(rows.length / 25)));
  const current = rows.flatMap((row) => row.retries).filter((item) => !batch || item.batch === batch);
  const progress = current.length ? `${current.filter((item) => item.status === 'generated').length}/${current.length} reprises liées avec une nouvelle proposition.` : 'Aucune nouvelle proposition liée à ces dossiers.';
  $('#retry-summary').textContent = `${rows.length} dossiers pour cette cause · ${progress} Chaque proposition attend sa revue ; aucun défaut n’est déclaré résolu par sa seule production.`;
  $('#retry-rows').replaceChildren(...rows.slice((retryState.page - 1) * 25, retryState.page * 25).map((row) => {
    const tr = node('tr'); tr.dataset.id = row.entryId;
    const identity = node('td'); const original = node('a', `${row.title} · ${row.batch}`); original.href = `./bulk-review.html?item=${encodeURIComponent(row.entryId)}`; identity.append(original, node('small', row.reason));
    const action = node('td', row.category === 'provider-refused' || row.closedByLaterRefusal?.length ? 'Refus conservé · aucune relance de cette identité' : row.category === 'technical-rendering-issue' ? 'Mesure d’alpha avant importation · aucun verdict d’identité' : row.retries.length ? 'Nouvel essai lié · revue requise' : 'Références à compléter avant reprise');
    if (row.referenceDeferral) action.append(node('small', 'Source détaillée encore non qualifiée · voir le suivi téléchargeable.'));
    for (const event of row.refusedEvents) { const generation = event.generation || event; if (generation.requestId) action.append(node('small', `Reçu : ${generation.requestId}`)); }
    const proposals = node('td');
    for (const item of row.retries) { const paragraph = node('p'); const link = node('a', `${item.batch} · ${statusNames[item.status] || item.status} ↗`); link.href = `./bulk-review.html?item=${encodeURIComponent(item.entryId)}`; paragraph.append(link); proposals.append(paragraph); }
    if (!row.retries.length) proposals.textContent = 'Aucun nouvel essai lié';
    tr.append(identity, action, proposals); return tr;
  }));
  $('#retry-page').textContent = `Page ${retryState.page} / ${Math.max(1, Math.ceil(rows.length / 25))}`;
  $('#retry-previous').disabled = retryState.page <= 1; $('#retry-next').disabled = retryState.page * 25 >= rows.length;
}
$('#retry-panel').addEventListener('toggle', async () => {
  if (!$('#retry-panel').open || retryState.data || retryState.loading) return;
  retryState.loading = true;
  try { const response = await fetch(srcUrl(state.data.retryAudit.src)); if (!response.ok) throw new Error('Suivi indisponible'); retryState.data = await response.json(); $('#retry-download').href = srcUrl(state.data.retryAudit.src); renderRetries(); }
  catch { $('#retry-summary').textContent = 'Impossible de charger le suivi. Refermer puis ouvrir ce panneau pour réessayer.'; }
  finally { retryState.loading = false; }
});
$('#retry-category').addEventListener('change', () => { retryState.page = 1; renderRetries(); });
for (const [selector, delta] of [['#retry-previous', -1], ['#retry-next', 1]]) $(selector).addEventListener('click', () => { retryState.page += delta; renderRetries(); });
try {
  const response = await fetch('./bulk-production.json'); if (!response.ok) throw new Error('Registre introuvable'); state.data = await response.json();
  options('#batch', state.data.batches.map((batch) => batch.id), Object.fromEntries(state.data.batches.map((batch) => [batch.id, batch.title])));
  const linked = state.data.entries.find((row) => row.id === params.get('item'));
  const requestedBatch = params.get('batch');
  $('#batch').value = requestedBatch === 'all' ? '' : state.data.batches.some((batch) => batch.id === requestedBatch) ? requestedBatch : linked?.batch || state.data.defaultBatch;
  options('#lane', state.data.lanes.map((lane) => lane.id), laneNames); options('#universe', state.data.entries.map((row) => row.universe));
  for (const [key, selector] of [['q', '#search'], ['lane', '#lane'], ['universe', '#universe'], ['status', '#status']]) if (params.get(key)) $(selector).value = params.get(key);
  renderCounts(); renderCards(); if (params.get('item')) await openReview(params.get('item'));
} catch (error) { $('#error').hidden = false; $('#results').textContent = error.message; }
