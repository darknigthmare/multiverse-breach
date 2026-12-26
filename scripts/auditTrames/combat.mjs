export async function auditCombat(vite) {
  const load = (file) => vite.ssrLoadModule('/src/game/' + file + '.js');
  const { HEROES_DB } = await load('heroes');
  const { resolveCombatAbility, resolveUniverseSummon } = await load('combatIdentity');
  const { resolveCharacterAnimationAsset } = await load('combat/characterAnimationCatalog');
  const { DEFAULT_CUSTOM_BATTLE_PRESET, buildCustomRuntimeStage, buildCustomEnemyCatalog } =
    await load('customBattle');
  const { getTacticsBattlefield } = await load('tacticsBattlefields');
  const { createSmashArena } = await load('smashArenas');
  const { fighterArena } = await load('fighterArena');
  const { getRecentUniverseLevelProfile } = await load('recentUniverseLevels');
  const { districtRpgSite } = await load('districtRpgSites');
  const { originalRpgSite } = await load('originalRpgSites');
  const { nexusSite } = await load('rpgNexusTerrain');
  const { OC_CAMPAIGN_MISSIONS } = await load('ocCampaign');
  const { getExpandedStages } = await load('expandedUniverses');
  const sites = [...OC_CAMPAIGN_MISSIONS, ...getExpandedStages()].flatMap((stage) => {
    const site = originalRpgSite(stage) || nexusSite(stage) || districtRpgSite(stage);
    return site ? [{ universe: stage.universe, name: site.title[0] }] : [];
  });
  const slots = ['simple', 'secondary', 'defense', 'special'];
  const enemies = buildCustomEnemyCatalog();
  const report = {};
  for (const universe of [...new Set(HEROES_DB.map((h) => h.universe))].sort()) {
    const heroes = HEROES_DB.filter((h) => h.universe === universe && !h.nonCombat);
    const roster = enemies.filter((e) => e.universe === universe);
    const kits = heroes.map((h) => slots.map((s) => resolveCombatAbility(h, s)));
    const actions = kits.flat().filter(Boolean);
    const summons = heroes.map((h) => resolveUniverseSummon(h)).filter(Boolean);
    // Test du sélecteur automatique sans titre de mission ni nom de boss externe.
    const stage = (mode) =>
      buildCustomRuntimeStage({
        preset: { ...DEFAULT_CUSTOM_BATTLE_PRESET, mode },
        archive: { universe },
        enemyData: { customRoster: [] },
      });
    const t = getTacticsBattlefield(stage('Tactics'));
    const m = createSmashArena(stage('Smash'), 960, 540);
    const profile = getRecentUniverseLevelProfile(universe);
    const duel = fighterArena(universe, profile?.material, 960);
    const localSites = sites.filter((s) => s.universe === universe);
    report[universe] = {
      fighters: heroes.length,
      completeKits: kits.filter((k) => k.every(Boolean)).length,
      // Proxys de diversité, hors puissance, noms, portée, coût et effets conditionnels.
      kitPatterns: new Set(kits.map((k) => JSON.stringify(k.map((a) => [a?.effect, a?.shape, a?.delivery]))))
        .size,
      authoredActions: actions.filter((a) => a.provenance?.identityAuthored).length,
      animationCatalog: heroes.filter((h) => resolveCharacterAnimationAsset(h)).length,
      supports: summons.length,
      fallbackSupports: summons.filter(
        (s) => s.provenance?.kind === 'same-universe-reinforcement' && !s.provenance?.partnerSelection,
      ).length,
      explicitPartners: summons.filter((s) => s.provenance?.partnerSelection).length,
      nonCombatPartners: summons.filter((s) => s.performer?.nonCombat).length,
      damagingNonCombatPartners: summons.filter(
        (s) => s.performer?.nonCombat && s.action?.targeting?.effect === 'damage',
      ).length,

      crossUniversePartners: summons.filter((s) => s.performer && s.performer.universe !== universe).length,
      genericActionNames: actions.filter((a) => a.provenance?.genericCatalogIdentity).length,
      // Le renfort automatique peut reprendre une ancienne action du catalogue. Comparaison limitée au titre.
      changedSupportTitles: summons.filter(
        (s) =>
          s.provenance?.kind === 'same-universe-reinforcement' &&
          !s.provenance?.partnerSelection &&
          s.action?.name !== resolveCombatAbility(s.performer, s.sourceAbility?.slot)?.name,
      ).length,
      missingEntityArt: summons.filter((s) => s.entityRender?.assetMissing).length,
      monsters: roster.filter((e) => e.kind === 'monster').length,
      bosses: roster.filter((e) => e.kind === 'boss').length,
      worldBosses: roster.filter((e) => e.kind === 'worldBoss').length,
      distinctEnemyIds: new Set(roster.map((e) => e.id)).size,
      rpgRecentProfile: Boolean(profile?.rpg),
      tactics: t.id,
      tacticsSource: t.source?.universe === universe,
      rpgExpedition: !!districtRpgSite(buildCustomRuntimeStage({
        preset:{...DEFAULT_CUSTOM_BATTLE_PRESET,mode:'RPG',opponentControl:'cpu'},
        rpgDistrict:universe, enemyData:{customRoster:[]}
      })),
      rpgSites: localSites.length,
      rpgSiteNames: localSites.map((s) => s.name).join(' · '),
      fighter: duel.id,
      fighterField: duel.field?.id || '',
      fighterPlace: duel.field?.place.fr || '',
      meleeRealm: m.realm?.rule || '',
      meleeHint: m.realm?.hint.fr || '',
      melee: m.id,
      topology: m.topologyId,
      eventProfile: m.topologyProfile.eventProfileId,
    };
  }
  return report;
}
