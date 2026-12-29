import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { getItemSpriteSrc, getFieldItemSpriteSrc } from '../src/game/spriteAssets.js';
import { ORIGINAL_PICKUP_SPRITES } from '../src/game/originalPickupSprites.js';
import { getBattleItemsForUniverse } from '../src/game/battleItems.js';

test('real Neon pickups use separate field sprites while menu art and effects remain on their catalog records', () => {
  const items = getBattleItemsForUniverse('Neon Requiem');
  const before = JSON.stringify(items);
  for (const [id, asset] of Object.entries(ORIGINAL_PICKUP_SPRITES)) {
    const item = items.find(row => row.id === id);
    assert.ok(item);
    assert.equal(item.icon, asset.illustration);
    assert.equal(getItemSpriteSrc(item), asset.illustration);
    assert.equal(getFieldItemSpriteSrc(item), asset.sprite);
    const raw = fs.readFileSync(new URL('../public' + asset.sprite, import.meta.url));
    assert.equal(raw.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(crypto.createHash('sha256').update(raw).digest('hex'), asset.sha256);
  }
  assert.equal(JSON.stringify(items), before, 'render resolution never mutates costs/effects/artwork');
  assert.equal(items.find(row => row.id === 'neon_nullchip').effect.damage, 38);
  assert.equal(items.find(row => row.id === 'neon_trauma_gel').effect.heal, 50);
});

test('custom icons and unrelated content keep their existing resolution', () => {
  assert.equal(getItemSpriteSrc({ id: 'neon_nullchip', universe: 'Neon Requiem', icon: '/custom/pickup.png' }), '/custom/pickup.png');
  assert.equal(getItemSpriteSrc({ id: 'neon_nullchip', universe: 'Other', icon: '/other.png' }), '/other.png');
  const summon = getBattleItemsForUniverse('Neon Requiem').find(item => item.tier === 'summon');
  assert.equal(getItemSpriteSrc(summon), summon.icon);
  assert.equal(getFieldItemSpriteSrc(summon), summon.icon);
  assert.equal(getFieldItemSpriteSrc({ id: 'neon_nullchip', universe: 'Neon Requiem', icon: '/custom/pickup.png' }), '/custom/pickup.png');
  assert.equal(getItemSpriteSrc({}), '');
});

test('stable source item IDs resolve through saved item wrappers', () => {
  const src = ORIGINAL_PICKUP_SPRITES.neon_emp_capsule;
  assert.equal(getFieldItemSpriteSrc({ id: 'owned-copy-42', sourceItemId: 'neon_emp_capsule', sourceUniverse: src.universe, icon: src.illustration }), src.sprite);
});
