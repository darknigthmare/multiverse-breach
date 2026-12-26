import React, { useMemo, useState } from 'react';
import { districtRoute, districtSiteFor } from '../game/districtRpgSites.js';
import { fighterArena, fighterFieldChoices } from '../game/fighterArena.js';
import { createSmashArena } from '../game/smashArenas.js';
import { describe } from '../game/rpgTerrainText.js';

const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();

function ArenaHint({preset,world,lang}){
  const fr=lang==='fr';
  if(preset.mode==='Fighter'){
    const {field}=fighterArena(world,null,960);
    return field && <div style={{display:'grid',gap:4}}>
      <strong>{field.place[lang]}</strong><small>{fighterFieldChoices(field,lang)}</small>
      <small>{field.district?.rule[lang]}</small>
    </div>;
  }
  if(preset.stageVariant!=='lore' || preset.stageEventIntensity==='off' || preset.stageTopologyId!=='auto'){
    return <small>{fr?'Pour jouer la règle du royaume, sélectionne la topologie automatique, la variante Lore et des événements actifs.':
      'For realm rules, use automatic topology, Lore and active events.'}</small>;
  }
  const {realm}=createSmashArena({mode:'Smash',isCustomBattle:true,universe:world},1040,460);
  return realm && <div style={{display:'grid',gap:4}}>
    <strong>{realm.title?.[lang] || world}</strong><small>{realm.hint[lang]}</small>
  </div>;
}

export default function DistrictPicker({worlds,value,lang,style,onChange,preset}){
  const [query,setQuery]=useState('');
  const fr=lang==='fr',i=fr?0:1;
  const labels=useMemo(()=>worlds.map(world=>{
    const route=districtRoute(world);
    return {world,search:normalize([world,...(route?.[0]||[]),...(route?.[3]||[]).flatMap(p=>p.slice(0,2))].join(' '))};
  }),[worlds]);
  const words=normalize(query).split(/\s+/);
  const choices=labels.filter(item=>words.every(word=>item.search.includes(word)));
  const rpg=preset.mode==='RPG';
  const field=rpg && districtSiteFor(value);
  const title=rpg?(fr?'Expédition RPG · quartier':'RPG expedition · district'):
    preset.mode==='Fighter'?(fr?'Combat · plaques du quartier':'Duel · district plates'):
    (fr?'Mêlée · royaume':'Melee · realm');
  const control=preset.mode.toLowerCase()+'-district';
  return <div style={{display:'grid',gap:7,minWidth:0}}>
    <label className="fighter-section-label" htmlFor={control}>{title}</label>
    {worlds.length>6 && <input type="search" value={query} style={style} onChange={e=>setQuery(e.target.value)}
      placeholder={fr?'Univers, borne ou trajet':'World, marker or route'}
      aria-label={fr?'Filtrer par univers, borne ou trajet':'Filter by world, marker or route'}/>}
    <select id={control} {...{['data-'+control]:''}} style={style} value={value} onChange={e=>onChange(e.target.value)}>
      <option value="">{rpg?(fr?'Conserver le stage sans bornes':'Keep stage without markers'):(fr?'Selon le stage':'Follow stage')}</option>
      {value && !choices.some(d=>d.world===value) && <option value={value}>{value}</option>}
      {choices.map(({world})=><option key={world} value={world}>{world}</option>)}
    </select>
    {query && <small role="status">{choices.length} / {worlds.length} {fr?'univers':'worlds'}</small>}
    {!rpg && value && <ArenaHint world={value} preset={preset} lang={lang}/>}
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
