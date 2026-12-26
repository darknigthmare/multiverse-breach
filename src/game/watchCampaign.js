// The Watch is an optional rescue campaign. The district is the stable key.
// These orders never pass through campaign completion, kills or loot rolls.
import { districtSiteFor, districtRoute } from './districtRpgSites.js';
import { RpgNexusTerrain } from './rpgNexusTerrain.js';
import { originalWalk } from './mosaicOriginalWalks.js';
import { getCityStory } from './mosaicCityStories.js';
import { interiorFor } from './mosaicInterior.js';
import { guildDrills, drillProgress, watchTechniques } from './watchGuild.js';
import { guildFor } from './mosaicCounter.js';

const incidents={
  defense:['La digue cède','Failing barrier','Les abris vont se fermer.','The shelters are closing.',[4,12,5,9]],
  signal:['Le dernier appel','One last call','La balise répète le même appel.','The beacon repeats a single call.',[2,5,13,9,6]],
  outage:['Les feux éteints','Blackout','Les guides ne voient plus les signaux.','The guides have lost sight of the signals.',[12,3,7,3,11]],
  glide:['Le courant inverse','Backflow','La navette dérive à contre-courant.','The shuttle is drifting upstream.',[5,9,12,2]],
  ascent:['La voie haute','High road','Les passerelles se détachent une à une.','The walkways are falling away one by one.',[3,6,9,12]],
  surge:['L’onde bleue','Blue surge','Une seconde vague suit la première.','A second wave follows close behind.',[11,11,2,4,7]],
  duel:['Signaux croisés','Crossed signals','Deux reflets se disputent la même issue.','Two reflections share a single exit.',[4,11,5,12,3]],
  stealth:['En silence','Silent running','Chaque rappel attire un nouvel écho.','Every call brings back another echo.',[5,7,11,12,1]],
  freight:['Le convoi arrêté','Stalled convoy','Le dernier chariot bloque la sortie.','The final cart is blocking the exit.',[10,7,4,12,2]]
};
export const watchRoutes=[
  ['Guider le convoi','Guide the convoy','Les voyageurs ont tous rejoint l’abri.','Every traveller made it to shelter.'],
  ['Sauver les archives','Save the records','Les noms effacés réapparaissent au registre.','The missing names return to the register.']
];
export const watchActions=['move','brace','mend','burst'];
const modules={
  heart:['Cœur','Core','+5 PV au départ','+5 starting HP'],
  charge:['Bobine','Coil','+20 spécial au départ','+20 starting charge'],
  ward:['Égide','Aegis','Parade +2','Guard +2'],
  repair:['Baume','Balm','Soin +4 PV','Heal +4 HP'],
  lens:['Prisme','Prism','Percée +2','Burst +2'],
  clock:['Ancre','Anchor','−12 ATB à la faille par étape','−12 rift ATB each leg']
};
const patterns=Object.keys(modules);
const plans=new Map();
export function watchPlan(world){
  const site=districtSiteFor(world);
  if(!site)return null;
  if(plans.has(world))return plans.get(world);
  const room=interiorFor(world),story=getCityStory(world),walk=originalWalk(world);
  const incident=incidents[room.mode],seed=room.seed;
  const [,, ,places,points]=districtRoute(world);
  const distance=points.slice(1).map(([x,y],i)=>Math.round(Math.hypot(x-points[i][0],y-points[i][1])));
  const gear=[seed%6,(seed+1+distance[1]%5)%6].map(k=>{
    const type=patterns[k],spec=modules[type];
    return {type,names:['fr','en'].map((lang,i)=>spec[i]+' · '+guildFor(room,lang).material),effects:spec.slice(2)};
  });
  const result={world,room,site,incident,gear,seed,distance,places,
    intro:story?[story.fr,story.en]:[walk[0].noteFr,walk[0].noteEn],
    archive:story?[story.collectionFr,story.collectionEn]:[walk[2].fr,walk[2].en],
    title:[incident[0]+' · '+site.title[0],incident[1]+' · '+site.title[1]]};
  plans.set(world,result);
  return result;
}
const integer=n=>Number.isSafeInteger(n) && n>=4 && n<=16;
export function watchLedger(progress,world){
  const record=progress?.districtWatch?.[world];
  const best=[0,1].map(i=>integer(record?.best?.[i])?record.best[i]:0);
  const done=best.filter(Boolean).length;
  const owned=[0,1].filter(i=>Array.isArray(record?.owned) && record.owned.includes(i)).slice(0,done);
  return {best,done,owned,coins:done-owned.length};
}
export function watchEquipment(progress,available){
  const item=progress?.watchModule;
  if(!item || (available && !available.includes(item.world)) ||
    !watchLedger(progress,item.world).owned.includes(item.slot))return null;
  const plan=watchPlan(item.world);
  if(!plan)return null;
  const gear=plan.gear[item.slot];
  const rank=watchMastery(progress,plan)[item.slot];
  if(!rank)return gear;
  return {...gear,technique:watchTechniques(plan,item.slot)[rank.choice]};
}
export function beginWatch(plan,route,equipment=null){
  if(!plan || (route!==0 && route!==1))return null;
  const gear=equipment?.type ?? equipment;
  const hp=28+5*Number(gear==='heart');
  return {route,gear,technique:equipment?.technique,spent:false,leg:0,turn:0,local:0,hp,maxHp:hp,charge:gear==='charge'?40:20,
    atb:0,rift:gear==='clock'?-12:0,cd:0,shield:0,step:0,bound:[],linked:false,copied:false,log:null};
}
// Certification tests always issue the shop's stock module. They do not
// unequip a module the player brought from another district.
export function beginWatchTrial(plan,slot){
  if(!plan || ![0,1].includes(slot))return null;
  return {...beginWatch(plan,slot,plan.gear[slot]),drills:guildDrills(plan,slot),marks:0,used:[]};
}
export function watchForecast(plan,s,k=null){
  if(s.leg>=2 || s.hp===0 || s.local>=(s.drills?7:8))return null;
  const {leg,route,local}=s;
  const {incident,distance,seed}=plan;
  const cycle=incident[4];
  const pulse=cycle[(seed+local+leg*2+route)%cycle.length];
  const speed=s.drills ? 64+distance[leg+2*route]%14 : 62+distance[leg+2*route]%22;
  const target=(s.drills?18+leg*2:14+leg*5)+distance[leg+2*route]%4;
  const danger=pulse+leg+route+Number(!!s.drills);
  const projected=s.bound.length<2 && Number.isInteger(k) && k>=0 && k<3 && !s.bound.includes(k)?bind(plan,s,k):s;
  const risk=projected.rift+speed-projected.atb;
  const next=s.bound.length===1?plan.site.nodes[s.bound[0]].next:null;
  return {danger,risk,speed,next,target};
}

