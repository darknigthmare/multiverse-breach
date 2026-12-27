import { laneFloor,laneWidth,laneTile,laneX,laneY,laneWalkable,laneReady } from './mosaicLanes.js';
import { paintDistrictSky } from './districtSkyline.js';
import { districtSiteFor } from './districtRpgSites.js';
import { walkerPose } from './crossingWalker.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';
import {
  cream,honey,ink,mint,paintLaneBuilding,gradient,rect,iso,solid,mix,line,poly,oval,halo,lantern,spire
} from './mosaicLaneBuildings.js';

import { paintQuayRow,paintStreetStone } from './mosaicQuays.js';
import { lanePoint,wide,laneSize } from './mosaicLaneProjection.js';
export { lanePoint,laneSize,lanePick } from './mosaicLaneProjection.js';

function within(c,xy,draw) {
  c.save();c.translate(...xy);draw();c.restore();
}
const diamond = (c,w,color) => poly(c,color,[0,-w/2],[w,0],[0,w/2],[-w,0]);
function trace(c,w,color,width) {
  line(c,color,width,[0,-w/2],[w,0],[0,w/2],[-w,0],[0,-w/2]);
}
export function paintLaneSky(c,plan,s) {
  const [stone,base,,trim]=plan.palette;
  c.fillStyle=gradient(c,0,792,mix(stone,trim,.4),ink);c.fillRect(0,0,...laneSize);
  if(s.room<0) {
    c.save();c.scale(1200/432,2.4);
    paintDistrictSky(c,districtSiteFor(plan.world));
    c.restore();
    rect(c,0,82,1200,266,gradient(c,82,348,stone+'00',stone));
    rect(c,0,346,1200,446,gradient(c,346,792,stone,mix(stone,ink,.75)));
    halo(c,610,216,410,trim,'33');
    // Distant fragments of the same neighbourhood behind the foreground pier.
    for(let i=0;i<32;i++) {
      const x=(plan.stamp%37+i*139)%1270-35;
      const y=250+(i*241)%287;
      const sea=['harbor','island'].includes(plan.biome);
      const wood=['village','shrine','meadow','garden','forest','highland','frost'].includes(plan.biome);
      c.save();c.translate(x,y);c.globalAlpha=.6;
      if(sea) {
        if(i%4===0) {
          line(c,ink,3,[0,0],[0,-43]);
          poly(c,trim,[-2,-40],[-2,-7],[-24,-7]);
          poly(c,mix(cream,base,.4),[3,-37],[3,-7],[19,-7]);
          poly(c,ink,[-28,-5],[29,-5],[18,3],[-18,3]);
          line(c,trim,1,[-18,5],[19,5]);
          rect(c,-38,9,65,2,base);
          rect(c,-27,14,59,1,base);
        }
      } else if(wood) {
        for(let j=0;j<3;j++)spire(c,-30,-24,52,48,j*17,54,mix(base,trim,.27),base,stone);
      } else {
        const h=32+(17*i)%84;
        solid(c,-26,-20,52,40,h,-82,base,stone,mix(ink,stone,.34));
        for(let j=0;j<8;j++)rect(c,-31+j%4*11,92-h+Math.floor(j/4)*9+j%4*5.5,5,4,trim);
      }
      c.restore();
    }
  } else {
    halo(c,600,310,540,trim,'44');
    c.save();c.translate(600,294);c.globalAlpha=.09;
    paintCourtGlass(c,plan.world,0,0,62,trim,cream);
    c.restore();
  }
  rect(c,0,370,1200,422,gradient(c,370,792,ink+'00',ink));
  for(let i=0;i<103;i++){
    const x=(137*i+plan.stamp%123)%1200, y=302+(i*47)%490;
    rect(c,x,y,3+i%28,1.5,i%3?trim+'44':cream+'5c');
  }
  oval(c,600,570,510,190,ink+'80');
  if(s.room<0)paintQuayRow(c,plan);
}

