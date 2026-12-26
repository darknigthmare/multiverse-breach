import React, { useMemo, useState } from 'react';
import { districtRoute, districtSiteFor } from '../game/districtRpgSites.js';
import { describe } from '../game/rpgTerrainText.js';

const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();

export default function RpgDistrictPicker({worlds,value,lang,style,onChange}){
  const [query,setQuery]=useState('');
  const fr=lang==='fr',i=fr?0:1;
  const labels=useMemo(()=>worlds.map(world=>{
    const route=districtRoute(world);
    return {world,search:normalize([world,...(route?.[0]||[]),...(route?.[3]||[]).flatMap(p=>p.slice(0,2))].join(' '))};
  }),[worlds]);
  const words=normalize(query).split(/\s+/);
  const choices=labels.filter(item=>words.every(word=>item.search.includes(word)));
  const field=districtSiteFor(value);
  return <div style={{display:'grid',gap:7,minWidth:0}}>
    <label className="fighter-section-label" htmlFor="rpg-district">{fr?'Expédition RPG · quartier':'RPG expedition · district'}</label>
    {worlds.length>6 && <input type="search" value={query} style={style} onChange={e=>setQuery(e.target.value)}
      placeholder={fr?'Univers, borne ou trajet':'World, marker or route'}
      aria-label={fr?'Filtrer par univers, borne ou trajet':'Filter by world, marker or route'}/>}
    <select id="rpg-district" data-rpg-district="" style={style} value={value} onChange={e=>onChange(e.target.value)}>
      <option value="">{fr?'Conserver le stage sans bornes':'Keep stage without markers'}</option>
      {value && !choices.some(d=>d.world===value) && <option value={value}>{value}</option>}
      {choices.map(({world})=><option key={world} value={world}>{world}</option>)}
    </select>
    {query && <small role="status">{choices.length} / {worlds.length} {fr?'univers':'worlds'}</small>}
    {field && <div style={{background:field.material.shade,color:'#ecf7ff',borderLeft:'3px solid '+field.color,padding:12,display:'grid',gap:6}}>
      <strong>{field.title[i]}</strong>
      <small>{field.hint[i]}</small>
      {field.nodes.map((node,k)=><div key={k} style={{paddingBlock:4,borderTop:'1px solid #fff3'}}>
        <b>{k+1} · {node.label[i]}</b> <span style={{color:'#ffd580'}}>→ {node.next+1}</span>
        <small style={{display:'block'}}>{describe(node,fr)}
          {node.pressure && (fr?' · Ennemis +':' · Enemies +')+node.pressure+' ATB'}</small>
      </div>)}
      <strong style={{color:'#ffd580'}}>{fr?'Liaison':'Link'} · {describe(field.link,fr)}</strong>
    </div>}
  </div>;
}
