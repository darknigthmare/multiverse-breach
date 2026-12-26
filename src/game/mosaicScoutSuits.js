// Costumes sit between the scout and the independent scarf, coat and
// satellite colours. Coordinates are relative to the centre of one cell.
const silhouettes={
  dojo:['sash','crest'],stage:['sash','wings'],bastion:['pauldrons','visor'],
  precinct:['pauldrons','cap'],mill:['pauldrons','crest'],vault:['sash','cap'],
  neon:['fins','visor'],lab:['fins','cap'],manor:['mantle','wings'],
  tomb:['mantle','crest'],glacier:['fins','wings']
};
export function suitLayer(ctx,suit,front){
  const [cut,head]=silhouettes[suit.style];
  const {coat,shade,stitch,scarf,orbit,seed}=suit;
  function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
  ctx.save();
  for(let i=0;i<2;i++){
    ctx.scale(-1,1);
    if(!front){
      if(cut==='sash'||cut==='mantle'){
        for(let j=0;j<9;j++){
          const x=12+j+2*Math.floor(j/3);
          box(x-6,j*4-7,cut==='mantle'?13:8,5,shade);
          box(x,j*4-7,3,5,j%3?coat:stitch);
        }
      }else if(cut==='fins'){
        for(let j=0;j<4;j++){
          box(18+j*3,-19+j*7,4,28,shade);box(18+j*3,-19+j*7,4,9,orbit);
        }
      }
      continue;
    }
    if(cut==='pauldrons'){
      box(14,-2,15,12,shade);box(14,-3,14,5,coat);box(22,-2,3,7,stitch);
    }else{
      box(12,2,9,5,shade);box(13,2,6,3,coat);
    }
    if(head==='wings'){
      for(let j=0;j<4;j++){
        box(10+4*j,-22-j*2,4,14-j*2,shade);
        box(10+4*j,-23-j*2,4,5,stitch);
      }
    }else if(head==='crest'){
      box(2,-31,5,14,shade);box(2,-30,4,9,stitch);box(7,-26,6,7,scarf);
      box(12,-23,8,5,coat);
    }else if(head==='cap'){
      box(0,-29,19,10,shade);box(0,-21,23,4,coat);box(0,-17,20,3,stitch);
    }else{
      box(0,-22,19,8,shade);box(0,-20,17,3,orbit);
      box(18,-16,5,10,coat);
    }
    for(let j=0;j<seed%3+1;j++)box(3+4*j,11,3,6,coat);
  }
  box(-4,1,8,8,shade);box(-2,3,4,4,stitch);
  ctx.restore();
}
