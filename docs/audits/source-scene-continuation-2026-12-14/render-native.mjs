import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire, register } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listAssetSourceEntries } from '../../../scripts/dlcAssetPaths.mjs';

// Review harness, not a product dependency or a browser fixture. Native Canvas
// executes the actual renderer; the real fixed-step clock receives controlled
// timestamps, and scene commands travel through the native engine interfaces.
const require = createRequire(import.meta.url);
const { createCanvas, Image: NativeImage } = require('@napi-rs/canvas');
const repo = fileURLToPath(new URL('../../../', import.meta.url));
const evidence = dirname(fileURLToPath(import.meta.url));
const inventory = listAssetSourceEntries(repo);
const files = new Map(inventory.entries.map(entry => [entry.publicPath, entry.sourcePath]));
const required = new Map([
  [50102, [
    '/images/source-scenes/narcissus-escape-1979-v1-2026-12-14.png',
    '/sprites/generated/heroes/alien/ripley-v2-fidelity-wave12-2026-11-01.png',
    '/sprites/generated/bosses/alien/big-chap-stalker.png'
  ]],
  [50103, [
    '/images/source-scenes/blast-pit-test-silo-1998-v1-2026-12-14.png',
    '/sprites/generated/heroes/half-life/freeman-hev-mark-iv-source-scene-2026-12-14.png'
  ]],
  [50106, [
    '/images/source-scenes/prey-1719-naru-feral-bog-v1-2026-12-14.png',
    '/sprites/generated/heroes/prey/naru-prey-v2-fidelity-2026-12-14.png',
    '/sprites/generated/bosses/predator/feral-predator.png',
    '/images/characters/sarii-prey-2022-v1-2026-12-14.png',
    '/images/characters/sarii-prey-2022-motion-v1-2026-12-14.png'
  ]]
]);
const allScenes = [[50102, 'narcissus'], [50103, 'blast-pit'], [50106, 'prey']];
const selectedOption = process.argv.find(argument => argument.startsWith('--scenes='));
const selectedIds = selectedOption ? selectedOption.slice('--scenes='.length).split(',').map(Number) : null;
assert.ok(!selectedIds || selectedIds.length && selectedIds.every(id => required.has(id)), 'Unknown scene selection');
const scenes = selectedIds ? allScenes.filter(([id]) => selectedIds.includes(id)) : allScenes;
const inputReport = [...new Set(scenes.flatMap(([id]) => required.get(id)))].map(publicPath => {
  const sourcePath = files.get(publicPath);
  return { publicPath, sourcePath: sourcePath || null,
    registered: !!sourcePath, present: !!sourcePath && existsSync(resolve(repo, sourcePath)) };
});
if (process.argv.includes('--check-inputs')) {
  console.log(JSON.stringify({ inventory: inventory.inputSource, inputs: inputReport }, null, 2));
  process.exit(inputReport.every(input => input.registered && input.present) ? 0 : 1);
}
assert.ok(inputReport.every(input => input.registered && input.present),
  `Materialize/stage these canonical inputs first: ${JSON.stringify(inputReport.filter(input => !input.registered || !input.present))}`);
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
  assetModule, spriteModule, encounterModule, companionModule, actorModule, clockModule] = await Promise.all([
  import('../../../src/game/engineTactics.js'), import('../../../src/game/heroes.js'),
  import('../../../src/game/enemies.js'), import('../../../src/game/sourceSceneStages.js'),
  import('../../../src/game/stageEnemyResolver.js'), import('../../../src/game/sourceScenePresentation.js'),
  import('../../../src/game/sourceSceneVisualAssets.js'), import('../../../src/game/spriteAssets.js'),
  import('../../../src/game/sourceSceneEncounter.js'), import('../../../src/game/sourceSceneCompanionVisuals.js'),
  import('../../../src/game/sourceSceneActorVisuals.js'), import('../../../src/game/fixedStepClock.js')
]);
const { EngineTactics } = engineModule;
const { HEROES_DB } = heroModule;
const { ENEMIES_DB } = enemyModule;
const { SOURCE_SCENE_STAGES, getSourceSceneCompanionCell, isSourceScenePropVisible } = stageModule;
const { resolveStageEnemyData } = resolverModule;
const { drawSourceSceneBackdrop } = presentationModule;
const { getSourceSceneVisualAsset } = assetModule;
const { getHeroSpriteSheetSources, getSpriteSheetLayout } = spriteModule;
const { sourceSceneRoute } = encounterModule;
const { getSourceSceneCompanionPresentation, SARII_SOURCE_SCENE_ANIMATION } = companionModule;
const { FREEMAN_SOURCE_SCENE_VISUAL, getSourceSceneActorRenderContext } = actorModule;
const { COMBAT_STEP_MS, createFixedStepClock } = clockModule;
const sha256 = value => createHash('sha256').update(value).digest('hex');
const close = (actual, expected, message, epsilon = 1e-6) =>
  assert.ok(Math.abs(actual - expected) < epsilon, `${message}: ${actual} != ${expected}`);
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

