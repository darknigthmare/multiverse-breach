import { crossingColours,paintRacingHelmet } from '../crossingSuitArt.js';

// Eight camera angles, nine actual inputs/states. The pelvis remains fixed
// to the seat as shoulders roll and the hands follow the steering wheel.
export const pilotCell=[176,164],pilotSeat=[88,153];
export const pilotPlanes=['seat','helmet','grip'];
export const pilotActions=[
  ['Ligne droite','Straight'],['Gauche','Left'],['Droite','Right'],['Glisse à gauche','Left drift'],
  ['Glisse à droite','Right drift'],['Turbo','Boost'],['Freinage','Braking'],['Saut','Jump'],['Impact','Impact']
];
const poses=[
  // steer, lean, pitch, lift, roll
  [0,0,0,0,0],[-.65,-7,4,0,-.085],[.65,7,4,0,.085],
  [-1,-15,6,2,-.21],[1,15,6,2,.21],[0,0,13,-8,0],
  [0,0,-8,4,0],[0,0,-1,10,-.1],[.48,6,-6,-5,.23]
];

export function pilotAction(kart,still=false) {
  if(still || !kart)return 0;
  if(kart.spin>0)return 8;
  if(kart.air>0)return 7;
  if(kart.brakeInput)return 6;
  if(kart.drift>.12)return kart.steerInput<0?3:4;
  if(kart.boost>0)return 5;
  return Math.abs(kart.steerInput)>.22?kart.steerInput<0?1:2:0;
}

