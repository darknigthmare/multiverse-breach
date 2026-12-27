import {addBox,addQuad,addTriangle,addCylinder,addSphere,addTaperedBlock,beam} from './kartMeshPrimitives.js';
import {tint} from './kart3DMath.js';

// The course planner groups all large horizontal props under two footprints.
// Classify the existing stops by function before dressing a model. Never infer
// a hull from a translated label, or a method of propulsion from the biome.
const assignments={
  'Yu-Gi-Oh':'airship','Solar Opposites':'pavilion','Uzumaki':'skiff',
  'Richard au pays des livres magiques':'library','War of the Worlds':'ferry',
  'Sharknado':'launch','Godzilla The Animated Series':'research','Virus':'shipyard',
  'Tanya the Evil':'airship','House of the Dead 3':'glasshouse','Futurama':'carrier',
  'Streets of Rage':'speedboat','Secret of Monkey Island':'shipyard',
  'Pirates of the Caribbean':'brig','Rocky':'ring','Zero Escape: The Nonary Games':'liner',
  'The Aether Crown':'leviathan','Kemet: The Devoured Sun':'solar',
  'The Crownless Sea':'tall','Adoprixtoxis':'shuttle','Beyond Good & Evil':'shipyard',
  "Dante's Inferno":'ferryman','Tail Concerto':'airship',
  'Stellar Dream — Safe Colony Mission':'orbiter','Deponia':'carrier',
  'Hellblade: Senua’s Sacrifice':'wreck','Friday the 13th':'skiff','The Truman Show':'pier'
};
export function vesselRole(world,kind){
  if(kind!=='ship'&&kind!=='frigate')return null;
  if(world==='The Crownless Sea'&&kind==='frigate')return 'wreck';
  return Object.hasOwn(assignments,world)?assignments[world]:null;
}

const timber='#613c31',tar='#192337',brass='#e5ae55',linen='#fff1ca',glass='#50cde6';

