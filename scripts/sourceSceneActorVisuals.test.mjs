import assert from 'node:assert/strict';
import { register } from 'node:module';
import { afterEach, test } from 'node:test';
register('./sourceSceneTestLoader.mjs', import.meta.url);

const [{ EngineTactics }, { HEROES_DB }, { SOURCE_SCENE_STAGES }, visuals, sprites, sceneApi] = await Promise.all([
  import('../src/game/engineTactics.js'),
  import('../src/game/heroes.js'),
  import('../src/game/sourceSceneStages.js'),
  import('../src/game/sourceSceneActorVisuals.js'),
  import('../src/game/spriteAssets.js'),
  import('../src/game/sourceSceneEncounter.js')
]);
const {
  FREEMAN_SOURCE_SCENE_VISUAL: asset,
  RIPLEY_PRESSURE_SUIT_SOURCE_SCENE_VISUAL: pressureSuit,
  getSourceSceneActorVisualAsset, getSourceSceneActorRenderContext,
  isSourceSceneActorRenderContextCurrent
} = visuals;
const blastPit = SOURCE_SCENE_STAGES.find(stage => stage.id === 50103);
const narcissus = SOURCE_SCENE_STAGES.find(stage => stage.id === 50102);
const freeman = HEROES_DB.find(hero => hero.id === 'freeman');
const ripley = HEROES_DB.find(hero => hero.id === 'ripley' && hero.universe === 'Alien');
const engines = [];
const originalImage = globalThis.Image;
const make = (stage = { ...blastPit }, hero = freeman) => {
  const engine = new EngineTactics(1040, 460, [hero], { monsters: [], bosses: [] },
    { add() {} }, () => {}, () => {}, stage);
  engines.push(engine);
  return engine;
};
afterEach(() => {
  engines.splice(0).forEach(engine => engine.dispose());
  if (originalImage === undefined) delete globalThis.Image;
  else globalThis.Image = originalImage;
});

const canvas = () => {
  const calls = [];
  const ctx = new Proxy({ canvas: { isConnected: true } }, {
    get(target, key) {
      if (key in target) return target[key];
      return (...args) => { calls.push([key, ...args]); };
    }
  });
  return { ctx, calls, images: () => calls.filter(([name]) => name === 'drawImage') };
};

const settle = engine => {
  for (let tick = 0; tick < 200 && !engine.gameOver && !engine.canCommandActiveUnit(); tick++) engine.update();
  assert.equal(engine.canCommandActiveUnit(), true, 'the real source protagonist receives its next native turn');
};
const equipPressureSuit = engine => {
  settle(engine);
  const { actor } = engine.sourceScene;
  if (actor.gridX !== 1 || actor.gridY !== 1) {
    assert.equal(engine.handleCellClick(1, 1).handled, true, 'walk from the shuttle entrance to the suit locker');
  }
  assert.equal(engine.triggerSourceSceneAction('suit', engine.turnSerial), true);
};

test('Mark IV is a scene-only visual; the playable Freeman, equipment, roster and saves are untouched', () => {
  const original = JSON.stringify(freeman);
  const engine = make(), actor = engine.heroes[0], before = JSON.stringify(actor);
  const context = getSourceSceneActorRenderContext(engine, actor);
  assert.equal(getSourceSceneActorVisualAsset(actor, context), asset);
  assert.ok(Object.isFrozen(context));
  assert.ok(Object.isFrozen(asset));
  assert.ok(Object.isFrozen(asset.layout));
  assert.ok(Object.isFrozen(asset.layout.rowByState));
  assert.equal(asset.canonicalFidelityApproved, false);
  assert.equal(asset.stageId, 50103);
  assert.equal(asset.sourceSceneId, 'blast_pit_test_silo_1998');
  assert.equal(asset.actorId, 'freeman');
  assert.equal(asset.universe, 'Half-Life');
  assert.match(actor.incarnation, /Half-Life 2.*Mark V/);
  assert.deepEqual(actor.equipment, ['Crowbar', 'HEV Mark V suit', 'Gravity Gun']);
  assert.equal(engine.heroes.length, 1);
  assert.equal(JSON.stringify(actor), before, 'render context never becomes an actor/save property');
  assert.equal(JSON.stringify(freeman), original);
  assert.equal(HEROES_DB.filter(hero => hero.id === 'freeman').length, 1);
});

