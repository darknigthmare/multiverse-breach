import { midnightPaths } from './nexusMidnightArt.js';
import { watchParts } from './nexusWatchParts.js';
// Both the offline sewing table and the game use the same path list.
// Units are the 80 × 100 grid of the field sprites, +Y down. A contact
// point stays on y=97 (raster baseline 292 at 3×). The simulation owns
// jumps, so even the airborne poses keep their lowest boot on that line.
export function patrolPose(state, time) {
  const row=({run:1,walk:1,move:1,attack:2,secondary:2,defense:3,guard:3,block:3,
    support:4,special:4,reload:4,hit:5,hurt:5,jump:6,fall:6,dead:7,ko:7})[state]||0;
  const ticks=Number.isFinite(time)?Math.max(0,Math.floor(time)):0;
  return {row,frame:row===7?5:Math.floor(ticks/[10,5,4,7,5,4,5,6][row])%6};
}

function poseForPatrol(row,k){
  const stride=[0,1,1,0,-1,-1][k];
  const wave=[0,-1,-1,0,1,1][k];
  const reach=[0,-2,-3,4,3,1][k];
  const dy=[
    [0,0,1,1,0,-1], [1,-1,0,1,-1,0], [1,3,2,0,1,2], [4,5,6,6,5,4],
    [0,3,2,0,-1,0], [1,4,6,5,3,1], [0,3,4,4,3,1], [4,5,6,8,9,10]
  ][row][k];
  const dx=[0,2,row===2?reach:0,-1,0,-[1,3,4,4,2,1][k],1,-2][row];
  const hand=[wave,-stride*5,reach*2-2,-7,0,-2,2,-1][row];
  const lift=[0,0,-4,-10,-14,3,-7,2][row]+[0,-1,-2,-1,1,1][k];
  const tilt=[0,3,reach*2,-2,0,-6,2,7][row];
  return {row,k,dx,dy,hand,lift,tilt,stride,wave};
}