function deckTile(c,plan,s,at,tile) {
  const [stone,base,light,trim]=plan.palette;
  const n=((plan.stamp ^ (at*1069))>>>0)%179;
  const street=s.room<0, b=street?base:mix(base,'#895741',.56);
  const w=wide(s),u=w/2,x=laneX(at),y=laneY(at);
  if (tile==='~' || tile==='1' || tile==='2' || tile==='=') {
    const lava=plan.biome==='volcanic';
    const water=lava?'#d44331':mix('#10366e',base,.35);
    const surf=lava?'#ffcd72':mix(trim,'#55e4ff',.6);
    c.save();c.translate(0,6);
    diamond(c,w+1,mix(water,ink,(n%9)*.026));
    for(let j=0;j<3;j++) {
      const t=(n+j*7)%14;
      rect(c,-10+t*.86,-6+j*5,2+t,1.6,surf+(j?'81':'33'));
    }
    c.restore();
    if(laneWalkable(tile,s.done)){
      const color=tile==='='?'#b37e59':tile==='1'?trim:honey;
      solid(c,-u,-u,w,w,9,-9,stone,ink,stone);
      for(let j=0;j<4;j++)solid(c,-u,-u+j*w/4,w,w/4-1,2,-1,
        mix(color,ink,.1+(j%2)*.12),stone,ink);
      diamond(c,5,cream);
    } else if(tile!=='~') {
      diamond(c,8,ink);diamond(c,5,tile==='1'?trim:honey);
    }
    return;
  }
  const last=street?21:16;
  const edge=x===last || y===last;
  const flat=mix(b,stone,.17+(n%15)/150);
  if(edge){
    solid(c,-u,-u,w+.3,w+.3,36,-36,flat,stone,mix(stone,ink,.64));
    for(const z of [-29,-6])solid(c,-u,-u,w+.5,w+.5,2,z,flat,base,base);
    if(street) {
      for(const east of [false,true])if(east?x===last:y===last){
        c.save();if(east)c.scale(-1,1);
        for(let band=0;band<3;band++) {
          const h=7+band*8;
          const material=mix(stone,base,(n%5)*.064+(east?.12:.03));
          poly(c,material,iso(-u,u,-h),iso(u,u,-h),iso(u,u,-h-7),iso(-u,u,-h-7));
          const joint=(band%2?7:-6);
          line(c,ink,1,iso(joint,u,-h),iso(joint,u,-h-7));
        }
        line(c,mix(light,base,.4),2,iso(-u,u,-2),iso(u,u,-2));
        if((x+y)%3===1){
          oval(c,-u,u/2+17,6.5,7,ink);
          oval(c,-u,u/2+17,5,5.5,trim);
          oval(c,-u,u/2+17,3.2,3.6,light);
          line(c,stone,1.3,[-u-6,u/2+14],[-u+6,u/2+20]);
        }
        c.restore();
      }
    }else if((x+y)%3===1)oval(c,x===last?u:-u,u/2+17,3.8,4,trim);
  }
  diamond(c,w+.7,stone);
  diamond(c,w-.9,flat);
  line(c,mix(b,trim,.18),1,[-w+2,0],[0,-u+1],[w-2,0]);
  if(street && (y===8 || y===13 || x===11 && y>16)){
    for(const v of [-10,10])line(c,mix(base,cream,.32),1.2,iso(-13,v),iso(13,v));
    if((x+y)%2===0)diamond(c,3,cream);
  } else if(!street && (x===6 || y===6 || x===16 || y===16 || x===11)) {
    trace(c,w-6,mix(flat,honey,.56),1.7);
    diamond(c,6,honey);
  } else if(tile==='g' || n%5===1) {
    for(let j=0;j<4;j++) rect(c,(n*7+j*3)%25-12,(n+j*7)%11-5,4,j%2+1,mix(b,light,.6));
  }
  if(tile==='#' || tile==='s')diamond(c,w-1,ink+'aa');
}

