import { arcadeRoofs, roofOpen, roofCalmIn, residentAt, arcadeOpen, arcadeGoal, arcX, arcY, tileAt, arcWidth, arcHeight } from './mosaicArcades.js';
import { districtSiteFor } from './districtRpgSites.js';
import { paintDistrictSky } from './districtSkyline.js';
import { paintScout } from './mosaicInteriorPieces.js';

// Each block occupies 24 working pixels. The viewport samples this street
// on whole pixels and the little plan maps the same collision cells at 6 px.
const ink='#070f22',paper='#fff4cd',mint='#78ffd9',sun='#ffce62',red='#ff7762';
const px=p=>arcX(p)*24+12,py=p=>arcY(p)*24+12;
const box=(c,x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h);};
function panel(c,x,y,w,h,body,light){
  box(c,x,y,w,h,ink);box(c,x+1,y+1,w-2,h-3,body);
  box(c,x+1,y+1,w-2,1,light);box(c,x+1,y+1,1,h-3,light);
}
function gem(c,x,y,r,t){
  for(let i=0;i<r;i++)box(c,x-r+i,y-i,2*(r-i),2*i+1,t);
}
function glow(c,x,y,r,t){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,t+'7f');g.addColorStop(1,t+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}

function paving(c,plan,k,p){
  const [stone,base,light,trim,kind]=plan.palette;
  const n=(plan.stamp+p*271)%35;
  const room=k==='i'||k==='s';
  const face=room?'#584154':base;
  box(c,0,0,24,24,stone);
  if(room || kind==='leaf' || kind==='swell'){
    for(let i=0;i<3;i++){
      panel(c,0,i*8,25,10,face,room?'#896272':light);
      box(c,1+(n*i)%15,i*8+4,4,1,'#ffecbb29');
      box(c,3,i*8+2,1,1,'#fef5d24d');
    }
  }else if(kind==='masonry' || kind==='ridge' || kind==='avenue'){
    for(let j=0;j<2;j++)for(let i=-1;i<2;i++){
      const left=i*12+6*j;
      const x=Math.max(0,left),w=Math.min(24,left+12)-x;
      if(w>0){
        box(c,x,j*12,w-1,11,base);
        box(c,x,j*12,w-1,1,'#f3edc526');
        if(n%7===1)box(c,x,j*12,w-1,11,'#08132f2b');
      }
    }
  }else{
    panel(c,0,0,25,25,base,light);
    for(const i of [3,20])for(const j of [3,20])box(c,i,j,1,1,'#c8dfe3');
    if(kind==='rivet' || n%5===1)for(let i=0;i<4;i++)box(c,7,6+i*3,10,2,stone);
    else {box(c,4,10,16,3,light);box(c,6,11,n%12,1,trim+'99');}
  }
  if(!room)box(c,0,0,24,24,n%3?'#0715284f':'#06172943');
}

function planter(c,plan,k,p){
  const [stone,base,light,trim]=plan.palette;
  const leafy=['forest','shrine','garden','island','highland','village','meadow','dream'].includes(plan.biome);
  const frost=plan.biome==='frost';
  const hue=leafy?'#6dc083':frost?'#afe9f2':trim;
  panel(c,1,1,22,23,light,trim);panel(c,3,2,18,16,stone,base);
  if(k==='g'){
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
      const x=4+i*4+(j%2),y=4+j*4;
      box(c,x,y,4,4,'#174340');box(c,x,y,3,2,'#43965c');
      if(!((i+p*j)%3))box(c,x+2,y,2,2,hue);
    }
    return;
  }
  if(leafy || frost){
    box(c,10,4,4,11,'#95634d');
    for(let j=0;j<4;j++){
      const w=10-j*2;
      box(c,12-w,9-j*4,w*2,4,'#104443');
      box(c,13-w,7-j*4,w*2-2,5,frost?'#5ea0b5':'#3a825f');
      box(c,13-w,7-j*4,w,2,hue);
    }
  }else{
    panel(c,6,-3,12,20,light,hue);
    for(let i=0;i<4;i++)box(c,8,i*4,8,2,i===0?hue:stone);
    box(c,11,-8,2,7,hue);box(c,10,-8,4,3,paper);
  }
  glow(c,12,0,15,hue);
}

