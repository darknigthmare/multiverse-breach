import { MOSAIC_PERSON_FOOT_OFFSET } from './mosaicCityRuntime.js';
import { wingEntrance, wingForDoor } from './mosaicWorksites.js';

// Place a small bay in the occupied footprint, off-centre so the original
// shop sign and the central pedestrian entrance remain visible.
export function worksiteDoor(ctx,district,prop,player){
  const wing=wingForDoor(district.universe,prop.id);
  if(wing<0 || !district.universe)return;
  const {x,y}=wingEntrance(prop,wing);
  const gold=wing?'#ffc478':'#75e4ff';
  const base=wing?'#674432':'#245069',edge=wing?'#be8457':'#4ba5b4';
  const wood=['shrine','village','garden','forest','manor','ruins'].includes(district.place.biome);
  const block=(u,v,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(u,v,w,h);};
  ctx.save();
  ctx.translate(x,y+MOSAIC_PERSON_FOOT_OFFSET-42);
  if(player && Math.abs(player.x-x)<51 && Math.abs(player.y-y+90)<80)ctx.globalAlpha*=.55;
  block(-41,-69,82,70,'#061222');
  for(const d of [-1,1]){
    block(31*d-7,-62,14,61,base);block(31*d-4,-54,8,49,edge);
    block(31*d-3,-43,6,25,gold);block(31*d-7,-8,14,8,base);
  }
  if(wood){
    for(let i=0;i<5;i++){
      block(-45+i*6,-68-4*i,90-12*i,6,base);
      block(-45+i*6,-68-4*i,90-12*i,2,edge);
    }
  }else{
    block(-44,-72,88,12,base);block(-36,-78,72,8,edge);
    for(let j=-3;j<=3;j++)block(j*11-3,-68,6,7,gold);
  }
  block(-24,-56,48,56,edge);block(-20,-52,40,52,'#0c1826');
  for(let i=0;i<3;i++)block(-24-i*4,-9+i*4,48+8*i,3,i===2?gold:edge);
  const one=wing===0;
  block(-8,-43,16,5,gold);block(one?-2:3,-41,5,11,gold);
  block(one?-2:-8,-31,one?5:16,5,gold);block(one?-2:-8,-30,5,10,gold);block(-8,-21,16,5,gold);
  if(one)block(-8,-41,6,6,gold);
  ctx.restore();
}