test('stage 599, custom battles, suppressed DLC and changed scene identity cannot select Mark IV', () => {
  const engine = make(), actor = engine.heroes[0];
  const previousContext = getSourceSceneActorRenderContext(engine, actor);
  for (const stage of [null, {}, { id: 50103 },
    ...SOURCE_SCENE_STAGES.filter(stage => stage.id !== 50103),
    ...[
      { id: 599 }, { id: 50102 }, { sourceSceneId: 'other-scene' },
      { incarnation: 'Half-Life 2 (2004) - HEV Mark V / Citadel' },
      { universe: 'Half-Life 2' }, { mode: 'Smash' },
      { customBattle: {} }, { isCustomBattle: true }, { isCustom: true },
      { forceBaseArena: true }, { dlcSuppressedArena: true }
    ].map(patch => ({ ...blastPit, ...patch }))]) {
    engine.stage = stage;
    assert.equal(getSourceSceneActorRenderContext(engine, actor), 'tactics');
    assert.equal(getSourceSceneActorVisualAsset(actor, previousContext), null,
      'a context captured earlier must recheck the live stage');
  }
});

test('the native encounter, its exact actor and its current party must agree on every draw', () => {
  const engine = make(), actor = engine.heroes[0], encounter = engine.sourceScene;
  const context = getSourceSceneActorRenderContext(engine, actor);
  const reject = () => {
    assert.equal(getSourceSceneActorRenderContext(engine, actor), 'tactics');
    assert.equal(getSourceSceneActorVisualAsset(actor, context), null);
  };
  for (const other of [null, {}, { ...actor }, freeman]) {
    assert.equal(getSourceSceneActorVisualAsset(other, context), null, 'ID equality is insufficient');
  }
  for (const party of [null, [], [{ ...actor }], [actor, { ...actor }]]) {
    engine.heroes = party;
    reject();
  }
  engine.heroes = [actor];
  for (const scene of [null, {}, { ...encounter, definition: { ...blastPit } },
    { ...encounter, actor: { ...actor } }, { ...encounter, actorId: 'barney' },
    { ...encounter, actorUniverse: 'Half-Life 2' }]) {
    engine.sourceScene = scene;
    reject();
  }
  engine.sourceScene = encounter;
  for (const [field, value] of [['id', 'barney'], ['universe', 'Half-Life 2']]) {
    const previous = actor[field];
    actor[field] = value;
    reject();
    actor[field] = previous;
  }
  engine.singleRoster = true;
  reject();
  engine.singleRoster = false;
  assert.equal(getSourceSceneActorVisualAsset(actor, context), asset);
  engine.dispose();
  reject();
});

test('pause, death and the end of the source scene do not swap its visible costume', () => {
  const engine = make(), actor = engine.heroes[0];
  const context = getSourceSceneActorRenderContext(engine, actor);
  engine.paused = true;
  assert.equal(getSourceSceneActorVisualAsset(actor, context), asset);
  actor.state = 'dead';
  actor.currentHp = 0;
  engine.invalidateActorActions(actor);
  assert.equal(getSourceSceneActorVisualAsset(actor, context), asset);
  engine.gameOver = true;
  engine.sourceScene.failed = true;
  assert.equal(getSourceSceneActorVisualAsset(actor, context), asset);
});

