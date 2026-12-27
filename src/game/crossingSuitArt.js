// Coordinates are measured from the waist. The sole is at (0,60).
// Separate parts share one pivot so exports can be stacked without padding.
export const crossingBox = {w:224,h:200,x:100,y:112,foot:172,standing:130};
export const crossingLayers = ['wake','frame','mask','tool'];
const edgeInk='#060f23';
function suitTint(from,to,t) {
  const x=parseInt(from.slice(1),16),y=parseInt(to.slice(1),16);
  return '#'+[16,8,0].map(k=>Math.round(((x>>>k)&255)*(1-t)+((y>>>k)&255)*t).toString(16).padStart(2,'0')).join('');
}

export function crossingColours(item,skin) {
  const colour=skin?.colors?.primaryColor;
  const valid=value=>typeof value==='string' && /^#[a-f0-9]{6}$/i.test(value);
  const a=valid(colour)?colour:item.accent;
  const b=valid(skin?.colors?.secondaryColor)?skin.colors.secondaryColor:item.cloth;
  const thread=valid(colour)?suitTint(colour,'#ffffff',.56):item.thread;
  const hue=suitTint(b,thread,.34+item.trim*.022);
  const pale=suitTint(thread,'#fff6db',.48);
  const body=suitTint(hue,a,.28);
  const enamel=['#d9e5e8','#aceace','#ffbf71','#cedf85','#bbbbff','#ef8595'][item.finish];
  return {ink:edgeInk,shade:suitTint(b,edgeInk,.38),deep:b,mid:body,
    rim:suitTint(body,enamel,.58),bright:suitTint(enamel,'#fffae6',.63),
    wire:thread,light:pale,accent:a,gem:suitTint(a,thread,.48)};
}
const crossingProfiles = {
  armure:[1.15,1,1.1], tenue:[.93,1,.97], civil:[.99,.92,1.02], scène:[.92,1.02,.92],
  machine:[1,.94,1.03], créature:[1,.89,1], mascotte:[.87,.9,1.19],
  ensemble:[1,.95,1.03], écho:[.92,1,.93], objet:[.95,.99,.96]
};
function crossingKinematics(row,k) {
  const wave=[0,.71,1,.71,0,-.71,-1,-.71][k];
  const stride=[-.88,-1,-.62,0,.88,1,.62,0][k];
  const breath=[0,-1.15,-2,-1.46,-.24,.91,1.9,1.44][k];
  const anticipation=[0,-.18,-.34,.4,1,.87,.42,.12][k];
  const strike=row===3?anticipation:0;
  const charge=row===4?[0,.22,.46,.74,1,.93,.6,.21][k]:0;
  const brace=row===5?[.46,.75,1,1,.9,.82,.78,.62][k]:0;
  const recoil=row===6?[.25,.78,1,.85,.58,.41,.26,.12][k]:0;
  const drop=row===7?[0,.08,.23,.49,.79,.96,1,.99][k]:0;
  const run=row===1?stride:0,air=row===2?[.05,.41,.85,1,.96,.78,.47,.23][k]:0;
  const tilt=run?10+wave*3:7*air+strike*11-6*charge+6*brace-16*recoil;
  const bob=breath*(row===0?1:.34)+(row===1?1.5-3*Math.abs(wave):0)+6*brace+3*recoil-2*strike+3*charge;
  return {wave,strike,charge,brace,recoil,run,air,drop,tilt,bob};
}

