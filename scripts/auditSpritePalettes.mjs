// Production inventory, run with Node 22 on a complete public/ checkout.
// Sample the actual decoded sheets, never the RGB catalog or the colour chips.
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { checkPaletteFallback, standInPoses } from './paletteFallbackAudit.mjs';
import sharp from 'sharp';
import { createPlayerHero } from '../src/game/playerHero.js';
import { SKIN_CATALOG } from '../src/game/narrativeSystems.js';
import { applyPlayerAppearance } from '../src/game/wardrobe.js';
import { HEROES_DB } from '../src/game/heroes.js';
import { getHeroSpriteSheetSources } from '../src/game/spriteAssets.js';
import { getQuarantinedCanonSprite } from '../src/game/runtimeSpriteQuarantine.js';
import { SPRITE_PALETTES, tintSpritePixels } from '../src/game/spritePalette.js';

const publicDir = process.env.PALETTE_PUBLIC_DIR || 'public';
const standIns = [];
const actors = [createPlayerHero(), ...HEROES_DB];
const held = [], missing = [], failed = [], shares = [];
const contexts = ['nexus', 'rpg', 'melee', 'tactics'];
const counts = Object.fromEntries(contexts.map(c => [c, 0]));
const rewards = Object.values(SKIN_CATALOG).filter(s => s.heroId);
const byHero = Object.groupBy(rewards, s => s.heroId);
const observed = new Set(), heldRewards = new Set();
let sheets = 0, subjects = 0, uniforms = 0;
const digest = data => createHash('sha256').update(data).digest('hex');
sharp.concurrency(1);
for (const hero of actors) {
  const sources = new Set();
  const personal = byHero[hero.id] || [];
  assert.ok(personal.length, 'No reward for ' + hero.id);
  for (const skin of personal) {
    const dressed = applyPlayerAppearance(hero, null, SKIN_CATALOG, { inventory: [skin.id], paletteId: skin.id });
    assert.equal(dressed.spritePalette, skin, 'Invalid reward ' + skin.id);
  }
  for (const context of contexts) {
    const [path] = getHeroSpriteSheetSources(hero, context);
    if (!path) continue;
    if (!existsSync(publicDir + path)) { missing.push({ hero: hero.id, context, path }); continue; }
    counts[context]++;
    sources.add(path);
  }
  if (!sources.size) {
    if (getQuarantinedCanonSprite(hero)) {
      const { name, build, gear } = checkPaletteFallback(hero, contexts, personal, SKIN_CATALOG);
      standIns.push({ actor: hero.id, name, build, gear });
      held.push(hero.id);
      for (const skin of personal) heldRewards.add(skin.id);
    }
    else missing.push({ hero: hero.id });
    continue;
  }
  let complete = true;
  for (const path of sources) {
    const file = sharp(publicDir + path);
    const { width, height } = await file.metadata();
    const raw = await file.resize(128, 128, { fit: 'inside', kernel: 'nearest' })
      .toColourspace('srgb').ensureAlpha().raw().toBuffer();
    let visible = 0;
    for (let i = 3; i < raw.length; i += 4) if (raw[i]) visible++;
    const hashes = new Set([digest(raw)]);
    let least = visible;
    for (const palette of SPRITE_PALETTES) {
      const after = Buffer.from(raw);
      const n = tintSpritePixels(after, palette.colors, hero.universe);
      for (let i = 3; i < raw.length; i += 4) {
        if (raw[i] !== after[i]) throw new Error('Alpha changed ' + path);
      }
      least = Math.min(least, n);
      hashes.add(digest(after));
    }
    // Portal and story rewards may share a colour with one another. Each
    // must independently differ from the unmodified sprite sheet.
    for (const skin of personal) {
      const after = Buffer.from(raw);
      const n = tintSpritePixels(after, skin.colors, hero.universe);
      if (!n || after.equals(raw)) {
        complete = false;
        failed.push({ hero: hero.id, path, reward: skin.id });
      } else observed.add(skin.id);
    }
    sheets++;
    if (!least || hashes.size !== SPRITE_PALETTES.length + 1 || width * height > 12 * 1024 * 1024) {
      complete = false;
      failed.push({ hero: hero.id, path, width, height, least, visible, unique: hashes.size });
    } else {
      shares.push(least / visible);
      uniforms += SPRITE_PALETTES.length;
    }
  }
  if (complete) subjects++;
}
shares.sort((a,b) => a - b);
console.log(JSON.stringify({ actors: actors.length, subjects, counts, sheets, uniforms,
  paletteCount: SPRITE_PALETTES.length,
  individualRewards: { total: rewards.length, changed: observed.size, held: heldRewards.size },
  fallback: { originalNexusActors: standIns.length, poses: standInPoses, contexts,
    poseChecks: standIns.length * standInPoses.length * contexts.length, standIns },
  coverage: {
    actorsWithColour: subjects + standIns.length,
    actorsWithSheets: subjects,
    rewardsWithColour: observed.size + heldRewards.size
  },
  held, missing, failed, medianMinFraction: shares[Math.floor(shares.length/2)] }, null, 2));
assert.equal(missing.length, 0);
assert.equal(failed.length, 0);
assert.equal(observed.size + heldRewards.size, rewards.length);
assert.equal(subjects + held.length, actors.length);
for (const context of contexts) assert.equal(counts[context], subjects, context);
