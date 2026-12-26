// The three seals live beside the district record. Only finishing the full
// outing earns a seal. Quitting discards the current pulse, never a saved lap.
export const streetEvents = [
  { title:{fr:'Éclat',en:'Flare'}, color:'#7ae4ff',
    hint:{fr:'Rejoins les trois repères. Quand l’anneau passe au vert, utilise E ou Interagir pour capter l’éclat.',
      en:'Reach the three markers. When the ring turns green, use E or Interact to catch the flare.'} },
  { title:{fr:'Ancrage',en:'Anchor'}, color:'#ffe098',
    hint:{fr:'Immobilise-toi au centre de chaque repère pour fixer l’ancre. Un mouvement interrompt la charge en cours.',
      en:'Stand still at the centre of each marker to set the anchor. Moving interrupts the current charge.'} },
  { title:{fr:'Éclipse',en:'Eclipse'}, color:'#d5b3ff',
    hint:{fr:'À chaque repère, capte deux impulsions avec E ou Interagir. Reste dans le cercle entre les deux signaux verts.',
      en:'Catch two pulses at each marker with E or Interact. Stay in the circle between the two green signals.'} }
];

export function streetSeals(progress,id) {
  const mask=progress?.streetEvents?.[id];
  return Number.isInteger(mask) && mask>=0 && mask<=7 ? mask : 0;
}
export function sealCount(progress,id){
  const mask=streetSeals(progress,id);
  return streetEvents.filter((_,i)=>mask & (1<<i)).length;
}

// Spread the beacons across the local map. Use the outer areas when the
// centre has fewer than three stops. Labels are those of the actual scenery on the map.
export function streetTrial(district,stops,variant,assisted=false,offset=0){
  if(!Number.isInteger(variant) || !streetEvents[variant])return null;
  const event=streetEvents[variant];
  const centre=stops.filter(s=>!s.prop.id.startsWith('outer-'));
  const choices=centre.length>=3 ? centre : stops;
  if(choices.length<3)return null;
  const seed=[...district.id].reduce((n,c)=>(n*31+c.codePointAt(0))>>>0,0);
  const selected=[choices[(seed+variant+offset)%choices.length]];
  while(selected.length<3){
    const distance=s=>Math.min(...selected.map(t=>Math.hypot(s.point.x-t.point.x,s.point.y-t.point.y)));
    const best=choices.reduce((a,b)=>distance(a)>distance(b)?a:b);
    if(distance(best)<110)return null;
    selected.push(best);
  }
  const points=selected.map(({point,prop,label},i)=>{
    const text=label.replace(/^[0-9]+ · /,'').replace(/ \(-?\d+, -?\d+\)$/,'');
    return {...point,id:prop.id,color:event.color,fr:text,en:text,
      ...(variant===1?{hold:1200+i*400}:{interact:true,period:2600-i*300})};
  });
  return {id:'street',variant,assisted,points,size:points.length,...event};
}

export function pulseState(run){
  const {period}=run.trial.points[run.next];
  const phase=run.held%period/period;
  return {phase,ready:phase>=.55};
}

// Charge only on site. Walking out loses a half-finished double pulse.
// With assistance the first open window waits indefinitely for input.
export function stepStreet(run,point,near,moving,elapsedMs) {
  if(!near || (point.hold && moving)){
    return run.held || run.echo ? {run:{...run,held:0,echo:false}} : null;
  }
  let held=run.held+elapsedMs;
  if(point.hold && held>=point.hold)return {advance:true};
  if(!point.hold && run.trial.assisted)held=Math.min(held,point.period*.75);
  return held===run.held ? null : {run:{...run,held}};
}

export function advanceStreet(run,progress){
  if(run.next+1<run.trial.points.length){
    return {run:{...run,next:run.next+1,held:0,echo:false},event:'step'};
  }
  const id=run.districtId,old=streetSeals(progress,id);
  const mask=old | (1<<run.trial.variant);
  const result={run:null,event:'finish'};
  if(mask!==old){
    result.progress={...progress,streetEvents:{...progress.streetEvents,[id]:mask}};
    result.event='seal';
  }
  return result;
}

export function catchPulse(run,progress){
  if(!pulseState(run).ready)return {run};
  if(run.trial.variant===2 && !run.echo)return {run:{...run,held:0,echo:true},event:'echo'};
  return advanceStreet(run,progress);
}

export function pulseLabel(run,lang){
  const fr=lang==='fr';
  const suffix=run.trial.variant===2?(run.echo?' · 2/2':' · 1/2'):'';
  return (pulseState(run).ready?(fr?'Capter':'Catch'):(fr?'Attends le vert':'Wait for green'))+suffix;
}
