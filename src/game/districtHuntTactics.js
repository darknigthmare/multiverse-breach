// Each family traces a different route through its district markers. Letters
// are relative to the starting marker (A), its terrain link (B) and return (C).
// The target is chosen once at telegraph time, never during the strike.
const health=h=>h.currentHp/h.maxHp;
const extraAtb=(h,n)=>{if(!h.actionPending)h.atb=Math.min(100,h.atb+n);};
const tactics={
  stealth:{
    path:'ACBAB',target:h=>h.actionPending?-1:h.atb,
    advice:['La noctule chasse l’allié le plus près d’agir. Secours lui donne 50 ATB s’il est disponible.',
      'The bat hunts the next ally to act. Rally gives them 50 ATB if available.'],
    rally:(e,prey)=>{if(prey.currentHp>0)extraAtb(prey,50);}
  },
  defense:{
    path:'AABBC',target:h=>h.stats?.atk||0,
    advice:['Le scarabée vise la plus forte attaque. Secours réduit le prochain impact de 45 %.',
      'The beetle targets the highest attack. Rally reduces the next hit by 45%.'],
    rally:e=>{e.terrain.shield=Math.max(e.terrain.shield,45);}
  },
  freight:{
    path:'ABACB',target:h=>h.specialCharge,
    advice:['Le crabe saisit le spécial le plus chargé. Secours donne 25 de spécial à toute l’équipe.',
      'The crab grabs the fullest special gauge. Rally gives everyone 25 special.'],
    rally:(e,p,party)=>{for(const h of party)h.specialCharge=Math.min(100,h.specialCharge+25);}
  },
  glide:{
    path:'ABCAB',target:h=>h.stats?.spd||0,
    advice:['La raie poursuit le plus rapide. Secours donne 25 ATB aux alliés disponibles.',
      'The ray chases the fastest ally. Rally gives available allies 25 ATB.'],
    rally:(e,p,party)=>{for(const h of party)extraAtb(h,25);}
  },
  surge:{
    path:'ABCCB',target:health,
    advice:['La méduse absorbe la cible en meilleure santé. Secours rend 20 % de PV supplémentaires à l’allié le plus blessé.',
      'The jelly drains the healthiest ally. Rally restores an extra 20% HP to the most injured ally.'],
    rally:(e,p,party)=>{
      const h=party.reduce((a,b)=>health(a)<=health(b)?a:b);
      e.applyHealing(h,Math.ceil(h.maxHp*.2));
    }
  },
  signal:{
    path:'AAABC',target:h=>h.specialCharge+(h.actionPending?100:0),
    advice:['La cigale repère les alliés en action. Secours vide le spécial du boss.',
      'The cicada senses acting allies. Rally empties the boss’s special gauge.'],
    rally:e=>{e.enemies[0].specialCharge=0;}
  },
  ascent:{
    path:'ACBCC',target:h=>-health(h),
    advice:['Le grand-duc fond sur le plus blessé. Secours retarde le prochain tour adverse de deux secondes au minimum.',
      'The owl dives on the most injured ally. Rally delays the next enemy turn for at least two seconds.'],
    rally:e=>{e.enemyGlobalRecovery=Math.max(120,e.enemyGlobalRecovery);}
  },
  duel:{
    path:'ABABA',target:h=>-(h.stats?.def||0),
    advice:['La mante taille dans les deux défenses les plus faibles. Secours remet ces deux alliés en garde.',
      'The mantis cuts through the two lowest defenses. Rally guards both allies.'],
    rally:(e,p,party,second)=>{
      for(const h of [p,second])if(h?.currentHp>0){
        h.rpgGuardTicks=Math.max(180,h.rpgGuardTicks||0);
        h.rpgGuardReduce=Math.max(.5,h.rpgGuardReduce||0);
      }
    }
  },
  outage:{
    path:'ACCAB',target:h=>h.cooldown,
    advice:['La lanterne cible la plus longue recharge. Secours rétablit les compétences de l’équipe.',
      'The lantern targets the longest cooldown. Rally resets party cooldowns.'],
    rally:(e,p,party)=>{for(const h of party)h.cooldown=0;}
  }
};

export function huntTactic(site){return tactics[site.mode];}
export function approach(site,first,phase,tier,party){
  const tactic=huntTactic(site);
  const next=site.nodes[first].next;
  // The second transformation reverses the path. On the third it runs back
  // from the far end of the motif. The HUD uses the exact resulting order.
  const markers=phase===2?{A:first,B:3-first-next,C:next}:{A:first,B:next,C:3-first-next};
  const trace=[...tactic.path].map(k=>markers[k]);
  if(phase===3)trace.reverse();
  const order=trace.slice(0,phase+tier);
  const [prey,second]=party.slice().sort((a,b)=>tactic.target(b)-tactic.target(a));
  return {order,prey,second};
}
export function rallyParty(hunt,engine,party){
  huntTactic(hunt.plan.site).rally(engine,hunt.prey,party,hunt.second);
  for(const h of party)engine.applyHealing(h,Math.ceil(h.maxHp*.12));
}

// Advanced forms use the normal ATB resolver so cover, area previews and
// actual damage agree. The second form expands the basic shot into its
// family's geometry. The final form can open with a charged special.
const volleys={
  stealth:['Vol nocturne','Night flight','single',1.62,3],
  defense:['Heurt de cuirasse','Shell shock','cone',1.18,5,{coneAngle:30}],
  freight:['Pinces jumelles','Twin claws','multi',1.25,4,{maxTargets:2}],
  glide:['Sillage','Slipstream','line',1.20,3,{lineWidth:48}],
  surge:['Montée des eaux','Rising tide','group',.92,5],
  signal:['Onde de verre','Glass wave','area',1.08,4,{areaRadius:95}],
  ascent:['Piqué','Plunge','single',1.88,5],
  duel:['Ciseaux','Scissors','cone',1.26,3,{coneAngle:48,maxTargets:2}],
  outage:['Fanal brisé','Broken lantern','area',1.35,4,{areaRadius:64,maxTargets:2}]
};
export function armHunter(boss,site,i,phase){
  const shot=volleys[site.mode];
  const [,,shape,dmg,cd,options]=shot;
  const secondary=phase===1?boss.rpgAttacks.secondary:{
    name:shot[i],type:'bullet',dmg,cd,targeting:{shape,...options}
  };
  boss.rpgAttacks.secondary=secondary;
  // The targeting adapter uses top-level commands for name and damage, and
  // the rpgAttacks entry for targeting overrides.
  Object.assign(boss,boss.rpgAttacks);
}

// Both the combat and the untimed practice desk walk the last two or three
// stones backwards, advancing each one along its painted district link.
export function huntEcho(site,tier,order){
  return order.slice(-(tier+1)).reverse().map(k=>site.nodes[k].next);
}
