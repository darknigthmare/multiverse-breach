import { ink,ice,mint,paper,sun,plum,tag,group,rect,trail,polygon,spot,label,pin } from './registerInk.js';

const offsets={U:-11,R:1,D:11,L:-1};
const clampStep=(n,size)=>Math.max(0,Math.min(size,Math.trunc(n)||0));

export function roomFrame(room,step){
  return floorFrame(room,room.start,3,step);
}

export function floorFrame(room,start,total,step){
  const n=clampStep(step,room.walk.length);
  const past=[start];
  let at=start,lit=0,count=0;
  for(let i=0;i<n;i++){
    const key=room.walk[i];
    if(offsets[key]){
      at+=offsets[key];
      past.push(at);
    }else{
      const k=room.calls[count++][1];
      if(k<total)lit|=1<<k;
    }
  }
  const route=[at];
  for(let i=n;offsets[room.walk[i]];i++)route.push(route.at(-1)+offsets[room.walk[i]]);
  return {at,lit,n,route,past,count,done:count===total+1,next:room.walk[n]||'',target:room.calls[count]?.[1]??total};
}

const compass=n=>[n&3,(n>>2)&3,(n>>4)&3];

export function dialFrame(room,step){
  const n=clampStep(step,room.dials.length);
  const key=room.dials[n]||'',shaft='abc'.indexOf(key.toLowerCase());
  const sign=key===key.toLowerCase()?1:-1;
  return {n,key,shaft,current:compass(room.poses[n]),goal:compass(room.poses.at(-1)),
    changes:shaft===-1?[0,0,0]:room.gears[shaft].map(t=>t*sign)};
}

// Brass line drawings on the centre of each machine. Only the local
// instruments are pictured. The building is identified in the legend.
const drawings={
  a:'M-24 26H24M-17 26L0 -16L17 26M-9 10H9M0 -16V-29M-14 -27Q-29 -14 -14 -2M14 -27Q29 -14 14 -2M-22 -35Q-47 -14 -22 5M22 -35Q47 -14 22 5',
  g:'M-32 19V-23H32V19M-20 1H20M-21 -10V12M21 -10V12M-12 -8V9M-4 -8V9M4 -8V9M12 -8V9M3 9V22Q15 20 12 30Q4 38 -2 29',
  v:'M-31 16V-28H31V16M-24 -20H24V2H-24ZM0 2V-12M-33 23Q-23 13 -13 23T7 23T27 23M-33 33Q-23 23 -13 33T7 33T27 33',
  h:'M-33 29H33M-25 21C-31 -5 -12 -3 -12 -24L-1 -5Q8 -16 7 -33Q37 -5 25 21ZM-6 21L3 1L11 21',
  p:'M-31 27H31M-25 26V-22H25V26M0 -31V2M-14 -31H14M-14 3H14M-15 17H15',
  r:'M0 -30A30 30 0 1 1 -1 -30ZM0 -24V-19M0 24V19M-24 0H-19M24 0H19M0 -14V0L12 12',
  b:'M-30 18Q-19 9 -20 -6Q-20 -26 0 -26T20 -6Q19 9 30 18ZM-7 26Q0 34 7 26M0 -26V-33M-30 -17L-34 -8M30 -17L34 -8',
  m:'M-22 26H22M0 13V26M-27 -12L-14 -26H14L27 -12L15 12H-15ZM-11 -7L0 -16M1 -4L10 -12',
  f:'M0 31V-16M0 1Q-22 0 -28 -23Q-7 -26 0 1M0 12Q8 -13 30 -9Q25 12 0 12M-13 30H13M0 -14L10 -30',
  l:'M0 27Q-9 17 -31 17V-22Q-8 -22 0 -13Q8 -22 31 -22V17Q9 17 0 27V-13M-23 -10L-9 -6M-23 0L-9 4M23 -10L9 -6M23 0L9 4'
};

export const cellPos=i=>[60+52*(i%11),60+52*Math.floor(i/11)];
const dotLine=tiles=>'M'+tiles.map(tile=>cellPos(tile).join(' ')).join('L');

function roomFloor(room){
  let slabs='',water='',objects='',mark='';
  for(const [i,tile] of Array.from(room.grid).entries()){
    const [x,y]=cellPos(i);
    if(tile==='#'){
      slabs+=rect(x-26,y-26,52,52,'#172a39');
      continue;
    }
    const raised=tile==='+';
    slabs+=rect(x-25,y-25,50,50,raised?'#597a82':tile==='~'?'#104460':'#29485e',2);
    if(raised)for(const d of [-11,0,11])slabs+=trail('M'+(x-12)+' '+(y+d)+'h24','#9fc6ca',3);
    if(tile==='~'){
      for(const d of [-7,6])water+=trail('M'+(x-18)+' '+(y+d)+'q4-6 9 0t9 0t9 0t9 0',ice,2);
    }
    if(tile==='o')objects+=spot(x,y,18,ink)+spot(x,y,14,'#ab9777')+spot(x-3,y-3,8,'#d7c299');
    if(tile==='c'||tile==='k')objects+=rect(x-18,y-19,36,38,ink,4)+rect(x-14,y-14,28,28,'#926745',2)+
      trail('M'+(x-10)+' '+(y-5)+'h20m-20 10h20',sun,2);
    if(tile==='p')objects+=spot(x,y,17,ink)+polygon([[x-12,y],[x,y-15],[x+12,y],[x,y+15]],mint);
    if(tile==='@')mark+=polygon([[x-24,y],[x,y-24],[x+24,y],[x,y+24]],ice)+spot(x,y,13,ink);
  }
  return group('dalles',slabs)+group('bassins',water)+group('mobilier',objects)+group('entree',mark);
}

