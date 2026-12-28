import { craftBrief } from './craftBrief.js';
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
const lanternGuide=[
  'Ouvre le dossier en cherchant un quartier dans index.csv.',
  'depart.svg montre la flamme ambre. retour.svg retrace la tournée complète.',
  'Dans chaque SVG, garde les groupes degres, passages, trace, leviers, vigies et lanterne séparés.',
  'journal.json reprend les commandes de démonstration et les angles des trois aiguilles.',
  'U, R, D et L avancent vers le nord, l’est, le sud et l’ouest. E agit sur place.',
  'a, b et c tournent les molettes 1, 2 et 3. Les majuscules inversent le sens.',
  'Les positions sont les indices de la grille de 45 colonnes, avec la case zéro au nord-ouest.',
  '',
  'Find a district in index.csv. depart.svg starts with amber light.',
  'retour.svg shows the complete journey. Keep the six named layers separate.',
  'journal.json contains demonstration commands and the three dial readings.',
  'U R D L walk north, east, south and west. E interacts at the current position.',
  'a b c turn dials 1, 2 and 3. Capitals turn them backwards.',
  'Tile numbers start at zero in the north-west corner, with 45 columns.',
  ''
];

function journal(row){
  const w=row.lanterns;
  const cells=w.grid.replace(/_(\d+);/g,(_run,n)=>'.'.repeat(Number(n))).split('');
  for(const [tile,,height,floor] of w.gates)cells[tile]=(1+height+7*(floor-1)).toString(36);
  const values=cells.map(c=>c==='.'?-1:parseInt(c,36)-1);
  const angles=n=>[0,2,4].map(shift=>'NESW'[n>>shift&3]);
  return {
    version:1,district:row.id,world:row.name,title:row.walk.title,start:row.walk.start,
    width:45,height:33,metres:4,rise:.88,tones:['amber','blue'],
    ground:['void','perimeter','street','landing','bridge','plinth'],
    tiles:values.map(n=>1+Math.floor(n/7)),elevation:values.map(n=>n<0?0:n%7),
    switches:w.switches.map((tile,i)=>({tile,key:'ABC'[i]})),
    gates:w.gates.map(([tile,j])=>({tile,station:j+1,phase:w.posts[j].phase})),
    posts:w.posts.map((p,i)=>({
      station:i+1,name:row.walk.posts[i].name,mechanism:row.walk.posts[i].tool,
      phase:p.phase,centre:p.centre,landing:p.at,readings:p.needles.map(angles)
    })),
    steps:w.calls.map(([after,key])=>({after,key})),par:w.walk.length,inputs:w.walk
  };
}

