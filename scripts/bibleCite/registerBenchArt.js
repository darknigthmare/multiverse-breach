import { ink,ice,mint,paper,sun,plum,tag,group,rect,trail,spot,label } from './registerInk.js';
import { cellPos,floorFrame,workshopFloor } from './registerRoomArt.js';

// Original line drawings taken from the silhouettes in makeCraft. The
// brass corner carries the bench number, the bar marks its working side.
const benchShapes={
  clock:'M-10 14H10V-13H-10ZM0 -11A6 6 0 1 1-1 -11L0 -5L4 -3M0 1V9M-2 10H2',
  lens:'M-14 -4L10 -13L14 -4L-10 1ZM6 -11L9 -3M-1 0L-10 14M-1 0L8 14M-1 0V11',
  seed:'M-10 3H10L7 14H-7ZM0 2Q-13 0-13 -10Q0 -10 0 2Q0 -13 13 -13Q13 -2 0 2',
  folio:'M-14 11V-11Q-6 -13 0 -7Q7 -13 14 -11V11Q6 10 0 14Q-7 10 -14 11M0 14V-7M6 -8V2',
  urn:'M-6 -13H6M-3 -13Q0 -6 -8 -2T-5 13H5Q16 3 8 -2T3 -13M-4 -5H-13Q-15 2 -9 3M5 -5H13Q15 2 9 3M-8 7H8',
  loom:'M-12 -14V14M12 -14V14M-13 -9H13M-13 10H13M-6 -9V10M6 -9V10M0 -9V2L-3 5L0 8L3 5L0 2',
  vault:'M-13 -11H13V12H-13ZM-13 1H13M-5 6H5M0 -9A4 4 0 1 1-.1 -9M0 -6L4 -3',
  orrery:'M0 -13A11 11 0 1 0 .1 -13M-15 5L13 -10M0 -5A3 3 0 1 0 .1 -5M0 9V14M-7 14H7M9 3H12',
  radio:'M-13 -7H13V11H-13ZM-9 -7L9 -14M-9 -2H9M3 -4V0M-8 3V7M-3 3V7M3 5H8',
  stove:'M-10 -7H10V12H-10ZM-3 -7V-14H5V-7M-6 7H6V-3H-6ZM0 1V7M-7 12V14M7 12V14',
  drafting:'M-14 2L-9 -9H12L14 2ZM-7 3L-11 13M8 3L12 13M-10 9H9M-2 -1L4 -6L6 -1',
  rack:'M-14 -10H14M-9 -14V14M10 -14V14M-4 -4A3 3 0 1 0-3.9 -4M-4 2V11H0M4 -7V9',
  aquarium:'M-14 -11H14V12H-14ZM-14 -6H14M-7 3Q0 -5 5 3Q0 10 -7 3L-11 0V6ZM8 -2V-1M9 3V5',
  chimes:'M-14 -12H14M-11 -12V3M-6 -12V7M1 -12V13M6 -12V8M11 -12V3M-1 13H3',
  pump:'M-10 0H-3V13H-10ZM4 0H11V13H4ZM0 -13A6 6 0 1 1-.01 -13L0 -7L3 -5M-10 5H-3M4 5H11',
  basket:'M-13 0H13L9 12H-9ZM-11 0C-11 -16 11 -16 11 0M-11 6H11M-4 0V11M4 0V11M-4 -1Q0 -7 4 -1'
};

export function benchFrame(room,step,setting=0,focus=-1){
  const {artisans}=room;
  const state=floorFrame(artisans,room.start,4,step);
  const index=focus>=0&&focus<4?focus:state.target<4?state.target:artisans.calls[3][1];
  const face=Math.max(0,Math.min(3,Math.floor(setting)||0));
  const bench=artisans.benches[index],sample=bench.sides[face],pattern=bench.sides[bench.face];
  const fitted=new Array(9).fill(0);
  for(const [i,p] of artisans.benches.entries()){
    if(state.lit&(1<<i))for(let v=0;v<9;v++)fitted[v]|=p.sides[p.face][v];
  }
  const different=sample.map((n,j)=>n^pattern[j]);
  const errors=different.reduce((n,x)=>n+x.toString(2).split('1').length-1,0);
  return {...state,index,face,bench,sample,pattern,fitted,different,errors};
}

function stamp(id,top,title,rows,tone,marks,ghost){
  const left=702;
  let grid=label(779,top,21,title,tone)+rect(left,top+11,154,154,ink,6);
  for(let v=0;v<9;v++)for(let u=0;u<9;u++){
    const bit=1<<(8-u),on=rows[v]&bit,x=left+6+u*16,y=top+17+v*16;
    const color=on?tone:ghost&&(ghost[v]&bit)?'#446274':'#213e51';
    grid+=rect(x,y,14,14,color,2);
    if(on)grid+=rect(x+1,y+1,12,2,paper);
    if(marks&&(marks[v]&bit))grid+=trail('M'+x+' '+y+'h14v14h-14Z','#ff866e',2.4);
  }
  return group(id,grid);
}

function benchMark(b,i,state){
  const [x,y]=cellPos(b.tile);
  const tone=state.lit&(1<<i)?mint:i===state.target?sun:paper;
  const bearing=[-11,1,11,-1].indexOf(b.at-b.tile)*90;
  const plate=rect(-24,-24,48,48,state.index===i?plum:tone,6)+rect(-21,-21,42,42,ink,5)+
    tag('g',{transform:'translate(-3 -2)'},trail(benchShapes[b.item],tone,2.4))+
    spot(13,13,11,tone)+label(13,18,14,i+1,ink)+
    tag('g',{transform:'rotate('+bearing+')'},trail('M-9 -28h18M0 -28v-6',tone,4));
  return group('etabli-'+(i+1),plate,{transform:'translate('+x+' '+y+')','data-bench':i+1});
}

export function benchDiagram(row,room,focus,step,setting,lang){
  const state=benchFrame(room,step,setting,focus);
  const {benches}=room.artisans;
  let signs=benches.map((b,i)=>benchMark(b,i,state)).join('');
  for(const tile of room.stops){
    const [x,y]=cellPos(tile);
    signs+=rect(x-17,y-18,34,36,'#14283a',3)+trail('M'+(x-10)+' '+(y+11)+'h20m-16 -5v-17h12v17Z','#7e99a5',3);
  }
  const floor=workshopFloor(room,state,signs,'etablis',focus===4);
  const stamps=stamp('vitrail',61,(lang?'Window':'Vitrail')+'   '+Math.min(4,state.count)+' / 4',state.fitted,mint,null,row.glass)+
    stamp('modele',247,(lang?'Pattern ':'Modèle ')+(state.index+1),state.pattern,sun,state.different)+
    stamp('face',432,'Face '+(state.face+1),state.sample,ice,state.different);
  return group('artisans-'+room.lot,floor+group('verres',stamps));
}