// Each layer can be exported on a blank RGBA canvas. Animation never redraws
// the static tiles, full-size windows or the sky while the character walks.
export function paintLaneFloor(c,plan,s,sky=true) {
  if(sky)paintLaneSky(c,plan,s);
  const floor=laneFloor(plan,s);
  for(let y=floor.lo;y<=floor.hi;y++)for(let x=floor.lo;x<=floor.hi;x++){
    const at=laneTile(x,y);
    within(c,lanePoint(s,at),()=>deckTile(c,plan,s,at,floor.tiles[at]));
  }
  if(s.room<0)paintStreetStone(c,plan,s);
}

function tree(c,plan,at) {
  const [stone,base,leaf,trim]=plan.palette;
  const n=(plan.stamp+at*37)%9;
  const pale=plan.biome==='frost' ? '#eaffff':plan.biome==='shrine' ? '#ffb9cf' : '#cce880';
  const green=plan.biome==='shrine'?'#ad4772':mix(leaf,'#206052',.42);
  oval(c,7,5,27,10,ink+'66');
  solid(c,-11,-11,22,22,8,0,base,stone,ink);
  if (['harbor','island'].includes(plan.biome)){
    if(n%3===0) {
      line(c,stone,4,[0,-6],[0,-30]);lantern(c,0,-29);
    }else{
      const h=32+3*n;
      line(c,'#733d38',6,[0,-6],[1,-19],[-6,-h]);
      line(c,'#ce9764',2,[-2,-6],[-1,-19],[-8,-h]);
      for(let j=0;j<7;j++){
        const a=j*6.28/7;
        const u=Math.cos(a)*25, v=Math.sin(a)*15;
        const p=[-6+u,-h+v+8];
        poly(c,j%2?'#288777':mix('#4eb388',pale,.35),[-6,-h],[-8+u*.36,-h+v*.45-8],p,[-2+u*.49,-h+v*.43]);
        line(c,'#78bb86',1,[-6,-h],[-6+u*.63,-h+v*.5],p);
      }
    }
  } else if (['noir','lab','metro','orbital','neon','foundry','arena','stage'].includes(plan.biome)) {
    for (let j=0;j<3;j++) {
      const ht=10+((j+n)*7)%22;
      solid(c,-7+6*j,-7,4,12,ht,8,cream,base,stone);
      rect(c,-8+j*6,-ht-8,3,ht-1,trim);
    }
    if(n%2)lantern(c,0,-38,trim);
  } else if (['volcanic','cavern','desert','ruins'].includes(plan.biome)) {
    for(let j=0;j<3;j++)spire(c,-10+j*6,-6,9,10,8,9+(j*n)%15,trim,leaf,stone);
  } else {
    line(c,stone,6,[0,-4],[2,-32]);
    if (['highland','frost','forest'].includes(plan.biome)) {
      for(let j=0;j<3;j++){
        const w=17-j*3;
        spire(c,-w,-w,w*2,w*2,16+j*11,24,pale,mix(green,pale,.28),green);
      }
    } else {
      for(const [x,y,w] of [[-8,-23,14],[10,-28,13],[0,-37,17]]) {
        oval(c,x,y-n,w,w*.8,green);
        oval(c,x-3,y-5-n,w*.78,w*.63,mix(green,pale,.45));
        for(let j=0;j<5;j++)rect(c,x-9+j*2,y-9-n+(j*n)%7,3,3,pale);
      }
    }
  }
}

function shelf(c,plan,s,at) {
  const [stone,base,light,trim]=plan.palette;
  const k=plan.rooms[s.room].style;
  const flora='gjv'.includes(k);
  oval(c,8,6,36,13,ink+'70');
  solid(c,-15,-15,30,30,18,0,base,stone,ink);
  solid(c,-16,-16,32,32,4,18,light,base,stone);
  if(flora) {
    for(let i=-1;i<=1;i++) spire(c,-5+i*8,-5,9,11,22,16+i*7,cream,trim,base);
  } else if('hinqxf'.includes(k)) {
    solid(c,-13,-10,26,20,19,22,stone,ink,base);
    for(let j=0;j<4;j++)rect(c,-10+j*5,-38+j*2,3,7,trim);
    rect(c,-7,-13,15,2,honey);
  } else {
    for(let i=0;i<3;i++)solid(c,-10+i*7,-8,6,15,8+(i+at)%8,22,cream,i===1?trim:honey,stone);
  }
}

