import React, { useState } from 'react';
import { drawPixelSprite } from '../game/renderer.js';
import { SPRITE_PALETTES } from '../game/spritePalette.js';
import { getHeroSpriteSheetSources } from '../game/spriteAssets.js';
import './PaletteWardrobe.css';

// A sample can show a locked colour. Only applyPlayerAppearance may restore
// a selection on a live actor, after checking ownership, level and scene.
export function PalettePreview({ actor, skin, className, size = 96 }) {
  const preview = skin.id === 'default' ? actor : { ...actor, ...skin.colors, spritePalette: skin };
  return <canvas key={actor.id + '/' + skin.id} className={className}
    width={size + 8} height={size} aria-hidden="true" ref={canvas => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawPixelSprite(ctx, canvas.width / 2, size * .91, preview, 0, 1, size * .84, 'nexus');
    }} />;
}

export default function PaletteWardrobe({ actor, palettes, selectedId, level = 1, onSelect, lang }) {
  const fr = lang !== 'en';
  const [picked, setPicked] = useState(null);
  const [origin, ...collected] = palettes;
  const choices = [origin, ...SPRITE_PALETTES, ...collected];
  const equipped = choices.find(p => p.id === selectedId) || origin;
  const preview = choices.find(p => p.id === picked) || equipped;
  const locked = preview.level > level;
  const pending = !getHeroSpriteSheetSources(actor, 'nexus').length;
  const label = p => p === origin ? (fr ? 'Origine' : 'Original') : p.name[lang] || p.name.fr;
  const tone = p => ({
    '--palette-light': p.colors.primaryColor || actor.primaryColor,
    '--palette-dark': p.colors.secondaryColor || actor.secondaryColor
  });
  const button = p => <button key={p.id} type="button" aria-pressed={p === preview}
    data-equipped={p === equipped} data-palette={p.id} style={tone(p)}
    onClick={() => setPicked(p.id)}>
    <span className="palette-wardrobe__colour" aria-hidden="true" />
    <strong>{label(p)}</strong>
    <small>{p === equipped ? (fr ? '✓ Équipée' : '✓ Equipped') : p.level > level
      ? (fr ? 'Niv. ' : 'Lv. ') + p.level : (fr ? 'Disponible' : 'Available')}</small>
  </button>;
  return <section className="palette-wardrobe" aria-label={fr ? 'Palettes de couleur' : 'Colour palettes'}>
    <header>
      <h4>{fr ? 'Palettes de couleur' : 'Colour palettes'}</h4>
      <span>{fr ? 'Niv. ' : 'Lv. '}{level}</span>
    </header>
    {pending ? <p>{fr ? 'Sprite en révision. La sélection est conservée pour son retour.'
      : 'Sprite under review. Your selection is saved for its return.'}</p> :
      <p>{fr ? 'Compare les teintes sur ta tenue actuelle. Le niveau du personnage débloque cinq couleurs supplémentaires.'
        : 'Compare colours on your current outfit. Level up this character to unlock five more colours.'}</p>}
    <div className="palette-wardrobe__stage">
      <figure style={tone(origin)}>
        <PalettePreview actor={actor} skin={origin} size={168} />
        <figcaption>{fr ? 'Teinte d’origine' : 'Original colour'}</figcaption>
      </figure>
      <figure style={tone(preview)}>
        <PalettePreview actor={actor} skin={preview} size={168} />
        <figcaption>{label(preview)}</figcaption>
      </figure>
    </div>
    <div className="palette-wardrobe__apply" aria-live="polite">
      <span>{locked ? (fr ? 'Déblocage au niveau ' : 'Unlock at level ') + preview.level
        : preview === equipped ? (fr ? 'Teinte équipée' : 'Colour equipped') : (fr ? 'Aperçu' : 'Preview')}</span>
      <button type="button" disabled={locked || preview === equipped} onClick={() => onSelect(preview === origin ? null : preview.id)}>
        {preview === origin ? (fr ? 'Rétablir' : 'Restore') : (fr ? 'Équiper' : 'Equip')}
      </button>
    </div>
    <div className="palette-wardrobe__choices">{[origin, ...SPRITE_PALETTES].map(button)}</div>
    {collected.length > 0 && <>
      <h5>{fr ? 'Portail et récompenses' : 'Portal & rewards'}</h5>
      <div className="palette-wardrobe__choices">{collected.map(button)}</div>
    </>}
  </section>;
}
