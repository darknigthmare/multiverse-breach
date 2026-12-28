import { registerPlan,glassPlate } from './registerArt.js';

const modes=['hall','floor','lane','walk','kart'];
const panes=['all','lead','panes','light'];
const legend=[
  'Multiverse Breach  /  Les quartiers de la Cité-Mosaïque',
  '',
  'Cherche le nom du quartier ou du vitrail dans index.csv. Le numéro en début',
  'de ligne correspond au préfixe du fichier. Ouvre le SVG dans un navigateur',
  'ou un logiciel de dessin vectoriel. Garde son viewBox lors du découpage.',
  '',
  'Use index.csv to match a district or stained glass name to its file prefix.',
  'Open the SVG in your browser or vector editor. Keep the original viewBox.',
  ''
];
const manual=[
  'hall   Atrium au tour 0 sur un cycle de six tours. X marque le vitrail.',
  'floor  Étage des ateliers. H marque le retour et les lettres les comptoirs.',
  'lane   Navette après les votes. Le trait suit un des services les plus courts.',
  'walk   La ronde des vigies. Les points blancs marquent les accès aux pupitres.',
  'kart   Le tour du courrier. Ambre à gauche, menthe au centre, bleu à droite.',
  '',
  'hall   Atrium on the first turn of a six-turn cycle. X marks the window.',
  'floor  Workshop floor. H marks the stairs. Letters mark the counters.',
  'lane   Shuttle after both votes. The line shows one of the shortest routes.',
  'walk   Watch round. White dots are the landing tiles for each console.',
  'kart   Courier lap. Amber on the left, mint at centre, blue on the right.',
  '',
  '960 × 640. Les plans sont des schémas de jeu. These diagrams show playable layouts.',
  ''
];
const glazing=[
  '450 × 450. Pas de fond. Pas des carreaux de 50 unités. Ancrage au centre [225,225].',
  'all donne le rendu final. Superpose lead (plomb), panes (verre), puis light (reflets).',
  'Le motif source mesure 9 × 9. Dans index.csv, chaque nombre représente une rangée,',
  'le bit 8 à gauche. Le dessin de la Bible enrichit les carreaux avec des facettes.',
  '',
  '450 × 450, transparent. Each cell spans 50 units. Centre anchor [225,225].',
  'Stack lead, panes and light, in that order, to recover all. The original 9 × 9 mask',
  'uses bit 8 for the leftmost pane of each row in index.csv. The plates add facets.',
  ''
];
function column(value){
  const s=String(value);
  return '"'+(/^[=+@\-\s]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
}

export function* registerSheets(rows,type){
  if(type!=='maps'&&type!=='glass')throw Error('Use maps or glass');
  const sheets=type==='maps'?modes:panes;
  const encoder=new TextEncoder();
  const csv=[['Fichiers','Quartier','Vitrail','Grille','Identifiant'].map(column).join(';')];
  for(const [i,row] of rows.entries()){
    const name=String(i+1).padStart(3,'0')+'-'+row.course.id.slice(5,-9);
    csv.push([name,row.name,row.motif,row.glass.join(' '),row.id].map(column).join(';'));
    for(const layer of sheets){
      const vector=type==='maps'?registerPlan(row,layer):glassPlate(row,layer);
      yield [name+'-'+layer+'.svg',encoder.encode(vector+'\n')];
    }
  }
  yield ['index.csv',encoder.encode('\ufeff'+csv.join('\r\n')+'\r\n')];
  yield ['LIRE.txt',encoder.encode([...legend,...(type==='maps'?manual:glazing)].join('\n'))];
}
