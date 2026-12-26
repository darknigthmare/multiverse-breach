import { localConditions } from './mosaicCityClimate.js';
import { streetTrial } from './mosaicStreetEvents.js';

// A watch is offered until the next change of conditions. All three stops
// and their rules are locked on departure, including on crossing midnight.
const tasks={
  clear:['Suivre les ombres','Track the shadows'],
  rain:['Jauger le ruissellement','Gauge the runoff'],
  mist:['Guider dans la brume','Guide through the mist'],
  breeze:['Relever les vents','Chart the winds'],
  blossom:['Recueillir les pétales','Gather petals'],
  leaves:['Suivre les feuilles','Follow the leaves'],
  snow:['Lire les traces','Read the tracks'],
  ice:['Baliser la glace','Mark the ice'],
  sand:['Retrouver les bornes','Find the buried markers'],
  heat:['Repérer les abris','Find shade'],
  salt:['Cartographier les vagues','Map the waves'],
  tide:['Mesurer le courant','Measure the current'],
  bubbles:['Suivre les bulles','Trace the bubbles'],
  plankton:['Observer le plancton','Observe the plankton'],
  ember:['Éteindre les braises','Douse the embers'],
  ash:['Prélever les cendres','Sample the ash'],
  steam:['Sonder les évents','Inspect the vents'],
  dust:['Filtrer la poussière','Filter the dust'],
  still:['Écouter le silence','Listen for echoes'],
  glow:['Photométrie de terrain','Measure the glow'],
  beam:['Aligner les faisceaux','Align the beams'],
  static:['Isoler le signal','Isolate the signal'],
  orbit:['Pointer les balises','Sight the orbital beacons'],
  aurora:['Fixer les couleurs','Capture the colours'],
  eclipse:['Rétablir les feux','Restore the lights'],
  spore:['Recenser les spores','Survey the spores']
};
export function weatherPatrol(district,stops,climate){
  const {weather,phase,slot}=climate;
  const variant=phase===3?2:['ice','rain','static','ash','mist','eclipse','sand'].includes(weather)?1:0;
  const route=streetTrial(district,stops,variant,true,slot+phase);
  if(!route)return null;
  const [fr,en]=tasks[weather];
  const double=variant===2;
  const scanFirst=(slot+phase)%2===0;
  const hint={
    fr:'Reste immobile aux repères « Mesure ». Aux signaux, attends le vert puis utilise E ou Interagir'
      +(double?' deux fois, une fois par impulsion.':'.')+' Le vert reste allumé.',
    en:'Stand still at “Reading” markers. On signals, wait for green and press E or Interact'
      +(double?' twice, once per pulse.':'.')+' Green waits for you.'
  };
  const points=route.points.map(({id,x,y,fr:nameFr,en:nameEn},i)=>{
    const point={id,x,y,color:localConditions[weather][2]};
    if((i%2===0)===scanFirst){
      return {...point,fr:'Mesure · '+nameFr,en:'Reading · '+nameEn,hold:1000+phase*200+i*150};
    }
    return {...point,fr:'Signal · '+nameFr,en:'Signal · '+nameEn,interact:true,period:2000+phase*200};
  });
  return {...route,title:{fr,en},points,hint,weather,phase};
}
