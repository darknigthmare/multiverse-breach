import { HEROES_DB, EVENT_ITEMS_DB } from '../../src/game/heroes.js';
import { LORE_DB } from '../../src/game/lore.js';
import { getDlcUniverseKeys, DEFAULT_HIDDEN_UNIVERSES } from '../../src/game/dlcConfig.js';
import { STAGE_LORE_PROFILES } from '../../src/game/stageLoreProfiles.js';
import {
  MUSIC_PROFILE_OVERRIDES,
  normalizeMusicUniverse,
  resolveStageMusicProfile,
} from '../../src/game/stageMusicProfiles.js';
import { CHARACTER_NARRATIVE_ARCS, UNIVERSE_NARRATIVE_ARCS } from '../../src/game/narrativeSystems.js';
import { getExpandedStages, getResolvedLoreWorldBossPolicy } from '../../src/game/expandedUniverses.js';
import { createLegacyStageCatalog } from '../../src/game/legacyStageCatalog.js';
import { SOURCE_SCENE_STAGES } from '../../src/game/sourceSceneStages.js';
import { CANON_PRIORITY_STAGES } from '../../src/game/canonPriorityStages.js';
import { OC_CAMPAIGN_MISSIONS } from '../../src/game/ocCampaign.js';
import { projectCharacterArcStage } from '../../src/game/characterArcStage.js';

export function auditNarrative() {
  // Source catalogues only. The Hub applies substitutions, filters and unlocks afterwards.
  const stages = Object.groupBy(
    [
      ...OC_CAMPAIGN_MISSIONS,
      ...Object.values(CANON_PRIORITY_STAGES),
      ...Object.values(createLegacyStageCatalog()),
      ...getExpandedStages(),
      ...SOURCE_SCENE_STAGES,
    ],
    (s) => s.universe,
  );
  const dlc = new Set(getDlcUniverseKeys());
  const byWorld = Object.groupBy(HEROES_DB, (h) => h.universe);
  const arcs = Object.groupBy(CHARACTER_NARRATIVE_ARCS.map(projectCharacterArcStage), (s) => s.universe);
  return Object.entries(byWorld).map(([universe, heroes]) => {
    const event = EVENT_ITEMS_DB[universe];
    const profile = LORE_DB[universe];
    const music = resolveStageMusicProfile({ universe });
    const musicNormalized = normalizeMusicUniverse(universe);
    const local = stages[universe] || [];
    const personal = arcs[universe] || [];
    const peaceful = heroes.filter((h) => h.nonCombat);
    // Text fingerprints flag a shared introduction, independently of the rest of the mission.
    const shared = personal.filter((s) =>
      s.characterArc.intro.fr.includes('signature que le Nexus ne peut pas'),
    );
    const defeat = peaceful.filter((h) =>
      personal.some(
        (s) =>
          s.requiredTeam.heroId === h.id && s.characterArc.missions.some((m) => m.fr.startsWith('Vaincre ')),
      ),
    );
    return {
      universe,
      dlc: dlc.has(universe),
      hidden: DEFAULT_HIDDEN_UNIVERSES.includes(universe),
      title: profile.title.fr,
      media: profile.mediaType,
      roster: heroes.map((h) => h.name).join(' · '),
      anchor: profile.desc.fr,
      shortTemplate: profile.desc.fr.includes('sa continuité verrouillée'),
      loreSameEN: profile.desc.fr === profile.desc.en,
      sourceStages: local.map((s) => s.displayName?.fr || s.nameFr || s.name).join(' · '),
      stageIds: local.map((s) => s.id).join(' / '),
      stageArt: STAGE_LORE_PROFILES[universe]?.auditStatus ?? '',
      finale: getResolvedLoreWorldBossPolicy(universe)?.policy ?? '',
      personal: personal.length,
      sharedIntro: shared.length,
      peaceful: peaceful.length,
      peacefulTrials: personal.filter((s) => s.nonCombatTrial).length,
      trialTitles: personal.filter((s) => s.nonCombatTrial).map((s) => s.displayName.fr).join(' · '),
      peacefulDefeat: defeat.length,
      peacefulNames: defeat.map((h) => h.name).join(' · '),
      universeArcs: UNIVERSE_NARRATIVE_ARCS.filter((a) => a.universes.includes(universe)).length,
      eventName: event?.name?.fr,
      eventId: event?.id,
      eventPromise: event?.desc?.fr,
      eventSameEN: event?.desc?.fr === event?.desc?.en,
      musicId: music.profileId,
      musicFamily: music.family,
      musicNormalized,
      musicOverride: Object.hasOwn(MUSIC_PROFILE_OVERRIDES, musicNormalized),
    };
  });
}
