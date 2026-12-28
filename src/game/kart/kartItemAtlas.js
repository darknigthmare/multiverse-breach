// The supplied workshop sheet has eight illustrated cards across its first
// strip. The shot and movement studies below have independent baselines.
// Input rectangles refer to the 1402 x 1122 master. A uniformly resized
// copy of the sheet has the same normalised crop in Canvas and CSS.
const width=1402,height=1122;
const cards=[18,200,384,564,740,915,1084,1240].map(x=>[x,28,162,162]);
const names=['projectile','trap','pulse','shield','boost','mirror','anchor','cache'];
export const raceCards=Object.fromEntries(names.map((name,i)=>[name,cards[i]]));
export const shotCell=[1138,237,236,86];

export function cardStyle(url,item){
  const [x,y,w,h]=raceCards[item]||raceCards.cache;
  return {
    backgroundImage:'url("'+url+'")',
    backgroundSize:(100*width/w)+'% '+(100*height/h)+'%',
    backgroundPosition:(100*x/(width-w))+'% '+(100*y/(height-h))+'%'
  };
}

export function paintCell(ctx,image,box,x,y,w,h){
  if(!image?.complete||!image.naturalWidth||!image.naturalHeight)return false;
  const u=image.naturalWidth/width,v=image.naturalHeight/height;
  ctx.drawImage(image,box[0]*u,box[1]*v,box[2]*u,box[3]*v,x,y,w,h);
  return true;
}

export function drawPickupCard(ctx,image,frame,x,y,size){
  return paintCell(ctx,image,cards[frame],x,y,size,size);
}
