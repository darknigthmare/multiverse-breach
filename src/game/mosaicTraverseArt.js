import { paintDistrictHorizon } from './rooftopArt.js';
import { paintBlock,streetColours } from './mosaicStreetFronts.js';
import { streetWidth,streetY,span } from './mosaicTraverse.js';
import { cream,ink,honey,mint,rect,oval,line,poly,gradient,halo,mix } from './mosaicLaneStructure.js';
import { paintScout } from './mosaicInteriorPieces.js';
import { drawCitySky } from './mosaicWeatherArt.js';
import { paintTram,partyColours } from './mosaicTramArt.js';
import { surfacePattern } from './stageLighting.js';
import { RELIEF,AIR,BLOOM,REFLECTION } from './sceneOptics.js';

export const traverseSize=[960,540];
const [W,H]=traverseSize,archW=1620;
function sheet(doc,width,height,paint){
  const node=doc.createElement('canvas');
  node.width=width;node.height=height;
  const c=node.getContext('2d');
  c.lineCap=c.lineJoin='round';
  paint(c);
  return node;
}
function road(c,plan,tones,lane,clock){
  const {shade,rim,glint,mid,dark,night,effects}=tones;
  const rural=['forest','shrine','meadow','garden','highland','village'].includes(lane.biome);
  const wet=['rain','salt','tide','ice','mist'].includes(clock.weather)||['island','harbor'].includes(lane.biome);
  const roadColour=rural?mix(mid,'#ba854d',.54):mid;
  const day=(clock.minute-720)/720*Math.PI;
  const dx=Math.sin(day)*35;
  const y=x=>streetY(plan,x);
  // Lit risers and separate step joints follow every ramp exactly.
  for(let x=0;x<streetWidth;x+=24){
    const v=y(x),u=y(x+24);
    const terrace=(d,w,fill)=>poly(c,fill,[x-.75,v+d],[x+24.5,u+d],[x+24.5,u+d+w],[x-.75,v+d+w]);
    terrace(3,H,dark);
    terrace(-6,13,rim);terrace(-4,10,roadColour);terrace(3,4,glint);
    terrace(7,21,x%48?shade:roadColour);
    terrace(9,18,shade+'61');terrace(27,3,roadColour);terrace(31,2,shade);
    line(c,dark,2,[x,v+11],[x,v+26]);line(c,rim,1,[x+2,v+11],[x+2,v+24]);
    rect(c,x+8,v+14,4,4,ink);rect(c,x+9,v+14,2,2,rim);
    if(wet&&(effects&REFLECTION))line(c,cream+'aa',1,[x,v-4],[x+14,u-3]);
    if(x%48===0){
      const x2=x+48,b=y(x2);
      poly(c,shade,[x,v+41],[x2,b+41],[x2,b+53],[x,v+53]);
      line(c,mid,1,[x+2,v+43],[x2,b+43]);
      for(let j=0;j<3;j++)line(c,glint+'4a',2,[x+17+5*j,v+36],[x+14+5*j,v+40]);
    }
  }
  for(const block of plan.blocks){
    const {at,rail,half,bit}=block,v=block.y;
    for(const dir of [-1,1]){
      const x=at+dir*164,b=y(x);
      rect(c,x-13,b+38,26,H,shade);rect(c,x+3,b+41,9,H,dark);
      rect(c,x-19,b+39,38,10,mid);rect(c,x-18,b+40,33,1.5,rim);
      for(let t=0;t<3;t++)rect(c,x-7,b+52+23*t,7,3,mid);
      rect(c,x-26,b+30,52,5,ink);
      if(rural)for(let k=0;k<11;k++){
        const s=(k*43+lane.stamp)%38;
        line(c,mid,3,[x+k*3,b+37],[x-11+k*4,b+65+s]);
        oval(c,x+k*3,b+47+s,7,4,glint+'85');
      }
    }
    const tone=bit?partyColours[block.address]:mix(glint,rim,.8);
    const isWood='eghjwqy'.includes(block.kind);
    const pillar=isWood?mix(roadColour,'#af7948',.52):mid;
    for(const dir of [-1,1]){
      const x=at+dir*(half-53),w=isWood?14:20;
      const foot=x-w*.5,len=v-rail-24;
      const cap=rail+21;
      line(c,dark,7,[x,cap+66],[at-dir*37,cap+30]);
      line(c,pillar,3,[x,cap+66],[at-dir*37,cap+30]);
      rect(c,foot-2,cap,w+4,len+2,dark);
      rect(c,foot,cap,w*.7,len,pillar);
      rect(c,foot+2,cap,2,len,rim);
      rect(c,foot+w*.4,cap,2,len,shade);
      rect(c,foot-6,v-19,w+12,14,dark);
      for(const z of [cap+18,cap+37,v-20,v-12]){
        rect(c,foot-4,z,w+8,5,dark);rect(c,foot-3,z,w+5,2,pillar);
        rect(c,foot-2,z,4,2,rim);
      }
      if(bit)rect(c,foot+w/2-3,v-17,6,3,tone);
    }
    if(effects&RELIEF){
      c.save();
      c.globalAlpha=.5;
      rect(c,at-span/2,streetY(plan,at)+57,span,177,surfacePattern(c));
      c.restore();
      poly(c,ink+'96',[at-half,v+1],[at+half,v+1],[at+half+dx,v+5],[at-half+dx,v+5]);
    }
    for(const dir of [-1,1]){
      const x=at+dir*(half-12);
      line(c,dark,10,[x,rail+2],[x-dir*43,rail+49],[x-dir*74,rail+49]);
      line(c,mid,4,[x,rail+2],[x-dir*43,rail+49],[x-dir*74,rail+49]);
      rect(c,x-3,rail-30,6,30,ink);
      rect(c,x-3,rail-29,2.4,29,rim);
      if((effects&BLOOM)&&bit)halo(c,x,rail-32,29,tone);
      rect(c,x-5,rail-37,10,10,dark);rect(c,x-4,rail-36,8,7,tone);
    }
    const x=at-half;
    rect(c,x-6,rail-5,half*2+12,24,ink);
    rect(c,x-3,rail-3,half*2+6,5,tone);
    rect(c,x,rail+3,half*2,9,mid);
    for(let n=x+7;n<at+half-5;n+=13)rect(c,n,rail+5,8,5,dark);
    rect(c,x,rail+14,half*2,2,tone);
    if(bit){
      // The centre lights mark the physical bonus zone, ±32 pixels.
      rect(c,at-33,rail-4,66,8,cream);
      for(const dir of [-1,1])for(let n=0;n<3;n++){
        const u=at+dir*(41+n*11);
        line(c,tone,3,[u+dir*4,rail+3],[u,rail+7],[u+dir*4,rail+11]);
      }
    }
  }
  if(effects&RELIEF)rect(c,0,500,streetWidth,40,surfacePattern(c));
  const below=wet?mix(shade,'#357a87',.26):dark;
  rect(c,0,470,streetWidth,70,gradient(c,470,H,below+'00',below));
  if(wet&&(effects&REFLECTION)){
    for(let x=0;x<streetWidth;x+=3){
      const v=y(x),dy=470-v;
      const n=(x/3)%7;
      rect(c,x,480+n*7,4+n*2,1.3,dy<83?(n%2?glint+'59':honey+'4c'):rim+'2e');
    }
  }
  rect(c,0,434,streetWidth,H-434,gradient(c,434,H,ink+'00',mix(ink,dark,night)));
}

