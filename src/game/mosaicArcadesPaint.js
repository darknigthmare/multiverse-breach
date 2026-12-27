import { arcX, arcY } from './mosaicArcadesGrid.js';

const ink='#070f22',paper='#fff4cd',mint='#78ffd9',sun='#ffce62',red='#ff7762';
const px=p=>arcX(p)*24+12,py=p=>arcY(p)*24+12;
const box=(c,x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h);};
function panel(c,x,y,w,h,body,light){
  box(c,x,y,w,h,ink);box(c,x+1,y+1,w-2,h-3,body);
  box(c,x+1,y+1,w-2,1,light);box(c,x+1,y+1,1,h-3,light);
}
function gem(c,x,y,r,t){
  for(let i=0;i<r;i++)box(c,x-r+i,y-i,2*(r-i),2*i+1,t);
}
function glow(c,x,y,r,t){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,t+'7f');g.addColorStop(1,t+'00');
  box(c,x-r,y-r,2*r,2*r,g);
}

function badge(c,x,y,number,color){
  panel(c,x-9,y-9,19,20,ink,color);
  c.textAlign='center';c.font='bold 14px sans-serif';c.fillStyle=color;c.fillText(number,x,y+5);
}

function stair(c,p,above){
  const x=px(p),y=py(p),color='#99daff';
  panel(c,x-10,y-10,21,22,'#1d3962',color);
  for(let j=0;j<4;j++)box(c,x-7+j*3,y+5-j*3,4,2,color);
  c.save();
  c.translate(x+(above?4:-4),y+(above?4:-4));
  if(above)c.scale(-1,-1);
  box(c,-1,-1,2,6,paper);
  for(let j=0;j<4;j++)box(c,-j,-4+j,j*2+1,1,paper);
  c.restore();
}

function resident(c,x,y,style,color,lit,bob){
  const coat=['#a94359','#2a8e8f','#5b59ac','#b95736','#357190','#876044'][style];
  const face=['#fcc892','#c68459','#83533d'][style%3];
  box(c,x-8,y+5,16,5,'#020a1c99');
  box(c,x-5,y+2,4,6,ink);box(c,x+1,y+2,4,6,ink);
  panel(c,x-7,y-6,14,11,coat,color);
  box(c,x-2,y-5,3,8,paper);box(c,x-6,y+1,12,2,sun);
  box(c,x-6,y-15,12,11,ink);box(c,x-5,y-13,10,7,face);
  box(c,x-3,y-11,2,3,ink);box(c,x+2,y-11,2,3,ink);
  switch(style){
    case 0:
      box(c,x-9,y-15,18,3,ink);box(c,x-5,y-19,10,5,coat);box(c,x-5,y-16,10,1,sun);break;
    case 1:
      box(c,x-6,y-16,12,4,color);box(c,x+3,y-19,2,4,sun);box(c,x-4,y-15,3,2,paper);break;
    case 2:
      for(let k=0;k<5;k++)box(c,x-2-k*2,y-18+k,4+k*4,2,k===4?ink:sun);break;
    case 3:
      box(c,x-7,y-17,14,5,coat);box(c,x-5,y-19,10,2,sun);box(c,x-8,y-12,3,7,coat);break;
    case 4:
      box(c,x-6,y-16,12,3,color);box(c,x-7,y-13,14,4,ink);box(c,x-5,y-12,10,2,mint);break;
    default:
      box(c,x-6,y-18,12,5,ink);box(c,x-7,y-15,14,2,sun);box(c,x+4,y-20,2,5,mint);
  }
  if(lit===null){
    panel(c,x+6,y-4,6,8,'#89564e',paper);
    return;
  }
  box(c,x+7,y-7,1,10,ink);
  panel(c,x+6,y-4,6,8,lit?ink:sun,lit?mint:paper);
  if(!lit)glow(c,x+9,y,12,sun);
  if(lit){
    box(c,x-4,y-23,2,2,mint);box(c,x-2,y-21,2,2,mint);
    for(let i=0;i<5;i++)box(c,x+i,y-22-i,2,2,mint);
  }else gem(c,x,y-25+bob,4,sun);
}

export { ink,paper,mint,sun,red,px,py,box,panel,gem,glow,badge,stair,resident };
