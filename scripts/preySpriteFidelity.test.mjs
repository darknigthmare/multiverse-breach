import assert from 'node:assert/strict';
import { register } from 'node:module';
import { test } from 'node:test';
import { HEROES_DB } from '../src/game/heroes.js';
import { ENEMIES_DB } from '../src/game/enemies.js';
import { SOURCE_SCENE_STAGES } from '../src/game/sourceSceneStages.js';
import { createSourceSceneEncounter } from '../src/game/sourceSceneEncounter.js';
import { getQuarantinedCanonSprite } from '../src/game/canonicalSpriteQuarantine.js';
import {
  CORRECTED_CANON_HERO_SPRITES,
  getEnemySpriteSheetSrc,
  getHeroCompleteSpritePack,
  getHeroMeleeSpriteSheetSrcs,
  getHeroSpriteSheetSources,
  getSpriteFrameForLayout,
  getSpriteSheetLayout
} from '../src/game/spriteAssets.js';

const naru = HEROES_DB.find(hero => hero.id === 'naru_prey' && hero.universe === 'Prey');
const legacyNaru = HEROES_DB.find(hero => hero.id === 'naru' && hero.universe === 'Predator');
const prey = SOURCE_SCENE_STAGES.find(stage => stage.id === 50106);
const naruSource = '/sprites/generated/heroes/prey/naru-prey-v2-fidelity-2026-12-14.png';
const historicalNaruSource = '/sprites/generated/heroes/prey/naru-prey.png';
const feralSource = '/sprites/generated/bosses/predator/feral-predator.png';
const contexts = ['auto', 'rpg', 'tactics', 'melee', 'nexus', 'collection', 'hud', 'fps', 'kart'];

test('the selected Prey Naru records the reviewed hunt costume without claiming a pistol sheet or cinematic motion', () => {
  assert.ok(naru);
  assert.deepEqual(prey.sceneLead, { id: 'naru_prey', universe: 'Prey' });
  assert.match(naru.incarnation, /Prey \(2022\).*1719.*black eye paint/);
  assert.equal(naru.referenceUrl, 'https://www.20thcenturystudios.com/movies/prey');
  for (const detail of [/black paint across the eyes/, /fringed buckskin/, /leggings/, /high fringed boots/, /hatchet with its attached rope/]) {
    assert.match(naru.visualAnchor, detail);
  }
  assert.deepEqual(naru.equipment, ['Rope-tethered hatchet']);
  assert.match(naru.sceneEquipmentNote, /flintlock remains a separate scene object/);
  assert.equal(naru.visualReviewStatus, 'close-to-reference');
  assert.equal(naru.canonicalFidelityApproved, false);
  assert.equal(naru.animationReviewStatus, 'adapted-4x4-gameplay-not-cinematic-motion');
});

test('Naru uses the new current atlas and retains the historical variant without changing the other Naru', () => {
  assert.ok(legacyNaru);
  const before = structuredClone([naru, legacyNaru]);
  assert.equal(CORRECTED_CANON_HERO_SPRITES.naru_prey, naruSource);
  assert.equal(Object.hasOwn(CORRECTED_CANON_HERO_SPRITES, 'naru'), false);
  for (const context of contexts) {
    assert.deepEqual(getHeroSpriteSheetSources(naru, context), [naruSource]);
    assert.deepEqual(getHeroSpriteSheetSources(legacyNaru, context), ['/sprites/generated/heroes/predator/naru.png']);
  }
  const variants = getHeroCompleteSpritePack(naru);
  assert.equal(variants.length, 2);
  assert.equal(variants.filter(variant => variant.current).length, 1);
  assert.equal(variants[0].src, naruSource);
  assert.equal(variants[0].current, true);
  assert.equal(variants[0].visualReviewStatus, 'close-to-reference');
  assert.equal(variants[0].canonicalFidelityApproved, false);
  assert.equal(variants[1].src, historicalNaruSource);
  assert.equal(variants[1].current, false);
  assert.equal(getHeroCompleteSpritePack(legacyNaru), null);
  assert.deepEqual([naru, legacyNaru], before, 'source selection never mutates catalog or save identities');
});