function drawBlock(c,plan,p){
  const [stone,base,edge,trim]=plan.palette;
  const k=plan.tiles[p];
  if(k==='~'){
    box(c,0,0,24,24,ink);
    for(let j=0;j<3;j++){
      box(c,2,8*j,20,4,stone);
      box(c,6,8*j,1,2,edge);
    }
    for(const x of [3,18]){
      box(c,x,0,3,24,edge);box(c,x,0,1,24,trim);
    }
    return;
  }
  if(k==='#'){
    panel(c,0,0,25,25,edge,trim);
    panel(c,2,1,21,17,base,edge);
    box(c,4,4,16,7,stone);
    for(let i=0;i<4;i++)box(c,6+i*4,5,1,5,edge);
    box(c,1,20,21,2,stone);
    return;
  }
  paving(c,plan,k,p);
  if(k==='s'){
    panel(c,0,0,24,24,'#844938','#fab874');
    for(let j=0;j<2;j++){
      for(let i=0;i<4;i++)box(c,2+5*i,j*10+3,4,7,[sun,trim,red,mint][(p+i+j)%4]);
      box(c,2,10+j*10,20,2,ink);
    }
  }else if(k==='t'||k==='g')planter(c,plan,k,p);
  else if(k==='+'||k==='='){
    for(const y of [0,21])box(c,0,y,24,3,goldEdge(k));
    for(let x=2;x<24;x+=5)box(c,x,3,2,18,stone);
    if(k==='+')glow(c,12,12,23,sun);
  }else if(k==='i')box(c,2,1,20,21,'#ffd98917');
  else{
    if([13,15,27,29].includes(arcX(p)))box(c,4,1,1,22,trim+'99');
    if(plan.tiles[p-arcWidth]==='#')box(c,0,0,24,5,'#03091c5a');
  }
}
const goldEdge=k=>k==='+'?sun:paper;

function building(c,plan,shop){
  const [shade,base,edge,trim]=plan.palette;
  const style=plan.room.style;
  const flat=['lab','neon','bastion','stage','mill'].includes(style);
  const color=['manor','precinct','dojo','tomb'].includes(style)?'#9a473e':edge;
  box(c,-84,-60,168,120,ink);
  panel(c,-82,-58,164,108,color,trim);
  for(let i=-3;i<4;i++){
    panel(c,-10+i*22,4,20,32,shade,trim);
    for(let j=0;j<3;j++){
      box(c,-7+i*22,8+j*8,14,6,(shop.roof+i+j)%4?sun:base);
      box(c,-1+i*22,7+j*8,2,7,shade);
    }
  }
  if(flat){
    panel(c,-84,-60,168,62,shade,trim);
    for(let i=0;i<5;i++){
      panel(c,-81+i*32,-57,30,34,base,edge);
      for(let j=0;j<4;j++)box(c,-77+i*32,-53+j*7,22,3,shade);
    }
    for(let i=0;i<shop.roof+1;i++)box(c,-79+i*26,-19,21,4,trim);
    for(const x of [-63,63]){
      panel(c,x-11,-38,22,34,edge,trim);
      box(c,x-6,-30,12,19,shade);box(c,x-3,-26,6,10,trim);
    }
    if(style==='stage' || style==='neon'){
      for(let i=0;i<29;i++)box(c,-81+i*6,-4,3,4,i%2?red:paper);
    }
  }else{
    for(let j=0;j<7;j++){
      const half=42+j*7;
      panel(c,-half,-60+j*8,2*half,13,color,trim);
      for(let x=-half+4;x<half-2;x+=10)box(c,x,-59+j*8,2,7,shade);
      if(style==='dojo'||style==='glacier')for(const x of [-half,half-5])box(c,x,-63+j*8,5,6,style==='dojo'?sun:paper);
    }
  }
  for(let i=0;i<15;i++){
    const x=-82+i*11;
    box(c,x,33,11,12,i%2?shade:trim);
    box(c,x,45,11,4,i%2?base:paper);
  }
  for(const x of [-70,70]){
    box(c,x,0,1,11,ink);panel(c,x-4,9,10,14,red,paper);box(c,x-1,12,3,8,paper);glow(c,x,15,18,sun);
  }
  panel(c,-20,-18,40,34,shade,trim);
}
function badge(c,x,y,number,color){
  panel(c,x-9,y-9,19,20,ink,color);
  c.textAlign='center';c.font='bold 14px sans-serif';c.fillStyle=color;c.fillText(number,x,y+5);
}

