// Coordinates are in half pixels on a 240 × 200 cell. The common support
// point is (108,182). No raster art, fonts or external palettes required.
// Per agent: dorsal outline, helmet crest, hand tool, number of glass ports.
// Local X points towards the rear for the dorsal piece.
const hullCuts={
  signal:['M0 5L4 -16L11 -19L11 -9L21 -13L18 6L5 11Z','M-6 2L-10 -10L2 -7L2 1Z','whistle',1],
  fan:['M0 7L-3 -21L7 -17L12 -24L18 -16L25 -16L21 1L12 12Z','M-8 1L-14 -7L-3 -3L1 -10L4 2Z','prism',3],
  pistons:['M-1 8L-1 -23L9 -23L9 -15L18 -15L18 14L6 14Z','M-9 2L-9 -6L-2 -6L-2 -3L5 -3L5 2Z','press',2],
  arc:['M0 10Q23 -2 8 -25Q34 -9 15 13Z','M-8 3Q-9 -10 8 -10L1 -6L0 2Z','bow',1],
  tandem:['M0 8L4 -24L11 -18L9 -2L25 -17L20 3L13 9Z','M-11 0L-14 -9L-6 -5L-3 -10L3 1Z','twin',2],
  moons:['M2 5Q-4 -21 19 -23Q1 -10 22 2Q14 15 2 5Z','M-8 1Q-13 -10 1 -11Q-8 -8 3 2Z','orbit',3],
  streamer:['M0 6L3 -22L22 -29L19 -21L27 -15L9 -10L7 9Z','M-8 1L-17 -6L-11 -7L-15 -11L0 -5L2 2Z','ribbon',1],
  shell:['M0 12Q-5 -26 11 -23Q30 -17 22 9L11 15Z','M-10 4Q-7 -12 7 -4L8 3Z','shield',2],
  stacks:['M0 5L2 -23L10 -23L9 -15L16 -19L23 4L17 14Z','M-10 1L-10 -8L-5 -8L-5 -2L1 -2L1 -8L6 -8L6 1Z','jet',3],
  pincer:['M0 8L-2 -20L8 -26L4 -14L10 -6L20 -19L19 -4L9 10Z','M-9 2L-12 -9L-4 -5L4 -10L2 2Z','jaw',2],
  vent:['M0 12L4 -12L-1 -18L11 -27L20 -13L15 -13L22 5L14 12Z','M-10 2L-4 -11L0 -5L7 -7L4 2Z','torch',1],
  coil:['M0 7Q-5 -29 18 -22Q30 -12 15 -5L14 -13L8 -12L20 8L10 15Z','M-10 3Q-16 -12 -3 -9L2 -5L-4 -4L0 1Z','coil',3],
  pack:['M0 12L0 -18L7 -22L20 -17L18 -8L23 -4L21 12Z','M-9 2L-9 -7L2 -7L7 -1L4 3Z','drum',1],
  radar:['M0 4L6 -9Q-3 -16 3 -29L24 -11L11 -10L12 8Z','M-10 1L-13 -8L-9 -11L3 -4L1 1Z','dish',3],
  sail:['M0 9L2 -26Q15 -11 27 3L10 0L18 15Z','M-9 2L-10 -11Q0 -10 4 0Z','kite',2],
  magnets:['M0 8L0 -20L8 -20L9 -5L16 -5L16 -22L24 -22L22 8L11 12Z','M-9 3L-9 -10L-5 -10L-4 -4L2 -4L2 -9L6 -9L6 1Z','hook',1],
  briar:['M0 11L-3 -19L8 -14L10 -29L15 -14L25 -18L19 -5L28 1L14 10Z','M-8 1L-14 -10L-5 -6L0 -11L2 -4L7 -6L4 1Z','thorn',3],
  arch:['M0 7Q-9 -27 16 -24L24 -12L20 9L16 9L14 -11L10 -14L5 7Z','M-9 1Q-6 -17 6 -4L-1 -5L-3 3Z','gate',2],
  feathers:['M0 8L1 -19L14 -28L10 -14L24 -20L18 -7L27 -9L17 7Z','M-9 4L-17 -8L-6 -5L-6 -11L3 -4L3 1Z','quill',1]
};

