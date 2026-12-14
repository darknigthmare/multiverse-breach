import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire, register } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listAssetSourceEntries } from '../../../scripts/dlcAssetPaths.mjs';

// Review-only fixture. Real EngineTactics input methods, simulation and drawing
// run on a native Canvas; no production dependency or browser coverage is added.
const require = createRequire(import.meta.url);
const { createCanvas, Image: NativeImage } = require('@napi-rs/canvas');
const repo = fileURLToPath(new URL('../../../', import.meta.url));
const evidence = dirname(fileURLToPath(import.meta.url));
const inventory = listAssetSourceEntries(repo);
const files = new Map(inventory.entries.map(entry => [entry.publicPath, entry.sourcePath]));
const backdropPath = '/images/source-scenes/narcissus-escape-1979-v1-2026-12-14.png';
const originalPath = '/sprites/generated/heroes/alien/ripley-v2-fidelity-wave12-2026-11-01.png';
const pressureSuitPath = '/sprites/generated/heroes/alien/ripley-narcissus-pressure-suit-source-scene-2026-12-14.png';
const required = [backdropPath, originalPath, pressureSuitPath, '/sprites/generated/bosses/alien/big-chap-stalker.png'];
const inputs = required.map(publicPath => {
  const sourcePath = files.get(publicPath);
  return { publicPath, sourcePath: sourcePath || null,
    registered: !!sourcePath, present: !!sourcePath && existsSync(resolve(repo, sourcePath)) };
});
if (process.argv.includes('--check-inputs')) {
  console.log(JSON.stringify({ inventory: inventory.inputSource, inputs }, null, 2));
  process.exit(inputs.every(input => input.registered && input.present) ? 0 : 1);
}
assert.ok(inputs.every(input => input.registered && input.present),
  `Materialize/stage these canonical inputs first: ${JSON.stringify(inputs.filter(input => !input.registered || !input.present))}`);
await mkdir(evidence, { recursive: true });

const images = [];
globalThis.Image = function Image() {
  const nativeImage = new NativeImage();
  const image = { nativeImage, decode: () => nativeImage.decode() };
  let url = '';
  for (const key of ['complete', 'width', 'height', 'naturalWidth', 'naturalHeight']) {
    Object.defineProperty(image, key, { get: () => nativeImage[key] });
  }
  nativeImage.onload = () => image.onload?.();
  nativeImage.onerror = error => { image.qaError = String(error); image.onerror?.(error); };
  Object.defineProperty(image, 'currentSrc', { get: () => url });
  Object.defineProperty(image, 'src', {
    get: () => url,
    set: value => {
      url = String(value);
      const file = files.get(url);
      if (!file || !existsSync(resolve(repo, file))) {
        image.qaMissing = true;
        queueMicrotask(() => image.onerror?.(new Error(`Fixture asset absent: ${url}`)));
        return;
      }
      nativeImage.src = resolve(repo, file);
    }
  });
  images.push(image);
  return image;
};

register('../../../scripts/sourceSceneTestLoader.mjs', import.meta.url);
const [engineModule, heroModule, enemyModule, stageModule, resolverModule, presentationModule,
  spriteModule, encounterModule, actorModule, clockModule] = await Promise.all([
  import('../../../src/game/engineTactics.js'), import('../../../src/game/heroes.js'),
  import('../../../src/game/enemies.js'), import('../../../src/game/sourceSceneStages.js'),
  import('../../../src/game/stageEnemyResolver.js'), import('../../../src/game/sourceScenePresentation.js'),
  import('../../../src/game/spriteAssets.js'), import('../../../src/game/sourceSceneEncounter.js'),
  import('../../../src/game/sourceSceneActorVisuals.js'), import('../../../src/game/fixedStepClock.js')
]);
const { EngineTactics } = engineModule;
const { HEROES_DB } = heroModule;
const { ENEMIES_DB } = enemyModule;
const { SOURCE_SCENE_STAGES, isSourceScenePropVisible } = stageModule;
const { resolveStageEnemyData } = resolverModule;
const { drawSourceSceneBackdrop } = presentationModule;
const { getHeroSpriteSheetSources, getSpriteSheetLayout } = spriteModule;
const { sourceSceneRoute } = encounterModule;
const { RIPLEY_PRESSURE_SUIT_SOURCE_SCENE_VISUAL, getSourceSceneActorRenderContext,
  isSourceSceneActorRenderContextCurrent } = actorModule;