// Author in deck-relative coordinates. The same geometry is fitted to the
// allotted width, height and depth along with the rest of the track props.
export function addVessel(mesh,role,color,accent){
  const box=(...args)=>addBox(mesh,...args);
  const post=(x,y,z,r,h,c,r2=r)=>addCylinder(mesh,x,y,z,r,h,c,8,r2);
  const mast=(x,top)=>{
    post(x,19,0,1.1,top-19,timber,.64);
    post(x,top-6,0,1.33,2,brass);
    addTriangle(mesh,[x,top,0],[x,top-5,0],[x-11,top-1.6,2],accent);
  };
  if(role==='ring'){
    box(0,0,0,86,12,53,tar);box(0,12,0,87,2,54,'#97bacd');
    for(const side of [-1,1])for(const end of [-1,1]){
      const x=side*41,z=end*24;
      post(x,14,z,1.8,27,side<0?'#ab3537':'#19548a');
      box(x,32,z,6,6,6,linen);
      for(const h of [18,25,32]){
        box(0,h,z,82,.91,.91,h===25?linen:accent);
        box(x,h,0,.91,.91,48,h===25?linen:accent);
      }
    }
    return;
  }
  if(['library','glasshouse','pavilion'].includes(role)){
    const roof=role==='glasshouse'?glass:role==='library'?accent:'#3476ae';
    box(0,0,0,88,5,44,tar);
    for(const d of [-1,1]){
      box(0,5,d*20,82,22,2,role==='glasshouse'?glass:color);
      for(let x=-37;x<=38;x+=15){
        box(x,15,d*21.2,12,9,1,role==='library'?timber:tar);
        box(x,16,d*21.9,10,6,.5,role==='library'?brass:glass);
      }
      addQuad(mesh,[-46,28,d*23],[46,28,d*23],[46,44,0],[-46,44,0],roof);
      addTriangle(mesh,[d*41,27,-21],[d*41,44,0],[d*41,27,21],tint(roof,.7));
      for(let x=-44;x<=44;x+=11){
        box(x,0,d*22,1.8,29,1.8,tar);
        beam(mesh,[x,28,d*23],[x,44,0],.72,linen);
      }
    }
    if(role==='library')for(let i=-1;i<=1;i++)box(i*8,43,0,6,17-i*3,11,i?color:accent);
    if(role==='pavilion'){
      for(const d of [-1,1])beam(mesh,[0,45,0],[d*18,53,0],1.3,brass);
      post(0,42,0,4,16,tar,1);
    }
    return;
  }
  if(['shuttle','carrier','orbiter'].includes(role)){
    const heavy=role==='carrier';
    for(const d of [-1,1]){
      const wing=heavy?18:32;
      addQuad(mesh,[-42,15,d*wing],[14,15,d*11],[3,15,0],[-24,15,0],color);
      addTriangle(mesh,[-39,15,d*wing],[-19,15,d*wing*.61],[-42,28,d*wing],accent);
      box(-25,11,d*wing*.7,39,9,9,tar);box(-45,12,d*wing*.7,1,6,7,glass);
      if(heavy)for(let k=-2;k<=2;k++)box(9*k,1,d*11,8,13,9,k%2?color:tint(color,.73));
    }
    addSphere(mesh,5,16,0,44,9,12,color,10,6);
    addSphere(mesh,23,22,0,12,6,9,glass,9,5);
    if(role==='orbiter')for(const d of [-1,1]){
      beam(mesh,[-7,22,0],[-26,37,d*9],1.6,brass);
      box(-26,35,d*15,23,3,14,tar);box(-26,38,d*15,19,1,13,accent);
    }
    return;
  }
  if(['airship','leviathan'].includes(role)){
    const gas=role==='airship';
    addSphere(mesh,0,39,0,49,17,17,gas?color:tar,14,7);
    for(const d of [-1,1]){
      addTriangle(mesh,[-27,37,0],[-47,52,d*21],[-50,35,d*19],accent);
      for(let i=-2;i<=2;i++){
        const x=i*12;
        beam(mesh,[x,9,d*5],[x*1.35,40,d*(17.4-i*i*1.2)],.45,brass);
        if(!gas)box(x,31,d*15,7,8,3,i%2?accent:tint(color,.62));
      }
      box(0,3,d*7,53,7,3,timber);
      for(let i=-5;i<=5;i++)box(4.5*i,6,d*8.6,2.4,2.6,.6,linen);
      post(-23,3,d*9,2,11,tar);post(-23,14,d*9,2.65,5,brass);
    }
    addTaperedBlock(mesh,0,0,0,44,6,11,1.28,color);
    if(!gas)for(let i=-3;i<=3;i++)post(i*8,50,0,2,12-Math.abs(i)*2,brass,.3);
    return;
  }

  if(['shipyard','pier','skiff'].includes(role)){
    for(let i=-3;i<=3;i++){
      const x=i*12;
      box(x,9,0,11.6,3,42,i%2?timber:color);
      for(const d of [-1,1])post(x,0,d*20,1.8,16,tar);
    }
    if(role==='shipyard'){
      post(-26,10,0,3,43,tar);
      beam(mesh,[-27,31,0],[19,58,0],1.95,accent);
      beam(mesh,[-26,52,0],[19,58,0],.54,brass);
      beam(mesh,[19,58,0],[19,36,0],.5,tar);
      box(19,31,0,6,6,5,brass);
    }
    if(role==='pier'){
      for(const x of [-23,21]){
        post(x,10,0,1,31,tar);
        addCylinder(mesh,x,32,0,11,5,accent,8,1);
      }
      return;
    }
  }

  const wreck=role==='wreck',solar=role==='solar',rig=role==='tall'||role==='brig',power=['speedboat','launch','research'].includes(role);
  const min=mesh.positions.length/3,skin=power?'#dac9a6':solar?brass:wreck?'#493e42':color;
  // A curved keel and flared, stepped planks. The deck follows the real sheer.
  const stations=[[-44,9,5],[-31,14,2],[-16,16,0],[6,16,0],[30,11,2],[46,.35,solar?20:8]];
  const hull=(k,side,row)=>{
    const [x,width,rise]=stations[k];
    return [x*(.79+.21*row),rise+row*18,width*(.49+row*.51)*side];
  };
  for(let k=1;k<stations.length;k++){
    for(const d of [-1,1]){
      const rings=[0,.38,.48,.76,.83,1];
      for(let j=1;j<rings.length;j++){
        const a=rings[j-1],b=rings[j];
        const pts=[hull(k-1,d,a),hull(k-1,d,b),hull(k,d,b),hull(k,d,a)];
        if(!(wreck&&k===4&&j>=3))addQuad(mesh,...(d===-1?pts:pts.reverse()),[tar,brass,skin,accent,tint(skin,.7)][j-1]);
      }
      beam(mesh,hull(k-1,d,1),hull(k,d,1),.59,solar?linen:brass);
    }
    addQuad(mesh,hull(k-1,-1,1),hull(k-1,1,1),hull(k,1,1),hull(k,-1,1),tint(timber,1.41));
  }
  addQuad(mesh,hull(0,-1,0),hull(0,1,0),hull(0,1,1),hull(0,-1,1),skin);
  for(const d of [-1,1]){
    for(let j=-2;j<2;j++)box(j*7,9,d*14.15,3.8,3.6,.62,tar);
    if(solar||role==='ferryman'){
      for(let i=-2;i<=2;i++)beam(mesh,[i*8,19,-d*2],[i*8+9,4,d*25],.6,brass);
    }
  }
  if(rig||wreck||solar){
    const stays=role==='tall'?[[-29,78],[-4,99],[22,88]]:[[-14,86],[15,77]];
    beam(mesh,[26,18,0],[53,34,0],.72,timber);
    for(const [x,top] of stays){
      if(wreck){
        beam(mesh,[x,17,0],[x-19,top*.51,7],1.2,timber);
        beam(mesh,[x-13,top*.44,-11],[x-16,top*.4,18],1.1,timber);
        addTriangle(mesh,[x-13,top*.44,-11],[x-16,top*.4,18],[x-3,23,11],'#b09772');
        continue;
      }
      if(solar){
        post(x,18,0,1.3,25,brass);
        continue;
      }
      mast(x,top);
      for(const d of [-1,1])beam(mesh,[x,top-5,0],[x+d*8,18,d*11],.34,tar);
      post(x,top-15,0,3.8,2,brass,4.7);
      // Each yard supports a curved sail with a coloured seam and lower reef.
      for(let j=0;j<3;j++){
        const w=17-j*3,y=34+j*(top-40)/3,h=(top-41)/3-1;
        const cloth=(u,t)=>[x+1+Math.sin(t*Math.PI)*4+u*5,y+h*t-u*u*2,u*w*(1-t*.23)];
        beam(mesh,cloth(-1,1),cloth(1,1),.7,timber);
        const bands=[0,.12,.58,1];
        for(let band=1;band<bands.length;band++)for(let col=-2;col<2;col++){
          const a=col/2,b=(col+1)/2,high=bands[band],low=bands[band-1];
          addQuad(mesh,cloth(a,low),cloth(a,high),cloth(b,high),cloth(b,low),
            band===1?accent:tint(linen,.86+.13*((col+2)%2)+.04*j));
        }
      }
    }
    if(!wreck&&!solar){
      addTriangle(mesh,[24,76,0],[49,34,0],[27,38,5],linen);
      beam(mesh,[53,34,0],[22,81,0],.53,tar);
    }
    if(solar){
      box(0,42,0,36,3.7,22,brass);
      addSphere(mesh,0,57,0,14,14,3,'#ffb438',12,6);
      for(const side of [-1,1]){
        beam(mesh,[14*side,46,0],[37*side,53,0],1.1,accent);
        addTriangle(mesh,[12*side,46,0],[35*side,52,0],[14*side,39,0],linen);
      }
    }
    if(role==='tall'){
      box(-32,21,0,18,11,21,timber);
      for(const d of [-1,1])for(let j=0;j<4;j++)box(-39+4*j,25,d*10.7,2.4,4,.85,'#ffe9ae');
      box(-32,32,0,20,2,24,brass);
    }
  }else if(power||role==='liner'||role==='ferry'){
    const tall=role==='liner',levels=tall?3:1;
    for(let i=0;i<levels;i++){
      const len=(power?35:63)-i*8,y=18+i*9;
      box(-7,y,0,len,9,21,'#e1ebdf');
      for(const d of [-1,1])for(let j=1;j<len/6;j++){
        box(-7-len/2+6*j,y+3,d*10.6,4.1,4,.6,j%3?tar:glass);
      }
      box(-7,y+9,0,len+1,1,24,accent);
    }
    if(tall)for(let i=-1;i<=1;i++){
      post(-9+i*16,46,0,5,16,accent);post(-9+i*16,62,0,5.3,4,tar);
    }
    if(role==='research'||role==='ferry'){
      mast(-19,57);
      if(role==='research')addSphere(mesh,-19,52,0,6,6,6,glass,9,5);
      else{
        for(const x of [-27,11])for(const d of [-1,1])box(x,28,d*5,1.65,10,1.65,tar);
        box(-8,37,0,48,2,14,linen);box(-5,39,0,41,2,11,color);
      }
    }
    if(role==='launch')box(-6,29,0,6,5,6,'#fa5345');
  }else if(role==='ferryman'){
    post(-14,18,0,1,30,tar);
    beam(mesh,[-26,46,0],[19,46,0],.9,timber);
    addQuad(mesh,[-23,46,-2],[18,46,2],[11,23,7],[-19,27,5],accent);
  }else if(role==='skiff'||role==='shipyard'){
    // Keep the boat cradled on top of the dock.
    beam(mesh,[-15,18,0],[23,21,14],1,brass);
    for(let i=min*3;i<mesh.positions.length;i+=3){
      mesh.positions[i]*=.64;mesh.positions[i+1]=12+mesh.positions[i+1]*.64;mesh.positions[i+2]*=.64;
    }
    box(0,12,0,39,1.8,13,timber);
  }
}
