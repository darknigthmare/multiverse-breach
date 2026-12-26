import { outerArchitecture } from './mosaicOuterArchitecture.js';
import { districtRoute } from './districtRpgSites.js';
import { getCityStory } from './mosaicCityStories.js';
import { originalWalk } from './mosaicOriginalWalks.js';
import { getUniverseHubId } from './mosaicHubId.js';
import { interiorFor } from './mosaicInterior.js';

// The architectural motifs come from the actual east tower and south hall.
// The one district without an outer loop uses the academy and noodle bar.
const optics=new Set(['tower','planet','crystal','glass','lighthouse','dish','dome','spire','beacon','temple','pillar','crown','sails']);
const rails=new Set(['station','transit','tunnel','flooded','stairs','network','field','lens','ship','apron','screen','arena','engine']);
export const siteKinds={
  beam:['Chambre des prismes','Prism chamber'],
  current:['Tableau de distribution','Switchboard'],
  cargo:['Réserve de livraison','Delivery store'],
  glide:['Galerie de convoyage','Transfer lanes']
};
export function wingForDoor(world,door){
  if(world==='Naruto')return door==='academy'?0:door==='ramen'?1:-1;
  return door==='outer-spire'?0:door==='outer-hall'?1:-1;
}
export function wingEntrance(prop,wing){
  return {x:Math.round(prop.x+prop.w*(wing===0?-.24:.27)),y:prop.y+prop.h/2+42};
}
const locations=new WeakMap();
const plans=new WeakMap();
export function worksiteFor(room,wing){
  if(!room || ![0,1].includes(wing))return null;
  if(!locations.has(room))locations.set(room,[]);
  const pair=locations.get(room);
  if(pair[wing])return pair[wing];
  const world=room.world,side=outerArchitecture[world];
  const shape=side?.[wing] || (wing?'kitchen':'school');
  const id=(side?['outer-spire','outer-hall']:['academy','ramen'])[wing];
  const kind=wing?(rails.has(shape)?'glide':'cargo'):(optics.has(shape)?'beam':'current');
  const story=getCityStory(world),walk=originalWalk(world);
  const [route,biome,,places,points]=districtRoute(world);
  const location=side?(walk?[walk[wing*2].fr,walk[wing*2].en]:wing?route:[story.laneFr,story.laneEn]):
    wing?['Cuisine du quartier','Neighbourhood kitchen']:['Salle des exercices','Practice room'];
  const caption=walk?[walk[wing*2].noteFr,walk[wing*2].noteEn]:[story.fr,story.en];
  const article=walk?[walk[1].fr,walk[1].en]:[story.collectionFr,story.collectionEn];
  let seed=room.seed;
  for(const [a,b] of points)seed=(Math.imul(seed,157)+a*47+b*17)>>>0;
  for(const c of shape)seed=(Math.imul(seed,37)+c.codePointAt(0))>>>0;
  const site={world,wing,id,shape,kind,biome,seed,location,caption,article,
    name:siteKinds[kind],destination:places[wing?0:2].slice(0,2)};
  pair[wing]=site;
  return site;
}

export const worksiteSteps={U:-9,L:-1,D:9,R:1};
const strides=Object.values(worksiteSteps);
const cell=(x,y)=>9*y+x;
const x=p=>p%9,y=p=>Math.floor(p/9);
function neighbour(p,d){
  return Math.abs(x(p+d)-x(p))+Math.abs(y(p+d)-y(p))===1 && p+d>=0 && p+d<63?p+d:-1;
}

function workshopFloor(random,master){
  const floor=Array.from({length:63},(_,p)=>x(p)>0 && x(p)<8 && y(p)>0 && y(p)<6);
  for(let i=0;i<(master?8:5);i++)floor[cell(1+random(7),1+random(5))]=false;
  return floor;
}
const delivered=(boxes,goals)=>boxes.every(p=>goals.includes(p));

