import routes from './districtRoutes.json' with {type:'json'};
import { courtDrawing } from './mosaicCourtDrawings.js';
import { getUniverseHubId } from './mosaicHubId.js';
import { originalHorizons } from './originalHorizons.js';

// The 501 other views are elevations of the three houses used in the arcade,
// in the same order. No game state, viewport or translations enter the geometry.
// Each roof has a local aiming point, a visual clue and an illustrated field note.
const roofs={
  a:[0,-43,'Le passage sous l’arche la plus haute','The passage under the tallest arch',
    'Sous le canal, les pierres sont plus claires là où les cordages ont frotté.',
    'The ropes have rubbed the stones pale under the water channel.'],
  b:[0,-29,'Le fanion entre les deux tours carrées','The pennant between two square towers',
    'Les créneaux laissent juste assez de place pour hisser un fanion au-dessus de la porte.',
    'The battlements leave just enough room to hoist a pennant over the gate.'],
  c:[0,-45,'Le cadran aux aiguilles dorées','The dial with golden hands',
    'Le cadran se détache du toit en pointe. Le contrepoids disparaît derrière le balcon.',
    'The dial stands clear of the pointed roof. The counterweight vanishes behind the balcony.'],
  d:[0,-67,'Le fleuron de la coupole','The finial of the dome',
    'Les nervures se rejoignent sous la petite boule de cuivre. Au soleil, elle forme un point blanc.',
    'The ribs meet below a copper ball that catches the sun in a single white dot.'],
  f:[-29,-53,'La bouche de la cheminée de gauche','The lip of the left smokestack',
    'Autour de la cheminée, trois anneaux permettent de grimper jusqu’à la lèvre noircie.',
    'Three bands around the chimney lead up to the blackened lip.'],
  g:[0,-27,'La pousse sous la verrière','The shoot under the glass roof',
    'Deux feuilles touchent déjà le verre. Une trappe au sommet laissera passer la prochaine tige.',
    'Two leaves already touch the glass. A hatch above will let the next stem through.'],
  h:[-22,-34,'Les lamelles à gauche du bloc technique','The louvres on the left of the service block',
    'Derrière les lamelles, l’air passe sous les trois caissons et ressort du côté ombragé.',
    'Behind the louvres, air passes under three cabinets and out on the shaded side.'],
  i:[19,-58,'La balise au sommet des vitres rayées','The beacon above the striped windows',
    'La dernière bande de verre s’interrompt à la verticale de la balise.',
    'The last strip of glass ends directly below the beacon.'],
  j:[0,-66,'Le faîte des trois toits superposés','The apex of three stacked roofs',
    'Les angles relevés rejettent la pluie à l’écart des galeries. Les gouttes tombent en trois rangs.',
    'Upturned corners keep rain off the galleries. The drops fall in three rows.'],
  l:[0,-55,'La lanterne au sommet du phare','The lantern at the top of the lighthouse',
    'Le garde-corps fait le tour de la lanterne. Son ombre barre le bas de la lentille.',
    'The rail circles the lamp, casting its shadow across the foot of the lens.'],
  n:[0,-29,'La plus haute barre du panneau sonore','The tallest bar on the sound board',
    'Les barres sont disposées en éventail. Même de loin, le centre donne la mesure.',
    'The bars fan out from the middle. Even from here, the central bar marks the beat.'],
  o:[41,-57,'Le bout de la lunette inclinée','The end of the tilted telescope',
    'Une bande de métal renforce l’objectif. La coupole s’ouvre sur toute la course du tube.',
    'A metal band braces the lens. The dome opens wide enough to follow the tube.'],
  p:[0,-37,'La pierre claire du fronton triangulaire','The pale stone in the triangular pediment',
    'Le linteau repose sur six colonnes. La pierre du fronton marque le milieu du passage.',
    'Six columns support the lintel. The pale stone marks the middle of the passage.'],
  q:[11,-60,'Le pavillon au-dessus de la voile','The flag above the sail',
    'Au-dessus de la grand-voile, le pavillon indique le vent quand la toile reste dans l’ombre.',
    'High over the mainsail, the flag shows the wind even when the canvas is in shadow.'],
  r:[-31,-36,'Le sommet de la colonne brisée la plus haute','The tip of the tallest broken pillar',
    'L’escalier ne mène plus au portique. Sur la plus haute colonne subsiste un morceau de chapiteau.',
    'The stair no longer reaches the portico. Part of a capital survives on the tallest pillar.'],
  t:[-30,-61,'La pointe de la tourelle de gauche','The tip of the left turret',
    'Les deux pointes ont la même pente. La tour de gauche porte seule une girouette.',
    'The twin spires share a pitch. Only the left tower carries a weather vane.'],
  v:[0,-20,'La lucarne sous le pignon','The attic window under the gable',
    'La lucarne éclaire le grenier entre deux poutres. Les tuiles changent de sens juste au-dessus.',
    'The attic window sits between two beams. The tiles reverse direction just above it.'],
  x:[0,-64,'Le feu au-dessus du tableau de signaux','The light above the signal board',
    'La tige du feu traverse le tableau à son axe. Les câbles suivent les montants extérieurs.',
    'The lamp stem runs down the axis of the board. The wiring follows its outer frame.']
};

