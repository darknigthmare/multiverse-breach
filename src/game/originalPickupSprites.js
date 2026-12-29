// Separate field sprites; the original V2 illustrations remain menu artwork.
export const ORIGINAL_PICKUP_SPRITES = Object.freeze({
  neon_nullchip: Object.freeze({
    universe: 'Neon Requiem',
    illustration: '/images/oc-worlds/v2/neon_requiem/items/neon_nullchip.png',
    sprite: '/sprites/original-items/v2/neon-requiem/neon_nullchip.png',
    sha256: '7a001bc1994d208b5bb20b7361012e07860f3583fe11f3f40d5de18f753b45fc'
  }),
  neon_trauma_gel: Object.freeze({
    universe: 'Neon Requiem',
    illustration: '/images/oc-worlds/v2/neon_requiem/items/neon_trauma_gel.png',
    sprite: '/sprites/original-items/v2/neon-requiem/neon_trauma_gel.png',
    sha256: 'd5dae66ff1c88500e5e22bc42f09258732016ab7da0194c0ed4bd5bba446b2b8'
  }),
  neon_emp_capsule: Object.freeze({
    universe: 'Neon Requiem',
    illustration: '/images/oc-worlds/v2/neon_requiem/items/neon_emp_capsule.png',
    sprite: '/sprites/original-items/v2/neon-requiem/neon_emp_capsule.png',
    sha256: '8123171b758dc63d084b1fe1ed040fbfee0ff24a541f1ac82f1a0cbe119d4674'
  })
});

export function getOriginalPickupSpriteSrc(item) {
  if (!item || typeof item.id !== 'string') return '';
  const id = item.sourceItemId || item.id;
  if (!Object.hasOwn(ORIGINAL_PICKUP_SPRITES, id)) return '';
  const asset = ORIGINAL_PICKUP_SPRITES[id];
  if ((item.universe || item.sourceUniverse) !== asset.universe) return '';
  if (item.icon && item.icon !== asset.illustration) return '';
  return asset.sprite;
}
