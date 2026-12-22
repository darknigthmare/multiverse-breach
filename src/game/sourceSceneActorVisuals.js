import { resolveSourceScene } from './sourceSceneStages.js';

// Scene costumes are presentation only. The actors retain their roster/save
// identities, and these sheets never become global hero variants.
export const FREEMAN_SOURCE_SCENE_VISUAL = Object.freeze({
  stageId: 50103,
  sourceSceneId: 'blast_pit_test_silo_1998',
  universe: 'Half-Life',
  actorId: 'freeman',
  incarnation: 'Half-Life (1998) - HEV Mark IV',
  assetPath: '/sprites/generated/heroes/half-life/freeman-hev-mark-iv-source-scene-2026-12-14.png',
  layout: Object.freeze({
    columns: 4,
    rows: 4,
    rowByState: Object.freeze({ idle: 0, run: 1, attack: 2, hit: 3 })
  }),
  runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
  runtimeReviewMethod: 'native-canvas2d-1040x460',
  visualReviewStatus: 'pending',
  canonicalFidelityApproved: false
});

export const RIPLEY_PRESSURE_SUIT_SOURCE_SCENE_VISUAL = Object.freeze({
  stageId: 50102,
  sourceSceneId: 'narcissus_escape_1979',
  universe: 'Alien',
  actorId: 'ripley',
  incarnation: 'Alien (1979) - Narcissus pressure suit',
  requiredCommand: 'suit',
  assetPath: '/sprites/generated/heroes/alien/ripley-narcissus-pressure-suit-source-scene-2026-12-14.png',
  layout: Object.freeze({
    columns: 4,
    rows: 4,
    rowByState: Object.freeze({ idle: 0, run: 1, attack: 2, hit: 3 })
  }),
  runtimeReviewStatus: 'REVIEWED_FOR_RUNTIME',
  runtimeReviewMethod: 'native-canvas2d-1040x460',
  visualReviewStatus: 'pending',
  canonicalFidelityApproved: false
});

const sceneVisuals = [FREEMAN_SOURCE_SCENE_VISUAL, RIPLEY_PRESSURE_SUIT_SOURCE_SCENE_VISUAL];

// Resolve presentation even before a costume is equipped. Ripley's original
// sheet still belongs to this encounter, so its pending loads must expire when
// the native suit command succeeds. Nothing is written to the actor or save.
const resolveSceneActorVisual = (engine, actor) => {
  if (!engine || engine.disposed || engine.singleRoster) return null;
  const definition = resolveSourceScene(engine.stage);
  const encounter = engine.sourceScene;
  if (!definition || encounter?.definition !== definition || !actor || encounter.actor !== actor
    || !Array.isArray(engine.heroes) || engine.heroes.length !== 1 || engine.heroes[0] !== actor
    || encounter.actorId !== actor.id || encounter.actorUniverse !== actor.universe
    || definition.sceneLead.id !== actor.id || definition.sceneLead.universe !== actor.universe) return null;
  const asset = sceneVisuals.find(candidate => definition.id === candidate.stageId
    && definition.sourceSceneId === candidate.sourceSceneId && definition.universe === candidate.universe
    && actor.id === candidate.actorId && actor.universe === candidate.universe);
  if (!asset) return null;
  const equipped = !asset.requiredCommand
    || (encounter.done instanceof Set && encounter.done.has(asset.requiredCommand));
  return { encounter, asset: equipped ? asset : null };
};

const matchesRenderContext = (visual, context) => !!visual
  && context?.mode === 'tactics' && context.sourceSceneEncounter === visual.encounter
  && context.sourceSceneVisualAsset === visual.asset;

/** Resolve the current native scene, actor and costume phase on every draw.
 * Death/victory preserve the costume; command eligibility remains authoritative
 * in the scene controller. A copied actor or obsolete encounter cannot select it. */
export function getSourceSceneActorVisualAsset(actor, context) {
  const visual = resolveSceneActorVisual(context?.sourceSceneEngine, actor);
  return matchesRenderContext(visual, context) ? visual.asset : null;
}

/** Ordinary actors keep the existing string context and their original sheets.
 * Capturing the encounter and selected asset also scopes baseline pending loads. */
export function getSourceSceneActorRenderContext(engine, actor) {
  const visual = resolveSceneActorVisual(engine, actor);
  return visual ? Object.freeze({
    mode: 'tactics', sourceSceneEngine: engine,
    sourceSceneEncounter: visual.encounter, sourceSceneVisualAsset: visual.asset
  }) : 'tactics';
}

// Loading can finish after a costume change or a new encounter has started.
// Discard those callbacks instead of drawing an obsolete body or portrait.
// Existing unscoped string contexts retain their ordinary redraw behavior.
export function isSourceSceneActorRenderContextCurrent(actor, context) {
  return !context?.sourceSceneEngine
    || matchesRenderContext(resolveSceneActorVisual(context.sourceSceneEngine, actor), context);
}
