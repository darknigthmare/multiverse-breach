import { courtGlass } from './mosaicCourtGlass.js';
import { districtHorizon } from './architecturalHorizons.js';
import { landscapeBrushes } from './horizonBrushes.js';
import { paintOriginalHorizon } from './originalHorizons.js';

const tau=Math.PI*2;
function stream(seed){
  let n=seed;
  return size=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)*size;
}

// 0,0 is the roof terrace. Negative y is always up. Architectural ornaments
// are sized for the same coordinates on the panorama, in the lens and in PNGs.
function roof(b,{style,seed}){
  const {rect,poly,ellipse,glow,bulb,place,line,path,linear,crystal,
    light,night,ink,fire,deep,dusk,accent,fog}=b;
  const copper=linear([light,fire,dusk],-60,-5);
  const slate=linear([dusk,deep,ink],-47,1);
  function wall(x,y,w,h){
    rect(deep,x,y,w,h);rect(ink,x+w*.67,y,w*.33,h);
    rect(dusk,x+1,y+1,3,h);rect(accent,x,y,w,1.3);
    rect(ink,x-2,y+2,w+4,3);
  }
  function bars(x,y,w,n=4){
    for(let i=0;i<n;i++)rect(i%3?accent:fire,x,y+i*5,w,2);
  }
  function flag(x,y){
    line(ink,3,x,y+21,x,y-2);line(light,1,x,y+21,x,y-2);
    poly(fire,x,y,x+25,y+3,x+18,y+8,x+22,y+12,x,y+9);
    line(light,1.5,x,y,x+21,y+3);
    bulb(x,y,1.8);
  }
  function dome(w,h){
    ellipse(slate,0,0,w,h);
    for(let i=0;i<=4;i++)ellipse(dusk,0,0,i*w/4,h,1.7);
    ellipse(accent,0,0,w,h,2);
    rect(ink,-w-3,-7,2*w+6,10);rect(fire,-w-3,-7,2*w+6,1.7);
  }
  function tower(x,top,spear){
    wall(x-16,top,32,-top+2);
    for(let i=-1;i<=1;i++)rect(deep,x+i*11-4,top-5,8,7);
    if(spear){
      poly(deep,x-20,top,x,top-25,x+20,top);
      poly(dusk,x-20,top,x,top-25,x-2,top);
      line(accent,1.4,x-20,top,x,top-25);
    }
    for(let i=-1;i<=1;i++)rect(i?fire:accent,x-2+7*i,top+10,3,-top-17);
  }
  b.c.save();
  b.c.beginPath();b.c.rect(-128,-160,256,161);b.c.clip();
  switch(style){
    case 'a':
      for(let j=-1;j<2;j++)place(j*37,0,()=>{
        const h=j?35:59;
        rect(ink,-22,-h,44,h+1);rect(dusk,-20,-h,40,h-1);
        rect(deep,-20,-h+6,40,h-7);
        rect(fire,-21,-h,42,2);
        ellipse(accent,0,-h+20,13);
        rect(accent,-13,-h+19,26,h-18);rect(deep,-12,-h+24,24,h-24);
        for(let i=-1;i<=1;i++)line(light,1,i*5,-h+18,i*5,0);
        line(ink,2,-16,-h+1,-16,0);
      });
      break;
    case 'b':
    case 't':
      wall(-32,-21,64,23);
      tower(-30,-36,style==='t');tower(30,-36,style==='t');
      path(ink,'M-11 0 V-10 Q0 -26 11 -10 V0Z');
      line(fire,1.5,-11,0,-11,-10,0,-17,11,-10,11,0);
      if(style==='b')flag(-9,-36);
      else {
        line(fire,2,-30,-58,-30,-75,-41,-68,-18,-68);
        bulb(-30,-61,3);
      }
      break;
    case 'c':
      wall(-23,-68,46,71);
      poly(deep,-32,-65,0,-88,31,-65);
      line(accent,2,-32,-65,0,-88,31,-65);
      ellipse(ink,0,-45,21);
      ellipse(fire,0,-45,19);ellipse(deep,0,-45,16);
      place(0,-45,()=>{
        for(let i=0;i<12;i++){
          rect(light,-.7,-15,1.4,3);b.c.rotate(tau/12);
        }
        line(fire,2,0,-11,0,0,8,4);bulb(0,0,2);
      });
      line(fire,1,1,-24,1,-8);ellipse(fire,1,-9,4);
      rect(ink,-27,-13,54,4);
      break;
    case 'd':
    case 'o':
    case 'g': {
      const garden=style==='g';
      if(garden){
        ellipse(linear([accent,dusk,deep],-43,0),0,0,51,43);
        path(ink,'M-2 0 Q4 -17 -7 -28 Q-19 -25 -29 -38 Q-9 -42 1 -21 Q8 -41 26 -36 Q23 -21 5 -19 L2 0Z');
        for(let i=1;i<=4;i++)ellipse(ink+'ba',0,0,13*i,44,1.8);
        ellipse(light,0,0,52,44,1.6);line(ink,2,-43,-21,44,-21);
        rect(ink,-9,-47,18,4);line(light,2,-9,-48,9,-48);
      }else{
        dome(43,50);
        if(style==='o'){
          place(0,-29,()=>{
            rect(ink,-16,-10,68,20);rect(dusk,-14,-8,64,15);
            rect(accent,-9,-8,55,2);rect(ink,14,-10,4,20);rect(fire,42,-12,8,24);
            ellipse(ink,51,0,5,12);ellipse(accent,52,0,2,9);
          },1,-.59);
        }else{
          line(ink,5,0,-49,0,-74);line(light,2,0,-49,0,-74);
          ellipse(ink,0,-67,8);bulb(0,-67,6);
        }
      }
      break;
    }
    case 'f':
      wall(-32,-18,68,19);
      for(const x of [-29,21]){
        const y=x<0?-53:-42;
        poly(deep,x-12,0,x-8,y,x+8,y,x+12,0);
        rect(dusk,x-6,y,4,-y);
        rect(ink,x-11,y-3,22,6);rect(fire,x-11,y+2,22,2);
        for(let i=0;i<3;i++)rect(i===1?fire:accent,x-10,y+9+i*11,20,2.4);
        for(let i=0;i<6;i++)ellipse(dusk+'64',x+i*i*.74,y-10-6*i,6+i*2,5+i);
      }
      break;
    case 'h':
    case 'i':
      wall(-42,-46,35,47);wall(-3,-27,46,28);
      if(style==='i') {
        wall(6,-53,31,54);
        line(ink,3,19,-51,19,-72);bulb(19,-58,4);
        bars(9,-49,25,9);rect(ink,28,-52,4,52);
      }else{
        wall(14,-39,26,40);bars(18,-30,18,3);
        rect(fire,20,-21,2,21);
      }
      bars(-37,-39,26,7);rect(ink,-20,-46,2,46);
      break;
    case 'j':
      for(let i=0;i<3;i++){
        const w=66-15*i,y=-7-18*i;
        wall(-w*.54,y-6,w*1.08,13);
        bars(-w*.41,y,w*.82,1);
        place(0,y-3,()=>{
          const crest='M-'+w+' -5 Q-'+w*.64+' 2 0 -18 Q'+w*.56+' 1 '+w+' -5';
          path(slate,crest+' L'+w*.9+' 1 Q-2 -3 -'+w*.92+' 1Z');
          path(accent,crest,1.25);
          line(ink,1.7,-w*.94,1,w*.94,1);
          for(const d of [-1,1])bulb(w*.93*d,-3,1.1);
        });
      }
      line(ink,3,0,-61,0,-78);bulb(0,-66,3);
      break;
    case 'l':
      poly(light,-19,0,-11,-50,11,-50,19,0);
      poly(deep,0,0,0,-50,11,-50,19,0);
      for(let i=1;i<4;i++)rect(i===1?accent:dusk,-16,-i*12,32,5);
      wall(-18,-65,36,22);poly(deep,-23,-65,0,-79,23,-65);
      glow(0,-55,23,fire);
      poly(light+'6b',-5,-56,-90,-71,-97,-54,-4,-54);
      rect(fire,-14,-62,28,15);ellipse(light,0,-55,6);
      for(let i=-2;i<=2;i++)line(ink,1,i*10,-50,i*10,-42);
      rect(ink,-22,-50,44,2);rect(ink,-22,-43,44,3);
      break;
    case 'n':
    case 'x':
      for(const x of [-37,37])rect(ink,x-3,-28,6,30);
      wall(-52,-51,104,39);rect(ink,-49,-48,98,33);
      for(let j=-6;j<=6;j++){
        const height=28-3*Math.abs(j);
        rect(j%2?accent:fire,7*j-2.5,-16-height,5,height);
        rect(light,7*j-2.5,-16-height,5,1.5);
      }
      if(style==='x'){
        line(ink,3,0,-50,0,-69);bulb(0,-64,5);
        for(const z of [-1,1])line(ink,1,z*44,-12,z*37,0);
      }
      break;
    case 'p':
      for(let i=-5;i<=5;i+=2){
        wall(i*9-4,-28,8,29);
        rect(fog,i*9-3,-23,1.5,23);
      }
      poly(deep,-60,-27,0,-55,60,-27);
      line(accent,2,-60,-27,0,-55,60,-27);
      rect(copper,-55,-28,110,3);
      crystal(0,-37,8,light);
      break;
    case 'q':
      line(ink,4,0,0,0,-69);flag(0,-66);
      line(ink,2,-56,0,0,-57,58,0);line(ink,3,-39,-51,38,-30);
      path(copper,'M-36 -50 L-3 -41 L-3 -6 L-47 -20 Q-36 -27 -36 -50Z');
      path(light,'M4 -39 L35 -30 Q31 -16 47 -5 L4 -3Z');
      rect(ink,-54,-6,111,8);rect(fire,-54,-7,111,2);
      break;
    case 'r':
      for(let i=0;i<3;i++){
        const x=i*31-31,top=[-36,-19,-25][i];
        wall(x-7,top,14,-top);rect(dusk,x-6,top+6,2,-top-7);
        if(!i){rect(ink,x-12,top-4,24,7);rect(fog,x-12,top-4,23,2);}
        else poly(deep,x-7,top,x+2,top-6,x+6,top);
      }
      for(let j=0;j<3;j++)rect(j%2?night:ink,-48-4*j,-6+3*j,96+8*j,3);
      break;
    case 'v':
      wall(20,-36,12,37);
      poly(deep,-61,0,-10,-42,10,-42,61,0);
      for(let i=0;i<7;i++)rect(i%2?dusk:ink,-53+7*i,-6-5*i,106-14*i,2);
      poly(ink,-21,0,0,-35,21,0);
      line(accent,1.7,-64,0,-10,-43,10,-43,64,0);
      ellipse(fire,0,-20,7);line(ink,1.5,-7,-20,7,-20);line(ink,1.5,0,-28,0,-11);
      break;
  }
  b.c.restore();
  rect(ink,-63,-2,126,5);
  rect(seed%2?fire:accent,-63,-2,126,1.6);
}

