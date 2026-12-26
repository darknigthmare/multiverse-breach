import { referenceFrame, jumpTrace } from './geometry.js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { dirname } from 'node:path';
import { worlds, topologies, intensities, variants, getLevels, customStage } from './catalog.mjs';

const game = file => import('../../src/game/' + file + '.js');
const { createSmashArena, SMASH_ARENA_LAYOUTS } = await game('smashArenas');
const { STAGE_TOPOLOGY_CATALOG, createCanonicalTopologyPlatforms } = await game('melee/stageTopologyCatalog');
const { createStageEventRuntime, tickStageEventRuntime } = await game('melee/stageEventEngine');
const { projectDistrictMarks } = await game('melee/districtRealm');
const { OriginalArenaFlow } = await game('melee/originalArenaFlow');
const { finalePlatforms } = await game('melee/campaignPlatforms');
const { EngineNonCombatTrial } = await game('nonCombatTrial');
const { getStageLoreAssetPlan } = await game('stageLoreProfiles');
const { getUniverseStageAtmosphereDefault } = await game('melee/stageAtmosphereUniverseDefaults');
const { getStageAnimationProfile } = await game('melee/stageAnimationCatalog');
const { getGeneratedStageCompanionSrc } = await game('generatedStageAssets');
const { RECENT_UNIVERSE_TEXTURE_ASSETS } = await game('recentUniverseTextureAssets');
const { getDlcUniverseKeys } = await game('dlcConfig');
const { createNihilanthEncounter, attachNihilanthBoss } = await game('canonNihilanthEncounter');
const { createAliensRescueEncounter } = await game('canonAliensRescueEncounter');

const W = 1040, H = 460;
const fr = text => typeof text === 'string' ? text : text?.fr || text?.en;
const pick = (o, fields) => Object.fromEntries(fields.split(' ').map(key => [key, o[key]]));

function realmCycles(arena) {
  // Probe the same deck identities the engine uses, before and after the warning.
  const engine = { arena: { ...arena }, heroes: [], enemies: [], width: W, height: H,
    platforms: structuredClone(arena.platforms), stageTopologyProfile: arena.topologyProfile };
  const flow = new OriginalArenaFlow(engine);
  const cycles = [];
  for (let i = 0; i < 12; i++) {
    engine.mobilePlatformElapsedMs = i * flow.period;
    flow.update(engine);
    const state = { focus: flow.decks.indexOf(flow.focus), hidden: flow.decks.indexOf(flow.hidden), lane: flow.lane,
      y: flow.decks.map(p => p.y !== p.baseY ? p.y : null) };
    engine.mobilePlatformElapsedMs += flow.period - 500;
    flow.update(engine);
    state.activeHidden = flow.decks.indexOf(flow.hidden);
    cycles.push(state);
  }
  return { rule: flow.rule, period: flow.period, hint: fr(arena.realm.hint), cycles };
}

function special(stage, arena) {
  const rescue = createAliensRescueEncounter(stage, arena, W, H);
  if (rescue) return [rescue.rescuePoint, rescue.exitPoint].map((p, i) => ({ ...p, name: i ? 'Extraction' : 'Secours' }));
  const xen = createNihilanthEncounter(stage, arena);
  if (!xen) return [];
  attachNihilanthBoss(xen, { ...arena.spawns.boss, isBoss: true, name: 'Nihilanth' }, W, H);
  return [...xen.crystals, xen.brain].map(p => pick(p, 'x y name'));
}

