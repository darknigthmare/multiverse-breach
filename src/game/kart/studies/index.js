import {districtHorizon} from '../../architecturalHorizons.js';
import {panelBuildings} from '../kartFrontageMesh.js';
import {meshBuilder,mergePlaced} from '../kartMeshPrimitives.js';
import {monumentKit} from '../kartMonumentKit.js';
import {architecture} from './architecture.js';
import {machines} from './machines.js';
import {gardens} from './gardens.js';
import {civic} from './civic.js';
import {stage} from './stage.js';
import {transport} from './transport.js';
import {commons} from './commons.js';
import {optics} from './optics.js';
import {corners} from './corners.js';
import {crafts} from './crafts.js';
import {stalls} from './stalls.js';
import {oddities} from './oddities.js';
import {parlour} from './parlour.js';
import {backyard} from './backyard.js';
import {outings} from './outings.js';
import {plans} from './plans.js';

const library={...architecture,...machines,...gardens,...civic,...transport,...commons,...optics,...corners,...crafts,...stalls,...oddities,...parlour,...backyard,...outings,...stage};
// A named colour is part of the survey, even in a district with another
// dominant hue. Keep the world lighting, the insets and all painted panels.
const finishes={
  'Hôtel écarlate':{deep:'#8b0b27',metal:'#d62520',rim:'#ed5131'},
  'Fort de sable':{deep:'#9a6138',metal:'#e8b771'},
  'Palettes de fret':{deep:'#6c402b',amber:'#ce9955'},
  'Lampadaire rouge':{metal:'#d02e2c',mint:'#ff8771'},
  'Cage blanche':{rim:'#fbffff',amber:'#d0edfa',mint:'#f1eeff',dark:'#a2acb8'},
  'Colonne de lumière bleue':{mint:'#49bbff',metal:'#1964d9',amber:'#81e7ff'},
  'Racines en boules prune et rose à germes phosphorescents sur le bord ouest de la clôture':{
    color:'#a14381',rim:'#f7a4da',mint:'#d3fa5f',metal:'#ec5cb1',dark:'#561f52',
  },
  'Quai bleu':{deep:'#1a4282',metal:'#397fcc'},
  'Cloison jaune':{deep:'#ad7519',metal:'#dfa723',amber:'#ffec50',rim:'#f4cc42'},
  'Contrefort noir':{metal:'#241f30',deep:'#151722'},
  'Contrefort rouge':{metal:'#f44831',deep:'#82271c'},
  'Podium bleu':{deep:'#27469a',metal:'#426adc',rim:'#3ec3ff'},
  'Épave rouge':{color:'#ad3426'},
  'Panneau jaune':{deep:'#eeb930',amber:'#ffdd56',metal:'#d2991a'},
  'Pavillon familial jaune paille':{metal:'#f4d36d',deep:'#b99847'},
  'Gyroscope rouge':{metal:'#cc282e',amber:'#ee4a36'},
  'Façade aux volets bleus':{metal:'#428ae4',deep:'#203e78'},
  'Évier bleu à grande cuve ovale':{deep:'#185ca1',metal:'#5eace8'},
  'Bassin des Feuilles bleues':{metal:'#2f88ba',mint:'#71cfff'},
  'Cyclorama du studio jaune':{mint:'#f7cf4d'},
  'Grue de levage au portique orange':{metal:'#fb731e',amber:'#ffa552'},
  'Rayon des souvenirs bleus':{metal:'#578bda',mint:'#72d0ff'},
  'Camion rouge brun immobilisé en amont':{color:'#902e1b'},
  'Ouverture orange':{mint:'#ff9b32',metal:'#ff6211',deep:'#b3340e'},
  'Ouverture bleue':{mint:'#49ccff',metal:'#2697ff',deep:'#1454ad'},
  'Garage orange':{deep:'#af420f',metal:'#ff7d27',amber:'#ffae55'},
  'Piste de danse bleue':{rim:'#4fa2ff',metal:'#2750c0'},
  'Bosquet des plantes roses':{mint:'#ffacd0',metal:'#ea5699'},
  'Grange rouge':{deep:'#972929',metal:'#ce3a2f'},
  'Réservoir de fluide extraterrestre à col vert ouvert':{mint:'#98e553',metal:'#7ece31',amber:'#b2f462'},
  'Faille expérimentale en spirale vert acide':{mint:'#c8ff41',metal:'#a3ec2c',amber:'#86de1a',deep:'#317625'},
};

export function courseStudy(world,lot){
  if(!world||!lot.label||lot.decorative||!Object.hasOwn(plans,world))return null;
  const labels=plans[world];
  return Object.hasOwn(labels,lot.label)?labels[lot.label]:null;
}

// The sheet uses the dimensions of the surveyed footprint, in hundredths.
// A part is [name, x, base y, z, width, height, depth, optional yaw in degrees].
// Work in the same space as the original monuments. Keep the two vertex
// streams separate to retain the single atlas draw pass, even on mobile.
function fit(part,w,h,d){
  const scales=[w*.01,h*.01,d*.01];
  for(let i=0;i<part.positions.length;i++){
    part.positions[i]*=scales[i%3];
    part.normals[i]/=scales[i%3];
  }
}

export function buildStudy(mesh,world,lot,sheet,plan){
  const plate=districtHorizon(world),faces=meshBuilder();
  for(const [name,x=0,y=0,z=0,w=100,h=100,d=100,yaw=0] of sheet){
    const solid=meshBuilder(),tiles=meshBuilder();
    const kit=monumentKit(solid,tiles,plate,lot);
    if(Object.hasOwn(finishes,lot.label))Object.assign(kit,finishes[lot.label]);
    library[name](kit,solid,plan);
    fit(solid,w,h,d);fit(tiles,w,h,d);
    mergePlaced(mesh,solid,x,y,z,yaw*Math.PI/180);
    mergePlaced(faces,tiles,x,y,z,yaw*Math.PI/180);
  }
  // For a non-building on a signed plot (e.g. a bus replacing a block)
  // set the district frieze on a low curb, clear of the main silhouette.
  if(!faces.positions.length&&panelBuildings.includes(lot.kind)){
    const {wall,deep}=monumentKit(mesh,faces,plate,lot);
    wall(7,0,0,-46,48,7,5,deep,null);
  }
  fit(mesh,lot.width,lot.height,lot.depth);
  fit(faces,lot.width,lot.height,lot.depth);
  return faces;
}
