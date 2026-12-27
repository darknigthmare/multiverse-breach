import { ink, paper, sun, red, mint, box, panel, gem, glow } from './mosaicArcadesPaint.js';
import { elevation } from './mosaicArcadesElevation.js';
import { paintDistrictSky } from './districtSkyline.js';
import { districtSiteFor } from './districtRpgSites.js';
import { lastSpan, lineProgress, carFor } from './mosaicArcadesLine.js';

// 480 × 288 independent pixel scene. The far sky scrolls 3 px per span,
// the city 44, the viaduct 80 and the nearest trusses 112.
const pitch=80,axis=117;
const rail=i=>182+i*42;
export const cabNames={
  lantern:['Pavillon des lanternes','Lantern pavilion'],sail:['Voilier suspendu','Sky sloop'],
  jet:['Aéroglisseur','Hoverjet'],boiler:['Machine à vapeur','Steam engine'],
  leaf:['Nacelle des cimes','Canopy cabin'],relic:['Char solaire','Solar chariot'],
  coach:['Voiture de nuit','Night carriage'],prism:['Prisme polaire','Polar prism'],
  pulse:['Flèche électrique','Electric dart']
};


function disc(c,x,y,r,t){
  for(let dy=-r;dy<=r;dy++){
    const dx=Math.sqrt(r*r-dy*dy)|0;
    box(c,x-dx,y+dy,dx*2+1,1,t);
  }
}
function slope(c,x,y,x2,y2,t,thickness=1){
  const n=Math.max(Math.abs(x2-x),Math.abs(y2-y))||1;
  for(let j=0;j<=n;j++)box(c,Math.round(x+j*(x2-x)/n),Math.round(y+j*(y2-y)/n),1,thickness,t);
}
function surface(c,w,h){
  const target=c.canvas.ownerDocument.createElement('canvas');
  target.width=w;target.height=h;
  const art=target.getContext('2d');
  art.imageSmoothingEnabled=false;
  return art;
}

export function paintLineLayers(c,plan,route,i){
  const sky=surface(c,432,144),city=surface(c,480+lastSpan*44,166);
  const [stone,base,edge,trim]=plan.palette,world=plan.room.world;
  const site=districtSiteFor(world);
  paintDistrictSky(sky,site);
  const bright=['island','forest','village','desert','meadow','garden'].includes(plan.biome);
  // Thin rows of distant roofs follow the five course markers. On the
  // near row the districts' own landmarks rise at three photographic stops.
  for(let j=0;j<20;j++){
    const x=28+58*j,h=17+(plan.stamp>>>(j%9))%24;
    city.globalAlpha=.55;
    elevation(city,world,plan.biome,j%2?'workshop':'bastion',j,x,153,68,h);
  }
  city.globalAlpha=1;
  for(const [j,shop] of route.stations.entries()){
    const x=260+j*176;
    const label=shop.label[i];
    const group=['spire','hall','workshop'][shop.k];
    elevation(city,world,plan.biome,group,shop.k,x,157,126,69+shop.roof*3,label);
    for(const dir of [-1,1]){
      const group=dir===1?'garden':'courtyard';
      elevation(city,world,plan.biome,group,shop.k,x+dir*80,164,50,24,label);
    }
  }
  for(const x of [68,790,970,1080]){
    const group=x===68||x===970?'hall':'spire';
    elevation(city,world,plan.biome,group,x%3,x,160,103,54,plan.name[i]);
  }
  for(let j=0;j<18;j++){
    const x=j*70-4;
    panel(city,x,153,70,12,base,bright?paper:trim);
    for(let n=0;n<6;n++)box(city,x+4+n*10,158,7,3,n%2?edge:stone);
    box(city,x+2,138,3,18,ink);
    box(city,x+2,139,1,13,edge);
    panel(city,x-1,132,9,10,trim,paper);box(city,x+2,134,3,5,paper);
    glow(city,x+3,136,18,sun);
  }
  return {city:city.canvas,sky:sky.canvas};
}

