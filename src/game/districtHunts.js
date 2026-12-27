import { approach, armHunter, huntEcho, rallyParty } from './districtHuntTactics.js';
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

export const huntLevels=[['Normal','Normal'],['Vétéran','Veteran'],['Cauchemar','Nightmare']];
const validTier=tier=>Number.isInteger(tier)&&tier>=0&&tier<huntLevels.length;
// One escort order for each form. The other counters remain available for
// survival, but do not release the archive from that form.
export const huntEscortOrders=[
  {response:'rally',pad:1,label:['Soigne la garde','Heal the guard']},
  {response:'strike',pad:0,label:['Brise les chaînes','Break the chains']},
  {response:'risk',pad:2,label:['Referme la faille','Seal the rift']}
];
export function huntStage(world,progress={},tier=0,escort=false){
  if(!Object.hasOwn(contracts,world) || !validTier(tier) || tier>huntTier(progress,world)+1)return null;
  const {site,room}=watchPlan(world);
  const [fr,en]=huntSpecies[site.mode];
  const id=contracts[world];
  const crest=!!sanctumRecord(progress?.mosaicCharacterMissions,getUniverseHubId(world),room).best;
  const mastery=watchMastery(progress,watchPlan(world)).some(Boolean);
  return {id,huntTier:tier,...(tier&&escort?{huntEscort:true}:{}),stageKey:'hunt-'+id+(tier?'-'+tier+(escort?'-escort':''):''),universe:world,mode:'RPG',name:fr+' · '+site.title[0],
    displayName:{fr,en},bossName:fr,districtHunt:true,huntSupport:{crest,mastery},
    difficulty:['Easy','Hard','Expert'][tier],unlockClears:0,countsTowardCampaign:false,
    disableHazards:true,disableItems:true,enemyRosterExclusive:true,
    goldPrize:0,shardPrize:0,tokenPrize:0};
}

export function huntPlan(stage){
  if(!stage?.districtHunt || !Object.hasOwn(contracts,stage.universe) || contracts[stage.universe]!==stage.id ||
    stage.customBattle || stage.isCustomBattle || stage.finalGameBoss || stage.isSurvival ||
    (stage.huntEscort && !stage.huntTier) || !validTier(stage.huntTier??0) || !districtRpgSite(stage))return null;
  const {room,archive,distance}=watchPlan(stage.universe);
  const site=districtSiteFor(stage.universe);
  const creature=huntSpecies[site.mode];
  const {seed}=room;
  return {site,seed,creature,archive,distance,tier:stage.huntTier??0,escort:!!stage.huntTier&&stage.huntEscort===true,crest:stage.huntSupport?.crest===true,mastery:stage.huntSupport?.mastery===true};
}

export function huntBrief(plan,lang){
  const fr=lang==='fr',i=fr?0:1;
  return [fr?'Protège « '+plan.archive[0]+' » des trois métamorphoses.':'Protect “'+plan.archive[1]+'” through three transformations.',
    plan.escort ? (fr?'À chaque phase, pare puis exécute la riposte indiquée. Secours, Frappe et enfin Risque avec son écho. Brise aussi tous les sceaux.':
      'Parry, then use the marked counter in each phase. Rally, Strike, then Risk with its echo. Break all seals too.') :
    plan.tier ? (fr?'Reproduis la séquence, puis choisis 1 pour frapper, 2 pour soigner ou 3 pour doubler la mise. Brise les sceaux à chaque phase.':
      'Match the sequence, then pick 1 to strike, 2 to heal, or 3 to double down. Break the seals each phase.') :
    fr?'Reproduis les numéros dans l’ordre avant l’impact. Chaque parade riposte et réactive les bornes.':'Match the numbers in order before impact. Each parry counters and resets the markers.',
    plan.creature[i+2]];
}
export function huntStory(plan,lang,outro,victory){
  const fr=lang==='fr',i=fr?0:1,place=plan.site.title[i];
  if(plan.tier && victory && outro)return huntLevels[plan.tier][i]+' · '+place+' · '+(plan.tier===1 ?
    (fr?'Les soutiens du vitrail sont renforcés. La traque Cauchemar est ouverte.':'The stained glass grants stronger support. Nightmare is open.') :
    (fr?'Tu as libéré les derniers éclats. Retrouve ta finition dorée sous Traques dans Vitraux.':'The last shards are free. Find your gold finish under Hunts in Stained glass.'));
  if(!outro)return (fr?'Une balise du Sans-Auteur a pris vie à cet endroit. ':'An Authorless beacon has come alive here. ')+huntBrief(plan,lang).slice(0,2).join(' ');
  return victory?(fr?'La balise libérée de « '+place+' » rejoint ta collection. Équipe-la dans Traques pour révéler la direction des panoramas à découvrir.':'The beacon from “'+place+'” joins your collection. Equip it in Hunts to locate undiscovered lookouts.')
    :(fr?'L’équipe se replie vers « '+place+' ». Les balises continuent de transmettre.':'The party retreats to “'+place+'”. The beacons are still transmitting.');
}

