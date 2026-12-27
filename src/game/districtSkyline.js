import { districtHorizon } from './architecturalHorizons.js';
import { paintDistrictHorizon } from './rooftopArt.js';

// Fixed 432 × 144 pixel-art layer. The world palette, street coordinates and
// roofline are independent from battle state, the floor and all actor sprites.
export function paintDistrictSky(ctx,site) {
  if(typeof Path2D!=='undefined' && districtHorizon(site.universe)){
    ctx.save();ctx.scale(.5,.5);
    paintDistrictHorizon(ctx,site.universe);
    ctx.restore();
    return;
  }
  const {biome,material,color}=site;
  const {base,shade,light,metal}=material;
  let seed=339;
  for(const c of site.universe)seed=(Math.imul(seed,31)+c.codePointAt(0))>>>0;
  const roll=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296*n)|0;
  const has=(...names)=>names.includes(biome);
  const city=has('orbital','neon','metro','noir','lab','arena','stage','foundry','manor');
  const woods=has('shrine','garden','forest','meadow','village','highland','frost');
  const water=has('harbor','island','dream');
  const dark='#080f20';
  const block=(x,y,w,h,fill)=>{ctx.fillStyle=fill;ctx.fillRect(Math.floor(x),Math.floor(y),w,h);};
  function disc(x,y,r,fill){
    for(let i=-r;i<=r;i++){
      const n=Math.floor(Math.sqrt(r*r-i*i));
      block(x-n,y+i,n*2+1,1,fill);
    }
  }
  ctx.save();
  const sky=ctx.createLinearGradient(0,0,0,136);
  sky.addColorStop(0,dark);sky.addColorStop(.47,shade);sky.addColorStop(.78,light);sky.addColorStop(1,color);
  block(0,0,432,144,sky);
  for(let i=0;i<176;i++)block(roll(432),roll(95),1,1,roll(3)?color+'70':'#fffad9');
  const sunX=86+roll(260),sunY=58+roll(17),r=12+roll(16);
  const halo=ctx.createRadialGradient(sunX,sunY,5,sunX,sunY,87);
  halo.addColorStop(0,color+'c0');halo.addColorStop(1,color+'00');
  block(0,0,432,144,halo);
  disc(sunX,sunY,r,metal);disc(sunX-2,sunY-2,r-2,'#fff5cd');
  if(has('orbital','dream','neon','lab')){
    disc(sunX-5,sunY+3,r-2,base);
    for(let i=0;i<223;i++){
      const x=sunX-105+i,y=sunY+24-i*.23;
      if(Math.abs(x-sunX)>r||x>=sunX)block(x,y,1,1+(i%3===0),color);
    }
    disc(sunX+38,sunY-27,5,color);
  }
  for(let j=0;j<52;j++){
    const x=roll(432),y=43+roll(58);
    block(x,y,8+roll(55),1+roll(3),shade+'55');
    block(x-4,y+1,7+roll(24),1,metal+'42');
  }
  for(let layer=0;layer<3;layer++){
    const ink=[light,base,shade][layer];
    let slope=0,alt=0;
    for(let x=0;x<432;x++){
      if(x%11===0)slope=(roll(11)-5)*.24;
      alt=Math.max(-20,Math.min(16,alt+slope));
      const y=85+layer*11+Math.round(alt+5*Math.sin(x/17+layer))+roll(3);
      block(x,y,1,144-y,ink);
      if(slope<-.3&&roll(3))block(x,y,1,1+roll(4),layer===0?metal+'85':light+'bb');
    }
    block(0,100+layer*9,432,41-layer*9,color+'19');
  }
  if(city){
    for(let layer=0;layer<2;layer++){
      const ink=layer?dark:shade;
      for(let x=-8;x<432;){
        const w=6+roll(19),h=10+roll(layer?31:47)+(roll(7)===0?25:0);
        const y=132-h;
        block(x,y,w,h,ink);block(x,y,w,1,light);
        block(x+w-4,y+1,3,h-1,base+'90');
        if(has('lab','orbital')){block(x-2,y+2,w+4,4,ink);block(x,y+5,w,1,color);}
        if(has('noir','manor'))for(let j=0;j<6;j++)block(x+j,y-j,w-2*j,1,ink);
        if(roll(3)===0){
          block(x+3,y-14,1,14,ink);block(x+2,y-14,3,1,'#ff8368');
          if(biome==='foundry')for(let k=0;k<8;k++)disc(x+3+k,y-17-2*k,2+roll(4),shade+'99');
        }
        const lights=has('stage','neon','arena')&&roll(2)?'#ff84c3':roll(2)?metal:color;
        for(let k=3;k<h;k+=4)for(let l=2;l<w-3;l+=4)if(roll(4)===0)block(x+l,y+k,2,1,lights);
        if(has('neon','metro','stage','arena')&&roll(3)===0)block(x+2,y+2,2,h-4,lights);
        x+=w+1+roll(layer?11:4);
      }
    }
    if(has('orbital','metro','arena')){
      for(let x=0;x<432;x+=42)block(x,101,4,32,dark);
      block(0,97,432,5,dark);block(0,98,432,1,color);
      for(let x=0;x<432;x+=9)block(x,100,6,1,metal);
    }
  }else if(woods){
    for(let x=-2;x<438;x+=4+roll(10)){
      const h=14+roll(43),cy=132-h;
      block(x,cy,2,h,dark);
      for(let j=0;j<h-5;j++){
        const span=Math.round(j*.23*(1-(j%10)*.04));
        block(x-span,cy+j,span*2+1,1,dark);
        if(biome==='frost'&&j%10===1)block(x-span,cy+j,span,1,metal);
      }
      if(has('garden','shrine','village'))disc(x,cy,6+roll(8),roll(2)?shade:base);
    }
    if(has('shrine','village'))for(let x=22;x<432;x+=54){
      block(x,105,24,28,dark);block(x+6,115,10,5,metal);
      for(let j=0;j<13;j++)block(x+10-j,93+j,j*3+2,1,dark);
      block(x-4,105,35,2,color);
    }
  }else{
    for(let i=0;i<12;i++){
      const x=roll(432),y=67+roll(42),w=6+roll(13);
      block(x,y,w,134-y,dark);block(x,y,2,134-y,base);
      block(x-2,y,w+4,3,shade);
      if(has('citadel','ruins','harbor'))for(let j=0;j<w;j+=5)block(x+j,y-4,3,4,dark);
      if(biome==='cavern')for(let j=0;j<y-11;j++)block(x+j/6,j,Math.max(1,w-j/5),1,shade);
      if(has('volcanic','desert'))block(x+2,y+3,1,33,'#ff9369');
    }
  }
  if(water){
    block(0,104,432,40,base);
    for(let i=0;i<205;i++)block(roll(432),104+roll(34),2+roll(16),1,roll(2)?color+'65':shade);
    for(let i=0;i<7;i++){
      const x=roll(410),y=108+roll(15);
      block(x,y,17,3,dark);block(x+6,y-19,1,19,dark);
      for(let j=0;j<13;j++)block(x+7,y-17+j,1+Math.floor(j*.65),1,metal);
    }
  }
  block(0,132,432,12,dark);
  block(0,133,432,1,color+'88');
  block(0,0,432,144,'#03091a39');
  ctx.restore();
}

export function paintDistrictBackdrop(ctx,site,width,top) {
  const layer=ctx.canvas.ownerDocument.createElement('canvas');
  layer.width=432;layer.height=144;
  paintDistrictSky(layer.getContext('2d'),site);
  ctx.save();
  ctx.imageSmoothingEnabled=false;
  // Crop the edges on portrait screens instead of stretching the skyline.
  const scale=Math.max(width/432,top/144);
  ctx.drawImage(layer,(width-432*scale)/2,top-144*scale,432*scale,144*scale);
  ctx.restore();
}
