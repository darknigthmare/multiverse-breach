const PAGE_SIZE = 12
const $ = (selector) => document.querySelector(selector)
const categories = { illustration: 'Illustration', sprite: 'Sprite', decor: 'Décor', prop: 'Objet', booster: 'Booster', kart: 'Kart', texture: 'Texture', other: 'Autre' }
const labels = { generated: 'Généré · à revoir', queued: 'À produire', blocked: 'Génération refusée' }
const normalize = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr')
const number = (value) => new Intl.NumberFormat('fr-FR').format(value)
const params = new URLSearchParams(location.search)
const state = { q: params.get('q') || '', batch: params.get('batch') || '', universe: params.get('universe') || '', category: params.get('category') || '', status: params.get('status') || '', page: Math.max(1, Number(params.get('page')) || 1), mode: params.get('mode') === 'wipe' ? 'wipe' : 'side', native: params.get('native') === '1', background: ['checker', 'white', 'dark'].includes(params.get('bg')) ? params.get('bg') : 'checker', oldFrame: Math.max(0, Math.floor(Number(params.get('pose')) || 0)), oldFull: params.get('atlas') === 'full', wipe: params.has('wipe') && Number.isFinite(Number(params.get('wipe'))) ? Math.max(0, Math.min(100, Number(params.get('wipe')))) : 50 }
let catalogue = null
let entries = []
let filtered = []
let current = null
let returnFocus = null
let searchTimer

