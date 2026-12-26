import test from 'node:test';
import assert from 'node:assert/strict';
import { DLC_PACK_MANIFESTS, getDlcManifest } from '../DLC/index.js';
import { HEROES_DB, EQUIP_ITEMS_DB } from '../src/game/heroes.js';
import { MOSAIC_DISTRICT_SIZE, getMosaicCityLayout, getMosaicLayoutObstacles } from '../src/game/mosaicCityLayout.js';
import { getCustomCityCore } from '../src/game/mosaicCustomCores.js';
import { sceneryNamesEn } from '../src/game/mosaicSceneryNames.js';
import { getUniverseHubPlace } from '../src/game/mosaicUniversePlaces.js';
import { ORIGINAL_CAMPAIGN_UNIVERSES } from '../src/game/originalUniverseWave.js';
import { getUniverseHubId, getCityAtlas } from '../src/game/mosaicCityAtlas.js';
import { createPlayerHero } from '../src/game/playerHero.js';
import { sanitizeSaveCore } from '../src/game/saveValidation.js';
import { getMosaicExhibits, getMosaicExhibitZones } from '../src/game/mosaicExhibits.js';
import { mosaicResidentArrivals } from '../src/game/mosaicStreetResidents.js';
import { advanceMosaicPlayer, getMosaicZoneAnchor, getMosaicSceneObstacles, isMosaicPositionBlocked, resolveMosaicInteraction } from '../src/game/mosaicCityRuntime.js';
import { MOSAIC_CHARACTER_MISSIONS, getMosaicCharacterMissionCatalog, normalizeMosaicCharacterMissions,
  getMosaicCharacterMissionObjective, getMosaicCharacterMissionZones, startMosaicCharacterMission,
  advanceMosaicCharacterMission, resolveMosaicCharacterMission, getMosaicCharacterMissionWorldObjects,
  acceptMosaicCharacterMissionRequest, getMosaicCharacterMissionCargo, getMosaicCharacterMissionPropZones, advanceMosaicCharacterMissionWalk } from '../src/game/mosaicCharacterMissions.js';
import { getCityContractStory } from '../src/game/mosaicContractJournal.js';
import { getMosaicMissionWalkSpec, getMosaicMissionWalkProgress, recordMosaicMissionWalk } from '../src/game/mosaicMissionWalks.js';

const districtWorlds = ORIGINAL_CAMPAIGN_UNIVERSES;
const returningWorlds = ['Ilyr Concordat', 'Valedor: The Shattered Crown'];
function contextFor(universe) {
  const residents = HEROES_DB.filter(hero => hero.universe === universe);
  const unlockedHeroIds = [createPlayerHero().id, ...residents.map(hero => hero.id)];
  const district = { id: getUniverseHubId(universe), universe, ...MOSAIC_DISTRICT_SIZE, place: getUniverseHubPlace(universe, 'fr'),
    spawn: { x: 820, y: 760 }, portals: [{ x: 820, y: 910 }] };
  const exhibits = getMosaicExhibits(EQUIP_ITEMS_DB, universe);
  const anchor = { id: `${district.id}-core`, universe, action: 'anchor', x: 760, y: 875, w: 400, h: 150 };
  return { district, residents, exhibits, anchor, unlockedHeroIds };
}
const context = contextFor('Nexus de Convergence');
const { exhibits, anchor, unlockedHeroIds: owned } = context;
const catalog = getMosaicCharacterMissionCatalog(context);
const guestWorlds = DLC_PACK_MANIFESTS.filter(pack =>
  pack.modules.some(module => module.path === 'data/mosaicCharacterMissions.js')).map(pack => pack.universe);
const allCatalog = ['Nexus de Convergence', ...guestWorlds, ...districtWorlds].flatMap(universe => getMosaicCharacterMissionCatalog(contextFor(universe)));
function sceneFor(progress, mission, cache = new Map()) {
  const { district, anchor, residents, exhibits } = contextFor(mission.universe);
  const objective = getMosaicCharacterMissionObjective(progress, mission);
  // Include all service desks and the full street plan. A fixed line of
  // residents at y=520 put some senders in the middle of solid buildings.
  const zones = [
    { id: district.id + '-anchor', action: 'talk', x: 610, y: 280, w: 640, h: 280 },
    { id: district.id + '-memory', action: 'codex', x: 190, y: 710, w: 430, h: 205 },
    { id: district.id + '-breach', action: 'mission', x: 1245, y: 710, w: 430, h: 205 },
    anchor, ...getMosaicExhibitZones(district, exhibits), ...getMosaicCharacterMissionZones(progress, allCatalog)
  ];
  const objects = getMosaicCharacterMissionWorldObjects(progress, allCatalog, zones);
  const propZones = getMosaicCharacterMissionPropZones(objects, zones);
  const layout = getMosaicCityLayout(district);
  const obstacles = [...getMosaicSceneObstacles(district, [...zones, ...propZones]), ...getMosaicLayoutObstacles(layout)];
  const arrivals = mosaicResidentArrivals({ district, layout, residents, zones, obstacles, cache });
  const npcs = residents.map((hero, index) => {
    const point = arrivals[index];
    cache.set(hero.id, point);
    assert.ok(!isMosaicPositionBlocked(point, obstacles), district.id + ' ' + hero.id);
    return { hero, ...point };
  });
  return { zones, propZones, npcs, objective };
}
function resolved(progress, mission) {
  const scene = sceneFor(progress, mission), { targetId: id, targetType: type } = scene.objective;
  const target = type === 'npc' ? scene.npcs.find(npc => npc.hero.id === id) : getMosaicZoneAnchor(scene.zones.find(zone => zone.id === id));
  return resolveMosaicInteraction(target, scene, { type, id });
}

