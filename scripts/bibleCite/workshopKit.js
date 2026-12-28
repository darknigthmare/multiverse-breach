import { craftPrint,spriteNotes } from './craftKit.js';
import { png,sheet } from './sheets.js';
import { watchCrest } from '../../src/game/watch/map.js';
import { paintRoomMap } from '../../src/game/watch/roomMap.js';
import { encodeWorkshop,needsFrontage } from './workshopModel.js';
import { workshopSurvey,workshopVisit } from './workshopData.js';
import { packPatternArchive } from '../bibleCostumes/packPatterns.js';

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
  if(data.artisans){
    const glass=data.artisans;
    lines.push(t('Restauration du vitrail','Window restoration')+' · '+glass.par+' · '+glass.guide,
      t('Aux établis, a, b, c et d désignent les faces I, II, III et IV. E signe au pupitre.',
        'At the benches, a, b, c and d select faces I, II, III and IV. E signs at the console.'),
      t('Fragments posés','Installed pieces')+' · '+glass.state.lit.toString(2).padStart(4,'0'),
      t('Trajet restant','Remaining route')+' · '+(glass.next||'✓'),'');
  }
  if(exhibit<0){
    lines.push(t('La première caméra conserve ton cadrage. La seconde suit le parcours complet avec l’animation « Parcours ».',
      'The first camera preserves your shot. Play “Parcours” with the second camera to follow a complete tour.'),
    t('Les six clips Axe reproduisent un cran, en avant (+) et en arrière (−). Les lettres a, b et c tournent les axes I, II et III. Les majuscules inversent le sens.',
      'The six Axe clips move one notch forward (+) or back (−). Letters a, b and c turn shafts I, II and III. Capital letters reverse them.'),
    machine.solution?t('La séquence « Réglage » rejoint la cible en ','The “Réglage” sequence reaches the target in ')+machine.solution.length+' · '+machine.solution:
      t('Les aiguilles sont déjà en position.','The dials already match.'),
    t('État des trois repères','Dial positions')+' · '+machine.current.join(' / ')+' → '+machine.goal.join(' / '),'');
  }else if(data.artisans?.bench>=0){
    const {bench,measure}=data.artisans;
    lines.push(card.benches[bench].name[k],
      t('etabli.glb garde les quatre faces, le socle et le cadrage. objet.glb reprend la taille réelle du meuble de la salle, au sol, sans la galerie.',
        'etabli.glb keeps all four faces, pedestal and framing. objet.glb has the full workshop size, at ground level, without the gallery.'),
      t('Le clip Geste anime la pièce mobile. Plateau fait tourner le socle. Chacun dure quatre secondes.',
        'Geste runs the moving part. Plateau spins the display. Each clip lasts four seconds.'),
      t('Réduction dans la galerie','Display scale')+' · '+measure.scale,'');
  }else{
    lines.push(t('La vitrine conserve la caméra, le socle et la galerie circulaire. Le fichier objet.glb isole la pièce et place son point le plus bas à Y = 0.',
      'The display keeps the camera, pedestal and rotunda. The file objet.glb isolates the exhibit with its lowest point at Y = 0.'),
    t('Plateau effectue un tour en quatre secondes.','Plateau makes one revolution in four seconds.'),'');
  }
  lines.push(t('Consignes de dessin','Drawing instructions'),
    t('Reprends la vue et le plan comme références. Détache le plancher, les marches, les poteaux, les meubles et les vitres.',
      'Use the view and plan as references. Separate floor, steps, columns, furniture and glazing.'),
    t('Découpe les baies en forme de ','Window profile · ')+windows[card.opening][k]+'.',
    ...card.benches.map(b=>b.name[k]+t(' en case ',' on tile ')+b.tile+
      t(' face à la case ',' facing tile ')+b.at+' · '+b.position.join(' / ')+' m.'),
    t('Distingue les quatre établis « k » des réserves « c » et des plantes « p ».',
      'Keep the four workbenches (k), supplies (c) and plants (p) separate.'),
    data.artisans?.bench>=0?t('Sépare le socle, le corps, la garniture et le mobile. Ne déplace pas le pivot du mobile.',
      'Separate the foot, body, trim and moving part. Keep the pivot of the moving part fixed.'):
    exhibit>=0?t('Sépare le pied de la pièce et le support circulaire. Aligne les vues sur le centre du plateau.',
      'Keep the foot of the exhibit separate from the round base. Align the views on the turntable centre.'):
    t('Garde les axes et leurs aiguilles sur des calques transparents indépendants. Ancre chaque axe sur motion.pivot du JSON. Conserve le sens horaire du cadran.',
      'Keep the shafts and hands on independent transparent layers. Pin each shaft to motion.pivot in the JSON file. Keep the dial clockwise.'),
    t('Chaque éclat du vitrail suit la matrice 9 × 9 du quartier. Les reflets, l’atmosphère et le halo du moteur apparaissent seulement dans la capture.',
      'Each pane follows the district’s 9 × 9 glass matrix. Engine reflections, atmosphere and glow are in the snapshot only.'));
  if(data.frontage)lines.push(t('Les quatre textures de façade sont intégrées. Les canaux de la carte ORM codent l’occlusion, la rugosité et le métal.',
    'Four facade textures are embedded. ORM packs occlusion, roughness and metallic in RGB.'));
  if(data.sprites)lines.push('',t('Planches du meuble','Furniture sheets'),...spriteNotes(data.sprites,lang));
  return lines.join('\n')+'\n';
}

export async function workshopKit(scene,snap,frame,canvas,lang,archive,doc,surfaces,report){
  const entries=[],data=workshopSurvey(scene,snap);
  const {camera,width,height,light}=frame;
  const name=scene.stand?'etabli':data.exhibit===-1?'atelier':'vitrine';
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
  if(scene.stand)data.sprites=await craftPrint(scene.stand,light,doc,entries,report);
  const encoder=new TextEncoder();
  entries.push([name+'.json',encoder.encode(JSON.stringify(data))],['guide.txt',encoder.encode(workshopNotes(data,lang))]);
  return packPatternArchive(entries);
}