function house(b,scene,building){
  const {x,y,scale,seed,style,k}=building;
  const {place,line,rect,ellipse,poly,path,bulb,light,ink,fire,deep,dusk,night,accent,linear}=b;
  const roll=stream(seed),w=45+seed%14,height=(236-y)/scale;
  const glass='highxno'.includes(style),timber='jvlq'.includes(style),colour=k===1?fire:accent;
  place(x,y,()=>{
    const walls=linear([dusk,deep,ink],0,height-8);
    rect(walls,-w,0,w*2,height);
    poly(night,w-12,0,w+16,-3,w+16,height,w-12,height);
    poly(ink,w+16,-3,w+21,1,w+21,height,w+16,height);
    rect(ink,-w,2,w*2,4);rect(deep,-w-4,9,w*2+9,4);
    if(!glass&&!timber)for(let j=0;j<10;j++){
      rect(ink+'6a',-w,6+j*6,2*w-12,1);
      for(let i=0;i<5;i++)rect(ink+'6a',-w+i*18+(j%2)*9,6+j*6,1,6);
    }
    for(const z of [-1,1]){
      const xx=z*(w-17)-5;
      rect(ink,xx-12,6,23,height);
      for(let i=0;i<3;i++){
        const wx=xx-10+i*7;
        for(let j=14;j<height-10;j+=13){
          const fill=roll(4)>1?colour:dusk;
          rect(fill,wx,j,5,9);
          rect(light+'74',wx,j,5,1.3);
          if(glass)rect(deep,wx,j+5,5,1.4);
        }
      }
      rect(deep,xx-13,6,2,height);
      if(timber)for(let j=9;j<height-19;j+=15)line(ink,1.5,xx-13,j,xx+9,j+17);
    }
    for(let i=0;i<4;i++)rect(i%2?dusk:accent+'a4',w-8+i*6,7,3,height-11);
    if(height>67){
      path(ink,'M-13 '+height+' V64 Q0 44 13 64 V'+height+'Z');
      line(dusk,2,-13,height,-13,64,0,55,13,64,13,height);
      rect(fire,-9,63,18,3);
    }
    rect(deep,-22,5,44,43);
    if(k===1){
      // Read the same nine panes left to right as on the physical shopfront.
      rect(ink,-20,7,40,40);rect(dusk,-17,10,34,34);
      const grid=courtGlass(scene.world);
      for(let j=0;j<9;j++)for(let i=0;i<9;i++){
        const on=!!(grid[j]&(1<<(8-i)));
        rect(on?(i+j<7?light:colour):night,-15.5+i*3.5,11+j*3.5,3.2,3.2);
      }
    }else{
      for(let i=-1;i<=1;i++){
        const a=i*12;
        ellipse(ink,a,22,5,8);rect(ink,a-5,22,10,18);
        rect(i?dusk:fire,a-3,20,6,18);rect(ink,a-5,26,10,1.5);
        rect(ink,a-5,32,10,1.5);
      }
    }
    rect(ink,-w-5,47,2*w+12,5);rect(fire,-w-5,47,2*w+12,1);
    for(const z of [-1,1]){
      const u=z*(w-3)-5;
      rect(ink,u-3,5,5,height);
      bulb(u,9,1.7);
      if(!glass){
        poly(deep,u,12,u+6,12,u+6,41,u+3,36,u,42);
        rect(colour,u+1,13,4,19);
      }
    }
    roof(b,building);
  },scale);
}