test('both Prey sheets select four columns and the authored idle, run, attack and hit rows', () => {
  for (const src of [naruSource, feralSource]) {
    for (const source of [src, `https://multiverse.test${src}?v=2026-12-14`]) {
      const layout = getSpriteSheetLayout(source);
      assert.equal(layout.columns, 4);
      assert.equal(layout.rows, 4);
      for (const [state, row] of [['idle', 0], ['run', 1], ['attack', 2], ['hit', 3], ['dead', 3]]) {
        for (const [time, col] of [[0, 0], [9, 0], [10, 1], [20, 2], [30, 3], [40, 0], [999, 3]]) {
          assert.deepEqual(getSpriteFrameForLayout(state, time, layout), { row, col, trim: null }, `${source}/${state}/${time}`);
        }
      }
    }
  }
});

test('the native renderer crops one 256px cell per pose instead of drawing the whole Feral atlas', async () => {
  register('./sourceSceneTestLoader.mjs', import.meta.url);
  const { drawPixelSprite, drawPixelEnemy } = await import('../src/game/renderer.js');
  const originalImage = globalThis.Image;
  const requests = [];
  // Controlled decode dimensions from the reviewed 1024-square sheet contract.
  // This executes the production crop/draw path; it is not a visual art approval.
  globalThis.Image = class {
    set src(value) {
      assert.ok([naruSource, feralSource].includes(value), `unexpected source ${value}`);
      this.currentSrc = value;
      this.complete = true;
      this.naturalWidth = 1024;
      this.naturalHeight = 1024;
      requests.push(value);
      this.onload?.();
    }
    get src() { return this.currentSrc; }
  };
  try {
    const scene = createSourceSceneEncounter(prey, [naru], ENEMIES_DB.Prey);
    assert.equal(getEnemySpriteSheetSrc(scene.threat), feralSource);
    for (const [state, row] of [['idle', 0], ['run', 1], ['attack', 2], ['hit', 3]]) {
      for (const facing of [-1, 1]) for (const [time, col] of [[0, 0], [10, 1], [20, 2], [30, 3]]) {
        for (const kind of ['hero', 'enemy']) {
          const calls = [];
          const ctx = new Proxy({}, { get(target, key) {
            if (key in target) return target[key];
            return (...args) => { calls.push([key, ...args]); };
          } });
          if (kind === 'hero') drawPixelSprite(ctx, 200, 320, { ...naru, state }, time, facing, 76, 'tactics');
          else drawPixelEnemy(ctx, 200, 320, { ...scene.threat, state }, time, facing, 76);
          const images = calls.filter(call => call[0] === 'drawImage');
          assert.equal(images.length, 1, `${kind}/${state}/${facing}/${time}`);
          const image = images[0];
          assert.equal(image[1].currentSrc, kind === 'hero' ? naruSource : feralSource);
          assert.deepEqual(image.slice(2, 6), [col * 256, row * 256, 256, 256]);
          assert.deepEqual(image.slice(-4), [-38, -76 + 24 * (76 / 256), 76, 76]);
          assert.ok(calls.some(call => call[0] === 'scale' && call[1] === facing && call[2] === 1));
        }
      }
    }
    assert.deepEqual(requests.sort(), [feralSource, naruSource].sort(), 'one cached image per sheet');
  } finally {
    if (originalImage === undefined) delete globalThis.Image;
    else globalThis.Image = originalImage;
  }
});

test('the Prey correction leaves the three exact Star Wars quarantines blocked in every context', () => {
  const quarantined = HEROES_DB.filter(hero => getQuarantinedCanonSprite(hero));
  assert.deepEqual(quarantined.map(hero => hero.id).sort(), ['ahsoka', 'ahsoka_padawan', 'darth_revan']);
  for (const hero of quarantined) {
    for (const context of contexts) assert.deepEqual(getHeroSpriteSheetSources(hero, context), []);
    assert.equal(getHeroCompleteSpritePack(hero), null);
    assert.deepEqual(getHeroMeleeSpriteSheetSrcs(hero), []);
  }
});
