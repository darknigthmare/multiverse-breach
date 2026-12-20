import { workshopFor } from '../../src/game/mosaicWorkshop.js';
import { localErrands } from '../../src/game/mosaicLocalErrands.js';
import { districtScenery } from '../../src/game/mosaicLocalMap.js';
import { getCityAtlas } from '../../src/game/mosaicCityAtlas.js';
import { getCustomCityCore } from '../../src/game/mosaicCustomCores.js';
import { drawMosaicCityLandmark } from '../../src/game/mosaicCityTerrain.js';
import { MOSAIC_PERSON_FOOT_OFFSET } from '../../src/game/mosaicCityRuntime.js';
import { outerArchitecture } from '../../src/game/mosaicOuterArchitecture.js';

// Each description is a production brief. The currently playable painting is
// exported separately, with its own pivot, so an artist can replace one piece.
const silhouettes = {
  beacon:'balise étagée, cage de lumière haute, fût à gradins et capot en surplomb',
  bell:'beffroi ajouré, cloche sombre sous une couverture débordante, poteaux latéraux',
  bridge:'passerelle encadrée de deux piles, garde-corps découpé et culée en retrait',
  chimney:'cheminée épaulée, collerettes d’entretien et bouche supérieure marquée de suie',
  clock:'horloge de quartier, grand cadran clair, deux aiguilles lisibles et corniche dentée',
  crane:'grue de quai, flèche en porte-à-faux et treuil en contrepoids',
  crown:'couronnement à plusieurs pointes, cour centrale sombre et socle cannelé',
  crystal:'prismes verticaux irréguliers, faces translucides et écailles au pied',
  dish:'antenne parabolique orientée vers le ciel, bras oblique et piédestal technique',
  dome:'coupole bombée, nervures convergentes et tambour à fenêtres courtes',
  gable:'toiture à deux versants, planche de rive claire et poutres du pignon',
  gate:'porche monumental, lourds jambages, traverse supérieure et consoles visibles',
  glass:'verrière haute, montants très fins, joints sombres et reflets du ciel',
  lighthouse:'phare côtier, lanterne en cage au-dessus de la coursive, base élargie',
  mill:'moulin à quatre ailes, moyeu contrasté, mât de pierre et coiffe pointue',
  pagoda:'pavillon à niveaux, avant-toits successifs relevés et épi de faîtage',
  pillar:'stèle verticale, taille à facettes, gradins creusés par les pas',
  pipes:'faisceau de conduites, coudes, cerclages et soupapes de hauteurs différentes',
  planet:'sphère suspendue dans un cadre à méridiens, arc en oblique et support gradué',
  sails:'mâts et voiles triangulaires gonflées, cordages visibles au bord des vergues',
  spire:'flèche élancée, nervures épaisses à la base et sommet effilé',
  spring:'source surélevée, rigole en pente, margelles humides et filet d’eau',
  temple:'portique à colonnade, fronton sculpté, gradins clairs et cour intérieure sombre',
  tower:'tour à fenêtres superposées, décrochements verticaux et sommet asymétrique',
  tree:'arbre ancien en plusieurs masses, branches basses, racines sur un socle de mousse',
  wheel:'grande roue cerclée, rayons robustes, moyeu usé et bâti latéral',
  apron:'aire de service, marques au sol, caisses sanglées et auvent technique',
  archive:'maison des archives, grandes étagères en retrait et trame régulière des casiers',
  arena:'enceinte incurvée, gradins concentriques, portique d’accès et sol de la piste',
  bunker:'abri massif, dalles superposées, jours étroits et porte en retrait',
  cafe:'petit café avec comptoir, banquettes de terrasse et pare-soleil rayé',
  cathedral:'nef à arcs hauts, contreforts, baies verticales et rosace lumineuse',
  counter:'comptoir sous un store, rebord usé, étagères et petits objets locaux',
  engine:'atelier ouvert sur une roue motrice, carters et bielles décalées',
  field:'terrain ceint de piquets, planches parallèles et traces de passage',
  flooded:'salle basse envahie d’eau, piliers à demi immergés et reflets interrompus',
  garden:'jardin en terrasses, allées étroites et feuillages de trois valeurs',
  inn:'auberge à étage, lucarnes, balcon couvert et lanterne au seuil',
  keep:'donjon à cour centrale, parapets, contreforts d’angle et entrée sous une voûte',
  lens:'observatoire, grande lentille bordée de laiton, rails de mise au point',
  market:'halle couverte, série d’étals sous des toiles de hauteurs différentes',
  network:'centre de liaison, lignes convergentes et panneaux lumineux sur support ajouré',
  ruin:'structure éventrée, mur en escalier, pierres descellées et lierre',
  screen:'écran sur charpente sombre, rangée de projecteurs et socle discret',
  ship:'navire à quai, étrave découpée, bordage horizontal et haubans',
  smelter:'fonderie ouverte, gueule incandescente, rails de coulée et parois fumées',
  specimen:'galerie de spécimens, vitrines rétroéclairées et montants à attaches fines',
  stairs:'grand escalier avec deux volées, palier médian et rampes latérales',
  station:'gare, marquise striée, piliers répétés et bande contrastée au bord du quai',
  theatre:'scène profonde, rideau latéral, frise de lumières et praticables',
  transit:'pôle de transit, deux quais, passerelle couverte et fléchage géométrique',
  tunnel:'entrée de galerie, cercles en profondeur, voûte nervurée et rails'
};

