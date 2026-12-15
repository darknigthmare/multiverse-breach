import { MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';

// Original two-pixel reliefs. The south edge is the base of the solid
// footprint, the northern wall and rooftops may extend above that footprint.
// Shadow, recess, wall, lip, daylight, local paint, sign light.
const pigments = {
  orbital: ['#0e2031','#243b50','#416478','#83a9bf','#dbf1ff','#127a9a','#68f3ff'],
  foundry: ['#271c28','#46323b','#79504a','#bb8157','#ffd096','#cc5121','#ffb438'],
  lab: ['#102638','#285062','#467985','#92bbbe','#e1fffc','#337bbb','#6dfff5'],
  metro: ['#161d30','#2c3851','#5d6e87','#98aabd','#f7dec5','#c2483a','#ffe48a'],
  noir: ['#140f24','#2a1c35','#433448','#765768','#c69b81','#8f3442','#ffb35a'],
  neon: ['#150c2c','#291852','#4f3480','#7e57b0','#9eeaff','#f430ab','#43ffdf'],
  harbor: ['#162137','#343b52','#715554','#ad8460','#fff3bd','#bd463d','#ffe188'],
  island: ['#182937','#27475a','#937147','#d9a855','#ffe19d','#359964','#fff2b0'],
  forest: ['#101f2a','#163939','#256652','#4b9960','#9bcf68','#7b4e36','#ffcc66'],
  garden: ['#1e213d','#264352','#368274','#60bb7c','#dbefa1','#df668b','#fff7ad'],
  ruins: ['#20202f','#384050','#666269','#958c7a','#ddcdad','#5c9258','#b9ee84'],
  citadel: ['#191c31','#323c56','#526981','#94a7ae','#e1dcc5','#9d3646','#ffd26e'],
  shrine: ['#21182c','#3e283c','#89312f','#ce5540','#ffe3c3','#2d7067','#ffcf69'],
  desert: ['#321e30','#663644','#a85839','#e5914a','#ffdb82','#239791','#ffeda3'],
  frost: ['#0d2347','#174074','#286696','#58a4c6','#efffff','#5482ce','#a3fcff'],
  volcanic: ['#180f20','#31182c','#553141','#8c4949','#ec7952','#ea391d','#ffd138'],
  cavern: ['#1c1128','#30213f','#4c3861','#876698','#eac3ff','#7a48bb','#e79cff'],
  meadow: ['#24202d','#564034','#935d43','#c4925f','#ffe3a2','#bd5342','#ffe799'],
  village: ['#231a29','#43303e','#8d5745','#bb8557','#f7dfb4','#914030','#ffe487'],
  dream: ['#1e1547','#452e79','#6c59bb','#a79ae4','#f8e7ff','#ea86dc','#ffdf88'],
  stage: ['#1a112b','#392647','#704275','#c07492','#ffeecf','#eb4471','#fff28c'],
  manor: ['#17152a','#34263e','#674253','#a26a5f','#c9ada1','#63375c','#ffc572'],
  arena: ['#141d2e','#27324a','#536279','#9aa8b2','#ebedf0','#ce4f32','#fff285'],
  highland: ['#1a1e2b','#373e4c','#5a6971','#8c9a9b','#e2ddd0','#47705b','#fdc677']
};

const sprites = new WeakMap();
const profiles = Object.keys(pigments);
const half = 28;
const rim = 4;
const skyline = 58;

function hash(key) {
  let n = 2166136261;
  for (const c of key) n = Math.imul(n ^ c.codePointAt(0), 16777619);
  return n >>> 0;
}

// Integral scan lines keep the silhouettes crisp, even on diagonal surfaces.
function renderBuilding(ctx, biome, id, d, seed, world, opened, universe) {
  const [ink, deep, wall, lip, day, paint, lit] = pigments[biome];
  let state = seed;
  const pick = limit => {
    state = Math.imul(1664525, state) + 1013904223 >>> 0;
    return Math.floor(state / 4294967296 * limit);
  };
  const rect = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  const strip = (x, y, w, color) => rect(x,y,w,1,color);
  function slope(x, y, u, v, color) {
    const n = Math.max(1,Math.abs(x-u),Math.abs(y-v));
    for (let i=0; i<=n; i++) rect(x+(u-x)*i/n,y+(v-y)*i/n,1,1,color);
  }
  function disc(x,y,w,h,color) {
    for (let i=-h; i<=h; i++) {
      const r = Math.round(w * Math.sqrt(1 - i*i / ((h+.2)*(h+.2))));
      strip(x-r,y+i,2*r+1,color);
    }
  }
  function taper(x,y,w,end,h,color) {
    for (let i=0; i<h; i++) {
      const r = Math.round(w+(end-w)*i/(h-1));
      strip(x-r,y+i,r*2+1,color);
    }
  }
  // Bevelled slab, expressed by its front edge, width and visible depth.
  function slab(x,y,w,h,color=wall,edge=lip) {
    const left = Math.round(x-w/2), top=y-h;
    rect(left,top+2,w,h-2,ink);
    rect(left+2,top,w-4,h,ink);
    rect(left+1,top+2,w-2,h-4,color);
    rect(left+2,top+1,w-4,2,edge);
    rect(left+1,top+2,2,h-5,edge);
    strip(left+2,y-2,w-4,deep);
    strip(left+3,top+1,Math.floor(w/3),day);
    rect(left+w-3,top+3,2,h-5,deep);
  }
  function panes(x,y,w,rows,cols) {
    const span = Math.floor(w/cols);
    for(let i=0; i<rows; i++) for(let j=0; j<cols; j++){
      const a = x+j*span, b = y+i*6;
      rect(a,b,span-1,5,ink);
      const glow = pick(6) < 2;
      rect(a+1,b+1,span-3,3,glow?lit:wall);
      strip(a+1,b+1,span-3,glow?day:lip);
    }
  }
  function brick(x,y,w,h) {
    rect(x,y,w,h,deep);
    for (let i=0; i<h-2; i+=3) {
      const shift = i%2 ? 3 : 0;
      for(let j=1-shift; j<w-2; j+=6){
        const left=Math.max(1,j);
        rect(x+left,y+i,Math.min(w-1,j+5)-left,2,pick(5) ? wall : lip);
      }
    }
  }
  function mast(x,y,h) {
    rect(x-1,y-h,3,h,ink);
    rect(x,y-h,1,h,lip);
    rect(x-1,y-h,3,2,lit);
    rect(x-2,y-4,5,4,deep);
    strip(x-2,y-4,5,day);
  }
  function banner(x,y,h) {
    mast(x,y,h);
    const fall = world%4;
    for(let i=0; i<9; i++) {
      const u = y-h+2+Math.floor(Math.sin(i*.65)*.85+i*fall/9);
      rect(x+i+1,u,1,i<6?6:13-i,paint);
      strip(x+i+1,u,1,lip);
      if(i<7) strip(x+i+1,u+2,1,day);
    }
  }
  function shard(x,y,r,h,light=lit) {
    const m=Math.floor(h*.38);
    taper(x,y-h,0,r,m,ink);
    taper(x,y-h+m,r,Math.floor(r*.6),h-m,ink);
    for(let i=2; i<h-2; i++) {
      const k = Math.round(i<m ? (r-1)*i/m : (r-1)*(1-.4*(i-m)/(h-m)));
      strip(x-k,y-h+i,2*k+1,deep);
      strip(x-k,y-h+i,k+1,i<m?light:lip);
      strip(x+1,y-h+i,Math.max(1,k-1),i<m?wall:paint);
      strip(x-(k>>1),y-h+i,1,day);
    }
  }
  function gate() {
    const stateColor = opened ? '#62f5bb' : '#ff8255';
    if (!opened) {
      slab(0,0,50,d,deep);
      for (let x=-21; x<21; x+=6) {
        rect(x,-d+3,5,d-6,wall);
        strip(x,-d+4,5,lip);
        for(let i=0;i<5;i++) rect(x+i,-Math.floor(d/2)-1-i,1,4,stateColor);
      }
      disc(0,-d/2,8,7,ink);
      rect(-3,-d/2-5,7,5,stateColor);
      rect(-2,-d/2-4,5,4,ink);
      rect(-4,-d/2-1,9,6,stateColor);
      rect(0,-d/2,1,3,ink);
    } else {
      for (const side of [-1,1]) for (let i=0; i<5; i++) {
        const y=-d/2+side*(4+i);
        strip(i-4,y,2,stateColor);
        strip(3-i,y,2,stateColor);
      }
    }
    for (const x of [-24,24]) {
      slab(x,0,8,d+7);
      rect(x-1,-d+1,3,d-5,stateColor);
      rect(x-2,-d-4,5,4,paint);
      strip(x-1,-d-4,3,day);
      if (['citadel','manor','shrine','desert','village'].includes(biome))
        taper(x,-d-16,0,5,10,paint);
      if (['cavern','dream','frost','volcanic'].includes(biome))
        shard(x,-d-2,4,15);
      if (['forest','garden','island','highland'].includes(biome))
        branches(x,-d-4,6);
    }
  }
  if (id === 'gate') {
    gate();
    return;
  }
  // The lookouts get the tallest silhouette. Smaller flanking structures
  // repeat their material language with a different lower profile.
  const wing = id==='west' || id==='east' || id==='post-0' || id==='post-4';
  const quay = id.startsWith('quay-');
  const main = id === 'lookout' || (!wing && !quay && (seed & 1));
  const rise = main ? 22+pick(5) : wing ? 9+pick(5) : 14+pick(5);
  const mid = -Math.floor(d/2);
  const mirror = seed&2 ? 1 : -1;
  const bay = world%3;
  const tower = -d-rise;

  // Natural banks follow the collision bounds too, with fluted, uneven
  // edges rather than the hard kerbs used on the built-up streets.
  const bank=['forest','meadow','garden','island','frost','highland','volcanic','cavern','dream'].includes(biome);
  if (bank) {
    for(let i=0;i<d;i++) {
      const t=Math.max(0,6-Math.min(i,d-1-i));
      const x=-27+t+pick(2), n=26-t-pick(2)-x;
      strip(x+3,i-d+3,n+1,'#080d1a77');
      strip(x-1,i-d,n+3,ink);
      if (i===0 || i===d-1) continue;
      strip(x,i-d,n+1,deep);
      strip(x,i-d,1+pick(2),wall);
      strip(x+3+pick(n-7),i-d,2+pick(3),wall);
      if(i%6===0) strip(x+pick(5),i-d,2,lip);
    }
    for(let i=0;i<28;i++) {
      const x=pick(43)-22;
      const y=-1-pick(4);
      strip(x,y,3,wall);
      if(i%4===0) strip(x,y,2,lip);
    }
  } else {
    rect(-25,-d+1,52,d+1,'#080d1a88');
    rect(-21,-d+5,51,d-1,'#080d1a55');
    slab(0,0,56,d,deep,wall);
  }

  function stack(x,y,r,h) {
    rect(x-r,y-h,r*2+1,h,ink);
    rect(x-r+1,y-h,r*2-1,h-1,wall);
    rect(x-r+2,y-h,r-1,h-1,lip);
    for(let i=0; i<h-3; i+=7) {
      rect(x-r,y-h+i,2*r+1,2,i===0 ? paint : deep);
      strip(x-r+1,y-h+i,r+1,i===0 ? lit : day);
    }
    disc(x,y-h,r,2,ink);
    strip(x-r+1,y-h+1,r,day);
  }
  function turbine(x,y,r) {
    disc(x,y+1,r+2,r,ink);
    disc(x,y,r+1,r-1,lip);
    disc(x,y,r,r-2,deep);
    disc(x,y,r-2,r-3,ink);
    for(let i=0; i<8; i++) {
      const a=i*Math.PI/4;
      const u=x+Math.sin(a)*(r-2), v=y+Math.cos(a)*(r-4);
      slope(x,y,u,v,wall);
      slope(x+Math.cos(a)*2,y-Math.sin(a)*2,u,v,lip);
    }
    disc(x,y,3,2,paint);
    strip(x-1,y-1,3,lit);
  }
  function annex() {
    const roof=-6-rise;
    slab(0,-2,50,d+rise,wall);
    rect(-22,roof,44,-roof-5,deep);
    panes(-20,roof+2,42,Math.max(1,Math.floor((rise-2)/6)),5+bay);
    rect(-20,roof-4,40,4,ink);
    strip(-20,roof-2,40,paint);
    strip(-20,roof-3,26,lit);
    slab(0,roof-4,52,d-4,wall);
    for (let i=-22;i<22;i+=5) rect(i,tower+6,1,d-11,deep);
    rect(-22,roof-8,43,2,lip);
  }
  function industry() {
    annex();
    if (biome==='orbital') {
      const y=mid-rise-4;
      for (const side of [-1,1]) {
        slab(side*18,y+9,13,Math.min(25,d-5),ink);
        for(let j=0;j<4;j++) {
          const u = side*18-4;
          rect(u,y+4-j*4,9,3,'#23619c');
          strip(u,y+4-j*4,9,1===j?lit:'#4790bf');
          rect(u+3,y+4-j*4,1,3,day);
        }
      }
      if (!main && bay===1) turbine(0,y,8);
      else {
        stack(0,y+8,5,12);
        // Tilted receiver and its feed.
        taper(0,y-10,12,4,10,deep);
        disc(0,y-11,13,6,ink);
        disc(0,y-12,12,5,day);
        disc(0,y-12,10,4,wall);
        strip(-7,y-14,12,lip);
        slope(-4,y-22,0,y-12,day);
        rect(-6,y-23,4,3,lit);
      }
      if (main) mast(-19,tower+6,20);
    } else if (biome==='foundry') {
      const a=mirror*12;
      stack(a,mid-rise-2,6,rise+13);
      stack(a+9*mirror,mid-rise-7,4,rise+1);
      turbine(-a,mid-rise-2,9);
      for (let j=0; j<2; j++) {
        const x=mirror*(j*8-4);
        rect(x,-rise-12,4,rise+9,ink);
        rect(x+1,-rise-12,2,rise+7,paint);
        rect(x+1,-rise-8,1,rise,lit);
      }
    } else {
      const y=mid-rise;
      for (const x of [-14,0,14]) {
        const h=12+pick(8)+(main && x===0?9:0);
        stack(x,y+4,5,h);
        rect(x-4,y-h+8,9,h-7,'#26868c');
        rect(x-3,y-h+8,3,h-7,lit);
        rect(x-2,y-h+8,1,h-8,day);
        for(let i=0; i<3; i++) rect(x+1+pick(3),y-h+9+pick(h-10),1,1,day);
      }
    }
  }
  function city() {
    const night=biome==='noir';
    const towerBlock=biome==='neon';
    const h=rise+(towerBlock?6:0);
    const y=mid-h;
    if (night) brick(-24,mid-h,48,-mid+h-3);
    else rect(-24,mid-h,48,-mid+h-3,wall);
    const floors=Math.floor((h-mid-5)/6);
    panes(-22,y+3,45,floors,6+bay);
    for(const x of [-24,21]) {
      rect(x,y+3,3,-y-5,deep);
      rect(x,y+3,1,-y-6,towerBlock ? lit:lip);
    }
    slab(0,y+1,52,5-mid,wall);
    slab(mirror*11,y-6,19,10,deep);
    for(let i=0; i<5; i++) strip(mirror*11-6,y-14+i,12,wall);
    if (main || towerBlock) mast(mirror*20,y-8,20);
    if (night) {
      stack(-13*mirror,y-6,6,12);
      taper(-13*mirror,y-25,0,8,7,deep);
      for(let j=0; j<2; j++) {
        const a=-18+9*j;
        rect(a,y+4,2,-y-6,ink);
        for(let i=0;i<5;i++) strip(a,y+4+i*4,9,lip);
      }
    }
    if(towerBlock || night) {
      const x=mirror*(night?-19:13);
      slab(x,-9,10,h+10,paint);
      for (let i=0; i<h; i+=6) {
        const r = pick(3);
        rect(x-2,i-h-16,5,4,ink);
        rect(x-1+r,i-h-16,1,4,lit);
        strip(x-2,i-h-15,4,lit);
      }
      rect(-14,-8,28,5,paint);
      strip(-13,-7,24,lit);
    } else {
      // Rolled awning and an inset glass vestibule.
      rect(-10,-13,20,10,ink);
      panes(-9,-12,19,1,3);
      rect(-16,-16,32,5,deep);
      for(let i=0; i<8; i++) {
        rect(-16+i*4,-16,4,4,i%2 ? paint:day);
        strip(-15+i*4,-12,2,i%2 ? paint:day);
      }
      rect(-15*mirror,y-10,9,5,lip);
    }
  }

  function branches(x,y,r) {
    // Uneven clusters, with light landing on the northwest tips.
    disc(x,y,r,r-1,ink);
    disc(x,y-1,r-1,r-2,deep);
    for(let j=0;j<12;j++) {
      const a = x+pick(r+1)-Math.floor(r/2), b = y+pick(r)-Math.floor(r/2);
      disc(a,b,Math.ceil(r*.44),Math.ceil(r*.32),wall);
      strip(a-2,b-2,3,lip);
      if (j%3===0) strip(a-2,b-2,2,day);
    }
  }
  function spruce(x,y,r,h,light) {
    rect(x-2,y-9,5,9,ink);
    rect(x-1,y-7,1,7,lip);
    for (let j=0; j<4; j++) {
      const w=r-2*j;
      const bottom = y-4-Math.floor(j*h/5);
      const n = Math.floor(h*.38);
      taper(x,bottom-n,0,w,n,ink);
      taper(x,bottom-n+1,0,w-2,n-2,light);
      for(let i=0; i<n-3; i++){
        const s=Math.floor((w-2)*i/(n-2));
        strip(x-s,bottom-n+1+i,s,light===paint?wall:lip);
        if(i%3===1) strip(x-s,bottom-n+1+i,Math.max(1,s>>1),day);
      }
    }
  }
  function palmtree(x,y,h) {
    for(let i=0;i<h;i++){
      const n=Math.floor(3*Math.sin(i/9));
      strip(x-2+n,y-i,5,ink);
      strip(x-1+n,y-i,3,i%4?lip:wall);
    }
    x+=Math.floor(3*Math.sin(h/9));
    for (const side of [-1,1]) for(let j=0; j<4; j++){
      for (let i=0; i<12; i++){
        const k=y-h-9+j*4+Math.floor((i-4)**2/8);
        rect(x+side*i,k,1,3,paint);
        if (i%2===0) rect(x+side*i,k+2,1,2,deep);
        if (i<8) strip(x+side*i,k,1,'#8bd569');
      }
    }
    disc(x+1,y-h+5,2,2,wall);
  }
  function woods() {
    for(let j=0;j<55;j++){
      const u=-23+pick(45),v=-d+4+pick(d-6);
      strip(u,v,1+pick(3),pick(4)?wall:lip);
    }
    if (biome==='forest') {
      const pine=(world&1)===1;
      for(const [x,y,h] of [[-13,mid,22],[12,mid-3,17],[mirror*3,-3,rise+13]]) {
        if(pine) spruce(x,y,11,h+12,wall);
        else {
          rect(x-4,y-h,9,h,ink);
          rect(x-3,y-h,6,h-1,paint);
          for (const delta of [-5,5]) slope(x+delta,y-1,x,y-h/2,paint);
          branches(x,y-h,13);
          branches(x-5,y-h+4,7);
          branches(x+6,y-h+5,7);
          branches(x-1,y-h-8,9);
        }
      }
      if (main) {
        rect(-8,-11,16,2,lip);
        for(const x of [-7,6]) rect(x,-9,2,3,lit);
      }
    } else if (biome==='garden') {
      for(const side of [-1,1]){
        for(let j=0; j<3; j++) {
          const y=-d+5+j*Math.floor((d-10)/2), x=side*18;
          branches(x,y-4,7);
          for(let k=0;k<6;k++) rect(x-4+pick(9),y-6+pick(7),2,2,pick(3)?paint:lit);
        }
      }
      // Glasshouse with bronze ribs.
      taper(0,mid-rise-10,4,14,13,deep);
      taper(0,mid-rise-9,3,12,11,'#58aeac');
      rect(-13,mid-rise+3,27,rise-mid-6,ink);
      for(let x=-11;x<=10;x+=5){
        slope(Math.round(x/4),mid-rise-8,x,mid-rise+2,day);
        rect(x,mid-rise+5,4,rise-mid-10,wall);
        rect(x,mid-rise+5,2,rise-mid-11,'#6bcacc');
        strip(x,mid-rise+5,2,day);
      }
      rect(-1,mid-rise-13,3,5,lit);
      strip(-12,mid-rise+3,25,day);
    } else {
      const n=main?2:1;
      for(let i=0;i<n;i++) palmtree(-12+22*i,mid,24+pick(11));
      // Woven, overhanging canopy.
      const x=main?0:10;
      rect(x-13,-15,27,13,deep);
      for(let j=0;j<4;j++) rect(x-12+8*j,-12,2,10,lip);
      taper(x,-33,1,16,21,wall);
      taper(x,-32,0,15,18,lip);
      for(let j=0; j<13; j++) slope(x,-32,x-14+2*j,-13+pick(3),j%3?wall:day);
      strip(x-8,-10,16,paint);
    }
  }
  function harbour() {
    for(let i=0; i<d-6;i+=4) {
      rect(-24,-d+3+i,48,3,wall);
      strip(-23,-d+3+i,pick(30)+5,lip);
      strip(-16+pick(31),-d+3+i,1,1,ink);
    }
    if(main) {
      for(let i=0;i<d+rise+3;i++){
        const r = 5+Math.floor(i/12), x=-mirror*7;
        const c = i%16<7?paint:day;
        strip(x-r,tower+i,r*2+1,ink);
        strip(x-r+1,tower+i,r*2-1,c);
        strip(x+2,tower+i,r-2,i%16<7?'#8a3242':lip);
      }
      const x=-mirror*7;
      slab(x,tower+3,21,6);
      rect(x-7,tower-13,15,11,ink);
      for(let i=-5;i<6;i+=4) rect(x+i,tower-11,3,8,lit);
      taper(x,tower-23,0,11,10,paint);
      strip(x-7,tower-15,7,day);
      rect(x-1,tower-26,3,4,lit);
    } else {
      const x=mirror*17;
      rect(x-3,-d-rise,6,d+rise-8,ink);
      rect(x-2,-d-rise,3,d+rise-8,lip);
      rect(-23,tower,46,5,paint);
      strip(-22,tower,44,day);
      slope(x,tower-7,-11*mirror,tower,lip);
      slope(x,tower-7,x,tower,lip);
      rect(-15*mirror,tower+5,1,rise,ink);
      rect(-15*mirror-2,-d+4,5,3,day);
    }
    for (const x of [12,19]) {
      const a=mirror*x;
      slab(a,-3,10,12,wall);
      slope(a-3,-11,a+3,-6,lip);
      slope(a-3,-6,a+3,-11,lip);
    }
  }

  function masonry() {
    if (biome==='ruins') {
      for(const x of [-20,-5,9,19]){
        const h=pick(16)+10+(main?10:0);
        const y=mid+pick(9);
        slab(x,y,12,8);
        stack(x,y-3,4,h);
        slab(x,y-h,12,6);
        for(let k=0;k<6;k++) rect(x-4+pick(8),y-h-3+pick(6),2,2,paint);
      }
      brick(-21,-10,23,8);
      for(let i=0;i<25;i++){
        const x=pick(39)-19, y=-3-pick(8);
        strip(x,y,4,paint);
        rect(x,y-1,2,2,lip);
      }
    } else if (biome==='citadel') {
      brick(-21,mid-12,42,12-mid-2);
      for(const x of [-19,19]){
        brick(x-6,tower+6,13,-tower-8);
        slab(x,tower+9,16,14,deep);
        for(let u=-6;u<7;u+=5) rect(x+u,tower+5,3,5,lip);
        rect(x-1,-10-rise,3,9,ink);
        rect(x-1,-8-rise,1,4,lit);
        banner(x-3,tower,13+pick(6));
      }
      const y=mid-11;
      for(let x=-12;x<12;x+=5) rect(x,y-5,3,5,lip);
      disc(0,y+10,6,7,ink);
      rect(-6,y+9,13,-y-12,ink);
      for(let x=-5;x<6;x+=3) rect(x,y+7,2,-y-10,deep);
      strip(-5,y+9,11,paint);
    } else if (biome==='desert') {
      for(let j=0;j<3;j++) slab(0,-2-j*4,49-j*8,d-3,wall);
      for(const x of [-17,17]){
        stack(x,mid+4,4,14+rise);
        taper(x,mid-rise-16,0,5,8,day);
        rect(x-1,mid-rise-6,2,13,paint);
      }
      const y=mid-rise+1;
      rect(-11,y,22,-y-11,lip);
      disc(0,y,11,10,paint);
      disc(-4,y-4,5,4,'#47bbb0');
      strip(-7,y-7,6,day);
      rect(0,y-15,1,6,lit);
      rect(-12,y,25,3,wall);
      strip(-12,y,25,day);
      disc(0,y+9,4,4,deep);
      rect(-4,y+9,9,Math.max(2,-y-20),deep);
      rect(-1,y+7,2,3,lit);
    } else {
      const y=mid-rise-4;
      for (const x of [-17,-10,10,17]) {
        rect(x-2,y,5,-y-3,ink);
        rect(x-1,y,3,-y-5,paint);
        rect(x-1,y,1,-y-7,lip);
      }
      rect(-18,y,35,6,wall);
      rect(-25,y-1,50,3,lip);
      for(let i=0;i<(main?2:1);i++){
        const u=y-i*14;
        taper(0,u-14,4,22,12,deep);
        taper(0,u-13,3,21,10,paint);
        for(let k=-22;k<23;k++){
          const a=u-Math.floor(k*k*.013);
          rect(k,a-2,1,5,ink);
          rect(k,a-2,1,2,'#44a093');
          strip(k,a,1,day);
        }
      }
      for(const x of [-15,15]){
        rect(x,y+3,1,6,ink);
        disc(x,y+10,3,4,lit);
        rect(x,y+7,1,6,day);
        rect(x-1,y+14,3,2,paint);
      }
    }
  }
  function crystals() {
    if (biome==='volcanic') {
      for(let i=0;i<4;i++){
        const x=-19+i*12+pick(5);
        const y=-d+6;
        slope(x,y,x+4,mid,paint);
        slope(x+4,mid,x-2,-3,lit);
      }
      const y=mid-rise;
      taper(0,y,9,23,-y-5,wall);
      taper(0,y+3,7,21,-y-8,ink);
      for(let x=-15;x<=15;x+=6) {
        const u=Math.round(x/2);
        slope(u,y,x,-6,deep);
        if(pick(2)){
          slope(u,y,x,mid,paint);
          slope(u,y,x,mid-3,lit);
          slope(x,mid,x-2,-6,paint);
        }
      }
      disc(0,y,11,5,lip);
      disc(0,y,9,4,ink);
      disc(0,y+1,8,2,paint);
      strip(-4,y,11,lit);
      for(let i=0;i<9;i++) rect(pick(15)-7,y-5-pick(12),1,2,pick(2)?paint:lit);
    } else if (biome==='dream') {
      const x=mirror*6;
      for(let i=0;i<6;i++) {
        const u=7+pick(14);
        disc(u*(i%2?1:-1),mid+pick(10),7,5,wall);
      }
      disc(0,-7,14,4,deep);
      for(let i=0;i<3;i++) {
        const y=mid-6*i;
        const u=(i-1)*x;
        disc(u,y,15-i*2,6,deep);
        disc(u,y-1,15-i*2,5,paint);
        disc(u,y-2,14-i*2,5,lip);
        disc(u,y-2,10-i*2,3,deep);
      }
      shard(x,mid-14,6,rise+4);
      for (let i=0;i<7;i++) {
        const a=pick(40)-20,b=mid-4-pick(22);
        strip(a-2,b,5,lit);
        rect(a,b-2,1,5,day);
      }
    } else {
      const snow=biome==='frost';
      if(snow && (bay===0 || quay)) {
        for(const x of [-14,12,0]) spruce(x,x===0?-3:mid,11,rise+19,wall);
      } else {
        for(let i=-2; i<=2; i++) {
          const x=i*9+pick(3),y=mid+pick(6);
          shard(x,y,5+pick(3),10+rise+pick(13)-5*Math.abs(i));
        }
        for (const x of [-9,7]) shard(x,-3,7,15+pick(12));
      }
      for(let i=0;i<14;i++){
        const x=pick(45)-22,y=-3-pick(6);
        if(snow) {
          disc(x,y,3,2,lip);
          strip(x-2,y-2,5,day);
        } else rect(x,y,2,2,pick(3)?lip:lit);
      }
    }
  }

  function house() {
    const gothic=biome==='manor';
    const alpine=biome==='highland';
    const y=mid-rise+4;
    brick(-21,y,42,-y-3);
    const rows=Math.max(1,Math.floor((-y-6)/8));
    for (let i=0;i<rows;i++){
      const u=-10-i*8;
      panes(-18,u,38,1,6);
      strip(-20,u+5,40,ink);
      for (const x of [-20,17]) rect(x,u-2,2,9,ink);
    }
    rect(-4,-13,9,10,deep);
    rect(-3,-12,7,9,paint);
    rect(2,-8,1,2,lit);
    strip(-5,-3,11,lip);
    const pitch=gothic?25:16;
    taper(0,y-pitch,16,25,pitch,ink);
    taper(0,y-pitch+1,15,23,pitch-2,paint);
    for(let i=0;i<pitch-3;i+=3) {
      const w=15+Math.floor(i*8/pitch);
      strip(-w,y-pitch+1+i,w*2+1,deep);
      strip(-w,y-pitch+2+i,w,wall);
      for(let j=0;j<4;j++) strip(-w+1+pick(w*2-3),y-pitch+2+i,2,lip);
    }
    if (!alpine) stack(12*mirror,y-10,3,pitch-4+pick(6));
    else {
      strip(-22,y-1,45,day);
      for(let j=0;j<11;j++) rect(-21+pick(40),y,1,2+pick(3),day);
      spruce(15*mirror,-2,10,rise+7,paint);
    }
    if (main || gothic) {
      const x=-12*mirror;
      const roofline=y-pitch-1;
      rect(x-6,roofline,13,pitch+4,ink);
      rect(x-5,roofline+1,11,pitch+2,lip);
      taper(x,roofline-10,0,9,13,deep);
      taper(x,roofline-9,0,7,11,paint);
      panes(x-4,roofline+5,10,1,2);
      if(gothic) {
        disc(x,roofline+14,4,4,ink);
        disc(x,roofline+14,3,3,lit);
        strip(x-2,roofline+14,3,deep);
        rect(x,roofline+12,1,3,deep);
      }
    }
    if(!gothic && !alpine) {
      rect(6,-6,13,3,ink);
      for(let i=0; i<10; i++) rect(6+pick(13),-6-pick(3),2,2,pick(3)?'#599447':day);
    }
  }
  function windmill() {
    for(let i=0;i<3;i++){
      const x=mirror*(12+i*4);
      rect(x-1,-d+3,3,d-6,'#a88032');
      for(let j=0;j<d-8;j+=3) strip(x-1,-d+4+j,3,day);
    }
    const x=-6*mirror,y=mid-rise;
    taper(x,y-5,6,12,-y+2,ink);
    taper(x,y-4,5,10,-y,lip);
    taper(x,y-12,0,11,13,paint);
    rect(x-3,-13,6,10,deep);
    rect(x-2,-11,2,3,lit);
    for(const dir of [-1,1]) for(const turn of [-1,1]){
      const dx=dir*(turn===1?10:17), dy=dir*(turn===1?17:-10);
      slope(x,y,x+dx,y+dy,ink);
      for(let i=4;i<17;i++){
        const a=Math.round(dx*i/17),b=Math.round(dy*i/17);
        slope(x+a,y+b,x+a+Math.round(dy*.22),y+b-Math.round(dx*.22),i%4?day:wall);
      }
      slope(x,y,x+dx,y+dy,deep);
    }
    disc(x,y,3,3,ink);
    disc(x,y,2,2,paint);
    strip(x-1,y-1,2,day);
  }
  function venue() {
    const y=mid-rise;
    if (biome==='arena') {
      // Raked seats around the open track.
      disc(0,mid,24,Math.floor(d*.43),ink);
      for(let i=0;i<6;i++) {
        const k=Math.max(5,Math.round(d*.35));
        disc(0,mid-i,25,k,deep);
        disc(0,mid-i-1,24,k-1,i%2 ? lip : wall);
      }
      const k=Math.floor(d*.26);
      disc(0,mid-6,20,k,deep);
      disc(0,mid-6,18,k-1,paint);
      disc(0,mid-6,16,k-2,day);
      disc(0,mid-6,14,k-3,wall);
      if (universe==='Rocky') {
        slab(0,mid+1,24,16,paint);
        rect(-10,mid-12,20,11,day);
        for(const x of [-10,10]) for(const u of [-1,-12]) rect(x-1,mid+u-3,3,5,deep);
      } else {
        disc(0,mid-6,6,Math.max(1,k-5),deep);
        strip(-4,mid-6,9,lit);
      }
      for (const x of [-18,18]){
        mast(x,mid-10,rise-1);
        slab(x,y-6,13,8,deep);
        for(let i=0;i<8;i++) rect(x-5+(i%4)*3,y-12+Math.floor(i/4)*3,2,2,lit);
      }
    } else {
      rect(-21,y,42,-y-4,ink);
      for (const side of [-1,1]) for(let j=0;j<5;j++){
        const x=side*(11+j*2);
        rect(x,y,2,-y-7,j%2?paint:wall);
      }
      for(let j=0;j<12;j++) {
        const h=4+pick(rise-2);
        rect(-12+j*2,-9-h,1,h,j%3?paint:lit);
      }
      slab(0,y+4,50,12,paint);
      for(let i=-22;i<22;i+=4) rect(i,y-5,2,2,lit);
      for(const x of [-19,19]){
        slab(x,-3,10,18,deep);
        for(const v of [-8,-16]){
          disc(x,v,3,3,ink);
          disc(x,v,2,2,wall);
          rect(x,v,1,1,lit);
        }
      }
      if(main) {
        disc(0,y-9,9,9,ink);
        disc(0,y-9,8,8,paint);
        rect(0,y-14,2,9,lit);
        strip(1,y-14,4,lit);
        disc(-2,y-6,3,2,lit);
      }
    }
  }
  // Roadside and pier-side properties are smaller, functional structures.
  // Leave their northern edge low, so passing behind them reads as a detour.
  function utility() {
    switch (biome) {
      case 'orbital': case 'lab': case 'foundry':
        slab(0,-2,49,d-1,wall);
        for(let x=-20;x<20;x+=4) rect(x,-d+3,1,d-8,deep);
        if(biome==='lab'){
          // Sealed glass tanks in a spill tray.
          for(const x of [-13,12]){
            const y=mid-4;
            stack(x,y+9,9,16);
            disc(x,y-8,9,5,ink);
            disc(x,y-8,8,4,lip);
            disc(x,y-8,6,3,paint);
            disc(x-2,y-9,3,1,lit);
            rect(x-3,y-3,6,10,deep);
            rect(x-2,y-2,1,7,lit);
          }
        } else {
          for(const u of [-12,12]) turbine(u,mid,9);
          for(let i=0;i<5;i++) rect(-19+i*8,-5,4,2,lit);
        }
        break;
      case 'neon': case 'metro': case 'noir':
        // Newspaper shop with folded shutters and a changing signboard.
        slab(0,-2,46,d+3);
        rect(-21,-18,42,12,ink);
        panes(-20,-17,40,2,5);
        slab(0,-20,51,10+Math.floor(d/4),paint);
        for(let i=-21;i<=21;i+=3) {
          const n=2+pick(6);
          rect(i,-22-n,2,n,lit);
        }
        rect(-22,-7,44,4,deep);
        strip(-22,-7,44,day);
        strip(-22,-5,44,paint);
        break;
      case 'stage': case 'arena':
        // Twin stacks and an illuminated truss.
        for(const x of [-14,14]){
          slab(x,-2,21,d+3,wall);
          for(const y of [-12,-29]) {
            disc(x,y,8,8,ink);
            disc(x,y,7,7,paint);
            disc(x,y,6,6,deep);
            disc(x,y,3,3,ink);
            strip(x-3,y-5,6,lip);
            strip(x-1,y-2,2,day);
          }
        }
        for(let i=0;i<6;i++) rect(-2,-6-i*5,5,2,pick(2)?lit:paint);
        break;
      case 'village': case 'meadow': case 'desert': case 'island':
        // Trading stall. The shadows under the cloth stripes mark the eaves.
        for (const x of [-20,18]) rect(x,-d,3,d-3,wall);
        rect(-20,-12,40,8,wall);
        for(let j=0; j<3; j++) {
          const x=-19+j*13;
          slab(x+6,-7,13,9,deep);
          for(let i=0; i<6; i++) disc(x+2+4*(i%3),-10-3*Math.floor(i/3),1,1,[day,paint,lit][j]);
        }
        slab(0,-18,47,19,wall);
        for(let i=0; i<9; i++) {
          const x=-22+i*5,c=i%2 ? day:paint;
          rect(x,-35,5,16,c);
          strip(x,-34,5,i%2 ? lip:wall);
          strip(x,-23,5,deep);
          rect(x+1,-19,3,2,i%2 ? lip:wall);
        }
        break;
      case 'manor': case 'ruins': case 'citadel': case 'shrine':
      case 'highland': case 'garden': case 'forest':
        if (biome==='garden' || biome==='forest' || biome==='highland') {
          const x=mirror*8;
          if(biome==='highland') spruce(x,-6,14,42,paint);
          else {
            rect(x-3,-26,7,22,ink);
            rect(x-2,-26,3,22,wall);
            for(const [u,v] of [[-8,-23],[5,-26],[-3,-33]]) branches(x+u,v,10);
          }
          for(let i=0;i<45;i++) {
            const a=pick(40)-20,b=-3-pick(11);
            rect(a,b,1,3,wall);
            if(i%4===0) strip(a,b,2,pick(2)?day:lit);
          }
        } else {
          brick(-23,-d,46,d-2);
          for (const x of [-22,22]) {
            slab(x,-2,7,d+6);
            rect(x-1,-d-5,3,4,lit);
          }
          for(const x of [-12,0,12]){
            disc(x,mid-3,5,5,ink);
            rect(x-5,mid-3,11,-mid,ink);
            rect(x-3,mid-3,3,6,deep);
            strip(x-2,mid+1,4,lit);
            strip(x-4,-4,9,lip);
          }
          strip(-21,-d,42,day);
        }
        break;
      case 'frost': case 'volcanic': case 'cavern': case 'dream':
        for(let i=0;i<4;i++) slab(0,-2-i*3,45-i*6,d-9-i*2,wall);
        disc(0,mid-9,12,5,ink);
        disc(0,mid-9,10,4,paint);
        disc(0,mid-9,8,3,lit);
        shard(0,mid-12,7,20+pick(11));
        break;
      case 'harbor': harbour(); break;
    }
  }

  function clocktower() {
    brick(-12,tower+3,24,-tower-5);
    for(const x of [-11,9]) rect(x,tower+8,2,-tower-11,lip);
    panes(-7,-16,16,2,3);
    const y=tower+15;
    disc(0,y,10,10,ink);
    disc(0,y,9,9,lip);
    disc(0,y,8,8,lit);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      rect(Math.sin(a)*7,y+Math.cos(a)*7,1,1,deep);
    }
    slope(0,y,0,y-6,ink);
    slope(0,y,mirror*4,y+2,ink);
    disc(0,y,1,1,paint);
    taper(0,tower-16,0,16,20,ink);
    taper(0,tower-14,0,13,16,paint);
    slope(0,tower-12,-11,tower+1,lip);
    rect(0,tower-23,1,10,day);
    disc(0,tower-23,2,2,lit);
  }
  function orrery() {
    for(let i=0;i<4;i++) slab(0,-2-i*3,50-i*7,d-7-i*4,wall);
    const y=mid-15;
    disc(0,y,12,5,ink);
    disc(0,y,10,4,lit);
    const radius=18;
    const cy=y-radius;
    disc(0,cy,radius+3,radius+3,ink);
    disc(0,cy,radius+2,radius+2,day);
    disc(0,cy,radius+1,radius+1,wall);
    disc(0,cy,radius-1,radius-1,deep);
    disc(0,cy,radius-3,radius-3,lit);
    disc(0,cy,radius-4,radius-4,paint);
    disc(-1,cy,radius-6,radius-6,deep);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      rect(Math.sin(a)*radius-1,cy+Math.cos(a)*radius-1,3,3,i%3 ? day : lit);
    }
    for(let i=0;i<16;i++) rect(pick(15)-7,cy+pick(15)-7,1,1,lit);
    disc(0,cy,6,6,wall);
    disc(-1,cy-1,5,5,lip);
    strip(-4,cy-4,4,day);
    slope(-11,cy+4,11,cy-4,lit);
    slope(-9,cy+4,10,cy-3,day);
  }
  function duneStation() {
    slab(0,-4,47,d+1,wall);
    slab(0,-8,40,11,deep);
    rect(-18,-16,36,6,ink);
    panes(-17,-15,36,1,6);
    for(const x of [-19,0,19]){
      rect(x-1,-20,3,15,deep);
      rect(x-1,-20,1,15,lip);
    }
    if (main) {
      stack(-10*mirror,mid-1,9,18);
      for(const x of [-3,2]) rect(-10*mirror+x,mid-15,2,9,paint);
      mast(15*mirror,mid-2,29);
      banner(5,mid-3,22);
    } else turbine(0,mid-6,9);
    strip(-19,-18,38,lit);
  }

  // The wide, shallow landings near the Gallery are seen in the foreground
  // on arrival. Use horizontal silhouettes here instead of scaling a tower.
  function landing() {
    if (['harbor','island','forest','garden','highland','meadow'].includes(biome)) {
      // Timber walkway crossing a flooded reed bed. Cluster the grasses at
      // the back to leave a clean readable edge where the player stops.
      disc(0,mid,24,Math.floor(d*.38),'#1c5162');
      for(let j=0;j<20;j++) strip(pick(33)-17,mid+pick(12)-4,2+pick(4),'#569e9d');
      for(const x of [-18,17]) {
        if(biome==='island') palmtree(x,-d+11,15);
        else if(biome==='harbor') {
          stack(x,mid,4,18);
          rect(x-2,mid-23,5,5,lit);
        } else branches(x,-d+5,9);
      }
      for(let j=0;j<22;j++){
        const x=pick(35)-18,y=-d+6+pick(7);
        rect(x,y,1,6,'#688849');
        strip(x,y,2,pick(3)?day:lit);
      }
      for(let i=0;i<15;i++){
        const x=-22+i*3;
        const bend=Math.round(4*Math.sin(i*Math.PI/14));
        rect(x,-13-bend,3,10,ink);
        rect(x,-13-bend,2,9,'#946243');
        strip(x,-13-bend,2,lip);
        if(i%7===0) {
          rect(x,-18-bend,2,7,deep);
          strip(x,-18-bend,2,day);
        }
      }
      return;
    }
    if (['dream','volcanic','cavern','frost'].includes(biome)) {
      // A low mineral spring and a run of needles down the back wall.
      for(let j=-2;j<3;j++) shard(j*9,mid,5,10+pick(10));
      for(let i=0;i<3;i++) {
        const y=-9-i*2;
        disc(0,y,23,8,ink);
        disc(0,y,22,7,lip);
      }
      disc(0,-13,20,6,deep);
      disc(0,-12,18,4,paint);
      for(let j=0;j<14;j++) strip(pick(26)-13,-14+pick(6),2+pick(4),lit);
      return;
    }
    if (['orbital','foundry','lab','metro','noir','neon','stage','arena'].includes(biome)) {
      // Trussed transit stop with lamps and glass blinds.
      const y=mid-6;
      rect(-22,y,44,-y-5,wall);
      for(let x=-21;x<21;x+=6) {
        rect(x,y+3,5,-y-9,deep);
        rect(x+1,y+4,3,-y-13,lip);
        rect(x+1,y+4,1,-y-17,day);
      }
      rect(-4,-15,8,11,ink);
      strip(-3,-14,6,lit);
      for(const x of [-24,21]) {
        rect(x,y,3,-y-3,ink);
        rect(x,y+4,1,-y-10,lit);
      }
      slab(0,y+4,54,17,paint);
      for(let j=0;j<4;j++) {
        const x=-23+12*j;
        rect(x,y-10,10,7,deep);
        strip(x+1,y-9,8,lip);
        strip(x+1,y-5,8,lit);
      }
      strip(-23,y,46,lit);
      rect(12*mirror,-d-16,9,9,ink);
      strip(12*mirror,-d-16,8,paint);
      rect(12*mirror+2,-d-14,4,5,lit);
      rect(12*mirror+3,-d-7,1,Math.max(3,d+y-2),wall);
      return;
    }
    // A long chapel / waystation with twin lamps and an entrance portico.
    brick(-23,mid,46,-mid-2);
    for (const x of [-16,-9,9,16]){
      rect(x-2,mid+4,5,8,deep);
      rect(x-1,mid+6,3,4,lit);
      strip(x-3,mid+11,7,lip);
    }
    rect(-4,-13,9,11,ink);
    rect(-2,-11,5,9,paint);
    for(let i=0;i<10;i++){
      const x=-18-i,y=mid-9+i;
      strip(x,y,-2*x,paint);
      if (i%2===0) strip(x,y,-2*x,deep);
    }
    for(const x of [-21,21]) {
      stack(x,mid,4,15);
      taper(x,mid-25,0,6,10,paint);
    }
    strip(-23,mid,46,day);
    banner(-2,mid-7,14);
  }
  // Foreground vistas sit on a full collision island. A painted façade is
  // never used to bridge a street, even when two buildings face one another.
  function spaceport() {
    // Landing cradle, side service rails and a moored transport, seen from above.
    slab(0,-2,49,d,wall);
    const y=mid-6;
    for (const side of [-1,1]) {
      const rail=21*side;
      rect(rail-2,-d+3,4,d-10,ink);
      for(let j=0;j<d-12;j+=7) {
        rect(rail-1,-d+4+j,2,2,lit);
        rect(rail-7*side,-d+5+j,1,3,lip);
      }
      mast(side*22,-d+4,side===mirror?21:12);
      rect(side*10-3,y-17,6,36,deep);
      rect(side*10-2,y-17,4,36,lip);
      for(let j=0;j<3;j++) strip(side*10-2,y+12+j*2,4,lit);
    }
    taper(0,y-18,0,20,28,ink);
    taper(0,y-17,0,18,25,lip);
    taper(0,y-13,1,11,22,paint);
    for(let i=0;i<18;i++){
      strip(-i,y-10+i,i,day);
      strip(-i,y-10+i,1,wall);
    }
    stack(0,y+13,5,32);
    taper(0,y-24,0,5,10,lip);
    taper(0,y-18,0,4,10,ink);
    taper(0,y-17,0,3,8,paint);
    strip(-2,y-11,4,lit);
    strip(-2,y+14,5,lit);
    rect(-2,-6,5,2,day);
  }
  function pressureVault() {
    // Concentric inspection rings on a partly buried intake.
    const y=mid-10;
    const furnace=biome==='foundry';
    for (const side of [-1,1]) {
      stack(side*18,y+13,5,rise+13);
      slab(side*18,-3,14,12,wall);
      strip(side*18-4,-10,8,lit);
      for(let k=0;k<4;k++) strip(side*18-4,-8+k,4,deep);
    }
    disc(0,y,17,17,ink);
    disc(0,y,16,16,lip);
    disc(0,y+1,14,14,deep);
    disc(0,y+1,12,12,ink);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      rect(Math.sin(a)*14-1,y+Math.cos(a)*14-1,2,2,day);
    }
    if(furnace){
      for(let i=-8;i<9;i++){
        const n=Math.floor(Math.sqrt(84-i*i));
        strip(-n,y+i,n*2+1,paint);
        if (n>4) strip(-n+3,y+i,n*2-5,lit);
      }
      for(let i=-6;i<=6;i+=4) rect(i,y-9,2,20,ink);
      rect(-11,y+2,23,2,deep);
      rect(-5,y+14,11,-y-16,wall);
      rect(-3,y+14,7,-y-16,paint);
      rect(-2,y+14,3,-y-17,lit);
    } else {
      disc(0,y+1,10,10,paint);
      disc(-1,y,8,8,wall);
      for(let i=-7;i<8;i++){
        const u=Math.round(Math.cos(i*.55)*5);
        strip(u,y+i,2,lit);
        strip(-u,y+i,2,day);
        if(i%3===0) strip(-Math.abs(u),y+i,2*Math.abs(u)+1,lip);
      }
      for(let j=0;j<4;j++) strip(-6,y+19+j*2,13,wall);
    }
  }
  function skylineTower() {
    // A deep stepped roof, suspended advert and narrow cyan light shafts.
    const y=-d-7;
    rect(-18,y,34,-y-3,ink);
    for(let j=0;j<5;j++){
      const x=-16+j*6;
      rect(x,y+3,5,-y-7,wall);
      for(let n=y+5;n<-5;n+=4) rect(x+1,n,4,2,pick(3)?deep:lit);
      rect(x,y+3,1,-y-7,j%2?lip:paint);
    }
    for(let j=0;j<3;j++){
      const u=y-j*6;
      slab(-2,u+3,44-j*10,13,deep);
      strip(-20+j*5,u-2,36-j*10,paint);
      strip(-20+j*5,u,26-j*10,lit);
    }
    mast(-9,y-19,18);
    mast(2,y-18,11);
    const a=mirror*13;
    slab(a,-12,21,Math.floor(d*.60)+7,paint);
    rect(a-8,-Math.floor(d*.60)-15,17,Math.floor(d*.60),ink);
    for(let i=0;i<Math.floor(d*.60)-14;i+=3) strip(a-7,i-Math.floor(d*.60)-14,15,deep);
    if(universe==='Neon Requiem'){
      // Nadir-9 district number.
      rect(a-5,-34,11,11,paint);
      rect(a-3,-32,7,7,lit);
      rect(a-1,-30,3,3,deep);
      rect(a+2,-30,2,10,lit);
      rect(a-3,-21,6,2,lit);
    } else {
      const r=6+bay;
      disc(a,-25,r,r,lit);
      disc(a+1,-25,r-2,r-2,deep);
      for(let i=0;i<3;i++) slope(a-5,-22+i,a+6,-30+i,paint);
    }
    strip(-22,-7,42,lit);
    strip(-20,-4,40,paint);
  }
  function marquee() {
    const y=mid-3;
    brick(-21,-d,42,d-2);
    const r=biome==='metro'?14:10;
    disc(0,-d,r,r,ink);
    disc(0,-d,r-1,r-1,wall);
    disc(0,-d,r-2,r-2,deep);
    for(let i=-r+3;i<r-2;i+=3){
      const h=Math.round(Math.sqrt((r-2)**2-i*i));
      rect(i,-d-h,2,h+2,pick(2)?lip:day);
    }
    for(const x of [-18,18]){
      rect(x-2,-d,5,d-3,ink);
      rect(x-1,-d,2,d-4,lip);
      strip(x-3,-6,7,day);
      strip(x-3,-d+1,7,day);
    }
    for(let i=-2; i<3; i++){
      const x=i*6;
      rect(x-2,y+4,5,-y-7,ink);
      rect(x-1,y+5,3,-y-10,wall);
      rect(x-1,y+6,1,3,lit);
    }
    slab(0,y+5,51,16,paint);
    rect(-18,y-8,37,8,day);
    rect(-16,y-7,33,6,ink);
    for(const side of [-1,1]){
      strip(side<0?-14:5,y-4,10,lit);
      strip(side<0?-11:5,y-2,7,paint);
    }
    disc(0,y-4,3,3,lit);
    strip(-1,y-4,3,paint);
    for(let i=-22;i<23;i+=3) strip(i,y+2,1,lit);
    rect(-12,-5,24,2,deep);
    strip(-12,-5,24,lip);
  }
  function schooner() {
    for(let i=0;i<d-8;i+=4){
      strip(-24+pick(12),-d+5+i,14+pick(13),wall);
      strip(pick(13),-d+6+i,5,lip);
    }
    const y=mid+9;
    taper(0,y,24,15,9,ink);
    taper(0,y+1,22,15,7,wall);
    strip(-21,y,43,day);
    for(let i=-15;i<=15;i+=5) rect(i,y+3,2,2,pick(3)?deep:lit);
    for(const x of [-7,9]){
      const h=x<0?d+11:d-1;
      rect(x-1,y-h,3,h,ink);
      rect(x,y-h,1,h,lip);
      slope(x,y-h+5,x-14,y-1,lip);
      slope(x,y-h+5,x+14,y-1,lip);
      for(let i=0;i<2;i++){
        const span=Math.floor((h-6)/2);
        const top=y-h+i*span+3;
        for(let j=0;j<span-1;j++){
          const belly=Math.floor(Math.sin(j*Math.PI/span)*3);
          strip(x-8-belly,top+j,15,i===0 ? day:lip);
          strip(x-7-belly,top+j,2,paint);
          strip(x+4-belly,top+j,3,wall);
        }
        strip(x-10,top,19,ink);
      }
      banner(x,y-h+4,12);
    }
  }

  function canopy() {
    const y=mid-7;
    // The accessible side is lit from below, with the observation gallery
    // hanging off the facing side of a single mature tree.
    for(let i=-2; i<=2; i++) {
      const h=-y+pick(5);
      const x=i*4;
      for(let j=1; j<h;j++){
        const u=x+Math.round(i*5*j*j/(h*h));
        strip(u-3,y+j-4,6,ink);
        strip(u-2,y+j-4+1,4,j%5?paint:wall);
      }
    }
    branches(0,y-29,16);
    branches(-13,y-17,13);
    branches(13,y-17,13);
    branches(-5,y-25,10);
    branches(8,y-28,10);
    for(let i=0;i<32;i++) {
      const x=pick(40)-20,u=pick(18)+y-29;
      strip(x,u,1+pick(4),pick(4) ? lip:day);
    }
    if(universe==='Viridienne Ultime' || universe==='Digimon' || universe==="Avatar (Na'vi)") {
      for(let j=0;j<2;j++) {
        const c=j?'#71fff6':'#2ec4a9';
        for(let x=-25; x<26; x++) strip(x,y-21+j*9+Math.floor(Math.sin(x*.15+j)*5),1,c);
      }
      for(const x of [-17,14]) {
        rect(x,y-12,1,18,lip);
        disc(x,y+6,2,2,'#83ffff');
      }
    }
    rect(-12,y-8,24,11,ink);
    for(let i=-10;i<11;i+=4) rect(i,y-6,3,6,pick(4)?lit:paint);
    taper(0,y-19,0,15,12,ink);
    taper(0,y-17,0,13,9,lip);
    for(let i=0;i<3;i++) strip(-4-i*3,y-15+i*3,9+i*6,deep);
    slab(0,y+7,34,6,paint);
    rect(-5,y+6,2,-y-9,wall);
    rect(3,y+6,2,-y-9,wall);
    for(let i=y+6;i<-4;i+=3) strip(-5,i,10,lit);
  }
  function cascade() {
    const water='#448ac6';
    disc(0,-9,21,7,ink);
    disc(0,-10,20,6,water);
    const y=-d-6;
    if (biome==='island'){
      for(let j=0; j<5; j++) {
        const x=pick(14)-6;
        slab(x,-14-j*6,42-j*4,d-20,wall);
      }
      palmtree(-14,-19,d-17);
      palmtree(13,-15,d-12);
    } else {
      for(let i=0;i<3;i++){
        const n=7+i*4,u=y+8+i*12;
        stack(0,u+10,3,11);
        disc(0,u,n,5,deep);
        disc(0,u-1,n-1,4,lip);
        disc(0,u-2,n-2,2,water);
      }
      shard(0,y+4,5,14);
      for(let i=0;i<2;i++) branches(i?18:-18,-13,7);
    }
    for(let i=-6;i<7;i++){
      const x=Math.round(i*.72), top=y+9+pick(5);
      const h=-top-8;
      rect(x,top,1,h,i%2?water:'#85efe2');
      rect(x,top+pick(Math.max(1,h-5)),1,4,day);
    }
    for(let i=0;i<26;i++) strip(pick(24)-12,-8-pick(6),2,day);
  }
  function arches() {
    // Freestanding aqueduct. Missing stones, creepers and a broken parapet.
    const cave=biome==='cavern';
    const y=mid-4;
    const r=19;
    disc(0,y,r+5,r+5,ink);
    disc(0,y,r+4,r+4,wall);
    rect(-24,y,49,-y-3,wall);
    disc(0,y,r,r,deep);
    disc(0,y,r-2,r-2,ink);
    rect(-17,y,35,-y-3,ink);
    for(let i=0;i<15;i++){
      const a=i/14*Math.PI;
      slope(Math.cos(a)*17,y-Math.sin(a)*17,Math.cos(a)*23,y-Math.sin(a)*23,i%2?lip:deep);
    }
    brick(-24,y+1,8,-y-3);
    brick(16,y+1,8,-y-3);
    if(cave){
      for(const side of [-1,1]){
        shard(21*side,-4,5,21+pick(13));
        slope(side*4,y,side*10,-3,lip);
        slope(side*5,y,side*11,-3,day);
      }
      for(let j=0;j<5;j++) strip(-6-j,y+j*4,12+2*j,wall);
      rect(0,y-15,1,7,lip);
      disc(0,y-8,3,3,lit);
    } else {
      brick(-9,y-29,21,6);
      brick(2,y-31,13,5);
      for(let i=0;i<7;i++) {
        const x=6+pick(11);
        const h=5+pick(19);
        rect(x,y-25,1,h,paint);
        for(let j=0;j<h;j+=4) strip(x-pick(2),y-25+j,3,paint);
      }
      for(let i=0;i<10;i++) slab(pick(26)-13,-1-pick(9),7,6,wall);
    }
  }
  function keep() {
    const y=-d-7;
    brick(-13,y,26,-y-3);
    for(let i=0;i<2;i++){
      const x=i?17:-17;
      brick(x-6,mid-6,12,-mid+3);
      slab(x,mid-4,15,12);
      taper(x,mid-31,0,9,21,deep);
      taper(x,mid-29,0,7,16,paint);
      slope(x,mid-28,x-6,mid-14,lip);
    }
    slab(0,y+7,31,17);
    for(let i=-13;i<14;i+=6) rect(i,y+3,4,6,lip);
    banner(1,y-6,23);
    for(let j=0;j<3;j++) rect(j*7-8,y+12,3,9,ink);
    if (universe==='Valedor: The Shattered Crown') {
      rect(-6,y+9,13,11,paint);
      for(const x of [-4,0,4]) rect(x,y+11,2,6,lit);
      strip(-4,y+16,10,lit);
    }
    disc(0,-16,7,7,ink);
    rect(-7,-16,15,13,ink);
    for(let i=-6;i<=6;i+=3) rect(i,-18,2,14,wall);
    strip(-5,-15,11,lip);
    strip(-5,-7,11,lip);
    for (const x of [-16,16]) rect(x,-22,2,7,lit);
  }
  function sanctuary() {
    // Elevated entrance with inset steps and a strong lit lintel.
    brick(-21,mid,42,-mid-3);
    const y=mid-13;
    for(const x of [-18,-11,-6,6,11,18]){
      stack(x,mid+4,3,22);
      strip(x-3,mid+3,7,day);
    }
    if(biome==='shrine' && ['Aegea: War of the Moirai','Ghost','Hexen'].includes(universe)){
      taper(0,y-20,0,25,14,deep);
      taper(0,y-18,0,21,11,lip);
      disc(0,y-12,3,3,lit);
    } else {
      for(let j=0;j<3;j++){
        const w=24-j*5,u=y-j*10;
        taper(0,u-17,2,w,14,paint);
        for(let i=-w;i<=w;i++){
          const v=u-3-Math.floor((i/w)**4*4);
          rect(i,v-4,1,4,deep);
          strip(i,v-4,1,lip);
          strip(i,v,1,lit);
        }
      }
      mast(0,y-35,7);
    }
    for(let j=0;j<5;j++) strip(-7-j,mid+6+j*2,15+2*j,lip);
  }
  function drillingTower() {
    const y=-d-5;
    for (const x of [-16,16]){
      stack(x,-5,9,rise+4);
      rect(x-6,-rise,12,5,paint);
      rect(x-6,-rise+5,12,2,day);
    }
    for(const side of [-1,1]){
      const x=13*side;
      slope(x,-5,4*side,y-11,day);
      slope(x+1,-5,4*side+1,y-11,deep);
      for(let i=0;i<6;i++){
        const a=y-9+i*7;
        slope((4+i)*side,a,-(5+i)*side,a+7,lip);
      }
    }
    slab(0,y-8,19,6,paint);
    mast(2,y-10,15);
    rect(-2,y-7,5,-y,ink);
    rect(-1,y-7,2,-y,lip);
    slab(0,-3,14,10);
    strip(-4,-7,9,lit);
  }
  function summit() {
    const ice=biome==='frost';
    const lava=biome==='volcanic';
    const y=-d-9;
    taper(0,y-1,2,25,-y,ink);
    taper(0,y,1,23,-y-2,deep);
    for(let i=1;i<-y-2;i++){
      const w=Math.round(i*22/(-y));
      strip(-w,y+i,w+1,wall);
      strip(-w,y+i,Math.floor(w*.5),lip);
      if(!lava && i<18+(i%3)) strip(-w,y+i,2*w+1,day);
    }
    if(lava){
      disc(0,y+6,10,3,ink);
      disc(0,y+5,8,2,lit);
      for(let j=0;j<3;j++){
        const x=(j-1)*11;
        for(let i=8;i<-y-2;i++) {
          const u=Math.round(Math.sin(.3*i+j)*2+x*i/(-y));
          strip(u-1,y+i,3,paint);
          strip(u,y+i,1,lit);
        }
      }
      for(let i=0;i<14;i++) rect(pick(26)-13,y+1-pick(22),1,2,pick(2)?lit:paint);
    } else {
      banner(0,y+4,20);
      for(const x of [-17,16]) spruce(x,-3,10,26+pick(10),ice?wall:paint);
      for(let i=0;i<4;i++) strip(-7+i,-7-i*4,10,day);
    }
  }
  function placard() {
    const y=mid-22;
    for(const x of [-15,15]){
      rect(x-2,y,5,-y-3,ink);
      rect(x-1,y,2,-y-5,lip);
      mast(x,y-2,10);
    }
    slab(0,y+25,52,32,deep);
    rect(-23,y-3,46,24,ink);
    for(let j=0;j<6;j++) strip(-21,y+j*3,42,deep);
    if (biome==='arena'){
      for(const x of [-12,11]) {
        rect(x-5,y+2,11,15,lit);
        rect(x-3,y+4,7,11,ink);
      }
      rect(-1,y+5,2,2,day);
      rect(-1,y+11,2,2,day);
    } else {
      for(let i=0;i<14;i++){
        const x=i*3-20;
        const h=4+pick(14);
        rect(x,y+18-h,2,h,paint);
        strip(x,y+16-h,2,lit);
      }
    }
    for(const x of [-20,20]){
      slab(x,-3,13,16,wall);
      disc(x,-11,5,5,ink);
      disc(x,-11,3,3,paint);
    }
  }
  function principal() {
    switch (biome) {
      case 'orbital': spaceport(); break;
      case 'foundry': case 'lab': pressureVault(); break;
      case 'metro': case 'noir': marquee(); break;
      case 'neon': skylineTower(); break;
      case 'harbor': schooner(); break;
      case 'island': case 'garden': cascade(); break;
      case 'forest': canopy(); break;
      case 'ruins': case 'cavern': arches(); break;
      case 'citadel': keep(); break;
      case 'shrine': sanctuary(); break;
      case 'desert':
        if (['The Mummy','Kemet: The Devoured Sun','Serious Sam','Star Wars'].includes(universe)) sanctuary();
        else drillingTower();
        break;
      case 'highland': case 'frost': case 'volcanic': summit(); break;
      case 'meadow': windmill(); break;
      case 'village': case 'manor': clocktower(); break;
      case 'dream': orrery(); break;
      case 'stage': case 'arena': placard(); break;
    }
  }

  // Visual echoes of the observation points from mosaicOriginalPlaces and
  // the three extension manifests. The physical viewpoint may be elsewhere.
  // These structures occupy only the lookout island, 110 by 86 world units.
  function originalLookout() {
    function dial(x,y,r,minute,hour) {
      disc(x,y,r+2,r+2,ink);
      disc(x,y,r+1,r+1,lip);
      disc(x,y,r,r,day);
      for(let j=0; j<12; j++) {
        const a=j*Math.PI/6;
        strip(x+Math.sin(a)*(r-1),y-Math.cos(a)*(r-1),1,deep);
      }
      slope(x,y,x+Math.sin(minute)*(r-1),y-Math.cos(minute)*(r-1),ink);
      slope(x,y,x+Math.sin(hour)*(r-3),y-Math.cos(hour)*(r-3),ink);
      rect(x-1,y-1,2,2,paint);
    }
    function gallery() {
      slab(0,-2,50,21);
      for(let x=-20;x<=20;x+=5){
        rect(x,-19,2,13,deep);
        rect(x,-19,1,11,lip);
      }
      slab(0,-16,54,10,deep);
      strip(-23,-19,46,lit);
      for(let j=0;j<4;j++) strip(-6-j,-10+2*j,13+2*j,day);
    }
    function folio(x,y,blank) {
      for(const side of [-1,1]){
        for(let i=0;i<16;i++){
          const v=y-Math.round(3*Math.sin(i*Math.PI/17));
          rect(x+side*i,v,1,16,ink);
          rect(x+side*i,v+1,1,13,'#fff0c4');
          if (i>1 && i<14) for(let j=3;j<13;j+=3) {
            if (blank && j===9) continue;
            strip(x+side*i,v+j,1,wall);
          }
        }
      }
      rect(x,y,1,15,paint);
    }
    function sun(x,y,r) {
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;
        slope(x+Math.cos(a)*(r+2),y+Math.sin(a)*(r+2),x+Math.cos(a)*(r+5),y+Math.sin(a)*(r+5),'#ffbd50');
      }
      disc(x,y,r,r,'#df6723');
      disc(x,y,r-1,r-1,'#ffb22d');
      disc(x-1,y-1,r-3,r-3,'#fff491');
    }
    switch(universe) {
      case 'Nexus de Convergence':
        gallery();
        for(const side of [-1,1]){
          stack(19*side,-21,4,36);
          shard(19*side,-56,4,14,'#5effd6');
          for(let j=0;j<3;j++) slope(side*13+j,-60,-side*13+j,-32,j===1?'#9cffee':'#4989a4');
        }
        folio(0,-28,true);
        break;
      case 'Neon Requiem':
        // Ghostline's patched canvas, with minute tubes for captured daylight.
        for(const x of [-21,21]) mast(x,-9,50);
        for(let i=-23;i<=23;i++){
          const y=-52+Math.round(9*Math.cos(i/15));
          rect(i,y,1,18,ink);
          rect(i,y+1,1,15,i%12===0?day:Math.floor(i/6)%2?paint:wall);
          if(i%4===0) rect(i,y+17,1,4,lit);
        }
        rect(-12,-38,7,5,deep);
        rect(6,-35,7,6,lip);
        strip(7,-34,5,day);
        for(let j=-2;j<3;j++){
          const x=j*8;
          rect(x-3,-20,7,16,ink);
          rect(x-2,-19,5,13,'#bd651f');
          rect(x-1,-14-pick(5),3,9,'#ffec75');
        }
        strip(-22,-7,44,lit);
        break;
      case 'The Aether Crown':
        gallery();
        for(const x of [-14,0,14]) {
          stack(x,-19,6,x===0?47:35);
          const y=x===0?-41:-35;
          disc(x,y,7,7,deep);
          disc(x,y,6,6,paint);
          disc(x,y,4,4,ink);
          for(let j=0;j<3;j++) {
            const a=j*Math.PI/3;
            slope(x-5*Math.cos(a),y-5*Math.sin(a),x+5*Math.cos(a),y+5*Math.sin(a),lit);
          }
          for(let j=0;j<4;j++) disc(x-3+pick(7),y-23-j*4,j+1,j+1,'#d7e7e5a0');
        }
        break;
      case 'Meridian Clockwork':
        clocktower();
        for(const side of [-1,1]) {
          const x=side*16;
          dial(x,-39,8,Math.PI*.75*side,Math.PI*side);
          for(let j=0;j<2;j++){
            const h=12+6*side*(j?1:-1);
            rect(x-4+j*7,-31,1,h,lip);
            slab(x-4+j*7,-24+h,6,8,paint);
          }
        }
        break;
      case 'Iron Tempest':
        // Moored airship above the airfield control glass.
        annex();
        for (const x of [-19,19]) {
          slope(x,-28,x/2,-55,day);
          mast(x,-27,13);
        }
        taper(19,-75,1,7,15,wall);
        disc(0,-63,24,11,ink);
        disc(0,-64,23,9,lip);
        disc(0,-62,21,6,wall);
        strip(-16,-67,32,day);
        for(const x of [-11,0,11]) rect(x,-72,2,17,deep);
        slab(0,-48,19,8,deep);
        strip(-5,-52,11,lit);
        break;
      case 'Helios 56':
        gallery();
        // Mid-century moon-pier, with the old exhibition's model globe.
        disc(0,-44,17,17,'#88f2ec');
        disc(0,-44,15,15,'#367aa1');
        disc(-5,-51,6,4,'#a0e191');
        disc(-2,-46,3,7,'#a0e191');
        disc(9,-41,4,6,'#a0e191');
        slope(-23,-38,23,-50,day);
        disc(19,-63,6,6,'#ffe6b4');
        disc(17,-64,2,2,'#cca98d');
        for(const x of [-22,22]) {
          rect(x-2,-39,5,21,'#ee9086');
          taper(x,-46,0,3,9,day);
          rect(x-4,-23,9,5,lip);
        }
        break;
      case 'Kemet: The Devoured Sun':
        gallery();
        for(const x of [-17,17]){
          stack(x,-17,6,40);
          taper(x,-69,0,7,13,day);
          for(let j=0;j<6;j++){
            const y=-51+j*5;
            strip(x-3,y,6,deep);
            rect(x+pick(5)-2,y,1,3,paint);
          }
        }
        sun(0,-52,9);
        taper(0,-38,12,6,5,lit);
        disc(0,-38,4,3,paint);
        break;
      case 'Imperium Aeternum':
        gallery();
        for(let j=0;j<4;j++){
          const x=-18+12*j;
          stack(x,-17,4,34);
          slab(x,-48,11,7);
          rect(x-3,-45,7,9,day);
          for(let k=0;k<=j;k++) rect(x-j+k*2,-43,1,5,ink);
        }
        taper(0,-70,0,25,15,wall);
        taper(0,-67,1,21,11,lip);
        strip(-25,-55,51,day);
        sun(0,-60,4);
        break;
      case 'Aegea: War of the Moirai':
        gallery();
        for(const x of [-20,20]) stack(x,-17,3,47);
        slab(0,-56,49,9);
        for(let i=0;i<14;i++){
          const x=-13+i*2;
          rect(x,-56,1,34,i%3 ? day : lit);
          for(let j=0;j<7;j++) rect(x,-24-j*3-Math.abs(7-i),2,2,j%2?paint:deep);
        }
        for(const x of [-10,2,13]) {
          rect(x,-53,3,12,wall);
          rect(x,-50,3,4,lit);
        }
        break;
      case 'Nine Realms: Last Twilight':
        // The last span stops at the broken end of the island.
        for(const x of [-18,18]){
          stack(x,-4,4,46);
          shard(x,-50,5,17);
        }
        for(let k=0;k<8;k++){
          const y=-11-k*5;
          strip(-13+k,y,26-2*k,day);
          for(let j=0;j<6;j++) {
            const u=4-k*.25;
            rect(-3*u+j*u,y+1,u,3,['#e687a9','#ffc78e','#e9df5c','#86edb4','#80d7fe','#bb97ed'][j]);
          }
        }
        break;
      case 'Tawantinsuyu: The Split Sun':
        for(let j=0;j<6;j++){
          slab(0,-2-j*6,53-j*6,18,wall);
          strip(-25+j*3,-9-j*6,49-j*6,lip);
        }
        for(const x of [-22,-10,10,22]) banner(x,-14,25-Math.abs(x)*.5);
        sun(0,-58,12);
        disc(0,-58,10,10,ink);
        rect(-1,-68,2,21,lit);
        break;
      case 'Yomi no Kage':
        sanctuary();
        for(let j=0;j<5;j++){
          const x=-18+j*9;
          rect(x,-29,1,9,lit);
          rect(x-3,-21,7,12,ink);
          rect(x-2,-20,5,10,day);
          rect(x,-18,1,5,paint);
          strip(x-1,-17,4,deep);
        }
        break;
      case 'Mandate of Nine Heavens':
        gallery();
        for(const x of [-18,18]) stack(x,-17,4,40);
        for(let i=-22;i<23;i++){
          const y=-51-Math.floor(i*i*.012);
          rect(i,y-5,1,7,paint);
          strip(i,y,1,lit);
        }
        for(let j=0;j<4;j++) {
          const x=-12+j*8, y=-45+j%2*4;
          rect(x-3,y,7,21,'#ffdfb4');
          strip(x-4,y,9,deep);
          strip(x-4,y+20,9,deep);
          for(let k=0;k<6;k++) strip(x-1,y+2+k*3,3,wall);
          rect(x,y+15,2,3,paint);
        }
        break;
      case 'Mythos Primordia':
        gallery();
        for(const x of [-21,21]) {
          rect(x-4,-61,9,38,wall);
          for(let j=0;j<4;j++) slab(x,-19-j*9,13,6,deep);
        }
        for(let i=0;i<5;i++){
          const r=16-i*3;
          for(let j=0;j<26;j++) {
            const x=j*Math.PI/13;
            rect(Math.cos(x)*r,-44+Math.sin(x*2)*r*.55,2,2,i%2 ? day:paint);
          }
        }
        disc(0,-44,3,3,lit);
        break;
      case 'The Crownless Sea':
        gallery();
        // Bare cross-spars by design. This port raises no flag.
        stack(0,-19,3,53);
        for(const side of [-1,1]){
          slope(0,-62,side*23,-17,lip);
          slope(0,-54,side*16,-18,day);
        }
        for(let i=0;i<3;i++) {
          const r=19-i*5;
          rect(-r,-34-i*12,r*2,2,wall);
          strip(-r,-34-i*12,r*2,lit);
        }
        taper(0,-57,8,4,7,lip);
        strip(-8,-57,17,day);
        break;
      case 'Aetherion: Seven Laws of Magic':
        // Seven shelf colours and the eighth, inked-in margin.
        for(const x of [-18,18]){
          rect(x-7,-62,15,50,ink);
          for(let j=0;j<7;j++){
            strip(x-8,-15-j*6,17,lip);
            for(let k=0;k<6;k++) rect(x-6+k*2,-20-j*6,1,5,[day,lit,paint,wall,lip,'#50aaa3','#ec6381'][(j+k)%7]);
          }
          shard(x,-60,5,12);
        }
        gallery();
        folio(0,-34,false);
        for(let j=0;j<3;j++) rect(13,-34+j*4,2,3,'#ec6381');
        break;
      case 'Infernum: Nine Pits':
        slab(0,-5,51,14,wall);
        stack(0,-14,4,47);
        shard(0,-59,6,19);
        for(const s of [-1,1]){
          const x=s*15,y=-34+s*4;
          slope(x-7,y,x,-55+s*4,lip);
          slope(x+7,y,x,-55+s*4,lip);
          taper(x,y,8,4,5,deep);
          strip(x-6,y,13,lit);
          strip(x-3,y-1,7,paint);
        }
        for(let i=0;i<3;i++) slope(-20,-60+i,20,-50+i,i===1?lit:wall);
        for(let i=0;i<9;i++){
          const x=-20+i*5;
          rect(x,-14,3,9,day);
          rect(x,-10+pick(3),3,5,paint);
        }
        break;
      case 'Ilyr Concordat':
        gallery();
        // The break between the two banks of pipes is the choir's rest.
        for(let i=0;i<10;i++){
          const x=i<5?-23+i*4:7+(i-5)*4;
          const h=21+Math.round(20*Math.abs(Math.sin(i*.72)));
          stack(x,-19,2,h);
          rect(x,-19-h+3,1,h-6,lit);
        }
        disc(0,-63,9,9,lit);
        disc(0,-63,8,8,paint);
        disc(-3,-66,4,3,day);
        for(let i=0;i<6;i++) strip(-4,-49+i*4,9,lit);
        break;
      case 'The Drowned Testament':
        harbour();
        for(let i=0;i<7;i++){
          // The beam stays inside the island, clear of the actual path.
          const x=-7*mirror;
          slope(x,tower-7,x+mirror*29,tower-13+2*i,'#ffecac92');
        }
        for(let j=0;j<4;j++) strip(-20+j*3,-8+j*2,12,day);
        break;
      case 'Valedor: The Shattered Crown':
        keep();
        slab(0,-23,18,14,deep);
        taper(0,-37,3,7,11,lit);
        strip(-8,-26,17,day);
        for(let i=0;i<7;i++) rect(-19+6*i,-8,3,5,lit);
        break;
      case 'Aevum Fracture':
        marquee();
        for(const x of [-12,12]) for(const y of [-61,-40]){
          dial(x,y,8,0,0);
          rect(x-3,y+7,7,3,paint);
          rect(x-2,y+7,1,3,day);
        }
        break;
      case 'Thalassa Mnémique':
        disc(0,mid,24,17,'#296189');
        for(let i=0;i<3;i++){
          disc(0,mid,20-5*i,13-3*i,'#76e0cc');
          disc(0,mid,19-5*i,12-3*i,'#285d7d');
        }
        for(const x of [-21,21]) stack(x,-6,4,45);
        slab(0,-47,53,8);
        for(let i=-1;i<=1;i++){
          const x=12*i,h=25+i*5;
          rect(x,-47,1,h,day);
          disc(x,-47+h,3,3,'#c6fff3');
          disc(x,-47+h,2,2,'#44ceaf');
        }
        break;
      case 'Méridien Creux':
        clocktower();
        dial(0,-43,17,0,.52);
        for(let i=0;i<4;i++){
          const x=-22+13*i;
          rect(x,-15,6,12,day);
          for(let j=0;j<3;j++) strip(x+1,-13+j*3,4,deep);
        }
        break;
      case 'Viridienne Ultime':
        canopy();
        sun(1,-69,10);
        for(const side of [-1,1]){
          disc(side*18,-61,6,6,'#89e7dc');
          disc(side*18-1,-61,5,5,deep);
          slope(side*24,-58,side*12,-64,lit);
        }
        break;
      default: return false;
    }
    return true;
  }

  // Each plan reserves at least one of the three middle plots along
  // the square. Use its widest northern pier for the district silhouette.
  const signature = biome==='meadow' || biome==='island' ? 'post-3'
    : biome==='metro' || biome==='ruins' ? 'post-2' : 'post-1';
  if (id===signature || id==='island-2') return principal();
  if (id==='quay-west') return landing();
  if (id==='quay-east') return utility();
  if (id==='lookout') {
    if (originalLookout()) return;
    if (['Back to the Future','Steins;Gate'].includes(universe)) return clocktower();
    if (["No Man's Sky",'Stargate','Stargate Universe','Stargate Atlantis','Stargate Infinity'].includes(universe)) return orrery();
  }
  const paired = ['orbital','lab','harbor','forest','citadel','frost','cavern','stage','arena','highland'];
  if (wing || (id==='post-3' && paired.includes(biome)) || id.endsWith('-lower')) return utility();
  if (biome==='desert' && !['The Mummy','Kemet: The Devoured Sun','Serious Sam','Star Wars'].includes(universe)) return duneStation();
  switch (biome) {
    case 'orbital': case 'foundry': case 'lab': industry(); break;
    case 'metro': case 'neon': case 'noir': city(); break;
    case 'harbor': harbour(); break;
    case 'island': case 'garden': case 'forest': woods(); break;
    case 'ruins': case 'citadel': case 'desert': case 'shrine': masonry(); break;
    case 'frost': case 'volcanic': case 'cavern': case 'dream': crystals(); break;
    case 'meadow': if (id==='lookout') windmill(); else house(); break;
    case 'village': case 'highland': case 'manor': house(); break;
    case 'stage': case 'arena': venue(); break;
  }
}