function roomWall(c,plan,s) {
  const [stone,base,,trim]=plan.palette;
  const type=plan.rooms[s.room].style;
  const {world}=plan;
  for(const side of [1,-1]) {
    c.save();c.translate(600,195);c.scale(side,1);c.transform(1,.5,0,1,0,0);
    rect(c,0,-134,253,134,gradient(c,-134,0,stone,mix(base,ink,.55)));
    const scenery='cgdojlpr'.includes(type);
    for(let i=0;i<4;i++) {
      const x=i*63;
      rect(c,x+2,-131,59,109,ink);
      rect(c,x+6,-127,51,98,base);
      rect(c,x+10,-123,43,91,gradient(c,-123,-32,trim,stone));
      if (scenery) {
        for(let j=0;j<3;j++) rect(c,x+18+j*10,-123,2,91,stone);
        rect(c,x+10,-86,43,3,stone);
      } else {
        for(let j=0;j<6;j++){
          rect(c,x+10,-118+j*14,43,10,ink);
          for(let k=0;k<6;k++)rect(c,x+12+6*k,-116+j*14,4,6,(k+i+j)%3===1?trim:base);
        }
      }
      if(i===1 || i===3) {
        rect(c,x+12,-108,39,47,stone);
        paintCourtGlass(c,world,x+29,-87,4,trim,cream);
      }
      rect(c,x,-133,5,133,mix(base,cream,.4));
      rect(c,x,-21,63,4,trim);
      lantern(c,x,-42);
    }
    rect(c,0,-138,253,5,trim);
    c.restore();
  }
}

function cart(c,plan,side) {
  const [stone,base,,trim]=plan.palette;
  const accent=side===1?trim:honey;
  oval(c,5,8,36,13,ink+'65');
  solid(c,-20,-11,40,22,18,0,accent,base,stone);
  for(const x of [-18,18]){
    line(c,stone,4,iso(x,-8,18),iso(x,-8,45));
    const [u,v]=iso(x,12,4);oval(c,u,v,6,6,ink);oval(c,u,v,3,3,accent);
  }
  for(let i=0;i<6;i++) {
    const x=-24+i*8;
    poly(c,i%2?accent:cream,iso(x,-14,48),iso(x+8,-14,48),iso(x+8,15,37),iso(x,15,37));
    for(let j=0;j<2;j++) {
      const [u,v]=iso(x+6,3+j*5,21);
      oval(c,u,v,4,3,j?trim:honey);
    }
  }
}