function node(tag, className, text) {
  const element = document.createElement(tag)
  if (className) element.className = className
  if (text !== undefined) element.textContent = text
  return element
}
function validPath(value) {
  if (typeof value !== 'string' || !value.trim() || /^(?:javascript|data|blob):/i.test(value)) return null
  try {
    const url = new URL(value, location.href)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch { return null }
}
function universeName(entry) { return typeof entry.universe === 'object' ? entry.universe.name || entry.universe.id || 'Univers' : entry.universe || 'Univers' }
function batchId(entry) { return String(entry.batch?.id ?? entry.batchId ?? entry.batch ?? 1) }
function batchLabel(id) {
  const declared = Array.isArray(catalogue?.batches) ? catalogue.batches.find((batch) => String(batch.id) === String(id)) : null
  return declared?.label || `Vague ${id}`
}
function fraction(count, total) {
  const percent = total ? new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(count / total * 100) : '0'
  return `${number(count)} / ${number(total)} · ${percent} %`
}
function renderReports() {
  const batches = Array.isArray(catalogue?.batches) ? catalogue.batches.filter((batch) => batch.review?.markdown && batch.review?.json && batch.review?.capture) : []
  const selected = state.batch ? batches.find((batch) => String(batch.id) === state.batch) : batches.at(-1)
  const review = selected?.review || { markdown: './visual-review.md', json: './visual-review.json', capture: './review-captures/scales.png' }
  const label = selected?.label || 'Vague 1'
  $('#visual-report-title').textContent = `LES OBSERVATIONS VISUELLES / ${label.toLocaleUpperCase('fr')}`
  for (const [id, source] of [['visual-report-markdown', review.markdown], ['visual-report-json', review.json], ['visual-report-capture-link', review.capture]]) {
    const url = validPath(source)
    if (url) $(`#${id}`).href = url
  }
  const capture = validPath(review.capture)
  if (capture && new URL(capture).origin === location.origin && $('#visual-report-capture').src !== capture) $('#visual-report-capture').src = capture
  $('#visual-report-caption').textContent = `${label} · aperçu des échelles · capture de contrôle`
  $('#report-archive-links').replaceChildren(...batches.filter((batch) => String(batch.id) !== String(selected?.id)).map((batch) => {
    const a = node('a', 'text-link', `Rapport ${batch.label || batchLabel(batch.id)} →`)
    const url = validPath(batch.review.markdown)
    if (url) a.href = url
    return a
  }))
}
function approved(entry) { return entry.fidelityApproved === true || entry.canonicalApproved === true || entry.canonicalFidelityApproved === true }
function generated(entry) { return entry.status === 'generated' && Boolean(entry.candidate?.src) }
function checked(entry) { return generated(entry) && Array.isArray(entry.checks) && entry.checks.length > 0 && entry.checks.every((check) => check.passed === true) }
function blocked(entry) { return entry.status === 'blocked' || entry.generation?.status === 'blocked' }
function statusLabel(entry) { return approved(entry) ? 'Fidélité approuvée' : blocked(entry) ? labels.blocked : labels[entry.status] || 'À revoir' }
function categoryName(entry) { return categories[entry.category] || entry.category || 'Visuel' }
function image(source, title, lazy = true) {
  const path = validPath(source?.src)
  if (!path) return placeholder('À produire', 'La consigne et les références sont disponibles dans la fiche.')
  const img = node('img')
  img.src = path
  img.alt = title
  img.loading = lazy ? 'lazy' : 'eager'
  img.decoding = 'async'
  if (source.width > 0) img.width = source.width
  if (source.height > 0) img.height = source.height
  img.addEventListener('error', () => img.replaceWith(placeholder('Aperçu indisponible', 'Le chemin du fichier reste indiqué dans la fiche.')), { once: true })
  return img
}
function placeholder(title, detail) {
  const box = node('div', 'placeholder')
  const mark = node('span', '', '→')
  mark.setAttribute('aria-hidden', 'true')
  box.append(mark, node('span', '', title))
  if (detail) box.append(node('small', '', detail))
  return box
}
function updateURL() {
  const url = new URL(location.href)
  for (const [key, value] of Object.entries({ q: state.q, batch: state.batch, universe: state.universe, category: state.category, status: state.status, page: state.page > 1 ? state.page : '', asset: current?.id || '', mode: current && state.mode !== 'side' ? state.mode : '', bg: current && state.background !== 'checker' ? state.background : '', pose: current && oldPoseAvailable() && state.oldFrame > 0 ? state.oldFrame : '', atlas: current && oldPoseAvailable() && state.oldFull ? 'full' : '', native: current && state.native ? '1' : '', wipe: current && state.wipe !== 50 ? state.wipe : '' })) {
    if (value !== '' && value !== null && value !== undefined) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  history.replaceState(null, '', url)
}
function option(select, value, label) {
  const el = node('option', '', label)
  el.value = value
  select.append(el)
}
function makeCard(entry, index) {
  const card = node('article', 'asset-card')
  card.dataset.category = entry.category
  card.dataset.batch = batchId(entry)
  const open = node('button', 'asset-open')
  open.type = 'button'
  open.setAttribute('aria-label', `Examiner ${entry.title} · ${universeName(entry)}`)
  const candidate = generated(entry) ? entry.candidate : entry.old?.src ? entry.old : entry.reference
  open.append(candidate?.src ? image(candidate, entry.title, index > 2) : placeholder('À produire', categoryName(entry)))
  open.append(node('span', `image-label${generated(entry) ? '' : ' queued'}`, generated(entry) ? 'NOUVELLE PROPOSITION' : entry.old?.src ? 'VERSION EXISTANTE' : 'EN ATTENTE'))
  const arrow = node('span', 'open-arrow', '→')
  arrow.setAttribute('aria-hidden', 'true')
  open.append(arrow)
  open.addEventListener('click', () => openReview(entry))
  const body = node('div', 'asset-body')
  const meta = node('div', 'asset-meta')
  meta.append(node('span', '', universeName(entry)), node('span', '', categoryName(entry)))
  const heading = node('h3')
  const title = node('button', '', entry.title)
  title.type = 'button'
  title.addEventListener('click', () => openReview(entry))
  heading.append(title)
  body.append(meta, node('p', 'asset-wave', batchLabel(batchId(entry))), heading, node('p', 'asset-continuity', entry.continuity || 'Continuité à préciser'))
  const bottom = node('div', 'asset-bottom')
  bottom.append(node('span', '', statusLabel(entry)), node('span', entry.old?.src && generated(entry) ? 'comparison-flag' : '', entry.old?.src && generated(entry) ? 'Ancien / nouveau →' : 'Ouvrir la fiche →'))
  body.append(bottom)
  card.append(open, body)
  return card
}
function render() {
  const query = normalize(state.q)
  renderReports()
  const batchEntries = state.batch ? entries.filter((entry) => batchId(entry) === state.batch) : entries
  $('#batch-title').textContent = state.batch ? batchLabel(state.batch) : 'Toutes les vagues'
  $('#batch-scope').textContent = `${number(batchEntries.length)} propositions dans ce périmètre de l’atelier.`
  $('#batch-generated').textContent = fraction(batchEntries.filter(generated).length, batchEntries.length)
  $('#batch-technical').textContent = fraction(batchEntries.filter(checked).length, batchEntries.length)
  $('#batch-approved').textContent = fraction(batchEntries.filter(approved).length, batchEntries.length)
  $('#batch-pending').textContent = fraction(batchEntries.filter((entry) => !generated(entry)).length, batchEntries.length)
  filtered = entries.filter((entry) => {
    const fields = [entry.title, universeName(entry), entry.category, categoryName(entry), entry.continuity, entry.brief, ...(entry.notes || [])]
    return (!query || normalize(fields.join(' ')).includes(query))
      && (!state.batch || batchId(entry) === state.batch)
      && (!state.universe || universeName(entry) === state.universe)
      && (!state.category || entry.category === state.category)
      && (!state.status || (state.status === 'comparison' ? entry.old?.src && generated(entry) : state.status === 'approved' ? approved(entry) : state.status === 'blocked' ? blocked(entry) : state.status === 'queued' ? entry.status === 'queued' && !blocked(entry) : entry.status === state.status))
  })
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  state.page = Math.min(state.page, pages)
  const start = (state.page - 1) * PAGE_SIZE
  $('#gallery').replaceChildren(...filtered.slice(start, start + PAGE_SIZE).map((entry, index) => makeCard(entry, index)))
  $('#results').textContent = `${number(filtered.length)} ${filtered.length > 1 ? 'ressources' : 'ressource'} · ${number(filtered.filter(generated).length)} ${filtered.filter(generated).length > 1 ? 'générées' : 'générée'}`
  $('#empty').hidden = filtered.length !== 0
  $('#previous-page').disabled = state.page <= 1
  $('#next-page').disabled = state.page >= pages
  $('#page-number').textContent = `Page ${number(state.page)} / ${number(pages)}`
  updateURL()
}
function setFilters() {
  for (const [id, key] of [['search', 'q'], ['batch', 'batch'], ['universe', 'universe'], ['category', 'category'], ['status', 'status']]) $( `#${id}`).value = state[key]
}
function dimensions(source) {
  return source?.width && source?.height ? `${number(source.width)} × ${number(source.height)} px` : ''
}
function oldPoseAvailable() { return current?.category === 'sprite' && current.old?.src && current.oldLayout?.columns > 0 && current.oldLayout?.rows > 0 }
function atlasFrame(native = false) {
  const source = current.old
  const layout = current.oldLayout
  const width = source.width / layout.columns
  const height = source.height / layout.rows
  const column = state.oldFrame % layout.columns
  const row = Math.floor(state.oldFrame / layout.columns)
  const container = node('div', 'atlas-container')
  const frame = node('div', `atlas-cell${native ? ' native-pose' : ''}`)
  frame.style.setProperty('--cell-aspect', String(width / height))
  frame.style.setProperty('--cell-width', `${width}px`)
  frame.style.setProperty('--cell-height', `${height}px`)
  frame.setAttribute('role', 'img')
  frame.setAttribute('aria-label', `${current.title} · pose ${state.oldFrame + 1} de l’ancien atlas`)
  const img = image(source, '', false)
  img.setAttribute('aria-hidden', 'true')
  Object.assign(img.style, { width: `${layout.columns * 100}%`, height: `${layout.rows * 100}%`, left: `${-column * 100}%`, top: `${-row * 100}%` })
  frame.append(img)
  container.append(frame)
  return container
}
function pane(source, label, title, old = false) {
  const figure = node('figure', 'image-pane')
  const caption = node('figcaption')
  const pose = old && oldPoseAvailable() && !state.oldFull
  const frameCount = current?.oldLayout?.frames || current?.oldLayout?.columns * current?.oldLayout?.rows
  caption.append(node('strong', '', pose ? `Pose ${state.oldFrame + 1} / ${frameCount} · atlas conservé` : label), node('span', '', pose ? `${number(source.width / current.oldLayout.columns)} × ${number(source.height / current.oldLayout.rows)} px` : dimensions(source)))
  const viewport = node('div', 'image-viewport')
  viewport.tabIndex = 0
  viewport.setAttribute('aria-label', `${label} de ${title}${state.native ? ', aperçu à taille réelle à faire défiler' : ''}`)
  viewport.append(pose ? atlasFrame(state.native) : image(source, `${title} · ${label}`, false))
  figure.append(caption, viewport)
  return figure
}
function renderComparison() {
  const canCompare = Boolean(current?.old?.src && generated(current))
  if (!canCompare) state.mode = 'side'
  if (state.mode === 'wipe') state.native = false
  $('#mode-wipe').disabled = !canCompare
  $('#mode-side').setAttribute('aria-pressed', String(state.mode === 'side'))
  $('#mode-wipe').setAttribute('aria-pressed', String(state.mode === 'wipe'))
  $('#native-size').checked = state.native
  $('#native-size').disabled = state.mode === 'wipe'
  $('#wipe-controls').hidden = state.mode !== 'wipe'
  const view = $('#comparison-view')
  view.classList.toggle('is-native', state.native)
  view.dataset.background = state.background
  view.style.setProperty('--wipe', `${state.wipe}%`)
  $('#wipe-range').value = String(state.wipe)
  $('#wipe-value').value = `${state.wipe} %`
  for (const button of document.querySelectorAll('button[data-background]')) button.setAttribute('aria-pressed', String(button.dataset.background === state.background))
  view.replaceChildren()
  if (state.mode === 'wipe') {
    const frame = node('div', 'wipe-frame')
    if (oldPoseAvailable() && !state.oldFull) {
      const layer = node('div', 'wipe-old-layer')
      layer.append(atlasFrame())
      frame.style.aspectRatio = String((current.old.width / current.oldLayout.columns) / (current.old.height / current.oldLayout.rows))
      frame.append(layer)
    } else frame.append(image(current.old, `${current.title} · version précédente`, false))
    const next = image(current.candidate, `${current.title} · nouvelle proposition`, false)
    next.classList.add('wipe-new')
    frame.append(next, node('span', 'wipe-divider'), node('span', 'wipe-legend', 'NOUVEAU'), node('span', 'wipe-legend old', 'ANCIEN'))
    view.append(frame)
    $('#comparison-help').textContent = 'Déplacez le curseur pour comparer. Les flèches du clavier ajustent la superposition.'
  } else {
    const pair = node('div', 'side-pair')
    pair.append(pane(current.old || current.reference, current.old?.src ? current.old.label || 'Ancien rendu conservé' : 'Référence disponible', current.title, true))
    pair.append(pane(generated(current) ? current.candidate : null, generated(current) ? 'Nouvelle proposition' : blocked(current) ? 'Génération refusée' : 'Nouvelle version à produire', current.title))
    view.append(pair)
    $('#comparison-help').textContent = state.native ? 'Chaque image s’affiche à sa définition d’origine. Faites défiler son cadre pour l’examiner.' : 'Les cadrages et formats d’origine sont conservés dans les aperçus.'
  }
  updateURL()
}
function link(parent, text, source, download = false) {
  const path = validPath(source)
  if (!path) return
  const a = node('a', 'button subtle', text)
  a.href = path
  if (download) a.setAttribute('download', '')
  else { a.target = '_blank'; a.rel = 'noopener noreferrer' }
  parent.append(a)
  return a
}
function populateReview() {
  if (!current) return
  $('#review-title').textContent = current.title
  $('#review-kicker').textContent = `${batchLabel(batchId(current))} / ${universeName(current)} / ${categoryName(current)}`
  $('#continuity').textContent = current.continuity || 'À préciser'
  $('#review-status').textContent = `${statusLabel(current)}${current.runtimeIntegrated ? ' · intégré au jeu' : ' · proposition de développement'}`
  $('#review-brief').textContent = current.brief || ''
  $('#old-pose-controls').hidden = !oldPoseAvailable()
  $('#old-frame').replaceChildren()
  if (oldPoseAvailable()) {
    const layout = current.oldLayout
    const count = layout.frames || layout.columns * layout.rows
    state.oldFrame = Math.min(state.oldFrame, count - 1)
    for (let frame = 0; frame < count; frame++) option($('#old-frame'), String(frame), `Pose ${frame + 1} / ${count} · ligne ${Math.floor(frame / layout.columns) + 1}, colonne ${frame % layout.columns + 1}`)
    $('#old-frame').value = String(state.oldFrame)
    $('#old-full-atlas').checked = state.oldFull
    $('#old-frame').disabled = state.oldFull
  }
  const format = []
  if (current.oldLayout?.columns && current.oldLayout?.rows) format.push(`Ancien atlas de ${current.oldLayout.columns} × ${current.oldLayout.rows} cellules${current.oldLayout.frames ? ` · ${current.oldLayout.frames} poses` : ''}.`)
  if (current.category === 'sprite' && current.candidate?.animationFrames === 1) format.push('La nouvelle étude contient une pose statique. Les animations et la disposition de l’atlas restent à produire pour le jeu.')
  if (generated(current) && current.candidate?.alpha !== undefined) format.push(current.candidate.alpha ? 'Le nouveau fichier possède une transparence vérifiée.' : 'Le nouveau fichier possède un fond opaque.')
  $('#format-details').textContent = format.join('\n')
  $('#format-details').hidden = format.length === 0
  $('#generation-blocked').hidden = !blocked(current)
  $('#generation-blocked').textContent = blocked(current) ? `Génération refusée\n${current.generation?.reason || 'Le fournisseur a refusé la génération de cette ressource. La version précédente et les références restent consultables.'}` : ''
  $('#sprite-scale-panel').hidden = current.category !== 'sprite' || !generated(current)
  const scaleFrames = $('#sprite-scales')
  scaleFrames.replaceChildren()
  scaleFrames.dataset.background = state.background
  if (current.category === 'sprite' && generated(current)) {
    for (const [width, height] of [[64, 96], [128, 192]]) {
      const figure = node('figure')
      const stage = node('div', 'sprite-scale-stage')
      stage.style.width = `${width}px`
      stage.style.height = `${height}px`
      stage.append(image(current.candidate, `${current.title} dans un cadre de ${width} sur ${height} pixels`, false))
      figure.append(stage, node('figcaption', '', `${width} × ${height} px`))
      scaleFrames.append(figure)
    }
  }
  $('#downloads').replaceChildren()
  if (generated(current)) link($('#downloads'), 'Télécharger le nouveau visuel →', current.candidate.src, true)
  if (current.old?.src) link($('#downloads'), 'Ouvrir la version précédente →', current.old.src)
  const checks = Array.isArray(current.checks) ? current.checks : []
  $('#checks').replaceChildren(...checks.map((check) => {
    const row = node('li')
    const symbol = node('span', check.passed === true ? 'check-ok' : 'check-pending', check.passed === true ? '✓' : '○')
    symbol.setAttribute('aria-hidden', 'true')
    row.append(symbol, node('span', '', `${check.label}${check.passed === true ? '' : ' · à vérifier'}`))
    return row
  }))
  $('#checks-section').hidden = checks.length === 0
  const notes = current.notes || []
  $('#notes').replaceChildren(...notes.map((note) => node('li', '', note)))
  $('#notes-section').hidden = notes.length === 0
  const reference = $('#reference')
  reference.replaceChildren()
  if (current.reference) {
    const projectReference = node('section', 'project-reference')
    projectReference.append(node('h3', '', 'Référence conservée dans le projet'))
    if (current.reference.label) projectReference.append(node('p', '', current.reference.label))
    if (current.reference.src) { const thumb = image(current.reference, `Référence du projet pour ${current.title}`, false); thumb.classList.add('reference-thumb'); projectReference.append(thumb) }
    if (current.reference.url) link(projectReference, 'Consulter la référence du projet →', current.reference.url)
    reference.append(projectReference)
  }
  const canonicalReferences = Array.isArray(current.canonicalReferences) ? current.canonicalReferences : []
  if (canonicalReferences.length) {
    const canonical = node('section', 'canonical-references')
    canonical.id = 'canonical-references'
    canonical.append(node('h3', '', 'Références canoniques documentées'))
    canonical.append(node('p', '', 'Ces sources documentent les éléments précisés dans leur portée. Les comparaisons issues du projet restent présentées séparément.'))
    for (const [index, source] of canonicalReferences.entries()) {
      const row = node('article', 'canonical-reference')
      row.dataset.canonicalReference = String(index)
      row.append(node('h4', '', source.label || `Référence ${index + 1}`))
      const local = validPath(source.src)
      if (local && new URL(local).origin === location.origin) {
        const thumb = image(source, source.label || `Référence canonique de ${current.title}`, false)
        thumb.classList.add('reference-thumb')
        row.append(thumb)
        const file = link(row, 'Ouvrir la capture conservée →', local)
        if (file) file.dataset.canonicalFile = 'true'
      }
      if (source.scope) row.append(node('p', 'reference-scope', source.scope))
      if (source.pageUrl) {
        const page = link(row, 'Consulter la page source →', source.pageUrl)
        if (page) page.dataset.canonicalPage = 'true'
      }
      if (source.url) {
        const original = link(row, 'Ouvrir le fichier source →', source.url)
        if (original) original.dataset.canonicalOriginal = 'true'
      }
      if (source.sha256) row.append(node('code', 'reference-hash', `SHA-256 ${source.sha256}`))
      canonical.append(row)
    }
    reference.append(canonical)
  }
  const attemptLog = validPath(current.attemptLog)
  $('#attempt-log').replaceChildren()
  $('#attempt-log').hidden = !attemptLog || new URL(attemptLog).origin !== location.origin
  if (!$('#attempt-log').hidden) link($('#attempt-log'), 'Consulter le journal des générations →', attemptLog)
  const attempts = (Array.isArray(current.attempts) ? current.attempts : []).filter((attempt) => {
    const url = validPath(attempt.src)
    return url && new URL(url).origin === location.origin
  })
  $('#attempts-section').hidden = attempts.length === 0
  $('#attempts').replaceChildren(...attempts.map((attempt, index) => {
    const row = node('li')
    const a = node('a', '', attempt.label || `Essai ${index + 1}`)
    a.href = validPath(attempt.src)
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.dataset.attempt = String(index)
    a.dataset.attemptStatus = attempt.status || attempt.outcome || 'archived'
    const outcome = attempt.outcome === 'produced' ? attempt.src === current.candidate?.src ? 'Candidat principal conservé' : 'Essai produit' : { 'produced-unapproved': 'Étude non validée', blocked: 'Génération refusée' }[attempt.outcome]
    const status = { superseded: 'Remplacé par la proposition actuelle', rejected: 'Écarté lors de la revue' }[attempt.status] || outcome || 'Essai conservé'
    row.append(a, node('p', '', [status, attempt.reason, ...(attempt.notes || [])].filter(Boolean).join('\n')))
    if (attempt.sha256) row.append(node('code', '', `SHA-256 ${attempt.sha256}`))
    return row
  }))
  $('#prompt').textContent = current.prompt || 'Consigne de génération en cours de rédaction.'
  $('#old-hash').textContent = current.old?.sha256 ? `Empreinte SHA-256 de l’ancienne version conservée\n${current.old.sha256}` : 'Aucune ancienne version archivée pour cette ressource.'
  const index = filtered.findIndex((entry) => entry.id === current.id)
  $('#asset-number').textContent = index >= 0 ? `${number(index + 1)} / ${number(filtered.length)}` : ''
  $('#previous-asset').disabled = index <= 0
  $('#next-asset').disabled = index < 0 || index >= filtered.length - 1
  renderComparison()
  updateURL()
}
function openReview(entry, restoreProfile = false) {
  if (!$('#review-dialog').open) returnFocus = document.activeElement
  current = entry
  if (!restoreProfile) {
    state.mode = 'side'
    state.native = false
    state.oldFrame = 0
    state.oldFull = false
    state.wipe = 50
  }
  populateReview()
  if (!$('#review-dialog').open) $('#review-dialog').showModal()
  $('#review-dialog').scrollTop = 0
  $('#close-review').focus({ preventScroll: true })
}
function closeReview() { current = null; updateURL(); $('#review-dialog').close() }
function nextReview(direction) {
  const index = filtered.findIndex((entry) => entry.id === current?.id)
  const next = filtered[index + direction]
  if (!next) return
  current = next
  state.oldFrame = 0
  state.oldFull = false
  populateReview()
  $('#review-dialog').scrollTop = 0
}
async function load() {
  $('#load-error').hidden = true
  try {
    const response = await fetch('./catalogue.json', { cache: 'no-cache' })
    if (!response.ok) throw new Error(`Catalogue ${response.status}`)
    catalogue = await response.json()
    if (!Array.isArray(catalogue.entries)) throw new Error('Catalogue invalide')
    entries = catalogue.entries
    $('#generated-total').textContent = number(entries.filter(generated).length)
    $('#technical-total').textContent = number(entries.filter(checked).length)
    $('#approved-total').textContent = number(entries.filter(approved).length)
    $('#queued-total').textContent = number(entries.filter((entry) => !generated(entry)).length)
    const batchIds = [...new Set(entries.map(batchId))].sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
    $('#global-scope').textContent = `${number(entries.length)} propositions · ${number(batchIds.length)} ${batchIds.length > 1 ? 'vagues' : 'vague'} · périmètre de l’atelier de développement.`
    $('#batch').replaceChildren(node('option', '', 'Toutes les vagues'))
    $('#batch').firstElementChild.value = ''
    for (const id of batchIds) option($('#batch'), id, batchLabel(id))
    for (const [id, count] of [['generated', entries.filter(generated).length], ['technical', entries.filter(checked).length], ['approved', entries.filter(approved).length]]) {
      $(`#${id}-fraction`).textContent = fraction(count, entries.length)
    }
    $('#universe').replaceChildren(node('option', '', 'Tous les univers'))
    $('#universe').firstElementChild.value = ''
    for (const name of [...new Set(entries.map(universeName))].sort((a, b) => a.localeCompare(b, 'fr'))) option($('#universe'), name, name)
    $('#category').replaceChildren(node('option', '', 'Toutes les familles'))
    $('#category').firstElementChild.value = ''
    for (const value of [...new Set(entries.map((entry) => entry.category))]) option($('#category'), value, categories[value] || value)
    const universes = [...new Set(entries.map(universeName))].length
    const declared = catalogue.inventory?.universes
    $('#inventory-note').textContent = `${number(universes)} ${universes > 1 ? 'univers suivis' : 'univers suivi'} dans cette collection${typeof declared === 'number' && declared > universes ? ` · ${number(declared)} dans le registre du jeu` : ''}`
    if (catalogue.updatedAt && !Number.isNaN(Date.parse(catalogue.updatedAt))) $('#updated-at').textContent = `Catalogue du ${new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(catalogue.updatedAt))}`
    for (const key of ['batch', 'universe', 'category', 'status']) {
      const select = $(`#${key}`)
      if (![...select.options].some((item) => item.value === state[key])) state[key] = ''
    }
    setFilters()
    render()
    const asset = params.get('asset')
    if (asset) {
      const entry = entries.find((item) => item.id === asset)
      if (entry) openReview(entry, true)
    }
  } catch (error) {
    $('#load-error').hidden = false
    $('#results').textContent = 'Catalogue indisponible'
    $('#gallery').replaceChildren()
    console.error('Chargement du catalogue', error)
  }
}

$('#filters').addEventListener('submit', (event) => event.preventDefault())
$('#search').addEventListener('input', () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => { state.q = $('#search').value.trim(); state.page = 1; render() }, 140)
})
for (const key of ['batch', 'universe', 'category', 'status']) $(`#${key}`).addEventListener('change', () => { state[key] = $(`#${key}`).value; state.page = 1; render() })
$('#reset').addEventListener('click', () => { clearTimeout(searchTimer); Object.assign(state, { q: '', batch: '', universe: '', category: '', status: '', page: 1 }); setFilters(); render() })
$('#previous-page').addEventListener('click', () => { state.page--; render(); $('#collection').scrollIntoView(); $('#collection-title').setAttribute('tabindex', '-1'); $('#collection-title').focus({ preventScroll: true }) })
$('#next-page').addEventListener('click', () => { state.page++; render(); $('#collection').scrollIntoView(); $('#collection-title').setAttribute('tabindex', '-1'); $('#collection-title').focus({ preventScroll: true }) })
$('#reload').addEventListener('click', load)
$('#close-review').addEventListener('click', closeReview)
$('#review-dialog').addEventListener('cancel', (event) => { event.preventDefault(); closeReview() })
$('#review-dialog').addEventListener('click', (event) => { if (event.target === $('#review-dialog')) { const rect = $('#review-dialog').getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeReview() } })
$('#review-dialog').addEventListener('close', () => { current = null; updateURL(); if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true }); returnFocus = null })
$('#review-dialog').addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    const focusable = [...$('#review-dialog').querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),summary,[tabindex="0"]')].filter((el) => el.getClientRects().length > 0)
    const first = focusable[0]
    const last = focusable.at(-1)
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
  }
  if (event.altKey && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); nextReview(event.key === 'ArrowLeft' ? -1 : 1) }
})
$('#mode-side').addEventListener('click', () => { state.mode = 'side'; renderComparison() })
$('#mode-wipe').addEventListener('click', () => { state.mode = 'wipe'; renderComparison() })
$('#native-size').addEventListener('change', () => { state.native = $('#native-size').checked; renderComparison() })
$('#wipe-range').addEventListener('input', () => { state.wipe = Number($('#wipe-range').value); $('#comparison-view').style.setProperty('--wipe', `${state.wipe}%`); $('#wipe-value').value = `${state.wipe} %`; updateURL() })
$('#previous-asset').addEventListener('click', () => nextReview(-1))
$('#next-asset').addEventListener('click', () => nextReview(1))
$('#old-frame').addEventListener('change', () => { state.oldFrame = Number($('#old-frame').value) || 0; renderComparison() })
$('#old-full-atlas').addEventListener('change', () => { state.oldFull = $('#old-full-atlas').checked; $('#old-frame').disabled = state.oldFull; renderComparison() })
for (const button of document.querySelectorAll('button[data-background]')) button.addEventListener('click', () => {
  state.background = button.dataset.background
  for (const item of document.querySelectorAll('button[data-background]')) item.setAttribute('aria-pressed', String(item === button))
  $('#comparison-view').dataset.background = state.background
  $('#sprite-scales').dataset.background = state.background
  updateURL()
})

