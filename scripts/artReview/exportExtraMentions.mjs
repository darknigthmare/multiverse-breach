import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { districtMissions, suturePlan, sutureOpponents } from '../../src/game/districtRpgMissions.js';
import { huntStage, huntPlan, huntEnemy } from '../../src/game/districtHunts.js';
import { SOURCE_SCENE_STAGES } from '../../src/game/sourceSceneStages.js';
const pin = process.argv[2];
if (!/^[a-f0-9]{40}$/.test(pin || '')) throw Error('Pinned commit required');
const routes = JSON.parse(fs.readFileSync('src/game/districtRoutes.json', 'utf8'));
const worlds = Object.keys(routes), encounters = [], designs = new Map();
for (const stage of districtMissions(worlds)) {
  const plan = suturePlan(stage), roster = sutureOpponents(plan);
  for (const [kind, actors] of [['enemy', roster.monsters], ['boss', roster.bosses]]) for (const actor of actors) {
    const designKey = kind === 'enemy' ? 'nexus-rift-shard' : `nexus-rift-core-${plan.site.mode}`;
    encounters.push({ id: actor.id, stageId: stage.id, districtUniverse: stage.universe, kind, designKey, actor });
    if (!designs.has(designKey)) designs.set(designKey, { id: designKey, kind, name: actor.name, universe: 'Nexus de Convergence', sourceScope: 'ORIGINAL_GAME_PROCEDURAL_ARCHETYPE', sourcePath: 'src/game/districtRpgMissions.js', visualContract: 'Appearance not fully specified by combat stats. Inspect existing renderer and select an original source-coherent design before generation.', status: 'design-reference-needed' });
  }
}
for (const world of worlds) {
  const stage = huntStage(world); if (!stage) continue;
  const plan = huntPlan(stage); if (!plan) continue;
  // DistrictHunt starts at phase1 and advances through phase3.
  for (let phase = 1; phase <= 3; phase++) {
    const actor = huntEnemy(plan, phase, 'fr').bosses[0], designKey = `nexus-hunt-${plan.site.mode}`;
    encounters.push({ id: actor.id, stageId: stage.id, districtUniverse: world, kind: 'boss', phase, designKey, actor });
    if (!designs.has(designKey)) designs.set(designKey, { id: designKey, kind: 'boss', name: actor.name, universe: 'Nexus de Convergence', sourceScope: 'ORIGINAL_GAME_PROCEDURAL_ARCHETYPE', sourcePath: 'src/game/districtHunts.js', visualContract: 'Shared species; district color, tier and phase are not independent character identities. Body model needs authored visual reference.', status: 'design-reference-needed' });
  }
}
const sceneMentions = SOURCE_SCENE_STAGES.map(scene => ({ stageId: scene.id, id: scene.sourceSceneId, universe: scene.universe, continuity: scene.incarnation, referenceUrl: scene.referenceUrl, visualAnchor: scene.visualAnchor, lead: scene.sceneLead, threat: scene.threatName, enemyRoster: scene.enemyRoster, props: scene.field.props, status: 'art-and-renderer-review-pending' }));
const sources = ['src/game/districtRoutes.json', 'src/game/districtRpgMissions.js', 'src/game/districtHunts.js', 'src/game/huntArt.js', 'src/game/sutureArt.js', 'src/game/sourceSceneStages.js'].map(path => { const raw = fs.readFileSync(path), pinned = execFileSync('git', ['show', `${pin}:${path}`]); if (!raw.equals(pinned)) throw Error('Source changed: ' + path); return { path, sha256: crypto.createHash('sha256').update(raw).digest('hex') }; });
const result = { sourceCommit: pin, scope: 'Additional generated encounter instances and source-scene mentions outside the static actor export. Instances are grouped into shared designs; no invented count of unique characters or completed art.', counts: { encounterInstances: encounters.length, sharedDesignArchetypes: designs.size, sourceSceneStages: sceneMentions.length }, designs: [...designs.values()], sceneMentions, encounters, sources, canonicalApproved: 0, runtimeChanges: 0 };
fs.writeFileSync('docs/dev/art-review/continuous/source/additional-mentions.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result.counts));