export function paintLaneArchitecture(c,plan,s) {
  const floor=laneFloor(plan,s);
  const [stone,base,,trim]=plan.palette;
  c.lineJoin='round';
  if(s.room<0) {
    const sorted=[...plan.buildings,...floor.props.map(at=>({at,plant:true}))].sort((a,b)=>{
      const depth=obj=>laneX(obj.at)+laneY(obj.at)-(obj.plant?0:1);
      return depth(a)-depth(b);
    });
    for(const b of sorted) {
      if(b.plant) {
        within(c,lanePoint(s,b.at),()=>tree(c,plan,b.at));
        continue;
      }
      const xy=lanePoint(s,b.at);
      within(c,xy,()=>{
        poly(c,ink+'6a',[-42,-37],[127,-18],[142,5],[88,29],[33,10]);
        halo(c,18,-32,122,trim,'4a');
        paintLaneBuilding(c,plan,b);
      });
    }

    for(const [i,x] of plan.works.entries()){
      const bit=1<<i, active=s.done&bit;
      for(const y of [8,13]) {
        const [u,v]=lanePoint(s,laneTile(x,y));
        within(c,[u+17,v],()=>{
          line(c,stone,4,[0,0],[0,-30]);
          if(active)lantern(c,0,-33,i===0?mint:honey);
          else {
            rect(c,-6,-37,12,15,stone);rect(c,-4,-34,8,8,base);
            line(c,i===0?mint:honey,2,[-4,-26],[4,-34]);
          }
        });
      }
      if(active) {
        const xy=lanePoint(s,laneTile(i===0?3:18,20));
        within(c,xy,()=>cart(c,plan,bit));
      }
    }
    // A band of suspended lights connects the three wards when both
    // crossings are open. Its shadow always stays on the static layer.
    if(s.done===3) {
      for(let j=0;j<2;j++) {
        const a=lanePoint(s,plan.buildings[j].at),b=lanePoint(s,plan.buildings[2].at);
        const point=t=>[a[0]*(1-t)+b[0]*t+15,a[1]*(1-t)+b[1]*t-82+45*Math.sin(Math.PI*t)];
        line(c,stone,2,...Array.from({length:25},(_,k)=>point(k/24)));
        for(let i=1;i<=7;i++)lantern(c,...point(i/8),i%2?honey:mint);
      }
    }
  } else {
    roomWall(c,plan,s);
    for(const p of floor.props)within(c,lanePoint(s,p),()=>shelf(c,plan,s,p));
    if(s.room===1)within(c,lanePoint(s,floor.socket),()=>{
      diamond(c,39,ink);trace(c,35,mint,4);trace(c,17,mint,2);
    });
    if(s.room===2) {
      within(c,lanePoint(s,floor.dais),()=>{
        for(const [w,color] of [[60,ink],[54,honey],[48,stone],[42,base]])diamond(c,w,color);
        c.save();c.transform(1,.5,-1,.5,0,0);
        paintCourtGlass(c,plan.world,0,0,4,honey,cream);c.restore();
      });
    }
  }
}

