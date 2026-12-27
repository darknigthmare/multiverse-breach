import {span,streetY,traversePlan} from '../../src/game/mosaicTraverse.js';
import {streetStyles} from '../../src/game/mosaicStreetFronts.js';

// Match the actual construction and the split between moving scenery
// and fixed platform art in mosaicStreetFronts and mosaicTraverseArt.
const elevations={
  a:['Cinq arches de plein cintre sous une frise. Clés dorées, piédroits minces, petits feux au-dessus des baies.',
    'Five round arches beneath a frieze. Gold keystones, slender jambs and tiny lights above the openings.'],
  b:['Deux piles à lanterne. Suspendre le tablier aux deux câbles incurvés. Dessiner les triangles du treillis sous la rive.',
    'Two lamp-topped piers. Hang the deck from two curved cables. Draw a triangular truss beneath the edge.'],
  c:['Trois cheminées effilées de hauteurs différentes. Deux conduites coudées rejoignent une vanne à six rayons.',
    'Three tapered chimneys of uneven height. Two bent pipes run to a six-spoke valve.'],
  d:['Un demi-dôme nervuré sur un portique à quatre colonnes. Deux ailes basses à frise encadrent la baie centrale.',
    'A ribbed half dome on a four-column portico. Two low wings with friezes frame the central opening.'],
  e:['Cinq conifères décalés. Étager les branches en pans sombres et laisser des trouées entre les troncs.',
    'Five staggered conifers. Stack the branches in dark tiers with gaps between the trunks.'],
  f:['Quatre sheds de verrière, deux rangs de huit fenêtres, trois cheminées. Une roue à neuf rayons ferme la baie de droite.',
    'Four sawtooth skylights, two rows of eight windows and three stacks. A nine-spoke wheel covers the right bay.'],
  g:['Cinq houppiers ronds au-dessus de la galerie vitrée. Laisser pendre des tiges entre les fenêtres, avec une seule porte cintrée.',
    'Five round crowns over a glazed gallery. Trail stems between the panes around a single arched door.'],
  h:['Trois maisons mitoyennes à pignons décalés. Montrer les colombages obliques et une petite fenêtre sous chaque faîte.',
    'Three joined houses with uneven gables. Show diagonal timber braces and a small window below each ridge.'],
  i:['Sept lames de glace superposées. Tailler une arête bleu pâle sur chaque face et garder des ombres profondes dans les fissures.',
    'Seven overlapping ice blades. Cut a pale blue edge on each face and leave deep shadows in the cracks.'],
  j:['Trois toits aux angles relevés, de plus en plus courts. Deux lanternes à hauteur des poteaux et une lumière au faîte.',
    'Three tiers of upturned eaves, each narrower than the last. Two post lanterns and a light on the ridge.'],
  k:['Deux tours encadrent une grande porte cintrée. Sept dents de herse suivent la voûte, avec un chemin de ronde en haut.',
    'Twin towers frame a broad arched gate. Seven portcullis teeth follow the vault under a wall walk.'],
  l:['Tour conique striée de trois bandes obliques. Détacher la lanterne et ses garde-corps. Un gréement de chaque côté.',
    'A tapered tower with three diagonal stripes. Separate the lantern and its railings. Rigging on either side.'],
  m:['Deux ailes à fenêtre haute flanquent un fronton triangulaire. Rosace à six rayons, quatre colonnes et deux petites lampes.',
    'Two tall-windowed wings flank a triangular pediment. A six-spoke rose, four columns and two small lamps.'],
  n:['Trois corps en escalier, vitres quadrillées et panneaux verticaux. Sur chaque panneau, trois signes abstraits éclairés.',
    'Three stepped buildings, gridded windows and upright panels. Three illuminated abstract marks on each panel.'],
  o:['Grande baie sous une coupole radar inclinée sur pivot. Trois entretoises relient la parabole au voyant du capteur.',
    'Broad bay beneath a tilted dish on a pivot. Three struts connect the dish to the sensor light.'],
  p:['Cinq conduites à retour vertical décalé, à section épaisse. Cercler les montants de brides et éclairer les coudes.',
    'Five thick pipes with staggered vertical returns. Band the uprights with flanges and highlight the elbows.'],
  q:['Coque sombre à proue haute, liseré de laiton. Trois mâts, voiles triangulaires et fanions symétriques dans le vent.',
    'Dark hull with a raised prow and brass trim. Three masts, triangular sails and pennants in the wind.'],
  r:['Sept fûts cannelés. Conserver les trois supports de gauche à pleine hauteur, montrer les fractures des suivants.',
    'Seven fluted shafts. Keep the left three full height and expose fractures on the next ones.'],
  s:['Deux tours en treillis soutiennent une traverse de six projecteurs. Croiser leurs faisceaux au-dessus des deux enceintes.',
    'Two truss towers carry a bar of six lamps. Cross their beams between the two speaker cabinets.'],
  t:['Une tour haute entre deux volumes à ressauts. Colonnes de métal sur la trame des baies, cadran rond et antenne en pointe.',
    'A high tower between two stepped volumes. Metal mullions cross the window grid under a round dial and pointed aerial.'],
  u:['Parois abruptes aux bords sombres. Vingt pointes au plafond au-dessus de sept aiguilles rocheuses facettées.',
    'Steep, dark-edged walls. Twenty ceiling spikes over seven faceted spires of rock.'],
  v:['Sept prismes de hauteurs inégales. Scinder chaque pointe en trois faces et concentrer la lumière sur leurs arêtes.',
    'Seven prisms of uneven height. Cut each tip into three faces and concentrate light on the edges.'],
  w:['Un moulin à quatre ailes ajourées sous un large pignon. Tracer les lattes des ailes et deux rangs de trois fenêtres.',
    'A mill with four open sails and a broad gable. Show the sail slats and two rows of three windows.'],
  x:['Un grand cintre sous une ferme métallique à cinq triangles. Deux portes à panneaux, palan suspendu à droite.',
    'A wide arched opening below a five-triangle steel truss. Two panel doors and a hoist hung on the right.'],
  y:['Cinq palmiers inclinés en alternance. Huit palmes en éventail par sommet, avec une nervure claire par feuille.',
    'Five palms with alternating leans. Fan eight fronds around each crown and mark the pale rib of each leaf.'],
  z:['Sept dunes à pans larges. Garder une face dans l’ombre et cinq petites strates près du versant éclairé.',
    'Seven broad dunes. Keep one face in shade with five small strata beside the lit slope.']
};