// Two approaches span the gap between the three doors. The deck sits
// behind all three buildings, below their target points at every elevation.
function crossing(b,scene,west,east){
  const {line,rect,poly,ellipse,bulb,night,dusk,accent,deep,fire,ink,place}=b;
  const span=east.x-west.x;
  const iron=['city','expo','ash'].includes(scene.basin);
  const sail=['reef','port','mist'].includes(scene.basin);
  const h=174+(west.seed%18);
  place(west.x,h,()=>{
    if(iron){
      for(let n=0;n<12;n++){
        const step=span/12,x=n*step;
        line(ink,3,x,0,x+step/2,17,x+step,0);
        line(dusk,1.5,x+1,0,x+step/2,15);
      }
      line(ink,3,0,17,span,17);line(accent,1.3,0,15,span,15);
      for(let i=0;i<4;i++)rect(ink,span/2+45-i*5,18,2,47);
      if(scene.biome==='metro'||scene.biome==='neon'||scene.biome==='noir'){
        for(let j=-1;j<2;j++){
          const x=span/2+j*42-21;
          rect(deep,x,-18,41,17);
          rect(ink,x,-16,41,13);
          for(let i=0;i<5;i++)rect(i%2?accent:fire,x+2+8*i,-13,5,7);
          rect(accent,x,-17,41,1.3);
        }
      }
    }else if(!sail){
      const size=span/5;
      for(let j=0;j<5;j++){
        const x=j*size;
        rect(night,x,0,size+1,10);
        rect(ink,x-6,9,12,56);
        rect(dusk,x-5,10,3,52);
        poly(night,x,8,x+size*.5,8,x,32);
        poly(night,x+size*.5,8,x+size,8,x+size,32);
        line(accent,1.2,x+7,23,x+size*.5,9,x+size-7,23);
      }
    }else{
      for(const d of [-1,1]){
        const a=span/2+d*(span/2-61);
        rect(ink,a-4,-28,8,90);
        bulb(a,-29,2.1);
        line(ink,1.5,a,-28,a+d*41,-2);
        line(ink,1.5,a,-28,a-d*42,0);
        ellipse(dusk,a,8,9,4);
      }
      for(let n=0;n<=18;n++){
        const x=61+(span-122)*n/18;
        const arc=j=>-29+25*Math.sin(Math.PI*j/18);
        line(ink,1.1,x,0,x,arc(n));
        if(n)line(ink,2,x-(span-122)/18,arc(n-1),x,arc(n));
      }
    }
    rect(ink,0,-3,span,7);rect(fire,0,-3,span,1.4);
    for(let j=0;j<=16;j++){
      const x=span*j/16;
      rect(ink,x,-10,1.5,9);
      if(j%4===0)bulb(x,-10,1.6);
    }
    line(deep,1.3,0,-10,span,-10);
  });
}

