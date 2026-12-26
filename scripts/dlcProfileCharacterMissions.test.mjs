import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import { ORIGINAL_CAMPAIGN_UNIVERSES } from '../src/game/originalUniverseWave.js';
import { DLC_PACK_MANIFESTS } from '../DLC/index.js';
import { MOSAIC_CHARACTER_MISSIONS, MOSAIC_CHARACTER_MISSION_LEGACY } from '../src/game/mosaicCharacterMissions.js';
import { createDlcProfileTransformer } from './dlcProfileTransform.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const missionPacks = DLC_PACK_MANIFESTS.filter(pack => pack.modules.some(module => module.path === 'data/mosaicCharacterMissions.js'));
const baseUniverses = ['Nexus de Convergence', ...ORIGINAL_CAMPAIGN_UNIVERSES];
const modulePath = 'data/mosaicCharacterMissions.js';
const adapterPath = 'src/game/mosaicCharacterMissions.js';

// Exercise the actual source transformation with uninstalled directories
// physically absent. This fixture makes no claim about export media payloads.
async function loadProfile(context, packIds) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'dlc-city-missions-'));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const transformer = createDlcProfileTransformer({ root, manifests: DLC_PACK_MANIFESTS, installedPackIds: packIds });
  await mkdir(path.join(directory, 'src/game'), { recursive: true });
  await writeFile(path.join(directory, 'package.json'), '{"type":"module"}\n');
  const source = await readFile(path.join(root, adapterPath), 'utf8');
  const result = transformer.transform(source, path.join(root, adapterPath));
  await writeFile(path.join(directory, adapterPath), result?.code || source);
  await copyFile(path.join(root, 'src/game/mosaicCityRuntime.js'), path.join(directory, 'src/game/mosaicCityRuntime.js'));
  await copyFile(path.join(root, 'src/game/mosaicCharacterFollowups.js'), path.join(directory, 'src/game/mosaicCharacterFollowups.js'));
  for (const dependency of ['mosaicCharacterStories.js', 'mosaicDistrictContracts.js', 'mosaicMissionOperations.js', 'mosaicCityDeliveries.js',
    'mosaicMissionCargo.js', 'mosaicCityRoutes.js', 'mosaicMissionWalks.js',
    'mosaicInquiry.js', 'mosaicOriginalContracts.js', 'mosaicOriginalPlaces.js', 'mosaicPlaceProfiles.js', 'originalUniversesManifest.json']) {
    await copyFile(path.join(root, 'src/game', dependency), path.join(directory, 'src/game', dependency));
  }
  const placesPath = 'src/game/mosaicUniversePlaces.js';
  const placesSource = await readFile(path.join(root, placesPath), 'utf8');
  const transformed = transformer.transform(placesSource, path.join(root, placesPath));
  await writeFile(path.join(directory, placesPath), transformed?.code || placesSource);
  for (const pack of missionPacks) {
    if (!packIds.includes(pack.id)) continue;
    assert.ok(pack.modules.some(module => module.path === modulePath && module.runtimeAdapter === adapterPath),
      'the export registry must declare the mission module for ' + pack.id);
    const relative = path.join(pack.directory, modulePath);
    await mkdir(path.dirname(path.join(directory, relative)), { recursive: true });
    await copyFile(path.join(root, relative), path.join(directory, relative));
    if (!pack.modules.some(module => module.path === 'data/mosaicUniversePlaces.js')) continue;
    const places = path.join(pack.directory, 'data/mosaicUniversePlaces.js');
    await copyFile(path.join(root, places), path.join(directory, places));
  }
  const api = await import(pathToFileURL(path.join(directory, adapterPath)));
  const places = await import(pathToFileURL(path.join(directory, placesPath)));
  return { api, directory, places };
}

function catalogContext(universe) {
  const missions = MOSAIC_CHARACTER_MISSIONS.filter(mission => mission.universe === universe);
  const districtId = 'fixture-' + universe;
  return {
    district: { id: districtId, universe },
    anchor: { id: districtId + '::anchor', action: 'anchor', universe },
    residents: [...new Set(missions.flatMap(mission => mission.steps.filter(step => step.type === 'npc').map(step => step.targetId)))].map(id => ({ id, universe })),
    exhibits: [...new Set(missions.flatMap(mission => mission.steps.filter(step => step.type === 'exhibit').map(step => step.targetId)))].map(id => ({ id })),
    unlockedHeroIds: missions.map(mission => mission.heroId)
  };
}