// Once both markers are committed, wave timing no longer depends on the
// chosen order. Show raw impact values before shields, guard or healing.
export function watchWaves(plan,state){
  const waves=[];
  if(state.bound.length<2)return waves;
  let s=state;
  for(let n=0;n<4;n++){
    const f=watchForecast(plan,s);
    if(!f)break;
    const wave=f.risk>=100;
    if(n)waves.push({turn:s.local+1,damage:wave?f.danger:0});
    s={...s,local:s.local+1,atb:0,rift:f.risk-(wave?100:0)};
  }
  return waves;
}

// Simulate the same terrain transaction as a party command. It changes the
// scout's stats, the opposing rift timer and the shield on the next impact.
// No AI actor or resident is made a target in a peaceful district.
function bind(plan,s,k){
  const field=new RpgNexusTerrain(plan.site);
  field.claimed=new Set(s.bound);
  field.next=s.bound.length?plan.site.nodes[s.bound[0]].next:null;
  const scout={currentHp:s.hp,maxHp:s.maxHp,atb:s.atb,cooldown:s.cd,specialCharge:s.charge};
  const rift={currentHp:1,atb:Math.max(0,s.rift)};
  field.commit({heroes:[scout],enemies:[rift],playSfx(){},
    applyHealing(actor,n){actor.currentHp=Math.min(actor.maxHp,actor.currentHp+Math.round(n));}},scout,k);
  return {...s,hp:scout.currentHp,charge:scout.specialCharge,atb:scout.atb,cd:scout.cooldown,
    rift:rift.atb+Math.min(0,s.rift),shield:field.shield||s.shield,linked:field.linked,bound:[...s.bound,k]};
}
export function watchStep(plan,prev,key,k=null){
  const f=watchForecast(plan,prev);
  const skill=key==='skill' && prev.technique;
  if(!f || (!watchActions.includes(key) && !skill))return prev;
  const needs=prev.bound.length<2;
  if(needs?(!Number.isInteger(k)||k<0||k>2||prev.bound.includes(k)):k!==null)return prev;
  let s=needs?bind(plan,prev,k):{...prev};
  if((key==='burst'&&s.charge<60) || (key==='mend'&&s.cd>0))return prev;
  let gain=0,block=0;
  if(skill){
    if(s.spent || s.charge+skill.charge<0)return prev;
    gain=skill.gain;block=skill.guard;
    s.charge+=skill.charge;s.hp=Math.min(s.maxHp,s.hp+skill.heal);s.spent=true;
  }
  if(key==='move'){gain=4;s.charge+=25;}
  if(key==='brace'){gain=2;block=9+2*Number(s.gear==='ward');s.charge+=20;}
  if(key==='mend'){s.hp=Math.min(s.maxHp,s.hp+10+4*Number(s.gear==='repair'));s.cd=3;s.charge+=15;}
  if(key==='burst'){gain=8+2*Number(s.gear==='lens');s.charge-=60;block=20;}
  s.charge=Math.min(s.charge,100);
  // Archives need a complete record per leg. The gold pair copies it
  // immediately. A repair can recover a missed link. A guarded convoy
  // instead advances an extra square by sheltering through a wave.
  if(!s.drills && s.route && (s.linked || key==='mend'))s.copied=true;
  if(!s.drills && !s.route && key==='brace' && s.rift+f.speed-s.atb>=100)gain++;
  s.step=Math.min(f.target,s.step+gain);
  s.turn++;s.local++;s.cd=Math.max(0,s.cd-1);
  // Initiative earned at a marker delays the next wave by the same amount.
  s.rift+=f.speed-s.atb;s.atb=0;
  let damage=0;
  const wave=s.rift>=100;
  if(wave){
    s.rift-=100;
    damage=Math.round(Math.max(0,f.danger-block)*(100-s.shield)/100);
    if(f.danger>block)s.shield=0;
    s.hp=Math.max(0,s.hp-damage);
  }
  s.log={damage,gain,wave,exit:s.step>=f.target,link:prev.bound.length===1 && s.linked};
  const drill=s.drills?.[s.leg];
  if(drill && s.marks<drill.target){
    s.marks=drillProgress(drill.kind,prev,s,key);
    if(!s.used.includes(key))s.used=[...s.used,key];
  }
  const ready=drill?s.marks===drill.target:!s.route || s.copied;
  if(s.hp && s.log.exit && s.bound.length===2 && ready){
    if(drill){s.used=[];s.marks=0;}
    s.spent=false;
    s.leg++;s.local=0;s.step=0;s.bound=[];s.linked=false;s.copied=false;s.cd=0;
    s.rift=s.gear==='clock'?-12:0;
    if(s.leg===1)s.hp=Math.min(s.maxHp,s.hp+6);
  }
  return s;
}
function replayOrders(plan,start,orders){
  if(!Array.isArray(orders)||orders.length>16)return false;
  let s=start;
  if(!s)return false;
  for(const entry of orders){
    if(!Array.isArray(entry)||entry.length!==2)return false;
    const next=watchStep(plan,s,...entry);
    if(next===s)return false;
    s=next;
  }
  return s.leg===2;
}
export function verifyWatch(plan,route,gear,orders){
  return replayOrders(plan,beginWatch(plan,route,gear),orders);
}
export function verifyWatchTrial(plan,slot,orders){
  return replayOrders(plan,beginWatchTrial(plan,slot),orders);
}

