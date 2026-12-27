import { courtGlass } from './mosaicCourtGlass.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { ink,cream,mint,honey,mix,oval,rect,line,poly,halo } from './mosaicLaneStructure.js';
import { paintTram,carFrame,carPivot,partyColours } from './mosaicTramArt.js';
import { AIR,BLOOM,sceneEffects } from './sceneOptics.js';

const trim='#ffd697',copper='#ab6940';
export const stopCell=[144,128],stopPin=[64,98];

// Cast brass finials refer to the vehicles that run under them. They also
// distinguish stops in monochrome, before the service lantern is lit.
function finial(c,style,tone,metal) {
  switch(style){
    case 'skiff':
      poly(c,trim,[-15,-10],[-5,-6],[5,-6],[15,-10],[8,0],[-8,0]);
      poly(c,tone,[-8,-5],[-3,-14],[-1,-5]);
      poly(c,cream,[0,-17],[7,-6],[0,-5]);
      line(c,metal,2,[-8,-3],[0,-1],[8,-3]);break;
    case 'sedan':
      poly(c,metal,[-16,-3],[-8,-7],[0,-16],[8,-7],[16,-3],[10,0],[-10,0]);
      line(c,trim,2,[-16,-3],[-8,-7],[0,-16],[8,-7],[16,-3]);
      poly(c,tone,[0,-11],[4,-5],[0,-2],[-4,-5]);break;
    case 'seed':
      for(const flip of [-1,1]){
        c.save();c.scale(flip,1);
        poly(c,tone,[0,0],[1,-6],[11,-13],[9,-4],[6,-1]);
        line(c,cream,1,[1,-1],[8,-8]);c.restore();
      }
      oval(c,0,-12,3,5,trim);break;
    case 'wing':
      for(const flip of [-1,1])for(let i=0;i<3;i++)
        poly(c,i===0?cream:tone,[flip*2,-8+i*3],[flip*(20-i*4),-16+i*6],[flip*(11-i*3),-7+i*4],[flip*2,-5+i*3]);
      oval(c,0,-5,3,6,trim);break;
    case 'clock':
      oval(c,0,-6,9,9,metal);oval(c,0,-6,7,7,trim);oval(c,0,-6,5.5,5.5,ink);
      line(c,cream,1.5,[0,-10],[0,-6],[3,-4]);
      for(const x of [-11,11])oval(c,x,-4,1.5,3,tone);
      break;
    case 'spindle':
      for(const flip of [-1,1]){
        const u=(x,y)=>[flip*x,y];
        line(c,trim,2,u(0,0),u(9,-10),u(4,-14),u(-7,-3));
      }
      oval(c,0,-6,2,2,tone);break;
    case 'coil':
      for(const x of [-8,8]){
        oval(c,x,-7,4,8,trim);oval(c,x,-7,2,6,ink);
        for(let i=0;i<3;i++)line(c,tone,1.5,[x-4,-4-i*3],[x+4,-6-i*3]);
      }
      line(c,cream,2,[-5,-8],[0,-11],[0,-5],[5,-8]);break;
    case 'sled':
      for(const x of [-8,0,8]){
        poly(c,x?tone:cream,[x-5,-2],[x,x?-10:-17],[x+6,-2]);
        line(c,metal,1,[x-3,0],[x,-6],[x+2,0]);
      }
      break;
  }
}