test('source selection stays scoped and preserves ordinary tactical, gallery and other hero sources', () => {
  const engine = make(), actor = engine.heroes[0];
  const context = getSourceSceneActorRenderContext(engine, actor);
  assert.deepEqual(sprites.getHeroSpriteSheetSources(actor, context), [asset.assetPath]);
  assert.equal(sprites.getSpriteSheetLayout(asset.assetPath), asset.layout);
  assert.equal(Object.hasOwn(sprites.CORRECTED_CANON_HERO_SPRITES, 'freeman'), false);
  assert.equal(sprites.getHeroCompleteSpritePack(freeman), null);
  for (const mode of ['auto', 'tactics', 'melee', 'nexus', 'collection', 'hud', 'fps', 'rpg']) {
    assert.equal(getSourceSceneActorVisualAsset(actor, mode), null);
    assert.equal(sprites.getHeroSpriteSheetSources(actor, mode).includes(asset.assetPath), false);
    if (mode !== 'tactics') assert.equal(getSourceSceneActorVisualAsset(actor, { ...context, mode }), null);
  }
  assert.deepEqual(sprites.getHeroSpriteSheetSources({ ...actor }, context), sprites.getHeroSpriteSheetSources(actor, 'tactics'));
  for (const id of ['arca_mirelle', 'serj_tankian', 'bucket_guitar_echo', 'arthur_kaamelott']) {
    // The historical Bucket selector still exists although its old ID is no
    // longer a current roster entry. Exercise that selector with a test fixture.
    const other = HEROES_DB.find(hero => hero.id === id)
      || (id === 'bucket_guitar_echo' ? { id, universe: 'Buckhead' } : null);
    assert.ok(other, id);
    assert.deepEqual(sprites.getHeroSpriteSheetSources(other, context), sprites.getHeroSpriteSheetSources(other, 'tactics'),
      `${id}: an unrelated scene context retains the existing tactics selector`);
  }
});

test('the native body and initiative portrait select the same atlas through loading and state animation', () => {
  const requested = [], images = new Map();
  globalThis.Image = class {
    set src(value) {
      this.currentSrc = value;
      this.complete = false;
      this.naturalWidth = this.naturalHeight = 0;
      requested.push(value);
      images.set(value, this);
    }
    get src() { return this.currentSrc; }
    load() { this.complete = true; this.naturalWidth = this.naturalHeight = 1024; this.onload?.(); }
  };
  const engine = make(), actor = engine.heroes[0];
  const board = canvas(), portrait = canvas();
  engine.activeUnit = actor;
  engine.activeUnitType = 'hero';
  const timeline = engine.getTurnTimeline();
  assert.equal(timeline[0].unit, actor, 'the real timeline retains the native unit reference');
  engine.drawTacticsUnit(board.ctx, { unit: actor, type: 'hero' }, 0);
  engine.drawTimelineBust(portrait.ctx, timeline[0], 10, 20, 28, 24);
  assert.deepEqual(requested, [asset.assetPath]);
  assert.equal(board.images().length, 0);
  assert.equal(portrait.images().length, 0);
  images.get(asset.assetPath).load();
  assert.ok(portrait.images().some(call => call[1].currentSrc === asset.assetPath), 'async portrait redraw keeps scene context');
  for (const [state, row] of [['idle', 0], ['run', 1], ['attack', 2], ['hit', 3], ['dead', 3]]) {
    actor.state = state;
    engine.drawTacticsUnit(board.ctx, { unit: actor, type: 'hero' }, 20);
    const draw = board.images().at(-1);
    assert.equal(draw[1].currentSrc, asset.assetPath);
    assert.deepEqual(draw.slice(2, 6), [512, row * 256, 256, 256], `${state}: one native 4 × 4 atlas cell`);
  }
  assert.deepEqual(requested, [asset.assetPath], 'no HL2 sheet is a fallback candidate in the valid source scene');
});

test('a failed source sheet uses procedural fallback without fetching the Half-Life 2 image', async () => {
  const requested = [];
  globalThis.Image = class {
    set src(value) {
      this.currentSrc = value;
      this.complete = true;
      this.naturalWidth = this.naturalHeight = 0;
      requested.push(value);
      this.onerror?.();
    }
    get src() { return this.currentSrc; }
  };
  // A fresh renderer cache isolates an actual image error from the loaded case.
  const renderer = await import('../src/game/renderer.js?source-scene-actor-failed-image');
  const engine = make(), actor = engine.heroes[0], before = JSON.stringify(actor);
  const context = getSourceSceneActorRenderContext(engine, actor), view = canvas();
  renderer.drawPixelSprite(view.ctx, 100, 150, actor, 0, 1, 72, context);
  assert.deepEqual(requested, [asset.assetPath]);
  assert.equal(view.images().length, 0);
  assert.ok(view.calls.some(([name]) => name === 'fillRect'), 'existing procedural body remains visible');
  assert.equal(renderer.drawCombatantBust(view.ctx, 10, 20, 28, 24, actor, 'hero', context), false);
  assert.equal(JSON.stringify(actor), before);
});

