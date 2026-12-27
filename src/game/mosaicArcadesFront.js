import { galleryPlans } from './mosaicGalleryPlans.js';
import { paintCourtGlass } from './mosaicCourtGlass.js';
import { box, panel, gem, ink, sun, red, paper, mint } from './mosaicArcadesPaint.js';

// Workshop towers flank the street window. Only their upper wall is
// visible when the entrance opens. Never cover doors or neighbouring tiles.
function tower(c,theme,shop,dir,[stone,base,edge,trim]){
  const h=46+shop.roof*2;
  panel(c,-19,-h,38,h+4,stone,trim);
  panel(c,-16,-h+3,32,h-5,base,edge);
  const post=(x,y,n)=>panel(c,x-3,y,7,n,edge,trim);
  if(theme===0){ // exposed reduction gears
    for(const [x,y,r] of [[-5,-30,10],[7,-14,7]]){
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        box(c,x+Math.round(r*Math.cos(a))-2,y+Math.round(r*Math.sin(a))-2,5,5,sun);
      }
      gem(c,x,y,r+2,edge);gem(c,x,y,r-2,ink);gem(c,x,y,3,sun);
    }
    for(const x of [-14,12])box(c,x,-h+5,2,h-12,trim);
  }else if(theme===1){ // signal mast and sails
    post(0,-h+4,h-9);
    for(let i=0;i<13;i++){
      const n=i+1;
      box(c,dir===1?3:-3-n,-38+2*i,n,2,i%4?paper:trim);
      box(c,dir!==1?3:-3-n,-42+2*i,n,2,i%3?trim:edge);
    }
    box(c,-13,-10,27,3,sun);
  }else if(theme===2){ // shelves under a copper hood
    for(let j=0;j<3;j++){
      const y=-13-j*11;
      for(let i=0;i<6;i++)box(c,-14+i*5,y-(i+j)%3,4,8+(i+j)%3,[red,trim,stone,sun][(shop.k+i+j)%4]);
      box(c,-15,y+8,30,2,ink);
    }
  }else if(theme===3){ // tied lintels and prayer ribbons
    post(-10,-40,38);post(10,-40,38);
    for(const y of [-40,-31])panel(c,-18,y,36,6,'#a5483a',sun);
    for(let i=-1;i<=1;i++)box(c,i*9-2,-25,5,12+(i+1)*3,i?paper:red);
  }else if(theme===4){ // window boxes
    for(let j=0;j<2;j++){
      const y=-11-j*18;
      for(let i=0;i<7;i++){
        const x=i*4-12;
        gem(c,x,y-6-i%3*3,6,'#31704a');
        gem(c,x,y-8-i%3*3,4,i%2?mint:'#82c955');
        if((i+shop.k)%3===0)gem(c,x,y-7,2,j?red:sun);
      }
      panel(c,-15,y,31,9,'#984d42',sun);
    }
  }else if(theme===5){ // rotating lens cradle
    post(0,-23,18);
    for(let j=0;j<5;j++)box(c,-14+j*5,-17-j*5,10,5,edge);
    gem(c,0,-28,14,ink);gem(c,0,-28,11,trim);gem(c,0,-28,8,base);gem(c,-3,-31,4,paper);
  }else if(theme===6){ // stage lighting ladders
    for(let i=0;i<5;i++){
      const n=2+(i*3+shop.roof)%7;
      for(let j=0;j<n;j++)box(c,i*6-14,-10-5*j,5,4,j>5?red:j>3?sun:mint);
    }
  }else if(theme===7){ // three exhaust stacks
    for(let i=-1;i<=1;i++){
      const y=-h+4+((i+shop.k+1)%3)*6,x=10*i;
      panel(c,x-4,y,9,-y-2,'#aa5c36',sun);
      for(const d of [0,7])box(c,x-5,y+d,11,3,trim);
    }
  }else if(theme===8){ // vertical lightboxes
    for(const x of [-11,0,11]){
      panel(c,x-4,-41,9,38,ink,x?trim:red);
      for(let i=0;i<3;i++)gem(c,x,-34+i*11,3,x?mint:sun);
    }
  }else{ // crenellations and embrasures
    for(let j=0;j<3;j++){
      panel(c,j*13-18,-h+2,10,10,edge,trim);
      box(c,j*11-13,-31,4,20,ink);
      box(c,j*11-13,-27,4,5,sun);
    }
  }
  panel(c,-19,-h-3,38,6,edge,trim);
  panel(c,-20,0,40,6,edge,paper);
}

export function paintFront(c,plan,shop){
  const world=plan.room.world,theme=galleryPlans[world][0];
  const [stone,base,edge,trim]=plan.palette;
  for(const side of [-1,1]){
    c.save();c.translate(side*61,0);
    tower(c,theme,shop,side,plan.palette);c.restore();
  }
  // The trade mark of the lit atrium is repeated on the canopy.
  for(const side of [-1,1]){
    panel(c,side*49-13,6,27,27,stone,trim);
    paintCourtGlass(c,world,side*49-1,18,2,sun,paper);
  }
  for(let i=0;i<7;i++){
    const x=i*22-77,y=51;
    panel(c,x,y-2,22,10,base,edge);
    box(c,x+3,y+1,15,2,i===shop.k*2+1?sun:trim);
  }
}

export function paintSill(c,plan,shop){
  const [stone,base,edge,trim]=plan.palette;
  // Facing the pavement, the three decorative panels also mark which
  // till is inside. This stays visible near the counter and under the roof.
  for(let i=0;i<3;i++){
    const x=(i-1)*70,light=i===shop.k?sun:trim;
    panel(c,x-34,61,69,22,base,edge);
    panel(c,x-31,63,63,17,stone,light);
    for(const side of [-1,1]){
      const left=x+(side<0?-27:9);
      for(let y=66;y<76;y+=4)box(c,left,y,19,2,y===70?light:edge);
    }
    if(i===shop.k)paintCourtGlass(c,plan.room.world,x,71,1,light,paper);
    else gem(c,x,71,4,edge);
  }
}
