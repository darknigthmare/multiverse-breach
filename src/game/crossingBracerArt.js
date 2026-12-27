import { crossingColours } from './crossingSuitArt.js';

// Original mechanical gauntlets for the two enclosed Crossing outfits.
// The barrel, receiver and off-hand cartridge are independently articulated.
// Image coordinates are 320 × 280. Only the sleeves meet the lower edge.
export const bracerStyles={
  ballistic:'Impulsion',scatter:'Dispersion',contact:'Contact',projectile:'Orbe',
  beam:'Rayon',cone:'Éventail',control:'Entrave',focus:'Concentration',
  movement:'Propulsion',support:'Soutien',launcher:'Lanceur',plasma:'Plasma'
};
export const bracerMotions=['idle','attack','recovery','reload','empty'];
export const bracerBox={width:320,height:280};
const bracerPaths=new Map();
function enamelPath(d){
  let p=bracerPaths.get(d);
  if(!p){
    p=new Path2D(d);
    if(bracerPaths.size>=160)bracerPaths.clear();
    bracerPaths.set(d,p);
  }
  return p;
}

export function paintBracer(c,item,skin,style,phase,frame,actionColour=null,layer='all'){
  if(!Object.hasOwn(bracerStyles,style)||!bracerMotions.includes(phase))return false;
  const {ink,shade,deep,mid,rim,bright,accent,gem,wire,light}=crossingColours(item,skin);
  const k=frame&7,t=k/7,wave=Math.sin(k*Math.PI/4),pulse=.5+Math.cos(k*Math.PI/4)*.5;
  const attack=phase==='attack',empty=phase==='empty',reload=phase==='reload';
  const thrust=attack?Math.sin((.12+.78*t)*Math.PI):0;
  const heat=attack?1-t:phase==='recovery'?.39*(1-t):0;
  const slide=reload?Math.sin(t*Math.PI):0;
  const charged=empty?shade:/^#[0-9a-f]{6}$/i.test(actionColour)?actionColour:gem;
  const juice=empty?'#ed6949':charged;
  const [cap,fin,drive,trim]=item.rig;
  const path=(d,fill,width=3.5,edge=ink)=>{
    const shape=enamelPath(d);
    if(fill){c.fillStyle=fill;c.fill(shape);}
    if(width){c.strokeStyle=edge;c.lineWidth=width;c.stroke(shape);}
  };
  const stroke=(d,color,width=2)=>path(d,null,width,color);
  const dot=(x,y,r,color,border=2,outline=ink,ry=r)=>{
    c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);
    c.fillStyle=color;c.fill();
    if(border){c.lineWidth=border;c.strokeStyle=outline;c.stroke();}
  };
  const block=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const move=(x,y,a,fn,s=1,sy=s)=>{
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy);fn();c.restore();
  };
  const twins=fn=>{for(const flip of [1,-1])move(0,0,0,fn,flip,1);};
  const metal=c.createLinearGradient(-34,0,35,0);
  [shade,mid,rim,bright,mid,deep].forEach((value,i)=>metal.addColorStop([0,.17,.46,.54,.67,1][i],value));
  const screw=(x,y)=>{dot(x,y,4,mid);dot(x-1,y-1,1.3,light,0);};
  function crystal(x,y,r){
    move(x,y,0,()=>{
      path('M0 -13 10 -2 0 13 -10 -2Z',charged,2);
      path('M0 -12 0 2 -9 -2Z',light,0);
      path('M0 2 9 -2 0 13Z',deep,0);
    },r/13);
  }
  function aura(x,y,r,power){
    if(power<=0)return;
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,light);g.addColorStop(.28,juice);g.addColorStop(1,juice+'00');
    c.save();c.globalAlpha*=power;block(g,x-r,y-r,2*r,2*r);c.restore();
  }
  function cartridge(){
    path('M-16 -27 -8 -33 H8 L16 -27 V24 L9 30 H-9 L-16 24Z',metal,3);
    block(ink,-13,-22,26,41);
    for(let i=0;i<5;i++){
      block(empty?shade:juice,-10,11-7*i,20,5);block(light,-8,11-7*i,6,2);
    }
    stroke('M-8 -27 H8 M-8 24 H8',wire,2);
  }
  function tip(){
    // Origin at the emitter. Force travels towards the top of the frame.
    switch(style){
      case 'ballistic':
        path('M-12 -17 H12 L19 26 15 38 H-15 L-19 26Z',metal);
        block(ink,-7,-13,14,39);block(juice,-3,-9,6,31);
        for(let i=0;i<4;i++)block(deep,-18,8+i*7,36,3);
        break;
      case 'scatter':
        for(const x of [-18,0,18])move(x,Math.abs(x)*.25,-x*.006,()=>{
          path('M-7 -16 H7 L10 45 H-10Z',metal,3);block(ink,-8,-12,16,6);
          block(juice,-6,-10,12,2);block(ink,-3,-1,6,19);
        });
        break;
      case 'beam':
        twins(()=>{
          path('M5 32 10 -22 18 -8 19 22 13 36Z',metal);
          stroke('M8 16 11 -10 15 -5 16 14',juice,3);
          dot(12,21,5,accent);
        });
        block(charged,-2,-16,4,52);crystal(0,-11,6+3*pulse);break;
      case 'cone':
        for(let i=-2;i<=2;i++)move(i*6,27,i*(.36+thrust*.05),()=>{
          path('M-6 8 -4 -28 0 -41 4 -28 6 8Z',metal,3);
          stroke('M0 -31 V0',juice,3);
        });
        break;
      case 'contact':
        for(let i=-2;i<=1;i++)move(i*15+7.5,Math.abs(i+.5)*5,0,()=>{
          path('M-8 22 -6 -11 0 -18 7 -10 8 18Z',metal,3);
          block(ink,-6,-5,12,10);block(juice,-4,-3,8,4);
        });
        path('M-31 16 -12 8 28 11 33 37 H-24Z',rim);
        stroke('M-26 19 -8 14 24 16',light,3);
        break;
      case 'launcher':
        path('M-20 -9 Q0 -22 20 -9 L29 37 H-29Z',metal);
        dot(0,-7,20,ink,2,ink,6);dot(0,-8,13,juice,0,ink,3);
        for(let i=0;i<3;i++)stroke(['M-23 4 Q0 16 23 4','M-25 12 Q0 24 25 12','M-27 21 Q0 33 27 21'][i],ink,5);
        break;
      case 'movement':
        twins(()=>{
          path('M5 39 12 0 38 -20 29 5 31 16 19 40Z',metal);
          stroke('M10 28 18 5 30 -7 23 13',juice,4);
          path('M19 30 43 14 34 31 18 42Z',accent,2.6);
        });
        crystal(0,17,15);break;
      case 'support':
        dot(0,15,28,metal);dot(0,14,22,deep);
        path('M-5 -2 H5 V9 H16 V19 H5 V30 H-5 V19 H-16 V9 H-5Z',juice,2);
        stroke('M-1 1 V14 H12',light,2);break;
      case 'control':
        twins(()=>{
          path('M2 32 Q36 4 14 -21 Q51 5 22 32Z',metal);
          stroke('M18 23 Q34 3 21 -10',juice,3);
        });
        move(0,4,.79+t*.48,()=>{path('M-10 -10 H10 V10 H-10Z',charged,3);dot(0,0,5,ink);});
        break;
      case 'focus':
        dot(0,9,25,ink,3,accent);
        dot(0,9,17,mid,2,bright);
        dot(0,9,11,deep,2,juice);
        dot(0,9,5,light);dot(-8,2,3,light,0);
        stroke('M-29 9 H-13 M29 9 H13 M0 -5 V-20',bright,3);break;
      case 'projectile':
      case 'plasma':
        twins(()=>{
          path('M4 35 23 4 25 -11 33 0 29 28 14 42Z',metal);
          stroke('M10 32 L25 13 27 4',juice,3);
        });
        if(style==='plasma'){
          for(let j=0;j<3;j++)dot(0,16-j*10,20-j,deep,3,juice,7);
          crystal(0,-6,16+thrust*6);
        }else{
          dot(0,1,16+pulse,charged,3);dot(-4,-3,8,light,0);
          dot(3,3,19,ink+'00',1.8,bright,8);
        }
        break;
    }
  }

  const cellDraw=fn=>move(64+slide*47,284-slide*102+(phase==='idle'?wave*3:0),.34-slide*.45,fn);
  c.save();
  c.lineJoin='round';c.lineCap='round';
  // Replenishment is an off-hand motion. With a held tool the cartridge
  // docks in the cuff. It is not a second copy of the active weapon.
  if((layer==='all'||layer==='brace')&&reload)cellDraw(()=>{
    path('M-28 16 -14 -5 16 -12 29 18 26 41 35 97 H-31Z',shade,4);
    path('M-24 34 Q0 46 27 33 L35 102 H-26Z',metal);
    stroke('M-19 42 Q0 52 24 42',accent,4);
    move(0,-7,.16,cartridge);
    for(let i=0;i<3;i++)move(0,14-i*12,.08,()=>{
      path('M-24 4 Q-25 -9 -12 -7 L-6 -4 -10 6 -19 8Z',rim,3);
      path('M25 4 Q25 -6 15 -7 H11 L7 3 19 8Z',mid,3);
    });
  });
  const drift=empty?9:phase==='idle'?wave*2.7:reload?(t-.5)*8:phase==='recovery'?6*(1-t):0;
  const x=131+slide*11+wave*1.7,y=69+23*slide+drift+heat*8;
  c.translate(x,y);
  c.rotate(-.368+slide*.22-thrust*.08+wave*.015);
  if(layer==='all'||layer==='brace'){
    // Remote manipulator, palm and sleeve. The wrist seals match the visor.
    path('M-42 70 -50 53 -51 39 -45 31 -30 38 32 43 48 76 41 112 72 256 H-29 L-53 121Z',shade,5);
    for(let i=0;i<3;i++)move(0,43+i*14,.03,()=>{
      path('M-48 -6 -37 -11 -17 -7 -28 6 -47 8 -55 0Z',metal,3);
      stroke('M-48 -2 -36 -6',rim,2);
    });
    path('M-47 107 Q-1 135 48 100 L61 159 69 268 H-34 L-59 156Z',metal,5);
    path('M-47 135 Q0 165 49 130 L68 245 H-29Z',deep);
    path('M-42 154 -27 167 -18 240 -36 238 -52 175Z M31 155 50 137 64 178 59 241 44 242Z',rim,3);
    path('M-40 106 -19 93 H27 L44 107 52 152 39 173 17 200 -7 197 -43 170 -53 132Z',ink);
    path('M-37 111 -18 100 H28 L40 111 47 148 28 178 9 193 -10 188 -40 164 -46 132Z',metal,2);
    path('M-30 131 -15 117 H19 L33 130 29 156 9 178 -9 175 -29 155Z',deep,3);
    dot(0,148,19,ink,3,rim,17);dot(0,148,14,mid,2,ink,12);
    move(0,148,(trim%4)*.26,()=>{
      if(drive%3===0)crystal(0,0,12);
      if(drive%3===1){dot(0,0,8,charged,2,wire);dot(0,0,4,ink);stroke('M-12 0 H12',light,1.8);}
      if(drive%3===2){path('M0 -11 11 7 H-11Z',charged,2);dot(0,1,3,ink,0);}
    });
    for(let j=0;j<4;j++)block((item.stitch>>j)&1?bright:wire,-17+j*9,181,5,3);
    screw(-35,132);screw(36,132);
    path('M-34 70 H35 L41 106 26 123 H-23 L-39 107Z',shade,5);
    for(let j=0;j<3;j++)block(j===1?wire:rim,-31,97+j*7,62,3);
    if(!reload)move(-48,118,.2,cartridge,.71);
    if(item.guest){
      path('M45 115 63 96 65 124 48 145Z',accent,3);
      stroke('M49 120 59 110 51 130',light);
    }
  }
  if(layer==='all'||layer==='head'){
    move(0,14*heat+6*slide,-slide*.12,()=>{
      tip();
      path('M-32 31 -16 21 H18 L34 34 39 78 24 97 H-19 L-37 76Z',metal,4);
      path('M-25 34 H25 L28 70 17 84 H-16 L-27 70Z',deep,3);
      path('M-18 37 H18 L19 65 11 75 H-10 L-19 65Z',shade,2);
      block(ink,-13,42,26,25);block(juice,-9,45,18,3);
      for(let j=0;j<4;j++){
        const k=(j+cap)%4;
        block(empty?shade:(k===0?light:juice),-9+j*5,64-(4+3*k),3,4+3*k);
      }
      twins(()=>{
        path('M29 40 38 35 45 77 32 89 30 82 36 72Z',accent,3);
        stroke('M34 41 40 70',light,2);
      });
      if(fin%3===0)stroke('M-18 27 H18',wire,3);
      else if(fin%3===1)path('M-15 28 -12 15 H12 L15 28Z',mid,3);
      else twins(()=>path('M22 30 22 17 28 17 30 37Z',wire,2));
      screw(-24,74);screw(24,74);
    });
  }
  if(layer==='all'||layer==='flux'){
    aura(0,148,23,.16+.15*pulse);
    if(heat>0)aura(0,-4,30+18*heat,heat*.76);
    if(attack){
      const offset=11+(k*4)%19;
      move(0,-6,0,()=>{
        path('M0 -35 7 -9 30 -18 13 -1 28 8 4 7 -1 17 -8 6 -28 11 -15 -3 -28 -15 -5 -7Z',juice,0);
        path('M0 -19 6 -3 15 1 4 3 0 11 -6 3 -14 -2 -4 -3Z',light,0);
      },1.03-t*.74);
      for(let j=0;j<5;j++){
        const a=j*1.21+t*.3;
        dot(Math.cos(a)*(offset+21),Math.sin(a)*(offset+8),2.6-t,juice,0);
      }
    }
  }
  c.restore();
  return true;
}

export function bracerSheet(item,skin,style,layer='all'){
  const sheet=document.createElement('canvas');
  sheet.width=bracerBox.width*8;sheet.height=bracerBox.height*bracerMotions.length;
  const c=sheet.getContext('2d');
  for(const [row,motion] of bracerMotions.entries())for(let i=0;i<8;i++){
    c.save();c.translate(i*bracerBox.width,row*bracerBox.height);
    c.beginPath();c.rect(0,0,bracerBox.width,bracerBox.height);c.clip();
    paintBracer(c,item,skin,style,motion,i,null,layer);
    c.restore();
  }
  return sheet;
}
