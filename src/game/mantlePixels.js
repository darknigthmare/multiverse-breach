// The offline workshop and runtime share this self-contained pixel loom.
// 64 × 56 cells. Collar at (32,12), hem at y=48, yoke width 16 units.
// The back is always below the hero. The clasp is always above the chest.
export function mantlePixels(item,phase,front){
  const w=64,h=56,pixels=new Uint8Array(w*h),frame=phase&3;
  const {cut,guest,mark,fold,pattern}=item;
  const flutter=[0,2,1,-1][frame],lift=[0,-1,-2,0][frame];
  const lean=(fold%5)-2,rag=fold%4,shine=[7,8,7,6][frame];
  function dot(x,y,c){
    x=Math.round(x)+32;y=Math.round(y)+12;
    if(x>=0&&x<w&&y>=0&&y<h)pixels[x+w*y]=c;
  }
  function line(c,x0,y0,x1,y1){
    const steps=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));
    for(let i=0;i<=steps;i++)dot(x0+(x1-x0)*i/steps,y0+(y1-y0)*i/steps,c);
  }
  function poly(c,...p){
    for(let y=-10;y<41;y++){
      const crossings=[];
      for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
        const y0=p[j+1],y1=p[i+1];
        if((y0<=y && y1>y)||(y0>y && y1<=y))
          crossings.push(p[j]+(p[i]-p[j])*(y-y0)/(y1-y0));
      }
      crossings.sort((a,b)=>a-b);
      for(let i=0;i<crossings.length;i+=2)
        for(let x=Math.ceil(crossings[i]);x<=crossings[i+1];x++)dot(x,y,c);
    }
    for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)line(c,p[j],p[j+1],p[i],p[i+1]);
  }
  function gem(x,y,r,c=6){
    poly(c,x,y-r,x+r,y,x,y+r,x-r,y);
    line(8,x,y-r,x-r,y);line(7,x-r,y,x,y+r);
    dot(x,y,shine);
  }
  const rigid=['pod','flare','ivy'].includes(cut);
  if(!front){
    const tip=-17-lean-flutter;
    if(cut==='rampart'){
      // Folded shield with enamel ribs, flared pauldrons and a vented skirt.
      for(const s of [-1,1]){
        const end=(s<0?22+lean+flutter:14)*s;
        poly(2,0,3,s*10,-1,s*14,6,end,25+lift,s*13,33+lift,0,28);
        for(let j=0;j<3;j++){
          const x=s*(4+3*j),toe=Math.round(end*(.46+.24*j));
          poly(3+j%2,x-2,3,x+2,3,toe+2,25+lift-j*2,toe,29+lift-j*2,toe-2,25+lift-j*2);
          line(6,x,7,toe,24+lift-j*2);dot(toe,26+lift-j*2,8);
        }
        poly(5,s*6,1,s*(13+rag),-3,s*16,3,s*12,8,s*4,7);
        line(7,s*(13+rag),-3,s*6,1);
        line(3,s*6,4,s*14,2);
      }
    }else if(cut==='wing'||cut==='leaf'||cut==='ivy'){
      for(const s of [-1,1]){
        // Flight feathers, overlapping leaves or paired chassis fins.
        const count=cut==='wing'?5:4;
        for(let n=count-1;n>=0;n--){
          const tx=s*((cut==='wing'?24:21)+lean-n*3+flutter);
          const ty=(cut==='wing'?-5:2)+n*(cut==='wing'?8:9)+lift+rag;
          const cx=s*(10-n),cy=2+n*2;
          const bend=cut==='ivy'?5:2;
          poly(3+n%2,s*2,5,cx,cy,tx,ty,tx-s*bend,ty+5,cx,cy+7,s*3,11);
          line(5,cx,cy,tx,ty);
          line(6,cx,cy+3,tx-s*2,ty+2);
          if(cut!=='wing')line(7,tx-s*4,ty+3,tx-s*5,ty+6);
          dot(tx,ty,8);
        }
        if(cut==='leaf')gem(13*s,10+lift,2);
      }
    }else if(cut==='ribbon'||cut==='tide'){
      const sea=cut==='tide';
      if(sea){
        poly(3,-4,1,-10,5,tip,17,tip-6,23,tip,25,tip-3,31,-13,28,-9,34,8,26,4,0);
        line(6,tip+2,18,tip-4,23);
        line(8,tip-4,23,tip+4,23);
      }
      for(let n=0;n<3;n++){
        const end=tip-6+5*n+Math.round(Math.sin((frame+n)*Math.PI/2)*2);
        const y=12+n*10+lift;
        const turn=end+3+n;
        poly(2+n%2,-3,1,-11,2+n*4,turn, y-6,end,y,turn+6,y-2,turn+7,y-6,-6,9+n*3);
        line(5,-9,3+n*4,turn,y-6);line(6,turn,y-6,end,y);
        line(7,end,y,turn+6,y-2);
        gem(turn+5,y,1);
      }
      poly(4,4,1,10,9,14+flutter,21,10,24,5,16);
      line(6,10,9,14+flutter,21);
    }else if(cut==='dial'||cut==='pod'){
      // The rotating brass markers are attached to a rigid broken hoop.
      for(const s of [-1,1]){
        const d=15+lean+(s<0?2:0),b=cut==='pod'?19:25;
        poly(2,0,4,s*12,1,s*d,10,s*(d-2),b,s*8,b+5,0,b);
        for(let n=0;n<(cut==='pod'?2:3);n++){
          const x=s*(n*5+7),y=3+n*3;
          poly(4,x-s*3,y,x+s*2,y-2,x+s*3,y+10,x,y+17-n*3,x-s*3,y+10);
          line(5,x-s*3,y,x+s*2,y-2);line(6,x,y+5,x,y+12-n*2);
        }
        const radius=d+3;
        for(let n=0;n<=38;n++){
          const ang=(n/38-.5)*1.98;
          const x=s*radius*Math.cos(ang),y=8+radius*Math.sin(ang);
          line(n%5?6:8,x-s,y,x,y);
          if((n+frame)%10===0)line(7,x,y,x+2*s,y);
        }
        gem((radius+1)*s,8+flutter,2);
      }
    }else if(cut==='prism'||cut==='flare'||cut==='kiln'){
      const fire=cut==='kiln';
      for(const s of [-1,1])for(let n=0;n<3;n++){
        const x=s*(21-n*5+lean+flutter),y=(fire?3:-5)+n*10+lift;
        const neck=s*(4+n);
        poly(2,neck,3,x,y,x-s*2,y+12,neck+s*4,25+n*3,neck,13);
        poly(4,neck,6,x,y,neck+s*3,20+n*2);
        line(6,x,y,neck+s*3,20+n*2);
        line(5,neck,6,x,y);
        if(fire)line(7,x-s*2,y+7,neck+s*4,24+n*3);
        else gem(x-s*2,y+5,2);
      }
    }else{
      // Layered paper leaves held by a wax clasp.
      for(let n=0;n<4;n++){
        const turn=tip+n*7;
        const end=turn+flutter-(n%2?7:2),y=28+n%2*6+lift;
        poly(3+n%2,-6+n*3,1,turn+6,10,end,y,turn+8,y-5,3+n,6);
        line(6,turn+6,10,end,y);line(8,end,y,turn+8,y-5);
        for(let j=0;j<3;j++)line(5,end+2+j,y-4-3*j,end+4+j,y-5-3*j);
      }
    }
    // A suspension cord with a counterweight, or a hinged strut for the
    // mechanical backs. Read its reach and drop from the original pattern measurements.
    const reach=-(15+pattern[0]%9)+flutter,weight=30+pattern[3]%9+lift;
    const knee=reach+pattern[1]%5-2;
    poly(2,-7,4,knee,19,reach,weight,reach+2,weight-2,knee+3,18,-5,4);
    line(6,-6,4,knee+1,19);line(7,knee+1,19,reach,weight);
    if(rigid){
      poly(4,knee-2,16,knee+1,13,knee+4,17,knee+2,21,knee-2,19);
      line(7,knee-2,16,knee+2,20);
    }
    gem(reach,weight,1+pattern[2]%3);
    // A hand-set hem length and seam shift differentiate the cuts.
    const left=-12-lean+flutter,drop=31+lift-rag;
    if(!rigid){
      poly(3,-4,4,left+4,16,left,drop,left+5,drop-4,-1,17,1,9);
      line(5,-4,6,left+4,16);line(6,left+4,16,left,drop);
      line(7,left,drop,left+4,drop-3);gem(left+1,drop+2,1);
    }
  }else if(rigid){
    for(const s of [-1,1]){
      poly(3,s*4,4,s*8,0,s*11,3,s*9,8,s*5,7);
      line(6,s*5,3,s*8,1);gem(s*8,5,1);
    }
  }else{
    // Raised asymmetric collar over the near shoulder. The face is above
    // this panel and the source arm and weapon remain visible to the right.
    poly(2,-7,0,-1,2,6,0,4,6,0,10,-5,7);
    poly(4,-8,0,-1,3,7,0,5,3,0,6,-6,4);
    line(5,-8,0,-1,3);line(7,-1,3,6,0);
    if(cut==='rampart'||cut==='kiln'||cut==='dial'){
      poly(3,-10,1,-6,-2,-3,0,-5,6,-10,7,-12,4);
      line(8,-10,1,-6,-2);line(6,-11,4,-5,2);
      line(4,-9,6,-5,5);
      if(cut==='dial')gem(-8,3,2);
      poly(3,-5,5,0,8,4,5,3,12,0,15,-4,12);
      line(6,-4,10,0,12);line(5,0,12,3,10);
    }else{
      const swing=[0,1,0,-1][frame];
      const tail=-5-lean+swing;
      poly(3,-7,0,-4,3,-4,9,tail,16+rag,tail-3,13,-8,6);
      line(6,-7,1,-6,7);line(6,-6,7,tail,16+rag);
      if(guest)gem(tail,16+rag,1);
    }
  }
  if(front){
    // 5×5 emblem sewn onto a dark backing, bright stitches on the clasp.
    for(let y=0;y<5;y++)for(let x=0;x<5;x++)
      dot(x-3,y+3,mark[y]&(16>>x)?(x===frame?shine:7):2);
    line(5,-3,8,1,8);
    if(guest){dot(-2,9,6);dot(0,9,6);}
  }
  // One-pixel outline. Expand from the original mask exactly once.
  const source=pixels.slice();
  for(let i=w;i<source.length-w;i++)if(!source[i] && (source[i-1]||source[i+1]||source[i-w]||source[i+w]))pixels[i]=1;
  return pixels;
}

export function mantleColors(item,palette){
  const asRgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const valid=s=>/^#[\da-f]{6}([\da-f]{2})?$/i.test(s);
  const dark=asRgb('#090e1f'),white=asRgb('#f8ffff');
  const cloth=asRgb(item.cloth),thread=asRgb(item.thread);
  const base=valid(palette?.primaryColor)?asRgb(palette.primaryColor):asRgb(item.accent);
  const seam=valid(palette?.secondaryColor)?asRgb(palette.secondaryColor):cloth;
  const body=mix(cloth,base,item.guest ? .32 : .4);
  return [null,dark,mix(dark,seam,.52),mix(body,dark,.24),body,mix(body,white,.42),mix(thread,body,.25),thread,white];
}

export function paintMantleLayer(ctx,item,phase,front,palette,x=0,y=0){
  const cells=mantlePixels(item,phase,front),colors=mantleColors(item,palette);
  for(let i=0;i<cells.length;){
    const key=cells[i],u=i%64,v=Math.floor(i/64);
    let count=1;
    while(count+u<64 && key===cells[i+count])count++;
    if(key){
      ctx.fillStyle='rgb('+colors[key].join(',')+')';
      ctx.fillRect(x+u,y+v,count,1);
    }
    i+=count;
  }
}