export function paintArcadeBase(canvas,plan){
  canvas.width=arcWidth*24;canvas.height=arcHeight*24;
  const c=canvas.getContext('2d');
  for(let p=0;p<plan.tiles.length;p++){
    c.save();c.translate(arcX(p)*24,arcY(p)*24);
    drawBlock(c,plan,p);
    c.restore();
  }
  const sky=canvas.ownerDocument.createElement('canvas');
  sky.width=432;sky.height=144;
  paintDistrictSky(sky.getContext('2d'),districtSiteFor(plan.room.world));
  return sky;
}

function stair(c,p,above){
  const x=px(p),y=py(p),color='#99daff';
  panel(c,x-10,y-10,21,22,'#1d3962',color);
  for(let j=0;j<4;j++)box(c,x-7+j*3,y+5-j*3,4,2,color);
  c.save();
  c.translate(x+(above?4:-4),y+(above?4:-4));
  if(above)c.scale(-1,-1);
  box(c,-1,-1,2,6,paper);
  for(let j=0;j<4;j++)box(c,-j,-4+j,j*2+1,1,paper);
  c.restore();
}

// The walls under the southern eaves, brass deck tiles and shaded street
// share the camera projection. Only the upper collision grid is highlighted.
export function paintArcadeDeck(canvas,plan){
  canvas.width=arcWidth*24;canvas.height=arcHeight*24;
  const c=canvas.getContext('2d'),roof=arcadeRoofs(plan);
  const [stone,base,edge,trim,kind]=plan.palette;
  const planks=kind==='leaf'||kind==='swell';
  const slate=kind==='lattice'||kind==='ridge'||kind==='masonry';
  const plant=['garden','forest','village','shrine','meadow','dream'].includes(plan.biome);
  for(const [p,tile] of roof.tiles.entries()){
    if(!tile || roof.tiles[p+arcWidth])continue;
    const x=px(p)-12,y=py(p)+12;
    if(tile==='+'||tile==='='){
      box(c,x,y,24,7,stone);
      box(c,x+2,y,2,14,ink);box(c,x+20,y,2,14,ink);
      box(c,x,y+6,24,2,edge);
    }else{
      box(c,x,y,24,30,stone);
      panel(c,x,y+3,24,23,edge,trim);
      for(let j=0;j<3;j++){
        box(c,x+3+j*6,y+7,5,12,ink);
        for(let z=0;z<2;z++)box(c,x+4+j*6,y+8+z*5,3,4,(p+z+j)%4?sun:base);
      }
      box(c,x,y+23,24,5,ink);box(c,x,y+23,24,2,trim);
      box(c,x,y+28,24,6,'#01072399');
      if(plant){
        for(let j=0;j<4;j++){
          const h=7+(p*13+j*7)%23;
          box(c,x+j*6,y,3,h,'#16514d');
          for(let k=0;k<h;k+=5)box(c,x+j*6+2,y+k,3,3,k===5?trim:'#62c786');
        }
      }
    }
  }
  for(const [p,tile] of roof.tiles.entries()){
    if(!tile)continue;
    const x=px(p)-12,y=py(p)-12;
    if(tile==='+'||tile==='='){
      box(c,x,y,24,24,ink);
      const vertical=roof.tiles[p+arcWidth]==='+'||roof.tiles[p-arcWidth]==='+';
      for(let j=0;j<4;j++){
        const wood=j%2?'#96533c':'#b97648';
        if(vertical){
          box(c,x,y+j*6,24,5,wood);box(c,x,y+j*6,24,1,sun);
        }else{
          box(c,x+j*6,y,5,24,wood);box(c,x+j*6,y,1,24,sun);
        }
      }
      for(const d of [1,20]){
        if(vertical)box(c,x+d,y,3,24,stone);
        else box(c,x,y+d,24,3,stone);
      }
    }else{
      box(c,x,y,24,24,edge);
      if(planks){
        for(let j=0;j<4;j++){
          box(c,x,y+j*6,24,5,base);box(c,x,y+j*6,24,1,'#fffada55');
          box(c,x+((p+j)*7%22),y+j*6,1,5,stone);
        }
      }else if(slate){
        for(let j=0;j<3;j++){
          box(c,x,y+j*8,24,7,base);box(c,x,y+j*8,24,1,trim+'99');
          for(let k=0;k<2;k++)box(c,x+k*12+j%2*6,y+j*8,2,8,stone);
        }
      }else{
        panel(c,x,y,25,26,base,edge);
        panel(c,x+3,y+3,18,19,edge,trim);
        box(c,x+6,y+6,12,11,base);
        box(c,x+10,y+6,4,11,'#ffffff11');
      }
      box(c,x,y,24,24,(p+plan.stamp)%3?'#ffc48716':'#ffe6b02f');
    }
    for(const d of [-arcWidth,arcWidth,-1,1]){
      if(roof.tiles[p+d])continue;
      const X=x+(d===1?22:0),Y=y+(d===arcWidth?22:0);
      box(c,X,Y,Math.abs(d)===1?2:24,Math.abs(d)===1?24:2,tile==='+'?paper:trim);
    }
    if(!roof.tiles[p-arcWidth] && tile==='.' && p%2===0){
      const lantern=plan.biome==='frost'?'#d8fbff':trim;
      box(c,x+12,y-8,2,12,ink);
      panel(c,x+9,y-12,9,10,lantern,paper);
      box(c,x+8,y-13,11,2,stone);
      box(c,x+10,y-15,7,2,trim);
      glow(c,x+13,y-8,12,lantern);
    }
  }
  for(const p of roof.stairs)stair(c,p,true);
}

