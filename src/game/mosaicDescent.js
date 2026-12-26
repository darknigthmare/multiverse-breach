import { districtRoute, districtSiteFor } from './districtRpgSites.js';
import { interiorFor } from './mosaicInterior.js';
import { getUniverseHubId } from './mosaicHubId.js';

// An expedition starts at the same promenade that forms the middle RPG
// landmark. Both plans depend on the street survey, never on a save slot.
const steps={U:-13,L:-1,D:13,R:1};
const plans=new WeakMap();
const patterns={
  stealth:'4642',defense:'6432',outage:'2466',freight:'6424',glide:'4264',
  surge:'2646',duel:'6246',signal:'4626',ascent:'6462'
};
export const orders={
  2:['Taille','Slash'],3:['Riposte','Riposte'],4:['Rempart','Bulwark'],6:['Fracas','Crush']
};
const gear={
  dojo:['Tisseur de sceaux','Seal weaver'],bastion:['Vigie stellaire','Star warden'],
  glacier:['Veilleur polaire','Ice watcher'],precinct:['Garde de nuit','Night officer'],
  vault:['Pilote des marées','Tide pilot'],neon:['Courrier de lumière','Light courier'],
  stage:['Maître des cintres','Fly master'],mill:['Forgeron des failles','Rift smith'],
  tomb:['Passeur des sables','Sand guide'],lab:['Expert du confinement','Containment expert'],
  manor:['Guetteur du seuil','Threshold keeper']
};

function dig(room,depth){
  let seed=room.seed+depth*47;
  for(const [x,y] of districtRoute(room.world)[4])seed=(Math.imul(seed,199)+x*577+y)>>>0;
  function roll(n){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(n*seed/4294967296);
  }
  // Carve a connected tree through the 24 odd cells, then open a few
  // cross connections for the player to choose an alternate approach.
  const floor=Array(117).fill(false),door=92+2*roll(6),stack=[door];
  floor[door]=true;
  while(stack.length){
    const p=stack.at(-1),x=p%13;
    const around=[x>1&&-1,x<11&&1,p>26&&-13,p<91&&13].filter(d=>d&&!floor[p+2*d]);
    if(!around.length){stack.pop();continue;}
    const d=around[roll(around.length)];
    floor[p+d]=floor[p+2*d]=true;
    stack.push(p+2*d);
  }
  for(let n=0;n<6+depth;n++){
    const p=roll(2)?15+26*roll(4)+2*roll(5):27+26*roll(3)+2*roll(6);
    floor[p]=true;
  }
  const exit=14+2*roll(6);
  // One marker in each wing and one in the centre. The two levels
  // reverse the wings. Never cover the stairs, entrance or another rune.
  const targets=[0,1,2].map(n=>40+4*n+2*roll(2)+26*roll(2));
  if(depth)targets.reverse();
  const tiles=Array.from({length:9},(_,i)=>floor.slice(13*i,13*i+13).map(f=>f?'.':'#').join(''));
  const pulse=floor.map((f,i)=>f && i!==door && i!==exit && !targets.includes(i) &&
    roll(10)<(depth?5:3)?roll(4):-1);
  return {...room,seed,door,tiles,floor,exit,targets,pulse};
}