const pendingImages = () => {
  const requested = [], images = new Map();
  globalThis.Image = class {
    set src(value) {
      this.currentSrc = value;
      this.complete = false;
      this.naturalWidth = this.naturalHeight = 0;
      requested.push(value);
      images.set(value, this);
    }
    get src() { return this.currentSrc; }
    load() { this.complete = true; this.naturalWidth = this.naturalHeight = 1024; this.onload?.(); }
    fail() { this.complete = true; this.onerror?.(); }
  };
  return { requested, images };
};
const drawActor = (renderer, kind, view, actor, context) => kind === 'body'
  ? renderer.drawPixelSprite(view.ctx, 100, 150, actor, 0, 1, 72, context)
  : renderer.drawCombatantBust(view.ctx, 10, 20, 28, 24, actor, 'hero', context);

for (const kind of ['body', 'portrait']) {
  for (const reason of ['disposed', 'custom-stage', 'replaced-actor']) {
    test(`a late ${kind} image never redraws or fetches HL2 after ${reason}`, async () => {
      for (const outcome of ['load', 'fail']) {
        const { requested, images } = pendingImages();
        const renderer = await import(`../src/game/renderer.js?source-scene-stale-${kind}-${reason}-${outcome}`);
        const engine = make(), actor = engine.heroes[0], context = getSourceSceneActorRenderContext(engine, actor);
        const view = canvas();
        drawActor(renderer, kind, view, actor, context);
        assert.deepEqual(requested, [asset.assetPath]);
        assert.equal(view.images().length, 0);
        const previousCalls = [...view.calls];
        if (reason === 'disposed') engine.dispose();
        else if (reason === 'custom-stage') engine.stage = { ...blastPit, customBattle: {} };
        else engine.heroes[0] = { ...actor };
        // The real renderer onload/onerror callback fires while its canvas is
        // still connected. It must not draw an old actor or start an HL2 load.
        images.get(asset.assetPath)[outcome]();
        assert.equal(getSourceSceneActorVisualAsset(actor, context), null);
        assert.deepEqual(requested, [asset.assetPath], `${outcome}: no fallback image fetch`);
        assert.deepEqual(view.calls, previousCalls, `${outcome}: no stale body, portrait or procedural draw`);
      }
    });
  }
}

test('ordinary string contexts still redraw body and portrait when their existing image loads', async () => {
  const { requested, images } = pendingImages();
  const renderer = await import('../src/game/renderer.js?source-scene-unscoped-redraw');
  const actor = { ...freeman, state: 'idle' };
  const source = sprites.getHeroSpriteSheetSources(actor, 'tactics')[0];
  const body = canvas(), portrait = canvas();
  drawActor(renderer, 'body', body, actor, 'tactics');
  drawActor(renderer, 'portrait', portrait, actor, 'tactics');
  assert.deepEqual(requested, [source]);
  assert.notEqual(source, asset.assetPath);
  assert.equal(body.images().length, 0);
  assert.equal(portrait.images().length, 0);
  images.get(source).load();
  assert.equal(body.images().length, 1);
  assert.equal(portrait.images().length, 1);
  assert.equal(body.images()[0][1].currentSrc, source);
  assert.equal(portrait.images()[0][1].currentSrc, source);
});