// The silhouette, roof ornaments and running gear follow local materials.
// Draw both the parked miniature and the player-controlled version from
// these coordinates, with the bogies on y=0.
export function scenicCar(c,plan,x,y,tick=0){
  const [stone,base,edge,trim]=plan.palette;
  const kind=carFor(plan);
  c.save();
  c.translate(x,y);
  for(const u of [-21,20]){
    disc(c,u,-4,6,ink);disc(c,u,-4,4,edge);disc(c,u,-4,2,paper);
  }
  panel(c,-33,-25,64,21,base,trim);
  box(c,-32,-11,61,4,trim);box(c,-32,-10,61,1,paper);
  if(kind==='jet'||kind==='pulse'){
    for(let n=0;n<14;n++){
      box(c,24,-22+n,6+n,1,ink);
      box(c,24,-21+n,5+n,1,n<8?'#58a1b7':trim);
      box(c,-36+(n>>1),-26+n,13,1,n<3?paper:stone);
    }
    const flame=10+Math.round(4*Math.sin(tick));
    panel(c,-38,-18,9,11,edge,trim);
    for(let n=0;n<5;n++)box(c,-38-flame+n,-15+n,flame-n,1,n%2?paper:mint);
    glow(c,-40,-12,14,mint);
    if(kind==='pulse'){
      for(const d of [0,5,10,15,20,25,30,35]){
        const h=4+Math.round(3*Math.sin(d+tick*.1))+d%6;
        box(c,-18+d,-24-h,3,h,trim);box(c,-18+d,-25-h,3,2,paper);
      }
    }else{
      panel(c,-18,-29,26,6,stone,trim);
      slope(c,-28,-35,-16,-25,trim,2);
    }
  }else if(kind==='sail'){
    box(c,-5,-49,2,26,trim);
    for(let j=0;j<22;j++){
      box(c,-4,-48+j,j+1,1,j===13?trim:paper);
      box(c,-6-Math.floor(j*.65),-47+j,Math.floor(j*.65),1,'#e68c5e');
    }
    slope(c,-3,-47,27,-25,ink);
    for(let j=0;j<7;j++)box(c,-39+j,-10+j,78-j*2,1,j===0?sun:'#813d30');
  }else if(kind==='boiler'){
    panel(c,19,-36,10,23,stone,trim);panel(c,16,-38,16,6,edge,paper);
    for(let j=0;j<4;j++)disc(c,22-j*7,-42-j*3+Math.round(Math.sin(tick*.09+j)),3+j,'#ced4d375');
    panel(c,-29,-32,23,10,stone,sun);
    for(const u of [-21,-5,11]){
      disc(c,u,-6,8,ink);disc(c,u,-6,6,'#ad5342');disc(c,u,-6,3,sun);
    }
    box(c,-23,-7,38,2,paper);
  }else if(kind==='lantern'){
    for(let j=0;j<5;j++)panel(c,-19-4*j,-36+j*2,39+8*j,6,'#a53230',sun);
    for(const dir of [-1,1]){
      const u=dir*34;
      slope(c,u,-26,u+dir*6,-31,sun,2);
      box(c,u,-26,1,9,ink);disc(c,u,-15,5,red);
      box(c,u,-19,2,8,paper);box(c,u-2,-10,4,2,sun);
      glow(c,u,-14,12,sun);
    }
  }else if(kind==='leaf'){
    for(const dir of [-1,1])for(let n=0;n<=3;n++){
      const u=dir*(5+n*8),v=-31+n;
      disc(c,u,v,8,'#27514a');disc(c,u-1,v-3,6,'#589651');
      box(c,u-3,v-8,6,2,'#b3de70');disc(c,u+3,v,2,sun);
    }
    box(c,0,-46,3,12,'#8c4e34');slope(c,0,-46,13,-43,mint,4);
  }else if(kind==='relic'){
    for(let j=0;j<4;j++)panel(c,-35+j*6,-27-j*3,70-j*12,5,'#bc7f38',paper);
    disc(c,0,-39,8,ink);disc(c,0,-39,6,sun);disc(c,0,-39,3,trim);
    for(const u of [-30,28])box(c,u,-25,4,18,sun);
  }else if(kind==='prism'){
    for(const x of [-24,-8,8,24]){
      gem(c,x,-29,x===-8?12:8,trim);gem(c,x,-28,5,paper);
      slope(c,x,-34,x,-23,'#699fe1',2);
    }
  }else{
    panel(c,-25,-31,50,9,'#803649',sun);
    for(const u of [-21,-10,1,12])box(c,u,-29,7,4,'#ffecbd');
    panel(c,-36,-26,72,5,'#ab5240',paper);
    for(const u of [-25,24])box(c,u,-21,2,14,sun);
  }
  for(let j=0;j<4;j++){
    const u=-23+12*j;
    panel(c,u,-22,11,12,'#4184a5',paper);
    box(c,u+2,-20,7,3,'#9bede8');
    box(c,u+1,-16,8,4,stone);
    if((j+plan.stamp)%3)box(c,u+3,-18,4,5,'#d7aa77');
  }
  box(c,29,-12,5,3,paper);glow(c,34,-11,17,sun);
  c.restore();
}