// Draw order is the same in game, in the wardrobe viewer and on each sheet.
// Joint transforms remain separate from the metal and fabric shapes.
function crossingCommands(item,row,k,skin,ride=-1) {
  const palette=crossingColours(item,skin);
  const {ink,shade,deep,mid,rim,bright,wire,light,accent,gem}=palette;
  const {cut,guest,rig,mark,stitch}=item;
  const [cap,back,tool,seam]=rig;
  const [width,height,head]=crossingProfiles[cut];
  const pose=crossingKinematics(row,k);
  const {wave,strike,charge,brace,recoil,run,air,drop,tilt,bob}=pose;
  const heartbeat=[0,1,2,1,0,-1,-2,-1][(k+seam)%8];
  const commands=[];
  let layer='wake',matrix=[0,0,0,1,1];
  const part=(x=0,y=0,angle=0,sx=1,sy=sx)=>{matrix=[x,y,angle,sx,sy];};
  const paint=(fill,d,edge=1.75)=>commands.push([layer,matrix,fill,d,edge]);
  const circle=(x,y,r,fill,edge=1.5)=>paint(fill,'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 1 '+(2*r)+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0',edge);
  const band=(x,y,u,v,r,fill,edge=1.4)=>{
    const len=Math.hypot(u-x,v-y)||1,dx=(v-y)*r/len,dy=(x-u)*r/len;
    paint(fill,'M'+[x-dx,y-dy,u-dx,v-dy,u+dx,v+dy,x+dx,y+dy].join(' ')+'Z',edge);
  };
  const diagonal=(x,y,r,color)=>paint(color,'M'+x+' '+(y-r)+'l'+r+' '+r+' -'+r+' '+r+' -'+r+' -'+r+'Z',1.25);
  const stripe=(d,fill=bright)=>paint(fill,d,0);
  const lights=(x,y,r=3)=>{
    circle(x,y,r+1.5,ink,0);circle(x,y,r,wire,.8);circle(x-1,y-1,r*.48,light,0);
  };
  function tile(x,y,scale) {
    for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(mark[i]&(1<<(4-j))){
      const a=x+(j-2.5)*scale,b=y+(i-2.5)*scale;
      stripe('M'+a+' '+b+'h'+scale+'v'+scale+'h-'+scale+'Z',i<2?light:wire);
    }
  }
  function enamel(d,edge=1.8) {
    paint('metal',d,edge);
  }
  const moving=row===1 || row===2;
  const reach=24*strike+15*charge;
  const arc=charge*28+brace*15+recoil*7;
  const walking=cut==='armure'||cut==='tenue'||cut==='civil'||cut==='scène';
  const hovering=['ensemble','écho','objet'].includes(cut);
  const level=hovering?wave*3:0;
  const hipX=run*1.4+strike*5-recoil*6;
  const hipY=bob+level;
  const tucked=1-drop*.5;
  // Dorsal assemblies. Pivot their folds from the harness, not the floor.
  const backY=hipY-(walking?13:cut==='créature'?1:4);
  part(hipX-11,backY,tilt*.62+wave*4-charge*7,1+.11*charge,tucked);
  switch(back) {
    case 0:
      for(const sign of [-1,1]){
        const end=-47-8*charge;
        band(-4,0,end,sign*27,4,mid);
        diagonal(end,sign*27,9,shade);
        lights(end,sign*27);
      }
      break;
    case 1:
      enamel('M4 13 Q-39 21 -51 -41 Q-35 -26 -8 -34 L-18 -9 Z');
      paint(deep,'M-41 -29 Q-38 1 -11 8 L-27 -12 L-12 -27Z');
      stripe('M-42 -32 L-33 -16 L-14 -28Z',wire);
      break;
    case 2:
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4+wave*.21;
        band(-17-13*Math.sin(a),-9+13*Math.cos(a),-17-33*Math.sin(a),-9+33*Math.cos(a),4.4,rim);
      }
      circle(-17,-9,27,'metal');circle(-17,-9,21,shade);
      circle(-17,-9,18,wire);circle(-17,-9,16,deep);
      band(-17,-9,-31,-14+wave*7,1.5,bright,0);
      break;
    case 3:
      for(let i=0;i<3;i++){
        part(hipX-14,backY+i*7,-26*i+24+wave*3-charge*10,.89,tucked);
        paint(i===1?'metal':mid,'M0 5 Q-42 9 -49 -23 Q-21 -31 0 5Z');
        stripe('M0 5 Q-34 -4 -43 -21 Q-24 -7 0 3Z',wire);
      }
      break;
    case 4:
      for(let i=0;i<4;i++){
        const y=-18+12*i;
        const len=-33-heartbeat*3-i*4;
        band(0,y,len,y-14,4,shade);
        band(-3,y,len,y-14,1.4,i%2?wire:gem,0);
        lights(len,y-14,2);
      }
      break;
    case 5:
      for(const x of [-37,-19]){
        enamel('M'+x+' -28h14l4 14v31l-6 10h-10l-6 -10v-31Z');
        for(const y of [-19,-13,15])band(x-1,y,x+15,y,2,shade,1);
        lights(x+6,3);
      }
      break;
    case 6:
      circle(-16,-11,32,'metal');circle(-16,-11,26,shade);
      circle(-16,-11,18,deep);
      lights(-40+wave*6,-29-wave*6,5);lights(-43-wave*3,2-wave*4,4);
      break;
    case 7:
      for(let i=0;i<5;i++){
        part(hipX-8,backY+4,-i*19+34+tilt/2+wave*4,1,tucked);
        enamel('M-4 4 L-48 -8 L-55 -17 L-42 -17 L2 -5Z');
        stripe('M-48 -11 L-45 -15 L-30 -12Z',i%2===1?wire:gem);
      }
      break;
    case 8:
      enamel('M7 16 L-16 30 L-41 18 L-54 -24 L-24 -37 L4 -26Z');
      paint(shade,'M-38 12 L-48 -19 L-23 -29 L-8 -13 L-13 12 L-26 20Z');
      band(-43,-14,-24,-21,2.4,wire,0);diagonal(-28,-3,9,rim);
      break;
    case 9:
      for(const sign of [-1,1]){
        const v=sign*(18+wave*5);
        paint(sign===-1?accent:gem,'M0 0 Q-38 '+(v*2)+' -60 '+v+' L-45 '+v+' L-53 '+(v-8)+' Q-34 '+(v+8)+' 0 -11Z');
      }
      break;
    case 10:
      for(const [x,y,r] of [[-21,-28,13],[-41,-8,17],[-32,17,11]]){
        diagonal(x,y+heartbeat,r,'metal');diagonal(x,y+heartbeat,r-5,wire);
      }
      break;
    case 11:
      for(const angle of [29,0,-32]){
        part(hipX-9,backY,angle+wave*5,1,tucked);
        paint('metal','M0 -9 L-53 -15 L-47 4 L0 0Z');
        band(-42,-12,-39,3,2,accent,0);lights(-30,-6,2);
      }
      break;
  }

  layer='frame';
  const foot=(side,x,y,w,leg,dy=0)=>{
    const stride=leg===0?run:wave;
    const dx=side*stride*13;
    const raise=side*wave;
    const lift=(moving && raise>0?raise*11:0)+air*(side<0?8:0);
    const fx=x+side*w+dx+brace*side*5;
    const fy=53-lift-dy;
    const kneeX=x+side*7+dx*.6+6+air*2;
    const kneeY=(y+fy)*.49-lift*.5;
    part();
    band(x,y,kneeX,kneeY,7,deep,2);
    band(kneeX,kneeY,fx,fy,6.8,side<0?mid:'metal',2);
    circle(kneeX,kneeY,7.8,shade);
    diagonal(kneeX+1,kneeY,5,side<0?rim:wire);
    part(fx,fy);
    enamel('M-8 -9 L5 -7 L10 0 L15 2 L16 6 L-8 6Z');
    paint(shade,'M-8 2 L15 3 L16 7 L-9 7Z',1.25);
    band(-4,-5,4,-4,1.3,wire,0);
  };
  const palm=(x,y,n=1)=>{
    circle(x,y,7.8,shade);
    for(let i=0;i<3;i++)band(x-4+i*4,y-2,x-4+i*4,y+4,1.9,n===1?rim:mid,.85);
  };
  const arm=(side,x,y,ex,ey,hx,hy)=>{
    part();
    band(x,y,ex,ey,7,deep,2.2);
    circle(ex,ey,8,shade);
    band(ex,ey,hx,hy,8.6,side>0?'metal':mid);
    band(ex+1,ey-2,hx+1,hy-2,2.3,wire,0);
    circle(x,y,11,'metal');
    circle(x,y,7,shade);
    lights(x,y,3);
    palm(hx,hy,side);
  };
  const hx=hipX+28-run*10+reach+brace*7-recoil*5;
  const hy=hipY+16+run*6-arc-24*strike-air*7;
  let maskX=hipX+tilt*.46,maskY=hipY-40,maskScale=head;
  if(walking) {
    const heavy=cut==='armure',silk=cut==='scène';
    const waist=heavy?14:10;
    const span=heavy?24:17;
    arm(-1,hipX-16,hipY-13,hipX-34+run*10,hipY+5,hipX-31+run*18+brace*25,hipY+22-air*9-17*brace);
    foot(-1,hipX-8,hipY+17,10,0);
    if(silk || cut==='civil'){
      part(hipX,hipY+11,tilt*.7);
      const end=-47-15*Math.abs(run);
      paint(mid,'M-16 -5 Q-11 20 '+end+' 32 L-27 31 L-31 38 L-5 32 L17 39 L10 -5Z');
      stripe('M-35 31 L-9 23 L-27 31 L-31 38Z',wire);
    }
    foot(1,hipX+7,hipY+16,7,0);
    part(hipX,hipY,tilt,width,height);
    enamel('M-14 -27 L15 -25 L23 -14 L13 9 L17 19 L1 24 L-18 17 L-13 6 L-23 -16Z');
    paint(deep,'M-16 -21 L14 -21 L13 -5 L-3 6 L-18 -9Z');
    if(heavy){
      for(const sign of [-1,1]){
        part(hipX+sign*span,hipY-16,tilt,sign,1);
        enamel('M-12 -7 L1 -15 L13 -10 L20 4 L16 11 L-5 8Z');
        stripe('M-8 -7 L0 -11 L11 -6 L13 0 L0 -5Z',wire);
      }
    }
    part(hipX,hipY,tilt,width,height);
    if(cut==='civil'){
      paint(deep,'M-19 -18 L16 -19 L11 4 L17 25 L-17 26 L-12 5Z');
      for(const x of [-10,9])band(x,-19,x,20,2,rim);
      paint('metal','M-10 10 H9 V19 L3 23 L-10 19Z');
    }else if(cut==='tenue') {
      paint(gem,'M-20 -17 Q-1 -22 18 -15 L14 -7 Q-2 -10 -10 -1Z');
      band(-16,-11,11,12,2.25,rim,1);
    }else if(silk){
      paint(wire,'M-11 -19 Q-32 -34 -22 -12 L-5 -3 L14 -22 L12 -8Z');
      for(let j=0;j<4;j++)circle(10,-6+j*5.4,1.75,bright,.8);
    }
    diagonal(-2,-7,11,shade);tile(-2,-7,2);
    band(-waist,8,waist,9,3.8,shade,1.6);
    band(-waist,6,waist,7,1,rim,0);
    diagonal(3,8,5,accent);
    for(let j=0;j<5;j++)if(stitch & (1<<j))circle(-10+j*5,16,1.7,wire,.8);
    arm(1,hipX+span-7,hipY-13,hx-12-strike*8,hy-7+strike*7,hx,hy);
    maskY=hipY-39+(cut==='civil'?4:0);
  } else if(cut==='machine' || cut==='créature') {
    const mech=cut==='machine';
    for(const side of [-1,1]) {
      foot(side,hipX+side*21,hipY+13,11,0,9);
      foot(side,hipX+side*17,hipY+14,11,1);
    }
    part(hipX,hipY+7,tilt*.62);
    if(mech) {
      enamel('M-35 -22 L19 -22 L35 -9 L32 12 L17 21 H-22 L-38 8Z');
      paint(deep,'M-29 -14 H-4 V12 H-24 L-32 6Z');
      for(let n=-25;n<-5;n+=6)band(n,-10,n+2,8,1.6,rim,.8);
      for(const x of [-27,22])circle(x,17,9,mid);
      maskX=hipX+7;maskY=hipY-27;
    } else {
      const t=13*wave;
      paint(mid,'M-19 4 Q-54 2 -65 '+(-17+t)+' Q-62 '+(14+t)+' -22 13Z');
      enamel('M-28 -8 Q-9 -21 19 -16 L39 -8 L30 14 L23 23 L8 17 L-10 21 L-33 10Z');
      for(const x of [-26,-15,-4,7])band(x,-11,x+6,10,3.2,mid);
      maskX=hipX+27+strike*10;maskY=hipY-12;
    }
    diagonal(14,-2,13,deep);tile(14,-2,2.5);
    maskScale=1.14;
  } else if(cut==='mascotte') {
    for(const sign of [-1,1])foot(sign,hipX+sign*9,hipY+26,6,0);
    part(hipX,hipY+12,tilt,1,1-wave*.032);
    enamel('M-26 -13 Q-36 25 -5 27 Q34 29 24 -13 Q0 -40 -26 -13Z');
    circle(0,6,14,deep);tile(0,6,3);
    arm(-1,-18,hipY+3,-29,hipY+5,-36,hipY+14+run*6);
    arm(1,18,hipY+4,hx-7,hy-5,hx,hy);
    maskScale=1.29;maskY=hipY-20;
  } else {
    part(hipX,hipY-1,tilt);
    if(cut==='objet') {
      enamel('M-28 -27 L-19 -34 L16 -34 L28 -24 V17 L3 35 L-28 18Z');
      paint(deep,'M-23 -21 H22 V13 L0 27 L-23 13Z');
      for(const x of [-18,18])band(x,-21,x,18,3,rim);
      for(const y of [-27,13])band(-27,y,27,y,3,accent);
      maskScale=.78;maskY=hipY-21;
    } else if (cut==='ensemble') {
      circle(0,0,29,'metal');circle(0,0,23,deep);
      for(let j=0;j<3;j++){
        const a=j*Math.PI*2/3+k*Math.PI/12;
        const x=hipX+Math.cos(a)*44,y=hipY+Math.sin(a)*31;
        part(x,y,wave*12);
        enamel('M-15 -4 L-6 -10 L12 -8 L17 2 L2 10 L-8 8Z');
        lights(3,-1);band(-12,3,-19,8,2.4,wire);
      }
      maskScale=.82;maskY=hipY-10;
    } else {
      paint(shade,'M-21 -23 Q-33 10 -41 37 L-19 25 L-9 47 L5 32 L14 45 Q24 18 20 -22Z');
      for(let j=0;j<4;j++) {
        const x=-19+j*11;
        band(x,-10,x-2+heartbeat*(j%2?2:-2),26+j%2*10,3,j%2?mid:rim);
      }
      arm(-1,hipX-19,hipY-9,-34,hipY+12,-44,hipY+6+run*9);
      arm(1,hipX+17,hipY-11,hx-11,hy+3,hx,hy);
      maskY=hipY-29;
    }
    part(hipX,hipY,tilt);
    diagonal(0,9,15,deep);tile(0,9,2.4);
    for(let i=0;i<3;i++)diagonal((i-1)*15,49+2*wave-(i===1?4:0),4,wire);
  }

  layer='mask';
  if(ride>=0) {
    // All crowns share a seat pivot, even for floating and four-legged cuts.
    maskX=0;maskY=0;maskScale=1;
    part(0,0,0,ride===2?.76:1,1);
    enamel('M-34 40 L-31 24 L-12 14 L12 14 L31 24 L34 40Z');
    paint(shade,'M-24 34 L-15 18 L14 18 L23 34Z');
    band(-20,21,19,21,3,mid);
    if(ride<=1)tile(ride?-6:0,28,1.7);
    else diagonal(6,27,6,wire);
  }
  part(maskX,maskY+heartbeat*.34,tilt*.8-wave*2,maskScale);
  // A sealed faceplate and crown. No pilot face or weapon is sampled.
  if(cap===0 || cap===5){
    for(const dir of [-1,1]) {
      band(dir*15,-8,dir*(cap?27:18),-27,2.4,rim);
      lights(dir*(cap?27:18),-27,2);
    }
  } else if(cap===1 || cap===6) {
    for(const dir of [-1,1]){
      part(maskX+dir*11,maskY-8,tilt*.8,dir*maskScale,maskScale);
      enamel(cap===1?'M-3 -1 Q21 -1 18 -22 Q1 -18 -3 -1Z':'M-6 2 L4 -21 L11 -11 L19 -16 L9 1Z');
      stripe('M0 0 L12 -12 L5 -1Z',wire);
    }
  } else if(cap===2 || cap===7) {
    enamel(cap===2?'M-20 1 L-20 -17 L-7 -24 H12 L21 -9 L18 2Z':'M-25 1 L-15 -25 L-6 -19 L2 -29 L13 -16 L23 -22 L20 4Z');
    band(-10,-19,8,-20,1.8,accent);
  } else if(cap===3 || cap===10) {
    circle(-2,-13,19,'metal');circle(-2,-13,14,shade);
    for(let j=0;j<5;j++)lights(-15+j*6.5,-21-7*Math.sin(Math.PI*j/4),2);
  } else if(cap===4 || cap===8) {
    for(const dir of [-1,1]){
      part(maskX+dir*12,maskY-1,tilt,dir*maskScale,maskScale);
      enamel(cap===4?'M-3 5 Q23 0 15 -26 Q18 -15 0 -7Z':'M-3 6 L3 -24 L16 -5 L8 11Z');
      stripe('M3 0 Q11 -8 12 -15 L6 0Z',gem);
    }
  } else {
    enamel(cap===9?'M-24 0 L-33 -23 L-10 -16 L4 -24 L20 -13 L15 4Z':
      'M-19 -5 Q-16 -23 -40 -18 Q-16 -37 6 -21 L13 -6Z');
    stripe('M-28 -19 L-17 -20 L-4 -14Z',wire);
  }
  part(maskX,maskY,tilt*.72-wave*2+recoil*8,maskScale);
  switch(cap%4) {
    case 0:enamel('M-18 -9 L-9 -18 L11 -16 L20 -7 L18 10 L9 17 L-10 15 L-19 7Z');break;
    case 1:enamel('M-20 4 Q-23 -17 1 -18 Q24 -19 20 8 L9 18 L-7 16Z');break;
    case 2:enamel('M-22 -8 L-13 -16 L13 -16 L22 -9 V8 L15 16 L-12 16 L-22 8Z');break;
    default:enamel('M-19 -9 L-2 -21 L15 -14 L21 1 L8 20 L-13 13 L-21 4Z');
  }
  paint(shade,'M-17 1 L-10 12 L1 17 L13 13 L18 2Z');
  if(ride>=0 && ride<=2) {
    part(ride===0?0:ride===1?-6:-12,0,0,ride===0?1:ride===1?.84:.52,1);
    paint(shade,'M-15 -4 L-7 -14 H7 L15 -4 L11 10 L5 16 H-5 L-11 10Z');
    band(-9,-7,9,-7,1.5,wire);
    for(let i=0;i<3;i++)band(-8+i*2,-1+i*5,8-i*2,-1+i*5,1.25,mid);
    if(guest)diagonal(0,-7,4.7,gem);
    part();
    for(const dir of [-1,1]) {
      const px=dir*17-ride*3.6;
      if(px>=-17) {
        circle(px,1,6.6,deep);lights(px,1,3);
      }
    }
    if(ride>0){
      paint(ink,ride===1?'M15 -8 L20 -6 L18 6 L15 7Z':'M7 -9 L22 -6 L23 3 L12 10 L6 5Z');
      if(ride===2) {
        stripe('M9 -5 L21 -4 L20 0 L12 4Z',wire);
        enamel('M13 11 L22 4 L18 16 L9 17Z',1.25);
        if(guest)diagonal(14,0,4,light);
      }else stripe('M17 -5 L19 -3 L17 2Z',wire);
    }
    band(-10,-13,4,-15,1.4,bright,0);
    if(cap===5 || cap===11)enamel('M-18 -9 Q0 -11 23 -10 L26 -7 L-14 -6Z',1.25);
    return {commands,palette,drop};
  }
  if(ride===4) {
    part();
    paint(ink,'M-19 -6 L0 -10 L19 -6 L17 6 L0 11 L-17 6Z');
    if(guest) {
      diagonal(0,-1,9,mid);diagonal(0,-1,6,wire);diagonal(0,-1,3,light);
      for(const dir of [-1,1])band(dir*9,-1,dir*15,-2,1.85,wire,0);
    }else{
      stripe('M-16 -4 L0 -7 L16 -4 L13 1 L0 6 L-13 1Z',wire);
      stripe('M-12 -4 L0 -6 L12 -4 L0 -1Z',light);
    }
    enamel('M-9 10 L0 12 L9 10 L5 17 H-5Z');
    if(cap===5 || cap===11)enamel('M-24 -6 L-9 -12 H9 L24 -6 L17 -4 L0 -8 L-17 -4Z',1.5);
    return {commands,palette,drop};
  }
  if(guest) {
    paint(ink,'M-11 -7 L8 -11 L21 -6 L20 5 L4 12 L-12 4Z');
    diagonal(6,0,9,mid);diagonal(6,0,6,wire);diagonal(7,-1,3,light);
    band(-8,0,-3,1,1.8,wire,0);band(14,-2,19,-4,1.7,wire,0);
  } else {
    paint(ink,'M-14 -6 L20 -8 L22 -1 L18 7 L0 10 L-11 5Z');
    stripe('M-10 -3 L19 -6 L13 1 L-3 5Z',mid);
    stripe('M-7 -2 L13 -4 L18 -1 L5 3Z',wire);
    stripe('M4 -2 L12 -3 L7 1Z',light);
    if(cap%3===0)paint('metal','M0 -7 L8 -8 L4 8 L0 6Z');
  }
  paint('metal','M-4 12 L7 10 L13 8 L10 16 L2 19 L-6 16Z',1.25);
  circle(-15,1,6.6,deep);lights(-15,1,3);
  band(-10,-10,-2,-14,1.7,bright,0);
  for(let j=0;j<3;j++)if(item.crest&(1<<j))band(-6+j*4,11,-4+j*4,14,.7,ink,0);
  if(cap===5 || cap===11){
    enamel('M-24 -6 L-9 -11 L12 -13 L29 -7 L21 -4 L4 -6 L-10 -3Z',1.5);
  }
  if(ride>=0)return {commands,palette,drop};
  layer='tool';
  const heavy=cut==='machine'||cut==='créature'||cut==='objet'||cut==='ensemble';
  const px=heavy?hipX+39+strike*13+charge*16:hx;
  const py=heavy?hipY+16-arc:hy;
  const angle=heavy?9*wave+15*strike+25*charge:run*12-18*brace+15*air+9*wave+58*strike+6*charge;
  if(heavy) {
    // A rotating boom keeps the tool attached to the outward edge of the
    // chassis, away from the faceplate during the charged move.
    part();
    band(hipX+18,hipY+10,px,py,3.8,shade);
    band(hipX+19,hipY+9,px,py,1.4,wire,0);
    circle(hipX+18,hipY+10,5,rim);
  }
  const ratio=(heavy?.83:.92)*(1-drop*.7);
  part(px,py,angle,ratio);
  // Tools are original public-works implements, with separate silhouettes
  // and a contact flare timed to the character's existing action.
  switch(tool) {
    case 0: // Tide fork
      band(0,14,0,-25,3,deep);
      enamel('M-3 -14 L-14 -26 L-10 -41 L-6 -27 L0 -24 L5 -26 L9 -42 L13 -26 L4 -14Z');
      lights(0,-29,4);
      break;
    case 1: // Hook
      band(-2,9,3,-18,2.6,mid);
      enamel('M-9 -10 Q-22 -37 9 -42 L15 -36 Q-5 -36 2 -17 L10 -20 L4 -8Z');
      stripe('M-13 -24 Q-11 -35 7 -39 L-6 -33Z',wire);
      break;
    case 2: // Lantern
      lineHandle();enamel('M-13 -22 L-8 -31 H7 L14 -22 L10 -9 L0 -5 L-12 -11Z');
      paint(deep,'M-10 -21 L-7 -26 H8 L11 -21 L7 -11 H-6Z');
      tile(1,-19,2.5);
      break;
    case 3: // Compass
      circle(4,-11,15,'metal');circle(4,-11,11,deep);
      diagonal(4+wave*3,-12,8,wire);lights(4,-11,2);break;
    case 4: // Riveter
      lineHandle();enamel('M-16 -33 L13 -35 L21 -30 V-16 L16 -13 H-13 L-18 -22Z');
      paint(deep,'M-10 -30 L9 -31 V-17 H-10Z');
      for(const x of [-7,0,7])band(x,-26,x+1,-19,1.8,x===0?wire:rim,0);
      break;
    case 5: // Shuttle
      lineHandle();enamel('M0 -7 L-14 -30 L-1 -43 L15 -29Z');
      diagonal(0,-28,9,deep);lights(0,-28,5);
      break;
    case 6: // Fan
      for(let i=0;i<5;i++){
        const a=i*.34-.64;
        band(0,0,34*Math.sin(a),-34*Math.cos(a),4.3,i%2?wire:'metal',1.45);
      }
      break;
    case 7: // Shield
      enamel('M-16 -26 L6 -32 L19 -21 L17 2 L4 19 L-13 9Z');
      paint(deep,'M-10 -20 L5 -25 L14 -16 L12 1 L4 12 L-9 5Z');
      tile(2,-7,3.2);
      break;
  }
  function lineHandle(){band(0,11,0,-23,3,mid);}
  lights(0,0,3.3);
  if(row===4 || row===3)for(let i=0;i<3;i++){
    const a=2.1*i+k*.56,r=16+charge*14+strike*4;
    diagonal(Math.sin(a)*r,-18+Math.cos(a)*r,2+Math.max(charge,strike),i%2?wire:light);
  }
  return {commands,palette,drop};
}