test('Narcissus equips the pressure suit only after the native locker command succeeds', () => {
  const original = JSON.stringify(ripley), rosterIds = HEROES_DB.map(hero => hero.id);
  const globalCorrection = sprites.CORRECTED_CANON_HERO_SPRITES.ripley;
  const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
  const context = getSourceSceneActorRenderContext(engine, actor);
  const ordinarySources = sprites.getHeroSpriteSheetSources(actor, 'tactics');
  assert.ok(Object.isFrozen(context), 'baseline loading is scoped before the costume change');
  assert.equal(isSourceSceneActorRenderContextCurrent(actor, context), true);
  assert.equal(getSourceSceneActorVisualAsset(actor, context), null);
  assert.deepEqual(sprites.getHeroSpriteSheetSources(actor, context), ordinarySources);
  assert.equal(engine.triggerSourceSceneAction('suit', engine.turnSerial), false, 'the locker is still out of reach');
  assert.equal(engine.handleCellClick(1, 1).handled, true);
  const token = engine.turnSerial, turns = engine.turnsElapsed;
  for (const invalid of [undefined, null, String(token), token - 1]) {
    assert.equal(engine.triggerSourceSceneAction('suit', invalid), false);
  }
  engine.setPaused(true);
  assert.equal(engine.triggerSourceSceneAction('suit', token), false);
  engine.setPaused(false);
  assert.equal(engine.sourceScene.done.has('suit'), false);
  assert.equal(isSourceSceneActorRenderContextCurrent(actor, context), true);
  assert.deepEqual(sprites.getHeroSpriteSheetSources(actor, context), ordinarySources);

  assert.equal(engine.triggerSourceSceneAction('suit', token), true);
  assert.equal(engine.turnsElapsed, turns + 1);
  assert.equal(engine.triggerSourceSceneAction('suit', token), false, 'a duplicate command cannot re-equip the costume');
  assert.equal(isSourceSceneActorRenderContextCurrent(actor, context), false, 'the previous visual phase has expired');
  const equippedContext = getSourceSceneActorRenderContext(engine, actor);
  const actorAfterCommand = JSON.stringify(actor);
  assert.equal(getSourceSceneActorVisualAsset(actor, equippedContext), pressureSuit);
  assert.deepEqual(sprites.getHeroSpriteSheetSources(actor, equippedContext), [pressureSuit.assetPath]);
  assert.equal(sprites.getSpriteSheetLayout(pressureSuit.assetPath), pressureSuit.layout);
  assert.ok(Object.isFrozen(pressureSuit) && Object.isFrozen(pressureSuit.layout.rowByState));
  assert.equal(pressureSuit.canonicalFidelityApproved, false);
  assert.equal(sprites.CORRECTED_CANON_HERO_SPRITES.ripley, globalCorrection);
  assert.equal(engine.heroes[0], actor, 'equipping never replaces the native actor');
  assert.equal(JSON.stringify(actor), actorAfterCommand, 'render selection does not write actor or save properties');
  assert.equal(JSON.stringify(ripley), original);
  assert.deepEqual(HEROES_DB.map(hero => hero.id), rosterIds);
  assert.equal(JSON.stringify(engine.getCombatSummary()).includes(pressureSuit.assetPath), false);
  assert.deepEqual(sprites.getHeroSpriteSheetSources(ripley, 'tactics'), ordinarySources);
});

test('Ripley pressure-suit art stays in the exact native Narcissus scene and actor', () => {
  const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
  equipPressureSuit(engine);
  const context = getSourceSceneActorRenderContext(engine, actor);
  for (const mode of ['auto', 'tactics', 'melee', 'nexus', 'collection', 'hud', 'fps', 'rpg']) {
    assert.equal(getSourceSceneActorVisualAsset(actor, mode), null);
    assert.equal(sprites.getHeroSpriteSheetSources(actor, mode).includes(pressureSuit.assetPath), false);
    if (mode !== 'tactics') {
      assert.equal(getSourceSceneActorVisualAsset(actor, { ...context, mode }), null);
      assert.equal(isSourceSceneActorRenderContextCurrent(actor, { ...context, mode }), false);
    }
  }
  for (const other of [ripley, { ...actor }, freeman, HEROES_DB.find(hero => hero.id === 'ripley_aliens')]) {
    assert.ok(other);
    assert.equal(getSourceSceneActorVisualAsset(other, context), null);
    assert.equal(sprites.getHeroSpriteSheetSources(other, context).includes(pressureSuit.assetPath), false);
  }
  for (const stage of [null, { id: 50102 }, ...SOURCE_SCENE_STAGES.filter(stage => stage.id !== 50102),
    ...[{ mode: 'Smash' }, { universe: 'Aliens' }, { sourceSceneId: 'other-scene' },
      { incarnation: 'Aliens (1986)' }, { customBattle: {} }, { isCustomBattle: true },
      { isCustom: true }, { forceBaseArena: true }, { dlcSuppressedArena: true }]
      .map(patch => ({ ...narcissus, ...patch }))]) {
    engine.stage = stage;
    assert.equal(getSourceSceneActorVisualAsset(actor, context), null);
    assert.equal(isSourceSceneActorRenderContextCurrent(actor, context), false);
    assert.equal(getSourceSceneActorRenderContext(engine, actor), 'tactics');
  }
});

