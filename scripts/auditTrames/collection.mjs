import assert from 'node:assert/strict';
import { HEROES_DB, EQUIP_ITEMS_DB, EVENT_ITEMS_DB } from '../../src/game/heroes.js';
import { createPlayerHero } from '../../src/game/playerHero.js';
import { resolveSignatureInvocation } from '../../src/game/signatureCatalog.js';
import { resolveEquippedCombatEvent } from '../../src/game/combatEventItem.js';
import { getWardrobeBoosterPool } from '../../src/game/wardrobeBoosterRewards.js';
import { getDisciplineCostumes } from '../../src/game/disciplineSprites.js';
import { nexusOutfitFor } from '../../src/game/nexusEditions.js';
import { applyActorAppearance, wardrobeActorKey } from '../../src/game/wardrobe.js';
import { journalRecruitmentRoutes } from '../../src/game/traceRecruitment.js';
import {
  PERMANENT_OC_BOOSTERS,
  ORIGINAL_WORLD_BOOSTERS,
  getPortalBoosterArt,
} from '../../src/game/portalBoosterCatalog.js';

export async function auditCollection(vite) {
  const actors = [createPlayerHero(), ...HEROES_DB];
  const visibleHeroes = HEROES_DB.filter((h) => !h.campaignExclusive);
  const visibleUniverses = [...new Set(visibleHeroes.map((h) => h.universe))];
  const worlds = [...new Set(actors.map((h) => h.universe))].sort((a, b) => a.localeCompare(b, 'fr'));
  const multi = { id: 'multi' };
  const banners = [
    ...PERMANENT_OC_BOOSTERS.map((p) => ({ ...p, match: (h) => p.heroIds.includes(h.id) })),
    ...visibleUniverses
      .filter((name) => name !== 'Nexus de Convergence' && getPortalBoosterArt(name))
      .map(
        (universe) =>
          ORIGINAL_WORLD_BOOSTERS.find((pack) => pack.universe === universe) || {
            id: 'universe:' + universe,
            universe,
            match: (hero) => hero.universe === universe,
          },
      ),
    multi,
  ];
  const reachable = getWardrobeBoosterPool({ banner: multi, visibleUniverses });
  const routes = journalRecruitmentRoutes({
    heroes: HEROES_DB,
    unlockedHeroes: [],
    hiddenUniverses: [],
    disabledHeroes: [],
    completedStages: [1, 2, 3, 4, 5, 6],
  });
  const { default: Portal } = await vite.ssrLoadModule('/src/components/PortalScreen.jsx');
  const { SKIN_CATALOG } = await vite.ssrLoadModule('/src/game/narrativeSystems.js');
  const byPack = banners.map((banner) => ({
    banner,
    cards: Portal.makeBoosterCandidates({ banner, visibleHeroes, disabledGearIds: new Set() }),
  }));
  const byKind = (cards, kind) => new Set(cards.filter((c) => c.kind === kind).map((c) => c.rewardId));
  const handlers = [];
  for (const mode of ['Rpg', 'Smash', 'Tactics']) {
    const mod = await vite.ssrLoadModule('/src/game/engine' + mode + '.js');
    const invoke = mod['Engine' + mode].prototype.triggerCombatEvent;
    const explicit = new Set(
      [...invoke.toString().matchAll(/case\s+['"]([^'"]+)['"]\s*:/g)].map((m) => m[1]),
    );
    assert(explicit.size > 0, mode);
    handlers.push({ invoke, explicit });
  }
  const stats = {};
  for (const universe of worlds) {
    const here = (item) => item.universe === universe;
    const heroes = HEROES_DB.filter(here);
    const all = actors.filter(here);
    const gear = EQUIP_ITEMS_DB.filter(here);
    const packs = byPack.filter((o) => here(o.banner));
    const local = packs.flatMap((o) => o.cards);
    const worldCards = [
      ...new Map([...local, ...byPack.at(-1).cards.filter(here)].filter(here).map((c) => [c.id, c])).values(),
    ];
    const recruits = byKind(worldCards, 'hero');
    const skins = byKind(worldCards, 'skin');
    const gearIds = byKind(worldCards, 'equipment');
    const characters = new Map(all.map((h) => [wardrobeActorKey(h), h]));
    const pool = reachable.filter(here);
    const awardable = pool.filter((row) => row.actorKind === 'hero');
    const assignable = awardable.filter((item) => {
      const actor = characters.get(item.actorKey);
      assert(actor, item.id);
      return applyActorAppearance(actor, item.id, SKIN_CATALOG)?.activeSkin?.id === item.id;
    });
    const active = all.map((hero) => [
      hero,
      [nexusOutfitFor(hero), ...getDisciplineCostumes(hero)].filter(
        (entry) => entry && applyActorAppearance(hero, entry.id, SKIN_CATALOG)?.activeSkin?.id === entry.id,
      ),
    ]);
    const legacy = Object.values(SKIN_CATALOG).filter(
      (s) =>
        s.heroId &&
        all.some(
          (h) => h.id === s.heroId && applyActorAppearance(h, s.id, SKIN_CATALOG)?.activeSkin?.id === s.id,
        ),
    );
    const differentPalette = legacy.filter((s) => {
      const base = all.find((h) => h.id === s.heroId);
      const applied = applyActorAppearance(base, s.id, SKIN_CATALOG);
      return ['primaryColor', 'secondaryColor', 'weaponColor', 'color'].some(
        (key) => String(base[key] || '').toLowerCase() !== String(applied[key] || '').toLowerCase(),
      );
    });
    const event = resolveEquippedCombatEvent(EVENT_ITEMS_DB[universe]?.id, EVENT_ITEMS_DB);
    const signatureActors = all.filter((h) => resolveSignatureInvocation(event, h));
    const signatureHeroes = signatureActors.length;
    const direct = handlers.filter((handler) => handler.explicit.has(event?.effect)).length;
    assert(direct === 0 || direct === handlers.length, 'Mode-specific dispatch in ' + universe);
    const eventDispatch = !event
      ? 'missing'
      : direct
        ? signatureHeroes
          ? 'both'
          : 'explicit'
        : signatureHeroes
          ? 'signature'
          : 'generic';
    if (eventDispatch === 'generic') {
      for (const { invoke } of handlers) {
        // Call actual engine method on a minimal scene. Record base damage before defense.
        const seen = [];
        const scene = {
          isMatchInputLocked: () => false,
          playSfx() {},
          particles: { add() {} },
          itemTriggers: 0,
          heroes: [{ currentHp: 5 }],
          enemies: [{ currentHp: 25 }, { currentHp: 25 }, { currentHp: 0 }],
          applyDamage(_, target, amount) {
            seen.push([this.enemies.indexOf(target), amount]);
          },
        };
        assert.equal(invoke.call(scene, event.effect), true, universe);
        assert.deepEqual(
          seen,
          [
            [0, 120],
            [1, 120],
          ],
          universe,
        );
        assert.deepEqual(scene.heroes, [{ currentHp: 5 }], universe);
      }
    }
    stats[universe] = {
      heroes: heroes.length,
      campaignOnly: heroes.filter((h) => h.campaignExclusive).length,
      portalHeroes: heroes.filter((h) => recruits.has(h.id)).length,
      noJournalRoute: heroes.filter((h) => !routes.has(h.id)).length,
      packs: packs.length,
      uniqueCards: worldCards.length,
      gear: gear.length,
      gearInPacks: gear.filter((g) => gearIds.has(g.id)).length,
      eventItem: Number(!!event),
      eventDispatch,
      signatureHeroes,
      signatureNames: signatureActors.map((h) => h.name).join(' · '),
      outfitRights: pool.length,
      heroRights: awardable.length,
      enemyRights: pool.length - awardable.length,
      officialRights: pool.filter((e) => e.origin === 'OFFICIAL').length,
      wearableHeroRights: assignable.length,
      sprites: active.reduce((s, [, entries]) => s + entries.length, 0),
      heroesWithSprite: active.filter(([, entries]) => entries.length).length,
      recolors: legacy.length,
      recolorsInPacks: legacy.filter((s) => skins.has(s.id)).length,
      heroesWithRecolor: new Set(legacy.map((s) => s.heroId)).size,
      changedPalettes: differentPalette.length,
      changedPalettesInPacks: differentPalette.filter((s) => skins.has(s.id)).length,
      heroesWithChangedPalette: new Set(differentPalette.map((s) => s.heroId)).size,
    };
  }
  return stats;
}
