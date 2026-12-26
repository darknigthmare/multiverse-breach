import { glassPaths,anchorCircle } from './glassChallenges.js';
import { huntRecord,huntTier } from './districtHunts.js';

// Each local victory restores one pane and provides a support in the next
// discipline. The ledger contains no new currency or global campaign flags.
export const glassModes=['race','fps','tactics'];
export const glassNames={
  race:['Kart','Kart'],fps:['FPS','FPS'],tactics:['Tactique','Tactics']
};
export const glassTasks={
  race:['Course · Termine sur le podium avec un fragment de piste.','Race · Finish on the podium with a track fragment.'],
  fps:['Résonance · Traverse les deux cercles au sol et gagne.','Resonance · Visit both circles on foot and win.'],
  tactics:['Personnalisé · Choisis le terrain et bats l’IA sans perdre d’allié.','Custom · Pick the terrain and beat the CPU without losing an ally.']
};
const assists={
  race:[4,7,'s de bouclier au départ','s of shield at the start'],
  fps:[15,25,'armure au premier cercle','armor at the first circle'],
  tactics:[12,20,'bouclier par allié','shield per ally']
};
export function glassState(progress,world){
  const hunt=huntRecord(progress,world);
  if(!hunt)return null;
  const rec=progress?.districtGlass?.[world];
  const mask=rec?.id===hunt.id && Number.isInteger(rec.mask) && rec.mask>0 && rec.mask<=7?rec.mask:0;
  const seals=key=>mask===7 && Number.isInteger(rec[key]) && rec[key]>0 && rec[key]<=7 ? rec[key] : 0;
  return {world,id:hunt.id,mask,dawn:seals('dawn'),dusk:seals('dusk'),
    path:glassPaths.includes(progress.glassPath)?progress.glassPath:null,tier:huntTier(progress,world),supports:progress?.glassSupports===true};
}
export function glassIndex(progress,worlds){
  const states=new Map();
  for(const world of worlds){
    const state=glassState(progress,world);
    if(state)states.set(world,state);
  }
  return states;
}
export function paneOwned(state,mode){
  return !!((state?.mask||0)&(1<<glassModes.indexOf(mode)));
}
export function giftText(state,mode,lang){
  const spec=assists[mode];
  return '+'+spec[Number(state.tier>0)]+' '+spec[lang==='fr'?2:3];
}
export function glassRun(state,mode,venue){
  if(!state || !glassModes.includes(mode) || !venue)return null;
  const prev=glassModes[(glassModes.indexOf(mode)+2)%3];
  const supported=state.supports && paneOwned(state,prev);
  const path=state.mask===7 && glassPaths.includes(state.path)?state.path:null;
  const earned=path && Boolean(state[path] & (1<<glassModes.indexOf(mode)));
  return {world:state.world,id:state.id,mode,venue,owned:paneOwned(state,mode),
    path:earned?null:path,earned:earned?path:null,count:0,
    upgraded:state.tier>0,support:supported?assists[mode][Number(state.tier>0)]:0};
}
export function glassRace(state,track,timeTrial,rally){
  return !timeTrial && !rally && track?.family==='universe' && track.universe===state?.world?
    glassRun(state,'race',track.id):null;
}
export function glassFps(state,arena){
  return arena?.layout==='resonance' && arena.universe===state?.world && arena.circles?.length===2?
    glassRun(state,'fps',arena.id):null;
}
export function glassTactics(state,stage,field){
  return stage?.mode==='Tactics' && stage.isCustomBattle && stage.customBattle?.opponentControl==='cpu' &&
    field?.source?.universe===state?.world && field?.id===stage.tacticsBattlefieldId ?
      glassRun(state,'tactics',field?.id):null;
}
export function visitGlassCircle(state,circle){
  const run=state.glass;
  if(!run || state.phase!=='running'||state.paused||state.hp<=0)return;
  const i=(!circle || state.jumpHeight || state.jumpVelocity)?-1:state.arena.circles.indexOf(circle);
  if(run.path)anchorCircle(state,i);
  if(i<0 || i>1 || (run.visited&(1<<i)))return;
  if(!run.visited)state.armor+=run.support;
  run.visited=(run.visited||0)|(1<<i);
  state.statusText=state.lang==='fr'?'Vitrail · Cercles ':'Glass · Circles ';
  state.statusText+=run.visited===3?'2/2':'1/2'+(run.support?' · +'+run.support:'');
}

// The engine owns the venue and local run. A selector change, a DNF, a
// spectator report, or the same result twice cannot complete another pane.
export function finishGlass(run,result,summary){
  if(!run || (run.owned && !run.path))return null;
  if(run.path){
    if(!run.owned || !glassPaths.includes(run.path))return null;
    if(run.mode==='fps'){
      if(run.count!==3 || summary?.glass!==run)return null;
    }else if(summary?.glassSeal!==run.path)return null;
  }
  if(run.mode==='race'){
    if(result!=='completed'||summary?.mode!=='Race'||summary.trackId!==run.venue||!Number.isInteger(summary.rank)||
      summary.rank<1||summary.rank>3||!Number.isSafeInteger(summary.trackFragments)||summary.trackFragments<1)return null;
  }else if(run.mode==='fps'){
    if(result!=='victory' || run.visited!==3 || summary?.runMode!==run.venue || summary?.arena?.universe!==run.world)return null;
  }else if(run.mode==='tactics'){
    if(result!=='victory'||summary?.mode!=='Tactics'||summary.battlefieldId!==run.venue||
      !run.party||run.party!==summary.survivingHeroes)return null;
  }else return null;
  return {id:run.id,world:run.world,mode:run.mode,...(run.path?{path:run.path}:{})};
}
export function restorePane(progress,receipt,mode=receipt?.mode){
  if(!receipt || receipt.mode!==mode || !glassModes.includes(receipt.mode))return progress;
  const state=glassState(progress,receipt.world);
  if(!state || receipt.id!==state.id)return progress;
  const bit=1<<glassModes.indexOf(receipt.mode);
  let next;
  if(receipt.path!==undefined){
    const path=receipt.path;
    if(state.mask!==7||!glassPaths.includes(path)||state.path!==path||(state[path]&bit))return progress;
    next={id:state.id,mask:7,dawn:state.dawn,dusk:state.dusk,[path]:state[path]|bit};
  }else{
    if(paneOwned(state,receipt.mode))return progress;
    next={id:state.id,mask:state.mask|bit};
  }
  return {...progress,districtGlass:{...progress.districtGlass,[state.world]:next}};
}
