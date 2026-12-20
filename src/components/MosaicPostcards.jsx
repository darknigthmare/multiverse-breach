import React, { useEffect, useMemo, useRef, useState } from 'react';
import { cityAlbum, drawCityPostcard, printName, PRINT_WIDTH, PRINT_HEIGHT } from '../game/mosaicPostcards.js';

function Print({ card, fr, here, onTravel }) {
  const canvas = useRef(null);
  const { district, tier } = card;
  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    if (ctx) drawCityPostcard(ctx, card, fr);
  }, [card, fr]);

  function download() {
    const a = document.createElement('a');
    a.download = district.id + '-' + tier + '.png';
    a.href = canvas.current.toDataURL();
    a.click();
  }

  return <>
    <canvas ref={canvas} width={PRINT_WIDTH} height={PRINT_HEIGHT} data-postcard={tier}
      role="img" aria-label={district.label + ' · ' + printName(tier, fr)} />
    <div className="mosaic-print-tools">
      <button type="button" data-print-save onClick={download}>{fr ? 'Enregistrer la carte' : 'Save postcard'} · PNG</button>
      {!here && <button type="button" onClick={() => onTravel(district.id)}>
        {fr ? 'Retourner sur place' : 'Visit again'} →</button>}
    </div>
  </>;
}

export default function MosaicPostcards({ index, currentId, fr, onTravel }) {
  const { cards, total, gold } = useMemo(() => cityAlbum(index.entries), [index]);
  const [picked, setPicked] = useState('');
  const [open, setOpen] = useState(false);
  if (!total) return null;
  const pos = Math.max(0, cards.findIndex(c => c.district.id === (picked || currentId)));
  const card = cards[pos];
  const shift = step => setPicked(cards[(pos + step + cards.length) % cards.length].district.id);
  return <details className="mosaic-postcards" onToggle={e => setOpen(e.currentTarget.open)}>
    <summary>{fr ? 'Cartes postales' : 'Postcards'} · {cards.length}/{total} · {gold} {fr ? 'en or' : 'gold'}</summary>
    {open && <>
      <p>{fr ? 'Relève les trois panoramas d’un quartier pour recevoir sa carte. Ouvre son passage pour le timbre argent, puis termine le contre-la-montre des relais pour l’or.'
        : 'Visit all three lookouts in a district to earn its postcard. Open its shortcut for a silver stamp, then finish the relay time trial for gold.'}</p>
      {card && <>
        <nav className="mosaic-print-tools" aria-label={fr ? 'Album de voyage' : 'Travel album'}>
          {cards.length > 1 && <button type="button" aria-label={fr ? 'Carte précédente' : 'Previous postcard'} onClick={() => shift(-1)}>←</button>}
          <select value={card.district.id} onChange={e => setPicked(e.target.value)} aria-label={fr ? 'Choisir une carte' : 'Choose a postcard'}>
            {cards.map(({district, tier}) => <option key={district.id} value={district.id}>
              {district.universe} · {printName(tier, fr)}
            </option>)}
          </select>
          {cards.length > 1 && <button type="button" aria-label={fr ? 'Carte suivante' : 'Next postcard'} onClick={() => shift(1)}>→</button>}
        </nav>
        <strong aria-live="polite">{card.district.label} · {printName(card.tier, fr)} · {pos + 1}/{cards.length}</strong>
        <Print card={card} fr={fr} here={card.district.id === currentId} onTravel={onTravel}/>
      </>}
    </>}
  </details>;
}