const leaf = {
  office:'Bureau du Hokage. Rotonde ocre et rouge vermillon, trois anneaux de toiture aux bordures vert-de-gris, fenêtres en ruban, emblème abstrait du feu sur la face principale, petites annexes et passerelle. Dégager l’axe entre l’entrée et la place.',
  ramen:'Échoppe Ichiraku. Comptoir en bois miel, étroit auvent rouge, rideau noren ivoire fendu en cinq pans, bols en céramique, tabourets courts et deux lanternes. Réserver la vapeur à une couche animée indépendante.',
  academy:'Académie de Konoha. Bâtiment scolaire horizontal en enduit crème sous deux grandes toitures de tuiles vertes, fenêtres quadrillées hautes et vestibule central en bois rouge. Laisser lisible la ruelle centrale.',
  bath:'Bains du canal. Façade à ossature de bois, haute cheminée de briques, tuiles bleues satinées et rideau partagé en deux. Prévoir le panache de vapeur séparément.',
  training:'Terrain des genins. Rondins verticaux d’entraînement à écorce claire, cordes de chanvre et bois marqué, sans personnage.',
  pass:'Porte de la palissade. Deux grosses piles, traverses de cèdre et tuiles en lisière. Préparer les états ouvert et fermé sur la même grille.',
  house:'Maison de la Feuille. Volume cylindrique en enduit sable, panneaux de bois, tuiles en gradins, réservoir sur le toit, conduites verticales visibles et petit séchoir en façade.',
  shop:'Étal de la rue du marché. Auvent bas, cloisons coulissantes en bois, paniers et pots de grès en petits groupes.',
  wall:'Palissade de rondins de cèdre liés par deux traverses avec une couverture de faîte en tuiles.'
};
const matter = {
  orbital:'alliage mat, rainures rivetées et guidage cyan',foundry:'acier rougi, brique réfractaire et poussière de suie',
  lab:'céramique froide, vitrage dépoli et joints de protection',metro:'béton coulé, acier peint et verre de rue',
  noir:'bitume mouillé, verre fumé et lumière rasante des vitrines',neon:'verre bleu nuit, tubes colorés et reflets fragmentés',
  harbor:'bois saumâtre, ferrures oxydées et corde torsadée',island:'bois flotté, fibres végétales et pierre crayeuse',
  forest:'écorce moussue, sous-bois sombre et lumière tachetée',garden:'pierre taillée, feuilles lustrées et eau claire',
  ruins:'blocs disjoints, enduit ancien et arêtes fendues',citadel:'grès, ferronnerie noire et couronnement de pierre',
  shrine:'bois patiné, tissu suspendu et petits ornements métalliques',desert:'sable, argile sèche et laiton terni',
  frost:'glace translucide, arêtes givrées et ombres bleu ardoise',volcanic:'basalte stratifié, cendre et lumière des fissures',
  cavern:'schiste humide, concrétions et lueurs minérales',meadow:'planches blondes, herbe haute et touches fleuries',
  village:'bois façonné, enduit ocre et tuiles de terre',dream:'matière opaline, contours en contre-jour et reflets irisés',
  stage:'bois de scène, textile mat et rais de lumière',manor:'boiseries sombres, patine de bronze et vitraux',
  arena:'gradins de pierre, balustrades, marques d’usure et lignes de piste',highland:'roche feuilletée, sapins et brume froide'
};
const $=id=>document.getElementById(id);
function describe(room,prop) {
  const {universe:u}=room, id=prop.id;
  const feature=getCustomCityCore(room)?.sprites?.[id];
  if(feature) return feature;
  const design=outerArchitecture[u];
  if(id==='outer-spire') return silhouettes[design[0]];
  if(id==='outer-hall') return silhouettes[design[1]];
  if(u==='Naruto') return leaf[id] || leaf[id.split('-')[0]];
  if(u==='Halo') return id.startsWith('pier')?'Pylône aux flancs biseautés, deux ailettes métalliques et une fente de lumière turquoise au-dessus du pont.':'Poste de contrôle à volets striés et bordures ambre sur la plateforme de vol.';
  if(u==='Resident Evil') return ({
    'station':'Commissariat. Fronton de pierre grise, trois travées centrales éclairées, grandes baies, portes doubles sous un auvent et marches humides.',
    'shop-west':'Pharmacie. Devanture étroite, store rayé, croix verte et vitrines barrées.',
    'shop-east':'Commerce du boulevard. Néon rouge, rideau de fer et vitrine aux montants obliques.'
  })[id] || (id.startsWith('car')?'Berline immobilisée, carrosserie bicolore, rampe de feux et éclats de verre.':'Îlot commercial de brique, corniches, étages éteints et huisseries humides.');
  return id==='pass'?'Passage des relais. Deux piles, traverse et panneau escamotable à préparer en position ouverte et fermée.':room.place.landmark+' · ouvrage de quartier, silhouette dominante, deux volumes secondaires et soubassement patiné.';
}

