// North windows. All geometry is in the clipped 416 by 32 working strip.
// Foreground frames anchor each view to its own room.
function village({box,disc,line,random,panel,haze}){
  const ink='#402335';
  box(0,0,416,32,'#95dce0');
  for(let n=0;n<16;n++)box(random(416),random(8),16+random(28),2,'#ffecbd');
  for(let x=0;x<416;x+=9){
    const y=4+random(6)+Math.round(4*Math.sin(x/22));
    box(x,y,10,26,'#be7651');box(x,y,9,random(12)+4,'#e7a96d');
    box(x+1,y+1,2,7,'#ffcf8d');disc(x+3,y,5,'#468972');
  }
  for(let i=0;i<42;i++)disc(i*10,20+random(8),9,i%2?'#3e764b':'#285147');
  for(let x=12;x<416;x+=25){
    const y=12+random(10);
    panel(x-9,y,19,24,'#edbb76','#ffe494',ink);
    box(x-6,y+5,12,4,'#65353c');box(x-1,y+5,2,4,'#ffe49f');
    for(let i=0;i<6;i++)box(x-3-i*2,y-5+i,7+i*4,2,i===5?ink:x%3?'#ae3726':'#2e655b');
    line(x-12,y,x-15,y-2,ink);line(x+12,y,x+15,y-2,ink);
  }
  for(const x of [18,85,331,398]){
    panel(x-6,0,13,31,'#893933','#f09649',ink);
    box(x+2,0,3,29,'#5d2430');box(x-7,1,15,4,ink);box(x-7,23,15,4,ink);
  }
  for(const x of [38,378]){
    box(x,0,1,15,ink);disc(x,15,7,ink);disc(x,15,6,'#eb3726');box(x-3,10,6,11,'#ffad38');
    box(x-4,9,9,2,ink);box(x-4,20,9,2,ink);box(x,22,1,6,'#ffdc68');haze(x,15,21,'#ffaa3477');
  }
  panel(0,28,417,4,'#712c29','#ffc46e',ink);
}

function battery({box,line,disc,random,haze,panel}){
  const ink='#071a32';
  box(0,0,416,32,'#1c4560');
  for(let i=0;i<90;i++)box(random(416),random(22),1,1,'#c7fcff');
  disc(297,16,15,'#96dce5');disc(301,13,14,'#5c8da7');disc(305,11,13,'#416381');
  // Sectioned orbital spine above a broken line of glacial peaks.
  for(let x=0;x<270;x++){
    const y=Math.round(34-.41*x+x*x*.00095);
    box(x,y,1,10,ink);box(x,y+2,1,5,x%13<2?'#32737d':'#83d3d0');
    box(x,y+2,1,1,'#d7ffff');box(x,y+9,1,1,x%6?'#35869c':'#faffd6');
  }
  for(let i=0;i<2;i++)for(let x=0;x<416;x+=13){
    const y=18+i*6+random(9);
    for(let j=0;j<20;j++){
      box(x-j,y+j,j+1,1,j<3?'#d7ffff':i?'#336579':'#5198af');
      box(x+1,y+j,j*2,1,i?'#102f48':'#284963');
    }
  }
  for(const x of [0,76,332,408]){
    panel(x-5,0,19,32,'#384a49','#99af85',ink);box(x,1,9,23,ink);
    for(let j=1;j<24;j+=4)line(x+1,j+2,x+7,j,j<15?'#4b8678':'#7efcff',2);
    haze(x+4,18,14,'#2bfaff6d');
  }
  box(0,27,416,5,ink);box(0,27,416,1,'#a8c397');
  for(let i=0;i<416;i+=16)box(i,30,7,2,i%64?'#48666b':'#83f3ff');
}

function evidence({box,disc,random,panel,line,haze}){
  const ink='#111224',brass='#e6ac66';
  box(0,0,416,32,'#426282');
  for(let x=0;x<416;x+=14){
    const y=random(16)+2;
    box(x,y,14,30,'#1b2b47');
    for(let i=0;i<8;i++)box(x+2+3*(i%4),y+3+6*Math.floor(i/4),2,3,random(3)?'#34506a':'#d18a58');
  }
  for(const x of [115,301])haze(x,23,49,x===115?'#ff2937cb':'#4179fdff');
  for(let j=0;j<172;j++){
    const x=random(416),y=random(30);
    line(x,y,x-1,y+3,'#9bcaef77');
  }
  for(let x=8;x<416;x+=40){
    box(x,0,4,28,ink);box(x+2,0,1,27,'#91605a');
    box(x+20,0,1,25,ink);box(x,10,40,2,ink);
    for(let i=0;i<9;i++){
      box(x+i,0,1,10-i,'#5f343e');box(x+39-i,0,1,10-i,'#5f343e');
    }
  }
  panel(0,25,417,8,'#5a3033',brass,ink);
  for(const x of [18,398]){
    panel(x-10,0,21,32,'#5b3739',brass,ink);
    for(let i=0;i<4;i++)panel(x-7+i*4,6,3,21,'#95634d','#b88056',ink);
  }
  disc(208,15,16,ink);disc(208,15,14,brass);disc(208,15,12,'#593230');disc(208,15,11,'#ffe1ac');
  for(let i=0;i<12;i++)box(207+Math.round(9*Math.cos(i*Math.PI/6)),14+Math.round(9*Math.sin(i*Math.PI/6)),2,2,ink);
  line(208,15,204,11,ink,2);line(208,15,214,11,ink);disc(208,15,2,'#bd332f');
}

