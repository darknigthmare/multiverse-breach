import { districtCourts } from './mosaicCourtPlans.js';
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
  'Nexus de Convergence':[56,68,146,273,341,273,146,68,56],
  // Local Nexus trade emblems, in the same order as the revised courts.
  "Resident Evil":[56,56,56,511,511,511,56,56,56],
  "Halo":[16,56,84,146,273,56,68,130,257],
  "Naruto":[68,136,68,0,257,257,130,124,68],
  "Naruto Shippuden":[146,146,0,511,387,325,313,257,511],
  "Half-Life":[16,56,124,254,16,511,257,254,68],
  "Stargate":[16,124,146,273,511,273,146,124,16],
  "Silent Hill":[124,130,257,84,0,504,63,508,130],
  "Doom":[16,24,88,220,478,495,455,238,124],
  "Metal Gear":[112,248,112,112,0,14,31,14,14],
  "Final Fantasy VII":[257,130,68,40,16,16,56,84,146],
  "Tomb Raider":[56,84,146,273,16,84,84,238,273],
  "Gears of War":[511,387,325,313,273,273,273,273,471],
  "Dead Space":[56,68,130,257,273,265,134,68,56],
  "BioShock":[16,56,16,511,146,146,84,40,16],
  "Cyberpunk":[511,257,381,325,349,325,381,257,511],
  "Portal":[0,511,273,273,511,16,124,16,0],
  "Mass Effect":[16,146,84,56,511,56,84,130,0],
  "Aliens":[48,112,16,22,510,208,16,28,24],
  "Stargate Atlantis":[16,24,60,90,153,16,511,130,124],
  "Star Wars":[0,198,495,495,198,0,511,130,130],
  "Sonic":[68,238,511,341,68,68,68,102,255],
  "Minecraft":[124,130,273,313,341,273,130,124,16],
  "Dragon Ball Z":[16,56,16,198,495,198,0,455,124],
  "Mirror's Edge":[7,15,28,56,112,224,448,384,256]
};
// The new windows share 26 workshop marks. Each five-pixel row below
// occupies the centre, leaving a dark column between motif and edging.
export const glassMarks={
  anchor:[4,10,4,31,21,14,4],book:[10,21,21,21,21,31,4],
  clock:[14,21,21,23,17,17,14],gem:[14,17,31,21,10,10,4],
  eye:[0,14,17,21,17,14,0],flame:[4,6,14,29,23,21,14],
  gear:[4,21,14,27,14,21,4],heart:[0,10,31,31,14,4,0],
  flask:[14,10,10,17,27,31,14],bell:[4,14,17,17,17,31,4],
  key:[14,17,17,14,4,6,4],lantern:[4,31,17,21,17,31,4],
  microphone:[4,10,10,21,14,4,14],note:[7,5,7,4,4,28,28],
  orbit:[14,17,19,21,25,17,14],leaf:[3,7,15,29,26,12,16],
  quill:[3,5,11,22,12,8,16],ray:[4,21,14,31,14,4,31],
  star:[4,4,31,14,14,27,17],tower:[21,31,14,10,14,10,27],
  umbrella:[4,14,17,31,4,20,8],valve:[4,21,14,31,4,4,14],
  wave:[0,6,9,16,19,31,0],arrows:[17,27,14,4,14,27,17],
  fir:[4,14,4,14,31,4,14],bolt:[2,6,12,31,6,12,8]
};

// Two panes per bay, going clockwise from the north-west corner, then
// the last pair on the left identifies the event. The border preserves
// the rhythm of each floor, including the sites and the bridge openings.
function frame([event,,,plan,mark]){
  const panes={'#':1,'|':2,'^':2,'~':1,'*':1,'=':3,'.':0,A:0,B:3,C:0,X:3};
  const rows=[0,...glassMarks[mark].map(n=>n<<2),0];
  const pairs=[...[...plan.replaceAll('/','')].map(tile=>panes[tile]),{beat:1,hunt:2,tide:3}[event]];
  for(let i=0;i<32;i++){
    if(!(pairs[i>>1]&(2>>(i%2))))continue;
    const x=i<8?i:i<16?8:i<24?24-i:0;
    const y=i<8?0:i<16?i-8:i<24?8:32-i;
    rows[y]|=1<<(8-x);
  }
  return rows;
}
for(const [world,court] of Object.entries(districtCourts))glassPatterns[world]=frame(court);

export function courtGlass(world){
  return Object.hasOwn(glassPatterns,world)?glassPatterns[world]:[];
}

export function paintCourtGlass(c,world,x,y,unit,color,light){
  const grid=courtGlass(world);
  for(let j=0;j<9;j++)for(let i=0;i<9;i++){
    if(grid[j]&(1<<(8-i)))box(c,x+(i-4)*unit,y+(j-4)*unit,unit,unit,i+j<7?light:color);
  }
}