// Render the exact actor layer at native scale and trim only empty pixels.
// The world contact point stays fixed even for asymmetrical roofs and shadows.
function isolate(room,prop,calibrated) {
  const stage=document.createElement('canvas');
  stage.width=Math.ceil(prop.w)+380;
  stage.height=Math.ceil(prop.h)+660;
  const x=Math.floor(stage.width/2);
  const y=stage.height-142;
  const c=stage.getContext('2d',{willReadFrequently:true});
  c.translate(x-prop.x,y-prop.y-MOSAIC_PERSON_FOOT_OFFSET-prop.h/2);
  // Gate and workshop variants share one frame, including protruding bolts
  // and shadows. Render the requested state last so only it gets exported.
  let l=stage.width, r=-1, t=stage.height, b=-1;
  const states=prop.kind==='gate' ? [{...prop,opened:!prop.opened},prop]
    : calibrated!==undefined ? [{...prop,calibrated:!calibrated},{...prop,calibrated}] : [prop];
  for(const state of states) {
    c.save();
    c.resetTransform();
    c.clearRect(0,0,stage.width,stage.height);
    c.restore();
    drawMosaicCityLandmark(c,room,state,0,{reducedMotion:true,calibrated:state.calibrated});
    const data=c.getImageData(0,0,stage.width,stage.height).data;
    let visible=false;
    for(let i=3;i<data.length;i+=4) if(data[i]) {
      visible=true;
      const row=Math.floor((i>>2)/stage.width), col=(i>>2)%stage.width;
      if(col<l) l=col;
      if(col>r) r=col;
      if(row<t) t=row;
      if(row>b) b=row;
    }
    if(!visible) return null;
  }
  const sprite=$('sample');
  if(l===0 || t===0 || r===stage.width-1 || b===stage.height-1) throw Error('Cropped sprite '+room.id+' '+prop.id);
  // Some suspended barriers end above their collision footprint.
  // Keep the ground anchor inside the PNG, even if it is transparent.
  l=Math.min(l,x); r=Math.max(r,x);
  t=Math.min(t,y); b=Math.max(b,y);
  sprite.width=r-l+9;
  sprite.height=b-t+9;
  sprite.getContext('2d').drawImage(stage,4-l,4-t);
  return {x:x-l+4,y:y-t+4,w:sprite.width,h:sprite.height};
}