let backlog = null
let backlogPage = 1
let backlogPages = 1
const backlogLabels = { 'not-audited': 'À auditer', 'review-required': 'À revoir', queued: 'À produire', blocked: 'Génération refusée', approved: 'Approuvé' }
function renderBacklog() {
  if (!backlog) return
  const query = normalize($('#backlog-search').value)
  const status = $('#backlog-status').value
  const rows = backlog.filter((entry) => (!query || normalize(entry.universe).includes(query)) && (!status || entry.categories?.some((part) => part.status === status)))
  backlogPages = Math.max(1, Math.ceil(rows.length / 25))
  backlogPage = Math.min(backlogPage, backlogPages)
  $('#backlog-body').replaceChildren(...rows.slice((backlogPage - 1) * 25, backlogPage * 25).map((entry) => {
    const row = node('tr')
    const name = node('td')
    const active = entries.some((item) => universeName(item) === entry.universe)
    if (active) {
      const button = node('button', '', entry.universe)
      button.type = 'button'
      button.addEventListener('click', () => { state.universe = entry.universe; state.batch = ''; state.q = ''; state.category = ''; state.status = ''; state.page = 1; setFilters(); render(); $('#collection').scrollIntoView(); $('#universe').focus({ preventScroll: true }) })
      name.append(button)
    } else name.textContent = entry.universe
    row.append(name)
    for (const category of ['illustration', 'sprite', 'decor', 'prop']) {
      const part = entry.categories?.find((item) => item.category === category)
      const cell = node('td', '', backlogLabels[part?.status] || part?.status || 'À auditer')
      cell.dataset.state = part?.status || 'not-audited'
      row.append(cell)
    }
    return row
  }))
  $('#backlog-results').textContent = `${number(rows.length)} ${rows.length > 1 ? 'univers affichés' : 'univers affiché'} sur ${number(backlog.length)} · ${number(backlog.reduce((sum, entry) => sum + (entry.categories?.length || 0), 0))} cases de revue`
  $('#backlog-page').textContent = `Page ${number(backlogPage)} / ${number(backlogPages)}`
  $('#backlog-previous').disabled = backlogPage === 1
  $('#backlog-next').disabled = backlogPage === backlogPages
}
$('#backlog-panel').addEventListener('toggle', async () => {
  if (!$('#backlog-panel').open || backlog) return
  $('#backlog-results').textContent = 'Chargement du registre…'
  try {
    const response = await fetch('./backlog.json')
    if (!response.ok) throw new Error('Registre indisponible')
    const data = await response.json()
    if (!Array.isArray(data.entries)) throw new Error('Registre invalide')
    backlog = data.entries
    renderBacklog()
  } catch { $('#backlog-results').textContent = 'Le registre complet est indisponible. Le catalogue des propositions reste consultable.' }
})
$('#backlog-search').addEventListener('input', () => { backlogPage = 1; renderBacklog() })
$('#backlog-status').addEventListener('change', () => { backlogPage = 1; renderBacklog() })
$('#backlog-previous').addEventListener('click', () => { if (backlogPage > 1) { backlogPage--; renderBacklog() } })
$('#backlog-next').addEventListener('click', () => { if (backlogPage < backlogPages) { backlogPage++; renderBacklog() } })

