import { fileURLToPath } from 'node:url';
import { KART_ROSTER,getKartHero } from '../../src/game/kart/kartRoster.js';
import { getKartUniverseTracks,kartRoadWidth } from '../../src/game/kart/kartTracks.js';
import { crossingSuits,crossingFittings } from '../../src/game/crossingSuits.js';
import { MIRELLE_COMPLETE_SPRITES } from '../../src/game/spriteAssets.js';

// Source catalogues import campaign art, audio bindings and the entire DLC tree.
// Freeze only the school inputs while retaining the actual renderer, controls,
// geometry, engine, timing and contact tests. All 81 pilots wear closed suits.
export function schoolCatalogues(walks=false){
  const local=file=>fileURLToPath(new URL('../../src/game/'+file,import.meta.url));
  const select=(row,names)=>Object.fromEntries(names.map(k=>[k,row[k]]));
  const json=JSON.stringify;
  const roster=KART_ROSTER.filter(car=>Object.hasOwn(crossingFittings,car.heroId))
    .map(car=>select(car,['id','heroId','name','universe','kartName','color','accent','detailColor','bodyStyle',
      'signature','dimensions','driverAnchor','sprite2D','vehicleIdentity']));
  const heroes=(walks?KART_ROSTER:roster).map(car=>getKartHero(car.heroId));
  const fits=Object.fromEntries(heroes.map(h=>[h.id,crossingSuits(h)]));
  const tracks=Object.values(getKartUniverseTracks()).map(track=>{
    const record=select(track,['id','name','universe','environment','roadWidth','previousRoadWidth',
      'offroadDrag','start','laps','waypoints','checkpoints','boostPads','itemBoxes','hazards','surfaceZones']);
    const {environment}=record;
    // Keep every visible landmark, including the perspective-specific ones.
    record.environment=Object.fromEntries(Object.entries(environment).filter(([k])=>!k.startsWith('reference')));
    if(walks){
      const {id,universe,roadWidth,waypoints,environment:{theme,accent,landmarks}}=record;
      return {id,universe,roadWidth,waypoints,environment:{theme,accent,landmarks:landmarks.filter(l=>!l.decorative)}};
    }
    return record;
  });
  if(tracks.length!==525||roster.length!==81||heroes.length!==(walks?1912:81)||Object.values(fits).some(s=>s.length!==2)){
    throw Error('Missing kart school inputs');
  }
  const sources=new Map([
    [local('kart/kartTracks.js'),`
      const tracks=${json(Object.fromEntries(tracks.map(track=>[track.id,track])))};
      export const getKartUniverseTracks=()=>tracks;
      export const kartRoadWidth=${kartRoadWidth.toString()};
      export const getKartTrackEnvironment=track=>track.environment;
    `],
    [local('kart/kartRoster.js'),`
      export const KART_ROSTER=${json(walks?KART_ROSTER.map(car=>select(car,['heroId','name','universe'])):roster)};
      export const getKartRoster=()=>KART_ROSTER;
      const pilots=${json(heroes.map(h=>select(h,['id','universe','name','primaryColor','secondaryColor'])))};
      export const getKartForHero=id=>KART_ROSTER.find(car=>car.heroId===id)||null;
      export const getKartHero=id=>pilots.find(p=>p.id===id)||null;
      export const getKartDriverFrame=(spec,src)=>spec.driverSprite?.candidates.find(c=>c.src===src)||null;
    `],
    [local('crossingSuits.js'),`
      const fits=${json(fits)};
      export const crossingFittings=${json(crossingFittings)};
      export const crossingSuits=actor=>Object.hasOwn(fits,actor.id)&&!actor.sourceLocked&&!actor.sourceSceneId
        &&actor.universe===fits[actor.id][0].universe?fits[actor.id]:[];
      export const resolveCrossingSuit=(actor,id)=>crossingSuits(actor).find(s=>s.id===id)||null;
      export const wornCrossingSuit=actor=>resolveCrossingSuit(actor,actor.activeSkin?.id);
    `],
    [local('spriteAssets.js'),`export const MIRELLE_COMPLETE_SPRITES=${json(select(MIRELLE_COMPLETE_SPRITES,['kartDirections']))}`]
  ]);
  const guideSources=['kart/kartTracks.js','kart/kartRoster.js','crossingSuits.js'].map(local);
  return {name:'kart-school-catalogues',enforce:'pre',load(id){if(!walks||guideSources.includes(id))return sources.get(id);}};
}