test('every Nexus identity, all original districts and installed DLC senders have distinct authored bilingual contracts', () => {
  assert.deepEqual(new Set(catalog.map(mission => mission.heroId)), new Set(owned));
  assert.equal(catalog.filter(mission => !mission.requiresMissionId).length, owned.length);
  assert.equal(catalog.filter(mission => mission.requiresMissionId).length, owned.length * 2);
  for (const heroId of owned) assert.equal(catalog.filter(mission => mission.heroId === heroId).length, 3, heroId);
  assert.equal(districtWorlds.length, 20);
  for (const world of districtWorlds) {
    if (!returningWorlds.includes(world)) {
      assert.equal(allCatalog.filter(mission => mission.universe === world && !mission.requiresMissionId).length, 1, world);
      continue;
    }
    const [first, followup, ...extra] = allCatalog.filter(mission => mission.universe === world);
    assert.equal(extra.length, 0);
    assert.equal(followup.heroId, first.heroId);
    assert.equal(followup.requiresMissionId, first.id);
  }
  assert.equal(new Set(allCatalog.map(mission => mission.id)).size, allCatalog.length);
  assert.deepEqual(new Set(allCatalog.map(mission => mission.id)), new Set(MOSAIC_CHARACTER_MISSIONS.map(mission => mission.id)));
  for (const mission of allCatalog) {
    const { residents, exhibits, unlockedHeroIds } = contextFor(mission.universe);
    assert.ok(unlockedHeroIds.includes(mission.heroId));
    assert.equal(new Set(mission.steps.map(step => step.id)).size, mission.steps.length);
    const ending = mission.steps.at(-1);
    if (['src/game/mosaicCityDeliveries.js', 'src/game/mosaicCityRoutes.js'].includes(mission.contentFile)) {
      assert.equal(ending.type, 'npc'); assert.equal(ending.targetId, mission.heroId === 'player_anchor' ? 'arca_mirelle' : mission.heroId);
      assert.ok(ending.dialogue.fr && ending.dialogue.en);
    } else assert.equal(ending.type, 'anchor');
    assert.ok(mission.source.startsWith(['Nexus de Convergence', ...districtWorlds].includes(mission.universe) ? 'src/game/' : `${getDlcManifest(mission.universe).directory}/data/`));
    for (const step of mission.steps) {
      assert.ok(step.text.fr.length > 10 && step.text.en.length > 10);
      if (step.type === 'npc') assert.ok(residents.some(hero => hero.id === step.targetId));
      if (step.type === 'exhibit') assert.ok(exhibits.some(item => item.id === step.targetId));
      if (step.type === 'decision') {
        assert.equal(step.choices.filter(item => item.valid).length, step.id === 'recall' ? 1 : 2);
        assert.equal(step.choices.filter(item => !item.valid).length, step.id === 'recall' ? 2 : 1);
        for (const item of step.choices) assert.ok(item.result.fr && item.result.en && item.label.fr && item.label.en);
      }
    }
  }
});
test('DLC cases remain in their own districts and respect the exact owned incarnation', () => {
  for (const [universe, heroId] of [['Halo', 'masterchief'], ['Alien', 'ripley']]) {
    const ownContext = contextFor(universe);
    const cases = getMosaicCharacterMissionCatalog({ ...ownContext, unlockedHeroIds: [heroId] });
    assert.equal(cases.length, 2);
    assert.ok(cases.every(mission => mission.universe === universe && mission.heroId === heroId));
    assert.equal(getMosaicCharacterMissionCatalog({ ...ownContext, unlockedHeroIds: ['ripley_aliens'] }).length, 0);
    assert.equal(getMosaicCharacterMissionCatalog({ ...ownContext, residents: ownContext.residents.filter(hero => hero.id !== heroId) }).length, 0);
    assert.equal(getMosaicCharacterMissionCatalog({ ...ownContext, anchor: { ...ownContext.anchor, universe: 'Nexus de Convergence' } }).length, 0);
    assert.ok(cases.every(mission => mission.continuity.fr && mission.continuity.en));
  }
});
test('availability requires current district, owned sender, residents and every required exhibit', () => {
  assert.equal(getMosaicCharacterMissionCatalog({ ...context, unlockedHeroIds: [] }).length, 0);
  assert.equal(getMosaicCharacterMissionCatalog({ ...context, district: { ...context.district, universe: 'Halo' } }).length, 0);
  assert.equal(getMosaicCharacterMissionCatalog({ ...context, anchor: { ...anchor, action: 'talk' } }).length, 0);
  assert.deepEqual(new Set(getMosaicCharacterMissionCatalog({ ...context, unlockedHeroIds: ['player_anchor'] }).map(mission => mission.heroId)), new Set(['player_anchor']));
  const removed = getMosaicCharacterMissionCatalog({ ...context, exhibits: exhibits.filter(item => item.id !== 'nexus_anchor_coil') });
  assert.ok(!removed.some(mission => !mission.requiresMissionId && ['player_anchor', 'arca_mirelle'].includes(mission.heroId)));
  assert.ok(removed.some(mission => mission.heroId === 'arca_sable'));
});
function finishedPrerequisite(mission, route) {
  let progress = normalizeMosaicCharacterMissions();
  if (!mission.requiresMissionId) return progress;
  const previous = allCatalog.find(item => item.id === mission.requiresMissionId);
  assert.ok(previous, 'The prerequisite must be a real, available source contract');
  progress = finishedPrerequisite(previous, route);
  progress = startMosaicCharacterMission(progress, previous).progress;
  for (const step of previous.steps) {
    const selected = getMosaicCharacterMissionObjective(progress, previous).step;
    for (const point of selected.walk?.points || []) {
      const moved = advanceMosaicCharacterMissionWalk(progress, previous, {
        districtId: previous.districtId, from: { x: point.x - 2, y: point.y }, to: point,
        elapsedMs: 1000 / 60, distance: 2, speed: 2.35
      });
      assert.equal(moved.changed, true);
      progress = moved.progress;
    }
    progress = step.type === 'decision'
      ? resolveMosaicCharacterMission(progress, previous, step.choices.filter(item => item.valid)[route].id).progress
      : advanceMosaicCharacterMission(progress, previous, resolved(progress, previous)).progress;
  }
  assert.equal(progress.records[previous.id].completed, true);
  return progress;
}
for (const mission of allCatalog) {
  for (const originRoute of mission.requiresMissionId ? [0, 1] : [null]) {
  for (const route of [0, 1]) test(`${mission.id}: origin ${originRoute}, physical steps, conclusion ${route + 1}, saved receipt and repeat refusal`, () => {
    const { district, anchor } = contextFor(mission.universe);
    let progress = startMosaicCharacterMission(finishedPrerequisite(mission, originRoute), mission).progress;
    const state = { player: { x: 820, y: 760, speed: 2.35 }, keys: {}, npcs: [], obstacles: [] };
    const buildings = getMosaicLayoutObstacles(getMosaicCityLayout(district));
    const residentCache = new Map();
    let moved = 0;
    for (let index = 0; index < mission.steps.length; index++) {
      let { objective, zones, propZones, npcs } = sceneFor(progress, mission, residentCache);
      assert.equal(objective.index, index);
      assert.equal(progress.records[mission.id].completed, false);
      if (objective.step.type === 'decision') {
        const before = JSON.stringify(progress), invalid = objective.step.choices.find(item => !item.valid);
        const wrong = resolveMosaicCharacterMission(progress, mission, invalid.id);
        assert.equal(wrong.changed, false); assert.equal(JSON.stringify(wrong.progress), before);
        if (objective.step.id === 'recall') {
          const originalChoice = progress.records[mission.id].choiceId;
          const path = mission.steps[index - 1].byChoice[originalChoice].walk.points;
          const expected = Number(objective.text.match(/\d+/)[0]);
          assert.deepEqual(objective.step.choices.find(answer => answer.valid).label, path[expected - 1].label);
          for (const option of objective.step.choices.filter(answer => !answer.valid)) {
            const retry = resolveMosaicCharacterMission(progress, mission, option.id, 'en');
            assert.equal(retry.feedback, option.result.en);
            assert.equal(JSON.stringify(retry.progress), before);
          }
          progress = resolveMosaicCharacterMission(progress, mission, objective.step.choices.find(answer => answer.valid).id).progress;
          assert.equal(progress.records[mission.id].choiceId, originalChoice);
          assert.deepEqual(getMosaicCharacterMissionObjective(progress, mission).step.dialogue, mission.steps[index + 1].byChoice[originalChoice].dialogue);
        } else progress = resolveMosaicCharacterMission(progress, mission, objective.step.choices.filter(item => item.valid)[route].id).progress;
      } else {
        if (objective.walk) {
          const previousSteps = [...progress.records[mission.id].completedStepIds];
          const beforeWalk = JSON.stringify(progress);
          assert.equal(advanceMosaicCharacterMission(progress, mission, resolved(progress, mission)).reason, 'walk_pending');
          assert.equal(JSON.stringify(progress), beforeWalk, 'an interaction alone cannot invent a route');
          while (!getMosaicCharacterMissionObjective(progress, mission).walk.completed) {
            const currentScene = sceneFor(progress, mission, residentCache), target = currentScene.objective.walk.next;
            state.npcs = currentScene.npcs;
            state.obstacles = getMosaicSceneObstacles(district, [...currentScene.zones, ...currentScene.propZones]).concat(buildings);
            state.destination = { x: target.x, y: target.y }; state.destinationRoute = null;
            state.pendingInteraction = { type: 'zone', id: currentScene.objective.targetId };
            let earned = false;
            for (let tick = 0; tick < 1600 && !earned; tick++) {
              const from = { x: state.player.x, y: state.player.y };
              const distance = advanceMosaicPlayer(state, district, 1000 / 60);
              moved += distance;
              const result = advanceMosaicCharacterMissionWalk(progress, mission,
                { districtId: district.id, from, to: state.player, distance, elapsedMs: 1000 / 60, speed: state.player.speed });
              if (result.changed) { progress = result.progress; earned = true; }
            }
            assert.ok(earned, `${mission.id} ordinary walking must reach checkpoint ${target.id}`);
            assert.deepEqual(progress.records[mission.id].completedStepIds, previousSteps);
            const savedWalk = getMosaicCharacterMissionObjective(progress, mission).walk;
            const restored = normalizeMosaicCharacterMissions(sanitizeSaveCore({ activityProgress: { mosaicCharacterMissions: progress } }).activityProgress.mosaicCharacterMissions);
            assert.deepEqual(getMosaicCharacterMissionObjective(restored, mission).walk, savedWalk);
            progress = restored;
          }
          ({ objective, zones, propZones, npcs } = sceneFor(progress, mission, residentCache));
        }
        const preferred = { type: objective.targetType, id: objective.targetId };
        state.npcs = npcs; state.obstacles = getMosaicSceneObstacles(district, [...zones, ...propZones]).concat(buildings);
        state.destination = preferred.type === 'npc' ? npcs.find(npc => npc.hero.id === preferred.id) : getMosaicZoneAnchor(zones.find(zone => zone.id === preferred.id));
        state.pendingInteraction = preferred;
        let interaction = resolveMosaicInteraction(state.player, { zones, npcs }, preferred);
        for (let tick = 0; tick < 1600 && !interaction; tick++) {
          const distance = advanceMosaicPlayer(state, district, 1000 / 60);
          assert.ok(distance <= 2.35 + 1e-7);
          moved += distance;
          interaction = resolveMosaicInteraction(state.player, { zones, npcs }, preferred);
        }
        assert.ok(interaction, `ordinary walking must reach ${objective.step.id}`);
        const next = advanceMosaicCharacterMission(progress, mission, interaction);
        assert.equal(next.changed, true); progress = next.progress;
      }
      // Preserve state through the real save sanitizer at every checkpoint.
      const save = sanitizeSaveCore(JSON.parse(JSON.stringify({ gold: 37, inventory: ['retained'], activityProgress: { mosaicCharacterMissions: progress } })));
      assert.equal(save.gold, 37); assert.deepEqual(save.inventory, ['retained']);
      assert.deepEqual(save.activityProgress.mosaicCharacterMissions, progress);
      progress = normalizeMosaicCharacterMissions(save.activityProgress.mosaicCharacterMissions);
    }
    assert.ok(moved > 200);
    assert.equal(progress.activeId, null);
    assert.equal(getMosaicCharacterMissionObjective(progress, mission).status, 'completed');
    assert.equal(startMosaicCharacterMission(progress, mission).changed, false);
    assert.equal(advanceMosaicCharacterMission(progress, mission, { type: 'zone', id: anchor.id, target: anchor, distance: 0 }).changed, false);
    assert.equal(getMosaicCharacterMissionZones(progress, allCatalog).length, 0);
  });
  }
}

