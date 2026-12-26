import { interiorColumn, interiorRow } from './mosaicInterior.js';

// N, E, S, W in clockwise order. Attacks resolve before the danger on
// the floor. Every valid step has one and only one forecast.
const step={U:-13,R:1,D:13,L:-1,E:0};
export const guardianOrders={
  duel:[1,2,-1], ascent:[2,1,-1], glide:[1,1,1],
  stealth:[-1,-1,2], defense:[2,2,1], outage:[-1,2,1],
  freight:[1,-1,2], surge:[-1,-1,-1], signal:[1,2,2]
};
export const guardianFaces=[['Nord','North'],['Est','East'],['Sud','South'],['Ouest','West']];
const dx=p=>interiorColumn(p)-6,dy=p=>interiorRow(p)-4;
const inBody=p=>Math.abs(dx(p))<2 && Math.abs(dy(p))<2;
function arenaTiles(room){
  // The familiar outer alcoves remain in place. The crossing and the
  // circuit around the guardian must stay open in every district.
  const cells=Array.from({length:117},(_,i)=>{
    const x=Math.abs(dx(i)),y=Math.abs(dy(i));
    if(x===6||y===4)return '#';
    if(x<=2 || y<=1)return '.';
    return room.floor[i]?'.':'#';
  });
  const reach=new Set([97]);
  for(const p of reach)for(const d of [1,-1,13,-13])if(cells[p+d]==='.')reach.add(p+d);
  return cells.map((c,p)=>reach.has(p)?c:'#').join('').match(/.{13}/g);
}

// A district's arena is immutable, even when its trial record improves.
const arenas=new WeakMap();
export function guardianArena(room){
  if(arenas.has(room))return arenas.get(room);
  const tiles=arenaTiles(room);
  const arena={...room,tiles,floor:[...tiles.join('')].map((c,p)=>c==='.' && !inBody(p))};
  arenas.set(room,arena);
  return arena;
}

export function startGuardian(arena,expert=false,stance='ward'){
  const life=stance==='ward'?4:3,boss=expert?9:6;
  return {at:97,turn:0,expert,stance,life,boss,maxLife:life,maxBoss:boss,
    face:(arena.seed+(expert?1:0))%4,charged:stance==='spark',hits:0};
}

// Damage zones always remain aligned with the visible edge of the shield.
// The inner ring rewards closing the distance instead of firing from afar.
export function strikePower(s,at=s.at){
  const x=dx(at),y=dy(at),range=[-y,x,y,-x][s.face];
  if(range<2 || Math.abs(s.face%2?y:x)>1)return 0;
  return range===2?2:1;
}

export function guardianHazard(arena,s,p){
  if(!arena.floor[p] || !s.boss || !s.life)return false;
  const x=dx(p),y=dy(p),t=s.turn+arena.seed;
  const a=Math.abs(x),b=Math.abs(y);
  const low=s.boss*2<=s.maxBoss;
  // A second attack overlaps the native pattern during the final phase.
  // It marks the player's previous axis, so motion remains a counterplay.
  if((low || s.expert) && t%3===0 && (t%2 ? x===dx(s.at) : y===dy(s.at)))return true;
  if(s.expert && low && t%4===2 && (a===2 || b===2))return true;
  switch(arena.mode){
    case 'duel':return t%2?(x===0 || y===0):a===b;
    case 'ascent':return (x<0?0:1)+(y<0?0:2)===t%4;
    case 'glide':return (x-y+t+9)%4===0;
    case 'stealth':return (Math.abs(x)>b?(x>0?1:3):(y>0?2:0))===t%4;
    case 'defense':return (a+b+t)%3===1;
    case 'outage':return (x+y+t+9)%3===0;
    case 'freight':return (x+t+7)%5<2;
    case 'surge':return (y+t+4)%7<2;
    case 'signal':return (a+t)%4===0 || (b+1+t)%4===0;
    default:return false;
  }
}

export function guardianMove(arena,s,action){
  if(!s.boss || !s.life || !Object.hasOwn(step,action))return s;
  const at=s.at+step[action];
  if(!arena.floor[at])return s;
  const attack=action==='E' && strikePower(s);
  const guarding=action==='E' && !attack;
  const n={...s,at,turn:s.turn+1};
  if(attack){
    const sequence=guardianOrders[arena.mode];
    const shift=sequence[(s.hits+arena.seed)%sequence.length];
    n.boss=Math.max(0,s.boss-attack-Number(s.charged));
    n.hits++;
    n.face=(s.face+(s.expert?-shift:shift)+4)%4;
    n.charged=false;
  }
  if(n.boss && guardianHazard(arena,s,at)){
    if(guarding)n.charged=true;
    else n.life--;
  }
  return n;
}

// Replays use the same turn rules as the live board. A dead scout, stale
// room, blocked input, forged result, or extra command pays nothing.
export function verifyGuardian(room,proof){
  if(proof?.world!==room.world || !['ward','spark'].includes(proof.stance)
      || typeof proof.expert!=='boolean' || typeof proof.moves!=='string' || !proof.moves)return false;
  const arena=guardianArena(room);
  let state=startGuardian(arena,proof.expert,proof.stance);
  for(const key of proof.moves){
    const next=guardianMove(arena,state,key);
    if(next===state || !next.life)return false;
    state=next;
  }
  return state.boss===0;
}
