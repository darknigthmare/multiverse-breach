import { ink,cream,mint,honey,mix,oval,rect,line,poly,iso,solid,halo,gradient } from './mosaicLaneStructure.js';
import { transitStory } from './mosaicLaneTransitStories.js';

export const partyColours=['#83ffe1','#ffca72','#eeadff'];
export const carFrame=[152,144], carPivot=[76,104];
export const carHeadings=['R','D','L','U'];
export const carLayers=['hull','seats','canopy'];
const gold='#dea159';
function wheel(c,x,y,accent,r=7) {
  c.save();
  c.translate(x,y);
  c.transform(1,.5,0,1,0,0);
  for(const [k,col] of [[r+2,ink],[r,accent],[r-2,ink],[2,cream]])oval(c,0,0,k,k,col);
  c.restore();
}
function cabin(c,type,col,ahead) {
  const {iron,body,edge,shine}=col;
  const nose=ahead?1:-1;
  if(type==='skiff') {
    // Brass keel with a raised, asymmetrical prow.
    const bow=iso(nose*47,0,36);
    poly(c,edge,iso(-nose*36,0,18),iso(-nose*19,15,7),iso(nose*11,16,6),bow,iso(nose*16,-12,21));
    poly(c,body,iso(-nose*35,0,22),iso(-nose*17,16,12),iso(nose*11,16,10),bow,iso(nose*16,3,22));
    line(c,cream,2,iso(-nose*35,0,20),iso(-nose*17,15,19),iso(nose*15,14,18),bow);
  } else {
    if(type==='sled')for(const v of [-10,10]) {
      const rail=[iso(-nose*35,v,10),iso(-nose*25,v,1),iso(nose*25,v,1),iso(nose*40,v,18),iso(nose*39,v,22)];
      line(c,ink,6,...rail);line(c,shine,3,...rail);
    }
    if(['wing','coil','seed'].includes(type)) {
      for(const x of [-16,15]) {
        const [u,v]=iso(x,0,3);
        halo(c,u,v,19,edge);oval(c,u,v,11,4,edge);oval(c,u,v,7,2,cream);
      }
    }
    solid(c,-23,-10,46,20,11,6,iron,iron,ink);
    solid(c,-25,-14,50,28,8,12,shine,body,iron);
    solid(c,-26,-15,52,30,3,18,edge,gold,iron);
    for(const k of [-16,-8,0,8,16]){
      const [x,y]=iso(k,14,16);oval(c,x,y,1.3,1.3,cream);
    }
    if(['sedan','spindle','clock'].includes(type))for(const x of [-16,16])wheel(c,...iso(x,11,7),edge);
    if(type==='spindle') {
      line(c,gold,3,iso(-37,14,12),iso(37,14,12));
      for(const v of [-32,32])wheel(c,...iso(v,14,12),shine,4);
    }
    if(type==='sedan')for(const v of [-13,13])line(c,edge,3,iso(-41,v,17),iso(41,v,17));
    if(type==='coil'){
      for(const y of [-12,11]) {
        const [x,v]=iso(-nose*27,y,23);
        oval(c,x,v,9,10,iron);oval(c,x,v,7,8,edge);oval(c,x,v,4,5,cream);
        line(c,edge,2,[x,v],iso(-nose*42,y,19));
      }
      poly(c,shine,iso(nose*17,-14,20),iso(nose*41,0,13),iso(nose*17,14,20));
    }
  }
  solid(c,-18,-9,36,18,3,20,iron,body,ink);
  for(const k of [-1,1]){
    solid(c,k*9-6,-6,12,12,3,23,body,iron,ink);
    solid(c,k*9-6,-7,12,2,10,25,shine,body,ink);
  }
  const [x,y]=iso(nose*(type==='skiff'?46:26),0,type==='skiff'?37:22);
  line(c,iron,3,[x,y+3],[x,y-6]);
  halo(c,x,y-5,17,honey);oval(c,x,y-5,4,4,gold);oval(c,x,y-5,2.7,2.7,cream);
}
function occupants(c,onboard) {
  for(const [i,pair] of onboard.entries()){
    if(pair==null)continue;
    const [x,y]=iso(i*18-9,1,28), fabric=partyColours[pair];
    oval(c,x,y,6,4,ink);rect(c,x-4,y-8,8,9,fabric);
    oval(c,x,y-9,6.6,6.4,ink);oval(c,x,y-9,5.1,5.2,fabric);
    rect(c,x-3.5,y-10,7,3.8,ink);rect(c,x-2,y-9,2,2,cream);
  }
}
function shelter(c,type,col,ahead,stamp) {
  const {iron,body,edge,shine}=col;
  const nose=ahead?1:-1;
  if(type==='skiff') {
    const [x,y]=iso(-nose*6,-11,28),d=-nose;
    line(c,gold,2,[x,y],[x,y-48]);
    poly(c,edge,[x+d,y-46],[x+d*25,y-18],[x+d*3,y-14]);
    poly(c,cream,[x+d*4,y-42],[x+d*14,y-20],[x+d*4,y-18]);
    poly(c,shine,[x-d*2,y-40],[x-d*3,y-17],[x-d*17,y-15]);
    oval(c,x,y-48,2,2,honey);
    return;
  }
  for(const x of [-19,19]) {
    const [u,v]=iso(x,10,21);
    line(c,iron,4,[u,v],[u,v-32]);
    rect(c,u-.8,v-32,1.6,31,gold);
  }
  if(type==='wing') {
    for(const k of [-1,1]) {
      poly(c,edge,iso(-22,k*7,48),iso(-nose*33,k*32,55),iso(nose*20,k*18,53),iso(21,k*6,48));
      line(c,cream,2,iso(-nose*32,k*32,55),iso(nose*20,k*18,54));
    }
    oval(c,0,-59,32,14,iron);
    oval(c,0,-60,31,12,gradient(c,-72,-48,shine,body));
    for(const k of [-17,0,17]) {
      c.beginPath();c.ellipse(k,-60,5,k===0?12:10,0,0,Math.PI*2);c.strokeStyle=gold;c.lineWidth=2;c.stroke();
    }
  } else if(type==='seed') {
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4;
      c.save();c.translate(0,-53);c.transform(1,0,0,.65,0,0);c.rotate(a);
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(16,-25,0,-37);c.quadraticCurveTo(-15,-18,0,0);
      c.fillStyle=i%2?edge:mix(body,'#9bde71',.63);c.fill();line(c,cream,1,[0,-3],[0,-30]);c.restore();
    }
    halo(c,0,-57,16,honey);oval(c,0,-57,6,5,honey);oval(c,0,-59,4,3,cream);
  } else if(type==='coil') {
    for(let i=0;i<4;i++) {
      const h=46+i*3;
      line(c,i%2?iron:edge,4,iso(-21,11,h),iso(9,11,h),iso(26,0,h),iso(11,-12,h),iso(-21,-12,h));
    }
    for(const k of [-12,12]){
      line(c,cream,1.5,iso(k,-6,49),iso(k,0,70),iso(k,6,49));
      halo(c,...iso(k,0,69),12,edge);
    }
  } else {
    solid(c,-23,-13,46,26,3,49,body,iron,gold);
    if(type==='clock') {
      solid(c,-18,-11,36,22,6,52,edge,body,iron);
      solid(c,-12,-6,24,12,4,58,shine,iron,gold);
      wheel(c,0,-63,honey,10);
      line(c,cream,1.7,[0,-70],[0,-63],[5,-58]);
      const [x,y]=iso(nose*20,0,54);
      rect(c,x-3,y-14,6,15,iron);rect(c,x-5,y-14,10,4,gold);
    } else if(type==='spindle') {
      for(let j=0;j<7;j++){
        const d=j*6-21;
        poly(c,j%2?shine:edge,iso(d,-13,55),iso(d+6,-13,55),iso(d+6,13,55),iso(d,13,55));
        line(c,j%2?honey:cream,2,iso(d+3,13,54),iso(d+3,13,46-j%3*2));
      }
      line(c,gold,3,[-17,-61],[17,-61]);
      for(const x of [-13,-9,0,9,13])oval(c,x,-61,2.5,6,Math.abs(x)===9?edge:cream);
    } else {
      const high=type==='sedan'?72:65;
      for(const y of [-15,15]){
        poly(c,y>0?body:iron,iso(-24,y,52),iso(24,y,52),iso(15,0,high),iso(-15,0,high));
        line(c,edge,2,iso(-26,y,57),iso(-17,y,51),iso(18,y,51),iso(26,y,57));
      }
      poly(c,iron,iso(24,-15,52),iso(24,15,52),iso(15,0,high));
      line(c,cream,2,iso(-15,0,high),iso(15,0,high));
      if(type==='sled')for(let j=0;j<6;j++){
        const x=8*j-20;
        line(c,edge,2,iso(x,14,51),iso(x,14,45-((stamp>>>j)%7)));
      }
    }
  }
}

export function paintTram(c,plan,heading,onboard=[],layer='all') {
  const [stone,base,light,trim]=plan.palette;
  const col={iron:mix(stone,ink,.53),body:mix(base,light,.36),edge:mix(trim,mint,.14),shine:mix(trim,cream,.6)};
  const {car}=transitStory(plan);
  c.save();c.lineJoin='round';c.lineCap='round';
  if(heading==='D'||heading==='U')c.scale(-1,1);
  const ahead=heading==='R'||heading==='D';
  if(layer==='all'||layer==='hull')cabin(c,car,col,ahead);
  if(layer==='all'||layer==='seats')occupants(c,onboard);
  if(layer==='all'||layer==='canopy')shelter(c,car,col,ahead,plan.stamp);
  c.restore();
}
