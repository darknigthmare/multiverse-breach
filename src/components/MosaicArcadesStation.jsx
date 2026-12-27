import React from 'react';
import { arcadeStation, departureIn, stationBay } from '../game/mosaicArcadesStation.js';

export function StationStops({plan,s,lang,act}){
  const {stops}=arcadeStation(plan),here=stops[stationBay(s)];
  if(here.dock!==s.at || !s.ticket)return null;
  const fr=lang==='fr',wait=departureIn(here,s);
  return <div className="arc-stops">
    {stops.filter(stop=>stop!==here).map(({k})=>{
      const name=plan.shops[k].label[fr?0:1];
      return <div key={k}><button type="button" data-arcade-key={k+1}
        title={name} disabled={wait>0} onClick={()=>act(String(k+1))}>
        <b>{k+1}</b><span>{name}</span>{!!wait && <small>{wait} t</small>}
      </button>
      <button type="button" data-arcade-key={k+4} disabled={wait>0} onClick={()=>act(String(k+4))}
        aria-label={(fr?'Piloter vers ':'Drive to ')+name+' · '+(k+4)}>
        ◈ {fr?'Piloter':'Drive'} · {k+4}
      </button></div>;
    })}
  </div>;
}
