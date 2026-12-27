import { districtSeal } from './mosaicArcadesSign.js';
import { box } from './mosaicArcadesPaint.js';

// Nine rows of nine glass panes. In order, a paper bird, valve, pendulum,
// aerial, orbital pass, solar barque and the seals of the other local walks.
export const glassPatterns={
  'Neon Requiem':[256,387,199,111,62,28,8,24,16],
  'The Aether Crown':[16,84,56,124,511,84,56,16,56],
  'Meridian Clockwork':[124,68,84,92,68,124,16,40,16],
  'Iron Tempest':[68,130,297,273,130,84,16,40,124],
  'Helios 56':[56,68,130,259,278,360,130,68,56],
  'Kemet: The Devoured Sun':[56,124,124,56,0,257,387,254,124],
  'Imperium Aeternum':[16,124,511,170,170,170,170,511,511],
  'Aegea: War of the Moirai':[84,84,214,124,16,124,214,84,84],
  'Nine Realms: Last Twilight':[16,146,84,56,511,56,84,146,16],
  'Tawantinsuyu: The Split Sun':[511,146,154,210,90,82,18,26,2],
  'Yomi no Kage':[16,124,130,170,170,130,124,16,56],
  'Mandate of Nine Heavens':[254,257,381,69,117,69,125,66,124],
  'Mythos Primordia':[16,20,84,86,511,212,84,80,16],
  'The Crownless Sea':[56,40,56,124,16,273,403,186,56],
  'Aetherion: Seven Laws of Magic':[198,313,273,341,273,341,273,511,16],
  'Infernum: Nine Pits':[16,511,146,341,341,471,16,56,124],
  'Ilyr Concordat':[130,325,186,84,56,84,186,325,130],
  'The Drowned Testament':[16,40,68,146,341,186,68,40,16],
  'Valedor: The Shattered Crown':[112,248,252,116,8,4,2,1,1],
  'Aevum Fracture':[511,130,68,40,16,40,68,186,511],
  'Thalassa Mnémique':[56,214,341,341,325,170,84,56,16],
  'Méridien Creux':[16,124,130,146,158,130,124,40,16],
  'Viridienne Ultime':[0,7,141,222,112,16,56,84,146],
  'Nexus de Convergence':[56,68,146,273,341,273,146,68,56]
};
const patterns=new WeakMap();

// The workshop tracery uses the heights and bends of the five local stops.
// Mirror them along the central span, as on the gates in the plaza.
export function courtGlass(world){
  if(Object.hasOwn(glassPatterns,world))return glassPatterns[world];
  const seal=districtSeal(world);
  if(!seal)return [];
  if(patterns.has(seal))return patterns.get(seal);
  const rows=Array(9).fill(0);
  for(const [j,[x,y]] of seal.nodes.entries()){
    for(let i=0;i<9;i++){
      if(((x+25)*21+y+10)&(1<<i))rows[i]|=(1<<j)|(1<<(8-j));
    }
  }
  patterns.set(seal,rows);
  return rows;
}

export function paintCourtGlass(c,world,x,y,unit,color,light){
  const grid=courtGlass(world);
  for(let j=0;j<9;j++)for(let i=0;i<9;i++){
    if(grid[j]&(1<<(8-i)))box(c,x+(i-4)*unit,y+(j-4)*unit,unit,unit,i+j<7?light:color);
  }
}
