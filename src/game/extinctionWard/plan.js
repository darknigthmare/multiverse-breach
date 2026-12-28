import { districtHorizon } from '../architecturalHorizons.js';
import { relays } from '../watch/lanternCharts.js';
import { ridgeWorks } from '../mosaicRidgeStories.js';
import { roofDistrict } from '../watch/houses.js';

// Clockwise pitches in the outer street, looking north at the start.
//         d 0 1
//       c       2
//       b       3
//       a       4
//       9       5
//         8 7 6
// Each chart places its landmarks in the published lot order, then its
// gardens. The signed sector starts the walk around the nine houses.
// The final value controls how far the skyline recedes behind each porch.
export const stands={
  nexus:   ['lens',    '074b','d',  3, 1.8],
  tide:    ['sail',    'b047','1', -6, 2.4],
  bank:    ['gear',    '0b4', '38', 5, 1.1],
  seeds:   ['bough',   '07b3','9',  1, 3.2],
  rental:  ['signal',  'a50', 'd4',-4, .6],
  valves:  ['vent',    'b04', '27', 4, .8],
  twin:    ['gear',    '03a', '69',-2, 1.7],
  moor:    ['signal',  '704', 'a1', 6, 3.4],
  expo:    ['lens',    'c05', '28',-1, 2.7],
  barque:  ['sun',     'b70', '35', 9, 3.3],
  forum:   ['flute',   '307', 'a8', 2, 1.3],
  loom:    ['thread',  'b03', '59',-5, 2.6],
  span:    ['bough',   'c04', '97', 8, 3.1],
  terraces:['sun',     'a03', 'd8',-7, 2.5],
  parade:  ['lantern', 'a04', '2d', 3, 1.8],
  bureau:  ['lantern', 'b70', '25',-6, 1.6],
  voice:   ['shard',   'a30', 'c5', 8, 3.6],
  fleet:   ['sail',    '0b5', '37',-3, 3.1],
  seals:   ['thread',  'c04', 'a7', 7, .9],
  debt:    ['vent',    'b05', '27',-5, 1.2],
  choir:   ['lens',    '03b', '6a', 2, 3.5],
  cape:    ['sail',    '0b4', '8d',-1, 2.1],
  anvil:   ['spire',   'a03', '5d', 1, 1.4],
  station: ['gear',    '037b','a', -9, 2]
};

const surroundings={
  metro:['signal',1],manor:['thread',1.8],ruins:['flute',3],neon:['lens',.8],
  orbital:['lens',2.2],forest:['bough',3.3],foundry:['gear',1.2],lab:['signal',1.35],
  frost:['shard',3.6],noir:['lantern',.95],village:['lantern',2.6],citadel:['spire',1.2],
  arena:['sun',2.7],harbor:['sail',2.6],stage:['thread',1.65],island:['sail',3.2],
  dream:['thread',3.1],shrine:['lantern',2.4],desert:['sun',3.5],highland:['spire',3.4],
  cavern:['shard',1.7],volcanic:['vent',2.45],garden:['bough',2.1],meadow:['bough',3.6]
};
const quarter=Math.PI/2;
const digit=i=>i.toString(14);

function sockets({minX:x0,minY:y0,maxX:x1,maxY:y1}){
  const gap=(y1-y0)/3,side=x1+7.82,back=-y0+9.94,front=-y1-9.94;
  return [
    [0,front,0],[10.23,front,0],
    ...[0,1,2,3].map(i=>[side,-y1+i*gap,-quarter]),
    [10.23,back,Math.PI],[0,back,Math.PI],[-10.23,back,Math.PI],
    ...[0,1,2,3].map(i=>[x0-7.82,-y0-i*gap,quarter]),
    [-10.23,front,0]
  ];
}

// Match each actual allumeur address to an outer lot on the same bearing.
// The closest northern address marks the axis of arrival. Leave at least
// one roof or planting between any two markers, even on a narrow inlet.
function fromChart(view,sites,points){
  const [trim,depth]=surroundings[view.biome],poles=relays[view.key];
  const a=poles.map(([u,v])=>Math.atan2(u-22,16-v));
  const mid=(points[0][1]+points[7][1])/2;
  const bearings=points.map(([x,z])=>Math.atan2(x,mid-z));
  const delta=(i,j)=>1-Math.cos(bearings[i]-a[j]);
  const start=a.reduce((n,_,k)=>delta(0,k)<delta(0,n)?k:n,0);
  const lots=Array(a.length);
  const free=new Set(Array.from({length:14},(_,i)=>i));
  for(let i=0;i<a.length;i++){
    const j=(i+start)%a.length;
    const k=!i?0:[...free].reduce((n,t)=>delta(t,j)<delta(n,j)?t:n);
    lots[j]=digit(k);
    for(const d of [13,0,1])free.delete((k+d)%14);
  }
  const gardens=[];
  for(let j=0;j<5-lots.length;j++){
    // Widest remaining gap, with the favour going to the low bank.
    let best=-1,score=-Infinity;
    for(let i=1;i<14;i++){
      const d=Math.min(...lots.concat(gardens).map(p=>Math.abs(parseInt(p,14)-i)).map(n=>Math.min(n,14-n)));
      const s=d*20+Math.abs(i-7)*(poles[j][2]?1:-1);
      if(d&&s>score){best=i;score=s;}
    }
    gardens.push(digit(best));
  }
  const sector=1+(poles[start][0]+poles[start][1]+sites[start][2])%9;
  return [trim,lots.join(''),gardens.join(''),poles[start][2]?-sector:sector,depth];
}

export function quarterPlan(arena,world){
  const view=districtHorizon(world);
  const sites=ridgeWorks[view?.key]?.[0];
  if(!sites)return null;
  const points=sockets(arena),blocks=roofDistrict(world);
  const [trim,placements,courts,first,depth]=stands[view.key]||fromChart(view,sites,points);
  const middle=-(arena.minY+arena.maxY)*.5;
  let sector=Math.abs(first)-1;
  const lots=points.map(([x,z,yaw],index)=>{
    const monument=placements.indexOf(digit(index)),garden=courts.indexOf(digit(index));
    const district=monument>=0?monument:garden>=0?garden:sector%sites.length;
    const [u,v,h,phase,code]=sites[district];
    const distance=depth*(.22+.78*((u+v+index*3)%11)/10);
    const street=monument<0&&garden<0;
    const block=street?blocks[sector]:null;
    const k=block?.level??h;
    const level=.24+(k-1)*.178;
    if(street)sector=(sector+(first<0?8:1))%9;
    // Keep façades parallel with their foundation. Only the side lots
    // recede in x. All measurements here use the City's Y-up coordinates.
    return {index,block,monument,garden,phase,code,level,
      x:x-distance*Math.sin(yaw),z:z-distance*Math.cos(yaw),yaw,
      scale:street?.785+.027*k:monument===-1?1:index===0?.81:.765};
  });
  return {world,view,trim,lots,middle,depth};
}