const crossingPaths=new Map();
function makeSuitPath(d) {
  let path=crossingPaths.get(d);
  if(!path) {
    path=new Path2D(d);
    if(crossingPaths.size>=1024)crossingPaths.delete(crossingPaths.keys().next().value);
    crossingPaths.set(d,path);
  }
  return path;
}
const materialStops=[
  [[0,'bright'],[.22,'rim'],[.26,'mid'],[.72,'mid'],[.76,'shade'],[1,'deep']],
  [[0,'light'],[.25,'wire'],[.46,'rim'],[.68,'gem'],[.73,'light'],[1,'mid']],
  [[0,'rim'],[.24,'bright'],[.38,'rim'],[.55,'mid'],[.61,'wire'],[1,'shade']],
  [[0,'rim'],[.4,'mid'],[.58,'rim'],[.76,'mid'],[1,'deep']],
  [[0,'bright'],[.24,'rim'],[.27,'wire'],[.31,'mid'],[.6,'shade'],[.88,'mid'],[1,'wire']],
  [[0,'light'],[.24,'rim'],[.4,'mid'],[.5,'deep'],[.75,'mid'],[1,'shade']]
];
// A dorsal device or the leg of a walker can be the first part to touch
// ground in a fall. Measure the combined pose once, before cropping or
// separating the layers. Its correction is shared by all four sheets.
const fallOffsets=new WeakMap();
let fallCanvas;
function fallOffset(item,k,pose) {
  if(!pose.drop)return 0;
  let offsets=fallOffsets.get(item);
  if(!offsets){offsets=[];fallOffsets.set(item,offsets);}
  if(offsets[k]!==undefined)return offsets[k];
  if(!fallCanvas) {
    fallCanvas=document.createElement('canvas');
    fallCanvas.width=320;fallCanvas.height=320;
  }
  const c=fallCanvas.getContext('2d',{willReadFrequently:true});
  c.clearRect(0,0,320,320);
  c.save();c.translate(48,40);renderSuitParts(c,item,pose,'all',0);c.restore();
  const data=c.getImageData(0,0,320,320).data;
  for(let i=data.length-1;i>=3;i-=4)if(data[i]>0) {
    offsets[k]=crossingBox.foot+40-Math.floor(i/(320*4));
    return offsets[k];
  }
  return 0;
}
export function paintCrossingSuit(ctx,item,row,k,layer='all',skin=null) {
  const pose=crossingCommands(item,row,k,skin);
  renderSuitParts(ctx,item,pose,layer,row===7?fallOffset(item,k,pose):0);
}
function renderSuitParts(ctx,item,{commands,palette,drop},layer,offset) {
  ctx.save();
  ctx.translate(crossingBox.x,crossingBox.y+offset);
  ctx.rotate(-drop*1.35);
  ctx.lineJoin='round';ctx.lineCap='round';
  let transform,metal;
  for(const [plane,matrix,fill,d,edge] of commands){
    if(layer!=='all' && layer!==plane)continue;
    if(matrix!==transform){
      if(transform)ctx.restore();
      ctx.save();
      const [x,y,a,sx,sy]=matrix;
      ctx.translate(x,y);ctx.rotate(a*Math.PI/180);ctx.scale(sx,sy);
      transform=matrix;metal=null;
    }
    const path=makeSuitPath(d);
    if(fill==='metal' && !metal) {
      metal=ctx.createLinearGradient(-24,-28,20,19);
      for(const [t,key] of materialStops[item.finish])metal.addColorStop(t,palette[key]);
    }
    ctx.fillStyle=fill==='metal'?metal:fill;
    ctx.fill(path);
    if(edge) {
      ctx.lineWidth=edge;ctx.strokeStyle=edgeInk;
      ctx.stroke(path);
    }
  }
  if(transform)ctx.restore();
  ctx.restore();
}

// Directions match rasterKartMesh. 0 looks down the road, 4 faces the viewer.
export function paintCrossingRider(ctx,item,direction,skin) {
  const view=(direction%8+8)%8;
  const pose=crossingCommands(item,0,0,skin,Math.min(view,8-view));
  ctx.save();
  ctx.translate(72,73);
  ctx.scale(view>4?-1.78:1.78,1.78);
  ctx.translate(-crossingBox.x,-crossingBox.y);
  renderSuitParts(ctx,item,pose,'mask',0);
  ctx.restore();
}

export function crossingSheet(item,layer='all',scale=1,skin=null) {
  const canvas=document.createElement('canvas'),{w,h}=crossingBox;
  canvas.width=w*8*scale;canvas.height=h*8*scale;
  const c=canvas.getContext('2d');
  for(let row=0;row<8;row++)for(let k=0;k<8;k++) {
    c.setTransform(scale,0,0,scale,k*w*scale,row*h*scale);
    paintCrossingSuit(c,item,row,k,layer,skin);
  }
  return canvas;
}
