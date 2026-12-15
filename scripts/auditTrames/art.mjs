import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { auditCgProgress } from '../auditCgBibleProgress.mjs';
import { MANIFEST_FILE } from '../buildCgGlobalBatch.mjs';
import { HEROES_DB } from '../../src/game/heroes.js';
import {
  getHeroSpriteSheetSources,
  getHeroMeleeAnimationFrame,
  getSpriteSheetLayout,
  getSpriteStateResolution,
} from '../../src/game/spriteAssets.js';
import { resolveCharacterAnimationAsset } from '../../src/game/combat/characterAnimationCatalog.js';
import { MELEE_STATES } from '../../src/game/melee/meleeStateMachine.js';
import { resolveNexusOutfit, nexusOutfitFor } from '../../src/game/nexusEditions.js';

const root = fileURLToPath(new URL('../..', import.meta.url));
const json = (file) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));

// Contrôle de format et dimensions, sans prétendre valider artistiquement la planche.
async function imageExists(file) {
  try {
    const meta = await sharp(path.join(root, 'public', file)).metadata();
    return meta.width > 0 && meta.height > 0;
  } catch (error) {
    if (/Input file is missing/.test(error.message)) return false;
    throw error;
  }
}

export async function auditArt() {
  const plan = json('docs/cg/roster-production-2026-10-18.json');
  const bible = json('docs/cg/roster-fidelity-bible-2026-10-18.json');
  const cg = await auditCgProgress({
    plan,
    bible,
    batch: json(MANIFEST_FILE),
    gaps: true,
    archives: json('docs/cg/fidelity-delivery-wave12-2026-11-01.json').registeredRevisions,
    originals: [
      ...json('public/cg/cg-manifest.json').entries,
      ...json('src/game/cg/cgRosterArtwork.generated.json').entries,
    ],
  });
  assert.equal(cg.issues.length, 0);
  const worlds = Object.fromEntries(
    cg.byUniverse.map((u) => [
      u.name,
      {
        cgAvailable: u.available,
        cgApplicable: u.applicable,
        cgSubjects: u.subjects,
        cgComplete: u.subjectsComplete,
        cgUnstarted: 0,
        cgNeedsReference: 0,
        cgNeedsBrief: 0,
        cgReady: 0,
        cgRefused: 0,
        cgCostume: 0,
        cgCostumeApplicable: 0,
        ocSubjects: 0,
        nexusOutfits: 0,
        nexusFieldOutfits: 0,
        heroSheets: 0,
        heroNoSource: 0,
        heroNoSourceNames: [],
        supportDedicated: 0,
        defenseDedicated: 0,
        attackDedicated: 0,
        animationAssets: 0,
        meleeManifests: 0,
        meleeNative: 0,
        enemySheets: 0,
        enemyTotal: 0,
        bossSheets: 0,
        bossTotal: 0,
      },
    ]),
  );
  const queues = {
    'needs-reference': 'cgNeedsReference',
    'needs-character-brief': 'cgNeedsBrief',
    'ready-for-generation': 'cgReady',
    'provider-refused': 'cgRefused',
  };
  for (const row of cg.subjects) {
    const w = worlds[row.universe];
    if (row.available === 0) w.cgUnstarted++;
    for (const status of Object.values(row.missing)) {
      assert(Object.hasOwn(queues, status), status);
      w[queues[status]]++;
    }
  }
  const oc = new Set(
    bible.subjects
      .filter((s) => s.incarnation?.status === 'original-project-canon')
      .map((s) => s.characterId),
  );
  const heroes = new Map(HEROES_DB.map((h) => [h.id, h]));
  for (const s of plan.subjects) {
    const w = worlds[s.universe];
    const hero =
      heroes.get(s.characterId) ??
      (s.characterId === 'player_anchor'
        ? { id: s.characterId, universe: s.universe, name: s.characterName }
        : null);
    assert.equal(hero?.universe, s.universe, s.characterId);
    if (oc.has(s.characterId)) w.ocSubjects++;
    if (!s.matrix.CG13.status.startsWith('not-applicable-')) w.cgCostumeApplicable++;
    if (s.matrix.CG13.status === 'generated') w.cgCostume++;
    const edition = resolveNexusOutfit(hero, nexusOutfitFor(hero)?.id);
    if (edition?.equippable && (await imageExists(edition.src))) {
      if (!edition.scene) w.nexusFieldOutfits++;
      else if (await imageExists(edition.scene)) w.nexusOutfits++;
    }
    const sources = getHeroSpriteSheetSources(hero);
    if (!sources.length) {
      w.heroNoSource++;
      w.heroNoSourceNames.push(hero.name);
    }
    const available = await Promise.all(sources.map(imageExists));
    if (available.some(Boolean)) w.heroSheets++;
    // Résolution des lignes de la première planche de base. Les surcouches dépendent du mode.
    if (available[0]) {
      const layout = getSpriteSheetLayout(sources[0]);
      for (const state of ['support', 'defense', 'attack']) {
        if (getSpriteStateResolution(state, layout).dedicated) w[state + 'Dedicated']++;
      }
    }
    const animation = resolveCharacterAnimationAsset(hero);
    if (animation && (await imageExists(animation.sheet))) w.animationAssets++;
    const melee = getHeroMeleeAnimationFrame(hero)?.manifest;
    if (!melee) continue;
    const moves = MELEE_STATES.map((state) => melee.animations[state]);
    const sheets = [...new Set(moves.map((move) => move.sheet))];
    if (!(await Promise.all(sheets.map(imageExists))).every(Boolean)) continue;
    w.meleeManifests++;
    const rows = new Set(moves.map((move) => move.sheet + ':' + move.row));
    if (melee.atlasVersion.startsWith('native-') && rows.size === MELEE_STATES.length) w.meleeNative++;
  }
  const manifest = json('public/sprites/generated/sprite-manifest.json');
  for (const asset of manifest.entries) {
    if (!['enemy', 'boss'].includes(asset.kind)) continue;
    // Le boss final historique a pour clé « Matrix ». Ne pas l'attribuer à « The Matrix » par supposition.
    if (!Object.hasOwn(worlds, asset.universe)) {
      assert.equal(asset.id, 'final-breach-singularity-core');
      continue;
    }
    const w = worlds[asset.universe];
    w[asset.kind + 'Total']++;
    if (await imageExists(asset.output)) w[asset.kind + 'Sheets']++;
  }
  for (const [name, w] of Object.entries(worlds)) {
    w.heroNoSourceNames = w.heroNoSourceNames.join(' · ');
    assert.equal(
      w.cgAvailable + w.cgNeedsBrief + w.cgNeedsReference + w.cgReady + w.cgRefused,
      w.cgApplicable,
      name,
    );
  }
  return worlds;
}
