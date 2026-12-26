import React from 'react';
import { cityPhases, cityTime, localConditions } from '../game/mosaicCityClimate.js';
import { residentSchedule } from '../game/mosaicResidentSchedule.js';
import { streetEvents, streetSeals } from '../game/mosaicStreetEvents.js';
import { weatherPatrol } from '../game/mosaicWeatherPatrol.js';
import './MosaicCityClock.css';

export default function MosaicCityClock({district,layout,clock,lang,residents,scenery,onTrial,onResident,progress,blocked}){
  const fr=lang==='fr';
  const i=fr?0:1;
  const phase=cityPhases[clock.phase];
  const condition=localConditions[clock.weather];
  const patrol=!blocked && onTrial && weatherPatrol(district,scenery,clock);
  return <details className="mosaic-clock" data-city-weather={clock.weather} data-city-phase={clock.phase}
    style={{'--sky':phase.color,'--weather':condition[2]}}>
    <summary>
      <span className="mosaic-clock-time">{cityTime(clock.minute)}</span>
      <span>{phase[lang]} · <b>{condition[i]}</b></span>
      <span>{fr?'Prévisions et horaires':'Forecast and schedules'}</span>
    </summary>
    <div className="mosaic-clock-body">
      <div className="mosaic-forecast">
        <p><b>{fr?'Jour':'Day'} {clock.day}</b> · {fr?'Prévision à':'Forecast for'} {cityTime((clock.slot+1)*120)}
          {' · '}{localConditions[clock.forecast][i]}</p>
        <div className="mosaic-hours" aria-hidden="true">
          {cityPhases.map((p,j)=><span key={p.at} style={{'--phase':p.color}} data-current={j===clock.phase}>
            {p[lang]}<br/>{cityTime(p.at)}
          </span>)}
        </div>
        <p>{fr?'Une journée dure six minutes dans les rues. Le temps s’arrête dans le terminal.':
          'A day lasts six minutes in the streets. Time stops in the terminal.'}</p>
        {!blocked && onTrial && <button type="button" data-city-wait onClick={()=>onTrial('wait')}>
          {fr?'Attendre':'Wait until'} · {cityTime(clock.next.at)} · {clock.next[lang]}
        </button>}
      </div>
      {patrol && <div className="mosaic-watch">
        <strong>{fr?'Tournée du moment':'Current patrol'}</strong>
        <p>{patrol.hint[lang]}</p>
        <button type="button" data-city-watch={patrol.variant} onClick={()=>onTrial('watch')}>
          <b>{patrol.title[lang]}</b>
          <small>{streetSeals(progress,district.id)&(1<<patrol.variant)?'◆ ':'◇ '}
            {fr?'Sceau':'Seal'} · {streetEvents[patrol.variant].title[lang]}</small>
        </button>
      </div>}
      {residents?.length>0 && <div className="mosaic-timetable">
        <strong>{fr?'Déplacements des habitants':'Resident journeys'}</strong>
        <ul>{residents.map(npc=>{
          const {stop,at,next,until}=residentSchedule(npc,layout,clock);
          return <li key={npc.hero.id}>
            <div><b>{npc.hero.name}</b>
              <span>{cityTime(at)} · {stop[lang]}</span>
              <span>{cityTime(until)} · {next[lang]}</span>
            </div>
            {!blocked && onResident && <button type="button" data-schedule-visit={npc.hero.id}
              onClick={()=>onResident(npc)} aria-label={(fr?'Rejoindre ':'Meet ')+npc.hero.name}>
              {fr?'Rejoindre':'Meet'}
            </button>}
          </li>;
        })}</ul>
      </div>}
    </div>
  </details>;
}
