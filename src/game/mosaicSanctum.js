import { districtRoute, districtSiteFor } from './districtRpgSites.js';
import { getUniverseHubId } from './mosaicHubId.js';
import { interiorFor } from './mosaicInterior.js';

// The three sockets stand beneath the same three sites as the RPG markers.
// Their directions are those of the local promenade. All actions resolve
// against the warning shown BEFORE the move, including a change of phase.
export const sanctumSteps={U:-13,L:-1,D:13,R:1};
export const sanctumLimit=120;
// A non-serializable pass for the isolated practice page. Cannot be
// granted by importing a JSON profile into the game.
export const sanctumPractice=Symbol('sanctum practice');
export const sanctumActions=['campSanctum','sealSanctum','wearCrest'];
const bosses={
  stealth:['Le Voile','The Veil','AXD'],
  defense:['Le Mur vivant','The Living Wall','VHA'],
  outage:['Le Carillonneur','The Bell Keeper','RVD'],
  freight:['Le Contrepoids','The Counterweight','HAR'],
  glide:['Le Sillage','The Wake','DHV'],
  surge:['La Dynamo','The Dynamo','XRV'],
  duel:['Le Bretteur','The Fencer','ADX'],
  signal:['Le Guetteur','The Lookout','VXR'],
  ascent:['Le Zénith','The Zenith','RHX']
};
const patterns={
  A:['Traque','Pursuit'],X:['Croix','Cross'],D:['Diagonales','Diagonals'],
  H:['Vague','Wave'],V:['Herses','Portcullis'],R:['Anneaux','Rings'],S:['Répit','Rest']
};
const plans=new WeakMap();
const x=p=>p%13,y=p=>Math.floor(p/13);
export function sanctumFor(room){
  if(plans.has(room))return plans.get(room);
  const site=districtSiteFor(room.world);
  const [,,,landmarks,path]=districtRoute(room.world);
  let seed=room.seed;
  for(const [a,b] of path)seed=(Math.imul(seed,233)+a*983+b)>>>0;
  const start=97;
  const stones=[...landmarks].sort((a,b)=>a[2]-b[2]).map(([,,u,v],k)=>
    13*(2+Math.floor(v/18)%5)+1+4*k+Math.floor(u/18)%3);
  // A continuous lower walk keeps the starting row open and sockets
  // reachable. Test connectivity explicitly before adding each pillar.
  const floor=Array.from({length:117},(_,i)=>y(i)>=2 && y(i)<=7 && x(i)>0 && x(i)<12);
  let random=seed;
  for(let n=0,count=0;n<60 && count<11;n++){
    random=(Math.imul(random,1664525)+1013904223)>>>0;
    const pos=(2+((random>>>24)%5))*13+1+((random>>>10)%11);
    if(!floor[pos] || stones.includes(pos))continue;
    floor[pos]=false;
    const seen=new Set([start]);
    for(const p of seen)for(const d of Object.values(sanctumSteps))if(floor[p+d])seen.add(p+d);
    if(seen.size===65-count)count++;else floor[pos]=true;
  }
  const health=14+seed%2;
  const plan={room,site,start,floor,stones,health,seed,boss:bosses[room.mode]};
  plans.set(room,plan);
  return plan;
}
export function enterSanctum(plan){
  return {at:plan.start,turn:0,life:12,energy:0,boss:plan.health,first:-1,second:-1,weak:-1,damage:0};
}
export function sanctumPhase(s){
  return s.second<0?1:s.boss>8?2:3;
}
export function sanctumStrike(plan,s){
  if(s.second<0){
    const stone=plan.stones.indexOf(s.at);
    return stone>=0 && stone!==s.first?{stone}:null;
  }
  return x(s.at)===x(plan.stones[s.weak])?{power:5}:null;
}
export function sanctumThreat(plan,s){
  const phase=sanctumPhase(s),beat=s.turn%4;
  const key=beat===3?'S':plan.boss[2][(beat+phase-1+Math.floor(s.turn/4))%3];
  const damage=phase+1;
  const aim=plan.stones[(s.turn+plan.seed)%3];
  const pulse=plan.seed+s.turn;
  const hit=plan.floor.map((open,p)=>{
    if(!open || key==='S')return false;
    const dx=Math.abs(x(aim)-x(p)),dy=Math.abs(y(aim)-y(p));
    if(phase===3 && p===s.at)return true;
    if(key==='A')return Math.abs(x(p)-x(s.at))+Math.abs(y(p)-y(s.at))<phase;
    if(key==='X')return !dx || !dy;
    if(key==='D')return (x(p)+y(p)+pulse)%4===0 || (x(p)-y(p)+pulse)%5===0;
    if(key==='H')return (y(p)+pulse)%3===0;
    if(key==='V')return (x(p)+pulse)%3===0;
    return (dx+dy+pulse)%4===0;
  });
  return {key,hit,damage,phase,name:patterns[key]};
}
export function sanctumStep(plan,s,key){
  if(!s.life || !s.boss || s.turn>=sanctumLimit)return s;
  const n={...s,turn:s.turn+1,damage:0};
  const {hit,damage}=sanctumThreat(plan,s);
  if(Object.hasOwn(sanctumSteps,key)){
    const pos=s.at+sanctumSteps[key];
    if(!plan.floor[pos])return s;
    n.at=pos;
  }else if(key==='G'){
    if(hit[s.at])n.energy=Math.min(3,s.energy+1);
  }else if(key==='E' || key==='F'){
    const strike=sanctumStrike(plan,s);
    if(key==='F' && (s.second<0 || s.energy<2) || key==='E' && !strike)return s;
    if(s.second<0){
      const k=strike.stone;
      n.life=Math.min(12,s.life+3);
      if(s.first<0)n.first=k;
      else{
        n.second=k;
        n.weak=3-k-s.first;
        if(plan.site.nodes[s.first].next===k)n.energy=Math.min(3,s.energy+2);
      }
    }else{
      if(key==='F')n.energy-=2;
      n.boss=Math.max(0,s.boss-(key==='F'?7:strike.power));
      n.weak=plan.site.nodes[s.weak].next;
    }
  }else return s;
  if(n.boss && hit[n.at] && key!=='G' && key!=='F'){
    n.damage=Math.min(n.life,damage);
    n.life-=n.damage;
  }
  return n;
}

