// The Hub projects its mission sources before applying save-specific visibility.
// Reuse the same projections without loading React, Vite or the public assets.
import { readFileSync } from 'node:fs';
import { register } from 'node:module';
register('../sourceSceneTestLoader.mjs', import.meta.url);

const game = file => import('../../src/game/' + file + '.js');
const { readStaticStages } = await import('../riftDossierStaticStages.mjs');
const { getExpandedStages, getResolvedLoreWorldBossPolicy } = await game('expandedUniverses');
const { getStableContentIndex } = await game('dlcContentIdentity');
const { projectUniverseArcDeploymentPhases } = await game('missions/missionStageProjection');
const { projectCharacterArcStage } = await game('characterArcStage');
const { OC_CAMPAIGN_MISSIONS } = await game('ocCampaign');
const { SOURCE_SCENE_STAGES } = await game('sourceSceneStages');
const { inferNonCombatTrial } = await game('nonCombatTrial');
const { CHARACTER_NARRATIVE_ARCS, UNIVERSE_NARRATIVE_ARCS, TRIO_NARRATIVE_ARCS, FUSION_MISSIONS } = await game('narrativeSystems');
const { HEROES_DB } = await game('heroes');
const { normalizeCustomBattlePreset, buildCustomRuntimeStage } = await game('customBattle');
const { STAGE_TOPOLOGY_CATALOG, STAGE_EVENT_INTENSITIES, STAGE_VARIANTS } = await game('melee/stageTopologyCatalog');

const hub = readFileSync(new URL('../../src/components/HubScreen.jsx', import.meta.url), 'utf8');
export const worlds = [...new Set(HEROES_DB.map(h => h.universe))].sort();
export const topologies = ['auto', ...Object.keys(STAGE_TOPOLOGY_CATALOG)];
export const intensities = Object.values(STAGE_EVENT_INTENSITIES);
export const variants = Object.values(STAGE_VARIANTS);
export const customStage = (universe, stageTopologyId = 'auto', stageVariant = 'lore', stageEventIntensity = 'full') =>
  buildCustomRuntimeStage({
    preset: normalizeCustomBattlePreset({ mode: 'Smash', stageTopologyId, stageVariant, stageEventIntensity }),
    archive: { universe }, enemyData: { customRoster: [] }
  });

function universeStages(arc, loadedIndex) {
  const index = getStableContentIndex('universeArcs', arc.id, loadedIndex);
  return projectUniverseArcDeploymentPhases(arc, index).map(phase => {
    const prelude = phase.arcPhaseCount > 1 && !phase.isArcFinalPhase;
    const label = (phase.arcPhaseIndex + 1) + '/' + phase.arcPhaseCount;
    return {
      id: phase.runtimeStageId, arcId: phase.arcId,
      name: prelude ? arc.title.en + ' - Deployment ' + label : arc.title.en,
      displayName: prelude ? { fr: arc.title.fr + ' - Deploiement ' + label, en: arc.title.en + ' - Deployment ' + label } : arc.title,
      universe: phase.sourceUniverses[0], sourceUniverses: phase.sourceUniverses,
      mode: ['RPG', 'Tactics', 'Smash'][index % 3],
      difficulty: phase.arcPhaseCount > 1 ? 'Universe Arc ' + label : 'Universe Arc',
      bossName: prelude ? arc.title.en + ' Phase Gate' : arc.bossName || arc.title.fr + ' Core',
      universeArc: phase.universeArc
    };
  });
}

function staticStage(stage) {
  const finalePolicy = getResolvedLoreWorldBossPolicy(stage.universe);
  if (!finalePolicy || stage.finalGameBoss || stage.tutorial) return stage;
  const nonCombatTrial = inferNonCombatTrial(finalePolicy, {
    universe: stage.universe, sourceId: 'legacy-stage-' + stage.id, sourceName: stage.name
  });
  return nonCombatTrial
    ? { ...stage, mode: 'Smash', bossName: null, nonCombatTrial, finalePolicy, disableItems: true, disableHazards: true }
    : stage;
}

function linkedStage(arc, group) {
  return { id: arc.stageId, displayName: arc.title, name: arc.title.en, mode: arc.mode, difficulty: arc.difficulty,
    universe: arc.primaryUniverse || arc.universes[0], sourceUniverses: arc.universes, bossName: arc.bossName, [group]: arc };
}

export function getLevels() {
  const groups = {
    'Campagne Nexus': OC_CAMPAIGN_MISSIONS,
    'Historique': readStaticStages(hub).map(staticStage),
    'Univers': getExpandedStages(),
    'Scène': SOURCE_SCENE_STAGES,
    'Fusion': FUSION_MISSIONS.map(entry => linkedStage(entry, 'fusionMission')),
    'Arc univers': UNIVERSE_NARRATIVE_ARCS.flatMap(universeStages),
    'Arc personnel': CHARACTER_NARRATIVE_ARCS.map(projectCharacterArcStage),
    'Trio': TRIO_NARRATIVE_ARCS.map(entry => linkedStage(entry, 'trioArc'))
  };
  return Object.entries(groups).flatMap(([group, stages]) => stages.filter(s => s.mode === 'Smash').map(stage => ({ stage, group })));
}
