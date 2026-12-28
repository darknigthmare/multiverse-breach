import { ink,ice,mint,paper,sun,plum,number,group,rect,trail,polygon,spot,label,pin,xml } from './registerInk.js';

export function approachPoint(walk,percent){
  const progress=Math.max(0,Math.min(100,Number(percent)||0));
  const travelled=progress*walk.distance/100,points=walk.steps;
  let left=travelled;
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i],len=Math.hypot(u-x,v-y);
    if(left<len||i===points.length-1){
      const f=Math.min(1,left/len);
      return {x:x+(u-x)*f,y:y+(v-y)*f,yaw:Math.atan2(u-x,v-y),travelled,leg:i};
    }
    left-=len;
  }
  return null;
}

function wardPlots(arena,focus,X,Y){
  let base='',keys='';
  for(const [i,l] of arena.lots.entries()){
    const [x,y]=l.centre,kind=l.kind,chosen=i===focus;
    const c=kind==='house'?ice:kind==='garden'?mint:sun;
    const along=(x,z)=>'translate('+x+' '+z+') rotate('+number(l.yaw*-180/Math.PI)+')';
    const u=X(x),v=Y(y);
    let mark=rect(-34,-33,68,66,'#24445b',2)+rect(-15,28,30,7,'#517184',1);
    if(kind==='garden'){
      for(const [a,b] of [[-13,6],[12,7],[0,-9]])mark+=spot(a,b,13,'#278b7c')+spot(a-1,b-4,9,c);
    }else if(kind==='monument'){
      mark+=polygon([[-30,0],[-19,-23],[15,-23],[29,0],[16,23],[-16,23]],c)+rect(-15,-29,30,7,'#c38b44');
    }else{
      mark+=rect(-24,-21,48,42,c,2)+rect(-19,-24,38,10,'#4e8bab')+
        trail('M-25 16h50v6h-50Z','#32738b',3);
    }
    if(chosen)mark+=trail('M-34 -33h68v66h-68Z',paper,3);
    base+=group('assise-'+l.camera,mark,{transform:along(u,v),'data-address':l.camera});
    keys+=group('adresse-'+l.camera,pin(u,v,l.camera,chosen?paper:c,18),{'data-address':l.camera});
  }
  return group('assises',base)+group('adresses',keys);
}

function fieldView(row,mission,w,percent,k,ox,oy,small){
  const X=x=>number(ox+x*k),Y=y=>number(oy-y*k),rectAt=([x,y,a,b],c,r=0)=>rect(X(x),Y(y+b),a*k,b*k,c,r);
  const [x0,x1,y0,y1]=row.arena.limits;
  const name=small?'rue-':'terrain-';
  let ground=rectAt([x0,y0,x1-x0,y1-y0],'#193d54',2);
  for(let x=-6;x<=6;x+=2)ground+=trail('M'+X(x)+' '+Y(y0)+'V'+Y(y1),'#285069',1);
  for(let y=0;y<y1;y+=2)ground+=trail('M'+X(x0)+' '+Y(y)+'H'+X(x1),'#285069',1);
  const outline='M'+X(x0)+' '+Y(y0)+'H'+X(x1)+'V'+Y(y1)+'H'+X(x0)+'Z';
  let output=group(name+'sol',ground+trail(outline,'#5b8397',small?2:3));
  let blocks='',rails='',goals='';
  for(const wall of mission.walls){
    const c=['#8b9b9d','#6588a2',plum][wall[5]];
    blocks+=rectAt(wall,c,1);
    if(!small&&wall[5]!==2){
      const [x,y,a,b]=wall;
      blocks+=trail('M'+X(x)+' '+Y(y+b)+'h'+number(a*k),paper,1.4);
    }
  }
  for(const pad of mission.pads){
    rails+=rectAt(pad,'#236a83');
    const [x,y,b,d]=pad;
    rails+=trail('M'+X(x+.15)+' '+Y(y+.17)+'L'+X(x+b/2)+' '+Y(y+d-.12)+'L'+X(x+b-.15)+' '+Y(y+.17),ice,2);
  }
  for(const [i,g] of row.arena.circles.entries()){
    const [x,y]=g.at;
    goals+=spot(X(x),Y(y),k*g.radius,mint);
    if(!small)goals+=label(X(x),Y(y)+6,19,i+1,ink);
  }
  for(const [i,[x,y]] of mission.gates.entries())goals+=pin(X(x),Y(y),'AB'[i],'#cab3ff',small?8:16);
  output+=group(name+'obstacles',blocks)+group(name+'tremplins',rails)+group(name+'objectifs',goals);
  const at=approachPoint(w,percent);
  const prefix=[...w.steps.slice(0,at.leg),[at.x,at.y]];
  const line=pts=>'M'+pts.map(([x,y])=>X(x)+' '+Y(y)).join('L');
  const course=trail(line(w.steps),ink,small?3:6)+trail(line(w.steps),paper,small?1.5:3,'4 7')+
    trail(line(prefix),sun,small?2:3.5)+spot(X(0),Y(0),small?4:6,paper);
  const pose=group(name+'marcheur',polygon([[0,-15],[11,10],[0,6],[-11,10]],ink)+
    polygon([[0,-11],[8,7],[0,3],[-8,7]],sun),
    {transform:'translate('+X(at.x)+' '+Y(at.y)+') rotate('+number(at.yaw*180/Math.PI)+') scale('+(small?.65:1)+')'});
  return output+group(name+'approche',course)+pose;
}

export function arenaDiagram(row,focus=-1,variant=0,goal=1,percent=0,language=0){
  const {arena}=row,m=arena.missions[variant]||arena.missions[0],w=m.walks[goal-1]||m.walks[0];
  const k=8.85,middle=(arena.limits[2]+arena.limits[3])/2;
  const X=x=>number(288+x*k),Y=y=>number(310+(middle-y)*k);
  let map=rect(0,0,960,640,ink)+rect(565,8,387,624,'#102b40',8);
  for(let j=-5;j<=5;j++){
    const a=number(k*j*5);
    map+=trail('M'+number(288+a)+' 20v565M20 '+number(310+a)+'h530','#13354b',1);
  }
  const position=focus<0?0:focus;
  const sel=arena.lots[position],c=sel.kind==='house'?ice:sel.kind==='garden'?mint:sun;
  const title=sel.title[language]||sel.title[0];
  const [x,y]=sel.centre;
  const link=trail('M'+X(0)+' '+Y(middle)+'L'+X(x)+' '+Y(y),c,2,'4 7');
  const north=label(37,54,18,'N ↑',paper)+label(37,589,14,'5 m',paper)+rect(16,570,k*5,4,paper);
  const left=fieldView(row,m,w,percent,k,X(0),Y(0),true)+link+wardPlots(arena,position,X,Y);
  const right=fieldView(row,m,w,percent,18.3,758.5,554,false);
  const key=label(288,614,Math.min(19,779/(title.length+8)),'R'+String(position+1).padStart(2,'0')+'   ·   '+title,c)+
    label(758,31,17,(m.title[language]||m.title[0]).toLocaleUpperCase(),ice)+label(758,612,18,w.id+'   /   '+w.distance.toFixed(2).replace('.',language?'.':',')+' m',paper);
  return xml(960,640,row.name+' · '+m.title[language],group('fond',map+north)+group('quartier',left)+group('terrain',right)+group('legende',key));
}