test('follow-ups require the full preceding report, preserve its choice, and change both physical destinations', () => {
  for (const mission of allCatalog.filter(item => item.requiresMissionId)) {
    const empty = normalizeMosaicCharacterMissions();
    assert.equal(getMosaicCharacterMissionObjective(empty, mission).status, 'locked');
    const refused = startMosaicCharacterMission(empty, mission);
    assert.equal(refused.reason, 'locked'); assert.equal(refused.progress, empty);
    assert.equal(getMosaicCharacterMissionZones({ ...empty, activeId: mission.id }, allCatalog).length, 0);
    const origins = [];
    for (const route of [0, 1]) {
      const completed = finishedPrerequisite(mission, route);
      const previous = completed.records[mission.requiresMissionId];
      const beforeReport = structuredClone(completed);
      beforeReport.records[mission.requiresMissionId].completedStepIds.pop();
      beforeReport.records[mission.requiresMissionId].completed = false;
      assert.equal(startMosaicCharacterMission(beforeReport, mission).reason, 'locked');
      let progress = startMosaicCharacterMission(completed, mission).progress;
      assert.deepEqual(progress.records[mission.requiresMissionId], previous);
      assert.equal(progress.records[mission.id].originChoiceId, previous.choiceId);
      progress = advanceMosaicCharacterMission(progress, mission, resolved(progress, mission)).progress;
      const zone = getMosaicCharacterMissionZones(progress, allCatalog)[0];
      assert.ok(zone); origins.push([zone.x, zone.y]);
      // Even a valid alternate receipt cannot silently rewrite an accepted route.
      const divergent = structuredClone(progress);
      divergent.records[mission.requiresMissionId] = finishedPrerequisite(mission, 1 - route).records[mission.requiresMissionId];
      assert.equal(getMosaicCharacterMissionObjective(divergent, mission).status, 'unavailable');
      assert.equal(startMosaicCharacterMission(divergent, mission).progress, divergent);
      const forged = structuredClone(completed);
      forged.records[mission.requiresMissionId].completedStepIds = ['report'];
      assert.equal(startMosaicCharacterMission(forged, mission).reason, 'locked');
      while (getMosaicCharacterMissionObjective(progress, mission).step.type !== 'decision') {
        progress = advanceMosaicCharacterMission(progress, mission, resolved(progress, mission)).progress;
      }
      const destinations = ['apply', 'hold'].map(choiceId => {
        const chosen = resolveMosaicCharacterMission(progress, mission, choiceId).progress;
        assert.equal(chosen.records[mission.id].completed, false, 'A choice alone is not a completed intervention');
        const target = getMosaicCharacterMissionZones(chosen, allCatalog)[0];
        assert.ok(target);
        const selected = getMosaicCharacterMissionObjective(chosen, mission).step;
        // A route can share its departure with the alternative. Its complete
        // ordered journey must still differ, not only the wording of a choice.
        return selected.walk ? selected.walk.points.map(point => [point.x, point.y]) : [target.x, target.y];
      });
      assert.notDeepEqual(destinations[0], destinations[1], 'Both decisions require different in-world checks');
    }
    assert.notDeepEqual(origins[0], origins[1], 'The previous ending must change the next physical route');
  }
});
test('remote, forged, mismatched and unordered interactions cannot record evidence', () => {
  const mission = catalog.find(item => item.heroId === 'arca_bastion');
  const progress = startMosaicCharacterMission(normalizeMosaicCharacterMissions(), mission).progress;
  const event = resolved(progress, mission);
  for (const invalid of [null, { id: event.id }, ...[undefined, -1, Infinity, NaN, 58.001].map(distance => ({ ...event, distance })),
    { ...event, id: 'other' }, { ...event, target: { ...event.target, hero: { ...event.target.hero, universe: 'Other' } } },
    { type: 'zone', id: anchor.id, target: anchor, distance: 0 }]) {
    assert.equal(advanceMosaicCharacterMission(progress, mission, invalid).changed, false);
  }
  assert.equal(resolveMosaicCharacterMission(progress, mission, 'name-debt').changed, false);
  assert.equal(advanceMosaicCharacterMission(normalizeMosaicCharacterMissions(), mission, event).changed, false);
});

