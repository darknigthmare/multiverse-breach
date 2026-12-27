import React, { useMemo, useState } from 'react';
import { applyPlayerAppearance } from '../game/wardrobe.js';
import { createReducedMotionReader } from '../game/reducedMotion.js';
import { PalettePreview } from './PaletteWardrobe.jsx';

const poses = {
  idle: ['Repos', 'Idle'], run: ['Course', 'Run'], attack: ['Attaque', 'Attack'],
  defense: ['Garde', 'Guard'], special: ['Spéciale', 'Special'], hit: ['Impact', 'Hit'],
  jump: ['Saut', 'Jump'], dead: ['À terre', 'Down']
};
const natural = { id: 'default' };
const reduced = createReducedMotionReader();

export default function PatrolPreview({ actor, item, fr, children }) {
  const [pose, setPose] = useState('idle');
  const [playing, setPlaying] = useState(false);
  const dressed = useMemo(() => applyPlayerAppearance(actor, item.id, {}), [actor, item.id]);
  const animate = playing && !reduced() && pose !== 'dead';
  const series = item.patrol?.night ? 'midnight' : item.host ? 'guest' : item.patrol ? 'patrol' : 'first';
  return <div className={'outfit-motion '+series+'-preview'} data-series={series}>
    {pose === 'idle' && !animate
      ? children
      : <PalettePreview actor={dressed} skin={natural} className="character-wardrobe__sprite"
          pose={pose} animate={animate} size={224} />}
    <select value={pose} aria-label={fr ? 'Mouvement de la tenue' : 'Outfit motion'}
      onChange={event => setPose(event.target.value)}>
      {Object.entries(poses).map(([id, names]) => <option value={id} key={id}>{names[fr ? 0 : 1]}</option>)}
    </select>
    {!reduced() && pose !== 'dead' && <button type="button" onClick={() => setPlaying(!playing)}>
      {playing ? (fr ? 'Arrêter' : 'Stop') : (fr ? 'Animer' : 'Animate')}
    </button>}
  </div>;
}
