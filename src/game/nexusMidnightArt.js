// Couriers use the same face and hand tool as their original rig. The coat,
// support, straps, bag and lantern are redrawn at their hinges on every frame.
// Each coordinate is 1/3 of the output resolution. The sole ends at y=292.
const midnightPatterns=[
  // split running jacket
  ['M-11 -7L0 -10L10 -6L8 9L13 18L4 22L0 15L-7 24L-16 20L-9 7Z',
   'M-8 -7L1 -3L8 -7L3 6L0 10Z','M-12 20L-5 14L-7 20ZM6 14L10 17L6 19Z'],
  // interleaved breastplate
  ['M-16 -7L-5 -12L5 -12L17 -6L15 6L11 12L19 24L9 28L3 23L0 26L-8 22L-15 26L-20 18L-12 8Z',
   'M-14 -7L-1 -3L13 -7L14 -1L4 7L-2 9L-11 5Z','M-16 18L-9 14L-12 20ZM6 14L13 16L15 22L8 19Z'],
  // short shoulder cape over a long forked cloak
  ['M-13 -6L-1 -11L14 -8L13 1L9 8L17 23L6 18L0 14L-9 25L-19 31L-16 16L-10 5Z',
   'M-13 -5L-4 -1L1 -6L14 -6L11 3L3 6L-2 4L-11 9Z','M-13 18L-6 14L-15 25ZM4 12L9 13L12 18Z'],
  // paper creases and long cuffs
  ['M-16 -5L-9 -11L-3 -8L6 -11L16 -6L12 1L8 9L17 30L8 27L3 36L-1 27L-10 32L-6 24L-18 29L-10 10Z',
   'M-13 -6L2 2L10 -7L12 0L3 10L0 8L-11 3Z','M-9 14L-3 15L-11 23ZM3 14L9 18L8 25ZM0 22L5 27L3 31Z'],
  // flared naval coat
  ['M-13 -8L-5 -11L5 -10L14 -7L9 6L12 14L20 26L8 23L2 16L-3 23L-6 20L-13 29L-18 19L-10 7Z',
   'M-11 -9L-1 -5L3 0L7 -7L12 -7L8 4L-3 9L-7 1Z','M-15 17L-8 14L-11 23ZM10 16L15 22L8 19Z'],
  // woven shoulder wrap
  ['M-19 -3L-9 -9L0 -10L10 -7L21 5L15 10L12 18L4 15L0 23L-9 17L-15 21L-20 10Z',
   'M-16 -1L-7 -4L0 4L9 -4L16 2L1 15Z','M-16 9L-7 14L-15 14ZM6 11L16 6L11 14Z'],
  // layered evening gown
  ['M-10 -9L0 -7L11 -9L9 6L14 17L22 29L15 30L9 34L2 30L-4 36L-10 32L-21 34L-15 19L-7 5Z',
   'M-10 -7Q-4 -2 0 -7Q3 -1 11 -7L8 -1L0 8L-8 0Z','M-11 19L-4 14L-13 30ZM-2 19L1 28L-4 32ZM8 18L18 27L10 29Z'],
  // high collar and swallow tail
  ['M-16 -11L-5 -8L-1 -4L6 -8L13 -11L15 -4L9 5L10 15L17 34L6 29L1 19L-5 26L-15 37L-14 20L-10 6Z',
   'M-14 -8L1 3L9 -7L11 -2L0 10L-7 4Z','M-12 20L-6 16L-10 27ZM8 16L13 28L6 23Z'],
  // forge apron with hinged hip pockets
  ['M-10 -9L-5 -9L-5 -5L6 -5L6 -10L11 -9L11 8L15 22L12 29L-12 28L-15 22L-10 8Z',
   'M-8 -3L8 -3L7 5L-2 8L-8 3Z','M-12 15L-3 14L-3 21L-10 23ZM3 14L11 15L12 21L4 20Z']
];
const midnightBack=[
  'M0 -4L-11 -8L-27 4L-18 2L-29 12L-11 8L-5 11Z',
  'M0 -3L-9 -13L-23 -20L-21 -12L-28 -13L-24 0L-16 11L-8 15Z',
  'M0 -2L-8 -15L-17 -11L-20 -2L-30 6L-26 13L-24 31L-12 22L-6 25Z',
  'M-2 1L-14 -23L-18 -9L-28 -16L-21 4L-29 1L-22 16L-15 21L-9 12Z',
  'M-4 -4L-19 -20L-22 -10L-31 6L-25 16L-17 11L-14 19Z',
  'M-3 -4L-16 -21L-17 -10L-28 -13L-24 -1L-31 3L-19 10L-23 23L-12 16Z',
  'M-2 -2Q-8 -13 -25 -21L-20 -11Q-29 -14 -29 2Q-25 7 -18 5L-21 25L-6 16Z',
  'M-1 -1L-12 -20L-21 -21L-18 -9L-26 -11L-23 4L-28 19L-14 15L-12 6Z',
  'M-4 1L-9 -11L-19 -15L-25 -9L-27 14L-17 19L-11 16Z'
];
// Twenty-four origins. A diving fan, Nexus wings, a minute hand, a pulse,
// crown, rails, moons and local emblems articulate at the rear shoulder.
const midnightBrooches=[
  'M0 4L-9 3L-15 -4L-12 -11L-6 -5L-6 -13L2 -7Z',
  'M1 4L-8 2L-15 -4L-10 -4L-16 -13L-4 -9L2 -4Z',
  'M2 3L-11 0L-14 -7L-9 -12L-11 -5L-7 -3L-8 -16L-4 -7Z',
  'M1 1L-14 3L-10 -4L-17 -5L-10 -9L-4 -6L-1 -13Z',
  'M0 3L-11 1L-17 -11L-10 -8L-8 -15L-3 -8L2 -12Z',
  'M1 4L-11 3L-15 -10L-12 -11L-8 -3L-5 -4L-9 -14L-5 -15Z',
  'M0 5Q-19 1 -11 -15Q-10 -5 1 -6Z',
  'M1 3L-7 5L-16 -5L-9 -3L-12 -13L-4 -8L1 -10Z',
  'M1 3L-11 3L-13 -2L-11 -10L-8 -6L-4 -16L1 -5Z',
  'M1 4L-13 1L-16 -9L-12 -9L-9 -3L-6 -12L-2 -10L-4 -3Z',
  'M0 3L-7 2L-14 0L-9 -6L-16 -11L-10 -12L-6 -7L-4 -16L0 -10Z',
  'M0 5H-8V1H-13V-5H-16V-11H-11V-7H-6V-3H0Z',
  'M0 5L-14 -1L-15 -14L-7 -8L-1 -12L2 -3Z',
  'M0 4Q-7 -6 -16 1Q-14 -8 -7 -8L-11 -13Q-3 -14 1 -5Z',
  'M1 5L-15 0L-9 -4L-13 -11L-6 -9L-3 -16L1 -6Z',
  'M0 5L-15 -1Q-8 -5 -7 -16L1 -6Z',
  'M0 5L-9 0L-15 -9L-6 -5L-8 -15L0 -9L3 -1Z',
  'M1 3Q-14 4 -14 -12L-10 -6L-5 -15L-3 -7L0 -9Z',
  'M0 3L-10 3L-16 -5L-8 -14L-1 -8L3 -3Z',
  'M1 4L-16 1L-13 -3L-10 -11L-5 -15L0 -3Z',
  'M2 3L-11 4L-15 -11L-8 -6L-5 -15L1 -7Z',
  'M0 5L-14 2L-10 -4L-16 -9L-3 -13L-7 -4L2 -1Z',
  'M0 4L-11 2L-14 -3L-14 -10L-9 -11L-9 -4L-5 -4L-6 -15L0 -10Z',
  'M0 5Q-11 5 -16 -8L-9 -8L-10 -15Q0 -13 1 -4Z'
];
const midnightSeals={
  glass:'M0 -5L4 0L0 5L-4 0Z',eye:'M-5 0L0 -3L5 0L0 3Z',
  bars:'M-4 -3H-2V3H-4ZM-1 -4H1V4H-1ZM2 -3H4V3H2Z',
  sun:'M-4 -2L0 -4L4 -2V2L0 4L-4 2Z',wing:'M-6 -3L-2 -2L0 1L3 -3L6 -4L3 1L0 4L-3 2Z',
  scale:'M-5 -2L0 -4L5 -2L4 1L2 0L1 -1V4H-1V-1L-3 1L-5 1Z',
  fang:'M-5 -4L0 1L4 -4L3 1L0 5L-4 2Z',delta:'M0 -5L5 3H-5Z',star:'M0 -5L2 -1L5 0L2 1L0 5L-2 1L-5 0L-2 -1Z'
};
// Shoulder width, height adjustment, inseam width, stride, lift, reach,
// fabric response and the horizontal impact curve, per body.
const midnightBuilds=[
  [10,0,6,9,13,9,1.3,[0,-2,-4,-1,5,4,2,1]],
  [15,1,9,5,8,7,.6,[0,-1,-3,-4,4,5,3,1]],
  [12,2,7,6,9,8,.8,[1,-3,-2,2,5,2,1,0]],
  [10,-1,6,7,11,8,1.1,[0,-2,-1,2,3,4,2,1]],
  [13,13,8,5,7,7,.72,[0,-1,-3,1,5,3,2,1]],
  [12,1,8,8,11,10,.5,[1,0,-2,-1,4,4,1,0]]
];