function atNewRoute(choiceIndex = 0, missionId = 'city-anchor-shared-beacon-v1', originRoute = 0) {
  const mission = allCatalog.find(item => item.id === missionId);
  let progress = startMosaicCharacterMission(finishedPrerequisite(mission, originRoute), mission).progress;
  while (!getMosaicCharacterMissionObjective(progress, mission).walk) {
    const current = getMosaicCharacterMissionObjective(progress, mission).step;
    assert.ok(current && !current.walk, mission.id + ' missing or invalid journey');
    const before = progress;
    progress = current.type === 'decision'
      ? resolveMosaicCharacterMission(progress, mission, current.choices.filter(choice => choice.valid)[choiceIndex].id).progress
      : advanceMosaicCharacterMission(progress, mission, resolved(progress, mission)).progress;
    assert.notEqual(progress, before, mission.id + ' blocked on ' + current.id);
  }
  return { mission, progress, step: getMosaicCharacterMissionObjective(progress, mission).step };
}

const handovers = allCatalog.filter(mission => mission.requiresMissionId && mission.steps.some(step => step.type === 'npc' && step.byChoice));
test('six returning residents answer in person according to the chosen follow-up route', () => {
  assert.deepEqual(new Set(handovers.map(mission => mission.heroId)),
    new Set(['arca_loom', 'arca_marrow', 'arca_elyra', 'arca_oryn', 'ixo_9', 'brokk_embervein']));
});
for (const source of handovers) test(source.id + ' · the last checkpoint, delivery and reply are separate, persistent actions', () => {
  const replies = { fr: new Set(), en: new Set() };
  for (const origin of [0, 1]) for (const branch of [0, 1]) {
    const { mission, progress, step } = atNewRoute(branch, source.id, origin);
    let current = progress;
    const holding = step.cargo?.action === 'deliver';
    assert.equal(holding, source.universe === 'Nexus de Convergence');
    const carried = getMosaicCharacterMissionCargo(progress);
    assert.equal(carried?.id, step.cargo?.id);
    const reload = value => normalizeMosaicCharacterMissions(sanitizeSaveCore(JSON.parse(JSON.stringify({
      activityProgress: { mosaicCharacterMissions: value }
    }))).activityProgress.mosaicCharacterMissions);
    for (const point of step.walk.points) {
      assert.equal(advanceMosaicCharacterMission(current, mission, resolved(current, mission)).reason, 'walk_pending');
      const result = advanceMosaicCharacterMissionWalk(current, mission, {
        districtId: mission.districtId, from: { x: point.x - 2, y: point.y }, to: point,
        elapsedMs: 1000 / 60, distance: 2, speed: 2.35
      });
      assert.equal(result.changed, true);
      current = reload(result.progress);
      assert.deepEqual(getMosaicCharacterMissionCargo(current), carried, 'Walking alone must never deliver cargo');
    }
    current = reload(advanceMosaicCharacterMission(current, mission, resolved(current, mission)).progress);
    assert.equal(getMosaicCharacterMissionCargo(current), null);
    const meet = getMosaicCharacterMissionObjective(current, mission);
    assert.equal(meet.targetId, source.heroId);
    assert.equal(meet.status, 'active');
    for (const lang of ['fr', 'en']) {
      const result = advanceMosaicCharacterMission(current, mission, resolved(current, mission), lang);
      assert.ok(result.changed);
      assert.equal(result.feedback, meet.step.dialogue[lang]);
      replies[lang].add(result.feedback);
      const final = reload(result.progress);
      const objective = getMosaicCharacterMissionObjective(final, mission, lang);
      assert.equal(objective.status, holding ? 'completed' : 'active');
      if (!holding) assert.equal(objective.targetId, mission.anchorId);
      const story = getCityContractStory({ mission, progress: final, objective, lang });
      assert.equal(story.latest.dialogue, result.feedback, 'The journal must replay the chosen reply in the current language');
      assert.deepEqual(final.records[mission.requiresMissionId], progress.records[mission.requiresMissionId]);
    }
  }
  for (const lines of Object.values(replies)) assert.equal(lines.size, 2);
});

test('all route objects keep their mission and step identity at every checkpoint, across save and after the final operation', () => {
  for (const authored of catalog.filter(mission => mission.contentFile === 'src/game/mosaicCityRoutes.js')) {
    for (const origin of [0, 1]) for (const branch of [0, 1]) {
      let { mission, step, progress } = atNewRoute(branch, authored.id, origin);
      const expectedId = `${mission.id}::${step.id}`;
      const assertObject = (current, completed = false) => {
        const walk = getMosaicMissionWalkProgress(mission, step, current.records[mission.id]);
        for (const lang of ['fr', 'en']) {
          const object = getMosaicCharacterMissionWorldObjects(current, catalog, [], lang)
            .find(item => item.missionId === mission.id && item.stepId === step.id);
          assert.ok(object, `${expectedId} checkpoint ${walk.visited} must retain its world object`);
          assert.equal(object.id, expectedId);
          assert.equal(object.targetId, expectedId);
          assert.equal(object.sourceType, 'marker');
          assert.equal(object.universe, mission.universe);
          assert.equal(object.kind, step.operation.kind);
          assert.equal(object.label, step.operation.label[lang]);
          assert.equal(object.completedText, step.operation.completedText[lang]);
          assert.equal(object.appearance, step.operation.appearance);
          assert.equal(object.completed, completed);
          assert.equal(object.active, !completed);
          assert.equal(object.sequence, completed ? current.records[mission.id].operationReceipts[step.id].sequence : 0);
          assert.deepEqual({ x: object.x, y: object.y }, completed
            ? { x: step.x, y: step.y } : { x: walk.next.x, y: walk.next.y });
          assert.equal(object.propName, !completed && !walk.completed ? walk.next.label[lang] : step.operation.propName[lang]);
          assert.equal(object.statusLabel, completed ? lang === 'fr' ? 'Balisé' : 'Marked'
            : walk.completed ? step.operation.label[lang]
              : lang === 'fr' ? `Parcours ${walk.visited}/${walk.total} · rejoindre ce repère`
                : `Route ${walk.visited}/${walk.total} · reach this marker`);
        }
      };
      assertObject(progress);
      for (const point of step.walk.points) {
        const moved = advanceMosaicCharacterMissionWalk(progress, mission, {
          districtId: mission.districtId, from: { x: point.x - 2, y: point.y }, to: point,
          elapsedMs: 1000 / 60, distance: 2, speed: 2.35
        });
        assert.equal(moved.changed, true);
        progress = moved.progress;
        assertObject(progress);
        progress = normalizeMosaicCharacterMissions(sanitizeSaveCore({ activityProgress: {
          mosaicCharacterMissions: progress
        } }).activityProgress.mosaicCharacterMissions);
        assertObject(progress);
      }
      const completed = advanceMosaicCharacterMission(progress, mission, resolved(progress, mission));
      assert.equal(completed.changed, true);
      assertObject(completed.progress, true);
    }
  }
});