export function descentFor(room){
  if(!plans.has(room)){
    const site=districtSiteFor(room.world);
    const sequence=patterns[room.mode];
    plans.set(room,{room,site,kit:gear[room.style],floors:[dig(room,0),dig(room,1)],
      sequence,health:17+room.seed%6,phase:room.seed%sequence.length});
  }
  return plans.get(room);
}
export function enterDescent(plan){
  return {level:0,turn:0,at:plan.floors[0].door,life:10,energy:1,armor:0,
    attack:0,first:-1,second:-1,linked:false,round:0,boss:plan.health};
}
export function threat(plan,s){
  if(s.level!==2 || !s.boss)return null;
  const n=s.round+plan.phase;
  const key=plan.sequence[n%plan.sequence.length];
  const surge=s.boss*2<=plan.health && n%2===0;
  return {name:orders[key],damage:(key==='4'?1:Number(key))+Number(surge),
    guard:key==='4'?2:0,surge};
}
export function nextRune(plan,s){
  return s.level===1 && s.first>=0 ? plan.site.nodes[s.first].next : -1;
}
export function runeBonus(node){
  if(node.atb)return ['+1 énergie','+1 energy'];
  if(node.charge)return ['+2 énergie','+2 energy'];
  if(node.heal)return ['+4 PV','+4 HP'];
  if(node.delay)return ['+2 armure','+2 armour'];
  if(node.reset)return ['+1 attaque','+1 attack'];
  return ['+4 armure','+4 armour'];
}
function grant(n,node){
  if(node.heal)n.life=Math.min(10,n.life+4);
  if(node.delay || node.shield)n.armor+=node.shield?4:2;
  if(node.atb || node.charge)n.energy=Math.min(5,n.energy+(node.atb?1:2));
  if(node.reset)n.attack++;
}
export const isPulse=(floor,turn,p)=>floor.pulse[p]===turn%4;
export function descentMove(plan,s,key){
  if(!s.life || !s.boss)return s;
  const n={...s,turn:s.turn+1};
  if(s.level===2){
    if(!['E','G','F'].includes(key) || (key==='F' && s.energy<3))return s;
    const hit=threat(plan,s);
    n.round++;
    if(key!=='G')n.boss=Math.max(0,s.boss-(key==='F'?8:3-hit.guard)-s.attack);
    n.energy=key==='F'?s.energy-3:Math.min(5,s.energy+1);
    // A special interrupts the telegraphed blow, guard reflects some
    // impact and the remaining armour carries over between attacks.
    if(key==='G' && hit.damage>=5)n.boss=Math.max(0,n.boss-2);
    if(n.boss && key!=='F'){
      const damage=Math.max(0,hit.damage-(key==='G'?6:0));
      n.life=Math.max(0,n.life-Math.max(0,damage-s.armor));
      n.armor=Math.max(0,s.armor-damage);
    }
    return n;
  }
  const floor=plan.floors[s.level];
  const field=s.level?'second':'first';
  if(Object.hasOwn(steps,key)){
    const at=s.at+steps[key];
    if(!floor.floor[at])return s;
    n.at=at;
    if(isPulse(floor,s.turn,at))n.life=Math.max(0,s.life-2);
  }else if(key==='E'){
    const k=floor.targets.indexOf(s.at);
    if(k>=0 && s[field]<0 && k!==s.first){
      n[field]=k;
      grant(n,plan.site.nodes[k]);
      if(k===nextRune(plan,s)){
        n.linked=true;
        grant(n,plan.site.link);
      }
    }else if(s.at===floor.exit && s[field]>=0){
      n.level++;
      if(n.level===1)n.at=plan.floors[1].door;
    }else return s;
  }else if(key!=='W')return s;
  return n;
}

export function verifyDescent(room,proof){
  if(!room || proof?.world!==room.world || !proof.moves || typeof proof.moves!=='string')return false;
  const plan=descentFor(room);
  let state=enterDescent(plan);
  for(const move of proof.moves){
    const next=descentMove(plan,state,move);
    if(next===state || !next.life)return false;
    state=next;
  }
  return state.boss===0;
}
export function clearedDescent(progress,id,room){
  const entry=progress?.cityDepths?.[id];
  return entry?.world===room?.world && Number.isSafeInteger(entry?.best) && entry.best>0 ? entry.best:null;
}
export function transactDescent(progress,id,room,command){
  let next=progress;
  if(command.type==='clearDepths'){
    if(!verifyDescent(room,command.proof))return null;
    const best=Math.min(clearedDescent(progress,id,room)||Infinity,command.proof.moves.length);
    next={...progress,cityDepths:{...progress.cityDepths,[id]:{world:room.world,best}}};
  }else if(command.type!=='wearSuit' || !clearedDescent(progress,id,room))return null;
  const remove=command.type==='wearSuit' && next.cityOutfit?.suit===id;
  return {...next,cityOutfit:{...next.cityOutfit,suit:remove?null:id}};
}

export function equippedSuit(progress){
  const id=progress?.cityOutfit?.suit;
  if(typeof id!=='string')return null;
  const room=interiorFor(progress?.cityDepths?.[id]?.world);
  if(!room || (id!==room.world && id!==getUniverseHubId(room.world)))return null;
  return clearedDescent(progress,id,room)?room:null;
}