// This side activity has its own ledger. A hunt never advances the numbered
// story, pays a repeat drop or silently replaces an equipped companion.
function validRecord(value,id){
  return value?.id===id && ['S','A','B','C'].includes(value.grade) &&
    Number.isSafeInteger(value.blocks) && value.blocks>=0;
}
export function huntRecord(progress,world,tier=0){
  if(!Object.hasOwn(contracts,world) || !validTier(tier))return null;
  const id=contracts[world];
  const base=progress?.districtHunts?.[world];
  if(!validRecord(base,id))return null;
  if(!tier)return base;
  // Old saves store only the normal record. A higher tier must have its
  // own clearance and every preceding one from the same district.
  const tiers=progress?.huntChallenges?.[world];
  for(let i=1;i<=tier;i++){
    const r=tiers?.[i];
    if(!validRecord(r,id) || r.tier!==i || !Number.isSafeInteger(r.time)||r.time<=0)return null;
  }
  return tiers[tier];
}
export function huntTier(progress,world){
  if(!huntRecord(progress,world))return -1;
  if(!huntRecord(progress,world,1))return 0;
  return huntRecord(progress,world,2)?2:1;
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
  const tier=stage.huntTier??0;
  if(tier!==(summary.tier??0) || tier>huntTier(progress,world)+1)return progress;
  if(!stage.huntEscort && summary.escorted!==undefined)return progress;
  const old=huntRecord(progress,world,tier);
  const grade=huntGrade(summary);
  const keep=old && 'CBAS'.indexOf(old.grade)>='CBAS'.indexOf(grade);
  const record={id:stage.id,grade:keep?old.grade:grade,blocks:Math.max(old?.blocks||0,summary.blocks)};
  if(tier){
    if(!Number.isSafeInteger(summary.time)||summary.time<1 || summary.seals!==tier*3 ||
      summary.stars!==3 || ![summary.breaks,summary.rallies,summary.risks].every(n=>Number.isSafeInteger(n)&&n>=0) ||
      summary.breaks+summary.rallies+summary.risks!==summary.blocks ||
      summary.blocks+summary.risks<summary.seals || typeof summary.assisted!=='boolean')return progress;
    if(stage.huntEscort && (summary.escorted!==3 || !summary.breaks || !summary.rallies || !summary.risks))return progress;
    if(old?.escort || stage.huntEscort){
      record.escort=old?.escort==='manual' || (stage.huntEscort&&!summary.assisted)?'manual':'assisted';
    }
    const time=Math.min(summary.time,old?.time??Infinity);
    const challenges=progress.huntChallenges;
    return {...progress,lastHunt:world,lastHuntTier:tier,huntChallenges:{
      ...challenges,[world]:{...challenges?.[world],[tier]:{...record,tier,time}}
    }};
  }
  return {...progress,lastHunt:world,lastHuntTier:0,
    huntCompanion:progress?.huntCompanion===undefined?world:progress.huntCompanion,
    districtHunts:{...progress?.districtHunts,[world]:record}};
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
  if(plan.tier){
    const t=plan.tier;
    boss.hp=Math.round(boss.hp*(1+t*.45));
    boss.atk+=t*2+phase;
    boss.def+=t;
    boss.spd+=t+phase;
    armHunter(boss,site,i,phase);
  }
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
    this.escorted=0;
    this.assisted=false;
    this.time=0;this.seals=0;this.rallies=0;this.risks=0;this.breaks=0;
  }
  get escortOrder(){
    return this.plan.escort && this.phase>this.escorted ? huntEscortOrders[this.phase-1] : null;
  }
  hpFloor(boss){
    return boss?.huntPhase===this.phase ? Math.max(this.escortOrder?1:0,Math.ceil(boss.maxHp*this.armor*.25)) : 0;
  }
  beginPhase(engine){
    this.phase=engine.wave;
    this.armor=this.plan.tier;
    if(this.armor && this.phase===3)engine.enemies[0].specialCharge=100;
    this.awarded=false;
    this.rest=0;
    this.last=null;
    this.start(engine);
  }
  start(engine){
    const {seed,distance,site,mastery,tier}=this.plan;
    const ring=(seed+this.turn+this.phase)%distance.length;
    this.step='trace';
    this.duration=330-30*this.phase+distance[ring]%43+(mastery?60:0)-tier*16;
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
    if(tier){
      const path=approach(site,first,this.phase,tier,allies);
      this.order=path.order;
      this.prey=path.prey;this.second=path.second;
      return;
    }
    this.prey=fastest(allies)||allies[0];
    this.second=allies.find(h=>h!==this.prey);
  }
  active(e){
    return !(this.rest || e.gameOver || e.paused || e.targeting || e.activeSummon || e.disposed ||
      e.signatureDirector?.busy || !e.enemies[0]?.currentHp || !e.heroes.some(living));
  }
  pick(e,index,turn=this.turn){
    if(turn!==this.turn || !this.active(e) || !Number.isInteger(index)||index<0||index>2)return false;
    if(this.step==='choice'){
      if(index===2){
        // A shorter, reversed echo doubles the counter. This is a new
        // telegraph so a queued press from the choice panel is harmless.
        this.step='risk';this.turn++;
        this.order=huntEcho(this.plan.site,this.plan.tier,this.order);
        this.cursor=0;
        this.ticks=this.duration=150-this.plan.tier*18+(this.plan.mastery?60:0);
      }else this.resolve(e,true,index===1?'rally':'strike');
      return true;
    }
    this.last=index;
    if(index!==this.order[this.cursor])this.resolve(e,false);
    else if(++this.cursor===this.order.length){
      if(this.step==='risk')this.resolve(e,true,'risk');
      else if(this.plan.tier){
        this.step='choice';this.turn++;
        this.ticks=this.duration=210+(this.plan.mastery?60:0);
      }else this.resolve(e,true);
    }
    return true;
  }
  tick(e){
    if(e.gameOver || e.disposed || e.paused || e.targeting || e.activeSummon || e.signatureDirector?.busy ||
      !e.heroes.some(living))return;
    // Some area effects and sources write HP directly. Keep each surviving
    // seal effective before the engine's wave completion check.
    const boss=e.enemies[0];
    if(!boss)return;
    const floor=this.hpFloor(boss);
    if(boss.currentHp<floor)boss.currentHp=floor;
    if(!boss.currentHp)return;
    this.time++;
    if(this.rest){
      if(!--this.rest)this.start(e);
      return;
    }
    if(!this.active(e))return;
    this.ticks--;
    const choice=this.step==='choice';
    const assistAt=choice?120:this.plan.tier?72-this.cursor*12:48-this.cursor*12;
    if(e.autoBattle && this.ticks===assistAt){
      this.assisted=true;
      this.pick(e,choice?(this.escortOrder?.pad??0):this.order[this.cursor]);
    }else if(!this.ticks)this.resolve(e,false);
  }
  resolve(e,ok,response='block'){
    const boss=e.enemies[0];
    this.perfect=ok;
    this.rest=150-this.plan.tier*24;
    this.result=ok?response:this.ward?'ward':'miss';
    if(ok){
      this.blocks++;
      if(this.escortOrder?.response===response)this.escorted++;
      if(!this.awarded){this.stars++;this.awarded=true;}
      boss.atb=0;
      boss.rpgGuardTicks=0;
      e.terrain.claimed.clear();
      e.terrain.next=null;
      e.terrain.linked=false;
      const party=e.heroes.filter(living);
      for(const h of party)h.specialCharge=Math.min(100,h.specialCharge+10);
      const cost=response==='risk'?2:1,broken=Math.min(cost,this.armor);
      this.armor-=broken;
      this.seals+=broken;
      if(response==='rally'){
        this.rallies++;
        rallyParty(this,e,party);
      }else{
        if(response==='risk')this.risks++;
        if(response==='strike')this.breaks++;
        boss.currentHp=Math.max(this.hpFloor(boss),boss.currentHp-Math.ceil(boss.maxHp*.18*cost));
      }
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
    const hit=h=>{if(h?.currentHp>0)e.applyDamage(boss,h,(15+this.phase*3+this.plan.tier*4)*(this.step==='risk'?1.5:1));};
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
    const result={mode:'Hunt',id,phase:this.phase,blocks:this.blocks,misses:this.misses,stars:this.stars,assisted:this.assisted};
    if(!this.plan.tier)return result;
    if(this.plan.escort)result.escorted=this.escorted;
    return {...result,tier:this.plan.tier,time:this.time,seals:this.seals,breaks:this.breaks,rallies:this.rallies,risks:this.risks};
  }
}