function download(name,url) {
  const a=document.createElement('a');
  a.download=name; a.href=url; a.click();
}
function palette(room) {
  if(!room.concept) return [];
  const {sky,floor,accent}=room.concept.colors;
  return ['Palette de l’illustration du jeu · ciel '+sky.join(' → ')+', sol '+floor+', accent '+accent+'. Réserver l’accent aux repères lisibles de loin.'];
}
function sceneGuide(room,layout,links) {
  const propNames=districtScenery(room,layout);
  const title=room.universe+' · '+room.label;
  const elements=propNames.map(p=>p.id+' · '+describe(room,p)+' — '+p.w+' × '+p.h+' au sol, centre ('+p.x+', '+p.y+')');
  const overview=getCustomCityCore(room)?.brief || (room.universe==='Naruto'
    ? 'Au nord, falaise ocre gravée de quatre sceaux abstraits et ligne de cèdres contre un ciel pâle. Séparer les corniches, deux étages de végétation et la chute d’eau en plans transparents. Au centre, ordonner la rue commerciale autour de la rotonde, de l’Académie et d’Ichiraku. À l’est, canal turquoise traversé de trois ponts aux matériaux différents. Au sud, bambouseraie et étang aux lotus, avec les bancs de carpes sur une couche distincte.'
    : 'Composer la ligne d’horizon en gardant visible le repère « '+room.place.landmark+' ». Réserver le premier plan à la traversée « '+layout.flow.fr+' ». À l’est, faire reconnaître de loin la silhouette du bâtiment haut. Au sud-est, ouvrir le parvis sur le second ouvrage. Varier les matériaux exposés aux intempéries et ceux protégés par les auvents.');
  const location=p=>'('+p.x+', '+p.y+')';
  return [
    title+' · feuille de production du quartier',
    'Reconstituer un lieu original de la Cité-Mosaïque en pixel art à trois quarts. Projection orthographique, nord en haut. '+room.place.mood+' '+overview,
    ...palette(room),
    'Conserver la grille de '+room.worldW+' × '+room.worldH+' et le tracé du plan. Centre de l’Ancre à l’arrivée (820, 760), retour (820, 910). Le contact des pieds se trouve 24 unités sous le centre du personnage. Séparer les surfaces franchissables, les ombres, les volumes, les toits occultants et les effets animés. Densifier les bords sans empiéter sur les passages.',
    'Sol raccordable par tuiles de 64 px. Utiliser les matières suivantes — '+matter[room.place.biome]+'. Respecter les intersections ci-dessous. Garder les bordures franchissables au niveau du sol. Aucune lumière portée sur un sprite voisin.',
    'Points de composition à voir en suivant la promenade\n'+[...layout.sites,...layout.promenades].map(p=>p.fr+' '+location(p)).join('\n'),
    'Panoramas du quartier · garder les trois points accessibles\n'+getCityAtlas(room,{}).views.map(v=>v.title+' '+location(v)+(v.id==='horizon'?' — '+v.note:'')).join('\n'),
    ...(room.original ? ['Carnet des trois étapes · détails à évoquer dans le décor\n'+layout.promenades.map(p=>p.fr+' — '+p.noteFr).join('\n')] : []),
    'Éléments à produire sur fond transparent, chacun dans un PNG distinct. Voir le prompt individuel pour la taille et le point d’appui.\n'+elements.join('\n'),
    'Tracé jouable · largeur en unités et ligne centrale avant décalage des pieds\n'+layout.paths.map(p=>p.id+' · '+p.width+' · '+p.points.map(([x,y])=>'('+x+', '+y+')').join(' → ')).join('\n'),
    'Vérifier en situation à taille native et à demi-échelle, avec et sans animations. Garder les repères identifiables de jour comme à l’ombre. Aucun personnage, texte d’interface ou emblème de marque.',
    'Documentation\n'+links.map(([url,label,note,scope])=>label+' ('+scope+') — '+note+'\n'+url).join('\n')
  ].join('\n\n');
}
function downloadText(name,text) {
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  download(name+'.txt',url);
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
const artRoot='https://github.com/darknigthmare/multiverse-breach/blob/gameplay-continuation/';
export function updateStudio(room,layout,reset) {
  const props=districtScenery(room,layout);
  const source=$('sources');
  const references=room.refs||[];
  const select=$('element');
  const old=select.value;
  select.replaceChildren(...props.map(p=>new Option(describe(room,p).split(/[.,·]/)[0]+' · '+p.id,p.id)));
  if(!reset && props.some(p=>p.id===old)) select.value=old;
  source.replaceChildren();
  const links=[...references,[artRoot+room.file,'Dossier de la Trame',room.place.name+' · '+room.place.landmark,'jeu']];
  if(room.concept) {
    const {file,note}=room.concept;
    links.push([artRoot+file,room.label,note,'illustration du jeu']);
  }
  for(const [url,label,note,scope] of links) {
    const row=document.createElement('li'), a=document.createElement('a');
    a.textContent=label;
    a.href=url;
    a.rel='noopener noreferrer';
    a.target='_blank';
    row.append(a,document.createTextNode(' · '+scope+' — '+note));
    source.append(row);
  }
  $('sourcing').textContent=references.some(ref=>ref[3]==='lieu')?'Lieu documenté · plan original'
    : references.length?'Références de l’univers · lieu à vérifier'
    : room.original?'Univers original · bible du jeu':'Dossier du jeu · référence externe à documenter';
  $('scene').value=sceneGuide(room,layout,links);
  $('sceneBrief').onclick=()=>downloadText(room.id+'-quartier',$('scene').value);
  const stations=workshopFor(room.universe) ? localErrands[room.universe].slice(2) : [];
  const toggle=$('calibrate');
  function paint(active=false) {
    const prop=props.find(p=>p.id===select.value);
    const station=stations.find(([id])=>id===prop.id);
    const calibrated=station ? active : undefined;
    toggle.hidden=!station;
    toggle.setAttribute('aria-pressed',String(Boolean(calibrated)));
    toggle.onclick=()=>paint(!active);
    const pivot=isolate(room,prop,calibrated);
    const name=room.id+'-'+prop.id+(prop.kind==='gate'?(prop.opened?'-open':'-closed'):calibrated?'-calibrated':'');
    const spec=pivot?pivot.w+' × '+pivot.h+' px, pivot ('+pivot.x+', '+pivot.y+') depuis le coin supérieur gauche':'couche absente dans cet état';
    $('metrics').textContent=(station ? (active?'Poste réglé · ':'Poste au repos · ') : '')+spec;
    $('sample').dataset.geometry=JSON.stringify({pivot,base:{x:prop.x,y:prop.y,w:prop.w,h:prop.h},opened:prop.opened,calibrated});
    $('extract').disabled=!pivot;
    $('extract').onclick=()=>download(name+'.png',$('sample').toDataURL());
    $('sample').hidden=!pivot;
    const brief=[
      room.universe+' · '+room.label+' · '+prop.id,
      'Créer un seul sprite de décor indépendant pour une rue jouable de Multiverse Breach. '+describe(room,prop),
      ...(prop.kind==='gate'?[prop.opened?'État ouvert. Conserver les montants et dégager entièrement le passage.':'État fermé. Marquer toute la largeur de la collision entre les montants.']:[]),
      ...(station?['Poste de l’épreuve « '+station[1]+' ». '+(active?'Après validation, reprendre le signal de réussite visible sur le PNG.':'Avant validation, conserver le réglage de départ.')+' Garder les points de fixation et la silhouette dans le même cadre.']:[]),
      'Contexte de la rue « '+layout.flow.fr+' ». '+room.place.mood+' Composer la rue autour du repère '+room.place.landmark+'.',
      'Pour cet univers, privilégier '+matter[room.place.biome]+'. Contraste local du côté supérieur gauche, face sud légèrement plus sombre, arêtes en lumière. Conserver les couleurs identitaires de l’élément présenté.',
      ...palette(room),
      'Vue de trois quarts depuis le sud, nord en haut, projection orthographique, verticales droites. Pixel art à échelle native, aplats nets, contours fins, trois valeurs par matière. Rendre la silhouette reconnaissable à 50 %.',
      'Utiliser la grille de '+spec+'. Emprise au sol de '+prop.w+' × '+prop.h+' unités, centrée sur ('+prop.x+', '+prop.y+'). Garder la base libérée sur quatre pixels de marge transparente. Les débords du toit sont visuels.',
      'Exporter en PNG RGBA. Séparer occlusion, éclairage, vapeur ou pluie dans leurs propres calques. Exclure personnages, interfaces, texte, logo, arrière-plan et autres édifices. Conserver les mêmes dimensions et le même pivot entre états.',
      'Documentation \n'+links.map(([url,label,note,scope])=>label+' ('+scope+') — '+note+'\n'+url).join('\n')
    ].join('\n\n');
    $('brief').value=brief;
    $('savebrief').onclick=()=>downloadText(name,brief);
  }
  select.onchange=()=>paint();
  paint();
}
