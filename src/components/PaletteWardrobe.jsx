import React from 'react';
import { drawPixelSprite } from '../game/renderer.js';
import { SKIN_CATALOG } from '../game/narrativeSystems.js';
import { applyActorAppearance } from '../game/wardrobe.js';
import './PaletteWardrobe.css';

// Use the same preview for a portal card and its wardrobe button. Start from
// the original actor so selecting Origin never previews the previous costume.
export function PalettePreview({ actor, skin, className }) {
  const preview = applyActorAppearance(actor, skin.id, SKIN_CATALOG);
  return <canvas key={actor.id + '/' + skin.id} className={className}
    width="104" height="96" aria-hidden="true" ref={canvas => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawPixelSprite(ctx, 52, 84, preview, 0, 1, 76, 'nexus');
    }} />;
}

export default function PaletteWardrobe({ actor, palettes, selectedId, onSelect, lang }) {
  const fr = lang === 'fr';
  return <section className="palette-wardrobe" aria-label={fr ? 'Palettes disponibles' : 'Available palettes'}>
    <h4>{fr ? 'Palettes disponibles' : 'Available palettes'}</h4>
    <p>{fr
      ? 'Les éclats aux pieds du personnage reprennent les deux couleurs de la palette. Le dessin d’origine et les statistiques restent intacts.'
      : 'The shards at the character’s feet show both palette colours. The original artwork and stats stay intact.'}</p>
    <div className="palette-wardrobe__choices">
      {palettes.map(skin => {
        const primary = skin.colors.primaryColor || actor.primaryColor;
        const secondary = skin.colors.secondaryColor || actor.secondaryColor;
        const active = (selectedId || 'default') === skin.id;
        return <button type="button" key={skin.id} aria-pressed={active}
          style={{ '--palette-light': primary, '--palette-dark': secondary }}
          onClick={() => onSelect(skin.id === 'default' ? null : skin.id)}>
          <PalettePreview actor={actor} skin={skin} />
          <span className="palette-wardrobe__colour" aria-hidden="true" />
          <strong>{skin.name[lang]}</strong>
          <span>{active ? (fr ? 'Équipée' : 'Equipped') : (fr ? 'Équiper' : 'Equip')}</span>
        </button>;
      })}
    </div>
  </section>;
}
