import { png,sheet } from './sheets.js';
import { watchCrest } from '../../src/game/watch/map.js';
import { paintRoomMap } from '../../src/game/watch/roomMap.js';
import { encodeWorkshop,needsFrontage } from './workshopModel.js';
import { workshopSurvey,workshopVisit } from './workshopData.js';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';

const stock={
  urn:['amphores tournées','turned amphorae'],lens:['lentilles montées','mounted lenses'],
  seed:['plants en pot','potted shoots'],clock:['pendules','clocks'],loom:['métiers à tisser','looms'],
  folio:['livres reliés','bound volumes'],vault:['coffres','strongboxes'],
  orrery:['planétaires','orreries'],radio:['postes de radio','radio sets'],stove:['poêles en fonte','iron stoves'],
  drafting:['tables à dessin','drafting tables'],rack:['râteliers à outils','tool racks'],
  aquarium:['aquariums','aquaria'],chimes:['carillons tubulaires','tube chimes'],
  pump:['pompes à deux cylindres','twin-cylinder pumps'],basket:['paniers de fruits','fruit baskets']
};
const windows={
  arch:['arcade','arch'],screen:['claustra','lattice'],steps:['gradins','steps'],port:['hublot','porthole'],
  lancet:['lancette','lancet'],radius:['rosace','rose'],truss:['ferme','truss'],leaf:['feuille','leaf'],
  diamond:['losange','diamond'],horseshoe:['fer à cheval','horseshoe'],blinds:['persienne','louvres'],
  moon:['lune','moon'],keyhole:['trou de serrure','keyhole'],comb:['peigne','comb'],
  gable:['pignon','gable'],wave:['vague','wave']
};

export function workshopNotes(data,lang){
  const k=lang==='fr'?0:1,t=(a,b)=>k?b:a;
  const {world,entry,machine,exhibit,tour,card,grid}=data;
  const lines=[
    world+' · '+entry.name[k],machine.name[k]+' · '+machine.note[k],'',
    t('Le nord est en haut du plan. X pointe vers l’est, Y vers le haut et Z vers le sud.',
      'North is up on the plan. X points east, Y up, Z south.'),
    t('Le plan comporte 11 × 11 cases de 1,4 m. Un palier monte de 34 cm en deux marches.',
      'The plan spans 11 × 11 squares of 1.4 m. A landing rises 34 cm in two steps.'),
    t('Le premier indice vaut zéro, en haut à gauche. Compte de gauche à droite. Les voisins suivent l’ordre nord, est, sud, ouest. −1 indique un obstacle.',
      'Index zero is at the top left. Count from left to right. Neighbours are listed north, east, south, west. −1 means blocked.'),
    '',...grid.diagram,'',
    t('Visite depuis le losange bleu','From the blue diamond')+' · '+tour.par+' · '+tour.guide,
    t('U nord, R est, D sud, L ouest, E examiner ou signer.','U north, R east, D south, L west, E inspect or sign in.'),
    t('Chemin restant','Remaining route')+' · '+(tour.next||'✓'),''
  ];
  for(const d of data.displays)lines.push(d.label[k]+' · '+d.title[k]+' · '+d.position.join(' / ')+' m',d.note[k],'');
  if(exhibit<0){
    lines.push(t('La première caméra conserve ton cadrage. La seconde suit le parcours complet avec l’animation « Parcours ».',
      'The first camera preserves your shot. Play “Parcours” with the second camera to follow a complete tour.'),
    t('Les six clips Axe reproduisent un cran, en avant (+) et en arrière (−). Les lettres a, b et c tournent les axes I, II et III. Les majuscules inversent le sens.',
      'The six Axe clips move one notch forward (+) or back (−). Letters a, b and c turn shafts I, II and III. Capital letters reverse them.'),
    machine.solution?t('La séquence « Réglage » rejoint la cible en ','The “Réglage” sequence reaches the target in ')+machine.solution.length+' · '+machine.solution:
      t('Les aiguilles sont déjà en position.','The dials already match.'),
    t('État des trois repères','Dial positions')+' · '+machine.current.join(' / ')+' → '+machine.goal.join(' / '),'');
  }else{
    lines.push(t('La vitrine conserve la caméra, le socle et la galerie circulaire. Le fichier objet.glb isole la pièce et place son point le plus bas à Y = 0.',
      'The display keeps the camera, pedestal and rotunda. The file objet.glb isolates the exhibit with its lowest point at Y = 0.'),
    t('Plateau effectue un tour en quatre secondes.','Plateau makes one revolution in four seconds.'),'');
  }
  lines.push(t('Consignes de dessin','Drawing instructions'),
    t('Reprends la vue et le plan comme références. Détache le plancher, les marches, les poteaux, les meubles et les vitres.',
      'Use the view and plan as references. Separate floor, steps, columns, furniture and glazing.'),
    t('Découpe les baies en forme de ','Use this window profile · ')+windows[card.opening][k]+t('. Garde les ','. Keep the ')+stock[card.stock][k]+
      t(' sur les étagères aux cases ',' on the shelves at tiles ')+card.cabinets.join(', ')+'.',
    exhibit>=0?t('Sépare le pied de la pièce et le support circulaire. Aligne les vues sur le centre du plateau.',
      'Keep the foot of the exhibit separate from the round base. Align the views on the turntable centre.'):
    t('Garde les axes et leurs aiguilles sur des calques transparents indépendants. Ancre chaque axe sur motion.pivot du JSON. Conserve le sens horaire du cadran.',
      'Keep the shafts and hands on independent transparent layers. Pin each shaft to motion.pivot in the JSON file. Keep the dial clockwise.'),
    t('Chaque éclat du vitrail suit la matrice 9 × 9 du quartier. Les reflets, l’atmosphère et le halo du moteur apparaissent seulement dans la capture.',
      'Each pane follows the district’s 9 × 9 glass matrix. Engine reflections, atmosphere and glow are in the snapshot only.'));
  if(data.frontage)lines.push(t('Les quatre textures de façade sont intégrées. Les canaux de la carte ORM codent l’occlusion, la rugosité et le métal.',
    'Four facade textures are embedded. ORM packs occlusion, roughness and metallic in RGB.'));
  return lines.join('\n')+'\n';
}

export async function workshopKit(scene,snap,frame,canvas,lang,archive,doc,surfaces){
  const entries=[],data=workshopSurvey(scene,snap);
  const {camera,width,height,light}=frame;
  const name=data.exhibit===-1?'atelier':'vitrine';
  data.frame={camera,width,height,hour:light.hour};
  data.frontage=needsFrontage(scene.models);
  // Snapshot before yielding to the browser. The caller has stopped the clock.
  if(archive)entries.push(['vue.png',await png(canvas)]);
  const maps=data.frontage?await surfaces(scene.track,doc,archive?entries:null):null;
  const glb=encodeWorkshop(scene,maps,frame,data);
  if(!archive)return new Blob([glb],{type:'model/gltf-binary'});
  const map=sheet(doc,1056,1056),crest=sheet(doc,520,520);
  paintRoomMap(map.getContext('2d'),scene.room,workshopVisit(data));
  watchCrest(crest.getContext('2d'),scene.plan.world);
  entries.push([name+'.glb',glb],['plan.png',await png(map)],['vitrail.png',await png(crest)]);
  if(data.exhibit!==-1)entries.push(['objet.glb',encodeWorkshop(scene,maps,frame,data,true)]);
  const encoder=new TextEncoder();
  entries.push([name+'.json',encoder.encode(JSON.stringify(data))],['guide.txt',encoder.encode(workshopNotes(data,lang))]);
  return packPatternArchive(entries);
}
