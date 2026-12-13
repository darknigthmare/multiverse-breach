import React, { useLayoutEffect, useRef } from 'react';
import './MosaicCityJourneys.css';

export default function MosaicCityJourneys({ lang, journey, currentDistrict, districts, destinations, canStart, onStart, onVisit, onTravel, compact }) {
  const fr = lang === 'fr';
  const next = journey?.stop;
  const local = next?.districtId === currentDistrict;
  const place = local
    ? next.type === 'npc' ? 'Mirelle' : fr ? next.fr : next.en
    : next && districts[next.districtId]?.label;
  const focusVisit = useRef(false);
  const visitButton = useRef(null);
  const choose = first => {
    focusVisit.current = true;
    onStart(first);
  };
  useLayoutEffect(() => {
    if (focusVisit.current) visitButton.current?.focus();
    focusVisit.current = false;
  }, [journey]);
  if (!journey && !canStart && !destinations.length) return null;

  const panel = <div className="mosaic-journeys">
    {(journey || canStart) && <section className="mosaic-letter" data-city-letter={journey?.index ?? 'offer'}>
      <div className="mosaic-letter-heading">
        <span>{fr ? 'MIRELLE · COURRIER DE L’ATRIUM' : 'MIRELLE · ATRIUM MAIL'}</span>
        {journey && <span>{journey.index}/{journey.total}</span>}
      </div>
      <h4>{fr ? 'La lettre sans signature' : 'The unsigned letter'}</h4>
      <p role="status">{journey?.text || (fr
        ? 'Une lettre a traversé la brèche. À l’arrivée, l’encre s’est effacée. Mirelle te propose de retrouver ses auteurs. Quel indice veux-tu suivre en premier ?'
        : 'A letter came through the breach. The ink vanished on arrival. Mirelle needs help finding its authors. Which clue will you follow first?')}</p>
      {!journey ? <div className="mosaic-journey-choices">
        <button type="button" data-letter-start="archives" onClick={() => choose('archives')}>{fr ? 'L’encre · Archives' : 'Ink · Archives'}</button>
        <button type="button" data-letter-start="forge" onClick={() => choose('forge')}>{fr ? 'Le sceau · Atelier' : 'Seal · Workshop'}</button>
      </div> : next ? <button ref={visitButton} type="button" data-letter-visit onClick={() => local ? onVisit(next) : onTravel(next.districtId)}>
        {local ? (fr ? 'Rejoindre' : 'Approach') : (fr ? 'Marcher vers' : 'Walk to')} · {place}
      </button> : <strong>{fr ? 'Lettre remise · récit archivé' : 'Letter delivered · story archived'}</strong>}
    </section>}
    {destinations.length > 0 && <section className="mosaic-journey-destinations">
      <h4>{fr ? 'Histoires dans les autres quartiers' : 'Stories in other districts'}</h4>
      <p>{fr ? 'Ton Ancre rejoint les portails à pied. Déplace-la toi-même pour interrompre le trajet.' : 'Your Anchor walks through the portals. Move manually to interrupt the journey.'}</p>
      <div className="mosaic-journey-choices">
        {destinations.map(entry => <button type="button" key={entry.id} data-journey-to={entry.id} onClick={() => onTravel(entry.id)}>
          <strong>{entry.universe}</strong>
          <span>{entry.tracked || (fr ? `${entry.count} à découvrir ou reprendre` : `${entry.count} to discover or resume`)}</span>
          <small>{fr ? 'Rejoindre' : 'Walk to'} · {entry.label} →</small>
        </button>)}
      </div>
    </section>}
  </div>;
  if (!compact) return panel;
  return <details className="mosaic-other-districts">
    <summary>{fr ? 'Courrier et trajets dans la Cité' : 'Mail and city routes'}</summary>
    {panel}
  </details>;
}