// Draw at the physical stop origin. The compact platform is a ground decal
// and beacon, never an obstacle. One brass stud per recorded achievement.
export function paintStation(c,service,i) {
  const {plan,open,story,record,stops}=service;
  const [stone,base,light,trimLight]=plan.palette;
  const metal=mix(stone,ink,.5),body=mix(base,light,.34);
  const a=record.done&1?partyColours[0]:body,b=record.done&2?partyColours[1]:body;
  const tone=open?mix(trimLight,mint,.58):body;
  c.save();
  c.lineJoin='round';c.lineCap='round';
  oval(c,0,1,39,14,ink+'92');
  for(const [x,color] of [[37,b],[-37,a]]){
    const u=Math.sign(x);
    poly(c,metal,[0,15],[x,1],[x,-2],[0,-14]);
    line(c,color,2,[0,-14],[x,-1],[0,13]);
    for(let n=0;n<3;n++)line(c,color,1.5,[u*(7+n*6),8-n*2],[u*(11+n*6),8-n*2]);
  }
  poly(c,body,[0,-10],[29,-1],[0,10],[-29,-1]);
  poly(c,metal,[0,-8],[24,-1],[0,8],[-24,-1]);
  // Match the district's 9×9 stained glass. Each enamel cell is inlaid in
  // the platform plane so the stop, the court and the starting gate agree.
  const grid=courtGlass(plan.world),dark=mix(tone,metal,.3);
  for(let j=0;j<9;j++)for(let k=0;k<9;k++){
    if(!(grid[j]&(1<<(8-k))))continue;
    const dx=(k-j)*2.16,dy=(k+j-8)*.87-1;
    poly(c,k+j<7?trim:dark,[dx,dy-.89],[dx+2.18,dy],[dx,dy+.89],[dx-2.18,dy]);
  }
  oval(c,42,-5,12,4,ink+'a0');
  c.translate(42,-6);
  rect(c,-5,-34,10,34,ink);rect(c,-3,-35,6,34,copper);
  rect(c,-3,-28,2,25,trim);
  for(const y of [-27,-7,-4]){
    rect(c,-6,y,12,3,metal);rect(c,-5,y,9,1,trim);
  }
  const stamps=[record.observations?.length===3,record.hike?.best,record.traverse,record.back,service.optimal];
  for(let n=0;n<stamps.length;n++)oval(c,1,-10-n*3.4,1.45,1.5,stamps[n]?cream:metal);
  c.translate(0,-39);
  poly(c,ink,[-14,7],[-14,-10],[0,-16],[14,-10],[14,7],[0,14]);
  poly(c,open?trim:copper,[-12,6],[-12,-9],[0,-14],[12,-9],[12,6],[0,12]);
  poly(c,metal,[-10,5],[-10,-8],[0,-12],[10,-8],[10,5],[0,10]);
  c.translate(0,-13);finial(c,story.car,tone,body);c.translate(0,13);
  for(const flip of [-1,1]){
    const x=flip*14;
    line(c,trim,1,[0,-14],[x,-10],[x,-7]);
    rect(c,x-2,-7,4,7,ink);rect(c,x-1.5,-6,3,5,flip>0?b:a);
  }
  oval(c,0,8,3,2,ink);oval(c,0,8,2,1.5,open?mint:honey);
  c.fillStyle=open?cream:trim;c.font='bold 11px sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillText(stops[i].code,0,-1);
  c.restore();
}

const stock=new WeakMap();
function sprite(c,service,key,[width,height],[x,y],paint){
  let bank=stock.get(service);
  if(!bank){bank=new Map();stock.set(service,bank);}
  let frame=bank.get(key);
  if(!frame){
    frame=document.createElement('canvas');
    frame.width=2*width;frame.height=2*height;
    const g=frame.getContext('2d');
    g.scale(2,2);g.translate(x,y);
    paint(g);
    bank.set(key,frame);
  }
  c.drawImage(frame,-x,-y,width,height);
}

export function paintCityStops(c,service,ride,time=0,mask=sceneEffects()) {
  if(!service)return;
  service.stops.forEach((s,i)=>{
    const active=ride?.station.code===s.code;
    c.save();c.translate(s.x,s.y+FOOT);
    sprite(c,service,i,stopCell,stopPin,g=>paintStation(g,service,i));
    if(mask&BLOOM && service.open)halo(c,42,-37,active?26:14,mint,active?'b0':'60');
    if(active) {
      const wind=2*Math.sin(time*5);
      line(c,ink,7,[33,-84+wind],[42,-79+wind],[51,-84+wind]);
      line(c,cream,4,[33,-84+wind],[42,-79+wind],[51,-84+wind]);
    }
    c.restore();
  });
}

function trail(c,ride) {
  if(ride.wait||ride.stride<1)return;
  c.save();
  c.scale(ride.east?1:-1,ride.north?-1:1);
  for(let i=0;i<9;i++){
    const t=((ride.coast+i*17)%47)/47;
    const side=i%2?-1:1;
    const x=-28-30*t,y=.48*x+side*(4+t*7);
    c.globalAlpha=.74*(1-t);
    line(c,i%3?mint:honey,2,[x,y],[x-8*(1-t),y-2]);
  }
  c.restore();
}

export function paintCityCar(c,service,ride,player,still,mask=sceneEffects()){
  const x=player.x,y=player.y+FOOT;
  c.save();c.translate(x,y);
  const ahead=ride.east?1:-1;
  oval(c,0,2,40,12,ink+'a0');
  if(mask&AIR&&!still)trail(c,ride);
  if(mask&BLOOM)halo(c,ahead*34,ride.north?-22:0,32,honey,'b3');
  c.translate(0,still||ride.wait?0:.75*Math.sin(ride.coast/5));
  sprite(c,service,ride.heading,carFrame,carPivot,g=>paintTram(g,service.plan,ride.heading,[0]));
  c.restore();
  return [{x:x-56,y:y-92,width:112,height:110}];
}

export function paintShuttlePath(c,state,x,y,sx,sy){
  const ride=state.destination?.ride;
  if(!ride)return;
  const map=p=>[x+p.x*sx,y+p.y*sy];
  c.save();c.lineJoin='round';
  const points=[map(state.player),...(state.destinationRoute?.points||[]).map(map)];
  if(points.length>1){
    line(c,ink,3.8,...points);
    line(c,mint,1.8,...points);
  }
  const [u,v]=map(ride.station);
  oval(c,u,v,4,4,ink);oval(c,u,v,2.4,2.4,cream);
  c.restore();
}