// Pull away from the loading bays to construct a reversible shift.
// Every box must leave its bay and the two bays stay interchangeable.
function cargo(random,master){
  for(let attempt=0;attempt<1024;attempt++){
    const floor=workshopFloor(random,master);
    const open=floor.flatMap((f,p)=>f?[p]:[]);
    const sample=()=>open.splice(random(open.length),1)[0];
    const goals=master?[sample(),sample()]:[sample()];
    const boxes=goals.slice();
    let at=sample(),previous=-1;
    for(let i=0;i<(master?68:40);i++){
      const legal=strides.filter(d=>floor[at+d] && !boxes.includes(at+d));
      if(!legal.length)break;
      const pulls=legal.filter(d=>boxes.includes(at-d));
      const moves=pulls.length && random(4)?pulls:legal.filter(d=>at+d!==previous);
      const d=moves.length?moves[random(moves.length)]:legal[0];
      const box=boxes.indexOf(at-d);
      if(box>=0)boxes[box]=at;
      previous=at;at+=d;
    }
    if(boxes.every(p=>goals.every(q=>Math.abs(x(p)-x(q))+Math.abs(y(p)-y(q))>=2)))
      return {at,boxes,goals,floor,limit:master?96:60};
  }
}
function endOfLane(floor,p,d){
  while(floor[p+d])p+=d;
  return p;
}
// Pick the next dock among the furthest reachable stopping cells.
// The cart has no brake. Passing over a dock never counts as a delivery.
function glide(random,master){
  for(let attempt=0;attempt<1024;attempt++){
    const floor=workshopFloor(random,master);
    const open=floor.flatMap((f,p)=>f?[p]:[]);
    const at=open[random(open.length)],goals=[];
    for(let i=0;i<(master?4:3);i++){
      const queue=[goals.at(-1)??at],distance=new Map([[queue[0],0]]);
      for(const p of queue)for(const d of strides){
        const q=endOfLane(floor,p,d);
        if(!distance.has(q)){distance.set(q,distance.get(p)+1);queue.push(q);}
      }
      const choices=queue.filter(q=>q!==at && !goals.includes(q) && distance.get(q)>=(master?4:2)).slice(-4);
      if(!choices.length)break;
      goals.push(choices[random(choices.length)]);
    }
    if(goals.length===(master?4:3))return {at,goals,floor,limit:master?48:32};
  }
}

function current(random,master){
  const nodes=[10,13,16,28,31,34,46,49,52];
  for(let i=nodes.length-1;i>0;i--){
    const k=random(i+1);
    [nodes[i],nodes[k]]=[nodes[k],nodes[i]];
  }
  for(let attempt=0;attempt<1024;attempt++){
    const links=nodes.map((_,k)=>1<<k);
    nodes.forEach((p,k)=>nodes.forEach((q,j)=>{
      const d=Math.abs(x(q)-x(p))+Math.abs(y(q)-y(p));
      if(k<j && d===3 && random(3)){
        links[k]|=1<<j;links[j]|=1<<k;
      }
    }));
    if(links.some((v,i)=>v===1<<i))continue;
    // A dark fuse must stay dark. Master shifts isolate two fuses.
    const isolate=random(9);
    const goal=511 ^ (1<<isolate) ^ (master?1<<((isolate+1+random(8))%9):0);
    const queue=[goal],distance=new Map([[goal,0]]);
    for(const n of queue)for(const mask of links){
      const next=n^mask;
      if(!distance.has(next)){distance.set(next,distance.get(n)+1);queue.push(next);}
    }
    const choices=queue.filter(n=>distance.get(n)>=(master?5:3) && (master || distance.get(n)<=4));
    if(choices.length)return {nodes,links,bits:choices[random(choices.length)],goal,limit:master?10:12};
  }
}

export function prismRay(plan,bits){
  let p=plan.at,d=1;
  const path=[p],seen=new Set();
  while(!seen.has(p+':'+d)){
    seen.add(p+':'+d);
    p=neighbour(p,d);
    if(p===-1)break;
    path.push(p);
    if(p===plan.goal)return {path,lit:true};
    const k=plan.nodes.indexOf(p);
    if(k>=0)d=(bits&(1<<k)?1:-1)*(Math.abs(d)===1?9*d:d/9);
  }
  return {path,lit:false};
}
function beam(random,master){
  const turns=master?3:2;
  for(let attempt=0;attempt<1024;attempt++){
    const first=random(7),at=cell(0,first),nodes=[];
    const columns=[1,2,3,4,5,6,7];
    while(columns.length>turns)columns.splice(random(columns.length),1);
    let row=first;
    for(const column of columns){
      const next=(row+2+random(4))%7;
      nodes.push(cell(column,row),cell(column,next));
      row=next;
    }
    if(row===first)continue;
    const goal=cell(8,row);
    // Give each workbench its own numbered control bank.
    for(let i=nodes.length-1;i>0;i--){
      const k=random(i+1);
      [nodes[i],nodes[k]]=[nodes[k],nodes[i]];
    }
    const plan={nodes,at,goal,limit:master?9:10};
    const solutions=[];
    for(let bits=0;bits<1<<nodes.length;bits++)if(prismRay(plan,bits).lit)solutions.push(bits);
    if(!solutions.length)continue;
    const bits=random(1<<nodes.length);
    if(solutions.some(solution=>(bits^solution).toString(2).split('1').length-1<(master?4:2)))continue;
    return {...plan,bits};
  }
}

