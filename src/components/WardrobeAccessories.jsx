import React, { useMemo, useState } from 'react';
import { wardrobeAccessories } from '../game/wardrobe.js';
import { accessoryName, writeNexusGear } from '../game/wardrobeAccessories.js';
import { PalettePreview } from './PaletteWardrobe.jsx';
import './WardrobeAccessories.css';

const base = { id: 'default' };
const slots = ['beacon', 'wake'];

export default function WardrobeAccessories({ actor, inventory, gear, commit, lang }) {
  const [open, setOpen] = useState(false);
  const [sample, setSample] = useState(null);
  const [animate, setAnimate] = useState(false);
  const designs = useMemo(() => wardrobeAccessories(actor, inventory), [actor, inventory]);
  if (!designs.length) return null;
  const fr = lang === 'fr';
  const labels = fr ? ['Balise d’épaule', 'Sillage au sol'] : ['Shoulder beacon', 'Ground wake'];
  const find = id => designs.find(item => item.id === id);
  const current = slot => {
    const item = find(gear[slot]);
    return item?.unlocked ? item : null;
  };
  const display = slot => sample?.slot === slot ? find(sample.id) : current(slot);
  const preview = { ...actor, nexusGear: {
    actorId: actor.id, universe: actor.universe, beacon: display('beacon'), wake: display('wake')
  } };
  const change = (slot, id) => {
    if (id && !find(id)?.unlocked) return;
    setSample(null);
    commit(writeNexusGear(actor, { ...gear, [slot]: id }));
  };
  return <details className="gear-bench" onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>{fr ? 'Accessoires' : 'Accessories'} · {slots.filter(current).length}/2
      <span>{fr ? 'Balise et sillage' : 'Beacon and wake'}</span>
    </summary>
    {open && <div className="gear-fit">
      <figure>
        <PalettePreview actor={preview} skin={base} size={188} animate={animate} />
        <figcaption>{sample ? (fr ? 'Essayage' : 'Preview') : (fr ? 'En jeu' : 'Equipped')}</figcaption>
        <button type="button" aria-pressed={animate} onClick={() => setAnimate(!animate)}>
          {animate ? (fr ? 'Figer' : 'Pause') : (fr ? 'Animer' : 'Animate')}
        </button>
      </figure>
      <div>
        {!slots.every(current) && <p>{fr ? 'Ta tenue et ta palette restent équipées.'
          : 'Your outfit and colours stay equipped.'}</p>}
        {slots.map((slot, index) => {
          const worn = current(slot);
          const chosen = display(slot);
          const trying = sample?.slot === slot;
          return <div key={slot} className="gear-slot" data-slot={slot} style={{ '--seam': chosen?.thread }}>
            <label>{labels[index]}
              <select value={chosen?.id || ''} onChange={event => {
                const id = event.target.value;
                setSample(id === (worn?.id || '') ? null : { slot, id });
              }}>
                <option value="">{fr ? 'Sans accessoire' : 'None'}</option>
                {designs.map(item => <option key={item.id} value={item.id}>
                  {item.unlocked ? '' : (fr ? 'Verrouillé · ' : 'Locked · ')}
                  {accessoryName(item, slot, lang, true)}
                </option>)}
              </select>
            </label>
            <p role="status">{worn ? (fr ? 'Équipé · ' : 'Equipped · ') + accessoryName(worn, slot, lang)
              : (fr ? 'Emplacement libre' : 'Empty slot')}</p>
            {trying && chosen?.unlocked && <p>{fr ? 'Essayage · ' : 'Preview · '}{accessoryName(chosen, slot, lang)}</p>}
            {chosen && !chosen.unlocked && <p>{fr ? 'Droit requis dans les boosters · ' : 'Required booster right · '}
              <strong>{(chosen.sourceName || chosen.name)[lang]}</strong></p>}
            {trying && chosen?.unlocked && <button className="gear-apply" type="button" onClick={() => change(slot, chosen.id)}>
              {fr ? 'Équiper' : 'Equip'}</button>}
            {trying && <button type="button" onClick={() => setSample(null)}>{fr ? 'Annuler' : 'Cancel'}</button>}
            {worn && <button type="button" onClick={() => change(slot, null)}>{fr ? 'Retirer' : 'Remove'}</button>}
          </div>;
        })}
      </div>
    </div>}
  </details>;
}