export function paintSeatedPilot(c,item,direction,action=0,skin=null,layer='all'){
  const [turn,lean,pitch,lift,roll]=poses[action]||poses[0];
  const {ink,shade,deep,mid,rim,bright,wire,gem,accent}=crossingColours(item,skin);
  const a=direction*Math.PI/4,right=Math.cos(a),nose=Math.sin(a),front=right<-.01;
  const lateral=Math.abs(right);
  const px=(side,fwd,y)=>[side*right+fwd*nose, y+.24*(side*nose-fwd*right)];
  const head=px(lean,pitch,65-lift);
  const handed=nose>.01?1:-1;
  const width=21+8*lateral;
  const mass=item.cut==='armure'||item.cut==='machine'?1.1:item.cut==='mascotte'?.87:1;
  const shoulder=px(lean*.65,pitch*.45,95-lift*.45);
  const steel=c.createLinearGradient(-34,66,32,118);
  for(const [k,clr] of [[0,bright],[.18,rim],[.43,mid],[.65,shade],[.9,mid],[1,wire]])steel.addColorStop(k,clr);
  function stroke(col,weight,...points) {
    c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));
    c.lineWidth=weight;c.strokeStyle=col;c.stroke();
  }
  function disk(x,y,r,col,edge=1.6){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill();
    if(edge){c.strokeStyle=ink;c.lineWidth=edge;c.stroke();}
  }
  function plate(col,...points){
    c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=2.6;c.stroke();
  }
  function grip(side){
    return px(side*22*Math.cos(turn*.68),35+turn*side*3,111+side*turn*14);
  }
  function arm(side){
    const base=px(lean*.65+side*26*mass,pitch*.45,95-lift*.45+side*roll*18);
    const elbow=px(lean*.24+side*34*mass,12,126+side*turn*6);
    const hand=grip(side);
    stroke(ink,19,base,elbow,hand);stroke(shade,14,base,elbow,hand);
    stroke(rim,8,base,elbow);
    stroke(steel,13,elbow,hand);
    stroke(wire,3,[elbow[0],elbow[1]-3],[hand[0],hand[1]-4]);
    disk(...elbow,7.2,deep);disk(...elbow,3.8,wire);
    const [x,y]=base;
    if(item.rig[2]%2){
      plate(steel,[x-12,y],[x-8,y-10],[x+5,y-12],[x+12,y-4],[x+9,y+8],[x-8,y+7]);
    }else disk(x,y,10.6,steel,2.4);
    disk(x,y,6,shade);stroke(bright,2,[x-3,y],[x+3,y]);
    if(item.guest)stroke(wire,2,[x,y-3],[x,y+3]);
    disk(...hand,8.5,ink);disk(hand[0],hand[1]-2,6.6,mid);
    stroke(wire,2,[hand[0]-3,hand[1]-4],[hand[0]+3,hand[1]-5]);
  }
  function wheel(){
    const ring=[];
    for(let i=0;i<=24;i++){
      const theta=Math.PI*i/12;
      ring.push(px(Math.cos(theta)*22,35+4*Math.sin(theta),111+Math.sin(theta)*16));
    }
    stroke(ink,7,...ring);stroke(mid,3,...ring);
    const hub=px(0,35,111);
    for(const k of [-1,1])stroke(shade,3,hub,grip(k));
    disk(...hub,6.4,ink);disk(...hub,3.5,accent);
    const top=px(22*Math.sin(turn*.68),31,111-16*Math.cos(turn*.68));
    disk(...top,2.4,bright,0);
  }
  function body(){
    const [x,y]=shoulder;
    const end=width*.78;
    plate(steel,[x-width,y+5],[x-13,y-12],[x+13,y-12],[x+width,y+5],
      [end,140],[end-5,153],[-end+5,153],[-end,140]);
    plate(deep,[x-width+6,y+5],[x+width-6,y+5],[end-2,133],[0,147],[-end+2,133]);
    for(const side of [-1,1]){
      const high=[x+side*(width-5),y+5],low=[side*7,136];
      stroke(ink,8,high,low);stroke(front?wire:rim,4,high,low);
    }
    const cx=x*.68+6*nose*(front?1:-1),cy=y+17;
    if(front){
      disk(cx,cy,9.5,steel);disk(cx,cy,5.6,accent);
      stroke(bright,2,[cx-3,cy],[cx+3,cy]);
    }else{
      const k=item.crest%3;
      plate(shade,[cx-11,cy-9],[cx+11,cy-9],[cx+8,cy+9],[cx,cy+14],[cx-8,cy+9]);
      for(let j=0;j<3;j++){
        const d=7-j*1.6,v=cy-5+j*5;
        stroke(action===5?bright:j===k?wire:mid,2.7,[cx-d,v],[cx,v+1],[cx+d,v]);
      }
    }
    if(action===6)stroke('#ff875e',4,[-13,138],[13,138]);
    if(action===5)for(const d of [-1,1]) {
      stroke(ink,7,[x+d*15,y+4],[d*18,129]);
      stroke(wire,3,[x+d*15,y+4],[d*18,129]);
    }
    disk(0,141,5,gem);
  }
  c.save();
  c.translate(pilotSeat[0],0);
  c.lineCap=c.lineJoin='round';
  if(layer==='all'||layer==='seat'){
    if(!front)wheel();
    if(!front || Math.abs(nose)>.5)arm(-handed);
    if(!front && lateral>.8)arm(handed);
    body();
  }
  if(layer==='all'||layer==='helmet'){
    c.save();c.translate(...head);c.rotate(roll*right);
    const size=item.cut==='mascotte'?1.45:1.32;
    c.scale(size,size);
    paintRacingHelmet(c,item,direction,skin);
    c.restore();
  }
  if(layer==='all'||layer==='grip'){
    if(front){
      wheel();
      if(Math.abs(nose)<=.5)arm(-handed);
    }
    if(front||lateral<.8)arm(handed);
    else{
      for(const d of [-1,1]){
        const end=px(lean*.65+d*26*mass,pitch*.45,95-lift*.45+d*roll*18);
        disk(...end,8,steel);disk(...end,4.4,gem);
      }
    }
  }
  c.restore();
}

export function pilotSheet(canvas,item,layer='all',skin=null){
  const [w,h]=pilotCell;
  canvas.width=w*8;canvas.height=h*pilotActions.length;
  const c=canvas.getContext('2d');
  for(let j=0;j<pilotActions.length;j++)for(let d=0;d<8;d++){
    c.save();c.translate(d*w,j*h);
    paintSeatedPilot(c,item,d,j,skin,layer);
    c.restore();
  }
  return canvas;
}