test('ordered reconnaissance rejects idle, remote, discontinuous, overlong and foreign movement samples without mutation', () => {
  const { mission, step, progress } = atNewRoute();
  const point = getMosaicMissionWalkSpec(step).points[0];
  const valid = { districtId: mission.districtId, from: { x: point.x - 2, y: point.y },
    to: { x: point.x, y: point.y }, elapsedMs: 1000 / 60, distance: 2, speed: 2.35 };
  const before = JSON.stringify(progress);
  const refused = [null, { ...valid, districtId: 'universe-halo' }, { ...valid, from: valid.to, distance: 0 },
    { ...valid, elapsedMs: 0 }, { ...valid, elapsedMs: 51 }, { ...valid, elapsedMs: NaN },
    { ...valid, from: { x: point.x - 900, y: point.y }, distance: 900 },
    { ...valid, distance: 3 }, { ...valid, speed: Infinity },
    { ...valid, from: { x: 0, y: 0 }, to: { x: 2, y: 0 } },
    { ...valid, from: { x: step.walk.points[1].x - 2, y: step.walk.points[1].y }, to: step.walk.points[1] }];
  for (const sample of refused) {
    assert.equal(advanceMosaicCharacterMissionWalk(progress, mission, sample).changed, false);
    assert.equal(JSON.stringify(progress), before);
  }
  for (const altered of [{ ...progress, activeId: null }, { ...progress, activeId: 'other-contract' }]) {
    assert.equal(advanceMosaicCharacterMissionWalk(altered, mission, valid).changed, false);
  }
  const result = advanceMosaicCharacterMissionWalk(progress, mission, valid);
  assert.equal(result.changed, true); assert.equal(result.walk.visited, 1);
  assert.equal(JSON.stringify(progress), before);
  assert.deepEqual(result.progress.records[mission.id].operationReceipts, progress.records[mission.id].operationReceipts);
  assert.deepEqual(result.progress.records[mission.id].completedStepIds, progress.records[mission.id].completedStepIds);
  assert.equal(advanceMosaicCharacterMissionWalk(result.progress, mission, valid).changed, false, 'the same place is not the next checkpoint');
});

test('route geometry, branch and inherited identity own checkpoints; incompatible receipts are retained but cannot illuminate a finished route', () => {
  const { mission, step, progress } = atNewRoute();
  const saved = progress.records[mission.id];
  let receipt = null;
  for (const point of step.walk.points) {
    receipt = recordMosaicMissionWalk(mission, step,
      { ...saved, walkReceipts: { [step.id]: receipt } },
      { districtId: mission.districtId, from: { x: point.x - 2, y: point.y }, to: point,
        elapsedMs: 1000 / 60, distance: 2, speed: 2.35 });
    assert.ok(receipt);
  }
  const complete = structuredClone(progress);
  complete.records[mission.id].walkReceipts = { [step.id]: receipt, futurePackWalk: { futureField: 'retained' } };
  const ready = getMosaicCharacterMissionObjective(complete, mission);
  assert.equal(ready.walk.completed, true);
  const result = advanceMosaicCharacterMission(complete, mission, resolved(complete, mission));
  assert.equal(result.changed, true);
  assert.deepEqual(result.progress.records[mission.id].operationReceipts[step.id].walkPointIds, step.walk.points.map(point => point.id));
  const completedObject = getMosaicCharacterMissionWorldObjects(result.progress, catalog).find(object => object.stepId === step.id);
  assert.equal(completedObject.completed, true);
  const invalidReceipts = [
    { ...receipt, missionId: 'other' }, { ...receipt, districtId: 'universe-halo' },
    { ...receipt, originChoiceId: 'ask-review' }, { ...receipt, originStoryRevision: 1 },
    { ...receipt, branchChoiceId: 'hold' }, { ...receipt, points: [...receipt.points].reverse() },
    { ...receipt, points: receipt.points.map((point, index) => index ? point : { ...point, x: point.x + 1 }) }
  ];
  for (const invalid of invalidReceipts) {
    const tampered = structuredClone(result.progress);
    tampered.records[mission.id].walkReceipts[step.id] = invalid;
    assert.equal(getMosaicMissionWalkProgress(mission, step, tampered.records[mission.id]).visited, 0);
    assert.ok(!getMosaicCharacterMissionWorldObjects(tampered, catalog).some(object => object.stepId === step.id && object.completed));
    assert.deepEqual(normalizeMosaicCharacterMissions(tampered).records[mission.id].walkReceipts, tampered.records[mission.id].walkReceipts);
  }
  const restored = normalizeMosaicCharacterMissions(sanitizeSaveCore({ activityProgress: { mosaicCharacterMissions: complete } }).activityProgress.mosaicCharacterMissions);
  assert.deepEqual(restored.records[mission.id].walkReceipts, complete.records[mission.id].walkReceipts);
  assert.equal(getMosaicCharacterMissionObjective({ ...restored, activeId: null }, mission).walk.visited, 4);
  assert.equal(recordMosaicMissionWalk(mission, step, complete.records[mission.id], { districtId: mission.districtId }), null);
});

