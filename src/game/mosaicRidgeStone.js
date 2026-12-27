import { ridgeX,ridgeY,ridgeWidth } from './mosaicRidges.js';
import { courtGlass } from './mosaicCourtGlass.js';
import { gradient,halo,mix,line,poly,rect,oval,ink,cream,mint,honey } from './mosaicLaneStructure.js';
import { paintDistrictSky } from './districtSkyline.js';
import { RELIEF,AIR,REFLECTION,BLOOM } from './sceneOptics.js';
import { surfacePattern } from './stageLighting.js';

export const ridgeSize=[2512,1648];
const [w,h]=ridgeSize;
const sides=[-1,-ridgeWidth,1,ridgeWidth];
const edges=[[-32,0],[0,-16],[32,0],[0,16]];
const salt=(seed,a)=>(Math.imul(seed^Math.imul(a,338027),2654435761)>>>0);
export const ridgePoint=(plan,a)=>[w/2+32*(ridgeX(a)-ridgeY(a)-6),252+16*(ridgeX(a)+ridgeY(a))-10*plan.height[a]];
export function ridgePick(plan,x,y){
  let nearest=null,d=1.1;
  for(const a of plan.tiles){
    const [u,v]=ridgePoint(plan,a),gap=Math.abs(x-u)/32+Math.abs(y-v)/16;
    if(gap<d){nearest=a;d=gap;}
  }
  return nearest;
}

export function paintRidgeHorizon(c,plan,material,effects){
  const [night,dusk,fog,accent,fire,deep]=plan.view.palette;
  const sea=material.coastal||['reef','port','delta'].includes(plan.view.basin);
  const lava=material.theme==='infernal';
  const base=sea?mix(deep,'#086780',.32):lava?mix(deep,'#a02816',.6):mix(deep,ink,.2);
  rect(c,0,0,w,h,gradient(c,350,h,base,mix(ink,night,.35)));
  c.save();
  c.scale(w/432,672/144);
  paintDistrictSky(c,{universe:plan.world});
  c.restore();
  rect(c,0,410,w,263,gradient(c,410,667,base+'00',base));
  const shine=sea?mint:lava?'#ff8b38':fog;
  const axis=plan.view.sun[0]*w/864;
  for(let k=0;k<820;k++){
    const n=salt(plan.seed,k),x=n%w,y=528+(n>>>12)%(h-528);
    if(sea||lava){
      const size=5+(n>>>15)%55;
      const color=Math.abs(x-axis)<y*.23?fire:shine;
      rect(c,x,y,size,1+n%3,color+(n%6?'2d':'7d'));
      rect(c,x-4,y+3,size*.7,2,ink+'54');
      if(lava&&n%4===0)halo(c,x,y,18+n%44,honey,'54');
    }else{
      const r=1+(n%3);
      rect(c,x,y,r,r,(n%5?shine:fire)+'99');
      if(n%31===0)halo(c,x,y,16,accent,'7f');
    }
  }
  if(effects&AIR){
    halo(c,axis,426,625,fire,'4a');
    for(let i=0;i<6;i++){
      const drift=(i-3)*60;
      poly(c,gradient(c,180,980,fog+'23',dusk+'00'),[axis+drift,136],[axis+drift+33,136],
        [axis+drift*4+72,965],[axis+drift*4-132,965]);
    }
  }
}

// Only exposed edges get dressed: ashlar on the climbs, alternating
// expansion joints on metal decks, tiny lights on the outer parapets.
function wall(c,plan,a,i,layer,depth,stone,face,trim,n){
  const [u,v]=edges[i], [b,d]=edges[(i+1)%4];
  const base=mix(i===2?face:stone,ink,.24);
  poly(c,gradient(c,v,v+depth,base,mix(base,ink,.64)),[u,v-1],[b,d-1],[b,d+depth],[u,v+depth]);
  c.save();
  c.transform((b-u)/32,(d-v)/32,0,1,u,v);
  for(let j=0;j<depth;j+=10){
    rect(c,0,j+9,32,1,ink+'92');
    rect(c,((j+layer*10)%20)?8:24,j,1,9,ink+'75');
    rect(c,0,j+1,32,1,cream+'15');
  }
  if(depth>19){
    rect(c,0,depth-5,32,5,ink+'a0');
    rect(c,0,4,32,2,trim+'98');
    if(n%4===0){
      rect(c,11,6,10,depth-6,ink+'86');
      rect(c,12,8,7,9,trim);
      rect(c,14,9,3,7,cream);
    }
    if(depth>37){
      rect(c,3,15,4,depth-21,stone);
      rect(c,4,16,1,depth-25,trim+'91');
      rect(c,23,15,4,depth-21,stone);
    }
  }
  c.restore();
}