export function traverseLayers(doc,lane,plan,sky){
  const tones=streetColours(lane,sky),{clock,effects}=sky;
  const backdrop=sheet(doc,archW,H,c=>{
    c.scale(archW/864,H/288);
    paintDistrictHorizon(c,lane.world);
    const x=80+(clock.minute+1200)%1440/1440*704;
    const y=42+clock.twilight*33;
    if(effects&AIR){
      const colour=clock.night>.7?mint:cream;
      halo(c,x,y,163,colour,'63');
      for(let j=0;j<7;j++){
        const u=x-275+51*j;
        poly(c,colour+'12',[x-9,y],[x+4,y],[u+36,253],[u,253]);
      }
    }
    rect(c,0,0,864,288,gradient(c,0,288,ink+'00',ink+'94'));
  });
  const fronts=sheet(doc,streetWidth,H,c=>{
    for(const block of plan.blocks)paintBlock(c,lane,block,tones);
  });
  const walkway=sheet(doc,streetWidth,H,c=>road(c,plan,tones,lane,clock));
  const lights={landmarks:[],sites:plan.stops.map(b=>({x:b.at,y:b.rail}))};
  const car=sheet(doc,166,154,c=>{c.translate(83,111);paintTram(c,lane,plan.west?'D':'R',[0,1]);});
  return {backdrop,fronts,walkway,car,lights,plan,tones,sky};
}