test('City contracts follow their installed packs and dormant dossiers resume after source-only removal', async context => {
  assert.equal(missionPacks.length, 504);
  assert.equal(missionPacks.filter(pack => pack.modules.some(module => module.path === 'data/mosaicUniversePlaces.js')).length, 40);
  const witnesses = missionPacks.map(pack => {
    const mission = MOSAIC_CHARACTER_MISSIONS.find(entry => entry.universe === pack.universe);
    assert.ok(mission, 'the complete catalog must contain a City contract for ' + pack.universe);
    return mission;
  });
  const rawProgress = {
    version: 1, activeId: witnesses[1].id, futureVersion: 3,
    records: Object.fromEntries(witnesses.map(mission => [mission.id, {
      heroId: mission.heroId, universe: mission.universe, districtId: catalogContext(mission.universe).district.id,
      completedStepIds: mission.steps.slice(0, Math.min(1, mission.steps.findIndex(step => step.type === 'decision'))).map(step => step.id),
      choiceId: null, completed: false, futureField: { retained: true },
      // A later pack revision may own a walked route. Source-only removal must
      // retain that opaque receipt, without treating it as a playable objective.
      walkReceipts: { 'future-pack-route': { version: 2, missionId: mission.id,
        points: [{ id: 'future-threshold', x: 120, y: 240, preserved: true }] } }
    }]))
  };
  let retained = structuredClone(rawProgress);
  for (const packIds of [[], ['halo'], ['alien'], ['halo', 'alien'], ['final-fantasy-viii', 'stargate-atlantis'], ['minecraft', 'naruto-shippuden'], ['gunnm', 'murder-drones'], ['h2-g2', 'zootopia'],
    missionPacks.map(pack => pack.id)]) {
    await context.test(packIds.join('+') || 'base', async profileContext => {
      const { api, directory, places } = await loadProfile(profileContext, packIds);
      for (const pack of missionPacks) {
        const place = places.getUniverseHubPlace(pack.universe, 'fr');
        const localPlace = pack.modules.some(module => module.path === 'data/mosaicUniversePlaces.js');
        assert.equal(place.type === 'generic', !localPlace || !packIds.includes(pack.id), pack.id);
        // A satellite keeps the same streets, lookout and bilingual place name
        // in a base-only build. Only its case file follows the character pack.
        if (!localPlace) {
          const mission = witnesses.find(item => item.universe === pack.universe);
          for (const lang of ['fr', 'en']) {
            const district = places.getUniverseHubPlace(pack.universe, lang);
            assert.equal(district.name, mission.location[lang]);
            assert.equal(district.mood, mission.continuity[lang]);
            assert.ok(district.landmark);
          }
        }
      }
      const includedUniverses = new Set([...baseUniverses, ...missionPacks.filter(pack => packIds.includes(pack.id)).map(pack => pack.universe)]);
      assert.deepEqual(api.MOSAIC_CHARACTER_MISSIONS, MOSAIC_CHARACTER_MISSIONS.filter(mission => includedUniverses.has(mission.universe)),
        'retained contracts keep their IDs, source universe, steps and text');
      assert.deepEqual(api.MOSAIC_CHARACTER_MISSION_LEGACY, MOSAIC_CHARACTER_MISSION_LEGACY.filter(mission => includedUniverses.has(mission.universe)),
        'old guest stories must disappear from the base catalog with their pack and return unchanged on reinstall');
      retained = api.normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(retained)));
      assert.deepEqual(retained, rawProgress, 'removing a source pack must preserve its saved dossier and unknown fields');
      for (const pack of missionPacks) {
        const expected = MOSAIC_CHARACTER_MISSIONS.filter(mission => mission.universe === pack.universe);
        const catalog = api.getMosaicCharacterMissionCatalog(catalogContext(pack.universe));
        assert.deepEqual(catalog.map(mission => mission.id), packIds.includes(pack.id) ? expected.map(mission => mission.id) : []);
        const witness = witnesses.find(mission => mission.universe === pack.universe);
        const mission = catalog.find(item => item.id === witness.id);
        if (packIds.includes(pack.id)) {
          const resumed = api.startMosaicCharacterMission(retained, mission).progress;
          assert.deepEqual(resumed.records, rawProgress.records, 'reinstallation resumes the same saved steps');
          assert.equal(api.getMosaicCharacterMissionObjective(resumed, mission).index, rawProgress.records[witness.id].completedStepIds.length);
        } else {
          await assert.rejects(stat(path.join(directory, pack.directory)), { code: 'ENOENT' });
          const unavailable = api.startMosaicCharacterMission(retained, mission);
          assert.equal(unavailable.reason, 'unavailable');
          assert.equal(unavailable.progress, retained);
          assert.deepEqual(api.getMosaicCharacterMissionZones(retained, catalog), []);
        }
      }
    });
  }
});

