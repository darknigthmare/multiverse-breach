const ink='#070f21',silver='#d6edf9',gold='#ffd276',red='#ff586c';
export function tile(c,u,v,w,h,tint){
  c.fillStyle=tint;c.fillRect(u,v,w,h);
}
export function lens(c,u,v,r,tint){
  for(let dy=-r+2;dy<r;dy+=2){
    const d=r-Math.abs(dy);
    tile(c,u-d,v+dy,d*2,2,tint);
  }
}

// A wall-sized automaton with a common eye and nine reversible pairs
// of tools. Work in four-pixel blocks centred on the top two rows.
export function drawWarden(c,mode,colors,phase){
  const plate=colors.coat,shadow=colors.shade,edge=colors.stitch;
  const glow=phase===3?red:phase===1?silver:gold;
  c.save();
  c.translate(416,60);c.scale(4,4);
  const box=(...args)=>tile(c,...args);
  function blade(u,v,length,tint){
    box(u-2,v-1,5,length+2,ink);box(u-1,v,3,length,tint);box(u-1,v,1,length,silver);
  }
  for(const sign of [-1,1]){
    c.save();c.scale(sign,1);
    // Segment chain from the core to the district-specific weapon.
    box(6,-4,36,10,ink);
    for(let i=0;i<6;i++){
      box(8+6*i,-3,5,7,shadow);box(8+6*i,-3,5,2,plate);box(9+6*i,-3,2,1,edge);
    }
    switch(mode){
      case 'defense':
        for(let i=0;i<7;i++)blade(28+i*4,-12+i,24-2*i,i===3?glow:plate);
        break;
      case 'duel':
        for(let i=0;i<14;i++)box(27+3*i,8-i,5,5,ink);
        for(let i=0;i<14;i++)box(28+3*i,9-i,4,3,i<4?plate:silver);
        blade(41,-1,14,glow);
        break;
      case 'outage':
        for(let i=0;i<3;i++){
          const u=27+i*14;
          blade(u,-11,19,plate);box(u-4,-6+i,9,10,ink);box(u-3,-5+i,7,8,shadow);
          box(u-5,3+i,11,2,glow);box(u-1,5+i,3,2,gold);
        }
        break;
      case 'freight':
        for(let i=0;i<5;i++)box(31+i*5,-3-i,6,6,plate);
        blade(55,-7,15,edge);box(48,3,15,8,ink);box(49,4,13,5,shadow);
        for(let i=0;i<3;i++)box(50+i*4,5,2,3,gold);
        break;
      case 'signal':
        for(let i=0;i<5;i++){
          blade(25+7*i,-6-(i%3)*3,12+(i%3)*6,plate);
          box(24+7*i,-7-(i%3)*3,3,2,glow);
        }
        break;
      case 'surge':
        for(let i=0;i<2;i++){
          const u=29+i*18;
          box(u-8,-10,16,20,ink);box(u-6,-8,12,16,shadow);
          for(let j=0;j<4;j++)box(u-6,-7+4*j,12,2,plate);
          lens(c,u,0,6,glow);
        }
        break;
      case 'stealth':
        for(let i=0;i<7;i++)blade(23+4*i,-3-i,16-(i%3)*3,i%2?shadow:plate);
        break;
      case 'ascent':
        for(let i=0;i<5;i++){
          const u=26+7*i;
          blade(u,-10+i*2,12,plate);box(u-1,3+i*2,3,3,glow);
        }
        break;
      case 'glide':
        for(let i=0;i<6;i++)box(19+i*7,-10+i*3,45-i*6,3,i%2?plate:shadow);
        break;
    }
    // Shoulder plates fold outward once the first two seals are armed.
    for(let i=0;i<4;i++){
      const u=8+3*i+(phase-1)*3;
      blade(u,-11+i,24-3*i,i===1?glow:plate);
    }
    c.restore();
  }
  lens(c,0,0,14,ink);lens(c,0,0,12,plate);lens(c,0,0,10,shadow);
  lens(c,0,0,8,ink);lens(c,0,0,6,glow);
  box(-1,-3,2,6,ink);box(-3,-2,2,2,'white');
  if(phase===1){box(-10,-2,20,4,ink);box(-9,-1,18,2,edge);}
  c.restore();
}
