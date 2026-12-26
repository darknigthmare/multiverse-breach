import { districtSiteFor, districtRpgSite } from './districtRpgSites.js';
import { watchPlan, watchMastery } from './watchCampaign.js';
import { sanctumRecord } from './mosaicSanctum.js';
import { getUniverseHubId } from './mosaicHubId.js';
import contracts from './districtHunts.json' with { type:'json' };

// Local field names are also used by the watch and the sanctum. Each creature
// attacks a different resource, in addition to its ordinary, forecast ATB turn.
export const huntSpecies={
  stealth:['Noctule de suie','Soot bat','La cible perd 45 ATB si elle est disponible.','Target loses 45 ATB if available.'],
  defense:['Scarabée des remparts','Rampart beetle','Carapace renforcée pendant 3 s.','Shell hardens for 3s.'],
  freight:['Crabe des treuils','Winch crab','La griffe retire 25 de spécial à sa cible.','Claw drains 25 special from its target.'],
  glide:['Raie des courants','Slipstream ray','Le groupe perd 18 ATB.','Party loses 18 ATB.'],
  surge:['Méduse des crues','Flood jelly','La méduse absorbe 8 % de ses PV.','Jelly restores 8% HP.'],
  signal:['Cigale de verre','Glass cicada','La cigale recharge son spécial.','Cicada fills its special gauge.'],
  ascent:['Grand-duc des cimes','Summit owl','Le rapace gagne 65 ATB.','Owl gains 65 ATB.'],
  duel:['Mante du miroir','Mirror mantis','La mante frappe deux alliés.','Mantis strikes two allies.'],
  outage:['Lanterne des puits','Well lantern','Les recharges en cours durent 2 s de plus.','Active cooldowns gain 2s.']
};

export function huntStage(world,progress={}){
  if(!Object.hasOwn(contracts,world))return null;
  const {site,room}=watchPlan(world);
  const [fr,en]=huntSpecies[site.mode];
  const id=contracts[world];
  const crest=!!sanctumRecord(progress?.mosaicCharacterMissions,getUniverseHubId(world),room).best;
  const mastery=watchMastery(progress,watchPlan(world)).some(Boolean);
  return {id,stageKey:'hunt-'+id,universe:world,mode:'RPG',name:fr+' · '+site.title[0],
    displayName:{fr,en},bossName:fr,districtHunt:true,huntSupport:{crest,mastery},
    difficulty:'Easy',unlockClears:0,countsTowardCampaign:false,
    disableHazards:true,disableItems:true,enemyRosterExclusive:true,
    goldPrize:0,shardPrize:0,tokenPrize:0};
}

export function huntPlan(stage){
  if(!stage?.districtHunt || !Object.hasOwn(contracts,stage.universe) || contracts[stage.universe]!==stage.id ||
    stage.customBattle || stage.isCustomBattle || stage.finalGameBoss || stage.isSurvival ||
    !districtRpgSite(stage))return null;
  const {room,archive,distance}=watchPlan(stage.universe);
  const site=districtSiteFor(stage.universe);
  const creature=huntSpecies[site.mode];
  const {seed}=room;
  return {site,seed,creature,archive,distance,crest:stage.huntSupport?.crest===true,mastery:stage.huntSupport?.mastery===true};
}

export function huntBrief(plan,lang){
  const fr=lang==='fr',i=fr?0:1;
  return [fr?'Protège « '+plan.archive[0]+' » des trois métamorphoses.':'Protect “'+plan.archive[1]+'” through three transformations.',
    fr?'Reproduis les numéros dans l’ordre avant l’impact. Chaque parade riposte et réactive les bornes.':'Match the numbers in order before impact. Each parry counters and resets the markers.',
    plan.creature[i+2]];
}
export function huntStory(plan,lang,outro,victory){
  const fr=lang==='fr',i=fr?0:1,place=plan.site.title[i];
  if(!outro)return (fr?'Une balise du Sans-Auteur a pris vie à cet endroit. ':'An Authorless beacon has come alive here. ')+huntBrief(plan,lang).slice(0,2).join(' ');
  return victory?(fr?'La balise libérée de « '+place+' » rejoint ta collection. Équipe-la dans Traques pour révéler la direction des panoramas à découvrir.':'The beacon from “'+place+'” joins your collection. Equip it in Hunts to locate undiscovered lookouts.')
    :(fr?'L’équipe se replie vers « '+place+' ». Les balises continuent de transmettre.':'The party retreats to “'+place+'”. The beacons are still transmitting.');
}