function trimEdge(c,i,trim,post){
  const [u,v]=edges[i],[b,d]=edges[(i+1)%4];
  line(c,ink,4,[u,v],[b,d]);
  line(c,trim,1.8,[u,v-1],[b,d-1]);
  if(post){
    for(const [x,y] of [[u,v],[b,d]]){
      rect(c,x-2,y-13,5,13,ink);
      rect(c,x-1,y-13,2,12,trim+'a9');
      rect(c,x-3,y-15,7,3,trim);
    }
    line(c,ink,3,[u,v-11],[b,d-11]);
    line(c,cream+'bb',1,[u,v-12],[b,d-12]);
  }
}
function stamp(c,rows,trim){
  c.save();
  c.transform(2,1,-2,1,0,-9);
  rows.forEach((v,j)=>{
    for(let i=0;i<9;i++)if(v&(1<<i))rect(c,i,j,1,1,trim);
  });
  c.restore();
}
export function ridgeFloor(c,plan,material,effects){
  const [,dusk,fog,accent,fire,deep]=plan.view.palette;
  const {floor,ground,height}=plan;
  const glass=courtGlass(plan.world);
  const metal=['truss','cable'].includes(material.bridge.kind);
  const snow=material.theme==='snow',wood=material.bridge.kind==='trestle';
  const face=mix(deep,dusk,.6),stone=mix(face,snow?'#c2dcec':wood?'#ba825d':fog,snow?.75:.49);
  const trim=mix(cream,fire,.61),curb=mix(cream,accent,.6);
  const grain=effects&RELIEF?surfacePattern(c):null;
  c.lineJoin='round';
  for(const a of ground){
    const [x,y]=ridgePoint(plan,a);
    const n=salt(plan.seed,a);
    c.save();c.translate(x,y);
    const exposed=sides.map(step=>!floor[a+step]);
    const high=height[a];
    const plank=floor[a]===4,plaza=floor[a]===3||floor[a]===5;
    const support=13+high*10;
    for(const i of [2,3]){
      const layer=high-height[a+sides[i]];
      const depth=exposed[i]?support:Math.max(1,layer*10);
      if(depth>1)wall(c,plan,a,i,high,depth,stone,face,curb,n+i);
    }
    const tone=plank?mix(face,metal?curb:'#df905d',.54):plaza?mix(stone,trim,.18):stone;
    const mid=mix(tone,ink,(n%11)*.014+(floor[a]===1?.06:.02));
    poly(c,ink,[-33,0],[0,-17],[33,0],[0,17]);
    poly(c,mid,...edges);
    if(grain)poly(c,grain,...edges);
    line(c,cream+'56',1.45,[-31,0],[0,-15],[31,0]);
    line(c,ink+'a9',1.2,[-31,0],[0,15],[31,0]);
    if(plank||wood&&!plaza||metal&&n%7===0){
      const r=floor[a-1]&&floor[a+1]?1:-1;
      for(let j=-12;j<=12;j+=6){
        line(c,ink+'68',1,[j-15,(j+15)*r*.5],[j+15,(j-15)*r*.5]);
        line(c,cream+'47',1,[j-15,(j+15)*r*.5+1],[j+15,(j-15)*r*.5+1]);
      }
    }else if(plaza||n%12===0){
      line(c,ink+'70',1,[-24,0],[0,12],[24,0],[0,-12],[-24,0]);
      if(n%6===0)stamp(c,glass,trim+'9e');
      else poly(c,trim+'ab',[-4,0],[0,-2],[4,0],[0,2]);
    }
    for(let i=0;i<4;i++){
      if(exposed[i])trimEdge(c,i,plank?trim:curb,plank||i<2&&n%3===0);
      else if(height[a+sides[i]]>high){
        // Three flush treads lead uphill. The high edge is drawn last when
        // the slope faces away from the viewer.
        const [u,v]=edges[i],[b,d]=edges[(i+1)%4];
        for(let j=0;j<3;j++){
          const dx=-(u+b)*.082*j,dy=-(v+d)*.082*j;
          line(c,ink+'ae',3,[u+dx,v+dy],[b+dx,d+dy]);
          line(c,trim+'c4',1,[u+dx,v+dy-1],[b+dx,d+dy-1]);
        }
      }
    }
    c.restore();
  }
  for(const a of ground){
    if(floor[a]===5||a%8||sides.every(k=>floor[a+k]))continue;
    const [x,y]=ridgePoint(plan,a);
    const dir=sides.findIndex(k=>!floor[a+k]),[u,v]=edges[dir],[b,d]=edges[(dir+1)%4];
    const px=x+(u+b)*.49,py=y+(v+d)*.49;
    rect(c,px-2,py-22,5,23,ink);
    rect(c,px-4,py-23,9,11,ink);
    rect(c,px-2,py-21,5,7,cream);
    rect(c,px-5,py-24,11,2,trim);
    if(effects&BLOOM)halo(c,px,py-17,35,trim);
  }
}

// Sunward shadings and mirrored silhouettes stay in a separate layer so the
// unlit architectural cutouts remain exportable at their original colours.
export function ridgeCast(c,plan,props,clock,material,effects){
  const water=material.coastal||['reef','port','delta'].includes(plan.view.basin);
  for(const p of props){
    const {x,y,w:width,h:height,image,base}=p;
    const rise=base||height;
    if(effects&REFLECTION&&water){
      c.save();c.translate(x,y+30);c.scale(1,-.54);
      c.globalAlpha=.35;
      c.drawImage(image,-width/2,-rise,width,height);
      c.restore();
    }
    if(effects&RELIEF){
      c.save();c.translate(x,y+4);
      c.transform(1,0,clock.phase===1?.32:clock.phase===0?.81:-.72,.24,0,0);
      c.globalAlpha=.32;
      c.drawImage(p.shadow,-width/2,-rise,width,height);
      c.restore();
    }
    oval(c,x,y,width*.38,Math.min(26,width*.125),ink+'70');
  }
}