// Basin, low sky, reflected light. The other four channels come from the
// street itself so an orbital hangar retains its own material palette.
const spectra={
  metro:['city','#f0a889','#72fff3'],dream:['mist','#e8a9ff','#fff3b5'],
  manor:['spire','#d2a496','#f7a460'],ruins:['peaks','#ffbd82','#ffda7c'],
  neon:['city','#ef88b6','#68faff'],orbital:['expo','#85bbff','#ffd080'],
  shrine:['grove','#ffb18e','#ff9869'],forest:['grove','#bfe991','#ffe281'],
  foundry:['ash','#ff9755','#ff815d'],lab:['expo','#9ce9d8','#fff3a7'],
  frost:['ice','#9ceffc','#ffdd91'],noir:['city','#b1848c','#ffc371'],
  village:['grove','#f8c492','#ffbb71'],citadel:['spire','#ffbf86','#ffe5b6'],
  arena:['expo','#e8a49d','#fbdf83'],harbor:['port','#ffc48e','#ffb564'],
  stage:['city','#ea96d4','#ffe891'],island:['reef','#82dbde','#ffc978'],
  desert:['dune','#ffcb79','#ff9b62'],highland:['peaks','#f2c197','#ffb479'],
  cavern:['mist','#ab8ef0','#76f3da'],volcanic:['ash','#ffa057','#ff652f'],
  garden:['grove','#f0cad0','#e9ff91'],meadow:['peaks','#fbe4a5','#f8d591']
};
function tint(a,b,fraction){
  let value='#';
  for(let i=1;i<7;i+=2){
    const channel=s=>parseInt(s.slice(i,i+2),16);
    value+=Math.round((1-fraction)*channel(a)+fraction*channel(b)).toString(16).padStart(2,'0');
  }
  return value;
}
const catalog=new Map();
export function districtHorizon(world){
  if(typeof world!=='string'||!Object.hasOwn(routes,world))return null;
  if(Object.hasOwn(originalHorizons,world))return originalHorizons[world];
  if(catalog.has(world))return catalog.get(world);
  const [[fr,en],biome,[shade,base,stone,accent],places,way]=routes[world];
  const [basin,fog,fire]=spectra[biome];
  const [,styles]=courtDrawing(world);
  const room=places.map(([name,label,u,v],k)=>{
    const style=styles[k], [dx,dy,clue,tip,noteFr,noteEn]=roofs[style];
    const [a,b]=way[k+1];
    const x=155+277*k+(a+u)%73-36;
    const scale=.86+((a+b+v)%28)*.01;
    // Include the penumbra above the largest finial and all six smoke puffs.
    const rise={f:104,d:110,x:100}[style]||91;
    const y=Math.max(123+(b+v)%36-(k===1?17:0),Math.ceil(rise*scale+5));
    const mark={x:x+Math.round(dx*scale),y:y+Math.round(dy*scale),r:24,
      fr:clue+[' à gauche.',' au centre.',' à droite.'][k],
      en:tip+[' on the left.',' in the middle.',' on the right.'][k]};
    return {k,style,x,y,scale,mark,seed:u+v+a+b,
      note:{fr:name,en:label,noteFr,noteEn}};
  });
  const seed=way.reduce((v,[x,y])=>(Math.imul(v,71)+x+19*y)>>>0,19);
  const sun=[(seed&1?274:549)+seed%59,58+(seed>>3&31),27+seed%18];
  const palette=[tint(shade,'#082055',.26),tint(base,stone,.42),tint(fog,accent,.19),accent,fire,tint(shade,base,.2)];
  const order=['012','210','102','201','021','120'][seed%6].split('').map(k=>room[k]);
  const view={key:getUniverseHubId(world),world,fr,en,basin,biome,palette,sun,focus:[room[1].x,209],
    room,seed,marks:order.map(a=>Object.freeze(a.mark)),notes:order.map(a=>a.note)};
  catalog.set(world,view);
  return view;
}
export function horizonWorlds(){
  return [...Object.keys(originalHorizons),...Object.keys(routes).filter(w=>!Object.hasOwn(originalHorizons,w)).sort()];
}