function resident(c,x,y,style,color,lit,bob){
  const coat=['#a94359','#2a8e8f','#5b59ac','#b95736','#357190','#876044'][style];
  const face=['#fcc892','#c68459','#83533d'][style%3];
  box(c,x-8,y+5,16,5,'#020a1c99');
  box(c,x-5,y+2,4,6,ink);box(c,x+1,y+2,4,6,ink);
  panel(c,x-7,y-6,14,11,coat,color);
  box(c,x-2,y-5,3,8,paper);box(c,x-6,y+1,12,2,sun);
  box(c,x-6,y-15,12,11,ink);box(c,x-5,y-13,10,7,face);
  box(c,x-3,y-11,2,3,ink);box(c,x+2,y-11,2,3,ink);
  switch(style){
    case 0:
      box(c,x-9,y-15,18,3,ink);box(c,x-5,y-19,10,5,coat);box(c,x-5,y-16,10,1,sun);break;
    case 1:
      box(c,x-6,y-16,12,4,color);box(c,x+3,y-19,2,4,sun);box(c,x-4,y-15,3,2,paper);break;
    case 2:
      for(let k=0;k<5;k++)box(c,x-2-k*2,y-18+k,4+k*4,2,k===4?ink:sun);break;
    case 3:
      box(c,x-7,y-17,14,5,coat);box(c,x-5,y-19,10,2,sun);box(c,x-8,y-12,3,7,coat);break;
    case 4:
      box(c,x-6,y-16,12,3,color);box(c,x-7,y-13,14,4,ink);box(c,x-5,y-12,10,2,mint);break;
    default:
      box(c,x-6,y-18,12,5,ink);box(c,x-7,y-15,14,2,sun);box(c,x+4,y-20,2,5,mint);
  }
  box(c,x+7,y-7,1,10,ink);
  panel(c,x+6,y-4,6,8,lit?ink:sun,lit?mint:paper);
  if(!lit)glow(c,x+9,y,12,sun);
  if(lit){
    box(c,x-4,y-23,2,2,mint);box(c,x-2,y-21,2,2,mint);
    for(let i=0;i<5;i++)box(c,x+i,y-22-i,2,2,mint);
  }else gem(c,x,y-25+bob,4,sun);
}