function column(value){
  const s=String(value);
  return '"'+(/^[=+@\-\s]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';
}

const shopGuide=[
  'Ateliers des vigies · 1 588 plans',
  '',
  'Chaque numéro associe un plan SVG et un carnet JSON. Les préfixes à trois',
  'chiffres suivent les mêmes quartiers que les deux autres lots de plans.',
  'Le dernier chiffre désigne le bâtiment dans la rue, de 1 à 4.',
  'Une case mesure 1,4 m. Le nord est en haut. Les numéros partent de zéro,',
  'en haut à gauche, avec 11 colonnes. « + » désigne un palier de 34 cm.',
  'Le champ monument indique la largeur, la hauteur et la profondeur en mètres',
  'du bâtiment au-dessus du socle, dans la rue des vigies.',
  'Les couches dalles, bassins, mobilier, entree, instrument, parcours,',
  'vitrines, visiteur, vitrail et molettes sont indépendantes.',
  'Le trait ambre montre la première étape depuis le losange bleu.',
  'U, R, D, L vont vers le nord, l’est, le sud et l’ouest. E examine ou signe.',
  'Les touches a, b et c tournent les axes I, II et III. Les majuscules inversent le sens.',
  'Les liens des carnets partent du dossier de la Bible. Une visite d’essai',
  'laisse intacts les records et les carnets en cours.',
  '',
  'Watch workshops · 1,588 maps',
  '',
  'Every number pairs one layered SVG and one JSON log. The three-digit',
  'prefix matches the other district sets. The last digit identifies the',
  'original street lot, from 1 to 4. North is up. Count from zero at the',
  'top left with 11 columns and 1.4 m per tile. A + is a 34 cm landing.',
  'The monument field gives the width, height and depth in metres of the',
  'street landmark above its plinth.',
  'The amber path leads from the blue diamond to the first display.',
  'U, R, D, L move north, east, south, west. E studies a case or signs in.',
  'Letters a, b and c turn shafts I, II and III. Capital letters reverse them.',
  'The links in each record start in the guide folder. These trials keep',
  'your current round, tour and personal records safe.',
  ''
];

function* workshopSheets(rows){
  const encoder=new TextEncoder();
  const csv=[['Fichiers','Quartier','Atelier','Machine','Cases','Gestes','Crans','Chemin','Réglage','Identifiant'].map(column).join(';')];
  for(const [i,row] of rows.entries())for(const w of row.rooms){
    const p=row.walk.posts[w.post];
    const name=String(i+1).padStart(3,'0')+'-'+row.course.id.slice(5,-9)+'-'+w.lot;
    const link='vigies.html?world='+encodeURIComponent(row.name)+'&atelier='+w.lot;
    const record={district:row.name,world:row.id,name:p.name,tool:p.tool,lot:w.lot,level:p.level,
      width:11,spacing:1.4,rise:.34,grid:w.grid.match(/.{11}/g),glass:row.glass,palette:row.palette,
      monument:w.monument,window:w.window,stock:w.stock,entry:w.start,tiles:w.cells,stops:w.stops,notes:w.notes,
      visit:{walk:w.walk,par:w.walk.length,calls:w.calls},device:{parts:w.parts,gears:w.gears,
        solution:w.dials,arrows:w.poses.map(n=>[n&3,n>>2&3,n>>4&3]),note:w.note},
      links:{desk:link,plan:link+'&visite=plan',displays:w.stops.map((_,j)=>link+'&vitrine='+(j+1))}};
    csv.push([name,row.name,p.name[0],p.tool[0],w.cells,w.walk.length,w.dials.length,w.walk,w.dials,row.id].map(column).join(';'));
    yield [name+'.svg',encoder.encode(registerPlan(row,'rooms',-1,0,w.lot)+'\n')];
    yield [name+'.json',encoder.encode(JSON.stringify(record)+'\n')];
  }
  yield ['index.csv',encoder.encode('\ufeff'+csv.join('\r\n')+'\r\n')];
  yield ['LIRE.txt',encoder.encode([...legend,...shopGuide].join('\n'))];
}

function* artisanSheets(rows){
  const encoder=new TextEncoder();
  const csv=[['Fichiers','Quartier','Atelier','Gestes','Chemin','Établi 1','Établi 2','Établi 3','Établi 4',
    'Faces par établi','Identifiant'].map(column).join(';')];
  for(const [i,row] of rows.entries())for(const w of row.rooms){
    const p=row.walk.posts[w.post];
    const name=String(i+1).padStart(3,'0')+'-'+row.course.id.slice(5,-9)+'-'+w.lot;
    const link='vigies.html?world='+encodeURIComponent(row.name)+'&atelier='+w.lot+'&artisan=';
    const {walk,benches,calls}=w.artisans;
    const record={district:row.name,world:row.id,name:p.name,tool:p.tool,lot:w.lot,level:p.level,
      width:11,spacing:1.4,rise:.34,grid:w.grid.match(/.{11}/g),glass:row.glass,palette:row.palette,
      entry:w.start,tiles:w.cells,walk,par:walk.length,calls,
      benches:benches.map((b,j)=>({...b,pattern:b.sides[b.face],brief:craftBrief[b.item],
        faces:b.sides.map((_,k)=>link+(j+1)+'&face='+(k+1))})),
      links:{plan:link+'plan',practice:link+'libre',stops:calls.map(([n])=>link+'libre&pas='+n)}};
    csv.push([name,row.name,p.name[0],walk.length,walk,...benches.map(b=>b.name[0]),
      benches.map(b=>b.face+1).join(' · '),row.id].map(column).join(';'));
    yield [name+'.svg',encoder.encode(registerPlan(row,'artisans',-1,0,w.lot)+'\n')];
    yield [name+'.json',encoder.encode(JSON.stringify(record)+'\n')];
  }
  yield ['index.csv',encoder.encode('\ufeff'+csv.join('\r\n')+'\r\n')];
  yield ['LIRE.txt',encoder.encode([...legend,
    'Chaque plan indique le sol, le pupitre, quatre établis et le prochain fragment.',
    'La barre au bord d’un établi indique la case où se placer. Le losange marque le pupitre.',
    'Les cases sont numérotées de 0 à 120, de gauche à droite puis de haut en bas.',
    'URDL signifie nord, est, sud, ouest. Les lettres a, b, c et d posent les faces 1 à 4.',
    'E signe au pupitre. Les couples de calls indiquent le geste et la station, à partir de zéro.',
    'La station 4 désigne le pupitre. Les indices face du JSON commencent à zéro. Les liens et le CSV commencent à 1.',
    'Les neuf entiers de chaque face représentent les lignes de haut en bas. Le bit 8 est à gauche.',
    'Les liens partent de la Bible. Un essai ne modifie aucun record.','',
    'The plan shows the room, console, four benches and the next pane. A short bar marks each approach.',
    'The blue diamond is the console. Tiles run 0 to 120 in reading order. URDL means north, east, south, west.',
    'Letters a through d fit sides 1 to 4. E signs at the console. Calls are zero-based move and bench pairs.',
    'Station 4 is the desk. Face indices start at zero in JSON and one in CSV and links.',
    'Each pane uses nine rows from top to bottom. Bit 8 is the left tile.',
    'Open the links from the field book folder. Practice keeps existing records intact.',''
  ].join('\n'))];
}

function* arenaSheets(rows){
  const encoder=new TextEncoder();
  const csv=[['Fichiers','Quartier','Mission','Lieu','Cercle 1','Cercle 2','Accès 1 (m)','Accès 2 (m)','Accès A (m)','Accès B (m)','Identifiant'].map(column).join(';')];
  for(const [i,row] of rows.entries())for(const [k,m] of row.arena.missions.entries()){
    const name=String(i+1).padStart(3,'0')+'-'+row.course.id.slice(5,-9)+'-'+m.id;
    const search='?world='+encodeURIComponent(row.name)+'&mission='+m.id;
    const play='extinction.html'+search;
    const {title,lamp,limits,circles,lots}=row.arena;
    const record={district:row.name,world:row.id,title,lamp,limits,circles,lots,mission:m,
      links:{plan:'progression.html'+search+'&map=arena',models:lots.map(s=>play+'&lot='+s.camera),
        walks:m.walks.map((_,j)=>play+'&walk='+(j+1))}};
    csv.push([name,row.name,m.title[0],title[0],...circles.map(c=>c.call[0]),
      ...m.walks.map(w=>w.distance.toFixed(2).replace('.',',')),row.id].map(column).join(';'));
    yield [name+'.svg',encoder.encode(registerPlan(row,'arena',-1,k)+'\n')];
    yield [name+'.json',encoder.encode(JSON.stringify(record)+'\n')];
  }
  const guide=[
    'Arènes FPS · 2 100 cartes et 8 400 accès à pied',
    '',
    'Le dessin de gauche situe les caméras R01 à R14 du fichier GLB. Les numéros',
    'suivent la rue depuis le nord. Les formes sont des symboles de lecture.',
    'Le terrain de droite montre les obstacles et les tremplins à l’échelle.',
    'Les groupes quartier, terrain, adresses et legende se séparent dans le SVG.',
    'Le trait blanc conduit au cercle 1. Les quatre trajets au départ sont dans',
    'mission.walks. Ouvre les liens du JSON depuis le dossier de la Bible.',
    '',
    'FPS arenas · 2,100 maps and 8,400 walking routes',
    '',
    'The left diagram locates cameras R01 to R14 in the GLB model, clockwise',
    'from north. Building icons are schematic. On the right, field obstacles',
    'and launch pads are drawn to scale. The white path leads to circle one.',
    'See mission.walks for all four routes. Use JSON links from the guide folder.',
    '',
    'X = est / east · Y = nord / north · mètres / metres',
    'lots.centre = [X, Y, hauteur / elevation]',
    'limits = [min X, max X, min Y, max Y]',
    'mission.walls = [X, Y, largeur / width, profondeur / depth, hauteur / height,',
    '0 barrière / barrier, 1 obstacle, 2 volet / shutter]',
    'mission.pads = [X, Y, largeur / width, profondeur / depth]',''
  ];
  yield ['index.csv',encoder.encode('\ufeff'+csv.join('\r\n')+'\r\n')];
  yield ['LIRE.txt',encoder.encode([...legend,...guide].join('\n'))];
}

export function* registerSheets(rows,type){
  if(type==='arena'){yield* arenaSheets(rows);return;}
  if(type==='artisans'){yield* artisanSheets(rows);return;}
  if(type==='rooms'){yield* workshopSheets(rows);return;}
  if(type!=='maps'&&type!=='glass'&&type!=='lanterns')throw Error('Use maps, glass, lanterns, arena, rooms or artisans');
  const sheets=type==='maps'?modes:panes;
  const encoder=new TextEncoder();
  const lamps=type==='lanterns';
  const header=lamps?['Fichiers','Quartier','Actions','Vigies','Leviers','Passages','Identifiant']:
    ['Fichiers','Quartier','Vitrail','Grille','Identifiant'];
  const csv=[header.map(column).join(';')];
  for(const [i,row] of rows.entries()){
    const name=String(i+1).padStart(3,'0')+'-'+row.course.id.slice(5,-9);
    if(lamps){
      const w=row.lanterns;
      csv.push([name,row.name,w.walk.length,w.posts.length,w.switches.join(' '),w.gates.length,row.id].map(column).join(';'));
      for(const [suffix,step] of [['depart',0],['retour',w.walk.length]]){
        yield [name+'-'+suffix+'.svg',encoder.encode(registerPlan(row,type,-1,step)+'\n')];
      }
      yield [name+'-journal.json',encoder.encode(JSON.stringify(journal(row))+'\n')];
      continue;
    }
    csv.push([name,row.name,row.motif,row.glass.join(' '),row.id].map(column).join(';'));
    for(const layer of sheets){
      const vector=type==='maps'?registerPlan(row,layer):glassPlate(row,layer);
      yield [name+'-'+layer+'.svg',encoder.encode(vector+'\n')];
    }
  }
  yield ['index.csv',encoder.encode('\ufeff'+csv.join('\r\n')+'\r\n')];
  yield ['LIRE.txt',encoder.encode([...legend,...(lamps?lanternGuide:type==='maps'?manual:glazing)].join('\n'))];
}