// This side activity has its own ledger. A hunt never advances the numbered
// story, pays a repeat drop or silently replaces an equipped companion.
export function huntRecord(progress,world){
  if(!Object.hasOwn(contracts,world))return null;
  const value=progress?.districtHunts?.[world];
  return value?.id===contracts[world] && ['S','A','B','C'].includes(value.grade) &&
    Number.isSafeInteger(value.blocks) && value.blocks>=0 ? value:null;
}
export function huntGrade(summary){
  const rank=Math.min(summary.stars,summary.misses===0 && !summary.assisted?3:2);
  return 'CBAS'[rank];
}
export function huntReward(progress,stage,result,summary){
  if(result!=='victory' || !huntPlan(stage) || summary?.mode!=='Hunt' || summary.id!==stage.id ||
    summary.phase!==3 || ![summary.blocks,summary.misses].every(n=>Number.isSafeInteger(n)&&n>=0) ||
    !Number.isInteger(summary.stars) || summary.stars<0 || summary.stars>3 || summary.stars>summary.blocks)return progress;
  const world=stage.universe;
  const old=huntRecord(progress,world);
  const grade=huntGrade(summary);
  const keep=old && 'CBAS'.indexOf(old.grade)>='CBAS'.indexOf(grade);
  return {...progress,lastHunt:world,
    huntCompanion:progress?.huntCompanion===undefined?world:progress.huntCompanion,
    districtHunts:{...progress?.districtHunts,[world]:{id:stage.id,grade:keep?old.grade:grade,blocks:Math.max(old?.blocks||0,summary.blocks)}}};
}
export function toggleCompanion(progress,world,available){
  if(!available.includes(world) || !huntRecord(progress,world))return progress;
  return {...progress,huntCompanion:progress.huntCompanion===world?null:world};
}
export function huntCompanion(progress,available){
  const world=progress?.huntCompanion;
  return world && available.includes(world) && huntRecord(progress,world)?districtSiteFor(world):null;
}

export function huntEnemy(plan,phase,lang){
  const {site,creature,seed}=plan;
  const i=lang==='fr'?0:1;
  const boss={id:'tracker-'+seed+'-'+phase,universe:'Nexus de Convergence',isBoss:true,huntPhase:phase,
    name:creature[i],hp:106+phase*32+seed%24,atk:8+phase*2,def:3+phase,spd:5+phase,
    color:site.color,weapon:'laser',rpgAttacks:{
      simple:{name:i?'Splinter':'Écharde',type:'bullet',dmg:1},
      secondary:{name:i?'Raking shot':'Tir rasant',type:'bullet',dmg:1.26,cd:4},
      special:{name:i?'Harmonics':'Harmoniques',type:'group',dmg:1.06,targeting:{shape:'group'}}
    }};
  return {monsters:[],bosses:[boss],worldBoss:null,customRoster:[boss],huntLanguage:lang};
}
const living=h=>h.currentHp>0;
const mobile=h=>living(h)&&!h.actionPending;
const fastest=list=>list.filter(mobile).sort((a,b)=>b.atb-a.atb)[0];

