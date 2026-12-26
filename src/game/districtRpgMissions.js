import ids from './districtRpgMissions.json' with { type: 'json' };
import { districtSiteFor, districtRoute } from './districtRpgSites.js';
import { getCityStory } from './mosaicCityStories.js';
import { interiorFor } from './mosaicInterior.js';

// Fixed IDs in the manifest survive an installation change or a reordering of
// the catalogue. Never infer a new mission by looking at missing DLC at boot.
const faults = {
  stealth: ['Angle mort','Blind spot','Brouillage','Static','L’équipe perd 16 ATB.','Party loses 16 ATB.'],
  defense: ['La digue de verre','Glass dam','Bastion','Bulwark','Les failles gagnent une garde de 35 % pendant 3 s.','Rifts guard for 35% for 3s.'],
  outage: ['Extinction des feux','Lights out','Coupure','Outage','Chaque recharge en cours prend 1 s de plus.','Active cooldowns gain 1s.'],
  freight: ['Charge perdue','Lost cargo','Délestage','Jettison','L’équipe perd 12 points de spécial.','Party loses 12 special charge.'],
  surge: ['Crue noire','Black tide','Courant','Current','Les failles récupèrent 6 % de leurs PV.','Rifts restore 6% HP.'],
  signal: ['Balise fantôme','Ghost beacon','Rappel','Recall','Les failles gagnent 24 ATB.','Rifts gain 24 ATB.'],
  duel: ['La faille jumelle','Twin rift','Reflet','Reflection','La faille la plus rapide remplit son ATB.','The fastest rift fills its ATB.'],
  ascent: ['Le dernier palier','Last landing','Altitude','Altitude','Les failles gagnent 35 points de spécial.','Rifts gain 35 special charge.'],
  glide: ['Voie de dérive','Drift lane','Dérapage','Skid','L’allié le plus avancé perd 32 ATB.','The leading ally loses 32 ATB.']
};

const catalogue = new Map();
export function districtMissions(installed) {
  const available = new Set(installed);
  return Object.entries(ids).filter(([world]) => available.has(world)).map(([universe,id]) => {
    if (!catalogue.has(id)) {
      const site = districtSiteFor(universe);
      const event = faults[site.mode];
      const displayName = { fr:event[0]+' · '+site.title[0], en:event[1]+' · '+site.title[1] };
      catalogue.set(id, {
        id, universe, name:displayName.fr, displayName, stageKey:'suture-'+id, mode:'RPG',
        districtSuture:true, difficulty:'Easy', unlockClears:0, dlcStage:true, countsTowardCampaign:false,
        bossName:event[2], goldPrize:48, shardPrize:12, tokenPrize:1,
        disableHazards:true, disableItems:true, enemyRosterExclusive:true
      });
    }
    const mission=catalogue.get(id);
    return {...mission,displayName:{...mission.displayName}};
  });
}

export function suturePlan(stage) {
  if (!stage?.districtSuture || stage.mode!=='RPG' || stage.customBattle || stage.isCustomBattle ||
      stage.nonCombat || stage.nonCombatTrial || !Object.hasOwn(ids,stage.universe) || ids[stage.universe]!==stage.id) return null;
  const site=districtSiteFor(stage.universe);
  const event=faults[site.mode];
  const story=getCityStory(stage.universe);
  const {seed}=interiorFor(stage.universe);
  const path=districtRoute(stage.universe)[4];
  const period=300+Math.round(Math.hypot(path[3][0]-path[2][0],path[3][1]-path[2][1]))%121;
  const start=seed%3;
  return {site,event,story,period,start,seed};
}

export function sutureBrief(plan,lang) {
  const {site,event,story,start}=plan;
  return lang==='fr' ? [
    story.fr,
    'Trois éclats du Sans-Auteur précèdent le cœur. Première borne en alerte · '+site.nodes[start].place[0]+'.',
    'Active la borne rouge avant l’impulsion pour l’annuler. '+event[4]+' Une liaison dorée en première vague fragilise le cœur.'
  ] : [
    story.en,
    'Three shards of the Authorless guard the core. First marker at risk · '+site.nodes[start].place[1]+'.',
    'Trigger the red marker before the pulse to cancel it. '+event[5]+' A gold link in the first wave weakens the core.'
  ];
}

// The opponents are fractures in the landscape, including in peaceful worlds.
// An actor ID or local bestiary is never used as a fallback for these targets.
export function sutureOpponents(plan, lang='fr') {
  const {site,event,seed}=plan;
  const en=lang==='en';
  const unit=(k,boss)=>({
    id:'suture-'+seed+'-'+k,universe:'Nexus de Convergence',sutureShard:k,
    name:boss?event[en?3:2]:(en?'Shard ':'Éclat ')+(k+1),
    hp:boss?245+seed%40:44+(seed+7*k)%15,atk:boss?15:7,def:boss?12:3,
    spd:boss?9:4+(seed+k)%4,color:site.color,weapon:'laser',
    rpgAttacks:{
      simple:{name:en?'Refraction':'Réfraction',type:'bullet',dmg:1},
      secondary:{name:event[en?3:2],type:'bullet',dmg:1.28,cd:4},
      special:{name:en?'Shock wave':'Onde de choc',type:'group',dmg:1.1,targeting:{shape:'group'}}
    }
  });
  return {sutureLanguage:lang,monsters:[0,1,2].map(k=>unit(k,false)),bosses:[unit(3,true)],worldBoss:null};
}