test('malformed or overlapping walking places cannot turn a single presence into a route', () => {
  const { step } = atNewRoute();
  for (const walk of [null, { points: [] }, { points: [step.walk.points[0]] },
    { points: [...step.walk.points, ...step.walk.points] },
    { points: step.walk.points.map((point, index) => index === 1 ? { ...point, x: step.walk.points[0].x, y: step.walk.points[0].y } : point) },
    { points: step.walk.points.map((point, index) => index ? point : { ...point, label: { fr: 'Seul' } }) },
    { points: step.walk.points.map((point, index) => index ? point : { ...point, x: NaN }) }
  ]) assert.equal(getMosaicMissionWalkSpec({ ...step, walk }), null);
  assert.equal(getMosaicMissionWalkSpec({ ...step, type: 'npc' }), null);
  assert.equal(getMosaicMissionWalkSpec({ ...step, x: step.x + 1 }), null);
});
test('switching missions pauses one dossier without losing its completed steps or choices', () => {
  let progress = startMosaicCharacterMission(normalizeMosaicCharacterMissions(), catalog[0]).progress;
  progress = advanceMosaicCharacterMission(progress, catalog[0], resolved(progress, catalog[0])).progress;
  const first = structuredClone(progress.records[catalog[0].id]);
  progress = startMosaicCharacterMission(progress, catalog[1]).progress;
  assert.equal(getMosaicCharacterMissionObjective(progress, catalog[0]).status, 'paused');
  assert.equal(advanceMosaicCharacterMission(progress, catalog[0], resolved(progress, catalog[0])).changed, false);
  progress = startMosaicCharacterMission(progress, catalog[0]).progress;
  assert.deepEqual(progress.records[catalog[0].id], first);
});
test('unknown DLC records survive normalization; reordered steps and invalid conclusions cannot masquerade as completed', () => {
  const future = { heroId: 'future-guest', universe: 'Absent DLC', districtId: 'future-district', completedStepIds: ['welcome'], choiceId: null,
    completed: false, futureField: { keep: true } };
  const progress = normalizeMosaicCharacterMissions({ activeId: 'future-case', records: { 'future-case': future }, futureVersion: 4 });
  assert.deepEqual(progress.records['future-case'], future); assert.equal(progress.futureVersion, 4);
  const mission = catalog[0];
  for (const record of [
    { completedStepIds: ['report'], completed: true },
    { completedStepIds: mission.steps.map(step => step.id), completed: true, choiceId: 'replace-origin' },
    { completedStepIds: mission.steps.slice(0, 2).map(step => step.id), completed: true }
  ]) {
    const corrupt = normalizeMosaicCharacterMissions({ activeId: mission.id, records: { [mission.id]: {
      heroId: mission.heroId, universe: mission.universe, districtId: mission.districtId, ...record
    } } });
    assert.equal(getMosaicCharacterMissionObjective(corrupt, mission).status, 'unavailable');
    assert.equal(startMosaicCharacterMission(corrupt, mission).changed, false);
  }
  assert.equal(MOSAIC_CHARACTER_MISSIONS.length, allCatalog.length);
});

const newContracts = allCatalog.filter(m => m.contentFile === 'src/game/mosaicOriginalContracts.js');
test('the new contracts carry the exact local identities, bilingual directions and district landmarks', () => {
  assert.equal(newContracts.length, 18);
  for (const lang of ['fr', 'en']) {
    const titles = new Set(), lookouts = new Set();
    for (const m of newContracts) {
      const district = contextFor(m.universe).district;
      district.place = getUniverseHubPlace(m.universe, lang);
      assert.equal(m.location[lang], district.place.name);
      assert.ok(m.sourceRefs.includes('src/game/originalUniversesManifest.json#' + district.place.stageId));
      titles.add(m.title[lang]);
      lookouts.add(getCityAtlas(district, {}, lang).views[0].title);
      const choices = m.steps.find(step => step.type === 'decision').choices.filter(c => c.valid);
      const replies = new Set();
      for (const option of choices) {
        const walk = m.steps.find(step => step.walk).byChoice[option.id];
        assert.ok(getMosaicMissionWalkSpec(walk));
        assert.ok(walk.walk.points.every(point => point.label[lang]));
        const reply = m.steps.find(step => step.type === 'npc' && step.byChoice).byChoice[option.id];
        assert.ok(reply.dialogue[lang]);
        replies.add(reply.dialogue[lang]);
      }
      assert.equal(replies.size, 2);
    }
    assert.equal(titles.size, newContracts.length);
    assert.equal(lookouts.size, newContracts.length);
  }
});
for (const [universe, sender, item] of [
  ...newContracts.map(m => [m.universe, m.heroId, m.steps[1].targetId]),
  ['Ilyr Concordat', 'ixo_9', 'alien_nym_consensus_node'],
  ['Valedor: The Shattered Crown', 'brokk_embervein', 'fantasy_mithral_anvil_shard']
]) test(sender + ' · only the local resident, inspected exhibit, chosen walk and return can unlock transmission', () => {
  const scene = contextFor(universe);
  const [mission] = getMosaicCharacterMissionCatalog({ ...scene, unlockedHeroIds: [sender] });
  assert.equal(mission.heroId, sender);
  assert.equal(mission.steps[1].targetId, item);
  for (const unavailable of [
    { unlockedHeroIds: scene.unlockedHeroIds.filter(id => id !== sender) },
    { residents: scene.residents.filter(hero => hero.id !== sender) },
    { exhibits: scene.exhibits.filter(entry => entry.id !== item) }
  ]) assert.ok(!getMosaicCharacterMissionCatalog({ ...scene, ...unavailable }).some(entry => entry.id === mission.id));

  const empty = normalizeMosaicCharacterMissions({ cityAtlas: { atrium: ['watch'] } });
  const hero = scene.residents.find(h => h.id === sender);
  const meeting = { type: 'npc', id: sender, target: { hero }, distance: 12 };
  assert.equal(acceptMosaicCharacterMissionRequest(empty, mission, { ...meeting, distance: 72 }).changed, false);
  assert.equal(acceptMosaicCharacterMissionRequest(empty, mission, { ...meeting,
    target: { hero: { ...hero, universe: 'Nexus de Convergence' } } }).changed, false);
  const routes = [];
  for (const [branch, lang] of ['fr', 'en'].entries()) {
    let progress = acceptMosaicCharacterMissionRequest(empty, mission, meeting, lang).progress;
    const objective = () => getMosaicCharacterMissionObjective(progress, mission, lang);
    const interact = () => {
      const hit = resolved(progress, mission);
      assert.equal(advanceMosaicCharacterMission(progress, mission, { ...hit, distance: 100 }, lang).progress, progress);
      const next = advanceMosaicCharacterMission(progress, mission, hit, lang);
      assert.equal(next.changed, true);
      assert.ok(next.feedback);
      progress = next.progress;
    };
    const exhibit = resolved(progress, mission);
    assert.equal(advanceMosaicCharacterMission(progress, mission, { ...exhibit,
      target: { ...exhibit.target, exhibitId: 'unrelated' } }, lang).reason, 'wrong_target');
    interact();
    const repair = resolved(progress, mission);
    assert.equal(advanceMosaicCharacterMission(progress, mission, { ...repair,
      target: { ...repair.target, x: repair.target.x + 1 } }, lang).reason, 'wrong_target');
    interact();
    const selected = objective().step.choices.filter(c => c.valid)[branch];
    progress = resolveMosaicCharacterMission(progress, mission, selected.id, lang).progress;
    const step = objective().step;
    const route = getMosaicMissionWalkSpec(step).points;
    routes.push(route.map(p => [p.x, p.y]));
    if (returningWorlds.includes(universe)) assert.equal(route.length, 3);
    else assert.ok(route.length >= 2 && route.length <= 4);
    const carrying = getMosaicCharacterMissionCargo(progress, lang);
    assert.equal(carrying?.id, step.cargo?.id);
    assert.equal(advanceMosaicCharacterMission(progress, mission, resolved(progress, mission), lang).reason, 'walk_pending');
    const walk = point => advanceMosaicCharacterMissionWalk(progress, mission,
      { districtId: mission.districtId, from: { x: point.x - 2, y: point.y }, to: point,
        elapsedMs: 1000 / 60, distance: 2, speed: 2.35 }, lang);
    assert.equal(walk(route.at(-1)).changed, false);
    for (const [i, point] of route.entries()) {
      assert.ok(objective().text.includes(point.label[lang]));
      progress = walk(point).progress;
      progress = normalizeMosaicCharacterMissions(sanitizeSaveCore({ activityProgress: { mosaicCharacterMissions: progress } })
        .activityProgress.mosaicCharacterMissions);
      assert.equal(objective().walk.visited, i + 1);
      assert.deepEqual(getMosaicCharacterMissionCargo(progress, lang), carrying);
    }
    interact();
    assert.equal(objective().targetId, sender);
    assert.equal(getMosaicCharacterMissionCargo(progress, lang), null);
    const premature = { type: 'zone', target: scene.anchor, id: scene.anchor.id, distance: 0 };
    assert.equal(advanceMosaicCharacterMission(progress, mission, premature, lang).changed, false);
    interact();
    assert.equal(objective().targetId, scene.anchor.id);
    assert.equal(progress.records[mission.id].completed, false);
    interact();
    const saved = progress.records[mission.id];
    assert.equal(saved.completed, true);
    assert.equal(objective().resolution, selected.result[lang]);
    assert.equal(saved.operationReceipts[step.id].branchChoiceId, selected.id);
    assert.deepEqual(saved.operationReceipts[step.id].walkPointIds, route.map(p => p.id));
    assert.equal(saved.operationReceipts.report.targetId, scene.anchor.id);
    assert.deepEqual(progress.cityAtlas, empty.cityAtlas);
  }
  assert.notDeepEqual(routes[0], routes[1]);
});

