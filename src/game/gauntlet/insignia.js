import { clipPin } from './pins.js';

const tau=Math.PI*2;
const records=new Map();
function pin(world,fr,en,sculpt){
  records.set(world,Object.freeze({world,fr,en,sculpt}));
}

pin('Nexus de Convergence','Ancre suturée','Stitched anchor',({loop,line,jewel,arc,facet})=>{
  loop(0,2.1,1,'brass',0,.39);
  line(0,1.31,0,-2.62,.49,'rim');
  line(-1.99,.9,1.99,.9,.28,'brass',.21);
  arc(0,.28,2.95,2.83,0,3.54,5.88,10,.42,'mid');
  for(const s of [-1,1]) {
    facet([[s*3.46,.31],[s*1.77,-.88],[s*3.04,-1.7]],'accent',.31);
    line(s*.64,-.62,s*1.16,-1.96,.14,'wire',.52);
  }
  jewel(0,-.21,.84,1.24,'fire',.66);
});
pin('Thalassa Mnémique','Nautile de mémoire','Memory nautilus',({arc,round,stone,line})=>{
  round(-.29,.21,3.19,'mid',-.09,.68,15);
  for(let i=0;i<11;i++) {
    const t=-.71+i*.465;
    line(-.29+Math.cos(t+.52)*1.66,.21+Math.sin(t+.52)*1.66,
      -.29+Math.cos(t)*3.29,.21+Math.sin(t)*3.29,.15,'brass',.19,.25);
  }
  arc(0,0,2.97,3.01,0,-.95,4.41,14,.187,'bright',.39);
  arc(-.19,.25,1.84,1.93,0,.32,5.2,12,.32,'deep',.36);
  arc(.14,.11,1.19,1.17,0,-2.08,1.99,8,.251,'wire',.39);
  stone(.08,.15,.69,'fire',.65);
  stone(2.35,-1.85,.56,'bright',.42);
});
pin('Méridien Creux','Sablier des arriérés','Arrears glass',({block,line,facet,stone})=>{
  for(const s of [-1,1]){
    block(0,s*2.88,5.26,.77,'brass');
    line(s*2.28,-2.47,s*2.28,2.47,.207,'rim');
    facet([[-1.88,s*2.38],[1.88,s*2.38],[0,-s*.2]],'glass',.12);
  }
  facet([[-1.03,1.55],[1.03,1.55],[0,.12]],'accent',.31);
  facet([[-1.7,-2.35],[1.7,-2.35],[0,-1.35]],'brass',.35);
  for(const y of [-.12,-.64,-1.23])stone(0,y,.19,'fire',.48);
});
pin('Viridienne Ultime','Graine en orbite','Orbiting seed',({facet,line,arc,stone})=>{
  for(const s of [-1,1]){
    facet([[0,-1.42],[s*2.77,-.69],[s*3.6,2.54],[s*.89,1.3]],'gem',.1);
    line(s*.09,-1.18,s*2.92,1.77,.146,'deep',.18);
  }
  facet([[0,-1.15],[-1.13,1.62],[0,3.94],[1.13,1.62]],'rim',.38);
  arc(0,-.37,3.13,1.54,.21,3.12,6.32,9,.21,'brass',.62);
  stone(0,-1.48,1.1,'fire',.77);
  stone(-1.84,-2.51,.49,'wire',.6);
});
pin('Neon Requiem','Clef de Ghostline','Ghostline key',({line,round,block,jewel})=>{
  block(0,0,5.83,4.42,'deep',0,.94);
  for(const s of [-1,1])for(const x of [-2,-.54,.73,2])line(x,s*1.89,x,s*2.87,.21,'brass');
  round(-1.27,.39,1.54,'wire',.26,.28,8);
  round(-1.27,.39,.87,'glass',.41,.2,8);
  line(-.09,.36,3.73,.36,.33,'fire',.42);
  for(const x of [1.73,3.36])line(x,.32,x,-.69,.29,'fire',.44);
  jewel(-1.27,.39,.36,.62,'bright',.54);
});
pin('The Aether Crown','Dirigeable corsaire','Privateer airship',({facet,line,block,arc})=>{
  facet([[-3.73,1.21],[-2.2,2.66],[.68,2.82],[2.99,1.17],[.62,-.13],[-2.45,.02]],'rim',.22,.96);
  facet([[1.16,1.17],[3.62,2.49],[3.47,.08]],'accent',.39);
  for(const x of [-1.77,.31]) {
    arc(x,1.31,.45,1.38,0,1.57,4.71,5,.159,'brass',.34);
    line(x,-.1,x+.35,-1.64,.13,'bright');
  }
  block(-.4,-1.89,3.23,1.28,'deep',.16);
  block(-.72,-1.74,1.53,.39,'wire',.28);
});
pin('Meridian Clockwork','Échappement des heures libres','Free hours escapement',({round,line,stone})=>{
  for(let i=0;i<10;i++) {
    const t=i*tau/10;
    line(2.1*Math.cos(t),2.1*Math.sin(t),3.37*Math.cos(t),3.37*Math.sin(t),.51,'brass');
  }
  round(0,0,2.77,'brass',.25,.78,18);
  round(0,0,2.29,'deep',.36,.41,18);
  line(0,0,.33,1.87,.21,'bright',.43,.09);
  line(0,0,1.43,-.42,.27,'wire',.52,.11);
  stone(0,0,.53,'fire',.63);
});
pin('Iron Tempest','Hélice de reconnaissance','Scout propeller',({loop,round,facet,stone})=>{
  loop(0,0,2.46,'coal',-.22,.48);
  for(let i=0;i<3;i++){
    const a=tau*i/3+.33;
    const points=[[.12,0],[1.68,-.52],[3.72,.47],[3.11,1.42]];
    facet(points.map(([u,v])=>[u*Math.cos(a)-v*Math.sin(a),v*Math.cos(a)+u*Math.sin(a)]),'rim',.34);
  }
  round(0,0,1.14,'deep',.61);
  stone(0,0,.69,'wire',.72);
});
pin('Helios 56','Atome de Tomorrowville','Tomorrowville atom',({arc,stone})=>{
  for(let k=0;k<3;k++){
    const a=k*tau/3-.17;
    arc(0,0,3.54,1.41,a,0,tau,14,.2,k?'rim':'brass',k*.19);
    stone(3.54*Math.cos(a),3.54*Math.sin(a),.48,'fire',k*.24);
  }
  stone(0,0,1.26,'accent',.65);
  stone(-.47,.65,.38,'bright',1.45);
});
pin('Kemet: The Devoured Sun','Scarabée de la barque solaire','Solar barque scarab',({facet,line,stone,round})=>{
  for(const s of [-1,1]){
    for(let i=0;i<3;i++) {
      const h=1.83-i*.98,w=3.92-.47*i;
      facet([[s*.82,h-1.11],[s*w,h+.46],[s*(w-.47),h-1.05],[s*1.17,h-1.78]],i===1?'wire':'brass',i*.11);
    }
    facet([[s*.07,1.02],[s*1.13,.77],[s*1.32,-1.25],[s*.21,-2.36]],'glass',.54);
    line(s*.46,.82,s*1.46,2.51,.198,'brass',.54);
  }
  round(0,2.14,1.08,'accent',.42);
  stone(0,1.18,.61,'fire',.63);
});
pin('Imperium Aeternum','Flamme du forum','Forum flame',({arc,facet,block,stone})=>{
  arc(0,.37,3.11,2.72,0,2.51,6.91,13,.24,'brass');
  for(const s of [-1,1]) {
    facet([[s*1.54,-1.2],[s*2.08,.87],[s*3.13,2.44],[s*2.85,.27]],'rim',.11);
  }
  facet([[-1.21,.06],[.06,3.74],[1.34,.73],[.71,-.54],[-.65,-.69]],'accent',.24);
  facet([[-.59,-.76],[.35,1.53],[.87,-.79]],'core',.34);
  block(0,-1.17,4.22,.84,'deep',.46);
  block(0,-2.17,2,1.34,'brass',.16);
  stone(0,-1.18,.35,'wire',.77);
});
pin('Aegea: War of the Moirai','Métier aux trois destins','Loom of three fates',({block,line,facet,jewel})=>{
  for(const x of [-2.42,2.42])block(x,0,.72,6.34,'brass');
  for(const y of [-2.29,2.29])block(0,y,6.64,.72,'mid',.22);
  for(const x of [-1.23,0,1.23]){
    line(x,-2.21,x,2.13,.17,x?'wire':'brass',.31);
    jewel(x,x*.93,.43,.59,'fire',.48);
  }
  facet([[-3.72,-.74],[2.43,.92],[3.76,.66],[-2.08,-1.39]],'rim',.67);
});
pin('Nine Realms: Last Twilight','Pierre du dernier pont','Last bridge stone',({facet,line,stone})=>{
  facet([[-2.62,-2.35],[-2.06,1.89],[.24,3.87],[2.44,1.82],[2.87,-2.43],[0,-3]],'coal',.24,1.37);
  line(-1.39,-1.99,1.22,1.76,.28,'wire',.35);
  line(-1.51,1.48,1.22,-1.88,.28,'wire',.35);
  line(-1.39,-1.99,-1.51,1.48,.21,'brass',.41);
  line(1.22,-1.88,1.22,1.76,.21,'brass',.41);
  stone(0,-.17,.54,'fire',.63);
});
pin('Tawantinsuyu: The Split Sun','Khipu de la route haute','High road khipu',({round,line,stone})=>{
  round(0,1.78,1.57,'brass',.23,.62,10);
  round(0,1.78,.93,'fire',.36,.36,10);
  line(-3.39,.69,3.39,.69,.397,'rim',.37);
  for(let i=-2;i<=2;i++){
    const x=i*1.23, n=[2,1,3,2,1][i+2];
    line(x,.51,x*.92,-.81-.77*n,.18,i%2?'accent':'brass',.13);
    for(let j=0;j<n;j++)stone(x*.95,-.46-j*.89,.41,j%2?'wire':'mid',.32);
  }
});
pin('Yomi no Kage','Porte aux noms rendus','Gate of returned names',({facet,block,line})=>{
  for(const s of [-1,1]){
    line(s*2.33,-2.62,s*1.89,2.14,.36,'accent');
    line(s*2.39,-3.07,s*2.33,-2.32,.55,'deep');
    facet([[s*3.91,3.35],[0,2.14],[0,1.51],[s*3.31,2.04]],'deep',.36);
  }
  block(0,.52,6.45,.54,'brass',.19);
  facet([[-.84,1.76],[.81,1.57],[.71,-2.32],[-.83,-2.02]],'bright',.43);
  line(-.05,1.16,.06,-1.23,.16,'deep',.61);
  line(-.51,.35,.47,.35,.135,'accent',.63);
});
pin('Mandate of Nine Heavens','Décret corrigé','Corrected decree',({block,line,round,jewel})=>{
  block(0,0,4.14,5.08,'bright',-.06);
  for(const y of [-2.49,2.49])line(-2.87,y,2.87,y,.4,'mid');
  for(const x of [-1.12,-.36,.41])line(x,1.21,x,-.34+x*.52,.144,'deep',.08);
  round(1.13,-1.07,.72,'accent',.15);
  line(.64,-1.32,3.31,2.96,.28,'brass',.46,.38);
  jewel(.51,-1.69,.41,.69,'wire',.53);
});
pin('Mythos Primordia','Carte des premières étoiles','Chart of first stars',({loop,facet,stone})=>{
  loop(0,0,2.48,'brass',-.02,.21);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4, end=i%2?2.75:3.98;
    facet([[Math.sin(a),-Math.cos(a)],[end*Math.cos(a),end*Math.sin(a)],
      [-Math.sin(a),Math.cos(a)]],i%2?'mid':'rim',i%2?.13:.28);
  }
  stone(0,0,1.19,'fire',.57);
});
pin('The Crownless Sea','Brick des sans-couronne','Crownless brig',({line,facet,stone})=>{
  line(-.48,-1.18,-.48,3.72,.218,'brass');
  facet([[-.92,3.29],[-.92,-.33],[-3.29,-.61]],'bright',.17);
  facet([[-.15,3.29],[2.99,.23],[-.15,-.31]],'rim',.24);
  facet([[-3.85,-.95],[3.86,-.59],[2.24,-2.37],[-2.08,-2.37]],'deep',.26);
  for(const x of [-1.23,0,1.23])stone(x,-1.55,.29,'wire',.43);
});
pin('Aetherion: Seven Laws of Magic','Codex des sept lois','Seven laws codex',({facet,line,jewel})=>{
  for(const s of [-1,1]){
    facet([[0,-2.73],[0,1.82],[s*3.42,2.82],[s*3.65,-1.89]],'bright',.09,.75,'deep');
    for(let i=0;i<3;i++)line(s*.74,1.08-i*.91,s*2.81,1.57-i*.91,.15,'mid',.22);
  }
  line(0,-2.57,0,1.83,.24,'brass',.32);
  jewel(0,0,.91,1.29,'fire',.75);
});
pin('Infernum: Nine Pits','Maillon de l’amnistie','Amnesty link',({arc,facet,stone})=>{
  arc(-1.18,-.69,2.24,1.24,.61,.41,tau+.34,12,.46,'brass',-.24);
  arc(1.17,.71,2.27,1.36,.61,.61,tau-.61,10,.5,'coal',.53);
  facet([[.14,1.28],[2.88,3.81],[2.53,1.91]],'accent',.56);
  facet([[2.07,-.29],[3.85,1.26],[1.73,.46]],'rim',.81);
  stone(.08,-.32,.62,'fire',.73);
});
pin('Ilyr Concordat','Conclave des cinq peuples','Conclave of five peoples',({jewel,loop,stone})=>{
  loop(0,0,2.34,'rim',-.36,.37);
  for(let k=0;k<5;k++){
    const a=tau*k/5;
    jewel(2.41*Math.sin(a),2.41*Math.cos(a),.97,1.41,k===0?'accent':'gem',.29);
  }
  stone(0,0,.94,'fire',.57);
});
pin('The Drowned Testament','Feu de Greywake','Greywake light',({facet,block,line,round})=>{
  facet([[-1.85,-2.94],[1.85,-2.94],[.94,1.11],[-.94,1.11]],'rim');
  block(0,1.56,2.28,1.67,'glass',.22);
  round(0,1.53,.73,'core',.52);
  facet([[-1.98,2.35],[0,3.67],[1.98,2.35]],'brass',.32);
  for(const s of [-1,1]){
    line(s*1.29,1.53,s*3.61,1.86,.19,'wire',.29,.34);
    line(s*1.24,.98,s*3.14,.29,.12,'brass',.26,.24);
  }
  for(const y of [-.21,-1.12,-2.11])block(0,y,-.4*y+2.07,.33,'deep',.21);
});
pin('Valedor: The Shattered Crown','Couronne aux sept serments','Crown of seven oaths',({facet,jewel,stone})=>{
  for(const s of [-1,1]){
    facet([[s*.27,-2.16],[s*.76,-.22],[s*3.67,2.25],[s*2.85,-2.16]],'brass',.26);
    facet([[s*.37,-2.19],[s*.75,2.7],[s*2.41,-2.19]],'rim',.38);
    for(const x of [.81,1.66,2.46])stone(s*x,-1.69,.314,'wire',.52);
  }
  jewel(0,2.73,.63,1.1,'fire',.77);
});
pin('Aevum Fracture','Quatre midis de Lume','Four Lume noons',({block,round,line})=>{
  for(let i=0;i<4;i++){
    const x=-2.46+i*1.67,h=[3.78,5.87,4.81,3.21][i];
    block(x,-2.48+h/2,1.55,h,i%2?'mid':'glass',i*.102);
    for(let k=0;k<2;k++)block(x,-1.78+k*.98,.71,.42,'wire',.43);
  }
  round(.52,.63,1.55,'brass',.68);
  round(.52,.63,1.3,'ink',.81);
  line(.52,.63,.52,1.67,.16,'bright',.94);
  line(.52,.63,1.28,.63,.16,'fire',1.04);
});

export function worldPin(world) {
  return records.get(world)||null;
}

export function fitWorldPin(part,arm,world){
  const pin=worldPin(world);
  if(pin)pin.sculpt(clipPin(part,arm));
}