const hullTools={
  whistle:'M-3 -5L5 -5L10 -9L10 4L4 1L-3 2Z',
  prism:'M-4 0L3 -12L9 -1L4 8Z',
  press:'M-4 -6L2 -6L3 -10L8 -10L8 6L3 6L2 3L-4 3Z',
  bow:'M-3 -10Q16 -3 -3 8L0 1L4 -2L0 -5Z',
  twin:'M-3 -3L9 -10L5 -3L0 -1L10 0L6 4L-4 3Z',
  orbit:'M-5 -1Q2 -14 10 -5L5 -5L9 0Q1 8 -5 -1Z',
  ribbon:'M-3 6L0 -10L10 -10L6 -6L10 -3L2 -3L1 6Z',
  shield:'M-4 -7L3 -11L9 -6L8 3L2 9L-4 4Z',
  jet:'M-3 -7L9 -7L7 -3L3 -3L3 -1L9 -1L9 3L-3 4Z',
  jaw:'M-4 2L-3 -7L7 -10L10 -6L2 -5L3 1L10 1L6 6Z',
  torch:'M-4 1L0 -5L1 -11L4 -7L8 -9L7 -3L10 -1L0 6Z',
  coil:'M-4 -5L0 -8L7 -6L9 -2L5 3L1 1L4 -3L0 -3L-2 4Z',
  drum:'M-4 -4L3 -9L8 -5L8 2L2 5L-4 1Z',
  dish:'M-4 -9Q2 1 9 2Q-4 7 -4 -9Z',
  kite:'M-4 -3L2 -10L9 -6L6 0L-1 6Z',
  hook:'M-4 -7L8 -8L8 -4L0 -3L1 1L9 0L10 4L-4 5Z',
  thorn:'M-5 -2L-2 -9L2 -5L8 -10L7 -3L10 0L3 5Z',
  gate:'M-2 5L-4 -5L2 -10L8 -7L9 2L6 3L4 -4L1 -5L0 4Z',
  quill:'M-3 5L1 -8L9 -11L6 -4L10 -5L5 1Z'
};
const hullShapes=new Map();
export function paintHull(ctx,item,row,col,layer='all',colors){
  const [back,crown,tool,ports]=hullCuts[item.gear];
  const [base,shade,light]=item.pigments.split(' ').map(value=>'#'+value);
  const dye=(value,fallback)=>/^#[0-9a-f]{6}$/i.test(value)?value:fallback;
  const primary=dye(colors?.primaryColor,base),dark=dye(colors?.secondaryColor,shade);
  const reef=item.series===1,ink='#101527',steel=reef?'#b3e4ed':'#ebc382',white='#fffbe6',rim='#576581';
  const heavy=item.build==='bastion',low=item.build==='crawler',jet=item.build==='drifter',gown=item.build==='weaver';
  const run=row===1,air=row===2,guard=row===5,down=row===7;
  const move=row===4?item.motion[col]:null;
  const hit=row===6?[2,5,6,5,4,3,2,1][col]:0;
  const reach=move?.extension??(row===3?[-1,-3,1,7,9,6,3,1][col]:0);
  const wave=Math.sin(col*Math.PI/4),phase=Math.cos(col*Math.PI/4);
  const fold=down?col/7:0;
  const swing=run?wave*(heavy?4:low?3:7):0;
  const bob=run?Math.abs(wave)*(heavy?3:2):wave*(jet?2:1);
  const lean=(move?.lean||0)+reach*.39-hit+(run?3:0);
  const hip=(low?-19:heavy?-29:jet?-35:gown?-32:-31)+(move?.lift||0)+bob+(guard?3:0)+fold*(low?9:20);
  const chestX=lean+fold*4,chestY=hip-(low?9:12)+fold*5;
  const wide=heavy?15:low?14:10;
  const has=part=>layer==='all'||layer===part;
  function local(x,y,angle,paint,sx=1,sy=1){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(sx,sy);paint();ctx.restore();
  }
  function path(d,fill,border=ink,width=1.35){
    if(!hullShapes.has(d))hullShapes.set(d,new Path2D(d));
    const shape=hullShapes.get(d);
    ctx.fillStyle=fill;ctx.fill(shape);
    if(border){ctx.strokeStyle=border;ctx.lineWidth=width;ctx.stroke(shape);}
  }
  function rivet(x,y,r,fill,border=ink){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    if(border){ctx.strokeStyle=border;ctx.lineWidth=1.2;ctx.stroke();}
  }
  function rod(x,y,u,v,size,color){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);
    ctx.strokeStyle=ink;ctx.lineWidth=size+2.6;ctx.stroke();
    ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke();
  }
  ctx.save();
  ctx.scale(2,2);ctx.translate(54,91);ctx.lineJoin='round';ctx.lineCap='round';
  if(has('gear')){
    local(chestX-wide+1,chestY,fold*.6+wave*.05,()=>{
      if(reef){
        path('M4 3Q17 -9 21 -26L23 -16L29 -16L22 -4L27 3L15 9L8 16Z',dark);
        rod(9,7,21,-12,1.8,light);
      }else{
        path('M1 -9L8 -14L14 -4L11 16L4 20L5 10L0 4Z',dark);
        rivet(8,10,3.8,steel);rivet(8,10,1.6,ink,null);
      }
      path(back,primary);
      path('M1 -7L6 -10L13 -4L10 6L5 7L1 4Z',dark);
      rivet(7,-2,4,steel);rivet(7,-2,2.4,light);
      if(reef)path('M2 -4Q4 -14 10 -15L6 -7Z',white,null);
      else rod(3,3,10,3,1.5,light);
    },-1,down?1-fold*.62:1);
  }
  function leg(side,inner=false){
    // Four phases of planted support, with diagonal pairs for the crawler.
    const z=(col+(side<0?4:0)+(inner?4:0))%8;
    const rise=run?[0,0,0,0,0,5,8,5][z]*(low?.65:1):air?(side>0?10:4):0;
    const stride=heavy?[4,2,0,-2,-4,-3,0,3]:low?[5,2,0,-2,-5,-3,0,3]:[6,3,0,-3,-6,-4,0,4];
    const x=side*(low?inner?10:24:heavy?15:10)+(run?stride[z]:0)+side*fold*5;
    const knee=x*.77+(low?side:1)*(low?6:5+rise*.55);
    const y=-rise,ky=Math.min(heavy?-7:-5,(hip+y)*.5-(low?4:1)-rise*.33);
    rod(side*6,hip,knee,ky,heavy?10:6,dark);
    rod(knee,ky,x,y-(heavy?7:5),low?4:heavy?10:7,inner?rim:primary);
    rivet(knee,ky,heavy?6:4,steel);rivet(knee,ky,2.1,dark);
    if(reef)local(knee,ky,0,()=>path('M-3 0L-7 -7L0 -4L3 0Z',light));
    local(x,y,0,()=>{
      path(low?'M-4 -.72L-3 -6L1 -7L6 -.72Z':'M-5 -.72L-5 -8L2 -8L5 -5L9 -4L9 -.72Z',dark);
      path('M-3 -2L-2 -5L2 -5L4 -2Z',steel,null);
      if(!low)rod(4,-3,7,-3,1.3,light);
    },heavy?1.27:1,1);
  }
  const palms=[];
  function arm(side){
    const lead=side===1,reachX=lead?reach*1.52:-reach*.39;
    const ax=chestX+side*(wide-1),ay=chestY-5;
    const ex=ax+side*(low?8:4)+(lead?swing:-swing)+reachX*.54;
    const ey=ay+(low?5:12)+hit*.4-Math.max(0,reachX)*.53-fold*4;
    const hx=ax+(lead?8:3)+reachX+(lead?swing:-swing)*1.25+(guard?5:0);
    const hy=ey+(guard?-12:low?-2:lead?4:8)-Math.max(0,reachX)*.98-fold*6;
    rod(ax,ay,ex,ey,heavy?11:7,dark);
    rivet(ax,ay,heavy?9:6,primary);
    local(ax,ay,0,()=>path(reef?'M-5 2L-8 -10L2 -5L6 1L1 -1Z':'M-7 0L-5 -6L4 -7L7 -1L-1 -3Z',steel),side,1);
    rod(ex,ey,hx,hy,heavy?10:7,lead?primary:rim);
    rivet(ex,ey,4,steel);rivet(ex,ey,1.8,dark);
    rivet(hx,hy,heavy?6:5,dark);
    if(lead||low){
      local(hx,hy,(move?.pitch||0)*.05-(guard?.7:0),()=>{
        path(hullTools[tool],reef?steel:primary);
        rivet(0,0,2.6,light);
      },lead?1:-1,1);
      palms.push([hx,hy,lead]);
    }
  }
  if(has('body')||has('fx')){
    // FX can also be rendered by itself. A clip keeps the same joints for
    // both passes without duplicating any forearm motion in the effect code.
    ctx.save();
    if(!has('body')){ctx.beginPath();ctx.rect(0,0,0,0);ctx.clip();}
    if(jet||gown){
      for(const side of [-1,1]){
        local(5*side,hip,side*(.14+wave*.1+fold*.38)+(run?(jet?.42:.28):0),()=>{
          if(jet){
            path('M-6 -2L4 -4L8 7L5 13L7 17L-6 17L-4 12L-7 6Z',primary);
            path('M-6 4L5 2L6 8L-4 10Z',steel);
            rod(-4,15,4,15,2,light);
            if(!down)local(0,18,0,()=>{
              path('M-4 0L4 0L0 8Z',light,null);
              path('M-2 0L2 0L0 4Z',white,null);
            },1,1+side*phase*.38);
          }else{
            path('M-5 -3L7 -1L12 13L9 23L-6 17Z',dark);
            path(reef?'M-2 0L6 3L14 21L3 15Z':'M-3 0L5 2L9 15L5 18L0 14Z',primary);
            rivet(4,11,2,light);
          }
        },side,1-fold*.63);
      }
    }else{
      if(low){leg(-1,true);leg(1,true);}
      leg(-1);leg(1);
    }
    arm(1);
    local(chestX,chestY,lean*.022+fold*.26,()=>{
      local(0,0,0,()=>{
        path('M-12 -8L-6 -12L6 -12L12 -6L9 10L2 15L-8 11Z',dark);
        path(reef?'M-11 -6Q-8 -14 2 -7Q9 -12 12 -5L5 6L2 10L-8 3Z':'M-11 -8L8 -10L12 -3L7 4L1 8L-9 1Z',primary);
        path(reef?'M-6 -3L2 -1L10 -5L4 4L1 6Z':'M-8 -4L9 -5L8 0L-3 2Z',steel);
        path('M-7 7L6 9L4 12L-6 10Z',rim,null);
      },wide/10,1-fold*.3);
      rivet(2,0,4.6,ink);rivet(2,0,2.9,light,null);rivet(1,-1,1,white,null);
    });
    local(chestX+2+fold*2,chestY-17+fold*8,(move?.pitch||0)*.017+fold*.52-hit*.041,()=>{
      path(reef?'M-10 5Q-16 -7 -3 -11L10 -9L15 -3L9 9L-3 11Z':'M-12 -5L-7 -10L7 -10L13 -5L13 5L8 10L-7 8L-12 3Z',primary);
      local(0,-8,0,()=>path(crown,steel));
      if(reef)path('M-10 -3L-19 -9L-15 0L-9 4Z',light);
      path(reef?'M-7 1L-3 -5L14 -4L11 4L5 8L-2 7Z':'M-6 -4L13 -5L13 3L9 7L-4 6Z',ink);
      for(let i=0;i<ports;i++){
        const px=5+(i-(ports-1)/2)*5;
        if(ports===1)rod(1,1,10,0,3.3,light);
        else rod(px,-1,px-1,2,2.4,light);
      }
      path('M-7 -6L-4 -8L6 -8L9 -7Z',white,null);
      rivet(-8,1,4,dark);rivet(-8,1,2,steel,null);
      path('M1 7L8 6L6 9L2 9Z',steel,null);
    },heavy?1.08:1,1);
    arm(-1);
    ctx.restore();
  }
  if(has('fx')&&!down){
    for(const [x,y,lead] of palms){
      if(!lead)continue;
      if(guard){
        local(x+6,y,0,()=>{
          ctx.globalAlpha*=.52;
          path(reef?'M-3 -14Q16 -3 0 17L-6 7Z':'M-4 -13L6 -8L5 9L-4 15Z',light,white);
        });
      }else if(reach>2){
        local(x+8,y,0,()=>{
          if(move){
            // The silhouette of each tool travels in its own wake. Keep the
            // winding and spray within the leading edge of the export cell.
            local(6,0,wave*.35,()=>{
              ctx.globalAlpha*=.86;
              path(hullTools[tool],light,white,1);
            },.8,1.3);
            for(let i=0;i<ports;i++){
              const angle=phase*.5+Math.PI*2*i/ports;
              rivet(4+Math.cos(angle)*9,Math.sin(angle)*13,1.5,white,null);
            }
            return;
          }
          path(reef?'M-1 0L8 -5L6 -1L12 0L5 1L7 5Z':'M-2 -2L6 -3L11 -1L4 2L-2 1Z',light,null);
          rivet(3,0,1.5,white,null);
        });
      }else if(hit>2){
        local(chestX+17,chestY-15,phase,()=>path('M-4 0L-1 -1L0 -6L1 -1L5 0L1 1L0 5L-1 1Z',white,null));
      }else rivet(x+6,y-6+wave,1.3,light,null);
    }
  }
  ctx.restore();
}
