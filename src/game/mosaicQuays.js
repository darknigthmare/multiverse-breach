import { cream,mint,ink,honey,line,oval,poly,iso,solid,mix,rect,spire,lantern,halo } from './mosaicLaneStructure.js';
import { lanePoint } from './mosaicLaneProjection.js';
import { laneTile } from './mosaicLaneGrid.js';
import { originalHorizons } from './originalHorizons.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';

const street={room:-1};
const yards={
  dream:'oriel',ruins:'kiln',orbital:'array',forest:'garden',noir:'factory',lab:'array',
  neon:'factory',frost:'chalet',metro:'factory',stage:'canopy',arena:'kiln',garden:'garden',
  manor:'oriel',foundry:'factory',desert:'kiln',volcanic:'kiln',citadel:'oriel',village:'chalet',
  harbor:'dock',cavern:'kiln',meadow:'garden',highland:'chalet',island:'dock',shrine:'canopy'
};
const pier=(x,y)=>lanePoint(street,laneTile(x,y));

function harbour(c,plan,index,j) {
  const [stone,base,light,trim]=plan.palette;
  const n=plan.stamp>>>(index%17);
  const local=originalHorizons[plan.world]?.palette;
  const canvas=[cream,local?.[3]||mint,mix(light,cream,.49),local?.[4]||honey][index%4];
  const hull=mix(stone,light,.41);
  if(j===1 || j===3){
    // Winding drum and a stowed net between two active moorings.
    const tip=[24,-49-(n%4)*6];
    line(c,stone,6,[-9,-4],[-9,-44],tip);
    line(c,honey,2,[-10,-4],[-10,-45],tip);
    line(c,light,2,[-9,-25],tip);
    line(c,stone,1.2,tip,[24,-26]);
    for(const k of [-12,11]) {
      const row=iso(k,5,7);
      oval(c,...row,7,9,stone);oval(c,...row,5,7,trim);oval(c,...row,3,4,base);
    }
    for(let i=0;i<5;i++){
      line(c,cream,1,iso(-11+i*5,9,5),iso(-10+i*5,9,16));
    }
    solid(c,10,-16,12,12,12,13,cream,honey,hull);
    line(c,stone,1,[24,-29],[24,-13]);
    lantern(c,-9,-46,trim);
    return;
  }
  const mast=57+n%5*11;
  const bow=iso(30,-3,16);
  poly(c,hull,iso(-22,-7,11),iso(-14,12,1),iso(11,10,1),bow);
  poly(c,canvas,iso(-22,-7,11),iso(-14,12,10),iso(9,11,10),bow,iso(10,-11,11));
  line(c,honey,2,iso(-22,-7,11),iso(-14,12,7),iso(12,10,7),bow);
  for(const x of [-10,-2,6])oval(c,...iso(x,11,5),1.2,1.3,cream);
  line(c,stone,4,[0,-11],[0,-mast]);
  line(c,honey,1.4,[-1,-10],[-1,-mast]);
  line(c,trim,2,[-19,-mast+12],[19,-mast+19]);
  line(c,cream,1,[-24,-16],[0,-mast+9],bow);
  poly(c,canvas,[-3,-mast+12],[-19,-26],[-18,-20],[-3,-14]);
  poly(c,mix(canvas,base,.38),[3,-mast+21],[20,-26],[21,-16],[3,-12]);
  line(c,light,1.6,[-16,-24],[-3,-20]);
  line(c,light,1.6,[3,-19],[19,-22]);
  poly(c,honey,[0,-mast],[12,-mast+6],[0,-mast+9]);
  c.save();c.transform(.55,.18,0,.68,-9,-mast*.45);
  paintCourtGlass(c,plan.world,0,0,1.55,base,light);c.restore();
  lantern(c,...bow);
}