const { COMBAT_STEP_MS, createFixedStepClock } = clockModule;
assert.equal(RIPLEY_PRESSURE_SUIT_SOURCE_SCENE_VISUAL.assetPath, pressureSuitPath);
const sha256 = value => createHash('sha256').update(value).digest('hex');
const transformPoint = (matrix, x, y) => ({
  x: matrix.a * x + matrix.c * y + matrix.e,
  y: matrix.b * x + matrix.d * y + matrix.f
});
const boundsOf = points => ({
  left: Math.min(...points.map(point => point.x)), right: Math.max(...points.map(point => point.x)),
  top: Math.min(...points.map(point => point.y)), bottom: Math.max(...points.map(point => point.y))
});

function imageEvent(ctx, image, args) {
  const transform = ctx.getTransform();
  const matrix = Object.fromEntries(['a', 'b', 'c', 'd', 'e', 'f'].map(key => [key, transform[key]]));
  let [sx, sy, sw, sh, dx, dy, dw, dh] = args;
  if (args.length === 2 || args.length === 4) {
    [dx, dy, dw = image.naturalWidth, dh = image.naturalHeight] = args;
    [sx, sy, sw, sh] = [0, 0, image.naturalWidth, image.naturalHeight];
  }
  return { type: 'image', src: image.currentSrc || image.src,
    source: { x: sx, y: sy, width: sw, height: sh },
    destination: { x: dx, y: dy, width: dw, height: dh }, matrix,
    worldBounds: boundsOf([[dx, dy], [dx + dw, dy], [dx + dw, dy + dh], [dx, dy + dh]]
      .map(([x, y]) => transformPoint(matrix, x, y))) };
}