function makeRepository() {
  // Lossless interning keeps the entire offline document small without a decompressor.
  const pool = [], cache = new Map(), realmData = new Map();
  function ref(o) {
    const key = JSON.stringify(o);
    if (!cache.has(key)) {
      cache.set(key, pool.length);
      pool.push(o);
    }
    return cache.get(key);
  }
  const decks = list => ref(list.map(p => pick(p, 'kind passThrough x1 x2 y motion marks baseX1 baseX2 baseY')));
  function trial(stage) {
    const engine = new EngineNonCombatTrial(W, H, [1, 2, 3].map(id => ({ id })), stage.finalePolicy || stage.nonCombatTrial, {}, () => {}, () => {}, stage);
    const t = engine.trial;
    return ref({
      trial: ref({ ...pick(t, 'type timeLimitFrames mistakeLimit durationFrames requiredParticipationRatio activeZoneIntervalFrames orderedObjects forbidAttacks'),
        objective: fr(t.objective), title: fr(t.title), anchor: fr(t.visualAnchor) }),
      anchors: ref({ spawns: { heroes: engine.heroes.map(h => pick(h, 'x y')) },
        nodes: engine.objects.map(p => ({ ...pick(p, 'id kind x y order gatedBy requiredProgress requiresGuard'), name: fr(p.label) })) }),
      maps: [decks([{ x1: 0, x2: W, y: engine.groundY, kind: 'floor', passThrough: false }])],
      gravity: .32, jump: -6.8
    });
  }
  function combat(stage) {
    const a = createSmashArena(stage, W, H);
    const runtime = createStageEventRuntime({ stage, arena: a, profile: a.topologyProfile });
    tickStageEventRuntime(runtime, 600000);
    if (runtime.phase !== 'disabled') throw Error('Chronologie incomplète pour ' + stage.id);
    const sequence = runtime.sequence.filter(s => s.type === 'activate').map(s =>
      [s.atMs, runtime.definitions.findIndex(d => d.id === s.eventId), s.targetThird, s.layoutIndex]);
    const maps = [decks(a.platforms)];
    if (runtime.definitions.some(d => d.effect === 'layout')) {
      for (const index of [1, 2]) maps.push(decks(a.field?.type === 'lock'
        ? finalePlatforms(W, H, index) : createCanonicalTopologyPlatforms(a.topologyId, W, H, index)));
    }
    const custom = !!stage.customBattle?.singleRoster;
    const district = a.realm?.district ? a.realm : null;
    const original = a.realm && !district;
    if (original && !realmData.has(a.id)) realmData.set(a.id, ref(realmCycles(a)));
    // A third slot carries the switches separately. Hundreds of neighbourhoods
    // share identical physical layouts and must keep sharing that geometry.
    const extra = district && a.eventIntensity !== 'off' ? [ref({
      title: district.title.fr, task: district.task.fr, charge: district.charge, reward: district.reward,
      window: district.window, first: district.first, count: district.count, period: district.periodMs,
      names: district.marks.map(m => m.label.fr),
      plans: maps.map(id => projectDistrictMarks(district.places, pool[id], W)
        .map(({ deck, x, y, half }) => [deck, x, y, half]))
    })] : [];
    return [ref({
      id: a.id, name: a.label.fr, topology: a.topologyId, intensity: a.eventIntensity, maps, theme: ref(a.theme),
      gravity: a.gravity || .25, jump: a.jump || -7.8, goal: custom ? 'elimination' : a.objective || 'waves',
      target: custom ? undefined : a.objectiveTarget,
      anchors: ref({ spawns: a.spawns, pickups: a.pickups, nodes: custom ? [] : a.objectiveNodes,
        hazards: a.eventIntensity === 'off' ? [] : a.hazards, special: special(stage, a) }),
      events: ref(runtime.definitions), field: a.field ? ref(pick(a.field, 'type pads hint count')) : undefined,
      realm: original && a.eventIntensity !== 'off' ? realmData.get(a.id) : undefined,
      mission: !!original && !custom && stage.universe === a.source.universe && (stage.stageKey || stage.contentStageId) === a.source.stageKey
    }), ref(sequence), ...extra];
  }
  function art(stage) {
    const plan = getStageLoreAssetPlan(stage, 'Smash');
    const animation = getStageAnimationProfile(stage);
    return ref({ reference: plan?.canonicalName, anchor: fr(plan?.visualAnchor), blocked: plan?.generationBlocked,
      scene: animation?.sourceScene, mechanism: animation?.mechanism });
  }
  return { pool, trial, combat, art };
}

export function buildData() {
  const { pool, trial, combat, art } = makeRepository();
  const dlc = new Set(getDlcUniverseKeys());
  const missions = getLevels().map(({ stage: s, group }) => ({
    group, id: s.id, world: worlds.indexOf(s.universe), name: fr(s.displayName) || s.name,
    en: fr(s.displayName) && fr(s.displayName) !== s.name ? s.name : undefined, code: s.stageKey || s.arcId,
    site: fr(s.setting) || fr(s.location), anchor: fr(s.visualAnchor), prompt: fr(s.objective),
    allies: s.sourceUniverses?.filter(w => w !== s.universe).join(' · ') || undefined,
    items: !s.disableItems, art: art(s),
    config: s.nonCombatTrial ? [trial(s)] : combat(s)
  }));
  const free = worlds.map(name => {
    const atmosphere = getUniverseStageAtmosphereDefault(name);
    return { name, dlc: dlc.has(name), art: art(customStage(name)),
      texture: getGeneratedStageCompanionSrc(name, 'Melee', 'platforms') || undefined,
      atlas: RECENT_UNIVERSE_TEXTURE_ASSETS[name]?.src,
      place: atmosphere?.location || missions.find(m=>m.group === 'Univers' && worlds[m.world]===name)?.name, motif: atmosphere?.motif,
      configs: topologies.flatMap(t => variants.flatMap(v => intensities.map(i => combat(customStage(name, t, v, i)))))
    };
  });
  const templates = Object.values(SMASH_ARENA_LAYOUTS).map(a => {
    const source = { universe: a.source?.universe || '', smashArenaId: a.id };
    return { id: a.id, name: a.label.fr, config: combat(source), world: worlds.indexOf(source.universe) };
  });
  return { W, H, topologies, intensities, variants, labels: topologies.map(t => STAGE_TOPOLOGY_CATALOG[t]?.name.fr || 'Automatique'),
    missions, free, templates, pool };
}

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
export function render(data) {
  const parts = { css: read('atlas.css'), js: [referenceFrame, jumpTrace, read('viewer.js')].join('\n'),
    data: JSON.stringify(data).replaceAll('<', '\\u003c') };
  return read('atlas.html').replace(/@@(css|js|data)@@/g, (_, id) => parts[id]);
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const destination = process.argv[2] || new URL('../../docs/bible/plateformes.html', import.meta.url);
  const data = buildData(), output = render(data), bytes = Buffer.byteLength(output);
  if (bytes > 2500000) throw Error('Poids excessif · ' + bytes);
  mkdirSync(typeof destination === 'string' ? dirname(destination) : new URL('.', destination), { recursive: true });
  writeFileSync(destination, output);
  console.log({ missions: data.missions.length, mondes: data.free.length, gabarits: data.templates.length, bytes });
}