// Cache only one district's small textures, independent of language and camera.
// Lock state is part of the key so opening a path cannot leave a solid image.
export function drawBiomeLandmark(ctx,district,landmark,time,{player,reducedMotion=false}={}) {
  const {id,x,y,w,h,kind,opened}=landmark;
  const biome=district.place?.biome;
  if (!profiles.includes(biome)) return;
  const gate=kind==='gate';
  const world=String(district.universe || '');
  const name=gate?'gate':String(id || kind);
  const d=Math.max(22,Math.round(h/2));
  const top=d+skyline;
  const width=2*(half+rim), height=top+rim;
  let cache=sprites.get(ctx);
  if (!cache || cache.world!==world || cache.biome!==biome) {
    cache={world,biome,tone:hash(world),images:new Map()};
    sprites.set(ctx,cache);
  }
  const key=name+'|'+d+'|'+Boolean(opened);
  let image=cache.images.get(key);
  if (!image) {
    image=ctx.canvas?.ownerDocument?.createElement('canvas');
    if (image) { image.width=width; image.height=height; }
    const art=image?.getContext('2d');
    if (art) {
      art.translate(width/2,top);
      renderBuilding(art,biome,name,d,hash(world+'/'+name),cache.tone,opened,world);
      cache.images.set(key,image);
    } else image=null;
  }
  ctx.save();
  ctx.translate(x,y+MOSAIC_PERSON_FOOT_OFFSET);
  const sx=w/(half*2),sy=h/d;
  if (player && Math.abs(player.x-x)<w/2+18 && player.y<y+h/2 &&
    player.y>y-h/2-(gate?32:skyline*sy)) ctx.globalAlpha*=.45;
  ctx.translate(0,h/2);
  ctx.scale(sx,sy);
  if (image) {
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(image,-width/2,-top);
  } else renderBuilding(ctx,biome,name,d,hash(world+'/'+name),cache.tone,opened,world);
  if (gate) {
    const t=reducedMotion?0:time||0;
    const light=opened?'#9dffd8':'#ffaf84';
    ctx.globalAlpha*=.62+.34*Math.cos(t*2.7);
    ctx.fillStyle=light;
    for(const u of [-24,24]) ctx.fillRect(u-1,-d+1,3,d-5);
  }
  ctx.restore();
}
