import huntIds from './districtHunts.json' with { type: 'json' };
import routes from './districtRoutes.json' with { type: 'json' };
import { interiorFor } from './mosaicInterior.js';

// The two local switches and the mid-walk landmark form the three orders.
// The left-to-right order is geographic. The five-ring route determines
// elevation, the direction of the chain and the price of overcharging.
const orders={
  stealth:['delay','charge','heal','reset'],
  defense:['atb','heal','charge','shield'],
  outage:['reset','delay','charge','atb'],
  surge:['charge','atb','heal','delay'],
  duel:['atb','charge','reset','shield'],
  glide:['heal','delay','atb','charge'],
  signal:['reset','charge','delay','heal'],
  ascent:['delay','atb','reset','charge'],
  freight:['charge','heal','reset','delay']
};
const surfaces={circuit:'alloy',rivet:'alloy',cell:'clock',avenue:'compass',swell:'deck',
  leaf:'deck',lattice:'seals',ridge:'temple',masonry:'temple'};
const markers=new Map();
function effect(kind,rank,linked=false){
  if(kind==='reset')return {reset:true};
  const base={shield:48,atb:14,heal:10,delay:16,charge:17};
  return {[kind]:base[kind]+rank+(linked?7:0)};
}

export function districtRoute(world){
  return typeof world==='string' && Object.hasOwn(routes,world)?routes[world]:null;
}

export function districtSiteFor(world){
  const route=districtRoute(world);
  if(!route)return null;
  if(markers.has(world))return markers.get(world);
  const [title,biome,[shade,base,light,color,hatch],places,waypoints]=route;
  const {mode,seed}=interiorFor(world);
  const right=waypoints.at(-1)[0]>waypoints[0][0];
  const order=orders[mode];
  const rank=i=>Math.round(Math.hypot(waypoints[i][0]-waypoints[i+1][0],waypoints[i][1]-waypoints[i+1][1]))%9;
  const sorted=places.map(([fr,en,x,y],k)=>({label:[fr,en],x,y,k})).sort((a,b)=>a.x-b.x);
  const nodes=sorted.map(({label,x,y,k},i)=>({
    label:label.map(name=>name.split(' · ')[0]),place:label,
    x:.346+i*.145+.031*x/2880,y:.687+.158*y/1800,
    next:(i+(right?1:2))%3,
    ...effect(order[k],rank(k)),
    ...(order[k]==='charge'?{pressure:7+rank(3)}:{})
  }));
  const site={id:'district/'+world,universe:world,biome,mode,title,limit:2,nodes,
    hint:['Deux bornes. Suis la flèche dorée pour les enchaîner.','Two markers. Follow the gold arrow to link them.'],
    link:effect(order[3],rank(3),true),color,
    material:{surface:surfaces[hatch] || 'compass',light,base,shade,metal:['#e4b66a','#bbccde','#bde3cf'][seed%3],accent:color},
  };
  markers.set(world,site);
  return site;
}

// Free rooms require an explicit terrain choice. Never alter a tutorial,
// protected scene, original-world order, peaceful stage or local PvP match.
export function districtRpgSite(stage){
  if(stage?.mode!=='RPG' || stage.forceBaseArena || stage.dlcSuppressedArena ||
      stage.nonCombat || stage.nonCombatTrial || stage.sourceSceneId || stage.sourceScene ||
      stage.originalContent || stage.chapterId || stage.difficulty==='Tutorial')return null;
  if(stage.isCustomBattle || stage.customBattle){
    if(!stage.isCustomBattle || stage.customBattle?.opponentControl!=='cpu' || stage.rpgDistrict!==stage.universe)return null;
  }else if(!Number.isSafeInteger(Number(stage.id)) || Number(stage.id)<=0 || !stage.name ||
    (stage.universe==='Nexus de Convergence' && !(stage.districtHunt && stage.id===huntIds[stage.universe])) || stage.finalGameBoss)return null;
  return districtSiteFor(stage.universe);
}