// One hex digit per order (four actions, three markers or none). Recheck
// proofs on load. Cache only the last verified value per district and slot.
const checked=new WeakMap();
function certified(plan,slot,proof){
  if(typeof proof!=='string' || !/^[0-9a-f]{4,14}$/.test(proof))return false;
  if(checked.get(plan)?.[slot]===proof)return true;
  const orders=Array.from(proof,c=>{
    const v=parseInt(c,16),k=v%4;
    return [watchActions[v>>2],k===3?null:k];
  });
  if(!verifyWatchTrial(plan,slot,orders))return false;
  const slots=checked.get(plan)||[];
  slots[slot]=proof;
  checked.set(plan,slots);
  return true;
}
export function watchMastery(progress,plan,ledger=watchLedger(progress,plan.world)){
  const records=progress?.watchTrials?.[plan.world];
  return [0,1].map(slot=>{
    const value=records?.[slot];
    if(!value || ![0,1].includes(value.choice) || ledger.done!==2 || !ledger.owned.includes(slot)
      || !certified(plan,slot,value.proof))return null;
    return {choice:value.choice,proof:value.proof,best:value.proof.length};
  });
}
function guildTransaction(progress,plan,ledger,command){
  const {slot,orders,type,choice}=command;
  if(ledger.done!==2 || !ledger.owned.includes(slot))return null;
  const awards=watchMastery(progress,plan,ledger);
  const old=awards[slot];
  if(type==='qualify'){
    if(!verifyWatchTrial(plan,slot,orders))return null;
    if(old && old.best<=orders.length)return progress;
    const proof=orders.map(([action,k])=>(watchActions.indexOf(action)*4+(k??3)).toString(16)).join('');
    awards[slot]={choice:old?.choice??0,proof};
  }else{
    if(!old || ![0,1].includes(choice))return null;
    awards[slot]={...old,choice};
  }
  const saved=awards.map(a=>a && {proof:a.proof,choice:a.choice});
  return {...progress,watchTrials:{...progress.watchTrials,[plan.world]:saved}};
}
export function transactWatch(progress,world,available,command){
  const plan=watchPlan(world);
  if(!plan || !Array.isArray(available) || !available.includes(world) || !command || typeof command!=='object')return null;
  const ledger=watchLedger(progress,world);
  const {best,owned,coins}=ledger;
  const {type,route,orders,slot}=command;
  if(type==='qualify' || type==='tune')return guildTransaction(progress,plan,ledger,command);
  if(type==='finish'){
    const gear=watchEquipment(progress,available);
    if(!verifyWatch(plan,route,gear,orders))return null;
    best[route]=Math.min(best[route]||16,orders.length);
  }else if(type==='buy'){
    if(!coins||owned.includes(slot)||![0,1].includes(slot))return null;
    owned.push(slot);
  }else if(type==='equip'){
    if(!owned.includes(slot))return null;
    const old=progress.watchModule;
    return {...progress,watchModule:old?.world===world&&old.slot===slot?null:{world,slot}};
  }else return null;
  return {...progress,districtWatch:{...progress.districtWatch,[world]:{best,owned}}};
}
