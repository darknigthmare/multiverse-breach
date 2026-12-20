import React, { useEffect, useRef, useState } from 'react';
import { drawMosaicDistrictPlan } from '../game/mosaicCityTerrain.js';
import { photoRally } from '../game/mosaicPhotoRally.js';
import './MosaicPhotoRally.css';

const SIDE = 440;

// Crop the static in-engine landscape. An unsolved clue is a tight detail.
// Once earned, the wider print includes approach paths and nearby structures.
function Photo({ district, layout, prop, taken }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext('2d');
    if (!ctx) return;
    const base = Math.max(175, prop.w, prop.h);
    const span = taken ? Math.max(440, base * 1.65) : base * .72;
    const x = Math.max(0, Math.min(district.worldW - span, prop.x - span / 2));
    const y = Math.max(0, Math.min(district.worldH - span, prop.y - span / 2));
    ctx.save();
    ctx.clearRect(0, 0, SIDE, SIDE);
    ctx.scale(SIDE / span, SIDE / span);
    ctx.translate(-x, -y);
    drawMosaicDistrictPlan(ctx, district, layout, { thumbnail: true });
    ctx.restore();
  }, [district, layout, prop, taken]);
  return <canvas ref={ref} width={SIDE} height={SIDE} aria-hidden="true"/>;
}

function saveTriptych(panel, district, fr) {
  const sheet = document.createElement('canvas');
  sheet.width = 1400;
  sheet.height = 600;
  const ctx = sheet.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#071d2b';
  ctx.fillRect(0,0,1400,600);
  ctx.fillStyle = '#91f5d6';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('CITÉ-MOSAÏQUE    /    ' + district.universe.toUpperCase(), 28, 42, 950);
  ctx.fillStyle = '#fff6db';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(district.label, 26, 98, 1020);
  ctx.font = 'bold 22px monospace';
  ctx.fillStyle = '#ffdb77';
  ctx.textAlign = 'right';
  ctx.fillText(fr ? 'RALLYE PHOTO    03 / 03' : 'PHOTO HUNT    03 / 03', 1374, 94);
  panel.querySelectorAll('canvas').forEach((photo, i) => {
    const x = 26 + i * (SIDE + 14);
    ctx.fillRect(x-2,130,SIDE+4,SIDE+4);
    ctx.drawImage(photo, x,132);
  });
  const a = document.createElement('a');
  a.download = district.id + '-triptyque.png';
  a.href = sheet.toDataURL();
  a.click();
}

export default function MosaicPhotoRally({district, layout, stops, progress, player, obstacles, fr, onLocate, onTake}) {
  const shots = photoRally(stops, district.id, progress, player, obstacles);
  const count = shots.filter(p => p.taken).length;
  const nearby = shots.some(p => p.inRange && !p.taken);
  const [open, setOpen] = useState(nearby);
  const panel = useRef(null);
  if (!shots.length) return null;
  return <details className="mosaic-rally" ref={panel} open={open} onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>{fr ? 'Rallye photo' : 'Photo hunt'} · {count}/3
      {nearby && <b> · {fr ? 'Photo à prendre ici' : 'Photo spot nearby'}</b>}
      {count === 3 && <b> · {fr ? 'Triptyque débloqué' : 'Triptych unlocked'}</b>}
    </summary>
    {open && <>
      <p>{fr ? 'Retrouve ces détails dans les rues. Sur place, rouvre le plan et prends la photo. Besoin d’un indice ? Affiche le trajet, puis choisis Rejoindre.'
        : 'Find these details in the streets. Open the map at each spot and take the photo. Need a hint? Show the route, then choose Walk to.'}</p>
      <div className="mosaic-photo-strip">
        {shots.map(({ prop, number, taken, inRange, key, label }) =>
          <article key={prop.id} data-subject={prop.id} data-taken={taken}>
            <Photo district={district} layout={layout} prop={prop} taken={taken}/>
            <strong>{taken ? '✓ ' + label : (fr ? 'Détail ' : 'Detail ') + number}</strong>
            <button type="button" data-shutter={inRange && !taken} onClick={() =>
              inRange && !taken ? onTake(prop.id) : onLocate(key)}>
              {inRange && !taken ? (fr ? 'Prendre la photo' : 'Take photo') : (fr ? 'Voir le trajet' : 'Show route')}
            </button>
          </article>)}
      </div>
      <div aria-live="polite">
        {count === 3 ? <button type="button" data-save-triptych onClick={() => saveTriptych(panel.current, district, fr)}>
          {fr ? 'Enregistrer le triptyque' : 'Save triptych'} · PNG
        </button> : <span>{count}/3 · {fr ? 'Trois clichés débloquent le triptyque.' : 'Take all three photos to unlock the triptych.'}</span>}
      </div>
    </>}
  </details>;
}