async function reviewAtlas(src, file) {
  const image = images.find(image => image.src === src && !image.qaMissing && !image.qaError);
  assert.ok(image?.complete, 'The reviewed atlas must have loaded through the native image path');
  const canvas = createCanvas(image.naturalWidth, image.naturalHeight), ctx = canvas.getContext('2d');
  const layout = getSpriteSheetLayout(src);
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
  const png = await canvas.encode('png');
  await writeFile(resolve(evidence, file), png);
  return { file, sha256: sha256(png), source: src,
    sourceSha256: sha256(readFileSync(resolve(repo, files.get(src)))),
    width: canvas.width, height: canvas.height,
    operation: 'Untouched final atlas composited over a checkerboard, with review cell borders and numbers.' };
}

const report = {
  date: '2026-12-14', renderer: '@napi-rs/canvas Canvas2D', browserTested: false,
  logicalCanvas: '1040x460', inventory: inventory.inputSource,
  clock: { implementation: 'src/game/fixedStepClock.js', stepMs: COMBAT_STEP_MS,
    timestamps: 'deterministic 60 Hz frame timestamps; no wall-clock waits', speed: 1 },
  scope: 'Actual EngineTactics draw/update, source commands, image selectors, timeline portraits and companion motion. No React UI, browser, CSS responsiveness, keyboard/pointer event dispatch, WebAudio or performance measurement.',
  canonicalFidelityApproved: false, reviewedSceneIds: scenes.map(([id]) => id),
  limitations: [
    'Backdrop identity/materials require visual comparison; draw-order assertions cannot detect objects baked into a bitmap.',
    'Narcissus still uses the existing 1979 Ripley atlas after the pressure-suit command; no scene-specific pressure suit is certified by this review.',
    'Half-Life tentacles remain the current procedural environmental threat, not a reference-approved animated character.',
    'Prey mask-off Feral remains an explicit ART PENDING marker.'
  ], scenes: []
};