export function streetPlate(world){
  const east=traversePlan(world),west=traversePlan(world,true);
  return east.blocks.map(block=>{
    const i=block.i,back=west.blocks[i];
    return {i,kind:block.kind,at:block.at,y:block.y,half:block.half,rail:block.rail,
      left:streetY(east,span*i),right:streetY(east,span*(i+1)),
      east:block.address,west:back.address};
  });
}
export function frontageBrief(lane,sector,lang,west){
  const {kind,i,at,y,half,rail,left,right}=sector;
  const n=lang==='en'?1:0;
  const t=(fr,en)=>n?en:fr;
  const place=lane.title[n],marker=sector[west?'west':'east'];
  const colours=lane.palette.slice(0,4).join(' · ');
  const name=streetStyles[kind][n];
  const gate=i%2?333:96;
  return [
    [place,west?t('Retour','Return'):t('Aller','Outbound'),(i+1)+'/9',name].join(' · '),
    t('Scène de la rue. ','Street scene. ')+lane.incident[n],
    t('Dessiner un décor original de profil sur deux calques de 432 × 540 px à fond transparent. Pas de perspective, de personnage ni de texte.',
      'Draw original side-view scenery on two transparent 432 × 540 px layers. No perspective, characters or lettering.'),
    t('Premier calque, façade. ','First layer, façade. ')+elevations[kind][n]+' '+colours+'.',
    marker<0?t('Omettre le vitrail.','Leave out the stained glass.'):
      t('Reprendre le vitrail de la fiche du quartier sur une enseigne centrée à x = ','Use the district sheet’s stained glass on a sign centred at x = ')+gate+'.',
    t('Second calque, sol et balcon. Depuis le coin supérieur gauche, faire passer le sol par ',
      'Second layer, ground and balcony. From the top left, run the ground through ')+
      '(0, '+left+'), (96, '+y+'), (336, '+y+'), (432, '+right+').',
    t('Placer le balcon à y = ','Place the balcony at y = ')+rail+', x = '+(216-half)+'…'+(216+half)+'. '+
      (marker<0?t('Garder le garde-corps discret.','Keep the railing subdued.'):
        t('Réserver la bande claire de x = 184 à 248 pour le pli ','Keep the pale stripe from x = 184 to 248 for letter ')+(marker+1)+'.'),
    t('Assemblage dans la rue, milieu du palier ','Street alignment, centre of the landing ')+
      '('+at+', '+y+').'
  ].join('\n');
}