export class DistrictHunt{
  constructor(plan){
    this.plan=plan;
    this.blocks=0;this.misses=0;this.stars=0;this.turn=0;
    this.ward=plan.crest;
    this.assisted=false;
  }
  beginPhase(engine){
    this.phase=engine.wave;
    this.awarded=false;
    this.rest=0;
    this.last=null;
    this.start(engine);
  }
  start(engine){
    const {seed,distance,site,mastery}=this.plan;
    const ring=(seed+this.turn+this.phase)%distance.length;
    this.duration=330-30*this.phase+distance[ring]%43+(mastery?60:0);
    this.ticks=this.duration;
    const first=this.last!=null ? (this.last+(this.perfect?2:1))%3 : (seed+distance[ring]+this.phase)%3;
    this.order=[first];
    if(this.phase>1)this.order.push(site.nodes[first].next);
    if(this.phase===3)this.order.push(this.perfect?first:3-first-this.order[1]);
    this.cursor=0;
    this.turn++;
    // The enemy locks its prey when the beam appears. A KO cannot redirect
    // an already previewed attack onto a different survivor.
    const allies=engine.heroes.filter(living);
    this.prey=fastest(allies)||allies[0];
    this.second=allies.find(h=>h!==this.prey);
  }
  active(e){
    return !(this.rest || e.gameOver || e.paused || e.targeting || e.activeSummon || e.disposed ||
      e.signatureDirector?.busy || !e.enemies[0]?.currentHp || !e.heroes.some(living));
  }
  pick(e,index,turn=this.turn){
    if(turn!==this.turn || !this.active(e) || !Number.isInteger(index)||index<0||index>2)return false;
    this.last=index;
    if(index!==this.order[this.cursor])this.resolve(e,false);
    else if(++this.cursor===this.order.length)this.resolve(e,true);
    return true;
  }
  tick(e){
    if(!e.enemies[0]?.currentHp || !e.heroes.some(living))return;
    if(this.rest){
      if(!--this.rest)this.start(e);
      return;
    }
    if(!this.active(e))return;
    this.ticks--;
    if(e.autoBattle && this.ticks===48-this.cursor*12){
      this.assisted=true;
      this.pick(e,this.order[this.cursor]);
    }else if(!this.ticks)this.resolve(e,false);
  }
  resolve(e,ok){
    const boss=e.enemies[0];
    this.perfect=ok;
    this.rest=150;
    this.result=ok?'block':this.ward?'ward':'miss';
    if(ok){
      this.blocks++;
      if(!this.awarded){this.stars++;this.awarded=true;}
      boss.atb=0;
      boss.rpgGuardTicks=0;
      e.terrain.claimed.clear();
      e.terrain.next=null;
      e.terrain.linked=false;
      for(const h of e.heroes.filter(living))h.specialCharge=Math.min(100,h.specialCharge+10);
      boss.currentHp=Math.max(0,boss.currentHp-Math.ceil(boss.maxHp*.18));
      e.playSfx('shield');
    }else{
      this.misses++;
      if(this.ward){this.ward=false;return;}
      this.impact(e,boss);
    }
  }
  impact(e,boss){
    const kind=this.plan.site.mode;
    const prey=this.prey;
    const hit=h=>{if(h?.currentHp>0)e.applyDamage(boss,h,15+this.phase*3);};
    hit(prey);
    if(kind==='duel')hit(this.second);
    if(kind==='defense'){boss.rpgGuardTicks=180;boss.rpgGuardReduce=.55;}
    if(kind==='freight' && prey?.currentHp>0)prey.specialCharge=Math.max(0,prey.specialCharge-25);
    if(kind==='surge')e.applyHealing(boss,Math.ceil(boss.maxHp*.08));
    if(kind==='signal')boss.specialCharge=100;
    if(kind==='ascent'&&!boss.actionPending)boss.atb=Math.min(100,boss.atb+65);
    if(kind==='stealth' && prey && mobile(prey))prey.atb=Math.max(0,prey.atb-45);
    for(const h of e.heroes.filter(living)){
      if(kind==='outage'&&h.cooldown>0)h.cooldown+=120;
      if(kind==='glide'&&mobile(h))h.atb=Math.max(0,h.atb-18);
    }
  }
  summary(id){
    return {mode:'Hunt',id,phase:this.phase,blocks:this.blocks,misses:this.misses,stars:this.stars,assisted:this.assisted};
  }
}