function pulse(engine) {
  const allies=engine.heroes.filter(h=>h.currentHp>0);
  const shards=engine.enemies.filter(e=>e.currentHp>0);
  const ready=allies.filter(h=>!h.actionPending);
  const active=shards.filter(e=>!e.actionPending);
  const mode=engine.suture.plan.site.mode;
  if (mode==='glide' && ready.length) {
    const first=ready.reduce((a,b)=>a.atb>=b.atb?a:b);
    first.atb=Math.max(0,first.atb-32);
  }
  if (mode==='duel' && active.length) active.reduce((a,b)=>a.spd>=b.spd?a:b).atb=100;
  for (const h of allies) {
    if (mode==='stealth'&&!h.actionPending) h.atb=Math.max(0,h.atb-16);
    if (mode==='outage'&&h.cooldown>0) h.cooldown+=60;
    if (mode==='freight') h.specialCharge=Math.max(0,h.specialCharge-12);
  }
  for (const e of shards) {
    if (mode==='surge') engine.applyHealing(e,e.maxHp*.06);
    if (mode==='signal'&&!e.actionPending) e.atb=Math.min(100,e.atb+24);
    if (mode==='ascent') e.specialCharge=Math.min(100,e.specialCharge+35);
    if (mode==='defense') {e.rpgGuardTicks=180;e.rpgGuardReduce=.35;}
  }
}

// Two bounded pulses per wave. A third, infinitely repeating heal could
// otherwise trap a low-level group. All deadlines use live simulation ticks.
export class DistrictSuture {
  constructor(plan) {
    this.plan=plan;
    this.blocked=0;
    this.missed=0;
    this.fractured=false;
    this.reset(1);
  }
  reset(wave) {
    this.target=(this.plan.start+wave-1)%3;
    this.remaining=2;
    this.ticks=this.plan.period;
    this.flash=0;
  }
  openCore(engine) {
    this.fractured=engine.terrain.linked;
    engine.terrain.claimed.clear();
    engine.terrain.next=null;
    engine.terrain.linked=false;
    if (this.fractured) {
      const core=engine.enemies[0];
      core.currentHp-=Math.floor(core.maxHp*.25);
    }
    this.reset(2);
  }
  tick(engine) {
    if (this.flash>0) this.flash--;
    if (!this.remaining || !engine.enemies.some(e=>e.currentHp>0)) return;
    if (--this.ticks>0) return;
    this.deflected=engine.terrain.claimed.has(this.target);
    if (this.deflected) {
      this.blocked++;
      for (const h of engine.heroes) if(h.currentHp>0) h.specialCharge=Math.min(100,h.specialCharge+12);
    } else {
      this.missed++;
      pulse(engine);
    }
    this.flash=66;
    this.remaining--;
    this.target=this.plan.site.nodes[this.target].next;
    this.ticks=this.plan.period;
  }
  status(engine,lang) {
    const fr=lang==='fr';
    if (this.flash) return this.deflected ? (fr?'Onde parée · +12 spécial':'Blocked · +12 special') : this.plan.event[fr?4:5];
    if (!this.remaining) return fr?'Ondes terminées':'Pulses over';
    const armed=!engine.terrain.claimed.has(this.target);
    return (armed?(fr?'Alerte ':'Alert '):(fr?'Parade ':'Block '))+(this.target+1)+' · '+Math.ceil(this.ticks/60)+' s';
  }
}

const aftermath={
  stealth:['Les ombres reprennent leur place au pied des murs.','The shadows settle back against the walls.'],
  defense:['Le verre a cédé sans emporter la passerelle.','The glass gives way. The crossing holds.'],
  outage:['Les veilleuses se rallument une à une.','The pilot lights come back one by one.'],
  freight:['Le dernier envoi est arrivé avec son sceau intact.','The final shipment arrives with its seal intact.'],
  surge:['L’eau se retire des repères de la rue.','The water recedes below the street markers.'],
  signal:['Le signal parasite a disparu des trois fréquences.','All three frequencies are free of interference.'],
  duel:['Le reflet a lâché prise. Il ne reste qu’un seul chemin.','The reflection fades. Only one path remains.'],
  ascent:['Les étages ont retrouvé leur ordre.','The floors return to their proper order.'],
  glide:['Le sol a cessé de fuir sous les pas des éclaireurs.','The ground holds steady beneath the scouts.']
};

export function sutureNarrative(plan,lang,outro,victory){
  const fr=lang==='fr';
  const {story,site}=plan;
  if(!outro) return fr
    ? 'Le Sans-Auteur essaie de faire disparaître une archive du quartier. Retrouve « '+story.collectionFr+' » avant que la faille ne se referme.'
    : 'The Authorless is erasing a local record. Recover “'+story.collectionEn+'” before the rift closes.';
  if(!victory)return fr
    ? 'Le groupe se replie. Le dernier signal provient encore du secteur « '+story.laneFr+' ».'
    : 'The party falls back. A final transmission still comes from “'+story.laneEn+'”.';
  return aftermath[site.mode][fr?0:1]+(fr
    ? ' L’archive « '+story.collectionFr+' » est de nouveau lisible.'
    : ' The record “'+story.collectionEn+'” is readable again.');
}