for (const [id, label] of scenes) {
  const stage = SOURCE_SCENE_STAGES.find(value => value.id === id);
  const hero = HEROES_DB.find(value => value.id === stage.sceneLead.id && value.universe === stage.universe);
  const authoredStage = JSON.stringify(stage), authoredHero = JSON.stringify(hero);
  const enemyData = resolveStageEnemyData({ stage, ...ENEMIES_DB[stage.universe] });
  const canvas = createCanvas(1040, 460), ctx = canvas.getContext('2d');
  const engine = new EngineTactics(1040, 460, [hero], enemyData, { add() {} }, () => {}, () => {}, { ...stage });
  const actor = engine.sourceScene.actor;
  const context = getSourceSceneActorRenderContext(engine, actor);
  const expectedBackdrop = getSourceSceneVisualAsset(stage)?.assetPath;
  const expectedHero = getHeroSpriteSheetSources(actor, context)[0];
  assert.equal(expectedBackdrop, required.get(id)[0]);
  assert.equal(expectedHero, required.get(id)[1]);
  const sarii = stage.field.props.find(prop => prop.id === 'sarii');
  const frames = [], motionTrace = [];
  let events = [], animationTick = 0, timestamp = 0, lastFrame = null;
  let trackMotion = false, traceSegment = '';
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
    const motion = sarii ? getSourceSceneCompanionPresentation(engine.sourceScene, sarii, animationTick,
      { paused: engine.paused || engine.gameOver || engine.disposed }) : null;
    lastFrame = {
      animationTick, timestampMs: timestamp, paused: engine.paused,
      sourceSceneId: stage.sourceSceneId, board: engine.getBoardBounds(),
      actor: { id: actor.id, x: actor.x, y: actor.y, gridX: actor.gridX, gridY: actor.gridY,
        state: actor.state, hp: actor.currentHp, maxHp: actor.maxHp },
      heroCount: engine.heroes.length, completedCommands: [...engine.sourceScene.done],
      motion, expectedHero, expectedBackdrop, events,
      backgroundBeforeGrid: events[0]?.type === 'image' && events[0]?.src === expectedBackdrop
        && events.findIndex(event => event.type === 'cell') > 0,
      propLabels: stage.field.props.filter(prop => isSourceScenePropVisible(engine.sourceScene, prop)).map(prop => {
        const cell = prop.id === 'sarii' && motion ? motion.cell : prop;
        const at = engine.gridToScreen(cell.x, cell.y);
        return { id: prop.id, label: prop.label, at,
          drawn: events.some(event => event.type === 'text' && event.text === prop.label
            && Math.abs(event.x - at.x) < 1e-6 && Math.abs(event.y - at.y - 5) < 1e-6) };
      })
    };
    if (trackMotion && motion) motionTrace.push({ segment: traceSegment, tick: animationTick,
      timestampMs: timestamp, paused: engine.paused, ...structuredClone(motion) });
    return lastFrame;
  }
  function advanceTicks(count) {
    for (let frame = 0; frame < count; frame++) {
      timestamp += COMBAT_STEP_MS;
      const steps = clock.advance(timestamp, { paused: engine.paused, speed: 1 });
      for (let step = 0; step < steps; step++) engine.update();
      animationTick += steps;
      draw();
    }
    return lastFrame;
  }
  async function loadAndDraw() {
    for (let pass = 0; pass < 4; pass++) {
      draw();
      await Promise.allSettled(images.filter(image => !image.qaMissing && !image.qaError).map(image => image.decode()));
      await new Promise(resolve => setImmediate(resolve));
    }
    return draw();
  }
  function settle() {
    for (let count = 0; count < 240 && !engine.gameOver && !engine.canCommandActiveUnit(); count++) advanceTicks(1);
    assert.ok(!engine.gameOver, `Unexpected scene failure ${label}: ${engine.sourceScene.reason}`);
    assert.ok(engine.canCommandActiveUnit(), `Native actor did not become commandable: ${label}`);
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
    assert.fail(`Native route did not reach ${JSON.stringify(cell)} in ${label}`);
  }
  function command(id, settleAfter = true) {
    settle();
    const command = stage.commands.find(value => value.id === id);
    assert.ok(command);
    if (!command.anywhere) walkTo(command.cell);
    assert.equal(engine.triggerSourceSceneAction(id, engine.turnSerial), true, `Native command refused: ${id}`);
    draw();
    if (settleAfter) settle();
  }
  async function capture(name) {
    const frame = structuredClone(await loadAndDraw());
    assert.equal(frame.backgroundBeforeGrid, true);
    assert.ok(frame.propLabels.every(prop => prop.drawn), `Native prop label missing: ${JSON.stringify(frame.propLabels)}`);
    assert.equal(frame.heroCount, 1);
    const layout = getSpriteSheetLayout(expectedHero);
    const heroImage = images.find(image => image.src === expectedHero && !image.qaMissing);
    const body = frame.events.find(event => event.type === 'image' && event.src === expectedHero
      && event.source.height === heroImage.naturalHeight / layout.rows);
    const portraits = frame.events.filter(event => event.type === 'image' && event.src === expectedHero && event !== body);
    assert.ok(body, 'Native hero body image was not drawn');
    assert.ok(portraits.length > 0, 'Native timeline portrait was not drawn');
    frame.heroSilhouette = silhouette(body);
    frame.heroSilhouette.footOffsetFromActorY = frame.heroSilhouette.foot.y - actor.y;
    frame.heroBodySource = body.src;
    frame.heroPortraitSources = portraits.map(event => event.src);
    if (id === 50103) {
      assert.equal(body.src, FREEMAN_SOURCE_SCENE_VISUAL.assetPath);
      assert.ok(portraits.every(event => event.src === FREEMAN_SOURCE_SCENE_VISUAL.assetPath));
      assert.equal(frame.events.some(event => event.type === 'image' && event.src === '/sprites/generated/heroes/half-life/freeman.png'), false);
      assert.ok(Math.abs(frame.heroSilhouette.footOffsetFromActorY) < 4, 'Freeman feet drift from the native ground anchor');
    }
    if (sarii) {
      const dog = frame.events.find(event => event.type === 'image' && event.src === SARII_SOURCE_SCENE_ANIMATION.assetPath);
      assert.ok(dog, 'The native Sarii animation atlas was not drawn');
      frame.sariiSilhouette = silhouette(dog);
      const label = frame.events.find(event => event.type === 'text' && event.text === 'SARII');
      const pawAnchor = transformPoint(dog.matrix,
        dog.destination.x + dog.destination.width * SARII_SOURCE_SCENE_ANIMATION.centerX,
        dog.destination.y + dog.destination.height * SARII_SOURCE_SCENE_ANIMATION.feetY);
      close(label.x, pawAnchor.x, 'SARII label horizontal anchor');
      close(label.y - pawAnchor.y, 8, 'SARII label below paw anchor');
      frame.sariiSilhouette.pawAnchor = pawAnchor;
      frame.sariiSilhouette.labelGap = label.y - frame.sariiSilhouette.foot.y;
      frame.sariiSilhouette.heroHeightRatio = frame.sariiSilhouette.visibleHeight / frame.heroSilhouette.visibleHeight;
    }
    frame.file = `${name}-1040x460.png`;
    const png = await canvas.encode('png');
    frame.sha256 = sha256(png);
    await writeFile(resolve(evidence, frame.file), png);
    frames.push(frame);
    return frame;
  }

  try {
    await capture(`${label}-initial`);
    if (id === 50102) {
      for (const id of ['suit', 'grappleGun', 'harness', 'flush', 'hatch']) command(id);
      advanceTicks(30);
      await capture(`${label}-active`);
    } else if (id === 50103) {
      for (const id of ['oxygen', 'fuel', 'power', 'screen', 'ignite']) command(id);
      advanceTicks(30);
      await capture(`${label}-active`);
      assert.ok(lastFrame.events.some(event => event.type === 'text' && event.text === 'CLEAR'));
    } else {
      for (const id of ['herb', 'bait', 'flintlock', 'take_mask', 'set_mask']) command(id);
      settle();
      assert.equal(engine.aimSourceSceneMask(6, 4, engine.turnSerial), true);
      settle();
      traceSegment = 'hatchet-follow'; trackMotion = true;
      command('sarii_hatchet', false);
      advanceTicks(12);
      const middle = await capture('prey-walk-middle');
      assert.equal(middle.motion.moving, true);
      const frozen = structuredClone(middle.motion), frozenTick = animationTick;
      engine.setPaused(true); clock.reset(); clock.advance(timestamp, { paused: true }); draw();
      advanceTicks(90);
      const paused = await capture('prey-walk-paused');
      assert.equal(animationTick, frozenTick);
      assert.deepEqual(paused.motion, frozen);
      assert.equal(paused.sha256, middle.sha256, 'Native image changed while clock and engine were paused');
      engine.setPaused(false); clock.reset();
      assert.equal(clock.advance(timestamp), 0);
      assert.deepEqual(draw().motion, frozen, 'The first resumed draw caught up paused time');
      let ticksToArrival = 0;
      while (lastFrame.motion.moving && ticksToArrival++ < 500) advanceTicks(1);
      assert.equal(lastFrame.motion.moving, false);
      close(lastFrame.motion.cell.x, getSourceSceneCompanionCell(engine.sourceScene, sarii).x, 'Companion arrival x');
      close(lastFrame.motion.cell.y, getSourceSceneCompanionCell(engine.sourceScene, sarii).y, 'Companion arrival y');
      await capture('prey-walk-arrived');
      command('bog');
      advanceTicks(120);
      await capture('prey-active');
      // Move Naru through the real click/route path to the opposite bank.
      // Sarii must route around the bog cell rather than walk across its centre.
      traceSegment = 'bog-detour';
      walkTo({ x: 7, y: 4 });
      for (let count = 0; count < 500 && (count === 0 || lastFrame.motion.moving); count++) advanceTicks(1);
      assert.equal(lastFrame.motion.moving, false);
      await capture('prey-bog-detour');
      for (let index = 1; index < motionTrace.length; index++) {
        const previous = motionTrace[index - 1], current = motionTrace[index];
        const dx = Math.abs(current.cell.x - previous.cell.x), dy = Math.abs(current.cell.y - previous.cell.y);
        assert.ok(dx < 1e-6 || dy < 1e-6, 'The dog took a diagonal shortcut in native scene draws');
        assert.ok(dx + dy <= 1 / 24 + 1e-6, 'The dog jumped between rendered fixed steps');
        if (previous.paused && current.paused) assert.deepEqual(current.cell, previous.cell);
        const x = current.cell.x, y = current.cell.y;
        assert.equal(Math.abs(x - 6) < 1e-6 && Math.abs(y - 4) < 1e-6, false, 'Sarii entered the bog');
      }
    }
    assert.equal(JSON.stringify(stage), authoredStage, 'Rendering mutated authored stage data');
    assert.equal(JSON.stringify(hero), authoredHero, 'Scene rendering mutated the global hero');
    const resources = required.get(id).map(src => {
      const sourcePath = files.get(src), bytes = readFileSync(resolve(repo, sourcePath));
      const image = images.find(image => image.src === src && !image.qaMissing);
      return { src, sourcePath, bytes: bytes.length, sha256: sha256(bytes), requested: !!image,
        loaded: !!image?.complete && !image?.qaError,
        width: image?.naturalWidth || null, height: image?.naturalHeight || null };
    });
    const alphaComposite = id === 50103
      ? await reviewAtlas(expectedHero, 'freeman-mark-iv-alpha-review.png') : null;
    report.scenes.push({ id, label, sourceSceneId: stage.sourceSceneId, frames, resources, alphaComposite,
      nativeCommands: engine.sourceScene.log, finalTurn: engine.sourceScene.turns,
      motionTrace, globalHeroSources: getHeroSpriteSheetSources(hero, 'tactics'),
      globalHeroUnchanged: true, authoredStageUnchanged: true, canonicalFidelityApproved: false });
  } finally { engine.dispose(); }
}
await writeFile(resolve(evidence, 'runtime-review.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ evidence, renderer: report.renderer, browserTested: false,
  scenes: report.scenes.map(scene => ({ id: scene.id, frames: scene.frames.map(frame => frame.file),
    nativeCommands: scene.nativeCommands.map(command => command.command),
    companionSamples: scene.motionTrace.length, globalHeroUnchanged: scene.globalHeroUnchanged })) }, null, 2));
