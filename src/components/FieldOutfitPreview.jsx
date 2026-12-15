import React from 'react';
import { getHeroSpriteSheetSrc } from '../game/spriteAssets.js';

// The field layers are fitted to the opening 256px pose of the original atlas.
export default function FieldOutfitPreview({ item, lang }) {
  const origin = getHeroSpriteSheetSrc({ id: item.heroId, universe: item.universe }, 'nexus');
  return <div className="character-wardrobe__sprite" style={{ display: 'grid', placeItems: 'center' }}>
    <div style={{
      width: 'min(224px, 100%)', aspectRatio: '1', background: 'url("' + origin + '") 0 0 / 400% 400% no-repeat'
    }}>
      <img src={item.src} alt={item.name[lang] || item.name.fr} loading="lazy"
        style={{ width: '100%', display: 'block', opacity: item.fieldPose.opacity }}/>
    </div>
  </div>;
}
