import { districtHorizon } from '../architecturalHorizons.js';
import { outerCourts } from './streets.js';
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

export function quarterPlan(arena,world){
  const view=districtHorizon(world);
  const sites=ridgeWorks[view?.key]?.[0];
  const chart=stands[view?.key]||outerCourts[view?.key];
  if(!sites||!chart)return null;
  const points=sockets(arena),blocks=roofDistrict(world);
  const [trim,placements,courts,first,depth]=chart;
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
