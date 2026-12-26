import {drawHuntBeast} from './huntArt.js';

// Original triptych drawn directly at the requested size. All coordinates
// refer to the 900 x 540 cartoon. Each lancet is an independent clipping path.
export function drawGlass(canvas,site,mask=7,gilded=false,only=-1,finish=null){
  const c=canvas.getContext('2d');
  const {color,biome,material}=site;
  const dawn=finish==='dawn',dusk=finish==='dusk';
  const base=material.base;
  const shade=dawn?'#512738':dusk?'#171c46':material.shade;
  const light=dawn?'#f78752':dusk?'#51459c':material.light;
  let seed=127;
  for(const a of site.universe)seed=(Math.imul(seed,97)+a.codePointAt(0))>>>0;
  let stream=seed;
  const rng=n=>Math.floor((stream=(Math.imul(stream,1664525)+1013904223)>>>0)/4294967296*n);
  const gold=dawn?'#ffdc88':dusk?'#beceff':gilded?'#ffe786':'#e7bd77';
  const hot=dawn?'#ff5434':dusk?'#b384ff':gilded?'#ff9b32':'#ed7274';
  const ice=dawn?'#fff793':dusk?'#70e1ff':gilded?'#f6c55c':color;
  const ink='#070f21',pale='#fff1ce';
  const has=(...names)=>names.includes(biome);
  const water=has('harbor','island','dream','frost');
  const woods=has('shrine','garden','forest','meadow','village','highland');
  const roofs=has('village','shrine','temple','citadel','ruins');
  const metals=has('foundry','orbital','lab','neon','metro','noir','arena','stage');
  const path=(p,fill,stroke=ink,w=1.6)=>{
    if(fill){c.fillStyle=fill;c.fill(p);}
    if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p);}
  };
  const poly=(a,fill,stroke=ink,w=1.6)=>{
    const p=new Path2D();p.moveTo(a[0],a[1]);
    for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);
    if(fill)p.closePath();
    path(p,fill,stroke,w);
  };
  const disc=(x,y,r,f,s=ink,w=1.5)=>{const p=new Path2D();p.arc(x,y,r,0,Math.PI*2);path(p,f,s,w);};
  const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h);};
  const kite=(x,y,w,h,f,s=ink)=>poly([x,y-h,x+w,y,x,y+h,x-w,y],f,s);
  const fade=(a,b,y,h)=>{
    const g=c.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,a);g.addColorStop(1,b);return g;
  };
  const arch=(x,r,top,bottom)=>{
    const p=new Path2D();
    p.moveTo(x-r,bottom);p.lineTo(x-r,top+r*1.22);
    p.quadraticCurveTo(x-r,top+r*.52,x,top);
    p.quadraticCurveTo(x+r,top+r*.52,x+r,top+r*1.22);
    p.lineTo(x+r,bottom);p.closePath();return p;
  };
  function rosette(x,y,r,count,angle){
    c.save();c.translate(x,y);c.rotate(angle);
    for(let i=0;i<count;i++){
      c.rotate(2*Math.PI/count);
      const w=r*2.7/count;
      poly([0,-r,-w,-r*.52,0,-r*.19,w,-r*.52],i%2?light:shade,gold,1);
      poly([0,-r*.86,-w*.61,-r*.53,0,-r*.29,w*.61,-r*.53],i%2?ice:hot);
    }
    disc(0,0,r*.3,ink,gold,2);kite(0,0,r*.15,r*.23,pale,gold);
    c.restore();
  }
  function landmark(x,y,w,h,k){
    if(woods && k%3){
      poly([x-4,y,x-2,y-h*.6,x+2,y-h*.6,x+4,y],ink);
      for(let j=2;j>=0;j--){
        const top=y-h+j*h*.23;
        const b=w*(.6+j*.21);
        poly([x,top,x-b,top+h*.47,x,top+h*.39,x+b,top+h*.47],j===1?base:shade);
        poly([x,top,x-b,top+h*.47,x,top+h*.39],light);
      }
    }else if(water && k%2){
      rect(x-1,y-h,3,h,ink);
      poly([x-3,y-h+10,x-w,y-12,x-4,y-16],gold);
      poly([x+3,y-h*.75,x+w*.82,y-19,x+4,y-15],hot);
      poly([x-w-10,y-12,x+w+10,y-12,x+w-5,y,x-w+7,y],shade);
    }else{
      const top=y-h;
      poly([x-w,top+9,x,top,x+w,top+9,x+w,y,x-w,y],shade);
      poly([x,top,x+w,top+9,x+w,y,x,y],ink);
      for(let row=top+18;row<y-8;row+=11){
        rect(x-w+4,row,w*.46,3,rng(3)?ice:base);
        rect(x+4,row,w*.44,3,rng(3)?base:gold);
      }
      if(roofs||!metals){
        poly([x-w-9,top+13,x,top-23,x+w+9,top+13,x,top+6],hot);
        poly([x,top-23,x+w+9,top+13,x,top+6],shade);
        if(roofs)poly([x-w-9,top+9,x,top-10,x+w+9,top+9],null,gold,2);
      }else{
        rect(x-2,top-19,4,22,ink);kite(x,top-21,4,7,hot);
        if(k%2)rect(x-w-2,top+9,2,h*.75,ice);
      }
    }
  }
  // The actual spire and hall chosen for the district, redrawn in lead
  // and enamel. The two sides of the triptych need different skylines.
  function monument(x,y,kind){
    c.save();c.translate(x,y);
    const line=(a,b,d,e,tone=gold,w=2)=>poly([a,b,d,e],null,tone,w);
    const stone=(x,y,w,h,tone)=>{rect(x-2,y-2,w+4,h+4,ink);rect(x,y,w,h,tone);};
    const roof=(y,w,h)=>poly([-w,y-8,-w*.53,y-11,0,y-h,w*.53,y-11,w,y-8,w*.75,y,-w*.75,y],hot,gold,2);
    function pillars(n,h,span){
      for(let j=0;j<n;j++){
        const sx=span*(j/(n-1)-.5);
        stone(sx-5,-h,10,h,base);rect(sx-4,-h,2,h,gold);
        stone(sx-8,-h-4,16,6,gold);
      }
    }
    function beacon(h,w){
      poly([-w,0,-w*.6,-h,w*.6,-h,w,0],base,gold,2);
      poly([0,0,0,-h,w*.6,-h,w,0],shade);
      for(let j=-h+10;j<-5;j+=18)rect(-w*.32,j,5,8,ice);
    }
    switch(kind){
      case 'wheel':case 'clock':case 'mill':case 'lens':case 'station':
        beacon(104,kind==='station'?55:27);
        disc(0,-115,52,ink,gold,4);
        rosette(0,-115,49,kind==='mill'?5:kind==='lens'?8:12,seed%5);
        if(kind==='clock'||kind==='station'){
          disc(0,-115,30,shade,gold);
          line(0,-115,-12,-122,pale,4);line(0,-115,7,-138,pale,3);
        }else if(kind==='lens')disc(0,-115,23,ice,gold,4);
        break;
      case 'ship':case 'sails':case 'crane':case 'bridge':
        for(const a of [-1,1]){
          stone(32*a-3,-122,6,122,base);
          if(kind==='bridge'){
            poly([32*a,-118,82*a,-46,32*a,-46,0,-68],light,gold);
            rect(-87,-56,174,13,ink);
          }else if(kind==='crane'){
            line(32*a,-122,-45*a,-66,gold,6);
            stone(-76,-116,152,6,hot);rect(68*a,-112,2,63,ice);kite(68*a,-49,5,10,hot);
          }else{
            poly([32*a,-134,72*a,-33,32*a,-40],ice,gold);
            poly([28*a,-110,28*a,-33,1*a,-33],hot);
          }
        }
        if(kind==='ship'||kind==='sails'){
          poly([-88,-36,-35,-20,22,-20,87,-35,53,-1,-64,-1],shade,gold,3);
          for(let j=-55;j<62;j+=18)disc(j,-12,3,ice);
        }
        break;
      case 'dish':case 'planet':case 'dome':case 'arena':case 'theatre':case 'spring':
        if(kind==='planet'||kind==='dish'){
          disc(0,-113,45,base,gold,2);
          for(const d of [1,-1]){
            c.save();c.translate(0,-113);c.rotate(d*.51);
            const ring=new Path2D();ring.ellipse(0,0,80,15,0,0,2*Math.PI);
            path(ring,null,ink,7);path(ring,null,d===1?ice:gold,3);
            disc(76,4,6,pale);c.restore();
          }
        }else{
          disc(0,-51,62,shade,gold,3);
          for(let j=-2;j<3;j++)line(0,-113,j*28,-46,ice,2);
          kite(0,-116,7,17,hot);
        }
        stone(-70,-59,140,59,shade);
        pillars(kind==='arena'?9:5,54,118);break;
      case 'gate':case 'temple':case 'archive':case 'cathedral':case 'stairs':case 'tunnel':case 'bunker':
        stone(-65,-76,130,76,shade);
        path(arch(0,24,-72,0),ink,gold,2);
        kite(0,-37,10,25,ice);
        for(const dx of [-50,50]){stone(dx-8,-109,16,108,base);kite(dx,-116,9,24,hot,gold);}
        roof(-81,78,kind==='cathedral'?68:37);
        for(let j=0;j<4;j++)stone(-29-j*7,-18+j*6,58+j*14,4,light);
        break;
      case 'tree':case 'garden':case 'field':case 'specimen':case 'crystal':case 'glass':case 'network':
        for(let j=-2;j<=2;j++){
          const h=140-Math.abs(j)*29;
          line(0,-4,34*j,-h,ink,11);line(0,-4,34*j,-h,gold,3);
          if(['crystal','glass'].includes(kind))kite(28*j,-h+23,25,54,j%2?hot:ice,gold);
          else if(kind==='network'||kind==='specimen')rosette(31*j,-h,22,6,j);
          else{
            disc(31*j,-h+7,27,base,gold,2);
            kite(31*j,-h+6,10,21,ice);
          }
        }
        stone(-39,-17,78,17,shade);break;
      case 'engine':case 'pipes':case 'apron':case 'chimney':case 'smelter':case 'ruin':case 'flooded':
        for(let j=-2;j<3;j++){
          const h=42+rng(100);
          stone(j*27-12,-h,24,h,base);
          rect(j*27-8,-h+7,6,h-15,j%2?hot:ice);
          stone(j*27-13,-h,26,6,shade);
        }
        rosette(0,-36,38,10,.5);break;
      case 'transit':case 'screen':case 'market':case 'counter':case 'cafe':case 'inn':case 'gable':
        stone(-66,-79,132,79,shade);
        for(let j=-2;j<=2;j++){
          stone(j*22-8,-49,16,40,j?light:gold);
          rect(j*22-6,-46,10,16,ice);
        }
        if(kind==='screen'||kind==='transit'){
          stone(-65,-135,130,75,base);
          poly([-52,-90,-31,-91,-20,-113,4,-72,25,-105,36,-90,51,-90],null,ice,5);
        }else{
          roof(-69,80,48);rosette(0,-93,17,8,0);
          for(let j=-4;j<=4;j++)stone(j*15-7,-69,14,13,j%2?gold:hot);
        }
        break;
      default:{
        const n=kind==='pagoda'?4:kind==='bell'?2:1;
        if(kind==='tower'||kind==='keep')pillars(3,95,90);
        beacon(130,37);
        for(let j=0;j<n;j++)roof(-117+j*29,43+j*7,29);
        if(kind==='lighthouse'||kind==='beacon'){
          disc(0,-140,19,pale,gold,3);line(-94,-140,94,-140,gold,3);
        }else if(kind==='bell')disc(0,-50,13,gold);
        else if(kind==='spire'||kind==='pillar')kite(0,-130,15,56,ice,gold);
        else if(kind==='crown')poly([-45,-149,-21,-131,0,-167,19,-131,45,-149,31,-109,-31,-109],gold);
        break;
      }
    }
    c.restore();
  }
  function celestialSeal(x,y,r,idx){
    // Split brass rays for the sunrise. The midnight enamel uses a clipped
    // moon and a small constellation. No RNG calls here, so all finishes
    // retain the same towers, mountains and silhouettes.
    if(dawn){
      const rays=idx===1?32:20;
      for(let j=0;j<rays;j++){
        c.save();c.translate(x,y);c.rotate(j*2*Math.PI/rays);
        const h=r*(j%2?1.38:1.75);
        poly([0,-r,-r*.09,-r*1.14,0,-h,r*.09,-r*1.14],j%2?gold:hot,gold,1);
        poly([0,-r,-r*.09,-r*1.14,0,-h],pale,null);
        c.restore();
      }
      disc(x,y,r*.79,fade('#fff9dc','#ffc657',y-r,2*r),gold,2);
      disc(x,y,r*.62,null,pale,2);
    }
    if(dusk){
      c.save();
      const p=new Path2D();p.arc(x,y,r,0,Math.PI*2);c.clip(p);
      disc(x,y,r,fade('#fcf3fa','#6bd6ff',y-r,2*r),null);
      const dir=idx===2?-1:1;
      const dx=x+dir*r*.38,dy=y-r*.21;
      disc(dx,dy,r*.95,fade('#060d2a','#453979',y-r,2*r),gold,1.8);
      const points=[[-.36,-.38],[-.2,0],[.15,-.29],[.43,.04],[.55,.47]];
      const stars=points.map(([u,v])=>[dx+dir*u*r,dy+v*r]);
      poly(stars.flat(),null,gold,1.8);
      for(const [sx,sy] of stars)kite(sx,sy,4,8,pale,ice);
      c.restore();
    }
  }
  function scene(x,r,y,idx){
    const sunY=idx===1?234:187+rng(46);
    const sunX=idx===1?x:x+(idx===0?1:-1)*rng(51);
    rect(x-r,0,r*2,540,fade(ink,light,40,325));
    for(let j=0;j<28;j++){
      const a=j*Math.PI/14,b=a+Math.PI/14;
      poly([sunX,sunY,sunX+480*Math.cos(a),sunY+480*Math.sin(a),sunX+480*Math.cos(b),sunY+480*Math.sin(b)],
        [color+'36',gold+'26',ink+'35',hot+'42'][rng(4)],ink,1.3);
    }
    for(let j=0;j<66;j++){
      const sx=x+rng(2*r)-r,sy=y+rng(292);
      if(j%8===0)kite(sx,sy,2.7,6,pale,null);
      else disc(sx,sy,rng(14)/10+.25,pale,null);
    }
    const sr=idx===1?124:52+rng(15);
    disc(sunX,sunY,sr+11,null,gold,2);
    disc(sunX,sunY,sr+6,null,ink,3);
    disc(sunX,sunY,sr,fade(pale,hot,sunY-sr,2*sr),gold,2.4);
    for(let j=1;j<6;j++){
      const dy=j*sr/6,w=Math.sqrt(sr*sr-dy*dy);
      rect(sunX-w,sunY+dy,w*2,1.8,shade);
    }
    if(dawn||dusk)celestialSeal(sunX,sunY,sr,idx);
    for(let j=0;j<2;j++){
      let prev=340;
      for(let dx=x-r-12;dx<x+r;dx+=52){
        const peak=223+j*42+rng(53);
        poly([dx,prev,dx+33,peak,dx+74,352,dx+74,419,dx,419],j?base:light);
        poly([dx+33,peak,dx+74,352,dx+46,335],j?shade:base);
        prev=peak+42;
      }
    }
    const horizon=idx===1?383:359;
    for(let j=0;j<9;j++){
      const sx=x-r+3+j*(r*.245);
      landmark(sx,horizon,12+rng(16),35+rng(woods?102:91),j);
    }
    rect(x-r,horizon,r*2,170,fade(base,ink,horizon,145));
    for(let j=0;j<28;j++){
      const sx=x-r+rng(2*r),sy=horizon+rng(130);
      poly([sx,sy,sx+rng(65)+18,sy-2,sx+15,sy+3],j%4?light:ice,ink,1);
    }
    if(idx!==1){
      const shape=site.architecture?.[idx===0?0:1];
      if(shape)monument(x,361,shape);
    }
    if(idx===0){
      const road=new Path2D('M 66 532 Q 74 467 199 420 Q 314 363 126 349 Q 157 362 170 375 Q 188 384 119 404 Q 21 432 21 526 Z');
      path(road,ink,gold,4);
      c.setLineDash([12,10]);
      path(new Path2D('M 31 505 Q 57 452 162 413 Q 269 369 146 355'),null,ice,3);c.setLineDash([]);
    }
    if(idx===2){
      for(let row=0;row<5;row++)for(let col=-3;col<=3;col++){
        const sx=x+col*58+(row%2)*29,sy=376+row*28;
        poly([sx-29,sy,sx,sy-14,sx+29,sy,sx,sy+14],(col+row)%3?shade:light,ice,1);
        if((row*7+col+seed)%9===0)kite(sx,sy-17,9,20,hot,gold);
      }
    }
    if(idx===1){
      for(let j=0;j<3;j++){
        const sx=x+(j-1)*76,sy=415+Math.abs(j-1)*22;
        disc(sx,sy,12,ink,gold,2);
        kite(sx,sy,5,8,ice);
        poly([sx,sy-16,x,261],null,pale,1);
      }
      const beast={...site,color:ice,material:{...material,metal:gold}};
      drawHuntBeast(c,beast,x,365,220,3,seed%38);
    }
    // A charcoal rubbing remains until the associated activity is won.
    if(!(mask&(1<<idx))){
      c.save();c.globalCompositeOperation='saturation';rect(x-r,0,r*2,540,'#444');c.restore();
      rect(x-r,0,r*2,540,'#08132f9e');
    }
    const vignette=c.createLinearGradient(x-r,0,x+r,0);
    for(const [at,v] of [[0,'#000814bf'],[.11,'#08112714'],[.9,'#08112714'],[1,'#000814bf']])vignette.addColorStop(at,v);
    rect(x-r,0,r*2,540,vignette);
  }
  c.save();
  c.setTransform(canvas.width/900,0,0,canvas.height/540,0,0);
  c.clearRect(0,0,900,540);
  if(only===-1){
    rect(0,0,900,540,ink);
    for(let x=0;x<900;x+=30)for(let y=0;y<540;y+=52){
      poly([x,y,x+15,y+26,x,y+52,x-15,y+26],(x+y)%3?shade:base,ink,2);
    }
    rect(0,0,900,540,'#070d20a3');
    for(const x of [247,653])rosette(x,48,36,12,0);
  }
  for(const [idx,[x,r,y]] of [[162,122,68],[450,146,23],[738,122,68]].entries()){
    stream=seed^(idx*7123);
    if(only!==-1&&only!==idx)continue;
    const frame=arch(x,r,y,498);
    path(arch(x,r+11,y-13,509),ink,gold,2.5);
    path(arch(x,r+6,y-8,504),null,base,3);
    c.save();c.clip(frame);scene(x,r,y,idx);c.restore();
    path(frame,null,gold,3);
    for(const dir of [-1,1]){
      const post=x+r*dir;
      for(const h of [y+r*1.21,405,490])kite(post,h,7,15,pale,gold);
    }
    rosette(x,y+47,28,dawn?12:dusk?6:8,0);
    if(dawn||dusk){
      for(const side of [-1,1])for(let q=0;q<7;q++){
        const sx=x+(r+7)*side,sy=y+1.24*r+21+q*19;
        kite(sx,sy,4,q%2?5:10,q%2?hot:ice,gold);
      }
    }
    const restored=mask&(1<<idx);
    disc(x,491,24,ink,restored?gold:light,3);
    for(let k=0;k<=idx;k++)kite(x+11*(k-idx/2),491,4,9,restored?ice:shade,restored?gold:light);
  }
  c.restore();
}
