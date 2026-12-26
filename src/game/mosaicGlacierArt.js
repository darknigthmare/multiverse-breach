// Polar night. Work at 32 pixels per tile, in the coordinates of the
// interior brushes. The two sides share a mirrored shoreline.
const snow='#efffff', frost='#adeffd', ice='#65c5e1', blue='#3379a7', deep='#173863', ink='#0b2241';

function dome(b,x,y,r){
  const {box,disc,haze}=b;
  // Stagger the joints between courses and let the ends follow the dome.
  for(let h=0;h<=r;h++){
    const span=Math.round(Math.sqrt(r*r-h*h)*1.3);
    const seam=h%4===0;
    box(x-span,y-h,2*span+1,1,seam?blue:frost);
    if(!seam){
      box(x-span,y-h,Math.floor(span*.45),1,ice);
      box(x,y-h,span,1,snow);
      for(let j=x-span;j<x+span;j++){
        if((j+Math.floor(h/4)*4)%9===0)box(j,y-h,1,1,ice);
      }
    }
  }
  // The barrel entrance stands in front of the dome, on the snow shelf.
  disc(x-3,y-2,8,blue);
  disc(x-2,y-2,8,snow);
  box(x-10,y-2,17,5,frost);
  disc(x-2,y-2,6,deep);
  box(x-8,y-2,13,5,deep);
  disc(x-2,y-2,4,'#e76b35');
  box(x-6,y-2,9,5,'#ffb34e');
  box(x-5,y,7,3,'#ffef9e');
  haze(x-2,y,13,'#ffac447c');
  box(x-8,y+3,13,1,'#ffda88');
}

export function glacierSkyline(b){
  const {box,disc,haze,random,seed}=b;
  for(const [i,tint] of [ink,'#183563','#284b7e','#467da0','#68adc0','#9cdbdb'].entries()){
    box(0,i*4,416,5,tint);
  }
  // A pair of folded aurora curtains, with each column fading upwards.
  for(let x=0;x<416;x++){
    const wave=Math.sin((x+seed)*.052)*4+Math.sin(x*.11)*2;
    const y=10+Math.round(wave);
    const h=7+random(7);
    box(x,y-h,1,h,'#37ffc044');
    box(x,y-5,1,5,'#31ffac73');
    box(x,y-2,1,2,'#93ffbebf');
    box(x,15-y,1,3,'#bf85ff99');
  }
  for(let i=0;i<120;i++)box(random(416),random(17),1,1,i%3?frost:snow);
  const moon=seed%2?334:79;
  haze(moon,9,26,'#a8f4ff91');
  disc(moon,9,6,snow);
  disc(moon-2,8,2,'#c7eff4');
  disc(moon+3,11,1,'#c7eff4');
  // Jagged peaks on both shores with a pale sunward face.
  for(let x=-5;x<445;x+=16+random(22)){
    const height=7+random(12);
    for(let k=0;k<height;k++){
      const left=x-Math.floor(1.35*k)-random(2);
      const ridge=x-Math.floor(.32*k)+random(3);
      box(left,24-height+k,ridge-left+1,1,k<4?frost:blue);
      box(ridge,24-height+k,x+k+3-ridge,1,k<6+random(4)?snow:ice);
    }
  }
  box(0,24,416,8,blue);
  for(let i=0;i<72;i++)box(random(416),24+random(5),random(10)+1,1,i%3?ice:frost);
  box(0,29,416,3,snow);
  for(let x=0;x<416;x+=8)box(x,27+random(3),9,3,frost);
  box(172,25,72,5,snow);
  box(219,4,5,15,blue);
  box(218,3,7,2,frost);
  dome(b,208,25,19);
  for(const x of [165,247]){
    box(x,18,2,10,deep);
    box(x-1,17,4,2,snow);
    box(x+2,19,7,3,'#ff7551');box(x+2,22,4,1,'#ff7551');
  }
}

export function glacierFloor(b,x,y){
  const {box,line,random,seed}=b;
  // Keep the ice darker than the snowbanks and collectable crystals.
  box(0,0,32,32,'#235477');
  box(1,1,31,31,(seed+x+y)%2?'#347898':'#337495');
  box(1,1,31,1,'#76e0eb5a');
  box(1,1,1,31,'#bcfcff47');
  // Specular ribbons cross tile edges continuously.
  for(let v=1;v<32;v++){
    for(let k=0;k<2;k++){
      const u=(seed+(x+y)*32+v+19*k)%113;
      const d=42-u;
      if(d<1 || d>31)continue;
      box(d,v,Math.min(k?2:6,32-d),1,k?'#c5fcff31':'#7ae2ef30');
    }
  }
  if(!random(4)){
    line(1,8,6,6,'#20487080');line(6,6,10,9,'#20487080');
    line(10,9,17,4,'#20487080');line(10,10,17,5,'#befdff62');
  }
  for(let i=0;i<4;i++)box(3+random(24),3+random(26),1+random(3),1,'#b4faff50');
}