test('an original-world delivery survives a district change, blocks a second pickup and rejects a stale route', () => {
  const { mission, step, progress } = atNewRoute(0, 'city-elara-breath-v1');
  const other = newContracts.find(m => m.id === 'city-oona-corner-v1');
  const first = getMosaicCharacterMissionCargo(progress, 'en');
  assert.equal(first.id, 'elara-breath');
  let next = startMosaicCharacterMission(progress, other).progress;
  for (const type of ['npc', 'exhibit']) {
    assert.equal(getMosaicCharacterMissionObjective(next, other).step.type, type);
    next = advanceMosaicCharacterMission(next, other, resolved(next, other)).progress;
  }
  const blocked = advanceMosaicCharacterMission(next, other, resolved(next, other));
  assert.equal(blocked.reason, 'cargo_occupied');
  assert.equal(blocked.progress, next);
  const saved = sanitizeSaveCore(JSON.parse(JSON.stringify({
    inventory: ['kept'], gold: 73, activityProgress: { mosaicCharacterMissions: next }
  })));
  assert.equal(saved.gold, 73);
  assert.deepEqual(saved.inventory, ['kept']);
  next = startMosaicCharacterMission(normalizeMosaicCharacterMissions(saved.activityProgress.mosaicCharacterMissions), mission).progress;
  assert.deepEqual(getMosaicCharacterMissionCargo(next, 'en'), first);
  const [point] = step.walk.points;
  const movement = { from: { x: point.x - 2, y: point.y }, to: point, elapsedMs: 1000 / 60, distance: 2, speed: 2.35 };
  assert.equal(advanceMosaicCharacterMissionWalk(next, mission, { ...movement, districtId: other.districtId }).changed, false);
  next = advanceMosaicCharacterMissionWalk(next, mission, { ...movement, districtId: mission.districtId }).progress;
  assert.equal(getMosaicCharacterMissionObjective(next, mission).walk.visited, 1);
  const stale = structuredClone(next);
  stale.records[mission.id].choiceId = 'yard';
  assert.equal(getMosaicCharacterMissionObjective(stale, mission).walk.visited, 0);
  assert.equal(advanceMosaicCharacterMission(stale, mission, resolved(stale, mission)).reason, 'walk_pending');
  assert.deepEqual(getMosaicCharacterMissionCargo(stale, 'en'), first);
});

test('every new pack case needs its own live sender and exhibit and offers two distinct journeys', () => {
  const cases = allCatalog.filter(m => guestWorlds.includes(m.universe) && !['Halo', 'Alien'].includes(m.universe));
  assert.equal(cases.length, 227);
  const orders = new Set(), itineraries = new Set();
  for (const mission of cases) {
    const { universe, heroId } = mission;
    const district = contextFor(universe);
    const hero = district.residents.find(h => h.id === heroId);
    const display = mission.steps.find(step => step.type === 'exhibit');
    assert.ok(district.exhibits.some(item => item.id === display.targetId && !item.owned));
    for (const hidden of [
      { unlockedHeroIds: [] }, { residents: [] },
      { exhibits: district.exhibits.filter(item => item.id !== display.targetId) }
    ]) assert.deepEqual(getMosaicCharacterMissionCatalog({ ...district, ...hidden }), [], universe);

    const empty = normalizeMosaicCharacterMissions();
    const live = { type: 'npc', id: heroId, target: { hero }, distance: 8 };
    assert.equal(acceptMosaicCharacterMissionRequest(empty, mission, { ...live, distance: 130 }).changed, false);
    const accepted = acceptMosaicCharacterMissionRequest(empty, mission, live);
    assert.equal(accepted.changed, true);
    assert.equal(getMosaicCharacterMissionObjective(accepted.progress, mission).index, 1);
    orders.add(mission.steps.slice(1, 4).map(step => step.type).join('/'));

    const routes = [];
    for (const [index, lang] of ['fr', 'en'].entries()) {
      const { step, progress } = atNewRoute(index, mission.id);
      const walk = getMosaicMissionWalkSpec(step);
      assert.ok(walk);
      routes.push(walk.points.map(point => [point.x, point.y]));
      itineraries.add(JSON.stringify(routes.at(-1)));
      assert.equal(getMosaicCharacterMissionCargo(progress, lang)?.id, step.cargo?.id);
      const active = getMosaicCharacterMissionObjective(progress, mission, lang);
      assert.ok(active.text.includes(walk.points[0].label[lang]));
      assert.equal(advanceMosaicCharacterMission(progress, mission, resolved(progress, mission)).reason, 'walk_pending');
      assert.equal(mission.location[lang], getUniverseHubPlace(universe, lang).name);
      const reply = mission.steps.find(item => item.id === 'witness');
      const [a, b] = Object.values(reply.byChoice);
      assert.notEqual(a.dialogue[lang], b.dialogue[lang]);
    }
    assert.notDeepEqual(routes[0], routes[1]);
    assert.notDeepEqual(routes[0].at(-1), routes[1].at(-1));
  }
  assert.equal(itineraries.size, 2 * cases.length);
  assert.deepEqual(orders, new Set(['marker/exhibit/decision', 'exhibit/marker/decision', 'exhibit/decision/marker']));
});