let inventory = null
let inventoryPage = 1
let inventoryPages = 1
const inventoryState = { q: '', universe: '', category: '' }
function renderInventory() {
  if (!inventory) return
  const query = normalize(inventoryState.q)
  const rows = inventory.entries.filter((entry) => (!query || normalize([entry.id, entry.universe, entry.category, entry.publicPath, entry.sourcePath, entry.manifestPath].join(' ')).includes(query)) && (!inventoryState.universe || entry.universe === inventoryState.universe) && (!inventoryState.category || entry.category === inventoryState.category))
  inventoryPages = Math.max(1, Math.ceil(rows.length / 25))
  inventoryPage = Math.min(inventoryPage, inventoryPages)
  $('#inventory-body').replaceChildren(...rows.slice((inventoryPage - 1) * 25, inventoryPage * 25).map((entry) => {
    const row = node('tr')
    const resource = node('td')
    const path = entry.sourcePath || entry.publicPath || entry.id
    resource.append(node('strong', '', path.split('/').at(-1) || entry.id), node('span', 'inventory-path', path))
    const origin = node('td', '', entry.universe || 'Registre global')
    origin.append(node('span', 'inventory-family', categories[entry.category] || entry.category || 'Ressource'))
    const source = node('td')
    const url = validPath(entry.sourceUrl)
    if (url) {
      const a = node('a', 'button subtle', 'Voir la source →')
      a.href = url
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.setAttribute('aria-label', `Voir la source GitHub de ${path.split('/').at(-1)}`)
      source.append(a)
    } else source.append(node('span', 'muted', 'Chemin déclaré'))
    row.append(resource, origin, source)
    return row
  }))
  $('#inventory-results').textContent = `${number(rows.length)} ${rows.length > 1 ? 'fichiers affichés' : 'fichier affiché'} sur ${number(inventory.counts?.files || inventory.entries.length)} déclarés${typeof inventory.counts?.manifests === 'number' ? ` · ${number(inventory.counts.manifests)} manifestes` : ''}`
  const manifests = inventory.counts?.manifests
  $('#inventory-origin').textContent = `${typeof manifests === 'number' ? `${number(manifests)} manifestes · ` : ''}${typeof inventory.counts?.universes === 'number' ? `${number(inventory.counts.universes)} univers déclarés · ` : ''}${inventory.sourceCommit ? `révision ${String(inventory.sourceCommit).slice(0, 12)}` : ''} · présence et fidélité à examiner dans leur contexte`
  $('#inventory-page').textContent = `Page ${number(inventoryPage)} / ${number(inventoryPages)}`
  $('#inventory-previous').disabled = inventoryPage === 1
  $('#inventory-next').disabled = inventoryPage === inventoryPages
}
$('#inventory-panel').addEventListener('toggle', async () => {
  if (!$('#inventory-panel').open || inventory) return
  $('#inventory-results').textContent = 'Chargement des fichiers déclarés…'
  try {
    const response = await fetch('./inventory.json')
    if (!response.ok) throw new Error('Inventaire indisponible')
    const data = await response.json()
    if (!Array.isArray(data.entries)) throw new Error('Inventaire invalide')
    inventory = data
    for (const name of [...new Set(inventory.entries.map((entry) => entry.universe || '').filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'))) option($('#inventory-universe'), name, name)
    for (const category of [...new Set(inventory.entries.map((entry) => entry.category || '').filter(Boolean))].sort()) option($('#inventory-category'), category, categories[category] || category)
    renderInventory()
  } catch { $('#inventory-results').textContent = 'L’inventaire est indisponible. Les propositions et le registre de revue restent consultables.' }
})
$('#inventory-search').addEventListener('input', () => { inventoryState.q = $('#inventory-search').value; inventoryPage = 1; renderInventory() })
for (const key of ['universe', 'category']) $(`#inventory-${key}`).addEventListener('change', () => { inventoryState[key] = $(`#inventory-${key}`).value; inventoryPage = 1; renderInventory() })
$('#inventory-previous').addEventListener('click', () => { if (inventoryPage > 1) { inventoryPage--; renderInventory() } })
$('#inventory-next').addEventListener('click', () => { if (inventoryPage < inventoryPages) { inventoryPage++; renderInventory() } })
load()