function rooftop(c,plan,s,deck,frame,bob,mix){
  const roof=arcadeRoofs(plan);
  const [stone,,,trim]=plan.palette;
  const mist=plan.biome==='volcanic'?'#6721288f':plan.biome==='frost'?'#225578b8':'#0a142bb8';
  box(c,0,0,deck.width,deck.height,mist);
  for(let j=0;j<32;j++){
    const x=(plan.stamp+j*373+Math.round(frame*(.1+j%4*.12)))%deck.width;
    const y=(plan.stamp*5+j*77)%deck.height;
    box(c,x,y,10+j%16,1,'#c8dff344');
    box(c,x+8,y+4,18,1,'#e6f4ff33');
  }
  c.drawImage(deck,0,0);
  for(const p of roof.gusts.keys()){
    const x=px(p),y=py(p),open=roofOpen(plan,p,s);
    if(!open){
      box(c,x-12,y-12,24,24,ink);
      for(let j=0;j<4;j++)box(c,x-12,y-10+j*6,24,1,trim);
      badge(c,x,y,'×',red);
    }
    for(const side of [-1,1]){
      box(c,x+side*12-1,y-12,3,24,open?mint:red);
      glow(c,x+side*12,y,10,open?mint:red);
    }
  }
  const x=px(roof.beacon),y=py(roof.beacon);
  const calm=roofCalmIn(plan,s)===0,light=s.beam?mint:calm?sun:trim;
  panel(c,x-11,y-11,22,23,stone,light);
  for(let i=0;i<3;i++)box(c,x-8+6*i,y+6,4,2,s.lights&(1<<i)?sun:ink);
  glow(c,x,y-3,20,light);gem(c,x,y-2,8,ink);gem(c,x,y-2,6,light);gem(c,x,y-3,3,paper);
  if(s.beam){
    for(let j=-2;j<=2;j++)box(c,x+j*3,y-210,3,204,j?mint+'58':paper);
    for(let k=0;k<8;k++){
      const n=(frame/20+k)*Math.PI/4;
      gem(c,x+Math.round(Math.cos(n)*19),y+Math.round(Math.sin(n)*19),2,paper);
    }
  }
  for(const walker of roof.walkers){
    const p=residentAt(walker,s.turn),old=residentAt(walker,Math.max(0,s.turn-1));
    const a=Math.round(px(p)*mix+px(old)*(1-mix)),b=Math.round(py(p)*mix+py(old)*(1-mix));
    const shift=p===s.at?10:0;
    resident(c,a+shift,b-shift,(walker.k+(plan.stamp%6))%6,trim,s.lights&(1<<walker.k),bob);
  }
}