export const streetCamera=(x,west=false)=>Math.round(Math.max(0,Math.min(x-(west?W-326:326),streetWidth-W)));
function badge(c,u,v,tone,text){
  rect(c,u-18,v-15,36,30,ink);
  rect(c,u-17,v-14,34,28,tone);
  rect(c,u-15,v-12,30,24,ink);
  c.fillStyle=tone;c.font='bold 18px system-ui';c.textAlign='center';c.fillText(text,u,v+7);
}
function messenger(c,plan,s,look,still,ghost=false){
  const {x,y,face,on}=s,v=streetY(plan,x),jump=on===null;
  const dir=face===1?2:6;
  c.save();
  if(ghost)c.globalAlpha=.4;
  if(!ghost){
    const floor=plan.blocks[Math.floor(x/span)];
    const base=y<=floor.rail&&Math.abs(floor.at-x)<=floor.half?floor.rail:v;
    oval(c,x,base,24-Math.min(11,(base-y)/14),5,'#030915a6');
    halo(c,x,y-33,61,ink,'aa');
    if(s.boost&&!still){
      for(let k=0;k<6;k++){
        const a=x-face*(19+k*7),b=y-12-(3*s.tick+k*17)%47;
        line(c,k%2?mint:honey,2,[a,b],[a+face*16,b]);
      }
    }
  }
  c.translate(Math.round(x),Math.round(y));
  if(!still&&jump)c.rotate(face*Math.min(.11,Math.max(-.15,-s.vy*.012)));
  const row=s.finish?11:still?0:jump?s.vy<0?2:7:s.step?1+Math.floor(s.step/14):0;
  if(!look.walker&&face===-1)c.scale(-1,1);
  c.scale(1.43,1.43);c.translate(0,-25);
  paintScout(c,look,{row,direction:dir});
  c.restore();
}
// On consecutive balcony jumps the courier can rise almost to y=0.
// Ease into vertical tracking, leaving the skyline at infinite distance.
// Even the lowest balcony (359) stays in the frame at full lift.
export function streetLift(y){
  const above=Math.max(0,192-y);
  return Math.round(above<64?above*above/128:above-32);
}
export function paintTraverse(c,layers,s,look,{still=false,ghost=null,preview=null}={}){
  const {plan,backdrop,fronts,walkway,lights,car,sky:{effects,weather,clock}}=layers;
  const x=streetCamera(s.x,plan.west),u=Math.round((archW-W)*x/(streetWidth-W));
  c.save();
  c.drawImage(backdrop,u,0,W,H,0,0,W,H);
  const lift=streetLift(s.y);
  c.translate(0,lift);
  c.drawImage(fronts,x,0,W,H,0,0,W,H);
  c.translate(-x,0);
  drawCitySky(c,clock,{x,y:0},lights,s.tick/60,still,weather);
  c.drawImage(walkway,x,0,W,H,x,0,W,H);
  if(clock.night){
    c.globalAlpha=clock.night*.13;rect(c,x,-lift,W,H,ink);c.globalAlpha=1;
  }
  const t=still?0:s.tick;
  if(effects&BLOOM){
    for(const block of plan.stops){
      if(block.at<x-170||block.at>x+W+170)continue;
      const tint=s.mask&block.bit?mint:partyColours[block.address];
      for(const side of [-1,1]){
        const a=block.at+side*(block.half-12);
        halo(c,a,block.rail-33,37,tint,'75');
      }
    }
  }
  const exitX=plan.endX;
  if(exitX+124>x&&x+W>exitX-124){
    const v=streetY(plan,exitX);
    // Park a little inside the line, so the courier cannot hide the cabin.
    const sign=s.mask===7?mint:honey;
    const dock=exitX-plan.dir*56;
    rect(c,exitX-4,v-151,8,157,ink);
    rect(c,exitX-2,v-148,3,150,sign);
    badge(c,exitX,v-153,sign,s.finish?'✓':plan.west?'←':'→');
    oval(c,dock,v-6,57,9,'#061428b8');
    c.drawImage(car,dock-83*1.31,v-111*1.31-16,166*1.31,154*1.31);
    // Keep the finish marker aligned with the actual collision threshold.
    for(let i=0;i<6;i++)for(let j=0;j<2;j++)
      rect(c,exitX-6+6*j,v+1+i*6,6,6,(i+j)%2?ink:sign);
  }
  for(const block of plan.stops){
    const {at,rail,bit,address}=block;
    if(at<x-72||at>x+W+72)continue;
    const done=s.mask&bit;
    const col=done?mint:partyColours[address];
    const y=rail-41+Math.sin(.094*t+block.i)*3;
    if(effects&BLOOM)halo(c,at,y,61,col,'80');
    if(!done){
      poly(c,ink,[at-22,y-15],[at+22,y-15],[at+22,y+15],[at-22,y+15]);
      rect(c,at-20,y-12,40,25,col);
      line(c,ink,2,[at-20,y-11],[at,y+2],[at+20,y-11]);
      oval(c,at,y+1,7,7,ink);oval(c,at,y+1,5,5,honey);
      badge(c,at,rail-87,col,String(address+1));
    }else{
      badge(c,at,rail-87,col,(s.perfect&bit)?'★':'✓');
    }
  }
  if(preview){
    const tone=preview.perfect?cream:mint;
    for(const [a,b] of preview.points){
      oval(c,a,b,4,4,ink);oval(c,a,b,2.4,2.4,tone);
    }
    const a=preview.x,b=preview.y;
    line(c,ink,7,[a-8,b-15],[a,b-7],[a+8,b-15]);
    line(c,tone,3,[a-8,b-15],[a,b-7],[a+8,b-15]);
  }
  if(ghost&&Math.abs(ghost.x-s.x)>19&&ghost.x>x-70&&ghost.x<x+W+70){
    messenger(c,plan,ghost,look,still,true);
  }
  messenger(c,plan,s,look,still);
  c.restore();
  return x;
}