export function paintRooftops(b,scene){
  const {room}=scene;
  const {rect,deep,dusk,place,poly}=b;
  for(let i=0;i<2;i++)crossing(b,scene,room[i],room[i+1]);
  for(const block of room){
    // Widen the foothold at the quay. Never cut the tower at the waterline
    // when the monument is requested independently for the race renderer.
    place(block.x,208,()=>{
      poly(deep,-113,23,-91,3,-47,-13,42,-7,97,5,115,23);
      rect(dusk,-92,2,187,1.7);
    });
    house(b,scene,block);
  }
}

function localSky(b,scene){
  const {biome,sun:[x,y,r],seed}=scene;
  const {line,ellipse,rect,place,poly,bulb,light,ink,fire,deep,dusk,accent,fog}=b;
  const roll=stream(seed),has=(...types)=>types.includes(biome);
  if(has('dream','orbital','lab')){
    ellipse(accent+'8e',x,y,r*1.65,r*.28,2.7,-.29);
    ellipse(light+'aa',x,y,r*2.08,r*.35,.7,-.29);
    ellipse(deep,x+1.53*r,y-.5*r,r*.18);
    for(let i=0;i<5;i++){
      const u=roll(832),v=roll(64);
      line(accent+'92',1,u-16,v+15,u,v);bulb(u,v,1.3);
    }
  }else if(has('noir','metro','neon','foundry')){
    for(let j=0;j<125;j++){
      const u=roll(874),v=roll(155);
      line(accent+'36',.92,u,v,u-5,v+13);
    }
    for(let n=0;n<2;n++){
      const u=32+roll(748),v=29+roll(34);
      poly(ink+'86',u-36,v+4,u-11,v-3,u+15,v-4,u+34,v,u+23,v+3,u-11,v+6);
      rect(fire,u-21,v+3,33,1.3);
    }
  }else if(has('cavern')){
    for(let j=-1;j<46;j++){
      const u=j*20,h=roll(33)+6;
      poly(deep,u-11,0,u+17,0,u+3,h);
      line(accent,1,u+13,0,u+3,h);
    }
  }else if(has('volcanic')){
    for(const dir of [-1,1]){
      const u=dir<0?86:743,v=72+roll(36);
      poly(dusk,u-140,234,u-15,v,u+10,v,u+144,234);
      for(let j=0;j<8;j++)ellipse(deep+'74',u+dir*j*j,v-7-j*8,j*3+13,6+j);
      line(fire,3,u-21,v+12,u-12,v,u+11,v,u+25,v+19);
      line(fire,1.6,u,v,u+7,v+29,u-6,v+49);
    }
  }else if(has('shrine','garden','forest','village','meadow')){
    for(let n=0;n<72;n++){
      const tone=has('garden','shrine')?'#ffd3cf':fog;
      ellipse(tone+'b6',roll(864),roll(110),1+roll(2.4),1.2,0,roll(Math.PI));
    }
  }else if(has('arena','stage')){
    for(let i=0;i<7;i++){
      const u=90+roll(672),dest=roll(864);
      poly(i%2?light+'25':accent+'46',u,211,dest,0,dest+54,0);
    }
  }else{
    for(let i=0;i<14;i++){
      place(roll(864),32+roll(69),()=>{
        line(deep+'cf',1.7,-7,0,-3,.5,0,4,3,1,7,-1);
      },.4+roll(.83),roll(.5)-.25);
    }
  }
}

export function paintDistrictHorizon(c,world,layer='all'){
  const scene=districtHorizon(world);
  if(!scene)return false;
  if(!scene.room)return paintOriginalHorizon(c,world,layer);
  const b=landscapeBrushes(c,scene);
  c.save();
  c.beginPath();c.rect(0,0,864,288);c.clip();c.lineJoin='round';c.lineCap='round';
  if(layer==='all'||layer==='sky'){b.sky();localSky(b,scene);}
  if(layer==='all'||layer==='distance')b.distance();
  if(layer==='all'||layer==='monument')paintRooftops(b,scene);
  if(layer==='all'||layer==='quay')b.quay();
  if(layer==='all'||layer==='reflection')b.reflection();
  c.restore();
  return true;
}
