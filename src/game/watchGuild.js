// The local incident sets the first drill. The distance between the second
// pair of landmarks and the test piece determine the second one.
const drills = {
  defense: [2, 'Pare deux ondes à l’impact.', 'Guard through two waves.'],
  signal: [1, 'Perce au moment de l’impact.', 'Burst as a wave hits.'],
  outage: [1, 'Répare au tour suivant une onde.', 'Repair on the turn after a wave.'],
  glide: [2, 'Avance deux fois sans onde.', 'Advance twice on quiet turns.'],
  ascent: [1, 'Passe la sortie avec une percée.', 'Cross the finish with a burst.'],
  surge: [2, 'Pare une onde puis perce au tour suivant.', 'Guard through a wave, then burst on the next turn.'],
  duel: [4, 'Utilise les quatre ordres.', 'Use all four orders.'],
  stealth: [2, 'Absorbe deux ondes sans perdre de PV.', 'Block two waves without losing HP.'],
  freight: [3, 'Enchaîne Réparer, Avancer, Avancer.', 'Chain Repair, Advance, Advance.']
};
const kinds = Object.keys(drills);
export function guildDrills(plan,slot){
  const first = plan.room.mode;
  const alternatives = kinds.filter(k=>k!==first);
  const index = (plan.seed + plan.distance[2] + plan.distance[3] + 3*slot) % alternatives.length;
  return [first,alternatives[index]].map(kind=>{
    const [target,...label] = drills[kind];
    return {kind,target,label};
  });
}

export function drillProgress(kind,s,current,action){
  const {wave,damage} = current.log;
  const {marks,local,log} = s;
  switch(kind){
    case 'defense': return marks + Number(wave && action==='brace');
    case 'signal': return Number(wave && action==='burst');
    case 'outage': return Number(local>0 && log.wave && action==='mend');
    case 'glide': return marks + Number(!wave && action==='move');
    case 'ascent': return Number(current.log.exit && action==='burst');
    case 'surge': return wave && action==='brace' ? 1 : marks===1 && action==='burst' ? 2 : 0;
    case 'duel': return marks + Number(!s.used.includes(action));
    case 'stealth': return marks + Number(wave && !damage);
    case 'freight': return action==='mend' ? 1 : marks && action==='move' ? marks+1 : 0;
    default: throw Error('Unknown drill '+kind);
  }
}

// Each row describes an additional order usable once per leg. Guard acts
// against the current pulse only. The charge requirement is checked after
// binding the selected marker, like an ordinary burst.
const moves = {
  defense: ['Bouclier mobile','Mobile shield',4, 10,16,0],
  signal: ['Balise de secours','Rescue beacon',3, 35,3,0],
  outage: ['Veilleuse','Pilot light',2, 20,5,7],
  glide: ['Sillage','Slipstream',7, 10,0,0],
  ascent: ['Treuil','Winch',9, -30,0,0],
  surge: ['Paratonnerre','Lightning rod',1, 25,16,0],
  duel: ['Esquive','Sidestep',6, -10,11,0],
  stealth: ['Pas feutrés','Quiet steps',5, 0,13,0],
  freight: ['Ravitaillement','Resupply',3, 15,0,9],
  heart: ['Second souffle','Second wind',4, 0,0,10],
  charge: ['Dynamo','Dynamo',1, 45,0,0],
  ward: ['Bastion','Bastion',2, 5,16,5],
  repair: ['Suture','Stitch',1, 0,0,15],
  lens: ['Focalisation','Focus',10, -40,6,0],
  clock: ['Interlude','Interlude',3, 20,12,0]
};
function technique(key){
  const [fr,en,gain,charge,guard,heal] = moves[key];
  const effects = ['fr','en'].map((lang,i)=>[
    gain+(i?(gain===1?' step':' steps'):(gain===1?' case':' cases')),
    charge && ((charge>0?'+':'−')+Math.abs(charge)+' ◆'),
    guard && ((i?'Block ':'Parade ')+guard),
    heal && ('+'+heal+(i?' HP':' PV'))
  ].filter(Boolean).join(' · '));
  return {key,names:[fr,en],effects,gain,guard,charge,heal};
}
const skills = Object.fromEntries(Object.keys(moves).map(key=>[key,technique(key)]));
export const watchTechniques = (plan,slot)=>[skills[plan.room.mode],skills[plan.gear[slot].type]];