function seal(c,x,y,letter,color,size=15) {
  c.save();
  c.translate(x,y);
  c.font='800 '+(size+3)+'px system-ui, sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  halo(c,0,2,size*1.9,color,'65');
  oval(c,0,0,size+3,size+3,ink);
  oval(c,0,0,size+1,size+1,color);
  oval(c,0,0,size-1,size-1,ink);
  c.fillStyle=color;c.fillText(letter,0,0);c.restore();
}
export function paintLaneActors(c,plan,s,goal,outfit,previous,mixIn,time) {
  const [stone,base,,trim]=plan.palette,street=s.room<0;
  const target=lanePoint(s,goal.at);
  const here=lanePoint(s,s.at), from=lanePoint(s,previous??s.at);
  const position=here.map((v,i)=>from[i]*(1-mixIn)+v*mixIn);
  const tick=time/1000,bob=3*Math.sin(tick*3.2);
  if(street) {
    for(const b of plan.buildings) {
      const [x,y]=lanePoint(s,b.at);
      const solved=[s.chimes===3,s.crate===plan.rooms[1].socket,s.done===3][b.k];
      const color=solved?mint:b.at===goal.at?honey:cream;
      seal(c,x+14,y-54,solved?'✓':'ABC'[b.k],color,17);
      if(b.style==='f')for(let j=0;j<5;j++) {
        const f=(j/5+tick*.24)%1;
        oval(c,x+36+f*35,y-172-f*39,3+f*9,3+f*7,'rgba(235,249,254,'+(.35*(1-f))+')');
      }
    }
    for(let i=0;i<20;i++) {
      const x=1+i,p=laneTile(x,9);
      let offset=p;
      while(offset<p+92 && plan.street.tiles[offset]==='.')offset+=23;
      if(laneWalkable(plan.street.tiles[offset],s.done))continue;
      const [hx,hy]=lanePoint(s,offset);
      rect(c,hx-5+Math.sin(tick*1.7+x)*7,hy+3,8,1.5,cream+'aa');
    }
    for(const [i,x] of plan.works.entries()) {
      if(s.done&(1<<i)) {
        const [u,v]=lanePoint(s,laneTile(x,13));
        const l=Math.sin(tick*.85)*14;
        within(c,[u-28+l,v+6+l/2],()=>{
          oval(c,0,0,11,5,ink+'88');
          c.scale(.55,.55);c.translate(0,-23);
          paintScout(c,{coat:i===0?trim:honey,stitch:cream,shade:stone,scarf:i===0?honey:mint});
        });
      }
    }
  } else if(s.room===0){
    plan.rooms[0].chimes.forEach((at,index)=>{
      const [x,y]=lanePoint(s,at);
      const lit=plan.order.slice(0,s.chimes).includes(String(index+1));
      within(c,[x,y],()=>{
        const color=lit?mint:cream;
        solid(c,-14,-14,28,28,14,0,base,stone,ink);
        solid(c,-15,-15,30,30,3,14,color,base,stone);
        if(lit)halo(c,0,-24,40,mint);
        seal(c,0,-41,index+1,color,19);
      });
    });
  } else if(s.room===1) {
    const [x,y]=lanePoint(s,s.crate);
    const color=s.crate===plan.rooms[1].socket?mint:honey;
    within(c,[x,y],()=>{
      oval(c,6,4,41,20,ink+'8f');
      solid(c,-17,-17,34,34,32,1,color,'#b76a4a','#703942');
      for(const u of [-12,11]) {
        line(c,ink,3,iso(u,17,1),iso(u,17,33),iso(u,-17,33));
        line(c,ink,3,iso(17,u,1),iso(17,u,33),iso(-17,u,33));
      }
      if(s.crate===plan.rooms[1].socket) seal(c,0,-49,'✓',mint);
    });
  } else if(laneReady(plan,s)){
    halo(c,target[0],target[1],80,honey);
  }
  if(goal.at!==s.at){
    within(c,target,()=>{
      halo(c,0,0,wide(s)*1.5,honey);
      trace(c,wide(s)*.86,ink,6);
      trace(c,wide(s)*.86,honey,3.8);
      poly(c,honey,[-10,-20+bob],[10,-20+bob],[0,-9+bob]);
    });
  }
  // Draw the player last and outline the tile, including behind tall roofs.
  within(c,position,()=>{
    const size=street?.72:1.04;
    oval(c,0,0,21*size,9*size,ink+'b4');
    trace(c,wide(s)*.76,ink,5);trace(c,wide(s)*.76,mint,2);
    c.scale(size,size);
    c.translate(0,outfit?.walker?-25:-22-Math.sin(Math.PI*mixIn)*6);
    halo(c,0,0,39,mint,'5c');
    const act=s.at!==goal.at?0:s.room===1&&'LRDU'.includes(goal.action)?10:
      s.room===2?11:s.room===0?9:0;
    paintScout(c,outfit,walkerPose(previous,s.at,laneWidth,mixIn,act));
    poly(c,mint,[-7,-51],[7,-51],[0,-43]);
  });
  for(let j=0;j<(street?24:12);j++) {
    const x=90+(plan.stamp%113+j*271)%1020+Math.sin(tick+j)*9;
    const y=137+(83*j+plan.stamp%51)%540+Math.cos(tick*.92+j)*10;
    rect(c,x,y,2,2,honey);
  }
  return position;
}

export function paintLaneBearing(c,s,goal,camera) {
  const {x,y,ratio}=camera,[w,h]=laneSize;
  const [u,v]=lanePoint(s,goal.at);
  const tx=(u-x)*ratio,ty=(v-y)*ratio;
  if(tx>34 && tx<w-34 && ty>35 && ty<h-35)return;
  // Stay below the map controls and leave the direction visible on phones.
  const dx=tx-w/2,dy=ty-h/2;
  const factor=Math.min((w/2-62)/Math.abs(dx),(h/2-77)/Math.abs(dy));
  c.save();
  c.translate(w/2+dx*factor,h/2+dy*factor);
  c.rotate(Math.atan2(dy,dx));
  oval(c,0,0,32,32,ink);
  poly(c,honey,[22,0],[-13,-18],[-6,0],[-13,18]);
  c.restore();
}
