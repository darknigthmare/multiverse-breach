import React from 'react';
import { fieldTailoring } from '../game/fieldTailoring.js';
import { getHeroSpriteSheetSrc } from '../game/spriteAssets.js';

// Same base frame, seam paths and transform as the combat canvas.
export default function FieldVariantPreview({ variant, lang }) {
  const { base, key } = variant;
  const { width, height, matrix, layers } = fieldTailoring(base, key);
  const atlas = base.fieldPose && getHeroSpriteSheetSrc({ id: base.heroId, universe: base.universe }, 'nexus');
  return <svg className="character-wardrobe__fitting" viewBox={`0 0 ${width} ${height}`} role="img"
    aria-label={variant.name[lang]} data-field-variant={key}>
    {atlas && <svg width={width} height={height} overflow="hidden">
      <image href={atlas} width={width * 4} height={height * 4}/>
    </svg>}
    <image href={base.src} width={width} height={height} opacity={base.fieldPose?.opacity ?? 1}/>
    <g transform={`matrix(${matrix.join(' ')})`} stroke="#0c1020" strokeLinejoin="round" strokeWidth="3">
      {layers.map(([fill, d]) => <path key={d} fill={fill} d={d} />)}
    </g>
  </svg>;
}