function house(c,plan,index,style) {
  const [stone,base,light,trim]=plan.palette;
  const n=plan.stamp>>>index%17;
  const h=30+(n%5)*8;
  const wall=mix(base,cream,.08+(n%7)*.024);
  const beam=mix(trim,base,.36),shade=mix(base,ink,.5);
  solid(c,-19,-22,38,44,h,2,light,wall,shade);
  for(let j=0;j<3;j++) {
    const x=-16+j*11;
    const accent=(n>>(j+2))&1?honey:trim;
    for(let k=0;k<Math.floor(h/21);k++){
      const left=iso(x,23,10+19*k);
      const right=iso(x+7,23,10+19*k);
      line(c,stone,10,left,right);line(c,accent,5,left,right);
      line(c,wall,1.5,iso(x+3,23,5+k*19),iso(x+3,23,16+k*19));
    }
  }
  for(const z of [1,h-2])solid(c,-21,-24,42,48,3,z,beam,stone,base);
  for(const y of [-16,-5,6,17]) {
    const height=11+(n%3)*3;
    line(c,stone,6,iso(20,y,9),iso(20,y,9+height));
    line(c,y===-5 || (index+y)%3?light:honey,2,iso(20,y,10),iso(20,y,8+height));
  }
  if(index%3) {
    for(let i=0;i<5;i++){
      const u=-20+i*8;
      poly(c,i%2?beam:cream,iso(u,22,22),iso(u+8,22,22),iso(u+8,32,16),iso(u,32,16));
    }
  }
  if(style==='factory'||style==='array') {
    for(let k=0;k<3;k++){
      const l=(n>>>k)%5*4+10;
      solid(c,-15+k*10,-12,8,18,l,h,beam,base,shade);
      rect(c,-7+10*k,-h-l+3+k*5,3,l-4,trim);
    }
    const [x,y]=iso(-13,10,h);
    line(c,stone,3,[x,y],[x,y-41]);
    if(style==='array'){
      poly(c,light,[x-13,y-48],[x+15,y-37],[x,y-31]);
      line(c,cream,1,[x-13,y-48],[x+15,y-37]);
    }
    halo(c,x,y-41,15,trim);oval(c,x,y-41,2,2,cream);
  } else if(style==='oriel'||style==='chalet') {
    spire(c,-23,-25,46,50,h,32,beam,base,stone);
    if(style==='oriel'){
      solid(c,-6,-6,12,12,22,h+21,cream,trim,shade);
      spire(c,-9,-9,18,18,h+43,18,cream,beam,stone);
    }else{
      line(c,cream,2,iso(0,0,h+32),iso(-23,25,h));
      line(c,trim,2,iso(0,0,h+32),iso(23,25,h));
    }
  } else if(style==='canopy') {
    for(const z of [h-2,h+14]){
      const w=z===h-2?31:21;
      spire(c,-w,-w,w*2,w*2,z,w,light,beam,shade);
      line(c,cream,2,iso(-w,w,z+7),iso(-w+9,w,z),iso(w,w,z),iso(w+3,w,z+7));
    }
  } else if(style==='garden') {
    for(let j=0;j<6;j++){
      const a=j*7+n%39;
      const [x,y]=iso(Math.sin(a)*16,Math.cos(a)*13,h+3+j*2);
      oval(c,x,y,14,10,mix(base,'#327969',.63));
      oval(c,x-2,y-4,10,7,mix(light,'#91bb62',.44));
      for(let k=0;k<3;k++)oval(c,x+(k-1)*7,y-k,2,2,k?honey:cream);
    }
  } else {
    for(let j=0;j<3;j++){
      const w=20-j*4;
      solid(c,-w,-w,w*2,w*2,9,h+j*9,beam,base,shade);
    }
    spire(c,-12,-12,24,24,h+27,15,cream,light,beam);
  }
}

// Quays extend *outside* the walkable 21×21 diamond. The three public
// entrances, both channel banks and every movement tile remain unchanged.
export function paintQuayRow(c,plan) {
  const style=yards[plan.biome];
  const [stone,base,light,trim]=plan.palette;
  for(const east of [false,true]){
    const count=3+((plan.stamp>>>(east?4:8))%3);
    for(let j=0;j<count;j++){
      const row=19-(count-1-j)*2;
      const [x,y]=east?pier(row,1):pier(1,row);
      c.save();c.translate(x+(east?1:-1)*57,y-29);
      if(!east)c.scale(-1,1);
      const index=row+(east?19:0);
      solid(c,-32,-30,64,48,42,-40,base,stone,mix(stone,ink,.5));
      line(c,trim,1,iso(-32,18,1),iso(32,18,1));
      for(const z of [-6,-19,-31])line(c,mix(trim,base,.22),1,iso(-32,18,z),iso(32,18,z));
      for(const k of [-22,0,22]) {
        const [u,v]=iso(k,18,-5);
        rect(c,u,v,3,29,mix(light,base,.63));
        rect(c,u-2,v,7,3,trim);
      }
      if(style==='dock'){
        harbour(c,plan,index,j);
      }else if(j===0 || j===count-1 || (index+plan.stamp)%3){
        c.scale(.81,.81);
        house(c,plan,index,style);
      }else{
        solid(c,-12,-12,24,24,12,0,trim,base,stone);
        rect(c,-2,-47,4,36,stone);lantern(c,0,-49);
      }
      c.restore();
    }
  }
}

const channels=new WeakMap();

// The water runs under the decks as well. If the bank moves over two rows
// at once the two channels meet at a single isometric vertex. A short grate
// joins the two faces without opening a new walkable tile on either side.
export function canalSections(plan) {
  if(channels.has(plan))return channels.get(plan);
  const channel=Array.from({length:21},(_,i)=>{
    const x=i+1,y=9+Number(plan.banks[Math.floor(i*plan.banks.length/21)]);
    return {x,y,tile:plan.street.tiles[laneTile(x,y)]};
  });
  const bends=[];
  for(let i=1;i<channel.length;i++){
    const a=channel[i-1],b=channel[i];
    if(a.y!==b.y)bends.push({a,b,jump:b.y-a.y});
    if(Math.abs(b.y-a.y)===2){a.shift=-6;b.shift=6;}
  }
  const course={channel,bends};
  channels.set(plan,course);
  return course;
}