export function paintArcade(c,plan,s,base,sky,outfit,frame,previous,mix,deck){
  const width=c.canvas.width/2,strip=44,h=c.canvas.height/2-strip;
  const u=Math.round(px(s.at)*mix+px(previous)*(1-mix));
  const v=Math.round(py(s.at)*mix+py(previous)*(1-mix));
  const x=Math.min(base.width-width,Math.max(0,u-width/2));
  const y=Math.min(base.height-h,Math.max(0,v-h/2));
  const goal=arcadeGoal(plan,s),bob=Math.round(1.7*Math.sin(frame*.065));
  c.save();
  c.scale(2,2);
  c.imageSmoothingEnabled=false;
  c.drawImage(sky,Math.floor(x*.1),32,360,107,0,0,width,strip);
  c.beginPath();c.rect(0,strip,width,h);c.clip();c.translate(-x,strip-y);
  c.drawImage(base,x,y,width,h,x,y,width,h);
  for(const track of plan.tracks){
    const t=track.x*24+12;
    const train=(s.turn+track.shift)%8;
    const a=track.y[0]*24,b=track.y[1]*24;
    const stop=train>=5?a:train>=1&&train<=3?b:train===4?a+48:b-48;
    panel(c,t-10,stop-2,20,27,'#983c39',sun);panel(c,t-7,stop+3,14,10,ink,red);
    for(const z of [-6,3])box(c,t+z,stop+16,4,3,paper);
    for(const yy of track.y){
      const p=tileAt(track.x,yy),col=arcadeOpen(plan,p,s.turn)?mint:red;
      for(const d of [-1,1]){
        box(c,t+d*12-1,py(p)-12,3,24,col);
        glow(c,t+d*12,py(p),10,col);
      }
      if(col===red)badge(c,t,py(p),'×',red);
    }
  }
  if(!s.high)for(const [k,p] of plan.end.entries())badge(c,px(p),py(p),k+1,p===goal?sun:paper);
  for(const shop of plan.shops){
    const cx=shop.x*24+12,cy=shop.y*24+12;
    const number=s.wing?3-shop.k:shop.k+1;
    const col=number<=s.sold?mint:shop.till===goal?sun:paper;
    const near=!s.high && Math.abs(cx-u)<=126 && Math.abs(cy-v)<=96;
    if(!near){
      c.save();c.translate(cx,cy);building(c,plan,shop);c.restore();
      badge(c,cx,cy,number,col);
    }else{
      const gx=px(shop.till),gy=py(shop.till);
      panel(c,gx-14,gy-34,28,21,plan.palette[2],col);
      box(c,gx-7,gy-34+bob,14,11,ink);box(c,gx-5,gy-30+bob,10,3,col);
      box(c,gx-10,gy-21,20,5,sun);
      badge(c,gx,gy,number,col);
      glow(c,gx,gy,19,col);
    }
    if(near)for(const d of [-3,3])stair(c,tileAt(shop.x+d,shop.y),false);
    for(const door of shop.door){
      for(const dy of [-1,1])box(c,px(door)-12,py(door)+dy*10,24,2,col);
    }
  }
  if(s.high)rooftop(c,plan,s,deck,frame,bob,mix);
  else for(const [k,p] of plan.tokens.entries())if(!(s.glass&(1<<k))){
    const gy=py(p)+bob;glow(c,px(p),gy,18,mint);gem(c,px(p),gy,10,ink);gem(c,px(p),gy,8,mint);
    gem(c,px(p),gy,5,'#296497');gem(c,px(p)-1,gy-1,3,paper);
  }
  const active=Math.abs(px(goal)-u)<=126 && Math.abs(py(goal)-v)<=96;
  if(active && s.at!==goal)gem(c,px(goal),py(goal)-14+bob,4,sun);
  c.save();c.translate(u,v);
  box(c,-10,5,20,7,'#010412a6');
  c.translate(0,-3+(previous!==s.at&&mix<1?-2:0));c.scale(.37,.37);paintScout(c,outfit);c.restore();
  if(s.beam){
    glow(c,u-10,v-12,9,mint);
    gem(c,u-10,v-12+bob,3,mint);
    box(c,u-11,v-13+bob,2,2,paper);
  }
  if(s.sold>0 && s.sold<3)panel(c,u+5,v-1,9,10,s.sold===1?'#e98c46':'#d75969',paper);
  c.restore();
  return {x,y:y-strip,strip};
}

export function paintArcadeMap(c,plan,s){
  const roof=arcadeRoofs(plan);
  if(s.high){
    for(const [p,kind] of roof.tiles.entries()){
      const color=kind==='.'?'#5c687b':kind==='+'?'#bd7f4b':kind==='H'?'#9bd4ff':kind==='='?
        (roofOpen(plan,p,s)?mint:red):ink;
      box(c,arcX(p)*6,arcY(p)*6,6,6,color);
    }
    const marker=(p,col)=>gem(c,arcX(p)*6+3,arcY(p)*6+3,5,col);
    for(const w of roof.walkers)marker(residentAt(w,s.turn),s.lights&(1<<w.k)?mint:paper);
    marker(roof.beacon,s.beam?mint:'#e2a1ff');
    marker(arcadeGoal(plan,s),sun);marker(s.at,'#ff94c0');
    return;
  }
  for(const [p,kind] of plan.tiles.entries()){
    const color=kind==='.'?'#486375':kind==='+'?sun:kind==='i'?'#99604b':kind==='='?
      (arcadeOpen(plan,p,s.turn)?mint:red):ink;
    box(c,arcX(p)*6,arcY(p)*6,6,6,color);
  }
  const mark=(p,r,col)=>gem(c,arcX(p)*6+3,arcY(p)*6+3,r,col);
  for(const p of roof.stairs)mark(p,3,'#9bd4ff');
  for(const p of plan.end)mark(p,4,paper);
  for(const shop of plan.shops)mark(shop.till,4,paper);
  for(const [k,p] of plan.tokens.entries())if(!(s.glass&(1<<k)))mark(p,4,mint);
  mark(arcadeGoal(plan,s),7,sun);
  mark(s.at,7,ink);mark(s.at,5,'#ff94c0');
}