// Hashes of the complete serialized factory output at published 6f26ea5fcdf07f65b7088f2a7b08c72e7ee204ce.
// They preserve what existing saves actually experienced, independently of the new narrative.
const legacyGuestDigests = {
  Halo: '5fb135ff306a55078936791b0415be07e190982b251f27464492d879c4e89392',
  Alien: '4aae45691a3e9f45035a0c3115efdaaea00ebdf2fe3f3936a3040e23ca5acd0d'
};
for (const [universe, digest] of Object.entries(legacyGuestDigests)) {
  test(`${universe}: old visits retain their exact published story while new operations keep save identities`, () => {
    const legacy = MOSAIC_CHARACTER_MISSION_LEGACY.filter(mission => mission.universe === universe)
      .map(({ version, ...mission }) => { assert.equal(version, 1); return mission; });
    assert.equal(legacy.length, 2);
    assert.equal(createHash('sha256').update(JSON.stringify(legacy)).digest('hex'), digest,
      'rewriting current dialogue must not turn an old reading into a historical rescue or repair');
    const current = MOSAIC_CHARACTER_MISSIONS.filter(mission => mission.universe === universe);
    assert.deepEqual(current.map(mission => mission.id), legacy.map(mission => mission.id));
    const identity = step => ({ id: step.id, type: step.type, targetId: step.targetId, x: step.x, y: step.y,
      choices: step.choices?.map(({ id, valid }) => ({ id, valid })) });
    for (const mission of current) {
      const previous = legacy.find(item => item.id === mission.id);
      assert.equal(mission.heroId, previous.heroId);
      assert.deepEqual(mission.steps.map(identity), previous.steps.map(identity),
        'narrative changes keep the exact step order, physical targets and saved decision IDs');
      assert.equal(mission.storyRevision, 2);
      assert.ok(mission.request.fr && mission.request.en && mission.location.fr && mission.location.en);
      assert.ok(mission.steps[0].dialogue.fr && mission.steps[0].dialogue.en);
      for (const step of mission.steps.filter(item => ['marker', 'anchor'].includes(item.type))) {
        assert.ok(['repair', 'scan', 'recover', 'secure', 'beacon', 'route'].includes(step.operation?.kind));
        for (const language of ['fr', 'en']) {
          assert.ok(step.operation.label[language] && step.operation.propName[language] && step.operation.completedText[language]);
          assert.equal(step.operation.completedText[language], step.finding[language],
            'the physical result and persistent object description must describe the same action');
        }
      }
      const playableText = JSON.stringify([mission.title, mission.premise, mission.request, mission.location,
        ...mission.steps.map(({ text, dialogue, finding, choices }) => ({ text, dialogue, finding, choices }))]);
      assert.doesNotMatch(playableText, universe === 'Alien'
        ? /M314|M41A|M240|power loader|Colonial Marine|Marine colonial|Newt|Sulaco/i
        : /Spartan Laser|laser Spartan|Bubble Shield|bouclier bulle|MJOLNIR Mk VI|MJOLNIR Mark VI/i,
      'City instructions must not lend later incarnations’ equipment or memories to these guests');
    }
  });
}