const deckOpen=(tile,done)=>tile==='='||!!(Number(tile)&done);
function sluice(c,plan,s,{a,b,jump}) {
  const [stone,base,light,trim]=plan.palette;
  const horizontal=jump<0;
  const lava=plan.biome==='volcanic';
  const pool=lava?'#d44331':mix('#10366e',base,.35);
  const wave=lava?'#ffcd72':mix(trim,'#55e4ff',.6);
  // Rotate the same grate between N-S and E-W channels. Stay
  // inside the tile corners so no bridge light or passenger mark is lost.
  const [u,v]=pier(a.x,10);
  c.save();
  c.translate(u,v+13);
  if(horizontal)c.scale(2,1);
  else c.transform(0,1,-2,0,0,0);
  const crossed=deckOpen(a.tile,s.done)||deckOpen(b.tile,s.done);
  rect(c,-9,-6,18,14,ink);
  rect(c,-9,-5,18,10,crossed?mix(base,stone,.45):pool);
  if(!crossed){
    for(const dy of [-3,1,3])rect(c,-9,dy,18,1,dy===1?wave:wave+'77');
  }
  for(let k=-8;k<9;k+=2){
    rect(c,k-.65,-5,1.3,11,ink);
    rect(c,k-.66,-5,.62,10,mix(light,stone,.51));
    rect(c,k-.66,-5,.62,3,mix(light,cream,.28));
  }
  for(const dy of [-6,5]){
    rect(c,-10,dy-1,20,3,stone);
    rect(c,-9.6,dy-1,19.2,1.1,mix(trim,honey,.31));
    for(const side of [-1,1])rect(c,side*8.6-.6,dy-.9,1.2,1.4,cream);
  }
  c.restore();
}

function trimCanal(c,plan,s) {
  const [stone,base,,trim]=plan.palette;
  const {channel,bends}=canalSections(plan);
  for(const {a,b,jump} of bends){
    // Close the vertical sides of each step. A raised bridge still has an
    // open path across the water, with a narrow border along its side.
    for(const {x,y} of [a,b]){
      const near=x===a.x;
      const side=near?13:-13;
      const start=(near?jump:-jump)>0?-13:39;
      const end=start+(near?jump:-jump)*26;
      c.save();c.translate(...pier(x,y));
      line(c,stone,5,iso(side,start,-3),iso(side,end,-3));
      line(c,mix(trim,stone,.42),2,iso(side,start),iso(side,end));
      c.restore();
    }
  }
  const posts=[];
  for(const {x,y,tile,shift=0} of channel) {
    if(deckOpen(tile,s.done))continue;
    for(const edge of [0,1]) {
      const [u,v]=pier(x,y+edge);
      c.save();c.translate(u,v);
      const curb=edge?13:-13;
      line(c,stone,5,iso(-13,curb,-3),iso(13,curb,-3));
      line(c,mix(trim,stone,.42),2,iso(-13,curb,0),iso(13,curb,0));
      if((x+plan.stamp+edge)%2===0){
        const off=y===11-2*edge?shift:0;
        posts.push({u,v,curb,off,edge,burn:(x+edge*2)%5===0});
      }
      c.restore();
    }
  }
  for(const bend of bends)if(Math.abs(bend.jump)===2)sluice(c,plan,s,bend);
  for(const {u,v,curb,off,edge,burn} of posts){
    c.save();c.translate(u,v);
    solid(c,off-2,curb-2,4,4,9,-3,honey,base,stone);
    if(burn)lantern(c,...iso(off,curb,12),edge?mint:honey);
    c.restore();
  }
}

// Inlaid stone and drain covers identify the public routes. Keep all
// decoration flat except for the low curb on the edge of the water.
export function paintStreetStone(c,plan,s) {
  const [stone,base,light,trim]=plan.palette;
  trimCanal(c,plan,s);
  for(let y=1;y<=21;y++) for(let x=1;x<=21;x++){
    const at=laneTile(x,y);
    if(plan.street.tiles[at]!=='.' || plan.street.doors.includes(at))continue;
    const road=x===11 || x===2 || x===20 || y===7 || y===20 || plan.works.includes(x);
    c.save();c.translate(...pier(x,y));
    const n=(plan.stamp^at*74539)>>>0;
    if(road) {
      for(const k of [-8,0,8]){
        const col=mix(base,n>>>(k+8)&1?light:stone,.09);
        const dir=y===20||y===7;
        c.save();if(dir)c.scale(-1,1);
        line(c,col,3,iso(k,-11),iso(k,11));
        line(c,stone+'55',1,iso(k+3,-11),iso(k+3,11));
        c.restore();
      }
    } else if(n%7===0) {
      for(const k of [-6,-2,2,6]){
        line(c,stone,1.9,iso(-6,k),iso(6,k));
        line(c,mix(trim,base,.44),.6,iso(-6,k+1.5),iso(6,k+1.5));
      }
    } else if(n%4===0) {
      for(const k of [-11,11])for(const v of [-10,10])oval(c,...iso(k,v),1.2,.7,mix(light,stone,.5));
    }
    if(x===11 && [4,15,21].includes(y)) {
      c.transform(1,.5,-1,.5,0,0);
      c.globalAlpha=.72;
      paintCourtGlass(c,plan.world,0,0,2.1,trim,cream);
    }
    c.restore();
  }
}
