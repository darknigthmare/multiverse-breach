import { workshopExhibits } from './roomExhibits.js';
import { ridgeWorks } from '../mosaicRidgeStories.js';

// Four fitting bays per room, in order NW, NE, SW, SE. Each list gives
// five free positions for the side cabinets on that specific floor plan.
// Their centres are far enough from the console to keep all dials in view.
const bays={
  a:[[1,13,23,25,34],[9,19,29,31,42],[77,88,90,100,112],[87,98,96,108,118]],
  g:[[2,12,22,25,35],[8,20,32,29,41],[77,89,90,101,112],[87,97,96,107,118]],
  v:[[1,2,11,23,33],[9,20,18,30,43],[79,88,90,100,111],[85,98,96,108,119]],
  h:[[3,11,13,24,34],[7,21,19,30,42],[78,88,90,100,112],[86,98,96,108,118]],
  p:[[1,3,12,22,34],[9,7,18,30,42],[77,89,90,99,112],[87,96,98,109,118]],
  r:[[1,11,14,25,35],[9,21,18,30,41],[78,89,99,101,111],[86,97,109,107,119]],
  b:[[1,11,22,25,34],[9,19,32,29,42],[79,88,90,100,112],[85,98,96,108,118]],
  m:[[1,11,23,25,35],[8,18,31,41,43],[79,89,99,101,112],[85,86,96,107,109]],
  f:[[2,11,23,33,35],[8,21,31,43,41],[90,99,100,111,112],[96,98,108,109,119]],
  l:[[2,11,13,34,35],[8,21,19,42,41],[78,88,90,100,112],[86,98,96,108,118]]
};

// The local carpenter's order follows the street map, not the height
// ranking. Two rounds must lead into the same building on different nights.
// Each entry selects four bays, a case material and a window silhouette.
export const firstCabinets={
  loom:['3014 0432 2124','loom','arch'],
  seals:['0242 3201 4043','folio','lancet'],
  station:['1203 2224 3304 4412','clock','radius'],
  expo:['1130 2213 3400','vault','port'],
  choir:['0314 4431 1213','seed','leaf'],
  forum:['2402 0403 0231','urn','arch'],
  debt:['4203 3414 3132','folio','lancet'],
  moor:['2034 1424 4201','vault','truss'],
  barque:['4113 0234 1420','urn','radius'],
  bureau:['3240 2421 4202','folio','screen'],
  twin:['0131 3003 1403','clock','radius'],
  voice:['1113 4002 2041','urn','lancet'],
  bank:['2302 1102 0442','clock','arch'],
  rental:['3402 2244 4304','vault','screen'],
  nexus:['1313 3041 0234 4101','lens','radius'],
  span:['1443 0424 3011','seed','truss'],
  terraces:['3130 2424 0212','loom','steps'],
  tide:['1304 3104 4040 2424','lens','port'],
  valves:['4421 3013 1214','clock','truss'],
  fleet:['0032 3411 2134','urn','port'],
  cape:['4410 1103 4241','lens','lancet'],
  anvil:['0334 0243 4102','vault','arch'],
  seeds:['2103 3144 1340 4023','seed','leaf'],
  parade:['4413 3002 4211','loom','screen']
};

const finishes={
  metro:['clock','truss'],dream:['lens','leaf'],manor:['folio','lancet'],
  ruins:['urn','arch'],neon:['vault','screen'],orbital:['lens','radius'],
  forest:['seed','leaf'],foundry:['vault','truss'],lab:['lens','screen'],
  frost:['loom','truss'],noir:['clock','lancet'],village:['loom','arch'],
  citadel:['vault','lancet'],arena:['clock','radius'],harbor:['urn','port'],
  stage:['loom','radius'],island:['loom','port'],shrine:['folio','screen'],
  desert:['urn','steps'],highland:['seed','steps'],cavern:['lens','arch'],
  volcanic:['vault','steps'],garden:['urn','leaf'],meadow:['seed','arch']
};
const number=word=>Number.parseInt(word,5);

// Translate the four survey readings of the civic map into corner bays.
// When two sites want the same four positions, move one shelf at a time
// along the wall. The two rounds use the same reference survey.
function addresses(){
  const used=new Map(Object.keys(bays).map(k=>[k,new Set()]));
  const table=new Map();
  for(const [key,[words]] of Object.entries(firstCabinets)){
    const row=words.split(' ').map(number);
    for(const [i,n] of row.entries())used.get(ridgeWorks[key][0][i][4]).add(n);
    table.set(key,row);
  }
  for(const [key,[sites]] of Object.entries(ridgeWorks)){
    if(table.has(key))continue;
    table.set(key,sites.map(([x,y,h,flame,type],index)=>{
      const seen=used.get(type),next=sites[(index+1)%sites.length];
      if(seen.size===625)throw Error('Full workshop floor '+type);
      const left=(x+h)%5,right=(y+flame)%5;
      const back=(next[0]+y)%5,front=(next[1]+h+flame)%5;
      let n=125*left+25*right+5*back+front;
      while(seen.has(n))n=(n+1)%625;
      seen.add(n);
      return n;
    }));
  }
  return table;
}
let catalogue;
export function roomCard(view,post){
  catalogue??=addresses();
  const key=view.key;
  const number=catalogue.get(key)[post.index],digits=number.toString(5).padStart(4,'0');
  const spots=bays[post.code].map((row,i)=>row[Number(digits[i])]);
  const record=workshopExhibits[key]?.[post.index];
  if(record){
    const [order,stock,opening,fr,en]=record;
    return {spots,stock,opening,address:digits,order,note:[fr,en]};
  }
  const family=firstCabinets[key]?.slice(1)||finishes[view.biome]||['folio','arch'];
  return {spots,stock:family[0],opening:family[1],address:digits};
}
