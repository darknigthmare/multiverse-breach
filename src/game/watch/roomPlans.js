import { roomCard } from './roomCards.js';
import { places } from './roomOrders.js';

// The three displays are real stops, one tile from the visitor. The
// operator stands at @ facing north. # is the instrument and its handrail.
// Each diagram is drawn from the viewpoint of a player entering the room.
const layouts={
  // Aerial. The insulated aisle encircles the mast.
  a:[
    'c...oLo...c',
    '.o.......o.',
    '....+++....',
    '.+.#####.+.',
    'R+.#####.+S',
    '.+.#####.+.',
    '....ooo....',
    '.o.......o.',
    '.....@.....',
    '..c.....c..',
    'c...+++...c'
  ],
  // Winch. Two elevated loading docks straddle the rope well.
  g:[
    'oo++...++oo',
    'R++..S..++c',
    '.++.....++.',
    'c..#####..o',
    '...#####..L',
    '.o.#####...',
    '...o...o.c.',
    '.c.......c.',
    '...+.@.+...',
    'o..+...+..o',
    'cc.......cc'
  ],
  // Sluice gates. Galleries on both sides of two open water channels.
  v:[
    'o..~~S~~..o',
    '..+.....+..',
    '.++o...o++.',
    '.~.#####.~.',
    'L~.#####.~R',
    '.~.#####.~.',
    '.~.......~.',
    '...+...+...',
    '.o.+.@.+.o.',
    '...+...+...',
    'c..~...~..c'
  ],
  // Hearth. A refractory passage behind three alternating chimney stacks.
  h:[
    'oc..oLo..co',
    '...........',
    '.o..o.o..o.',
    '..+#####+..',
    'S.+#####+.c',
    '..+#####+..',
    '.o.......o.',
    'o..cc.cc..R',
    '.....@.....',
    'c..+...+..c',
    'oo.......oo'
  ],
  // Press. Staggered storage banks for the plates.
  p:[
    'c...cc..o.S',
    '.+o....++..',
    '.++..c.++o.',
    'c..#####...',
    'o..#####..R',
    '...#####..o',
    '.cc.....+..',
    '....+...++.',
    'o.+..@...o.',
    '..+.c..c...',
    'L...oo...cc'
  ],
  // Clock. Four cardinal bays around the escapement.
  r:[
    'o..++R++..o',
    '.o..+++..o.',
    '...........',
    '+..#####..+',
    '++.#####.++',
    'S+.#####.+L',
    '++.......++',
    '+..o...o..+',
    '..o..@..o..',
    '.o.......o.',
    'o...ccc...o'
  ],
  // Chimes. An upper choir and two open aisles.
  b:[
    'o+c++S++c+o',
    '.+++++++++.',
    '..o.....o..',
    '.+.#####.+.',
    '.o.#####.o.',
    '.+.#####.+.',
    '.o.......o.',
    '.+..o.o..+.',
    '.o...@...o.',
    '.+..c.c..+.',
    'R+..o.o..+L'
  ],
  // Mirror. The diagonal path turns around two dark basins.
  m:[
    'o.L.++...~o',
    '.+.+++..~~p',
    '..+.......S',
    'o..#####..+',
    '~~.#####.+.',
    '~~.#####.o.',
    '~~......+..',
    '~~..o..+..c',
    'R....@.o...',
    '.+..+....o.',
    'o.++...~~~o'
  ],
  // Canopy. Planting beds and the irrigation walk.
  f:[
    'p~..pRp..~p',
    '.~.......~.',
    '...p...p...',
    '.+.#####.+.',
    'p+.#####.+p',
    '.+.#####.+.',
    '..~.....~..',
    'p.~..p..~.S',
    '.....@.....',
    '.+p..~..p+.',
    'L+..p~p..+p'
  ],
  // Ledger. A reading room behind the index shelves.
  l:[
    'c..c.L.c..c',
    '...c...c...',
    'R....o....c',
    'c..#####..c',
    '..+#####+..',
    '.c+#####+c.',
    '..+.....+..',
    'c.+c...c.+S',
    '..+..@..+..',
    'c.o.....o.c',
    'cc..ccc..cc'
  ]
};

export const roomStep=1.4;
export const roomWidth=11;
export const roomX=tile=>(tile%11-5)*roomStep;
export const roomZ=tile=>(Math.floor(tile/11)-5)*roomStep;
export const roomY=(room,tile)=>room.map[tile]==='+'?.34:0;
export const displays='SLR';
export const roomWalkable=cell=>cell==='.'||cell==='+'||cell==='@';
export function roomNext(tile,direction){
  const u=tile%11,v=Math.floor(tile/11);
  const x=u+[0,1,0,-1][direction],y=v+[-1,0,1,0][direction];
  return x>=0&&x<11&&y>=0&&y<11?x+y*11:-1;
}

export function roomPlan(plan,post,selection){
  if(!post||!Object.hasOwn(layouts,post.code))return null;
  const rows=layouts[post.code];
  const card=roomCard(plan.street.view,post);
  const floor=rows.join('').split('');
  for(const spot of card.spots)floor[spot]='k';
  const previous=places[plan.street.view.key]?.[post.index];
  const order=selection||card.order||previous;
  if(!order||order.length!==3||!(/^[1-7]{3}$/.test(order))||new Set(order).size!==3)return null;
  const slots=[...Array.from(displays,k=>floor.indexOf(k)),...card.spots];
  for(const at of slots)floor[at]='k';
  function position(pattern){
    const copy=floor.slice();
    for(let i=0;i<3;i++)copy[slots[Number(pattern[i])-1]]=displays[i];
    return copy.join('');
  }
  const map=position(order);
  // Only an exact permutation of the same three displays can share the
  // notebook. Each E and each move still lands on its original tile.
  const legacyMap=!selection&&previous&&order!==previous&&
    [...order].sort().join('')===[...previous].sort().join('')?position(previous):null;
  const start=map.indexOf('@');
  const stops=Array.from(displays,k=>map.indexOf(k));
  const steps=new Int16Array(map.length*4).fill(-1);
  const nearby=new Int8Array(map.length).fill(-1);
  const tiles=[];
  for(let i=0;i<map.length;i++)if(roomWalkable(map[i])){
    tiles.push(i);
    for(let d=0;d<4;d++){
      const n=roomNext(i,d);
      if(roomWalkable(map[n]))steps[i*4+d]=n;
      const inspect=stops.indexOf(n);
      if(inspect!==-1){
        if(nearby[i]!==-1)return null;
        nearby[i]=inspect;
      }
    }
  }
  return {code:post.code,post,world:plan.world,card,map,legacyMap,start,stops,steps,nearby,tiles};
}

// Return the exact steps to an open tile or to a free side of a display.
// Walking up to a case never collects it. Inspection is an explicit action.
export function roomRoute(room,from,destination){
  if(!roomWalkable(room.map[from]))return null;
  const stand=room.stops.indexOf(destination);
  if(stand===-1&&!roomWalkable(room.map[destination]))return null;
  const seen=new Set([from]),queue=[[from,'']];
  for(let i=0;i<queue.length;i++){
    const [tile,path]=queue[i];
    if(stand>=0?room.nearby[tile]===stand:tile===destination)return path;
    for(let d=0;d<4;d++){
      const to=room.steps[tile*4+d];
      if(to<0||seen.has(to))continue;
      queue.push([to,path+'URDL'[d]]);seen.add(to);
    }
  }
  return null;
}