export function worksitePlan(site,master=false){
  if(!plans.has(site))plans.set(site,[]);
  const pair=plans.get(site),i=master?1:0;
  if(!pair[i]){
    let seed=(site.seed+(master?0x632be59b:0))>>>0;
    const random=n=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return Math.floor(seed*n/4294967296);
    };
    const setup={cargo,glide,current,beam}[site.kind](random,master);
    if(!setup)throw Error('Missing worksite board for '+site.world+' / '+site.kind);
    pair[i]={...setup,site,master};
  }
  return pair[i];
}
export function enterWorksite(plan){
  return {turn:0,at:plan.at,boxes:plan.boxes,bits:plan.bits,delivered:0,won:false};
}
export function worksiteStep(plan,s,key){
  if(s.won || s.turn>=plan.limit || typeof key!=='string')return s;
  const n={...s,turn:s.turn+1};
  if(plan.nodes){
    if(!/^[1-9]$/.test(key) || plan.nodes[key-1]==null)return s;
    n.bits^=plan.links?plan.links[key-1]:1<<(key-1);
    n.won=plan.links?n.bits===plan.goal:prismRay(plan,n.bits).lit;
    return n;
  }
  if(!Object.hasOwn(worksiteSteps,key))return s;
  const d=worksiteSteps[key];
  if(!plan.floor[s.at+d])return s;
  if(plan.site.kind==='cargo'){
    n.at+=d;
    const k=s.boxes.indexOf(n.at);
    if(k>=0){
      const q=n.at+d;
      if(!plan.floor[q] || s.boxes.includes(q))return s;
      n.boxes=s.boxes.slice();n.boxes[k]=q;
    }
    n.won=delivered(n.boxes,plan.goals);
  }else{
    n.at=endOfLane(plan.floor,s.at,d);
    if(n.at===plan.goals[s.delivered])n.delivered++;
    n.won=n.delivered===plan.goals.length;
  }
  return n;
}
export function verifyWorksite(plan,moves){
  if(typeof moves!=='string' || moves.length<1 || moves.length>plan.limit)return false;
  let state=enterWorksite(plan);
  for(const key of moves){
    const next=worksiteStep(plan,state,key);
    if(next===state)return false;
    state=next;
  }
  return state.won;
}

function validRoom(room,id){
  return room && (id===room.world || id===getUniverseHubId(room.world));
}
export function worksiteRecord(progress,id,room,wing){
  const site=worksiteFor(room,wing);
  const entry=progress?.cityWorksites?.[id]?.[wing];
  if(!site || !validRoom(room,id) || entry?.world!==room.world || entry?.door!==site.id ||
    !verifyWorksite(worksitePlan(site),entry.normal))return {normal:0,master:0};
  const master=entry.master && verifyWorksite(worksitePlan(site,true),entry.master);
  return {normal:entry.normal.length,master:master?entry.master.length:0};
}

export function transactWorksite(progress,id,room,wing,command){
  const site=worksiteFor(room,wing);
  if(!site || !validRoom(room,id) || command?.world!==room.world || command.door!==site.id)return null;
  const {normal,master}=worksiteRecord(progress,id,room,wing);
  const prev=progress.cityWorksites?.[id]?.[wing];
  if(command.type==='finishWorksite'){
    const {moves,expert}=command;
    if(typeof expert!=='boolean' || (expert && !normal) || !verifyWorksite(worksitePlan(site,expert),moves))return null;
    const updated={world:room.world,door:site.id};
    if(normal)updated.normal=prev.normal;
    if(master)updated.master=prev.master;
    const key=expert?'master':'normal';
    if(!updated[key] || moves.length<updated[key].length)updated[key]=moves;
    const record={...progress.cityWorksites?.[id],[wing]:updated};
    return {...progress,cityWorksites:{...progress.cityWorksites,[id]:record}};
  }
  if(command.type!=='wearBrooch' || !master)return null;
  const old=progress.cityOutfit?.brooch;
  const brooch=old?.id===id && old?.wing===wing?null:{id,wing};
  return {...progress,cityOutfit:{...progress.cityOutfit,brooch}};
}
export function equippedBrooch(progress){
  const slot=progress?.cityOutfit?.brooch;
  if(typeof slot?.id!=='string' || ![0,1].includes(slot.wing))return null;
  const entry=progress.cityWorksites?.[slot.id]?.[slot.wing];
  const room=interiorFor(entry?.world);
  return room && worksiteRecord(progress,slot.id,room,slot.wing).master?worksiteFor(room,slot.wing):null;
}
