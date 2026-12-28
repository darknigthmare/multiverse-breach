import { getUniverseHubId } from '../mosaicHubId.js';
import { localFittings } from './localFittings.js';
import { roomNext,roomWalkable } from './roomPlans.js';

export const craftName={
  clock:['Pendule à balancier','Pendulum clock'],
  lens:['Lunette sur pied','Tripod telescope'],
  seed:['Pousse en pot','Potted shoot'],
  folio:['Rayon de livres','Bookshelf'],
  urn:['Amphore tournée','Turned amphora'],
  loom:['Métier à tisser','Loom'],
  vault:['Coffre à tiroirs','Strongbox'],
  orrery:['Planétaire','Orrery'],
  radio:['Poste de radio','Radio'],
  stove:['Poêle en fonte','Iron stove'],
  drafting:['Table à dessin','Drafting table'],
  rack:['Râtelier à outils','Tool rack'],
  aquarium:['Aquarium','Fish tank'],
  chimes:['Carillon tubulaire','Tube chimes'],
  pump:['Pompe jumelle','Twin pump'],
  basket:['Panier de fruits','Fruit basket']
};

// The order describes the lead craft, a bench for the local mechanism,
// one for the window maker and a fourth from the lead craft's companions.
// The backups only matter if several makers requested the same equipment.
const partners={
  clock:['orrery','chimes','rack','folio'],
  lens:['drafting','orrery','folio','vault'],
  seed:['basket','aquarium','urn','pump'],
  folio:['drafting','lens','clock','vault'],
  urn:['stove','basket','loom','seed'],
  loom:['basket','chimes','drafting','folio'],
  vault:['folio','rack','radio','clock'],
  orrery:['lens','clock','drafting','radio'],
  radio:['chimes','rack','clock','drafting'],
  stove:['urn','rack','basket','pump'],
  drafting:['folio','rack','lens','loom'],
  rack:['drafting','stove','pump','vault'],
  aquarium:['pump','seed','lens','urn'],
  chimes:['clock','radio','loom','orrery'],
  pump:['rack','aquarium','stove','seed'],
  basket:['seed','loom','urn','stove']
};
const byShaft={
  a:'radio',g:'rack',v:'pump',h:'stove',p:'drafting',r:'clock',
  b:'chimes',m:'lens',f:'seed',l:'folio'
};
const byBay={
  arch:'urn',screen:'loom',steps:'drafting',port:'aquarium',
  lancet:'chimes',radius:'orrery',truss:'rack',leaf:'seed',
  diamond:'lens',horseshoe:'stove',blinds:'radio',moon:'clock',
  keyhole:'vault',comb:'folio',gable:'basket',wave:'pump'
};

function freeSides(room,tile){
  const sides=[];
  for(let direction=0;direction<4;direction++){
    const at=roomNext(tile,direction);
    if(at===room.start||at<0||!roomWalkable(room.map[at]))continue;
    let length=0;
    for(let i=at;i>=0&&roomWalkable(room.map[i]);i=roomNext(i,direction))length++;
    sides.push({tile,at,direction,length});
  }
  return sides;
}

// A direct assignment matters at corners. Two cabinets may share their
// best face. Prefer a separate landing over a long line of sight, then
// use the widest run available. No desk or other cabinet shares a key.
function seat(room){
  const faces=[];
  for(let i=0;i<room.map.length;i++)if(room.map[i]==='k')faces.push(freeSides(room,i));
  let best=-1,matched;
  const picks=[];
  function search(sum){
    if(picks.length===4){
      if(sum>best){best=sum;matched=picks.slice();}
      return;
    }
    for(const slot of faces[picks.length]){
      if(picks.some(other=>other.at===slot.at))continue;
      picks.push(slot);
      search(sum+slot.length+(room.nearby[slot.at]===-1?64:0));
      picks.pop();
    }
  }
  if(faces.length===4)search(0);
  if(!matched)throw Error('Missing workbench approach '+room.world+' / '+room.post.index);
  return matched;
}

const catalogue=new WeakMap();
export function workbenches(room){
  if(catalogue.has(room))return catalogue.get(room);
  const {stock,opening}=room.card;
  const items=Array.from(new Set([stock,byShaft[room.code],byBay[opening],...partners[stock]])).slice(0,4);
  const local=localFittings[getUniverseHubId(room.world)+'/'+room.post.index];
  if(local)items[3]=local;
  // Put the signature piece on the best axis. Number the remaining
  // stations clockwise from it, even when two share the same wall.
  const floor=seat(room);
  const angle=i=>Math.atan2(i%11-5,5-Math.floor(i/11));
  floor.sort((a,b)=>angle(a.tile)-angle(b.tile));
  let first=0;
  for(let j=1;j<floor.length;j++)if(floor[j].length>floor[first].length)first=j;
  const stands=items.map((item,k)=>{
    const {tile,at,direction}=floor[(k+first)%4];
    return {item,tile,at,direction,index:k,yaw:(2-direction)*Math.PI/2};
  });
  catalogue.set(room,stands);
  return stands;
}