test('satellite investigations keep the walked evidence and the sender’s reply across a language change', () => {
  const cases = allCatalog.filter(({ universe }) => guestWorlds.includes(universe)
    && !getDlcManifest(universe).modules.some(module => module.path === 'data/mosaicUniversePlaces.js'));
  assert.equal(new Set(cases.map(m => m.universe)).size, 189);
  for (const mission of cases) for (const branch of [0, 1]) {
    const { step, progress: initial } = atNewRoute(branch, mission.id);
    const chosen = initial.records[mission.id].choiceId;
    const points = getMosaicMissionWalkSpec(step).points;
    const [before, after] = branch ? ['en', 'fr'] : ['fr', 'en'];
    let progress = initial;
    for (const [index, point] of points.entries()) {
      // Save on the first leg. The next clue and the quiz must refer to the
      // very same places even when the journal reopens in the other language.
      const lang = index ? after : before;
      const objective = getMosaicCharacterMissionObjective(progress, mission, lang);
      assert.equal(objective.walk.visited, index);
      assert.ok(objective.text.includes(point.label[lang]));
      assert.equal(getMosaicCharacterMissionCargo(progress, lang)?.label, step.cargo?.label[lang]);
      const move = advanceMosaicCharacterMissionWalk(progress, mission, {
        districtId: mission.districtId, from: { x: point.x - 2, y: point.y }, to: point,
        distance: 2, speed: 2.35, elapsedMs: 1000 / 60
      }, lang);
      assert.ok(move.changed);
      progress = normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(move.progress)));
    }
    const delivery = advanceMosaicCharacterMission(progress, mission, resolved(progress, mission), after);
    assert.ok(delivery.changed);
    assert.equal(getMosaicCharacterMissionCargo(delivery.progress, after), null);
    const quiz = getMosaicCharacterMissionObjective(delivery.progress, mission, after).step;
    assert.equal(quiz.id, 'recall');
    for (const lang of ['fr', 'en']) {
      const labels = quiz.choices.map(answer => answer.label[lang]);
      assert.equal(new Set(labels).size, points.length);
      assert.deepEqual(new Set(labels), new Set(points.map(point => point.label[lang])));
    }
    const answer = quiz.choices.find(option => option.valid);
    const recalled = resolveMosaicCharacterMission(delivery.progress, mission, answer.id, after);
    assert.equal(recalled.progress.records[mission.id].choiceId, chosen);
    const reply = advanceMosaicCharacterMission(recalled.progress, mission, resolved(recalled.progress, mission), after);
    assert.ok(reply.changed);
    assert.equal(reply.feedback, mission.steps.at(-2).byChoice[chosen].dialogue[after]);
    assert.equal(getMosaicCharacterMissionObjective(reply.progress, mission, before).targetId, mission.anchorId);
  }
});

test('field investigations keep their six distinct bilingual route clues near the named scenery', () => {
  const worlds = [
    'Elvira', 'Evolution', 'Evolution: The Animated Series', 'House of 1000 Corpses',
    'How to Make a Monster', 'Kazaam', 'Killer Tomatoes from Outer Space', 'Kung Pow',
    'Les Chevaliers du Fiel', 'Minions', 'Nicolas et Pimprenelle', 'Noelle Perna',
    'Nyan Cat', 'Onechanbara', 'Pee-wee', 'Re-Animator',
    'Repo! The Genetic Opera', 'Rocky Horror Picture Show', 'Samantha Oups!', 'Seaman',
    'Sinister', 'Siren Head', 'Spawn', 'Superhero Movie',
    'Tanya the Evil', 'Terrifier', 'The Collector', 'The Creator',
    'The Expendables', 'The Purge', 'The Silence of the Lambs', 'Toxic Avenger',
    'Universal Soldier', 'Virus', 'Wrong Turn', 'Zombi',
    '28 Days Later', 'Alien 3', 'Alien Resurrection', 'Alien vs Predator',
    'Alien: Covenant', 'Alien: Romulus', 'Altered Beast', 'Ash vs Evil Dead',
    "Assassin's Creed", 'Asterix & Obelix', 'Attack on Titan', "Avatar (Na'vi)",
    'Banlieue 13', 'Battle Royale', 'Ben 10', 'Blade Runner',
    'Borderlands', 'Breaking Bad', 'Buffy the Vampire Slayer', 'Camera Cafe',
    'Charmed', 'Chicken Run', 'Cloverfield', 'Croc',
    'Cthulhu', 'Cyberpunk', 'Dandadan', 'Evil Dead',
    'Famille Pirate', 'Godzilla The Animated Series', 'Gremlins', 'Home Alone',
    'Ice Age', 'Inside Out', 'Jet Set Radio', 'John Wick',
    'Joker New 52', 'Kill Bill', 'Killzone', 'La Casa de Papel',
    'La Cite de la Peur', 'Legacy of Kain', 'Les Visiteurs', 'Lilo & Stitch',
    'LittleBigPlanet', 'M3GAN', 'Mad Max: Fury Road', 'Men in Black',
    'Metal Gear Rising', 'Mr. Bean', 'Oddworld', 'Parasite Eve',
    'Pirates of the Caribbean', 'Predator 2', 'Prey', 'Psycho-Pass',
    'REC', 'RoboCop', 'Roger Rabbit', 'SCP Foundation',
    'Secret of Monkey Island', 'Shaun of the Dead', 'Silent Hill f', 'Small Soldiers',
    'Soul Calibur', 'Squid Game', 'Starship Troopers', 'Steins;Gate',
    'Streets of Rage', 'Team Fortress 2', 'Tekken', 'Téléchat',
    'Terminator', 'The Conjuring', 'The Dark Knight', 'The Last of Us',
    'The Mummy', 'The Ring', 'The Thing', 'Tintin',
    'Titanfall 2', 'Tremors', 'Uzumaki', 'Voyage de Chihiro',
    'War of the Worlds', 'Yakuza', 'Zero Escape: The Nonary Games', 'Zombies Ate My Neighbors',
    'Buckethead'
  ];
  const operations = {};
  for (const universe of worlds) {
    const { district } = contextFor(universe);
    const mission = allCatalog.find(item => item.universe === universe);
    const field = mission.steps.find(s => s.id === 'field');
    const { kind } = field.operation;
    operations[kind] = (operations[kind] || 0) + 1;
    const { landmarks } = getMosaicCityLayout(district);
    const { sprites } = getCustomCityCore(district);
    const places = new Set();
    const routes = mission.steps.find(s => s.id === 'crossing').byChoice;
    for (const path of Object.values(routes)) {
      for (const point of path.walk.points) {
        const matches = landmarks.filter(({ id }) =>
          sceneryNamesEn[universe][id] === point.label.en && sprites[id]?.split(/[.·]/)[0].trim() === point.label.fr);
        assert.equal(matches.length, 1, universe + ' · ' + point.label.fr);
        const [spot] = matches;
        assert.ok(Math.hypot(spot.x - point.x, spot.y - point.y) <= 250, universe + ' · ' + spot.id);
        places.add(spot.id);
      }
    }
    assert.equal(places.size, 6, universe);
  }
  assert.deepEqual(operations, { recover: 47, repair: 22, beacon: 19, scan: 20, secure: 17 });
});