for (const [packId, universe, route, nextLabel, appearance] of [
  ['final-fantasy-xv', 'Final Fantasy XV', 'car', 'Departures', 'lamp'],
  ['aliens-vs-predator-requiem', 'Aliens vs Predator: Requiem', 'lift', 'Lift', 'lamp'],
  ['dungeon-meshi', 'Dungeon Meshi', 'oven', 'Ruins', 'lamp'],
  ['gantz', 'Gantz', 'foyer', 'Sofa', 'probe'],
  ['h2-g2', 'H2G2', 'radio', 'Pocket sun', 'rotor'],
  ['predators', 'Predators', 'veil', 'Pen drying rack', 'reflector'],
  ['rugrats', 'Rugrats', 'sand', 'Green fence', 'brace'],
  ['charmed', 'Charmed', 'chest', 'Hanging herbs', 'reflector'],
  ['voyage-de-chihiro', 'Voyage de Chihiro', 'boiler', 'Ferry pavilion', 'rotor'],
  ['fullmetal-alchemist', 'Fullmetal Alchemist', 'cart', 'South road', 'brace']
]) test(`removing and reinstalling ${universe} keeps the exact branch, carried ${appearance} and first walking stamp`, async context => {
  const pack = [packId];
  const { api } = await loadProfile(context, pack);
  const local = catalogContext(universe);
  const [mission] = api.getMosaicCharacterMissionCatalog(local);
  const contact = { type: 'npc', id: mission.heroId, target: { hero: local.residents[0] }, distance: 1 };
  let progress = api.acceptMosaicCharacterMissionRequest(api.normalizeMosaicCharacterMissions(), mission, contact).progress;
  const inspect = api.getMosaicCharacterMissionObjective(progress, mission);
  const exhibit = { id: inspect.targetId, universe, action: 'exhibit', exhibitId: inspect.step.targetId, x: 1048, y: 618, w: 64, h: 64 };
  progress = api.advanceMosaicCharacterMission(progress, mission, { type: 'zone', id: exhibit.id, target: exhibit, distance: 3 }).progress;
  progress = api.resolveMosaicCharacterMission(progress, mission, route).progress;
  const [pickup] = api.getMosaicCharacterMissionZones(progress, [mission]);
  progress = api.advanceMosaicCharacterMission(progress, mission, { type: 'zone', id: pickup.id, target: pickup, distance: 3 }).progress;
  const walk = point => ({ from: { x: point.x - 2, y: point.y }, to: point, speed: 2.35, distance: 2, elapsedMs: 1000 / 60, districtId: mission.districtId });
  const start = api.getMosaicCharacterMissionObjective(progress, mission).walk.next;
  progress = api.advanceMosaicCharacterMissionWalk(progress, mission, walk(start)).progress;
  const cargo = api.getMosaicCharacterMissionCargo(progress, 'en');
  assert.equal(cargo.appearance, appearance);
  const { api: removed } = await loadProfile(context, []);
  const dormant = removed.normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(progress)));
  assert.deepEqual(dormant, progress);
  assert.deepEqual(removed.getMosaicCharacterMissionCatalog(local), []);
  assert.equal(removed.getMosaicCharacterMissionCargo(dormant), null);
  const { api: restored } = await loadProfile(context, pack);
  const [reinstalled] = restored.getMosaicCharacterMissionCatalog(local);
  const resumed = restored.normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(dormant)));
  assert.deepEqual(restored.getMosaicCharacterMissionCargo(resumed, 'en'), cargo);
  const objective = restored.getMosaicCharacterMissionObjective(resumed, reinstalled, 'en');
  assert.equal(objective.walk.visited, 1);
  assert.equal(objective.walk.next.label.en, nextLabel);
  assert.equal(resumed.records[reinstalled.id].choiceId, route);
  assert.equal(restored.advanceMosaicCharacterMissionWalk(resumed, reinstalled, walk(start)).changed, false);

  if (route === 'lift') {
    let journey = resumed;
    for (const point of objective.step.walk.points.slice(1)) {
      journey = restored.advanceMosaicCharacterMissionWalk(journey, reinstalled, walk(point)).progress;
    }
    const [terrace] = restored.getMosaicCharacterMissionZones(journey, [reinstalled]);
    const handoff = restored.advanceMosaicCharacterMission(journey, reinstalled,
      { type: 'zone', id: terrace.id, target: terrace, distance: 3 });
    assert.equal(handoff.changed, true);
    assert.equal(restored.getMosaicCharacterMissionCargo(handoff.progress), null);
    const reloaded = restored.normalizeMosaicCharacterMissions(JSON.parse(JSON.stringify(handoff.progress)));
    const recall = restored.getMosaicCharacterMissionObjective(reloaded, reinstalled);
    assert.equal(recall.step.id, 'recall');
    assert.equal(recall.step.choices.find(option => option.valid).label.fr, 'Ascenseur');
    assert.equal(restored.resolveMosaicCharacterMission(reloaded, reinstalled, 'landmark-3').changed, false);
    const answer = restored.resolveMosaicCharacterMission(reloaded, reinstalled, 'landmark-2');
    assert.equal(answer.changed, true);
    assert.equal(answer.progress.records[reinstalled.id].choiceId, route);
    assert.equal(restored.getMosaicCharacterMissionObjective(answer.progress, reinstalled).step.id, 'witness');
  }
});