function patrolTone(hex,t){
  return '#'+[1,3,5].map(i=>{
    const value=parseInt(hex.slice(i,i+2),16);
    return Math.round(t>0?value+(255-value)*t:value*(1+t)).toString(16).padStart(2,'0');
  }).join('');
}
const nativeMidnightParts=new WeakMap();
function patrolPaths(rig,row,k,partsOnly=false){
  if(rig.night&&!partsOnly){
    let parts=nativeMidnightParts.get(rig);
    if(!parts){
      parts=patrolPaths(rig,0,0,true);
      nativeMidnightParts.set(rig,parts);
    }
    return midnightPaths(rig,row,k,parts,patrolTone);
  }
  const layers=[];
  const pose=poseForPatrol(row,k);
  const {dx,dy,hand,lift,tilt,wave,stride}=pose;
  const ink='#0a142a', white='#fff2ca';
  // A local joint rotation, optionally sheared cloth and a world offset.
  let matrix;
  function joint(x=0,y=0,roll=0,px=0,py=0,sx=1,sy=1,skew=0){
    const phi=roll*Math.PI/180;
    const a=Math.cos(phi)*sx,b=Math.sin(phi)*sx,c=-Math.sin(phi)*sy+skew,d=Math.cos(phi)*sy;
    matrix=[a,b,c,d,x+px-a*px-c*py,y+py-b*px-d*py].map(v=>Math.round(v*1000)/1000);
  }
  function shape(fill,d,stroke=1.5){layers.push([fill,d,stroke,matrix]);}
  const lit=(fill,d)=>shape(fill,d,0);
  const orb=(x,y,r,fill,stroke=1.5)=>shape(fill,'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 1 '+(r*2)+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0Z',stroke);
  function polygon(fill,points,stroke){shape(fill,'M'+points.join(' ')+'Z',stroke);}
  const marine=rig.marine;
  const heavy=rig.cut==='cuirass'||rig.cut==='heavy'||rig.cut==='mech'||marine==='oryn_pell';
  const compact=rig.face==='dwarf'||rig.hair==='sprout';
  const drop=dy+(compact?11:0);
  const [base,trim,hair]=(rig.colours||({
    neris_vale:'087984 ffb636 113444',oryn_pell:'385a6c f3a043 14455f',sio_lume:'b63672 ffdeae 352259'
  })[marine]).split(' ').map(value=>'#'+value);
  const low=patrolTone(base,-.42), deep=patrolTone(base,-.65), mid=patrolTone(base,.23);
  const shine=patrolTone(trim,.57);
  const jewel=row===4?[trim,trim,shine,white,shine,trim][k]:trim;
  const span=heavy?13:8;
  function legs(){
    joint();
    for(const side of [1,-1]){
      const running=row===1;
      const flight=row===6;
      const turn=k+(side===1?0:3);
      const step=running?[-1,-1,0,1,1,0][turn%6]:side;
      const heel=running?[0,8,12,4,0,0][turn%6]:flight&&side<0?[3,9,13,16,12,7][k]:0;
      const thigh=heavy?9:6;
      const hip=40+dx+side*span;
      const foot=running?40+step*(heavy?14:13)+side*2:40+side*(span+4+(row===3||row===7?3:0));
      const knee=Math.round((hip+foot)*.5)+(running?Math.round(heel*.6):Math.round(drop*.3));
      const ky=Math.round(74+drop*.5-heel*.62);
      const fy=97-heel;
      const color=side===1?low:base;
      const half=heavy?9:6;
      polygon('#1b2940',[hip-thigh,52+drop,hip+thigh,52+drop,knee+thigh,ky,foot+half,fy-5,foot-half,fy-5,knee-thigh,ky]);
      polygon(color,[knee-thigh-1,ky-4,knee+thigh,ky-5,foot+half,fy-6,foot-half,fy-6]);
      polygon(trim,[knee-thigh+1,ky-2,knee+thigh-1,ky-3,knee+thigh-1,ky,knee-thigh+2,ky+1],0);
      polygon(mid,[knee-thigh+2,ky+2,knee,ky+2,foot-half+1,fy-8],0);
      const toe=foot+half+4;
      polygon('#20314b',[foot-half,fy-7,foot+half-1,fy-9,toe,fy-4,toe,fy,foot-half-1,fy]);
      polygon(trim,[foot+half-1,fy-6,toe-1,fy-3,foot,fy-4],0);
      if(heavy) polygon(low,[knee-thigh+1,ky-5,knee,ky-9,knee+thigh-1,ky-4,knee,ky+3]);
    }
  }
  if(marine){
    for(const [part,shapes] of Object.entries(watchParts[marine])){
      if(part==='feet'){
        if(row!==0){legs();continue;}
        joint();
      }else if(part==='shield')joint(Math.max(-1,-hand*.36),Math.min(11,dy+lift*.48));
      else if(part==='tool')joint(Math.max(-1,Math.min(1,hand*.7)),Math.min(11,dy+lift*.68));
      else if(part==='head')joint(dx*.7,dy+(k===2?1:0));
      else if(part==='light')joint(dx*.5,dy+wave*1.5);
      else if(part==='cape')joint(dx*.25,dy*.4,0,0,40,1,1,wave*.015);
      else joint(dx*.55,dy);
      for(const path of shapes)shape(...path);
    }
    return layers;
  }
  // Wind response is attached to the collar. Long trains retain their
  // projected hem when the wearer kneels.
  const wind=row===1?-.10:row===2?-.07:wave*.04;
  joint(dx,drop,0,40,33,1,1-drop*.012,wind);
  function pieces(paths,colours,edges=2){
    paths.forEach((path,index)=>shape(colours[index],path,index<edges?1.5:0));
  }
  const capes={
    sash:['M46 35 27 33 21 55 11 76 25 72 26 85 43 66 58 76 49 56Z','M32 36 25 72 36 59 29 73 43 60ZM16 71 28 45 21 68Z','M19 62 26 56 24 61 17 67ZM31 73 42 60 41 65Z'],
    scarf:['M37 33 25 32 17 41 8 38 12 50 21 48 9 65 21 62 39 45Z','M15 61 27 38 20 57ZM13 42 22 45 14 46Z','M18 53 24 48 19 57 13 61Z'],
    wing:['M37 34 14 19 9 12 9 35 17 42 11 44 14 54 28 62 22 63 35 74ZM48 35 66 20 71 12 70 35 62 42 69 44 63 57 48 64Z','M14 24 28 34 32 44 13 33ZM16 45 29 55 30 59 17 52ZM67 25 55 36 50 51 65 35Z','M15 29 26 36 14 32ZM53 45 65 28 65 32Z'],
    stars:['M12 17 17 9 22 17 17 25ZM60 20 64 12 69 20 64 27ZM8 69 13 60 18 69 13 78ZM51 81 57 71 62 81 57 87Z','M13 17 17 12 17 23ZM61 20 64 14 64 25ZM9 69 13 62 13 76Z','M15 16 17 13 17 18ZM63 20 65 17 65 20Z'],
    shards:['M24 52 15 13 24 30 32 7 37 34 47 35 59 7 57 29 68 20 59 53 68 64 58 62 56 85 42 75 28 86 23 64 11 72Z','M20 24 27 44 26 35 32 16 34 43ZM60 39 63 30 54 36 56 22 48 43ZM31 80 38 56 45 71Z','M21 31 26 42 22 38ZM56 77 57 60 62 63Z'],
    scroll:['M13 22 27 18 45 67 33 73ZM17 71 8 69 30 14 40 18Z','M17 25 24 23 38 64 34 67ZM13 68 17 49 20 53Z','M18 32 25 30 27 34 20 37ZM14 59 20 62 19 66 13 63Z'],
    clock:['M9 35 13 21 24 14 41 10 54 15 65 25 68 44 58 56 37 64 19 54Z','M13 34 20 24 29 17 46 16 60 27 64 40 52 54 35 59 17 46Z','M14 34 21 33 21 36 14 37ZM18 25 25 29 22 31ZM54 23 58 19 59 24Z'],
    halo:['M11 33 15 21 25 11 43 6 59 14 68 30 64 43 50 53 27 53 14 45Z','M16 33 21 21 32 14 45 12 57 19 63 30 60 42 42 50 22 45Z','M16 27 25 14 42 9 31 15Z'],
    fur:['M10 50 18 31 11 23 22 27 22 19 37 29 53 24 65 17 62 27 72 25 66 43 55 46 54 70 22 86 23 75 13 80 19 58Z','M16 38 20 32 18 29 25 32 24 25 36 32 32 47 27 43 21 48 21 39ZM56 31 65 25 63 39 51 42Z','M20 56 29 52 23 64 18 72Z'],
    leaves:['M14 72 17 59 11 65 16 42 8 32 19 30 12 15 28 23 36 43 55 31 66 14 68 28 63 35 73 38 66 51 57 60 63 79 44 67 30 78 28 63Z','M16 21 28 30 32 46 24 40ZM18 36 22 46 12 34ZM18 64 29 49 25 60ZM59 34 66 20 62 35Z','M17 23 25 30 25 34ZM18 66 25 53 23 59Z'],
    tank:['M13 41 13 20 19 14 26 15 30 25 27 64 19 67 10 62ZM52 50 50 21 57 14 65 17 70 40 66 62Z','M15 26 26 24 25 52 15 55ZM56 24 64 25 67 48 58 47Z','M17 20 25 20 26 24 16 25ZM56 17 62 18 64 21 55 21Z'],
    chain:['M8 52 13 24 31 16 35 20 18 28 14 52 29 79 25 85 12 69ZM53 57 59 39 64 41 62 63 52 77 50 72Z','M13 45 16 29 16 42ZM15 59 26 78 22 76Z','M12 36 17 37 17 40 11 39ZM15 66 19 64 21 67 16 70Z']
  };
  pieces(capes[rig.back],[rig.back==='scarf'?trim:low,rig.back==='fur'?mid:trim,shine],1);
  legs();
  if(rig.hair==='wave'||rig.hair==='braids'||rig.hair==='tail'||rig.hair==='mane'){
    joint(dx,drop,0,34,23,1,1,wind);
    const fringe=rig.hair==='tail'?'M40 14 26 7 17 10 10 28 17 25 12 45 25 35 26 20Z':
      rig.hair==='braids'?'M38 10 24 9 19 18 21 28 15 32 17 40 11 45 14 58 22 54 20 44 26 39 24 31 32 26Z':
      'M33 8 23 14 20 31 12 42 17 40 10 53 19 51 15 62 35 47 52 49 63 61 60 37 55 17Z';
    shape(hair,fringe);
    lit(patrolTone(hair,.3),rig.hair==='tail'?'M15 20 21 10 29 11 21 13Z':'M22 30 25 15 34 11 28 16Z');
  }
  // Hems and chest plates are individually cut. Shoulder pivots move
  // independently of the foot animation and the arm holding the weapon.
  const hems={
    stole:'M25 29 38 32 53 26 58 38 52 50 62 68 58 87 49 79 42 88 34 71 27 82 20 76 24 61 12 60 19 44Z',
    cowl:'M19 26 42 31 58 24 64 37 66 64 49 61 46 69 36 62 15 74 25 48 13 43Z',
    cuirass:'M19 33 25 26 39 29 56 26 63 36 56 45 63 54 67 69 56 75 51 65 44 73 38 68 22 76 14 62 24 46Z',
    runner:'M26 30 47 27 57 36 49 51 55 61 43 64 37 57 32 66 23 61 31 47Z',
    tabard:'M25 29 55 30 49 49 54 68 48 63 42 82 34 72 25 67 30 47Z',
    gown:'M24 28 55 28 50 50 56 59 66 78 60 86 46 81 40 90 23 83 11 82 21 64 31 49Z',
    robe:'M22 30 49 27 56 34 49 49 65 80 58 75 56 85 43 80 41 63 31 84 15 77 29 52Z',
    heavy:'M19 30 49 25 61 32 59 52 64 67 53 71 45 62 36 67 24 72 17 67 23 50Z',
    mech:'M18 35 29 24 55 26 63 37 59 59 50 70 28 67 20 60Z',
    tunic:'M28 29 50 28 55 33 51 51 60 67 46 70 42 63 36 73 22 63 31 47Z',
    coat:'M24 33 29 27 53 28 57 38 51 50 63 76 47 66 42 59 31 67 16 79 25 58Z',
    admiral:'M23 27 40 32 53 25 59 35 50 55 66 85 50 76 42 60 33 70 15 84 26 54Z',
    apron:'M24 30 52 27 57 33 51 56 56 80 22 78 28 52Z',
    monk:'M22 35 32 25 56 30 54 56 61 80 54 87 36 81 21 84 24 63 29 46Z',
    poncho:'M16 32 37 24 61 32 70 53 59 63 49 61 43 70 28 63 13 59 9 52Z'
  };
  const heavyCloth=['heavy','mech','apron','monk','gown'].includes(rig.cut);
  joint(dx,drop,tilt,40,52,1,1-drop*.008);
  shape(base,hems[rig.cut]);
  lit(low,'M28 34 34 43 48 50 40 61 28 57 31 48Z');
  lit(mid,'M46 31 54 32 50 43 46 47 43 40Z');
  if(heavyCloth||rig.cut==='robe'){
    shape(heavy?mid:low,'M30 50 51 49 54 62 44 66 27 62Z');
    lit(trim,'M29 56 51 56 52 59 29 59Z');
  }
  if(rig.cut==='admiral'||rig.cut==='coat'){
    shape(low,'M27 27 32 26 45 52 52 27 58 26 52 37 53 41 45 56 29 40 33 37Z');
    lit(trim,'M29 29 31 29 43 50 32 35ZM49 42 54 30 55 30Z');
    for(let i=0;i<3;i++)orb(36,43+4*i,1.3,shine,0);
  }
  if(heavy){
    shape(mid,'M23 35 39 31 56 35 54 44 41 51 25 46Z');
    lit(low,'M25 37 41 43 54 37 53 43 42 48 26 44Z');
    lit(shine,'M25 35 37 33 29 37Z');
  }
  if(rig.cut==='poncho'||rig.cut==='robe'||rig.cut==='apron'){
    shape(trim,'M25 35 29 32 54 53 51 56Z');
    lit(shine,'M27 35 30 34 46 50Z');
  }
  if(rig.cut==='gown'||rig.cut==='monk'||rig.cut==='apron'){
    lit(mid,'M33 60 37 74 31 73ZM48 60 54 76 48 73Z');
    lit(trim,'M26 72 40 76 54 73 54 76 40 79 25 75Z');
  }
  shape('#19293f','M27 50 52 47 53 53 28 57Z');
  shape(trim,'M37 50 44 48 47 52 42 56 37 55Z');
  lit(shine,'M38 51 44 50 39 53Z');
  shape(deep,'M26 29 40 31 56 26 51 35 39 41 31 35Z');
  lit(trim,'M29 31 41 35 53 29 49 35 40 38Z');
  const marks={
    glass:'M36 42 40 37 45 42 40 48Z',eye:'M32 42 40 37 49 42 40 46Z',
    bars:'M34 38 37 39 37 45 34 44ZM39 39H42V47H39ZM44 39 47 38V44L44 45Z',
    sun:'M35 41 38 37 44 37 47 41 44 46 38 46Z',
    wing:'M32 37 39 40 41 43 46 39 50 37 47 43 41 47 34 43Z',
    scale:'M40 37 46 39 49 44 43 44 45 40 41 40V47H39V40L35 40 37 44H32L34 39Z',
    fang:'M34 36 40 42 47 36 45 43 40 48 36 43Z',
    delta:'M40 36 47 46 34 46Z',star:'M40 35 42 40 48 41 43 43 44 48 40 45 35 47 37 43 33 40 38 40Z'
  };
  if(rig.crest){
    const piping='#'+rig.piping;
    // The host's badge is cast into the central plate. The original
    // insignia and colours move to the cuff and split travelling sash.
    shape(mid,'M24 28 41 36 58 27 53 42 46 49 33 48 27 40Z');
    shape(low,'M25 50 34 54 43 50 57 54 53 62 42 58 34 62 26 58Z');
    lit(piping,'M24 49 36 54 44 51 58 53 56 57 44 54 36 57 24 53Z');
    if(rig.cut==='stole') {
      shape(mid,'M24 33 31 36 34 52 29 69 32 78 22 84 19 74 26 54Z');
      lit(trim,'M24 51 29 53 24 75 23 68Z');
    }else if(rig.cut==='cowl'){
      shape(mid,'M22 30 55 27 65 36 49 44 31 41 15 36Z');
      lit(piping,'M21 32 41 38 58 31 54 36 39 41Z');
    }else if(rig.cut==='cuirass'){
      for(const x of [24,43])shape(mid,'M'+x+' 57l11 1 -3 13 -10 -4Z');
    }
    const root=matrix;
    matrix=[...root];
    matrix[4]+=40*root[0]+42*root[2];matrix[5]+=40*root[1]+42*root[3];
    for(let i=0;i<4;i++)matrix[i]*=.72;
    shape(jewel,rig.crest,1.3);
    matrix=root;
  }else shape(jewel,marks[rig.mark],.9);
  if(!rig.crest&&['eye','glass','sun','delta'].includes(rig.mark))orb(40,42,2,ink,0);
  // Forearms are skinned to the shoulder and wrist. Their silhouettes follow
  // the prop, including when a hand moves across the chest in guard.
  const wristX=Math.min(67,Math.max(47,61+dx+hand)), wristY=54+drop+lift;
  const offX=Math.max(11,18+dx-hand+(row===3?8:0));
  const offY=53+drop+(row===3?-14:row===1?-stride*5:wave*2);
  for(const [side,x,y] of [[-1,offX,offY],[1,wristX,wristY]]){
    const sx=40+side*(heavy?17:13)+dx,sy=36+drop;
    const ex=Math.round((x+sx)*.5)+side*4,ey=Math.round((y+sy)*.5)+4;
    const size=heavy?7:5;
    joint();
    polygon(low,[sx-size,sy,sx+size,sy,ex+size,ey,x+size,y,x-size,y,ex-size,ey]);
    polygon(mid,[ex-size-1,ey-4,ex+size,ey-2,x+size,y-1,x-size,y+1]);
    polygon(trim,[ex-size,ey-3,ex+size,ey-1,ex+size,ey+1,ex-size,ey-1],0);
    joint(sx,sy,side*tilt*.3,0,0,side*(heavy?1.18:.91),heavy?1.15:.92);
    const plate=heavy?'M-8 -4 0 -12 10 -8 14 2 4 9 -5 5Z':rig.cut==='robe'||rig.cut==='poncho'?
      'M-6 -4 4 -8 11 6 6 14 -5 9Z':'M-6 -4 1 -8 8 -4 10 5 1 7 -6 2Z';
    shape(base,plate);
    lit(trim,'M-5 -3 1 -7 7 -3 1 -4Z');
    lit(low,'M-3 1 2 3 8 0 8 4 2 6 -4 3Z');
    if(heavy)lit(shine,'M-3 -6 1 -10 8 -7 0 -8Z');
    if(rig.crest){
      shape('#'+rig.piping,'M-6 -5 1 -10 9 -5 11 2 4 -2 -5 1Z',1);
      lit(shine,'M1 -9 6 -5 2 -6Z');
    }
    joint(x,y);
    shape('#283349','M-6 -2 -1 -6 6 -4 6 2 2 6 -5 4Z');
    lit(trim,'M-4 -1 4 -4 3 -1 -4 1Z');
  }
  const startHead=layers.length;
  // Masks, crests and exposed faces retain the native roster silhouettes.
  const skin=({mask:'#0d2136',metal:'#326078',umber:'#b56d45',bronze:'#e6a06b',dark:'#8f543d',rose:'#cf75b1',elf:'#ffd6a8',
    dwarf:'#ec9953',orc:'#8caa4a',crystal:'#6172df',pale:'#ffd8ad'})[rig.face];
  const closed=rig.face==='metal'||rig.face==='mask'||rig.face==='crystal';
  const hood=['hood','veil','visor','sprout','helm','prism','nemes','witch'].includes(rig.hair);
  const crown=hood?base:hair;
  const silver=patrolTone(crown,.31);
  joint(dx,Math.max(1,drop+(k===2?1:0)),tilt,40,28,rig.face==='dwarf'?1.14:1);
  shape(crown,'M25 25 25 14 31 7 44 5 54 11 57 25 50 32 41 33 32 32Z');
  if(rig.face==='elf'||rig.face==='orc')shape(skin,'M34 22 17 14 25 26 35 28ZM50 20 64 14 55 27 50 26Z');
  shape(patrolTone(skin,-.28),'M29 15 40 10 52 13 54 24 48 31 39 32 30 27Z');
  lit(skin,'M36 17 52 15 52 24 47 30 41 31 37 28Z');
  if(closed){
    shape(ink,'M30 16 48 14 54 17 52 26 41 29 32 24Z');
    if(rig.face==='mask')lit(trim,'M31 19 53 17 50 22 41 25Z');
    else if(rig.hair==='sprout'){
      for(const [x,y] of [[38,19],[47,18],[43,24]])orb(x,y,2,jewel,0);
    }else shape(jewel,'M34 20 44 15 52 20 44 26Z',.8);
    lit(shine,'M39 19 47 18 42 21Z');
  }else{
    lit(ink,'M33 20 38 21 38 25 34 25ZM47 21 52 19 51 24H47Z');
    if(row!==5)lit(jewel,'M36 22H38V24H36ZM49 21H51V23H49Z');
    lit(patrolTone(skin,-.48),'M41 27H46L45 28H41Z');
    lit(patrolTone(skin,.29),'M47 24 52 24 49 26Z');
    lit(hair,'M32 18 39 19 39 20ZM47 19 52 17 52 18Z');
  }
  if(rig.hair==='beard'||rig.hair==='tonsure'){
    shape(hair,rig.face==='dwarf'?'M28 22 36 26 43 23 54 25 55 38 49 43 47 40 39 48 32 39 29 42 25 34Z':
      'M29 22 37 27 43 24 53 26 53 31 43 36 34 33Z');
    lit(silver,'M36 30 40 28 39 33ZM44 27 49 28 49 30Z');
    if(rig.face==='dwarf')lit(trim,'M32 35 40 40 48 34 47 38 40 43Z');
  }
  if(rig.face==='orc')shape(white,'M34 24 41 29 36 31ZM46 30 52 24 51 31Z',.8);
  const haircuts={
    dive:'M18 22 17 10 24 11 31 5 37 7 37 3 48 3 48 6 55 5 63 13 61 24 54 27 53 16 31 14 27 26Z',
    helm:'M23 18 28 8 35 3 49 4 58 13 55 17 38 18 32 26 26 23Z',
    witch:'M11 19 24 12 32 3 54 4 47 8 54 13 69 17 54 19 39 15 28 20Z',
    beard:'M22 18 18 9 29 10 34 4 46 7 57 4 53 12 57 17 49 15 41 17 34 14 28 23Z',
    swept:'M20 21 26 14 19 14 29 8 24 5 40 6 51 3 59 12 54 17 47 12 36 21 36 15 29 24Z',
    spike:'M20 16 25 12 18 5 33 9 37 3 44 8 56 3 53 11 62 12 53 17 46 14 38 20 39 14 28 23Z',
    brim:'M9 19 23 12 27 5 48 3 54 10 71 13 55 18 40 15 25 22Z',
    hood:'M18 29 25 11 36 3 49 4 58 15 61 30 54 23 49 13 36 17 28 26 26 32Z',
    bob:'M23 32 20 16 32 6 47 5 57 13 55 30 50 16 45 14 40 21 40 15 33 21 29 32Z',
    wave:'M18 15 30 7 40 6 49 3 57 10 64 15 54 15 49 12 43 18 43 13 33 21 29 30 24 25 27 13Z',
    wrap:'M24 13 38 4 54 7 58 15 39 15 32 21 30 26 25 21Z',
    braids:'M18 16 25 9 25 5 32 6 39 3 46 5 55 5 59 15 52 15 43 10 35 19 34 16 28 22 25 18Z',
    tail:'M23 14 30 5 44 4 52 10 58 17 47 13 40 18 38 13 29 22Z',
    goggle:'M21 19 28 7 39 4 50 7 57 17 41 14 30 19 27 26Z',
    crown:'M25 21 20 10 32 11 37 2 46 9 56 4 54 15 42 13 31 19Z',
    tonsure:'M23 18 24 10 36 6 50 7 56 13 48 12 39 10 30 22Z',
    cap:'M23 16 25 8 36 5 50 6 54 13 65 15 57 18 44 15 27 21Z',
    bun:'M24 24 25 13 31 7 44 6 56 15 46 12 36 19 36 14 30 24Z',
    visor:'M24 23 21 14 30 4 47 3 57 13 57 21 51 15 36 15 30 26Z',
    nemes:'M21 31 23 10 32 5 48 5 58 12 63 36 54 33 50 16 33 16 32 34 20 39Z',
    solar:'M26 20 24 11 32 9 39 3 47 8 56 9 57 16 46 14 39 19 32 15Z',
    mane:'M17 25 22 14 17 10 29 10 31 3 42 6 53 3 53 9 61 13 55 21 49 12 37 14 28 22 30 31Z',
    veil:'M17 48 24 13 31 6 44 4 55 9 61 31 54 25 48 12 36 14 29 22 29 36Z',
    crest:'M21 17 22 8 29 3 48 3 58 9 55 15 44 13 32 16 29 29 24 26Z',
    laurel:'M23 15 25 6 32 11 35 4 41 11 51 4 49 10 59 9 54 15 39 16 30 22Z',
    band:'M19 11 30 6 45 5 57 11 54 17 35 15 26 21 18 18Z',
    horn:'M22 20 12 4 27 11 35 6 48 7 64 3 57 15 50 19 41 14 34 18Z',
    prism:'M24 27 19 10 28 13 36 2 42 9 59 3 56 11 63 9 54 20 43 13 31 18Z',
    tricorn:'M20 17 10 7 28 10 42 3 51 10 66 8 58 17 45 14 34 17 27 22Z',
    sprout:'M24 25 21 8 32 12 39 6 30 3 39 3 43 5 52 3 46 9 60 7 56 20 47 14 35 15 26 26Z'
  };
  shape(crown,haircuts[rig.hair]);
  lit(silver,'M28 12 33 8 42 7 35 10 33 13Z');
  if(['wrap','band','prism','tricorn','crest','helm','goggle','cap','nemes','brim','witch'].includes(rig.hair)){
    lit(trim,'M25 14 38 10 53 12 54 15 37 13 26 17Z');
  }
  if(rig.hair==='dive'){
    orb(42,19,15,trim);orb(42,19,12,deep);orb(42,19,9,'#52dce2');
    lit(shine,'M35 17 39 12 44 12 39 17Z');
    shape(ink,'M41 8H43V30H41ZM31 18H53V20H31Z',0);
  }
  if(rig.hair==='bun')orb(27,10,7,hair);
  if(rig.hair==='goggle')for(const x of [33,46]){orb(x,12,6,trim);orb(x,12,4,ink);lit(shine,'M'+(x-2)+' 12l4 -3 -2 4Z');}
  else if(['crown','brim','cap','solar','nemes','laurel','horn','band','tricorn'].includes(rig.hair))shape(jewel,'M36 10 40 5 45 10 40 15Z',1);
  else if(hood)lit(trim,'M26 14 33 10 30 14 26 24Z');
  if(rig.hair==='wrap')shape(deep,'M29 26 44 23 53 25 49 34 37 36Z');
  if(rig.hair==='nemes')lit(trim,'M23 20 31 17 31 20 23 23ZM22 26 31 23 31 26 22 29ZM22 32 31 29 31 32 21 35Z');
  const startTool=layers.length;
  // Tools are in wrist coordinates. Restrict the forward reach within the
  // same registration rectangle as the static art, including attack frames.
  const tools={
    cards:['M-14 -14 -7 -19 0 -7 -6 -3ZM-6 -19 3 -20 3 -6 -4 -6ZM4 -16 11 -13 6 -2 0 -5Z','M-3 -14 0 -18 2 -14 0 -10Z'],
    rapier:['M-2 7 -3 -12 3 -38 1 -11 6 -6 0 -3 1 7Z','M-2 -10 3 -36 0 -11ZM-2 -6 4 -6 0 -4Z'],
    cannon:['M-12 -10 -6 -14 7 -14 10 -10 10 -1 4 4 -11 5 -14 1Z','M-12 -7 0 -8 3 -12 8 -11 7 -4 -10 0Z'],
    gate:['M-11 -16 -1 -30 10 -16 -1 -3Z','M-7 -16 -1 -25 6 -16 -1 -8Z'],
    prong:['M-2 25 -2 -19 -11 -26 -9 -34 -3 -26 0 -38 4 -26 9 -34 9 -24 2 -18 1 25Z','M-2 -26 0 -34 3 -26 0 -23Z'],
    sabre:['M-3 6 -2 -6 -8 -9 -2 -10 1 -28 7 -35 6 -20 3 -10 7 -7 1 -6 1 6Z','M0 -10 2 -27 6 -31 3 -17Z'],
    rifle:['M-19 5 -15 -3 -6 -6 -4 -13 4 -15 5 -10 11 -10 11 -5 1 -3 0 3 -6 4 -6 -1Z','M-15 -1 -3 -8 9 -8 8 -6 -4 -5Z'],
    drone:['M-15 -21 -8 -20 -6 -25 3 -25 5 -20 10 -22 8 -14 3 -16 -3 -10 -9 -17 -14 -15Z','M-8 -20 3 -21 0 -17 -6 -17Z'],
    pistol:['M-7 -9 -4 -15 2 -15 3 -11 11 -11 11 -5 -1 -4 -1 3 -7 4Z','M-5 -9 8 -10 8 -7 -5 -6Z'],
    great:['M-3 9 -2 -6 -10 -11 -8 -14 -3 -13 -3 -34 4 -39 7 -30 3 -14 10 -12 7 -8 1 -7 0 9Z','M0 -15 1 -32 4 -35 4 -24Z'],
    deck:['M-14 -10 7 -14 10 2 -8 8Z','M-12 -8 5 -12 7 0 -7 5Z'],
    chain:['M-4 -5 3 -6 8 9 2 17 2 22 8 30 -1 26 -6 18 2 11Z','M-1 -3 5 9 0 14 2 8Z'],
    spanner:['M-3 12 -3 -15 -9 -19 -9 -26 -5 -31 -3 -23 2 -22 5 -30 9 -24 8 -17 3 -14 1 12Z','M-1 8 -1 -13 1 -12 1 6Z'],
    hammer:['M-3 15 -3 -18 -14 -17 -17 -21 -15 -32 7 -32 10 -27 9 -17 2 -18 1 15Z','M-14 -30 6 -30 9 -26 -14 -24ZM-14 -22 7 -23 6 -20 -13 -19Z'],
    bell:['M-3 14 -3 -15 -11 -14 -7 -20 -6 -29 -1 -33 4 -30 6 -21 10 -14 1 -15 1 14Z','M-7 -18 6 -18 2 -21 -3 -21ZM-4 -24 -2 -30 2 -27Z'],
    rotor:['M-3 7 -3 -12 -15 -15 -17 -23 -5 -18 -3 -32 4 -35 1 -17 10 -15 10 -8 1 -12 0 6Z','M-6 -17 -1 -21 3 -16 -1 -12Z'],
    emitter:['M-13 1 -11 -9 -1 -14 9 -11 11 -6 9 3 -4 5Z','M-10 -5 7 -10 7 -3 -8 0Z'],
    shield:['M-12 -14 1 -20 10 -13 9 8 -1 19 -12 12Z','M-9 -12 1 -17 7 -11 6 7 -1 15 -9 9Z'],
    hook:['M-3 8 -3 -10 -11 -18 -8 -26 3 -28 9 -33 8 -24 0 -22 -4 -19 2 -12 0 8Z','M0 -12 -9 -19 -6 -25 4 -25 -5 -22 -7 -18Z'],
    staff:['M-3 27 -3 -15 -10 -23 -8 -31 -1 -36 7 -30 9 -23 1 -15 1 27Z','M-7 -24 -6 -29 0 -32 5 -28 5 -23 0 -19Z'],
    spear:['M-3 28 -3 -24 -7 -21 0 -39 6 -21 2 -24 1 28Z','M-4 -26 0 -34 0 -26Z'],
    flower:['M-3 26 -3 -18 -9 -21 -12 -30 -4 -27 0 -36 4 -27 10 -30 8 -21 1 -18 1 26Z','M-5 -24 0 -31 4 -24 0 -20Z'],
    axe:['M-3 19 -3 -14 -13 -11 -17 -15 -15 -32 -9 -29 -3 -26 -3 -32 1 -33 2 -27 9 -25 3 -19 2 19Z','M-14 -29 -11 -25 -12 -14 -15 -17Z'],
    sling:['M-3 6 -2 -8 -11 -16 -9 -24 -3 -29 5 -26 8 -19 1 -8 1 6Z','M-8 -17 -6 -23 -3 -25 4 -22 5 -18 0 -11Z'],
    knots:['M-13 -4 6 -11 10 -7 -12 1ZM-10 2 -8 0 -5 20 -9 18ZM-4 0 -2 -2 2 16 -1 20ZM2 -3 5 -5 8 9 5 12Z','M-12 8 -6 7 -6 11 -11 12ZM-5 5 0 4 0 9 -5 8ZM3 3 8 1 9 6 4 7Z'],
    katana:['M-3 11 -3 -8 -9 -9 -8 -12 -3 -12 4 -33 10 -38 4 -20 2 -12 7 -11 7 -8 1 -8 1 11Z','M-1 -13 6 -33 1 -15Z'],
    mace:['M-3 18 -4 -13 -9 -19 -10 -31 -3 -36 4 -30 6 -15 2 -12 1 18Z','M-7 -26 2 -29 3 -25 -7 -22ZM-6 -18 3 -21 3 -17 -5 -14Z'],
    brush:['M-3 19 -3 -14 -7 -19 -6 -24 3 -35 5 -23 4 -17 1 -15 1 19Z','M-5 -21 2 -31 3 -22 -1 -17Z'],
    glaive:['M-3 26 -3 -15 -8 -20 -6 -31 6 -40 3 -30 6 -23 1 -16 1 26Z','M-6 -21 -4 -29 4 -36 -2 -27 -1 -20Z'],
    compass:['M-12 -4 -11 -13 -2 -18 7 -15 10 -7 4 2 -6 3Z','M-10 -6 -8 -12 0 -15 6 -11 7 -6 3 0 -6 1Z'],
    voice:['M-12 -5 -15 -15 -8 -12 -5 -26 1 -30 6 -25 10 -31 9 -13 4 -9 0 -23 -3 -21 -3 -7Z','M0 -18 5 -22 10 -17 5 -12Z'],
    lamp:['M-9 -4 -4 -12 3 -12 9 -5 7 9 9 13 -10 13 -8 9Z','M-6 -3 6 -3 5 8 -6 8Z'],
    bow:['M-4 28 1 14 -1 4 -3 -5 2 -11 0 -19 -6 -30 5 -24 9 -15 2 -1 7 13 3 24Z','M-8 -1 9 -4 9 0 -8 2Z'],
    twins:['M-3 8 -6 -4 -3 -12 7 -33 7 -20 0 -3 1 5Z','M-5 -3 4 -23 1 -10Z'],
    nodes:['M-14 -6 -6 -16 -3 -10 -6 -3 -3 4 1 -4 3 -13 10 -7 8 5 0 14 -10 7Z','M-7 0 -2 -4 4 0 0 6Z']
  };
  const rotation=row===2?[-6,-15,-19,7,5,0][k]:row===3?-6:row===1?-6*stride:wave*2;
  joint(Math.min(wristX,63),Math.max(wristY,43),rotation,0,0,1,wristY>65?.66:1);
  pieces(tools[rig.tool],[rig.cut==='mech'?low:'#283452',jewel],1);
  if(['lamp','deck','compass','cannon','shield'].includes(rig.tool)){
    orb(-1,-5,4,low,1);
    lit(shine,'M-4 -4 2 -9 0 -4Z');
  }
  if(partsOnly)return {head:layers.slice(startHead,startTool),tools:layers.slice(startTool)};
  if(rig.tool==='twins'){joint(offX,offY,0,0,0,-1);pieces(tools.twins,['#26364f',jewel],1);}
  if(rig.crest){
    joint(offX,offY,0,0,0,.53,.53);
    shape(ink,'M-13 0 0 -13 13 0 0 13Z');
    shape('#'+rig.piping,rig.crest,1);
    if(row===4){
      joint(15,21+wave*3,0,0,0,.8,.8);
      shape(jewel,rig.crest,1.5);
    }
  }
  if(row===4){
    for(let i=0;i<3;i++){
      const n=(k+2*i)%6;
      joint(57+6*i,17+n*3);
      shape(i===1?white:trim,'M-3 0 0 -4 3 0 0 4Z',.8);
    }
  }
  return layers;
}

export function paintPatrol(ctx,rig,row,frame,layer='all') {
  ctx.save();
  ctx.scale(3,3);
  ctx.strokeStyle='#0a142a';
  ctx.lineJoin='round';
  for(const [fill,path,outline,matrix,part] of patrolPaths(rig,row,frame)){
    if(layer!=='all'&&part!==layer)continue;
    const drawing=new Path2D(path);
    ctx.save();ctx.transform(...matrix);
    ctx.fillStyle=fill;ctx.fill(drawing);
    if(outline){ctx.lineWidth=outline;ctx.stroke(drawing);}
    ctx.restore();
  }
  ctx.restore();
}

export function patrolSvg(rig,row,frame,layer='all'){
  const paths=patrolPaths(rig,row,frame).filter(piece=>layer==='all'||piece[4]===layer).map(([fill,d,outline,m])=>
    '<path transform="matrix('+m.join(' ')+')" fill="'+fill+'" '+(outline?'stroke-width="'+outline+'"':'stroke="none"')+' d="'+d+'"/>');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="300" viewBox="0 0 80 100" shape-rendering="crispEdges">\n'+
    '<g stroke="#0a142a" stroke-linejoin="round">\n'+paths.join('\n')+'\n</g>\n</svg>\n';
}