test('native Ripley body and initiative portrait switch together and retain 4 × 4 animation cells', () => {
  const { requested, images } = pendingImages();
  const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
  const baseline = sprites.getHeroSpriteSheetSources(actor, 'tactics')[0];
  const board = canvas(), portrait = canvas();
  const timeline = engine.getTurnTimeline();
  assert.equal(timeline[0].unit, actor);
  engine.drawTacticsUnit(board.ctx, { unit: actor, type: 'hero' }, 0);
  engine.drawTimelineBust(portrait.ctx, timeline[0], 10, 20, 28, 24);
  assert.deepEqual(requested, [baseline]);
  images.get(baseline).load();
  assert.equal(board.images().at(-1)[1].currentSrc, baseline);
  assert.equal(portrait.images().at(-1)[1].currentSrc, baseline);

  equipPressureSuit(engine);
  engine.drawTacticsUnit(board.ctx, { unit: actor, type: 'hero' }, 20);
  engine.drawTimelineBust(portrait.ctx, timeline[0], 10, 20, 28, 24);
  assert.deepEqual(requested, [baseline, pressureSuit.assetPath]);
  images.get(pressureSuit.assetPath).load();
  assert.equal(board.images().at(-1)[1].currentSrc, pressureSuit.assetPath);
  assert.equal(portrait.images().at(-1)[1].currentSrc, pressureSuit.assetPath);
  for (const [state, row] of [['idle', 0], ['run', 1], ['attack', 2], ['hit', 3], ['dead', 3]]) {
    actor.state = state;
    engine.drawTacticsUnit(board.ctx, { unit: actor, type: 'hero' }, 20);
    const draw = board.images().at(-1);
    assert.equal(draw[1].currentSrc, pressureSuit.assetPath);
    assert.deepEqual(draw.slice(2, 6), [512, row * 256, 256, 256], `${state}: one pressure-suit cell`);
  }
});

test('the equipped Narcissus costume survives pause, native victory and actor knockout', () => {
  const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
  equipPressureSuit(engine);
  const context = getSourceSceneActorRenderContext(engine, actor);
  engine.setPaused(true);
  assert.equal(getSourceSceneActorVisualAsset(actor, context), pressureSuit);
  engine.setPaused(false);
  engine.autoBattle = true;
  for (let tick = 0; tick < 20000 && !engine.gameOver; tick++) engine.update();
  assert.equal(engine.battleResult, 'victory', 'the native grapple, hatch and thruster sequence completes');
  assert.equal(engine.sourceScene.complete, true);
  assert.equal(getSourceSceneActorVisualAsset(actor, context), pressureSuit);

  const defeated = make({ ...narcissus }, ripley), fallenActor = defeated.heroes[0];
  equipPressureSuit(defeated);
  const fallenContext = getSourceSceneActorRenderContext(defeated, fallenActor);
  fallenActor.currentHp = 0;
  fallenActor.state = 'dead';
  defeated.invalidateActorActions(fallenActor);
  defeated.updateTacticsObjective();
  assert.equal(defeated.battleResult, 'defeat');
  assert.equal(defeated.canCommandActiveUnit(), false);
  assert.equal(getSourceSceneActorVisualAsset(fallenActor, fallenContext), pressureSuit,
    'rendering does not use command eligibility or actor lifetime to remove the costume');
});

