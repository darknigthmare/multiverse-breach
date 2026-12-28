import { courtGlass } from '../mosaicCourtGlass.js';
import { getUniverseHubId } from '../mosaicHubId.js';
import { workbenches } from './shopFloor.js';

// Index 0 is the top left pane of the actual nine by nine district glass.
// Cut a different band at each landmark. A band has a quarter of the lit
// panes (rounded), even on the narrowest motif, and never an empty piece.
const bit=i=>1<<(8-i%9);
const row=i=>Math.floor(i/9);
function panes(list){
  const rows=new Array(9).fill(0);
  for(const i of list)rows[row(i)]|=bit(i);
  return rows;
}
function cut(mark,index){
  const order=[];
  for(let i=0;i<81;i++)if(mark[row(i)]&bit(i)){
    const x=i%9,y=row(i);
    const key=[9*x+y,9*y-x,9*(x+y)+y,9*(y-x)+x][index];
    order.push({i,key});
  }
  order.sort((a,b)=>a.key-b.key);
  return Array.from({length:4},(_,j)=>order.slice(order.length*j/4,order.length*(j+1)/4).map(p=>p.i));
}

export function mismatch(a,b){
  const different=[];
  for(let i=0;i<81;i++)if((a[row(i)]^b[row(i)])&bit(i))different.push(i);
  return different;
}

// The same number of panes on all four faces prevents a count shortcut.
// Try the reversed impression, an off-centre cut and two misplaced panes.
// Reject symmetrical impressions and tiny differences on the 9x9 grid.
function plates(pixels,offset){
  const correct=panes(pixels),options=[correct];
  function take(next){
    const mask=panes(next);
    if(!options.some(other=>mismatch(mask,other).length<4))options.push(mask);
  }
  const picked=new Set(pixels);
  const step=i=>[1,-1,9,-9,10,-10,8,-8][i];
  const shifted=[];
  for(let k=0;k<8&&shifted.length<2;k++){
    const d=step((offset+k)%8);
    for(const i of pixels){
      const n=i+d;
      if(n<0||n>=81||Math.abs(i%9-n%9)>1||picked.has(n)||shifted.some(pair=>pair[0]===i||pair[1]===n))continue;
      shifted.push([i,n]);
      if(shifted.length===2)break;
    }
  }
  if(shifted.length===2)take(pixels.map(i=>shifted.find(pair=>pair[0]===i)?.[1]??i));
  for(let k=0;k<7&&options.length<4;k++){
    const turn=(k+offset)%7;
    take(pixels.map(i=>{
      const x=i%9,y=row(i);
      return [9*y+8-x,9*x+8-y,9*(8-y)+x,9*(8-y)+8-x,9*x+y,9*(8-x)+8-y,9*(8-x)+y][turn];
    }));
  }
  for(let j=1;options.length<4&&j<81;j++)take(pixels.map(i=>(i+j)%81));
  if(options.length!==4)throw Error('Missing glass impression');
  return options;
}

// Where the same walk and impressions would recur on a second street,
// the makers set the four catches by hand, in bench order. A faces
// the approach, B and D cover the sides and C is on the reverse.
const settings={
  'universe-hitman-world-of-assassination/1':'CABD',
  'universe-quake/2':'DBCA',
  'universe-rocky/1':'BCAD',
  'universe-stan-helsing/2':'BDAC',
  'universe-sword-art-online-gun-gale-online/2':'ACDC',
  'universe-the-collector/1':'DBAD',
  'universe-uzumaki/0':'CDBA',
  'universe-wakfu/0':'BACB',
  'universe-yu-gi-oh/0':'ADCB'
};
const cache=new WeakMap();
export function glassPieces(room){
  if(cache.has(room))return cache.get(room);
  const mark=courtGlass(room.world),pieces=cut(mark,room.post.index);
  const stops=workbenches(room),nearby=new Int8Array(room.map.length).fill(-1);
  // Three different orientations are guaranteed. A fourth impression
  // may repeat a side. There is no fixed final choice to memorise.
  const local=settings[getUniverseHubId(room.world)+'/'+room.post.index];
  const used=new Set();
  const panels=stops.map(({at,tile,item,direction},j)=>{
    nearby[at]=j;
    const take=(j+direction+room.post.index)%4;
    const tiles=pieces[j];
    const weight=tiles.reduce((v,n)=>v+n+1,0);
    const options=plates(tiles,tile+take);
    let face=(weight+Math.floor(tile/11)+at+take)%4;
    const turn=(tile+weight)%2?1:3;
    while(j<3&&used.has(face))face=(face+turn)%4;
    if(local)face='ABCD'.indexOf(local[j]);
    used.add(face);
    const sides=options.map((_,k)=>options[(k+4-face)%4]);
    return {item,tile,at,face,sides,pattern:options[0]};
  });
  const result={mark,panels,board:{map:room.map,start:room.start,steps:room.steps,nearby,stops:panels.map(s=>s.tile)}};
  cache.set(room,result);
  return result;
}

export function restoredGlass(room,lit){
  const {panels}=glassPieces(room);
  const rows=new Array(9).fill(0);
  for(let i=0;i<4;i++)if(lit&(1<<i)){
    for(let y=0;y<9;y++)rows[y]|=panels[i].pattern[y];
  }
  return rows;
}