function dialPlate(dial,i){
  const x=755,y=322+i*105,rotate=(content,n)=>tag('g',{transform:'rotate('+(n*90)+' '+x+' '+y+')'},content);
  const bearing=dial.current[i],wanted=dial.goal[i],selected=dial.shaft===i;
  const tone=bearing===wanted?mint:ice;
  let front=label(671,y+9,24,['I','II','III'][i],selected?sun:paper)+
    spot(x,y,46,selected?sun:'#68828f')+spot(x,y,42,ink);
  for(let n=0;n<4;n++)front+=rotate(trail('M'+x+' '+(y-37)+'v6','#afc6c7',3),n);
  front+=rotate(polygon([[x-9,y-45],[x+9,y-45],[x,y-30]],sun),wanted);
  front+=rotate(polygon([[x-6,y+11],[x,y-31],[x+6,y+11]],tone),bearing);
  front+=spot(x,y,7,tone)+spot(x,y,3,ink);
  const shift=dial.changes[i];
  front+=label(866,y+9,27,shift===0?'·':(shift>0?'+':'−')+Math.abs(shift),shift>0?sun:shift<0?plum:paper);
  return group('axe-'+(i+1),front);
}

function glassDetail(row){
  let panes=rect(678,49,202,202,'#102435',8);
  const hue=row.palette;
  for(let v=0;v<9;v++)for(let u=0;u<9;u++){
    const on=row.glass[v]>>(8-u)&1;
    const x=688+u*20.5,y=59+v*20.5;
    panes+=rect(x,y,18,18,on?hue[3]:'#213e51',3);
    if(on)panes+=polygon([[x+2,y+2],[x+16,y+2],[x+2,y+16]],u+v<8?paper:hue[4]);
  }
  return group('vitrail',panes);
}

export function workshopFloor(room,s,signs,key,home){
  const roomPlate=rect(26,26,588,588,'#68838b',9)+rect(29,29,582,582,ink,8)+
    rect(628,26,302,588,'#3c5a6d',9)+rect(631,29,296,582,'#162f3d',8);
  const instrument=rect(195,195,250,146,'#8c764b',6)+rect(199,199,242,138,ink,5)+
    spot(320,262,52,'#30445a')+spot(320,262,48,'#14283a')+
    tag('g',{transform:'translate(320 262)'},trail(drawings[room.code],sun,4))+
    trail('M215 263H251M389 263H425M218 326H422',sun,3);
  let paths='';
  if(s.past.length>1)paths+=trail(dotLine(s.past),ice,6,'3 11');
  if(s.route.length>1)paths+=trail(dotLine(s.route),ink,12)+trail(dotLine(s.route),sun,6);
  if(home){
    const [x,y]=cellPos(room.start);
    signs+=trail('M'+x+' '+(y-25)+'l25 25 -25 25 -25 -25Z',plum,4);
  }
  const [x,y]=cellPos(s.at);
  const arrow='URDL'.indexOf(s.next);
  const player=spot(x,y,19,ink)+spot(x,y,15,s.done?mint:paper)+
    (arrow<0?label(x,y+7,20,s.done?'★':'E',ink):
      tag('g',{transform:'translate('+x+' '+y+') rotate('+(90*arrow)+')'},
        polygon([[0,-12],[10,9],[0,5],[-10,9]],ink)));
  return group('cadre',roomPlate)+roomFloor(room)+group('instrument',instrument)+
    group('parcours',paths)+group(key,signs)+group('visiteur',player);
}

export function roomDiagram(row,room,focus,step,setting){
  const s=roomFrame(room,step),dial=dialFrame(room,setting);
  const next=room.calls[s.count]?.[1];
  let signs='';
  for(const [i,tile] of room.stops.entries()){
    const [x,y]=cellPos(tile);
    const color=s.lit>>i&1?mint:i===next?sun:paper;
    if(focus===i)signs+=rect(x-25,y-25,50,50,plum,8);
    signs+=pin(x,y,i+1,color,18);
  }
  const dials=group('molettes',[0,1,2].map(i=>dialPlate(dial,i)).join(''));
  return group('atelier-'+room.lot,workshopFloor(room,s,signs,'vitrines',focus===3)+glassDetail(row)+dials);
}