for (const outcome of ['load', 'fail']) {
  test(`pre-suit body and portrait callbacks cannot redraw after the costume changes (${outcome})`, async () => {
    const { requested, images } = pendingImages();
    const renderer = await import(`../src/game/renderer.js?ripley-costume-change-${outcome}`);
    const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
    const context = getSourceSceneActorRenderContext(engine, actor);
    const source = sprites.getHeroSpriteSheetSources(actor, context)[0];
    const board = canvas(), portrait = canvas();
    drawActor(renderer, 'body', board, actor, context);
    drawActor(renderer, 'portrait', portrait, actor, context);
    equipPressureSuit(engine);
    const equipped = getSourceSceneActorRenderContext(engine, actor);
    drawActor(renderer, 'body', board, actor, equipped);
    drawActor(renderer, 'portrait', portrait, actor, equipped);
    const before = [board.calls.slice(), portrait.calls.slice()];
    assert.deepEqual(requested, [source, pressureSuit.assetPath]);
    images.get(source)[outcome]();
    assert.deepEqual([board.calls, portrait.calls], before, 'no late baseline body, portrait or procedural fallback');
    assert.deepEqual(requested, [source, pressureSuit.assetPath], 'no obsolete fallback load');
    images.get(pressureSuit.assetPath).load();
    assert.equal(board.images().at(-1)[1].currentSrc, pressureSuit.assetPath);
    assert.equal(portrait.images().at(-1)[1].currentSrc, pressureSuit.assetPath);
  });
}

for (const phase of ['baseline', 'equipped']) {
  test(`restarting Narcissus expires pending ${phase} art even for the same actor and costume`, async () => {
    for (const outcome of ['load', 'fail']) {
      const { requested, images } = pendingImages();
      const renderer = await import(`../src/game/renderer.js?ripley-restarted-${phase}-${outcome}`);
      const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
      if (phase === 'equipped') equipPressureSuit(engine);
      const context = getSourceSceneActorRenderContext(engine, actor);
      const source = sprites.getHeroSpriteSheetSources(actor, context)[0];
      const board = canvas(), portrait = canvas();
      drawActor(renderer, 'body', board, actor, context);
      drawActor(renderer, 'portrait', portrait, actor, context);
      const before = [board.calls.slice(), portrait.calls.slice()];
      engine.sourceScene = sceneApi.createSourceSceneEncounter(engine.stage, engine.heroes);
      if (phase === 'equipped') equipPressureSuit(engine);
      const current = getSourceSceneActorRenderContext(engine, actor);
      assert.equal(getSourceSceneActorVisualAsset(actor, current), phase === 'equipped' ? pressureSuit : null);
      assert.equal(isSourceSceneActorRenderContextCurrent(actor, context), false);
      assert.equal(isSourceSceneActorRenderContextCurrent(actor, current), true);
      images.get(source)[outcome]();
      assert.deepEqual([board.calls, portrait.calls], before, 'old encounter callbacks cannot paint the new encounter');
      assert.deepEqual(requested, [source]);
      if (outcome === 'load') {
        drawActor(renderer, 'body', board, actor, current);
        drawActor(renderer, 'portrait', portrait, actor, current);
        assert.equal(board.images().at(-1)[1].currentSrc, source, 'the current encounter can reuse the loaded cache');
        assert.equal(portrait.images().at(-1)[1].currentSrc, source);
      }
    }
  });
}

test('a failed equipped Ripley sheet never fetches the pre-suit costume as a fallback', async () => {
  const { requested, images } = pendingImages();
  const renderer = await import('../src/game/renderer.js?ripley-pressure-suit-failed');
  const engine = make({ ...narcissus }, ripley), actor = engine.heroes[0];
  equipPressureSuit(engine);
  const context = getSourceSceneActorRenderContext(engine, actor);
  const board = canvas(), portrait = canvas();
  drawActor(renderer, 'body', board, actor, context);
  drawActor(renderer, 'portrait', portrait, actor, context);
  images.get(pressureSuit.assetPath).fail();
  assert.deepEqual(requested, [pressureSuit.assetPath]);
  assert.equal(board.images().length, 0);
  assert.equal(portrait.images().length, 0);
  assert.ok(board.calls.some(([name]) => name === 'fillRect'), 'existing procedural body remains available');
  assert.equal(getSourceSceneActorVisualAsset(actor, context), pressureSuit);
});