export function midnightPaths(rig,row,k,parts,tone){
  const [cut,cloth]=[...rig.night].map(Number);
  const [wide,drop,span,stride,step,reach,flow,impact]=midnightBuilds[rig.body];
  const [base,gold,hair]=rig.colours.split(' ').map(value=>'#'+value);
  const low=tone(base,-.37),deep=tone(base,-.58),mid=tone(base,.32);
  const leather='#35263a',ink='#10172c',paper='#fff0ce',shine=tone(gold,.6);
  const layers=[];
  let layer='back';
  function piece(fill,d,stroke=1.15,x=0,y=0,angle=0,sx=1,sy=1){
    const c=Math.cos(angle),s=Math.sin(angle);
    const m=[c*sx,s*sx,-s*sy,c*sy,x,y].map(n=>Math.round(n*1000)/1000);
    layers.push([fill,d,stroke,m,layer]);
  }
  function dot(x,y,r,fill,edge=1){
    piece(fill,'M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z',edge/r,x,y,0,r,r);
  }
  function link(x,y,x2,y2,width,color){
    piece(color,'M-1 0L-.85 1L.85 1L1 0Z',1.8/width,x,y,Math.atan2(x-x2,y2-y),width,Math.hypot(x2-x,y2-y));
  }
  const phi=k*Math.PI/4,wave=Math.sin(phi),phase=Math.cos(phi);
  const running=row===1,attacking=row===2,guard=row===3,cast=row===4,hurt=row===5,air=row===6;
  const heavy=rig.body===1||rig.body===4,mechanical=rig.body===5||rig.hair==='sprout';
  const fall=row===7?k/7:0;
  const heave=[1,2,1,0,-1,0,2,1][k];
  const lean=attacking?impact[k]:running?3+phase:cast?impact[k]*.56:hurt?-[1,3,4,3,2,1,1,0][k]:guard?-1:air?2:wave*.6;
  const bounce=running?Math.abs(wave)*(heavy?2:3):cast?-heave*1.35:guard?4+wave:air?3+phase:hurt?3-wave*2:wave;
  const hip=Math.min(80,58+drop*.64+bounce+fall*(24-drop*.2));
  const cx=40+lean,cy=Math.min(65,hip-16+drop*.36+fall*4);
  const angle=lean*.026+fall*.16;
  const flutter=flow*(running?.16:cast?.12:.07)*wave;
  const wind=running?.26:cast?.18:0;
  const shoulder=wide+2;
  const hemScale=Math.min(1,(92-cy)/38);
  const fabric=[mid,'#cf8357',gold,paper,tone(base,.18),tone(base,.5),'#985c43',tone(gold,.24)][cloth];
  const seal=midnightSeals[rig.mark];
  // The satchel and sail swing in opposition. The sender's seal is fixed
  // on the cylinder and repeated on the breast clasp.
  piece(low,midnightBack[cut],1.3,cx-1,cy,flutter+wind,1,1-fall*.55);
  piece(fabric,'M-9 -6L-19 -10L-14 -2L-22 7L-11 3Z',.9,cx,cy,flutter+wind);
  if(cut===0||cut===2||cut===7){
    piece(gold,'M0 -2L-9 5L-18 3L-28 16L-17 10L-13 14L-10 9L0 5Z',1,cx+1,cy+4,.22+flutter*.7+wind);
  }
  piece(leather,'M-6 -10L3 -14L7 -8L6 10L0 15L-8 9Z',1.2,cx-20,cy+10,-.22-flutter);
  piece(fabric,'M-6 -8L4 -11L5 -3L-1 1L-7 -3Z',.8,cx-20,cy+10,-.22-flutter);
  piece(seal?gold:paper,seal||midnightSeals.star,0,cx-20,cy+10,phase*.1,.69,.69);
  if(['tail','wave','braids','mane'].includes(rig.hair)){
    piece(hair,'M-3 -4Q-16 -15 -19 0L-23 19L-15 15L-18 23L-7 16L2 1Z',1,cx,cy-19,flutter*.6+wind);
    piece(tone(hair,.42),'M-7 -3L-17 0L-19 7L-15 2Z',0,cx,cy-19,flutter*.6+wind);
  }
  layer='body';
  for(const side of [-1,1]){
    const f=(k+(side>0?4:0))%8;
    const footX=40+side*(span+2+fall*5)+
      (running?stride*[1,.5,0,-.5,-1,-.72,0,.72][f]:guard?side*3:air?side*2:0);
    const rise=running?[0,0,0,0,0,.55,1,.55][f]*step:air&&side<0?step+4*wave:0;
    const footY=97-rise;
    const kneeX=(cx+side*span+footX)*.5+3+rise*.42+side*fall*4;
    const kneeY=(hip+footY)*.5-2-rise*.35;
    const bootWidth=heavy?1.16:.91;
    link(cx+side*span,hip,kneeX,kneeY,heavy?6:5,deep);
    link(kneeX,kneeY,footX,footY-5,heavy?5:4,side<0?low:base);
    dot(kneeX,kneeY,heavy?5:4,mechanical?mid:leather);
    piece(gold,mechanical?'M-3 -1L0 -3L3 -1L0 2Z':'M-3 -1L2 -2L3 0L-2 1Z',0,kneeX,kneeY);
    piece(leather,'M-5 .1L-5 -8L2 -8L4 -4L8 -3L8 .1Z',1,footX,footY,0,bootWidth,1);
    piece(gold,'M-4 -6L2 -7L3 -5L-3 -4ZM4 -3L7 -2L7 -1L5 -1Z',0,footX,footY,0,bootWidth,1);
  }
  const [shell,bib,panels]=midnightPatterns[cut];
  piece(base,shell,1.4,cx,cy,angle,1,hemScale);
  piece(low,panels,.85,cx,cy,angle+flutter*.3,1,hemScale);
  piece(fabric,bib,1,cx,cy,angle,1,hemScale);
  piece(gold,'M-10 -7L0 -1L9 -8L8 -4L0 2L-8 -2Z',0,cx,cy,angle);
  const beltY=cy+10*hemScale;
  piece(leather,'M-11 -2L10 -3L11 2L-10 3Z',1,cx,beltY,angle);
  piece(gold,'M-4 -2L2 -3L5 1L1 4L-4 2Z',.8,cx+2,beltY,angle);
  // Eight surface treatments. Moving glints follow their facets. Matt
  // textiles carry solid thread, hide gets a stamped reserve.
  if(cloth===0||cloth===2){
    piece(shine,'M-5 -3L7 -1L6 0L-6 1Z',0,cx,cy+4,angle+phase*.28);
    if(cloth===2)for(let i=-1;i<=1;i++)dot(cx+i*5,cy+16*hemScale,1,gold,.5);
  }else if(cloth===1){
    for(const dir of [-1,1]){
      piece(gold,'M-2 -3L9 -6L11 -2L4 2L0 2Z',.9,cx,cy+1,angle,dir,1);
      dot(cx+dir*6,cy,1.4,paper,.5);
    }
  }else if(cloth===3){
    piece(paper,'M-9 -2L3 1L9 -5L4 6L1 9L-7 4Z',.8,cx,cy,angle);
    piece(mid,'M-8 -1L1 3L1 8Z',0,cx,cy,angle);
  }else if(cloth===4){
    for(let i=0;i<5;i++)dot(cx-8+4*i,cy-6+Math.sin(i*.8)*3,3.8,mid,.85);
  }else if(cloth===5){
    piece(shine,'M-2 -3L4 -4L2 -2L-6 1Z',0,cx+wave*4,cy+3,angle);
    piece(mid,'M-6 1H5V3H-6Z',.65,cx,cy+4);
  }else if(cloth===6){
    for(let i=-1;i<=1;i++)piece(fabric,'M-3 0L0 -4L3 0L0 4Z',.7,cx+5*i,cy+2);
  }else{
    piece(gold,'M-10 -3L-2 -6L9 -4L4 4L0 8L-6 3Z',.8,cx,cy,angle);
    piece(shine,'M-9 -3L-1 -5L0 6Z',0,cx,cy,angle);
    piece(paper,'M0 5L4 -3L9 -4Z',0,cx,cy,angle+wave*.16);
  }
  piece(low,'M-12 -7L-10 -10L11 8L10 11Z',.75,cx,cy,angle,1,hemScale);
  dot(cx,cy+2,4.65,ink);
  piece(gold,seal||midnightSeals.star,0,cx,cy+2,0,.77,.77);
  // Wrist paths have a distinct anticipation, extension and return for
  // each build. Both forearms remain connected to their moving shoulder.
  const wrists=[];
  for(const side of [-1,1]){
    const front=side>0;
    const sx=cx+side*shoulder,sy=cy-4;
    const thrust=attacking?impact[k]/5:cast?wave*.4:0;
    const tx=running?side*phase*6:guard?(front?-6:6):thrust*(front?reach:-4);
    const ty=guard?-12:cast?-13+4*phase:attacking?front?-7-5*wave:4*wave:air?-6:running?side*wave*5:wave*.9;
    const x=Math.min(64,Math.max(14,cx+side*(shoulder+6)+tx));
    const y=Math.min(72,cy+12+ty+fall*(-11));
    const ex=Math.max(9,Math.min(70,(x+sx)*.5+side*(4+phase*.85)));
    const ey=(y+sy)*.5+6+wave*1.5;
    link(sx,sy,ex,ey,heavy?6:5,low);
    link(ex,ey,x,y,heavy?5.8:4.7,mid);
    dot(ex,ey,4,deep);dot(ex,ey,2.1,fabric,.7);
    const flap=heavy?'M-6 -4L0 -11L9 -8L12 3L5 8L-4 5Z':
      cut===3||cut===6?'M-6 -5L3 -8L9 -3L8 14L3 8L-4 10Z':'M-5 -5L2 -8L9 -4L9 2L2 7L-5 3Z';
    piece(base,flap,1.2,sx,sy,angle+phase*.08,side,1);
    piece(fabric,'M-5 -4L2 -7L8 -4L8 -1L1 -4L-4 -2Z',.7,sx,sy,angle+phase*.08,side,1);
    dot(x,y,5,leather);
    piece(gold,'M-4 -2L1 -4L4 -2L-1 0Z',0,x,y,angle);
    wrists.push([x,y]);
  }
  const badgeX=cx-shoulder-1,badgeY=cy-5;
  piece(gold,midnightBrooches[rig.brooch],1.2,badgeX,badgeY,flutter*.5);
  piece(fabric,midnightBrooches[rig.brooch],.9,badgeX,badgeY,flutter*.5,.71,.71);
  dot(badgeX-3,badgeY,3,deep);
  piece(shine,seal||midnightSeals.star,0,badgeX-3,badgeY,0,.47,.47);
  const [bx,by]=wrists[0],[hx,hy]=wrists[1];
  const faceY=Math.max(22,cy-21+fall*3);
  const faceAngle=angle*.45+(hurt?-.14:0)+fall*.18;
  // Head and weapon paths are native vector pieces in local coordinates.
  const scale=rig.face==='dwarf'?1.06:.93;
  const c=Math.cos(faceAngle)*scale,s=Math.sin(faceAngle)*scale;
  for(const [fill,d,edge] of parts.head){
    piece(fill,d,edge,cx-40*c+20*s,faceY-40*s-20*c,faceAngle,scale,scale);
  }
  // Letter roll on the off hand. The Anchor keeps the left gauntlet.
  layer='gear';
  if(rig.tool==='gate'&&rig.face==='mask'){
    piece(fabric,'M-6 -6L1 -11L8 -5L7 3L0 8L-6 3Z',1,bx,by);
    dot(bx,by,4,low);dot(bx,by,2,gold);
  }else{
    piece(paper,'M-7 -5H6V4H-7Z',1,bx,by,flutter);
    piece(fabric,'M-7 -5L0 0L6 -5L1 2Z',.6,bx,by,flutter);
    dot(bx,by,1.7,gold,.8);
  }
  const tilt=attacking?[-.03,-.13,-.25,-.11,.12,.08,.04,.01][k]:guard?-.08:wave*.07;
  const size=hy>64?.62:hy<43?.74:.81;
  for(const [fill,d,edge] of parts.tools)piece(fill,d,edge,hx,hy,tilt,size,size);
  if(rig.tool==='twins')for(const [fill,d,edge] of parts.tools)piece(fill,d,edge,bx,by,-tilt,-size,size);
  layer='light';
  const glow=cast?2.1+phase*.6:1.35;
  const px=bx+phase*2,py=by-7-wave*1.3;
  piece(shine,'M0 -3L.8 -.8L3 0L.8 .8L0 3L-.8 .8L-3 0L-.8 -.8Z',0,px,py,phi*.4,glow,glow);
  if(cast||attacking||guard){
    for(let i=0;i<3;i++){
      const u=phi+i*2.094;
      const x=hx-4+Math.sin(u)*10,y=hy-12+Math.cos(u)*9;
      piece(i===1?paper:gold,guard?'M-2 -5H2V5H-2Z':seal||midnightSeals.star,.55,x,y,u,.65,.65);
    }
  }
  return layers;
}