function icicle(b,x,y,n){
  const {box}=b;
  box(x-2,y,5,2,ice);
  box(x-1,y,3,Math.floor(n*.64),frost);
  box(x,y,1,n,snow);
}

export function glacierObstacle(b){
  const {box,line,random}=b;
  box(0,0,32,32,ink);
  box(1,3,30,26,deep);
  // A block of compressed ice, with two offset courses on its front.
  for(let j=0;j<2;j++){
    const seam=j?10:21;
    const y=14+j*7;
    box(2,y,28,6,j?blue:'#479bca');
    box(2,y,28,1,j?ice:frost);
    box(seam,y,2,6,deep);box(seam+2,y,1,6,ice);
    box(28,y,2,6,'#1f5186');
    line(3,y+5,7,y+1,'#c5fffa60');
  }
  // A soft snow cap makes walls read from above at phone size.
  box(1,5,30,10,ice);
  box(2,3,28,10,frost);box(4,2,24,8,snow);
  box(3,5,25,6,snow);
  for(let x=2;x<27;x+=5){
    box(x,8+random(4),5,3,snow);
    if(!random(3))icicle(b,x+2,13,4+random(6));
  }
  if(!random(3)){
    // A small clear fracture in the front face.
    line(15,26,12,23,frost);
    line(12,23,14,19,frost);
    line(12,23,9,24,ice);
  }
  const chip=5+random(12);
  box(chip,5,5,1,frost);box(chip+6,6,2,1,frost);
  box(3,29,25,1,'#244965');
}

export function glacierSide(b,row){
  const {box,random,haze}=b;
  box(0,0,32,32,deep);
  for(let i=0;i<6;i++)box(random(9),random(32),5,1,blue);
  // Cut the cliff into uneven blue faces beneath the snow at the rim.
  for(let y=0;y<32;y+=16){
    const edge=3+random(5);
    for(let i=0;i<16;i++){
      const left=edge+Math.floor(i*.25),ridge=13+Math.floor(i*.4);
      box(left,y+i,29-left,1,blue);
      box(left+2,y+i,ridge-left-2,1,ice);
      box(ridge,y+i,23-ridge,1,'#459ecb');
      box(ridge,y+i,1,1,frost);
    }
    box(edge,y,26-edge,2,frost);
    box(edge+2,y,11,1,snow);
    icicle(b,edge+3,y+1,6+random(7));
    box(25,y,4,15,deep);
    box(24,y+1,3,14,blue);
    box(19,y,6,16,frost);
    box(18,y+3,6,11,snow);
    box(16,y+5,4,6,snow);
  }
  if(row===2||row===6){
    box(9,8,21,17,ink);box(11,10,17,13,'#aa4633');
    box(12,11,14,11,'#ff9944');box(14,12,10,9,'#fff6b8');
    for(const y of [8,22])box(8,y,22,3,deep);
    for(const x of [12,25])box(x,10,1,12,deep);
    box(9,6,20,3,snow);
    haze(19,16,14,'#ffbd546b');
  }
}

export function glacierRail(b){
  const {box,random}=b;
  // Looking downstream over the lip of the floe.
  box(0,256,416,32,deep);
  box(0,272,416,16,'#145780');
  for(let i=0;i<170;i++){
    box(random(416),272+random(16),3+random(12),1,i%4?'#308ab1':'#84dbe2');
  }
  for(let x=0;x<416;x+=8){
    const edge=261+random(5);
    box(x,256,8,edge-256,snow);
    box(x,edge-2,8,3,frost);
    box(x,edge+1,8,3,ice);
    box(x,edge+4,7,2,blue);
    if(random(3))icicle(b,x+3,edge+1,5+random(7));
  }
  for(let x=9;x<400;x+=35+random(19)){
    const y=275+random(8),w=11+random(12);
    box(x,y,w,4,blue);box(x+1,y,w-2,3,frost);box(x+4,y-1,w-9,3,snow);
  }
}