// Save orders only. Resume reconstructs undo states and checks every
// command against today's layout. Never trust a submitted HP or score.
export function readSanctumRun(plan,proof){
  if(proof?.world!==plan.room.world || typeof proof.moves!=='string' ||
    !proof.moves.length || proof.moves.length>sanctumLimit)return null;
  let state=enterSanctum(plan);
  const history=[{state}];
  for(const key of proof.moves){
    const next=sanctumStep(plan,state,key);
    if(next===state || !next.life || (next.turn===sanctumLimit && next.boss))return null;
    history.push({state:next,key});
    state=next;
  }
  return history;
}

function rightDistrict(progress,id,room){
  // The standalone booklet uses literal world names. Game visits always
  // use the universe-… key and still require an earned vault completion.
  if(room && id===room.world && progress?.[sanctumPractice]===true)return true;
  const e=progress?.cityDepths?.[id];
  return room && (id===room.world || id===getUniverseHubId(room.world)) &&
    e?.world===room.world && Number.isSafeInteger(e.best) && e.best>0;
}
export function sanctumRecord(progress,id,room){
  const raw=progress?.citySanctums?.[id];
  if(!raw || !rightDistrict(progress,id,room))return {best:null,camp:null};
  const plan=sanctumFor(room);
  const won=readSanctumRun(plan,raw.win);
  const saved=readSanctumRun(plan,raw.camp);
  return {best:won && !won.at(-1).state.boss?raw.win.moves.length:null,
    camp:saved?.at(-1).state.boss?saved:null};
}
// The city index keeps only the tour counts, never all 525 undo histories.
export function sanctumSummary(progress,id,room,lang){
  const {best,camp}=sanctumRecord(progress,id,room);
  return {name:bosses[room.mode][lang==='fr'?0:1],best,turn:camp?.at(-1).state.turn || 0};
}
export function transactSanctum(progress,id,room,command){
  if(!rightDistrict(progress,id,room) || !sanctumActions.includes(command?.type))return null;
  const {best}=sanctumRecord(progress,id,room);
  if(command.type==='wearCrest'){
    if(!best)return null;
    const crest=progress.cityOutfit?.crest===id?null:id;
    return {...progress,cityOutfit:{...progress.cityOutfit,crest}};
  }
  const run=readSanctumRun(sanctumFor(room),command.proof);
  const camp=command.type==='campSanctum';
  if(!run || Boolean(run.at(-1).state.boss)!==camp)return null;
  const proof={world:room.world,moves:command.proof.moves};
  const win=best && (camp || best<=proof.moves.length)?progress.citySanctums[id].win:camp?null:proof;
  return {...progress,citySanctums:{...progress.citySanctums,[id]:{win,camp:camp?proof:null}},
    ...(!camp && {cityOutfit:{...progress.cityOutfit,crest:id}})};
}
export function equippedCrest(progress){
  const id=progress?.cityOutfit?.crest;
  if(typeof id!=='string')return null;
  const room=interiorFor(progress?.cityDepths?.[id]?.world || (progress?.[sanctumPractice]===true?id:null));
  return room && sanctumRecord(progress,id,room).best?room:null;
}