function silhouette(event) {
  assert.ok(event, 'Expected a native image draw for silhouette review');
  const image = images.find(image => image.src === event.src && !image.qaMissing);
  const source = event.source, destination = event.destination;
  const sample = createCanvas(source.width, source.height), ctx = sample.getContext('2d');
  ctx.drawImage(image.nativeImage, source.x, source.y, source.width, source.height,
    0, 0, source.width, source.height);
  const pixels = ctx.getImageData(0, 0, sample.width, sample.height).data;
  let left = sample.width, right = -1, top = sample.height, bottom = -1;
  for (let y = 0; y < sample.height; y++) for (let x = 0; x < sample.width; x++) {
    if (pixels[(y * sample.width + x) * 4 + 3] <= 12) continue;
    left = Math.min(left, x); right = Math.max(right, x);
    top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  assert.ok(bottom >= top, `Empty visible frame: ${event.src}`);
  const toWorld = (x, y) => transformPoint(event.matrix,
    destination.x + x / sample.width * destination.width,
    destination.y + y / sample.height * destination.height);
  const world = boundsOf([[left, top], [right + 1, top], [right + 1, bottom + 1], [left, bottom + 1]]
    .map(([x, y]) => toWorld(x, y)));
  return { alphaThreshold: 12, sourceBounds: { left, top, right: right + 1, bottom: bottom + 1 },
    sourceFrame: source, worldBounds: world, visibleHeight: world.bottom - world.top,
    foot: toWorld(sample.width / 2, bottom + 1) };
}

async function reviewAtlas() {
  const image = images.find(image => image.src === pressureSuitPath && !image.qaMissing && !image.qaError);
  assert.ok(image?.complete, 'The reviewed atlas must have loaded through the native image path');
  const canvas = createCanvas(image.naturalWidth, image.naturalHeight), ctx = canvas.getContext('2d');
  const layout = getSpriteSheetLayout(pressureSuitPath);
  for (let y = 0; y < canvas.height; y += 16) for (let x = 0; x < canvas.width; x += 16) {
    ctx.fillStyle = ((x + y) / 16) % 2 ? '#333d48' : '#202832';
    ctx.fillRect(x, y, 16, 16);
  }
  ctx.drawImage(image.nativeImage, 0, 0);
  ctx.strokeStyle = '#7d93a3'; ctx.lineWidth = 1;
  const frameWidth = canvas.width / layout.columns, frameHeight = canvas.height / layout.rows;
  for (let x = 0; x <= layout.columns; x++) {
    ctx.beginPath(); ctx.moveTo(x * frameWidth + .5, 0); ctx.lineTo(x * frameWidth + .5, canvas.height); ctx.stroke();
  }
  for (let y = 0; y <= layout.rows; y++) {
    ctx.beginPath(); ctx.moveTo(0, y * frameHeight + .5); ctx.lineTo(canvas.width, y * frameHeight + .5); ctx.stroke();
  }
  ctx.fillStyle = '#d9e3ea'; ctx.font = '12px sans-serif';
  for (let y = 0; y < layout.rows; y++) for (let x = 0; x < layout.columns; x++) {
    ctx.fillText(String(y * layout.columns + x + 1), x * frameWidth + 8, y * frameHeight + 16);
  }
  const png = await canvas.encode('png'), file = 'ripley-pressure-suit-alpha-review.png';
  await writeFile(resolve(evidence, file), png);
  return { file, sha256: sha256(png), source: pressureSuitPath,
    sourceSha256: sha256(readFileSync(resolve(repo, files.get(pressureSuitPath)))),
    width: canvas.width, height: canvas.height,
    operation: 'Untouched final atlas composited over a checkerboard, with review cell borders and numbers.' };
}

const stage = SOURCE_SCENE_STAGES.find(value => value.id === 50102);
const hero = HEROES_DB.find(value => value.id === 'ripley' && value.universe === 'Alien');
const authoredStage = JSON.stringify(stage), authoredHero = JSON.stringify(hero);
const originalModes = Object.fromEntries(['tactics', 'rpg', 'melee', 'auto']
  .map(mode => [mode, getHeroSpriteSheetSources(hero, mode)]));
assert.ok(Object.values(originalModes).every(sources => sources[0] === originalPath));
const enemyData = resolveStageEnemyData({ stage, ...ENEMIES_DB[stage.universe] });
const canvas = createCanvas(1040, 460), ctx = canvas.getContext('2d');
const completions = [];
const engine = new EngineTactics(1040, 460, [hero], enemyData, { add() {} },
  () => {}, (result, summary) => completions.push({ result, summary }), { ...stage });
const actor = engine.sourceScene.actor;
const beforeSuitContext = getSourceSceneActorRenderContext(engine, actor);
const frames = [];
let events = [], animationTick = 0, timestamp = 0;
const clock = createFixedStepClock();
clock.advance(timestamp);
const nativeDrawImage = ctx.drawImage.bind(ctx), nativeFillText = ctx.fillText.bind(ctx);
const nativeTraceCell = engine.traceCellPath.bind(engine);
ctx.drawImage = (image, ...args) => {
  events.push(imageEvent(ctx, image, args));
  return nativeDrawImage(image.nativeImage || image, ...args);
};
ctx.fillText = (...args) => {
  const world = transformPoint(ctx.getTransform(), args[1], args[2]);
  events.push({ type: 'text', text: String(args[0]), ...world });
  return nativeFillText(...args);
};
engine.traceCellPath = (...args) => {
  events.push({ type: 'cell', x: args[1], y: args[2] });
  return nativeTraceCell(...args);
};

function draw() {
  events = [];
  drawSourceSceneBackdrop(ctx, stage, canvas.width, canvas.height);
  engine.draw(ctx, animationTick);
}
function advanceTicks(count) {
  for (let frame = 0; frame < count; frame++) {
    timestamp += COMBAT_STEP_MS;
    const steps = clock.advance(timestamp, { paused: engine.paused, speed: 1 });
    for (let step = 0; step < steps; step++) engine.update();
    animationTick += steps;
    draw();
  }
}
async function loadAndDraw() {
  for (let pass = 0; pass < 4; pass++) {
    draw();
    await Promise.allSettled(images.filter(image => !image.qaMissing && !image.qaError).map(image => image.decode()));
    await new Promise(resolve => setImmediate(resolve));
  }
  draw();
}
function settle() {
  for (let count = 0; count < 240 && !engine.gameOver && !engine.canCommandActiveUnit(); count++) advanceTicks(1);
  assert.ok(!engine.gameOver, `Unexpected scene failure: ${engine.sourceScene.reason}`);
  assert.ok(engine.canCommandActiveUnit(), 'Native Ripley did not become commandable');
}
function walkTo(cell) {
  for (let count = 0; count < 50 && !engine.gameOver; count++) {
    settle();
    if (actor.gridX === cell.x && actor.gridY === cell.y) return;
    if (engine.actionPhase === 'action') engine.cancelSelectedAction();
    const route = sourceSceneRoute(engine, cell);
    const next = route.filter(value => value.cost <= engine.movementBudget - engine.movementSpent).at(-1);
    if (next) { engine.handleCellClick(next.x, next.y); draw(); }
    if (actor.gridX === cell.x && actor.gridY === cell.y) return;
    assert.equal(engine.skipActiveTurn(), true);
  }
  assert.fail(`Native route did not reach ${JSON.stringify(cell)}`);
}
function command(id) {
  settle();
  const command = stage.commands.find(value => value.id === id);
  assert.ok(command);
  if (!command.anywhere) walkTo(command.cell);
  assert.equal(engine.triggerSourceSceneAction(id, engine.turnSerial), true, `Native command refused: ${id}`);
  draw();
  if (!command.final) settle();
}
async function capture(name, expectedHero) {
  await loadAndDraw();
  const frame = {
    file: `${name}-1040x460.png`, animationTick, timestampMs: timestamp,
    sourceSceneId: stage.sourceSceneId, board: engine.getBoardBounds(),
    actor: { id: actor.id, x: actor.x, y: actor.y, gridX: actor.gridX, gridY: actor.gridY,
      state: actor.state, hp: actor.currentHp, maxHp: actor.maxHp },
    heroCount: engine.heroes.length, completedCommands: [...engine.sourceScene.done],
    sceneComplete: engine.sourceScene.complete, gameOver: engine.gameOver,
    expectedHero, expectedBackdrop: backdropPath, events: structuredClone(events),
    backgroundBeforeGrid: events[0]?.type === 'image' && events[0]?.src === backdropPath
      && events.findIndex(event => event.type === 'cell') > 0,
    propLabels: stage.field.props.filter(prop => isSourceScenePropVisible(engine.sourceScene, prop)).map(prop => {
      const at = engine.gridToScreen(prop.x, prop.y);
      return { id: prop.id, label: prop.label, at,
        drawn: events.some(event => event.type === 'text' && event.text === prop.label
          && Math.abs(event.x - at.x) < 1e-6 && Math.abs(event.y - at.y - 5) < 1e-6) };
    })
  };
  assert.equal(frame.backgroundBeforeGrid, true);
  assert.ok(frame.propLabels.every(prop => prop.drawn), `Native prop label missing: ${JSON.stringify(frame.propLabels)}`);
  assert.equal(frame.heroCount, 1);
  const currentContext = getSourceSceneActorRenderContext(engine, actor);
  assert.equal(getHeroSpriteSheetSources(actor, currentContext)[0], expectedHero);
  const layout = getSpriteSheetLayout(expectedHero);
  const heroImage = images.find(image => image.src === expectedHero && !image.qaMissing && !image.qaError);
  assert.ok(heroImage?.complete, 'Expected hero atlas failed to load');
  const body = frame.events.find(event => event.type === 'image' && event.src === expectedHero
    && event.source.height === heroImage.naturalHeight / layout.rows);
  const portraits = frame.events.filter(event => event.type === 'image' && event.src === expectedHero && event !== body);
  assert.ok(body, 'Native Ripley body image was not drawn');
  assert.ok(portraits.length > 0, 'Native Ripley timeline portrait was not drawn');
  assert.ok(portraits.every(event => event.source.height < heroImage.naturalHeight / layout.rows),
    'Expected timeline portraits to use the native upper-body crop');
  const forbidden = expectedHero === pressureSuitPath ? originalPath : pressureSuitPath;
  assert.equal(frame.events.some(event => event.type === 'image' && event.src === forbidden), false,
    'Both Ripley costumes appeared in the same native scene draw');
  frame.heroSilhouette = silhouette(body);
  frame.heroSilhouette.footOffsetFromActorY = frame.heroSilhouette.foot.y - actor.y;
  assert.ok(Math.abs(frame.heroSilhouette.footOffsetFromActorY) < 4, 'Ripley feet drift from the native ground anchor');
  frame.heroBodySource = body.src;
  frame.heroPortraitSources = portraits.map(event => event.src);
  const png = await canvas.encode('png');
  frame.sha256 = sha256(png);
  await writeFile(resolve(evidence, frame.file), png);
  frames.push(frame);
  return frame;
}

try {
  await capture('narcissus-initial', originalPath);
  walkTo({ x: 1, y: 1 });
  advanceTicks(30);
  await capture('narcissus-before-suit', originalPath);
  assert.equal(engine.sourceScene.done.has('suit'), false);
  command('suit');
  assert.equal(engine.sourceScene.done.has('suit'), true);
  assert.equal(isSourceSceneActorRenderContextCurrent(actor, beforeSuitContext), false);
  await capture('narcissus-suit-equipped', pressureSuitPath);
  for (const id of ['grappleGun', 'harness', 'flush', 'hatch']) command(id);
  advanceTicks(30);
  await capture('narcissus-hatch-open', pressureSuitPath);
  for (const id of ['harpoon', 'close', 'thrust']) command(id);
  assert.equal(engine.sourceScene.complete, true);
  assert.equal(engine.gameOver, true);
  await capture('narcissus-complete', pressureSuitPath);
  advanceTicks(122);
  assert.equal(completions.length, 1);
  assert.equal(completions[0].result, 'victory');
  const report = {
    date: '2026-12-14', renderer: '@napi-rs/canvas Canvas2D', browserTested: false,
    logicalCanvas: '1040x460', inventory: inventory.inputSource,
    clock: { implementation: 'src/game/fixedStepClock.js', stepMs: COMBAT_STEP_MS,
      timestamps: 'deterministic 60 Hz frame timestamps; no wall-clock waits', speed: 1 },
    scope: 'Actual EngineTactics movement/action methods, update/draw, scene costume selection and native body/timeline portrait draws. The mission is completed through its eight commands and emits one native victory callback. No application navigation, React UI, browser, CSS responsiveness, DOM keyboard/pointer dispatch, WebAudio or performance measurement.',
    canonicalFidelityApproved: false, reviewedSceneIds: [50102],
    limitations: [
      'The generated costume and gameplay poses require source comparison; native draw success does not certify canonical 1:1 fidelity.',
      'The tactical room layout and native mission actions are gameplay adaptations.',
      'The scene capture covers the naturally reached animation states, while the separate atlas composite displays every packed pose.',
      'Asynchronous stale-callback regression tests live in scripts/sourceSceneActorVisuals.test.mjs; this fixture verifies stable native loaded rendering.'
    ],
    scene: { id: 50102, sourceSceneId: stage.sourceSceneId, frames,
      resources: required.map(src => {
        const sourcePath = files.get(src), bytes = readFileSync(resolve(repo, sourcePath));
        const image = images.find(image => image.src === src && !image.qaMissing);
        return { src, sourcePath, bytes: bytes.length, sha256: sha256(bytes), requested: !!image,
          loaded: !!image?.complete && !image?.qaError,
          width: image?.naturalWidth || null, height: image?.naturalHeight || null };
      }),
      alphaComposite: await reviewAtlas(), nativeCommands: engine.sourceScene.log,
      finalTurn: engine.sourceScene.turns, sceneComplete: engine.sourceScene.complete,
      completionCallbacks: completions,
      globalModesBefore: originalModes,
      globalModesAfter: Object.fromEntries(Object.keys(originalModes).map(mode => [mode, getHeroSpriteSheetSources(hero, mode)])),
      globalHeroUnchanged: JSON.stringify(hero) === authoredHero,
      authoredStageUnchanged: JSON.stringify(stage) === authoredStage,
      beforeSuitContextInvalidated: !isSourceSceneActorRenderContextCurrent(actor, beforeSuitContext) }
  };
  assert.deepEqual(report.scene.globalModesAfter, originalModes);
  assert.equal(report.scene.globalHeroUnchanged, true);
  assert.equal(report.scene.authoredStageUnchanged, true);
  const equippedContext = getSourceSceneActorRenderContext(engine, actor);
  engine.dispose();
  report.scene.equippedContextInvalidatedAfterDispose = !isSourceSceneActorRenderContextCurrent(actor, equippedContext);
  assert.equal(report.scene.equippedContextInvalidatedAfterDispose, true);
  await writeFile(resolve(evidence, 'runtime-review.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ evidence, renderer: report.renderer, browserTested: false,
    frames: frames.map(frame => frame.file), nativeCommands: report.scene.nativeCommands.map(command => command.command),
    sceneComplete: report.scene.sceneComplete, globalHeroUnchanged: report.scene.globalHeroUnchanged }, null, 2));
} finally { if (!engine.disposed) engine.dispose(); }