function track(c,plan,cab,offset,tick){
  const {span,lane}=lineProgress(cab);
  const [stone,base,edge,trim]=plan.palette;
  const sites=cab.route.track;
  const shift=Math.round(pitch*offset);
  const bridge=(col,row)=>!!(sites[col]?.open&(1<<row));
  const beam=(x,y,j)=>{
    const moving=span+1===j && Math.abs(rail(lane)-y)<=42;
    const t=moving?mint:'#97b5c3';
    if(bridge(j-1,(y-182)/42)){
      box(c,x-pitch,y,pitch,6,ink);box(c,x-pitch,y,pitch,2,t);
      for(let d=0;d<pitch;d+=8)box(c,x-pitch+d,y+3,4,2,edge);
    }
    for(const k of [-1,1]){
      if(!bridge(j-1,(y-182)/42+k))continue;
      slope(c,x-pitch+12,y+42*k,x-12,y,ink,4);
      slope(c,x-pitch+12,y+42*k,x-12,y,moving&&rail(lane)===y+42*k?mint:'#748ea6',1);
    }
  };
  for(let j=0;j<=lastSpan;j++){
    const x=axis+j*pitch-shift;
    if(x<-pitch||x>480+pitch)continue;
    for(let row=0;row<3;row++){
      const y=rail(row);
      if(bridge(j,row))beam(x,y,j);
      panel(c,x-13,y,26,7,edge,base);
      if(j===lastSpan && row===1){
        panel(c,x-18,y-53,36,55,stone,trim);
        panel(c,x-14,y-46,28,47,ink,mint);
        for(let v=0;v<4;v++)box(c,x-10,y-8-v*5,20,1,trim);
        continue;
      }
      if(!bridge(j,row)){
        box(c,x-11,y-20,2,20,ink);box(c,x+9,y-20,2,20,ink);
        panel(c,x-15,y-20,30,14,'#932e42',red);
        for(let n=0;n<3;n++)slope(c,x-10+n*8,y-11,x-7+n*8,y-18,paper,2);
      }else if(sites[j].lens===row){
        const caught=cab.path[j]===row;
        glow(c,x,y-13,24,caught?mint:sun);
        gem(c,x,y-14,12,ink);gem(c,x,y-14,10,caught?mint:sun);
        gem(c,x,y-14,6,'#7c5235');gem(c,x,y-14,3,paper);
        for(const v of [-1,1])gem(c,x+13*v,y-19+Math.round(4*Math.sin(tick*.09)),2,paper);
      }else{
        const lit=j===span+1&&Math.abs(lane-row)<=1;
        panel(c,x-4,y-8,9,10,lit?mint:base,lit?paper:edge);
      }
    }
  }
}

export function paintScenicLine(c,plan,cab,layers,previous,mix,tick){
  const {span,lane}=lineProgress(cab);
  const [stone,base,edge,trim]=plan.palette;
  const offset=previous.span+(span-previous.span)*mix;
  const level=previous.lane+(lane-previous.lane)*mix;
  c.imageSmoothingEnabled=false;
  box(c,0,0,480,288,ink);
  c.drawImage(layers.sky,-Math.round(offset*3),0,528,168);
  c.drawImage(layers.city,-Math.round(offset*44),0);
  const g=c.createLinearGradient(0,164,0,287);
  g.addColorStop(0,base);g.addColorStop(.24,stone);g.addColorStop(1,ink);
  box(c,0,164,480,124,g);
  const wet=['island','harbor','noir'].includes(plan.biome);
  if(wet)for(let j=0;j<48;j++){
    const x=(plan.stamp+j*511+Math.round(4*Math.sin(tick/14+j)))%489;
    box(c,x,168+j%45*2,3+j%19,1,trim+'60');
  }
  for(let j=0;j<12;j++){
    const x=j*57-Math.round(44*offset)%57;
    panel(c,x,164,13,124,stone,edge);
    for(let i=0;i<5;i++){
      const y=166+i*24;
      slope(c,x+4,y,x+13,y+15,base,3);
      box(c,x+2,y,9,1,trim+'83');
    }
  }
  track(c,plan,cab,offset,tick);
  scenicCar(c,plan,axis,Math.round(rail(level)),tick);
  const fore=Math.round(112*offset)%110;
  for(let j=0;j<6;j++){
    const x=j*110-fore;
    panel(c,x,279,112,12,stone,edge);
    for(let n=0;n<7;n++)box(c,x+6+n*14,283,8,2,n===0?trim:base);
    panel(c,x+4,272,8,10,base,trim);
  }
  // The next switch is framed separately from the train's current position.
  box(c,axis+pitch-18,162,36,2,mint);
  box(c,axis+pitch-18,271,36,2,mint);
  if(['noir','neon'].includes(plan.biome))for(let j=0;j<32;j++){
    const y=Math.round((j*91+tick*3)%142),x=(j*243+plan.stamp)%480;
    slope(c,x,y,x-2,y+7,'#c6fbff62');
  }
}