function birds({box,line,haze,random}){
  box(0,0,416,32,'#201855');
  for(let x=0;x<416;x+=9){
    const y=3+random(23);
    box(x,y,9,28,'#121831');box(x+2,y,1,25,'#4e4b98');
    for(let i=0;i<5;i++)box(x+5,y+2+3*i,3,1,random(4)?'#625c98':'#ff73bc');
  }
  for(let i=0;i<9;i++){
    const x=27+45*i,y=i%2?18:10,c=i%2?'#5cfdff':'#fe6cba';
    haze(x,y,24,c+'77');box(x,0,1,y,'#ac89df');
    for(let j=0;j<10;j++){
      line(x-j,y+4,x-14+j,y-6,c);line(x+j,y+4,x+12-j,y-3,'#cbf3ff');
    }
    line(x-14,y-6,x,y+4,'#ffeeff');line(x,y+4,x+3,y+7,c,2);
    line(x-2,y+5,x-8,y+1,'#53225b');line(x+6,y+3,x+12,y-5,c,2);box(x+12,y-5,5,2,'#fff6dc');
  }
  box(0,29,416,3,'#080d24');box(0,29,416,1,'#eb77b8');
}

function junction({box,disc,line,haze,panel}){
  const dark='#110e25';
  box(0,0,416,32,dark);
  for(let i=0;i<416;i+=16)panel(i,1,15,29,'#302842','#5f4c66',dark);
  for(const d of [-1,1])for(let n=0;n<5;n++){
    const y=3+n*6,x=208+d*(60+32*n);
    line(208+208*d,y,x,y,'#ffa466',2);
    line(x,y,x-16*d,15,'#ffac72',2);line(x-16*d,15,208,15,'#f77c53',2);
    disc(x,y,3,'#733444');disc(x,y,2,'#ffb972');box(x,y-1,1,1,'#fff');
  }
  for(const x of [56,151,208,265,360]){
    const r=x===208?15:9;
    for(const [k,c] of [[0,dark],[2,'#fc9855'],[4,'#55233b'],[5,dark],[7,'#6bfafa']])disc(x,15,r-k,c);
    haze(x,15,r+13,'#4fffee71');disc(x,15,2,'#fff');
  }
  box(0,31,416,1,'#ffc586');
}

function harbour({box,line,disc,haze,random,panel}){
  const ink='#192336';
  box(0,0,416,19,'#ff975f');box(0,18,416,15,'#276475');
  disc(169,12,8,'#fff3b1');haze(169,12,38,'#ffda7c99');
  for(let i=0;i<95;i++)box(random(416),18+random(13),3+random(13),1,i%3?'#4ea3a0':'#ffb666');
  for(const [x,y] of [[67,21],[128,18],[246,20],[276,17],[337,22]]){
    box(x,y-18,2,19,ink);line(x-19,y,x,y-17,ink);line(x+16,y,x,y-16,ink);
    for(let j=0;j<12;j++){
      box(x-j-2,y-14+j,j+1,1,j%5?'#ffe5ab':'#c88457');
      box(x+3,y-13+j,j,1,'#ad5241');
    }
    for(let j=0;j<4;j++)box(x-18+j*2,y+j,36-j*4,1,j?ink:'#804335');
  }
  panel(0,27,417,6,'#66352a','#e59450',ink);
  for(const x of [22,394]){
    panel(x-7,0,15,32,'#753b2d','#da7e45',ink);
    for(let j=0;j<4;j++)line(x-8,13+j*3,x+6,10+j*3,'#dd9854',2);
  }
}

const vistas=new Map([
  ['Naruto',village],['Halo',battery],['Resident Evil',evidence],
  ['Neon Requiem',birds],['Nexus de Convergence',junction],['The Crownless Sea',harbour]
]);
export function drawInteriorVista(brushes){
  const draw=vistas.get(brushes.world);
  if(!draw)return false;
  draw(brushes);
  return true;
}
