// Nine original city routes. Sources and local place names live in
// scripts/bibleCite/references.json. Each row keeps the collision island,
// the sprite key and its production brief together.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, ink, cream, gold, rect, line, poly, oval, glow, at, floor, stone, windowPane } from './mosaicFacadeBrushes.js';

const CAMP='Ash vs Evil Dead', MINE='Day of the Dead', LOOP='From',
  VEIL='Insidious', QUAY='Land of the Dead', FLATS='REC', PUB='Shaun of the Dead',
  PORT='The Walking Dead — Telltale', LAWN='Zombies Ate My Neighbors';

function districtArt(world, palette, route, rings, relays, roads, props, brief) {
  function plan() {
    return {
      flow:run(...STREET_ROUTES[world].slice(3),...rings.map(i=>route[i])),
      sites:relays.map((p,i)=>site(i?'B':'A',...p)),
      paths:[path('crossing',76,...route),...roads.map(row=>path(...row))],
      landmarks:props.map(([id,x,y,w,h])=>block(id,id==='pass'?'gate':'stacks',x,y,w,h))
    };
  }
  return {
    plan,brief,sprites:Object.fromEntries(props.map(row=>[row[0],row[5]])),
    ground:ground(world,palette),prop:prop(world,palette),air:air(world,palette)
  };
}

export default {
  [CAMP]:districtArt(CAMP,['#555732','#a06d42','#d7ae69','#cc4e32','#98d2bd'],
    [[180,245],[370,97],[594,185],[867,91],[1052,235],[1292,230],[1482,120],[1740,245]],
    [1,2,3,4,6],[[78,821,'Pompe hors service','Dry pump'],[1479,523,'Enclos du relais','Trailer pen']],[
      ['track',58,[180,245],[78,347],[78,821],[297,1040],[1740,1040],[1740,245]],
      ['picnic',53,[370,97],[394,335],[394,521],[311,604],[311,755]],
      ['lean',56,[594,185],[594,507],[604,562],[700,579],[991,579],[1052,518],[1052,235]],
      ['shade',56,[78,556],[359,556],[594,507]],
      ['awning',84,[700,579],[570,709],[355,755],[311,755],[78,821]],
      ['hose',59,[570,709],[820,760],[854,595],[991,579]],
      ['turn',93,[820,760],[1109,770],[1193,687],[1193,555],[1052,518]],
      ['bay',65,[1292,230],[1292,405],[1193,555],[1479,523],[1740,575]],
      ['gas',68,[1740,812],[1292,812],[1193,687]],
      ['check',56,[1479,523],[1479,812]],
      ['axle',59,[355,755],[477,877],[477,1040]],
      ['trunk',68,[820,760],[844,1040]],
      ['logs',58,[1292,812],[1184,920],[1184,1040]]
    ],[
      ['pine',231,415,150,179,'Pin de l’entrée. Trois étages de branches vert olive sur un gros tronc à écorce rayée.'],
      ['pump',492,426,102,136,'Pompe du relais. Corps rouge usé, cadran ivoire, tuyau noir recourbé et poignée métallique.'],
      ['trailer',818,448,364,158,'Caravane sur cales. Tôle crème à bande turquoise, baie à rideaux, store rayé et porte étroite décentrée.'],
      ['stack',1152,405,105,143,'Tas de rondins. Bûches superposées, coupes blondes veinées et ombres brunes dans les interstices.'],
      ['shed',1497,405,299,145,'Baraque du gérant. Bardage brun, petite baie lumineuse et toit de tôle piqué de rouille.'],
      ['drum',199,647,100,100,'Bidons oubliés. Deux fûts à cerclage acier, peinture vermillon et petits bouchons clairs.'],
      ['coupe',968,671,160,79,'Berline du relais. Long capot jaune pâle à filets bruns, toit carré et enjoliveurs argentés.'],
      ['pass',1479,648,156,46,'Accès à la pompe. Lisse rouge et crème entre deux pieux. Lisse relevée à gauche après activation.'],
      ['pine-east',1630,682,139,112,'Pin du talus. Trois masses touffues, aiguilles en ombre et base de tronc ocre.'],
      ['stack-south',335,923,125,98,'Réserve de bois. Empilement triangulaire de billes couleur paille à cernes bruns.'],
      ['tent',678,912,222,115,'Abri de fortune. Toile triangulaire kaki repliée de côté, entrée sombre et deux haubans.'],
      ['drum-south',1081,921,107,106,'Fûts du dépôt. Deux tonneaux métalliques rouges, nervures sombres et reflets du ciel.'],
      ['fence',1435,912,326,82,'Clôture du terrain. Lattes inégales couleur tabac, clous étamés et deux traverses palissées.']
    ],'Une piste en dents de scie descend des pins vers le camping. Deux ornières tournent entre la caravane bicolore et la berline. Le chemin du tas de bois rejoint la baraque, où la barrière donne un accès direct aux emplacements du sud.'),

  [MINE]:districtArt(MINE,['#25383c','#53666a','#b9cebb','#dfac49','#89f5dc'],
    [[180,245],[180,122],[464,122],[464,241],[802,241],[802,111],[1181,111],[1181,248],[1456,248],[1456,128],[1740,128],[1740,245]],
    [1,3,4,7,9],[[1740,128,'Puits de ventilation','Air shaft'],[348,1005,'Archives du silo','Silo archive']],[
      ['shaft',72,[180,245],[85,245],[85,1040],[1740,1040],[1740,245]],
      ['lab',86,[85,553],[1740,553]],
      ['ward',72,[85,753],[1740,753]],
      ['isolation',52,[464,241],[370,241],[370,553],[370,753]],
      ['duct',60,[802,241],[603,241],[603,553]],
      ['ramp',60,[1181,248],[1048,248],[1048,553]],
      ['tram',56,[1456,248],[1519,248],[1519,753]],
      ['lift',67,[1181,248],[1241,248],[1241,753]],
      ['checkpoint',70,[370,753],[348,776],[348,1040]],
      ['bridge',64,[676,553],[676,753],[628,801],[628,1040]],
      ['decon',98,[820,553],[820,1040]],
      ['freight',54,[1241,753],[1241,805],[1136,910],[1136,1040]],
      ['desk',58,[1519,753],[1519,1040]]
    ],[
      ['tubes',224,395,179,210,'Échangeurs du puits. Trois gros cylindres vert-de-gris, hublots noirs et raccords de cuivre.'],
      ['desk',483,443,151,134,'Console d’isolement. Moniteurs à lignes de balayage, clavier en pente et trois boutons orange.'],
      ['tunnel',825,445,350,158,'Couloir de recherche. Voûte de béton polygonale en coupe, cadres lumineux emboîtés et bandes de sécurité au seuil.'],
      ['tank',1141,407,112,185,'Cuve du laboratoire. Colonne de verre vert, bulles blanches, frettes d’acier et socle sombre.'],
      ['vent',1403,439,150,152,'Extracteur de la mine. Turbine à six pales épaisses sous un grillage à bandes vert pâle.'],
      ['locker',1627,383,127,178,'Armoires du personnel. Trois portes de tôle bleu pétrole à ouïes et étiquettes.'],
      ['cage',206,647,196,98,'Enclos de contention. Grille serrée doublée de traverses et verrou orange au milieu.'],
      ['pass',370,654,126,56,'Volet de sûreté. Rideau à lames vert sombre avec rayures ambre, escamoté sur deux montants à l’ouverture.'],
      ['drum',506,656,133,98,'Fûts de la réserve. Paire de conteneurs jaunes étanches à deux cercles métalliques.'],
      ['cot',960,663,157,86,'Lit de fortune. Matelas vert d’eau, oreiller blanc, couverture rayée et pieds de métal sur roulettes.'],
      ['desk-east',1620,653,122,105,'Contrôle du monte-charge. Écrans verts, sélecteurs orange et pupitre à touches grises.'],
      ['cage-west',216,896,170,134,'Grille de la fosse. Barres verticales et traverses sombres, plaque jaune au centre.'],
      ['locker-south',477,909,178,129,'Vestiaires. Portes métalliques vertes alignées, poignées et plaques d’identification blanches.'],
      ['tank-south',720,924,98,94,'Bocal témoin. Cuve vitrée cerclée de gris, liquide vert pâle et bulles.'],
      ['tubes-far',1337,933,263,128,'Batterie de refroidissement. Trois tubes de métal vert reliés par une conduite ocre horizontale.'],
      ['vent-far',1626,914,132,108,'Ventilateur du quai. Rotor hexapale en métal usé et barreaux clairs.']
    ],'Le poste enterré s’articule autour de deux coursives reliées par une rampe de décontamination blanche. Des repères jaunes guident vers la galerie de recherche en perspective. Un volet divise la coursive de contention tandis que les conduites du puits proposent un détour.'),

  [LOOP]:districtArt(LOOP,['#334438','#706c5c','#d4bd7a','#ad5d4c','#90ae81'],
    [[180,245],[350,101],[639,101],[797,259],[1082,259],[1327,96],[1566,96],[1740,245]],
    [1,2,3,4,6],[[1614,440,'Lisière du bourg','Town limit'],[250,1040,'Fourche du bois','Woodland fork']],[
      ['endless',97,[180,245],[94,402],[94,743],[250,1040],[1518,1040],[1740,812],[1740,245]],
      ['rise',79,[350,101],[436,232],[436,560],[654,560],[820,760],[1117,560],[1426,560],[1614,440],[1740,245]],
      ['steep',63,[797,259],[639,259],[610,315],[610,560]],
      ['porch',72,[1082,259],[1082,560]],
      ['mill',55,[1327,96],[1347,363],[1426,442],[1426,560]],
      ['brook',75,[94,743],[336,743],[436,560]],
      ['bend',89,[336,743],[820,760],[1405,771],[1740,812]],
      ['log',62,[336,743],[336,889],[250,1040]],
      ['talisman',64,[654,560],[654,748]],
      ['hospital',50,[1117,560],[1199,642],[1199,767]],
      ['trees',66,[1426,560],[1405,771],[1284,923],[1284,1040]],
      ['road',76,[820,760],[820,1040]],
      ['crows',65,[550,750],[550,1040]]
    ],[
      ['oak',270,425,199,168,'Arbre du virage. Branches noueuses et bouquets de feuillage aux reflets de mousse.'],
      ['totem',522,416,94,152,'Talisman d’entrée. Pierre gris-beige gravée de fourches et suspendue par un lien brun.'],
      ['manor',847,451,379,142,'Demeure de la colline. Villa à deux pignons de bois délavé, galerie sur colonnes et lucarnes chaudes.'],
      ['diner',1202,458,160,119,'Restaurant de la route. Comptoir vitré à banquettes rouges, marquise cannelée et toit arrondi.'],
      ['pine',1528,372,104,100,'Pin du chemin. Branche basse large, touffes sombres et fines touches de vert pâle.'],
      ['shed',251,623,181,124,'Poste de garde. Bardeaux bruns, toit de travers en tôle et petite baie à carreaux.'],
      ['wreck',509,658,134,78,'Épave devant la maison. Berline rouge usée, carrosserie rayée, pare-brise étoilé et toit sombre.'],
      ['oak-east',1590,658,201,157,'Chêne de la sortie. Tronc brun fendu, touffes asymétriques en deux verts.'],
      ['pass',336,890,136,51,'Barrage du sentier. Tronc horizontal aux branches brisées, redressé à gauche entre deux bornes de bois une fois ouvert.'],
      ['pine-south',465,898,97,135,'Jeune pin. Pyramide de branches étagées piquée d’aiguilles claires.'],
      ['fence',688,913,188,112,'Palissade de Colony House. Piquets de châtaignier taillés, rangées de clous et renforts croisés.'],
      ['van',1106,918,211,137,'Fourgon des voyageurs. Caisse ivoire à bandes rouges et soute à persiennes sur deux roues épaisses.'],
      ['totem-east',1394,922,90,93,'Pierre du retour. Amulette massive sur cordon brun, motif solaire à quatre branches.']
    ],'La route aux lignes jaunes rejoint toujours le même porche. Des rondins et un fourgon marquent les deux virages du bois. Sous les lucarnes, une branche monte au restaurant et une autre longe la palissade jusqu’au tronc qui barre le sentier.'),

  [VEIL]:districtArt(VEIL,['#111726','#423044','#9e5e59','#d62743','#81bac7'],
    [[180,245],[355,245],[509,91],[653,91],[822,260],[1123,104],[1282,104],[1419,241],[1740,245]],
    [1,2,4,5,7],[[822,260,'Antichambre vide','Empty antechamber'],[1421,1040,'Veilleuse éteinte','Dark nightlight']],[
      ['shadow',57,[180,245],[84,341],[84,893],[231,1040],[1740,1040],[1740,245]],
      ['gloom',68,[355,245],[355,549],[84,549]],
      ['strings',53,[653,91],[653,283],[567,369],[567,553]],
      ['veil',95,[355,549],[567,553],[680,607],[821,760],[977,607],[1108,553],[1419,553],[1740,553]],
      ['memory',61,[1123,104],[1123,251],[1052,322],[1052,580]],
      ['lantern',56,[1419,241],[1419,553],[1490,553],[1490,771]],
      ['red',105,[821,549],[821,1040]],
      ['fog',58,[84,814],[270,740],[674,740],[821,866],[988,758],[1419,762],[1740,812]],
      ['family',59,[355,549],[355,740],[355,1040]],
      ['cradle',64,[567,553],[485,635],[485,740]],
      ['hall',65,[1108,553],[1108,758],[1242,891],[1242,1040]],
      ['landing',57,[988,758],[988,839],[1096,947],[1096,1040]],
      ['attic',54,[1419,762],[1421,1040]],
      ['candle',72,[674,740],[540,874],[540,1040]]
    ],[
      ['lamp',225,421,89,116,'Lanterne du Lointain. Cage de cuivre allumée d’une flamme rouge et suspendue à un crochet noir.'],
      ['clock',462,413,126,185,'Pendule de la famille. Caisse d’acajou, cadran ivoire à aiguilles décalées, balancier de laiton.'],
      ['threshold',821,441,371,159,'Seuil des Lambert. Porte rouge à panneaux dans une baie noire à triple chambranle, appliques allumées sur deux pans de tapisserie bleue déchirée.'],
      ['piano',1226,459,230,112,'Piano abandonné. Couvercle en triangle, caisse vernie, clavier d’ivoire et deux pédales d’or.'],
      ['mirror',1599,396,163,138,'Miroir du couloir. Glace bleutée ovale, grand cadre de cuivre ouvragé et pied sombre.'],
      ['crib',214,646,169,102,'Berceau vide. Bois clair, barreaux fins et oreiller bleu délavé sur matelas ivoire.'],
      ['lamp-west',439,683,58,66,'Lueur de la chambre. Petite lanterne rouge à arceau de cuivre sur son pied noir.'],
      ['pass',1490,650,128,54,'Rideau du palier. Drapé cramoisi fermé par deux embrasses dorées puis froncé aux extrémités.'],
      ['clock-east',1632,674,128,148,'Horloge de l’escalier. Encadrement de bois sombre en ogive, chiffres marqués de traits noirs et disque de laiton.'],
      ['mirror-low',242,891,112,123,'Psyché de l’entrée. Miroir ovale sur montants de bois, reflet en deux éclats turquoise.'],
      ['lamp-low',449,922,90,87,'Lanterne du fauteuil. Pied de fer et verre grenat sous un anneau de bronze.'],
      ['chair',668,918,152,125,'Fauteuil de la chambre. Velours rouge sourd à capitons, accoudoirs arrondis et pieds dorés.'],
      ['lamp-south',1167,966,68,76,'Veilleuse des combles. Flamme rouge visible au travers de la cage dorée.'],
      ['crib-east',1578,908,215,100,'Petit lit de l’ombre. Matelas bleu nuit et coussin clair derrière des barreaux de bois crème.']
    ],'Dans le Lointain, un tapis rouge se divise sous le chambranle éclairé. Entre les horloges, les diagonales du tapis ramènent au même seuil. Rejoindre la chambre des miroirs par le rideau ou suivre les lampes à travers le brouillard.'),

  [QUAY]:districtArt(QUAY,['#223645','#535966','#baa278','#d48539','#95ded2'],
    [[180,245],[318,107],[606,107],[729,230],[1016,230],[1130,116],[1449,116],[1578,245],[1740,245]],
    [1,3,4,6,7],[[318,107,'Promenade haute','Upper walk'],[1557,808,'Débarcadère privé','Private pier']],[
      ['levy',64,[180,245],[84,341],[84,1040],[1740,1040],[1740,245]],
      ['freight',73,[318,107],[318,560],[318,740],[158,901],[158,1040]],
      ['plank',62,[606,107],[606,560]],
      ['entrance',71,[1130,116],[1130,560],[1130,795]],
      ['crane',67,[1449,116],[1449,560],[1557,668],[1557,1040]],
      ['skyline',96,[84,560],[1449,560],[1740,560]],
      ['pier',110,[84,740],[567,740],[812,795],[1130,795],[1388,808],[1557,808],[1740,812]],
      ['vans',65,[318,740],[452,606],[452,560]],
      ['slope',74,[812,560],[812,1040]],
      ['lock',57,[654,560],[654,760],[556,858],[556,1040]],
      ['water',64,[1388,808],[1254,942],[1254,1040]],
      ['board',48,[1287,560],[1287,803]],
      ['ferry',61,[1130,795],[1130,1040]]
    ],[
      ['mast',210,418,137,183,'Grue à câble. Mât ocre en treillis, flèche inclinée et lourd crochet de chargement.'],
      ['shacks',454,409,199,210,'Habitat de fortune. Deux cabanes de tôle nervurée, bâche bleu vert et cheminée étroite.'],
      ['tower',862,450,396,158,'Pied de Fiddler’s Green. Terrasse de luxe dorée, trois tours vitrées en gradins, marquise au-dessus des portes de bronze.'],
      ['cage',1230,465,118,113,'Clôture du quai. Tiges d’acier verticales, traverses noires et cadenas jaune.'],
      ['tubes',1372,438,110,147,'Cuves du port. Trois réservoirs d’acier gris bleu sous une conduite de cuivre.'],
      ['ferry',1605,430,186,164,'Bac du fleuve. Coque d’acier bleue à liston clair, timonerie vitrée et deux petites cheminées.'],
      ['drum',192,652,114,88,'Bidons du ponton. Couple de fûts orange délavé, cerclages sombres et bouchons d’acier.'],
      ['pass',318,645,108,45,'Accès inférieur. Grille mobile en acier à motifs losangés et bords d’ambre. Grille repliée de chaque côté quand le quai est libre.'],
      ['armor',956,669,204,92,'Camion blindé des quais. Cabine à pare-brise grillagé, caisse sombre, bandes de danger et trois essieux renforcés.'],
      ['mast-east',1653,671,121,140,'Treuil du débarcadère. Poutrelle à croisillons, câble en acier et crochet noir au bout de la flèche.'],
      ['ferry-west',386,898,227,121,'Passeur du débarcadère ouest. Bateau bleu à cabine pâle, deux sorties de cheminée et étrave en biais.'],
      ['crate',680,916,145,112,'Cargaison du quai. Caisses renforcées aux planches croisées, plaques d’expédition beiges.'],
      ['shacks-east',1439,938,144,114,'Habitations du bas-port. Baraques de métal incliné, linge bleu en travers du toit et fenêtres étroites.'],
      ['drum-east',1640,926,103,87,'Réserve du débarcadère. Fûts orangés à bandes anthracite sur leurs bases de fer.']
    ],'Les jetées s’avancent sur une rivière sombre entre les grues de chargement. Au pied des tours dorées, des baraques et des cargos coupent la ligne du quai. La grille libère la descente vers le bac tandis que le circuit reste sur la digue supérieure.'),

  [FLATS]:districtArt(FLATS,['#533432','#98553e','#e4bc85','#cb3b23','#bbd4b8'],
    [[180,245],[306,245],[306,98],[561,98],[561,245],[1009,245],[1009,112],[1329,112],[1329,245],[1740,245]],
    [2,3,5,7,9],[[84,840,'Cour des pompiers','Fire crew yard'],[1329,112,'Trappe des combles','Attic hatch']],[
      ['patio',52,[180,245],[84,245],[84,1040],[1740,1040],[1740,245]],
      ['floor',64,[306,245],[306,550],[1740,550]],
      ['landing',78,[561,245],[561,550],[690,680],[690,776],[1740,776]],
      ['upper',63,[1009,245],[1009,550],[879,680],[879,776]],
      ['gallery',51,[1329,245],[1329,550],[1200,550],[1200,776]],
      ['turn',56,[1740,330],[1516,330],[1516,550]],
      ['rope',51,[84,490],[306,490]],
      ['hall',59,[306,550],[306,776],[690,776]],
      ['exit',53,[306,776],[241,840],[84,840]],
      ['attic',58,[690,776],[690,1040]],
      ['lift',73,[879,776],[879,1040]],
      ['lobby',65,[1329,776],[1329,1040]],
      ['hydrant',53,[512,776],[512,856],[411,956],[411,1040]],
      ['locker',68,[1573,776],[1573,1040]],
      ['tile',51,[1080,776],[1080,550]]
    ],[
      ['boxes',184,367,128,141,'Boîtes aux lettres. Rangées de clapets de laiton ternis au-dessus de porte-noms blancs.'],
      ['door',432,420,179,174,'Appartement du premier. Porte en noyer, imposte quadrillée, numéro de laiton et serrure à longue plaque.'],
      ['stairs',782,456,356,148,'Escalier des combles. Volée de marbre ivoire qui se retourne sur un palier, garde-corps noir à volutes et main courante en acajou.'],
      ['lift',1156,438,233,165,'Ascenseur du patio. Cabine sombre grillagée d’un accordéon métallique, indicateur en éventail et paire de boutons.'],
      ['chair',1416,443,107,130,'Fauteuil du palier. Velours vermillon à boutons de laiton et gros accoudoirs.'],
      ['shutter',1623,442,139,133,'Fenêtre du puits de jour. Croisée ivoire entourée de persiennes vertes à lames inclinées.'],
      ['hose',173,658,142,204,'Dévidoir des pompiers. Tuyau rouge roulé sur une bobine en métal, lance à raccord doré.'],
      ['cage',423,656,117,112,'Rambarde du patio. Barreaux de fer noir et main courante rouille à plaque dorée.'],
      ['cart',980,707,114,65,'Chariot de secours. Châssis à roulettes, caisse rouge, croix crème et poignée relevée.'],
      ['pass',1200,628,120,45,'Cordon sanitaire. Rubans de chantier croisés entre deux potelets rouges, remontés sur leurs bobines à l’ouverture.'],
      ['boxes-east',1554,662,216,122,'Panneau d’interphones. Multiples clapets de cuivre et rangées d’étiquettes claires.'],
      ['hose-south',288,929,127,129,'Lance de la cour. Enrouleur rouge à moyeu gris, poignée en U et embout doré.'],
      ['door-south',598,926,112,101,'Porte de service. Panneaux bruns à encadrements moulurés, petit vitrage au-dessus du linteau.'],
      ['shutter-south',1175,928,189,145,'Volets du hall. Persiennes de bois vert, croisée illuminée et appui de pierre.'],
      ['chair-east',1451,915,131,112,'Siège du gardien. Fauteuil cramoisi à dossier haut, capitons en losange et pieds d’angle.']
    ],'Un carrelage de terre cuite tourne autour du vide du patio. Le marbre clair des marches attire le regard vers les combles. Derrière les persiennes, un passage secondaire contourne les rubans de quarantaine et rejoint le dévidoir des secours.'),

  [PUB]:districtArt(PUB,['#725343','#515462','#f6cc89','#aa2636','#668976'],
    [[180,245],[400,245],[465,119],[776,119],[899,242],[1265,242],[1399,108],[1630,108],[1740,245]],
    [1,2,4,5,7],[[465,119,'Arrêt du matin','Morning stop'],[1740,812,'Rue des terrasses','Terraced street']],[
      ['street',68,[180,245],[84,341],[84,937],[187,1040],[1740,1040],[1740,245]],
      ['ale',91,[84,574],[573,574],[690,691],[690,768],[822,900],[822,1040]],
      ['shop',58,[400,245],[400,574],[342,632],[342,766]],
      ['gardens',64,[776,119],[776,244],[573,331],[573,574]],
      ['yards',64,[1265,242],[1062,336],[1062,574],[1740,574]],
      ['off',52,[1399,108],[1399,574]],
      ['bus',119,[84,766],[1740,766]],
      ['lane',63,[573,574],[1062,574]],
      ['entry',86,[822,574],[822,900]],
      ['fence',57,[1062,574],[1216,728],[1216,766],[1110,872],[1110,1040]],
      ['tables',59,[1340,574],[1340,766],[1340,1040]],
      ['drain',58,[1558,574],[1558,766]],
      ['porch',67,[258,766],[258,1040]],
      ['garage',52,[573,766],[573,1040]]
    ],[
      ['terrace',241,437,224,145,'Maisons mitoyennes. Deux corps de brique, baies saillantes crème et cheminées sous l’ardoise.'],
      ['phone',490,449,91,144,'Cabine téléphonique. Pavillon rouge en dôme, fronton blanc, porte quadrillée et combiné sombre.'],
      ['pub',819,446,396,156,'Façade du Winchester. Boiseries vert bouteille à liserés dorés, trois étages de baies et enseigne ovale au fusil de cuivre sur potence.'],
      ['shop',1222,459,218,122,'Épicerie du quartier. Banne bicolore rouge et crème, étal de fruits et porte vitrée.'],
      ['van',1561,441,223,160,'Fourgon de livraison. Tôle couleur beurre, bande vermillon et grille du moteur au-dessus des pneus.'],
      ['bins',201,667,148,114,'Poubelles du trottoir. Bacs verts à couvercle nervuré, poignée et roues rapprochées.'],
      ['fence',469,669,142,88,'Clôture des jardins. Pieux bruns à clous de fer et traverses horizontales.'],
      ['barrels',968,671,146,101,'Tonneaux du pub. Barriques de chêne cerclées d’acier, bondes pâles et ombre entre les douelles.'],
      ['pass',1558,656,126,56,'Portillon de la ruelle. Lattes vertes en pointe à renfort oblique sur deux battants, ouverts contre les montants.'],
      ['phone-east',1665,660,67,108,'Cabine du terminus. Montants rouges, couronne bombée et fenêtres en petits carreaux.'],
      ['coupe',410,919,204,117,'Berline devant les pavillons. Longue caisse jaune pâle à filets latéraux, vitrage bleu et moyeux chromés.'],
      ['bins-west',690,928,136,104,'Bacs du lotissement. Deux conteneurs en plastique vert sombre avec roulettes noires.'],
      ['shed',1224,921,135,109,'Remise du jardin. Lattes de bois fauve et toit de tôle incliné au-dessus de la baie.'],
      ['terrace-east',1523,904,263,112,'Alignement de logements. Toiture grise, brique rouge et fenêtres en saillie crème sous les souches de cheminée.']
    ],'Une grande rue de banlieue relie les terrasses de brique au pub vert bouteille. Des passages piétons striés font face à son enseigne en saillie. La ruelle du fourgon rejoint l’arrêt de bus par un portillon latéral, avec une échappée par les jardins.'),

  [PORT]:districtArt(PORT,['#696347','#9e785f','#e3c88e','#af5139','#bfc9ad'],
    [[180,245],[290,135],[647,135],[722,210],[948,210],[1068,90],[1411,90],[1547,226],[1740,245]],
    [1,2,4,5,7],[[170,820,'Bord de rivière','River bank'],[1547,226,'Square des chênes','Oak square']],[
      ['river',67,[180,245],[76,349],[76,726],[170,820],[170,1040],[1740,1040],[1740,245]],
      ['moss',63,[290,135],[368,213],[368,572],[76,572]],
      ['brick',58,[647,135],[647,286],[572,361],[572,572],[368,572]],
      ['square',80,[572,572],[1050,572],[1050,766],[572,766],[572,572]],
      ['central',69,[572,572],[820,760],[1050,572]],
      ['west',64,[368,572],[170,820],[414,752],[572,766]],
      ['tower',61,[1068,90],[1068,278],[1050,296],[1050,572]],
      ['siding',98,[1050,572],[1509,572],[1740,765]],
      ['school',48,[1411,90],[1411,572]],
      ['walk',76,[1050,766],[1740,766]],
      ['market',64,[1243,572],[1243,766],[1162,847],[1162,1040]],
      ['porch',54,[414,752],[507,845],[507,1040]],
      ['plaza',66,[820,760],[820,1040]],
      ['bridge',63,[1423,766],[1423,1040]],
      ['lantern',58,[170,820],[325,820],[325,1040]]
    ],[
      ['oak',231,428,194,163,'Chêne du fleuve. Tronc tortueux, grands bouquets de feuillage olive et mèches de mousse pendantes.'],
      ['bell',470,421,135,179,'Clocher au détour. Pierre blonde à double corniche, grande cloche de bronze dans une arche et flèche verte.'],
      ['stores',811,439,384,164,'Devantures condamnées. Trois façades de briques ocre et rouge, baies brisées sous des planches en croix, corniches vieillies et auvent déchiré.'],
      ['manor',1219,461,266,126,'Maison du square. Deux pignons blancs, galerie à poteaux, fenêtres à croisillons et marches surélevées.'],
      ['wreck',1568,458,214,124,'Voiture laissée sur la voie. Pare-brise fendu, carrosserie rouille rayée et pneus sombres.'],
      ['crate',174,657,126,94,'Caisses de la berge. Planches d’ocre patiné et renforts obliques sur deux caisses décalées.'],
      ['bins',450,654,132,90,'Conteneurs de la place. Bacs à roulettes vert gris avec poignées moulées et couvercles striés.'],
      ['pass',1243,636,124,44,'Accès au marché. Palettes brutes et planches obliques clouées, repoussées sur les bords à l’ouverture.'],
      ['oak-east',1481,694,144,92,'Chêne du marché. Tronc double et mousse gris vert traînant sous les branches.'],
      ['barrels',248,924,93,123,'Fûts de mélasse. Deux petites barriques à cerclage d’acier clair sur bois brun.'],
      ['crate-south',409,932,129,117,'Livraison sans adresse. Deux caisses de bois en quinconce portant des étiquettes vierges.'],
      ['shutter',669,916,193,113,'Persiennes du square. Fenêtre à montants clairs entre deux volets à lames vertes.'],
      ['van',1295,923,167,139,'Camionnette du marché. Tôle crème, bande brique et fenêtre de cabine à reflets gris bleu.'],
      ['ferry',1572,907,213,110,'Navette de la rivière. Large coque bleu nuit, deux cheminées noires et cabine à vitres ivoire.']
    ],'Les rues de Savannah forment un square sous les chênes à mousse. Des rails pavés remontent du débarcadère vers les boutiques condamnées et le clocher. Les palettes sur la voie du marché imposent un détour par la maison à galerie ou par le quai.'),

  [LAWN]:districtArt(LAWN,['#549541','#adbb65','#fff29c','#f44a67','#7ceef5'],
    [[180,245],[309,245],[394,110],[654,110],[744,234],[1089,234],[1221,102],[1466,102],[1593,245],[1740,245]],
    [1,3,4,6,8],[[309,245,'Abri à vélos','Bike shelter'],[1385,1040,'Pelouse du barbecue','Barbecue lawn']],[
      ['garden',56,[180,245],[91,334],[91,1040],[1740,1040],[1740,245]],
      ['towel',55,[309,245],[414,350],[414,541],[91,541]],
      ['porch',69,[654,110],[654,285],[557,382],[557,543],[414,541]],
      ['dive',86,[557,543],[725,543],[820,760],[870,610],[978,543],[1191,543],[1191,764]],
      ['side',62,[1089,234],[1089,345],[1111,367],[1111,543]],
      ['gate',63,[1466,102],[1385,183],[1385,543],[1191,543]],
      ['turf',56,[1385,543],[1740,543]],
      ['yard',73,[91,737],[270,740],[557,740],[820,760],[1191,764],[1385,764],[1472,850],[1740,850]],
      ['hose',59,[270,541],[270,740],[270,1040]],
      ['grill',51,[557,543],[557,740],[557,1040]],
      ['walk',82,[820,760],[820,1040]],
      ['garage',61,[1191,764],[1191,1040]],
      ['flower',61,[1385,543],[1385,1040]],
      ['slide',68,[1542,543],[1542,850],[1542,1040]]
    ],[
      ['bungalow',248,431,240,143,'Maison du lotissement. Bardage mandarine, toit turquoise à cheminée et deux fenêtres sur un perron coloré.'],
      ['palm',483,439,74,129,'Palmier de la plage. Tronc annelé brun miel, grandes palmes dentées et noix d’ombre violette.'],
      ['pool',813,442,413,153,'Piscine des voisins. Bassin turquoise à pans coupés vu de haut, margelle blanche avec carreaux roses, bouée, échelle chromée et tremplin.'],
      ['grill',1216,442,120,130,'Barbecue de jardin. Cuve hémisphérique rouge cerise, grille argentée et trépied à roues.'],
      ['shed',1559,435,227,144,'Remise de la piscine. Planches miel et tôle brune, baie à croisillons sous la gouttière.'],
      ['hedge',165,643,98,115,'Haie du jardin. Massif de feuillage taillé, touffes vert vif et fleurs roses à cœur jaune.'],
      ['pass',270,633,90,44,'Portillon des voisins. Lattis crème en pointe à renfort rose, rabattable de chaque côté sur les piquets.'],
      ['mower',430,650,155,91,'Tondeuse arrêtée. Bloc rose carmin à quatre roues, moteur gris et grand arceau de métal.'],
      ['float',985,677,131,85,'Bouée du jardin. Anneau gonflable incliné à quartiers blancs et magenta sur fond d’ombre bleu.'],
      ['hedge-east',1632,664,115,152,'Haie de la remise. Bloc végétal à sommet ondulé et petits bouquets roses et jaunes.'],
      ['palm-low',182,910,87,137,'Palmier bas. Tronc strié incliné et palmes émeraude qui retombent autour de trois noix violettes.'],
      ['spray',413,912,177,141,'Arroseur oscillant. Boîtier bleu pétant, tuyau enroulé et éventail d’eau ponctué de fines gouttelettes.'],
      ['fence',695,922,163,105,'Palissade de la piscine. Pieux en bois clair taillés en pointe, clous sombres et deux rails.'],
      ['grill-east',1295,927,105,116,'Réchaud du voisin. Petit barbecue rond sur pieds en métal, cuve rose et charbon sous la grille.'],
      ['float-east',1640,943,118,101,'Bouée de rechange. Gros anneau bicolore à reflet blanc sur un côté.']
    ],'Un tremplin dépasse du bassin turquoise bordé de carrelage bicolore. Des traces de tondeuse traversent la pelouse vers les portillons du voisinage. La haie en fleurs sépare la boucle de la piscine des jardins où les arroseurs éclaboussent le sentier.')
};

// Paint only the local street network. The biome still owns the extensions
// and visible approaches to the docks on the south and east.
function ground(world,[base,paving,edge,accent,light]) {
  return (c,d,l)=>{
    drawBiomeGround(c,d,l);
    c.save();
    c.translate(0,FOOT);
    rect(c,0,-FOOT,1820,1086,base);
    if(world===VEIL) {
      for(let y=-20;y<1056;y+=29) {
        rect(c,0,y,1820,2,'#030815');
        for(let x=(y*57)%221;x<1820;x+=221) {
          rect(c,x,y,2,29,'#080810');rect(c,x+3,y+3,4,3,'#574853');
        }
      }
      glow(c,820,490,470,'#b822386b');
    } else if(world===QUAY) {
      for(let x=0;x<1820;x+=37)for(let y=0;y<1060;y+=31){
        rect(c,x,y+Math.sin(x+y)*11,24,3,'#71969e54');
        rect(c,x+9,y+6,21,2,'#132234');
      }
    } else if(world===MINE || world===FLATS) {
      const t=world===MINE?92:46;
      for(let x=0;x<1820;x+=t)for(let y=0;y<1060;y+=t){
        rect(c,x,y,t-2,t-2,'#ffecb60f');
        rect(c,x,y,t-3,3,'#fde9b315');
        if(world===FLATS)poly(c,[[x-9,y],[x,y-9],[x+9,y],[x,y+9]],'#bd8562',null);
        else for(const i of [6,80])for(const j of [6,80])rect(c,x+i,y+j,4,4,'#191a23');
      }
    } else if(world===PUB || world===PORT) {
      for(let y=-32;y<1054;y+=19) for(let x=-(y%2?24:0);x<1820;x+=48){
        rect(c,x,y,46,17,'#16102942');
        rect(c,x,y,45,14,(x*y)%5?'#f7d8a832':'#f7d8a820');
      }
    } else {
      if(world===LAWN)for(let x=0;x<1800;x+=126)rect(c,x,0,63,1056,'#a5e14633');
      for(let i=0;i<3200;i++){
        const x=i*347%1810,y=i*117%1057;
        rect(c,x,y,6,3,i%2?'#171d255e':'#ffeba143');
        if(i%5===0)rect(c,x+3,y-5,3,7,edge+'77');
        if(world===LAWN&&i%23===0){
          rect(c,x-4,y,13,5,cream);rect(c,x,y-4,5,13,cream);rect(c,x,y,5,5,accent);
        }
      }
    }
    const inner=l.paths.filter(p=>!p.id.startsWith('outer-'));
    c.lineJoin='round';c.lineCap='round';
    for(const [delta,col] of [[11,'#181522'],[7,edge],[0,paving]]) {
      for(const {points,width} of inner)line(c,points,col,width+delta);
    }
    c.lineCap='butt';
    // Shade the paving just past the feet, never beneath the retractable gate.
    for(const b of l.landmarks) {
      if(b.id==='pass'||b.id.startsWith('outer-')) continue;
      const x=b.x-b.w/2,y=b.y-b.h/2,w=b.w,h=b.h;
      if(world===QUAY && !b.id.startsWith('ferry')){
        floor(c,x-4,y-8,w+8,h+11,'#4b4851');
        for(let i=0;i<w;i+=16)rect(c,x+i,y-5,3,h+8,'#202233');
      }
      poly(c,[[x,y],[x+w,y],[x+w+26,y+h+16],[x+14,y+h+19]],'#100f2639',null);
      oval(c,b.x,b.y+h/2-2,w*.56,21,'#1009212b');
    }
    for(const {points,width:w,id} of inner) {
      if(world===CAMP || world===PORT){
        // Pair of wheel ruts in the camp, tram rails on the river road.
        for(let j=1;j<points.length;j++){
          const [x,y]=points[j-1],[u,v]=points[j];
          const len=Math.hypot(u-x,v-y);
          const offset=(world===PORT?14:w*.22)/len;
          for(const k of [-offset,offset]){
            const a=k*(y-v),b=k*(u-x);
            const rail=[[x+a,y+b],[u+a,v+b]];
            line(c,rail,'#331e2461',world===PORT?6:9);
            if(world===PORT)line(c,rail,edge,2);
          }
        }
      } else if(world===QUAY || world===FLATS) {
        c.setLineDash(world===QUAY?[3,16]:[3,31]);
        line(c,points,'#20162652',w-5);
        c.setLineDash([6,3]);line(c,points,edge+'aa',3);
      } else if(world===VEIL){
        line(c,points,'#691632',w-9);line(c,points,'#ac6555',w-18);
        line(c,points,'#4e1b31',w-23);c.setLineDash([6,21]);line(c,points,'#ff8b764a',8);
      } else if(world===LAWN){
        c.setLineDash([26,6]);line(c,points,'#ede7a4',w-11);
      } else {
        c.setLineDash(world===MINE?[14,9]:[39,17]);
        line(c,points,world===MINE?(id==='decon'?light:accent):edge,w>=90?6:4);
      }
      c.setLineDash([]);
    }
    for(let i=0;i<1800;i++)rect(c,(i*i*11)%1811,i*433%1057,2+i%8,i%3+1,i%3?'#1a102520':'#fff3d021');
    if(world===CAMP)for(let x=656;x<=1060;x+=90)line(c,[[x,533],[x-11,568]],cream,4);
    if(world===MINE)for(const y of [572,747,900])for(let i=0;i<3;i++)
      line(c,[[788,y+28+i*14],[820,y+i*14],[852,y+28+i*14]],light,6);
    if(world===LOOP)for(const [x,y] of [[565,749],[1309,767],[892,1040]]){
      line(c,[[x-28,y],[x+25,y]],cream,8);
      line(c,[[x+2,y-18],[x+25,y],[x+2,y+18]],cream,8);
    }
    if(world===VEIL)for(const y of [562,823,996]){
      for(const r of [36,26,8])poly(c,[[821,y-r],[821+r,y],[821,y+r],[821-r,y]],r===8?edge:'#751931',edge);
    }
    if(world===QUAY)for(let x=176;x<1610;x+=84)rect(c,x,519,54,6,accent);
    if(world===FLATS)for(let y=690;y<=760;y+=9)rect(c,693,y,181,6,edge);
    if(world===PUB)for(const x of [295,796,1308])for(let i=0;i<6;i++)rect(c,x,713+i*19,61,11,'#fff4d5ba');
    if(world===PORT)for(let i=0;i<130;i++){
      const x=385+i*71%672,y=595+i*142%144;
      rect(c,x,y,4+i%11,6,i%2?'#d0964f':'#e9dcbf');
    }
    if(world===LAWN)for(let i=0;i<23;i++){
      const x=455+i*27,y=531+Math.sin(i*.48)*11;
      oval(c,x,y,9,5,light+'bb');
    }
    if(world===CAMP) {
      for(const x of [271,1090]){
        const y=x===271?754:783;
        for(let i=0;i<5;i++){
          rect(c,x+26*i,y+4,18,5,'#4a281985');
          rect(c,x+26*i-6,y+22,18,5,'#4a281985');
        }
      }
      // A yellow extension cord runs from the trailer to a small tool box.
      const cord=[[823,533],[794,549],[733,549],[723,556],[704,544],[674,549],[606,509],[567,499]];
      line(c,cord,ink,6);line(c,cord,gold,3);
      floor(c,562,494,19,12,accent);
    }
    if(world===MINE){
      for(const x of [356,1217,1493]){
        for(let j=0;j<4;j++)line(c,[[x+12*j,604],[x+9+12*j,591]],accent,5);
      }
      for(const x of [615,1019]){
        glow(c,x,517,118,light+'28');
        for(let j=0;j<5;j++)rect(c,x-8,518+j*5,13,3,ink);
      }
    }
    if(world===LOOP) {
      // Broken branches and a trail of dark feathers mark the recurring bend.
      for(let i=0;i<22;i++){
        const x=526+29*i,y=722-43*Math.sin(i*.68);
        poly(c,[[x-9,y+8],[x-3,y-2],[x+4,y-5],[x+9,y-4],[x+4,y+2]],'#1b1b2c',null);
        line(c,[[x-9,y+9],[x+6,y-3]],'#898b85',1);
      }
      for(const x of [578,1144,1417]){
        line(c,[[x,553],[x-11,565],[x-8,594],[x-21,601]],ink,3);
        line(c,[[x-10,573],[x+12,582],[x+13,593]],ink,2);
      }
    }
    if(world===VEIL) {
      // A split reflection of the door runs down the floorboards.
      for(let i=0;i<21;i++){
        const y=510+i*9;
        rect(c,751+Math.sin(i)*10,y,148-5*i,6,'#ed1f4439');
      }
      for(const [x,y] of [[225,438],[439,702],[449,944],[1167,945]])glow(c,x,y,137,'#cf344134');
    }
    if(world===QUAY){
      for(const [x,y] of [[544,621],[752,682],[1180,875],[1404,678],[1499,743]]){
        oval(c,x,y,13,15,'#2d242a',edge,4);oval(c,x,y-5,6,6,paving);
        for(let j=0;j<3;j++)rect(c,x-5-j*7,y+24+j*6,18+j*6,2,'#83b1c8');
      }
      for(let i=0;i<8;i++){
        rect(c,766+i*9,594,7,5,edge+'86');rect(c,770+i*9,606,6,3,edge+'50');
      }
    }
    if(world===FLATS){
      const tape=[[170,748],[221,772],[283,768],[371,702],[454,709],[499,799],[473,858],[447,937],[304,969]];
      line(c,tape,ink,11);line(c,tape,'#a72e22',7);
      for(const j of [0,4])floor(c,tape[j][0]-7,tape[j][1]-7,14,14,'#bb9667');
      // Linking the stair flights to the lobby with a tiled threshold.
      for(let i=0;i<4;i++){
        const x=712+45*i,y=554;
        poly(c,[[x-16,y],[x,y-16],[x+16,y],[x,y+16]],edge,ink);
        oval(c,x,y,7,7,base);
      }
    }
    if(world===PUB){
      for(const [x,y,col] of [[628,619,'#eadd52'],[661,651,'#e13659'],[639,673,'#69c8dd'],[711,702,'#e8e1ae']]){
        oval(c,x,y,15,12,ink);
        oval(c,x,y,11,8,null,'#565060',2);
        oval(c,x,y,5,4,col);
        oval(c,x,y,2,2,ink);
      }
      for(const x of [472,1110,1192]){
        rect(c,x,795,33,12,ink);
        for(let j=0;j<6;j++)rect(c,x+4+5*j,795,2,11,'#ae9983');
      }
    }
    if(world===LAWN){
      const hose=[[410,898],[337,859],[347,746],[426,722],[519,762],[516,790],[489,808],[453,788],[473,748],[612,642],[641,537]];
      line(c,hose,ink,10);line(c,hose,'#53bb79',6);
      floor(c,632,527,18,12,accent);
    }
    c.restore();
  };
}

function air(world,[,,edge,accent,light]) {
  return (c,d,l,time,{reducedMotion}={})=>{
    const t=reducedMotion?0:time;
    c.save();
    for(let i=0;i<60;i++){
      const x=(i*293+t*17)%1800,y=(i*107+t*9)%1056;
      if(world===VEIL){
        if(i%5===0)glow(c,x,y,165,light+'16');
        rect(c,x,y,4,4,accent+'b0');
      }else if(world===QUAY || world===PORT)rect(c,x,y,21,3,light+'55');
      else if(world===FLATS || world===MINE)rect(c,x,y,3,3,edge+'88');
      else line(c,[[x,y],[x+6,y-4]],i%2?edge+'87':light+'73',3);
    }
    c.restore();
  };
}

// A single, foot-anchored sprite per obstacle. Normalised brushes draw in
// a 200-wide grid, downsampled once per canvas for a clean two-pixel edge.
function prop(world,palette) {
  const buffers=new WeakMap();
  return (c,d,b,time,{player}={})=>{
    const id=b.id.split('-')[0];
    const paint=c=>{
      const h=id==='pass'?94:id==='tower'?150:Math.max(b.h+11,Math.min(188,b.w*.7));
      c.save();
      c.scale(b.w/200,h/180);
      if(!b.opened)oval(c,0,-9,100,18,'#0b091b78');
      draw(c,id,world,palette,b.opened);
      c.restore();
    };
    c.save();
    c.translate(b.x,b.y+FOOT+b.h/2);
    if(player&&player.y<b.y&&player.y>b.y-235&&Math.abs(player.x-b.x)<b.w/2+21)c.globalAlpha*=.35;
    let cache=buffers.get(c);
    if(!cache){cache=new Map();buffers.set(c,cache);}
    const key=b.opened?'open':b.id;
    let layer=cache.get(key);
    if(!layer && c.canvas?.ownerDocument) {
      const surface=c.canvas.ownerDocument.createElement('canvas');
      surface.width=Math.ceil(b.w*.5)+84;surface.height=190;
      const brush=surface.getContext('2d');
      if(brush){
        brush.scale(.5,.5);brush.translate(surface.width,336);
        paint(brush);
        layer=surface;cache.set(key,layer);
      }
    }
    if(layer){
      c.imageSmoothingEnabled=false;
      c.drawImage(layer,-layer.width,-336,layer.width*2,380);
    }else paint(c);
    c.restore();
  };
}

function draw(c,id,world,[base,,edge,accent,light],opened) {
  const b=(...args)=>floor(c,...args), r=(...args)=>rect(c,...args);
  const p=(...args)=>poly(c,...args), o=(...args)=>oval(c,...args), l=(...args)=>line(c,...args);
  const pane=(x,y,s=1,on=true)=>at(c,x,y,()=>windowPane(c,0,0,on),s);
  const wood='#854736',oak='#bf7951',steel='#84999b',blue='#3c6579',pale='#ced9ce';
  const tire=(x,y=-18,q=17)=>{
    o(x,y,q,q,ink);o(x,y,q*.61,q*.61,steel);o(x,y,q*.31,q*.31,pale,ink);
  };
  const beam=(x,y,u,v,col,w=7)=>{
    l([[x,y],[u,v]],ink,w+4);l([[x,y],[u,v]],col,w);
  };
  const dots=(x,y,n,gap,col=cream)=>{
    for(let i=0;i<n;i++)r(x+i*gap,y,3,3,col);
  };
  function crown(x,y,w,col) {
    p([[x-w,y],[x,y-41],[x+w,y]],col,ink,3);
    l([[x-w,y+3],[x,y-37],[x+w,y+3]],cream,4);
    o(x,y-15,7,7,ink,cream,3);
  }
  function clap(x,y,w,h,body,shade) {
    b(x,y,w,h,body);
    for(let i=y+6;i<y+h;i+=8)r(x,i,w,2,shade);
    r(x,y,w,6,'#2516365d');
  }
  function sign(x,y,w,col) {
    b(x,y,w,20,col);r(x+3,y+3,w-6,2,cream);
    for(let i=x+6;i<x+w-7;i+=8)r(i,y+8,4,7,gold);
  }
  if(id==='pass'){
    for(const s of [-1,1]){
      b(s*87-11,-149,22,141,world===VEIL?wood:base);
      b(s*87-12,-160,24,16,edge);
      b(s*87-15,-31,30,31,steel);
      o(s*87,-119,10,10,opened?'#61efa0':gold,ink);
    }
    if(world===CAMP || world===LOOP){
      at(c,-86,-86,()=>{
        if(opened)c.rotate(-Math.PI*.48);
        if(world===CAMP){
          b(-8,-16,177,32,cream);
          for(let x=0;x<=145;x+=29)p([[x,-16],[x+14,-16],[x+27,15],[x+14,15]],accent,null);
        }else{
          beam(55,0,68,-65,wood,15);beam(108,0,146,-48,wood,13);
          b(-3,-23,174,49,wood);
          for(let j=0;j<4;j++)r(5+j*11,-20+12*j,105,4,oak);
          o(168,2,8,24,edge,ink);
        }
        o(0,0,12,16,steel,ink);
      });
    }else if(world===VEIL){
      b(-94,-171,188,12,gold);
      for(const s of [-1,1]){
        for(let i=0;i<6;i++) {
          const x=s*(84-i*(opened?4:15));
          p([[x-10,-155],[x+8,-155],[x+7,-7],[x,-12],[x-11,-5]],i%2?'#9c1638':accent);
        }
        b(s*75-15,-82,30,12,gold);
      }
    }else if(world===MINE){
      b(-87,-128,174,18,steel);
      if(!opened){
        for(let y=-109;y<-24;y+=17)b(-78,y,156,15,base);
        b(-78,-24,156,17,accent);
        for(let x=-78;x<65;x+=23)p([[x,-24],[x+9,-24],[x+17,-6],[x+8,-6]],ink);
      }
    }else if(world===FLATS){
      if(!opened)for(const d of [-1,1]){
        const stripe=[[-81,-74-d*44],[81,-74+d*44]];
        l(stripe,ink,23);l(stripe,cream,20);c.setLineDash([14,12]);l(stripe,accent,17);c.setLineDash([]);
      }
    }else{
      for(const s of [-1,1]){
        c.save();c.scale(s,1);c.translate(80,0);if(opened)c.scale(.11,1);
        if(world===QUAY) {
          for(let i=0;i<4;i++)l([[-80+i*20,-8],[-60+i*20,-62],[-80+i*20,-123]],pale,5);
          for(let i=0;i<4;i++)l([[-60+i*20,-8],[-80+i*20,-62],[-60+i*20,-123]],steel,5);
          b(-79,-126,79,11,accent);b(-79,-21,79,11,accent);
        }else{
          const woodTint=world===PUB?'#2a6456':world===LAWN?cream:oak;
          for(let x=-80;x<0;x+=16)p([[x,-6],[x,-103],[x+7,-122],[x+15,-103],[x+15,-6]],woodTint);
          b(-80,-98,80,11,woodTint);b(-80,-35,80,11,woodTint);
          beam(-72,-29,-6,-93,world===LAWN?accent:edge,9);
        }
        c.restore();
      }
    }
    return;
  }
  switch(id) {
    case 'trailer': {
      b(-86,-30,172,13,steel);
      tire(-55);tire(-34);
      for(const x of [-84,72]){b(x,-26,5,21,pale);b(x-4,-6,16,6,oak);}
      b(-50,-145,42,19,pale);dots(-46,-138,7,5,steel);
      p([[-97,-35],[-97,-110],[-84,-133],[73,-133],[97,-110],[97,-36]],cream,ink,4);
      for(let y=-116;y<=-42;y+=6)r(-94,y,188,2,'#ac654344');
      b(-96,-67,192,21,'#499c97');r(-96,-62,192,3,light);
      b(-83,-108,86,38,ink);
      for(let x=-82;x<0;x+=28){
        r(x,-107,25,34,blue);
        p([[x,-107],[x+13,-107],[x,-79]],light,null);
      }
      for(const x of [-83,-9])p([[x,-107],[x+10,-107],[x+4,-84],[x+10,-72],[x,-72]],accent);
      b(16,-116,39,81,pale);b(22,-106,27,24,blue);
      r(48,-70,5,10,ink);b(18,-30,38,7,steel);
      b(65,-103,20,27,blue);
      for(let i=0;i<11;i++)b(-94+14*i,-133,13,21,i%2?accent:cream);
      for(const x of [-93,61])r(x,-111,2,100,ink);
      b(82,-54,9,13,accent);break;
    }
    case 'tunnel': {
      b(-98,-152,196,146,steel);
      for(const x of [-87,83]){
        r(x,-135,6,125,base);dots(x,-147,2,4,cream);
      }
      for(let i=0;i<5;i++){
        const w=85-14*i,y=-10-11*i;
        p([[-w,y],[-w,y-w],[-w*.62,y-w*1.52],[w*.62,y-w*1.52],[w,y-w],[w,y]],i%2?'#243c3b':'#354c50',ink,4);
        b(-w*.54,y-w*1.52,w*1.08,6,light);
        for(const s of [-1,1])r(s*(w-5)-1,y-w,3,w*.71,light);
      }
      p([[-14,-64],[14,-64],[68,-7],[-68,-7]],steel,base);
      for(const s of [-1,1]){
        l([[11*s,-60],[53*s,-9]],cream,3);
        b(s*89-6,-109,12,23,accent);
      }
      for(let x=-91;x<84;x+=16)p([[x,-18],[x+9,-18],[x+15,-6],[x+5,-6]],accent);
      glow(c,0,-103,57,light+'47');break;
    }
    case 'manor': {
      const facade=world===PORT?cream:'#e3c194';
      clap(-94,-145,188,136,facade,'#82664466');
      b(-67,-188,14,39,wood);b(-70,-190,20,8,oak);
      p([[-102,-128],[-80,-170],[79,-170],[102,-128]],base);
      for(const x of [-58,47]){
        crown(x,-135,40,'#95634a');
        for(const q of [-13,13])pane(x+q,-98,.84);
      }
      pane(-7,-102,.63,false);
      b(-15,-74,31,62,wood);b(-10,-67,21,24,blue);r(9,-35,4,4,gold);
      for(const x of [-64,-40,40,64])pane(x,-37,.82);
      b(-96,-94,192,17,base);r(-95,-79,190,4,cream);
      for(let x=-88;x<=88;x+=22)if(x)b(x-2,-73,5,66,facade);
      b(-94,-19,188,12,oak);
      for(let j=0;j<3;j++)b(-22-j*2,-20+j*7,44+j*4,5,facade);
      break;
    }
    case 'threshold': {
      for(const s of [-1,1]){
        c.save();c.scale(s,1);
        p([[35,-8],[40,-146],[74,-159],[79,-117],[99,-111],[94,-49],[83,-44],[91,-9]],'#314153');
        for(let x=61;x<90;x+=9)r(x,-111,3,89,'#809a992c');
        b(55,-57,35,3,steel);b(53,-15,39,8,ink);
        b(65,-92,12,18,gold);r(68,-91,6,15,cream);
        glow(c,70,-82,28,'#ffb255a9');c.restore();
      }
      for(const a of [59,53,48,44])b(-a,-104-a,2*a,95+a,a%2?ink:'#865650');
      b(-38,-143,76,134,'#9b1123');
      for(const x of [-32,3])for(const y of [-135,-71]){
        b(x,y,28,52,accent,'#60071a');r(x+1,y+1,26,3,'#ec673f');
        r(x+4,y+6,20,41,'#91162a');
      }
      o(31,-75,5,5,gold,ink);b(-49,-9,98,6,cream);
      glow(c,0,-11,52,'#ff293776');break;
    }
    case 'tower': {
      for(const j of [-1,1,0]) {
        const h=j?151:211,x=j*60;
        for(let i=0;i<3;i++)b(x-28+i*6,-h-i*10,56-i*12,32,'#7f836a');
        b(x-29,-h,58,h-10,'#2f424e');
        for(let k=-22;k<24;k+=12){
          r(x+k,-h,3,h-10,edge);
          for(let y=-h+4;y<-74;y+=12)r(x+k+4,y,6,8,(k+y)%7?light:ink);
        }
      }
      b(-2,-248,4,32,edge);o(0,-248,3,3,accent);
      b(-96,-76,192,66,edge);
      for(let x=-90;x<=66;x+=30){
        b(x,-58,26,50,blue);r(x+11,-58,3,49,gold);
        r(x+3,-53,4,20,light);
      }
      b(-75,-74,150,15,gold);dots(-70,-68,18,8);
      for(const x of [-87,-53,51,86]){
        b(x-4,-59,8,51,'#99815e');
        r(x-1,-57,2,48,cream);
      }
      b(-32,-12,64,10,cream);glow(c,0,-55,74,'#ffce583c');break;
    }
    case 'stairs': {
      stone(c,-95,-172,190,162,'#69383a','#985b42');
      b(-84,-155,168,132,ink);
      b(24,-171,54,46,wood);r(28,-168,44,37,oak);r(64,-149,4,4,gold);
      for(let i=0;i<10;i++)b(19-i*10,-127+6*i,66,7,edge);
      b(-85,-71,156,12,cream);
      for(let i=0;i<9;i++)b(-80+i*12,-59+i*6,67,6,cream);
      for(const [x,y,dir,n] of [[-80,-63,1,10],[-80,-55,-1,12]]){
        for(let i=0;i<=n;i++){
          const a=x+i*11,h=y-i*dir*6;
          r(a,h-34,3,35,ink);
          o(a+6,h-15,4,7,null,ink);
        }
        beam(x,y-35,x+n*11,y-35-n*dir*6,'#7b3726',5);
      }
      for(const [x,y] of [[-80,-63],[30,-123],[52,-8]]){
        b(x-3,y-48,6,45,wood);
        o(x,y-48,5,6,gold,ink);
      }
      b(41,-10,49,7,pale);break;
    }
    case 'pub': {
      const green='#1f5642';
      stone(c,-92,-188,184,179,'#674039','#a45337');
      b(-97,-187,194,12,ink);r(-97,-179,194,3,cream);
      for(const y of [-148,-111])for(let x=-72;x<81;x+=36)pane(x,y,.76,x!==0);
      b(-95,-100,190,93,green);
      sign(-95,-98,190,green);
      for(const x of [-81,-52,30,59]) {
        pane(x+11,-32,1.05);b(x-2,-24,26,10,green);
      }
      b(-17,-72,34,63,wood);pane(0,-41,.83);
      for(const x of [-90,-24,24,90]){b(x-2,-73,5,59,gold);b(x-5,-24,10,13,green);}
      b(-26,-13,52,8,pale);
      beam(-30,-134,30,-134,ink,5);
      for(const x of [-12,12])r(x,-133,2,26,gold);
      o(0,-106,38,23,green,ink,6);o(0,-106,36,21,null,gold,2);
      l([[-24,-98],[-15,-105],[-4,-105],[24,-115]],gold,4);
      l([[-24,-95],[-14,-102]],oak,6);
      break;
    }
    case 'stores': {
      for(const j of [-1,0,1]){
        const x=j*65,h=j<0?154:j?175:145;
        stone(c,x-31,-h,62,h-6,wood,j?oak:'#c39862');
        b(x-33,-h,66,11,cream);
        for(const i of [-14,14])pane(x+i,-98,.81,false);
        b(x-24,-74,48,66,ink);
        p([[x-23,-71],[x+23,-71],[x+11,-50],[x+6,-59],[x-6,-38]],blue,null);
        if(!j){
          for(let i=0;i<7;i++)b(x-32+i*9,-92,9,i===5?9:22,i%2?base:cream);
        }else sign(x-30,-86,60,base);
        for(const s of [-1,1]){
          beam(x-26,-40+20*s,x+26,-40-20*s,s>0?oak:edge,10);
          r(x-23,-41+17*s,3,3,ink);
        }
      }
      break;
    }
    case 'pool': {
      const basin=(w,h,color)=>{
        p([[-w+17,-h],[w-17,-h],[w,-h+23],[w,-29],[w-17,-6],[-w+17,-6],[-w,-29],[-w,-h+23]],color);
      };
      basin(99,140,cream);
      for(let x=-78;x<=78;x+=11)r(x,-137,6,9,accent);
      basin(90,125,'#197ba9');b(-83,-111,166,91,'#2acbdc',blue);
      for(let i=0;i<22;i++) {
        const x=i*41%138-74,y=i*31%80-105;
        l([[x,y],[x+5,y-3],[x+11,y]],light,2);
      }
      for(const x of [44,58]){b(x,-153,3,72,steel);r(x,-150,2,59,cream);}
      for(let y=-129;y<-78;y+=12)b(44,y,17,3,pale);
      b(-99,-92,60,27,'#6958d9');r(-99,-90,57,6,cream);
      o(25,-65,20,27,null,blue,11);o(25,-70,20,27,null,cream,10);
      c.setLineDash([19,18]);o(25,-70,20,27,null,accent,10);c.setLineDash([]);
      break;
    }
    case 'pine':
      b(-20,-123,40,114,wood);
      for(let x=-15;x<18;x+=9)r(x,-72,4,62,oak);
      for(let j=0;j<3;j++){
        const w=96-j*20,y=-33-40*j;
        p([[-w,y],[-w+26,y-27],[-w+11,y-26],[0,y-76],[w-13,y-25],[w-26,y-25],[w,y],[23,y-13],[0,y-2],[-29,y-12]],['#20403b','#365643','#4b724c'][j],ink,4);
        for(let x=-w*.62;x<w*.4;x+=12)l([[x,y-14],[x+10,y-31]],'#aeca675f',5);
      }
      break;
    case 'pump':
      b(-80,-22,141,19,steel);b(-66,-158,113,139,accent);
      b(-71,-162,124,11,oak);b(-51,-140,83,56,cream);
      o(-10,-113,23,21,pale,ink,4);l([[-8,-108],[6,-125]],ink,4);
      b(-40,-73,60,10,ink);dots(-34,-70,5,11);
      l([[43,-94],[80,-100],[87,-36],[77,-23],[62,-25],[61,-111]],ink,11);
      b(56,-135,23,35,steel);r(-58,-78,9,47,'#ffffff3c');
      break;
    case 'stack':
      for(let j=0;j<3;j++)for(let i=0;i<3-j;i++) {
        const x=i*58+j*29-64,y=-34-j*49;
        b(x,-25+y,27,45,wood);
        o(x,y,31,31,wood,ink,4);o(x,y,24,24,edge,oak);
        o(x,y,15,16,null,oak,4);o(x+3,y+1,6,6,wood);
      }
      break;
    case 'shed':
      clap(-87,-133,174,120,oak,wood);
      p([[-98,-117],[-70,-164],[84,-155],[99,-118]],'#846459',ink,4);
      for(let i=0;i<12;i++)l([[-70+i*13,-157+i],[-87+i*16,-120]],'#c5946f',4);
      b(-59,-101,57,89,wood);b(-52,-91,42,38,base);o(-9,-42,5,5,gold);
      pane(42,-46,1.56);break;
    case 'drum':
    case 'barrels':
      for(const x of [38,-44]){
        const y=x>0?-149:-128;
        b(x-39,y,78,111,id==='drum'?accent:oak);
        for(let i=-32;i<32;i+=13)r(x+i,y,4,109,id==='drum'?'#ffdead44':wood);
        for(const z of [y+20,y+79])b(x-42,z,84,10,steel);
        o(x,y,40,17,steel,ink,4);o(x-16,y,7,5,cream,ink);
        o(x,y+111,39,9,ink);
      }
      break;
    case 'coupe':
    case 'wreck':
    case 'van':
    case 'armor': {
      const van=id==='van'||id==='armor',armored=id==='armor';
      const tint=id==='coupe'?'#ffe094':id==='wreck'?accent:armored?'#43515d':cream;
      if(van){
        b(-96,-151,122,128,tint);
        r(-94,-131,116,7,pale);
        for(let y=-107;y<-69;y+=9)r(-89,y,41,4,ink);
      }
      p([[-95,-26],[-95,-69],[-72,-76],[-52,-122],[29,-122],[58,-77],[89,-72],[98,-25]],tint,ink,4);
      if(!van)b(-47,-115,46,36,blue);
      p([[5,-115],[27,-115],[49,-79],[5,-79]],blue);
      p([[9,-111],[23,-111],[9,-88]],pale,null);
      b(-96,-62,188,12,armored?gold:van?accent:wood);
      if(armored){
        b(-81,-137,58,14,steel);
        for(const x of [-70,-46,-22]){b(x,-103,14,9,ink);r(x,-102,11,3,light);}
        b(50,-34,41,7,steel);
        for(let x=10;x<40;x+=8)r(x,-114,4,35,ink);
        for(let x=-95;x<84;x+=19)p([[x,-62],[x+10,-62],[x+16,-50],[x+5,-50]],ink);
        tire(-11,-25,23);
      }
      b(79,-74,15,13,cream);b(79,-35,19,9,steel);
      for(const x of [-60,59])tire(x,-25,23);
      if(id==='wreck'){
        for(let i=0;i<6;i++)l([[-24,-98],[-24+17*Math.cos(i),-98+17*Math.sin(i)]],cream,2);
        for(let i=0;i<3;i++)l([[-39+i*14,-77],[-24+i*14,-37]],ink,4);
      }
      break;
    }
    case 'tent':
      p([[-94,-12],[-34,-154],[23,-160],[93,-14]],'#7e8642',ink,4);
      p([[-72,-14],[12,-151],[78,-13]],'#9aa155');
      p([[-51,-14],[11,-139],[47,-13]],ink);
      p([[11,-139],[72,-19],[57,-31],[14,-67]],edge);
      for(const i of [-1,1])l([[9,-147],[i*99,-3]],cream,4);
      break;
    case 'fence':
    case 'cage': {
      const metal=id==='cage',tint=metal?steel:world===LAWN?cream:oak;
      for(let x=-96;x<=70;x+=24){
        const y=-157+(x%5)*3;
        p([[x,-9],[x,y+16],[x+8,y],[x+16,y+16],[x+16,-9]],tint,ink,4);
      }
      if(world===LOOP)beam(-84,-27,80,-119,wood,14);
      for(const y of [-120,-49]){
        b(-97,y,193,14,metal?ink:wood);dots(-90,y+4,8,24);
      }
      if(metal)b(-14,-80,30,31,accent);
      break;
    }
    case 'tubes':
      for(let x=-60;x<=60;x+=60) {
        b(x-28,-144,56,126,steel);
        o(x,-144,28,12,pale,ink);r(x-18,-133,6,111,pale);
        o(x,-108,17,18,ink,base,5);o(x-4,-113,6,6,blue);
        for(const y of [-77,-29])b(x-29,y,58,7,blue);
      }
      b(-96,-64,192,15,oak);r(-93,-62,184,3,gold);
      for(const x of [-60,0,60])b(x-5,-70,10,23,wood);
      break;
    case 'desk':
      b(-90,-97,180,90,blue);
      for(const x of [-83,3]){
        b(x,-151,79,79,steel);b(x+8,-142,63,59,ink);
        for(let j=0;j<6;j++)r(x+12,-135+8*j,24+(j*17)%30,3,light);
      }
      p([[-94,-72],[94,-72],[100,-37],[-100,-37]],pale);
      for(let i=0;i<10;i++)for(let j=0;j<3;j++)r(-85+i*11,-67+9*j,8,6,ink);
      for(let i=0;i<3;i++)o(40+i*18,-56,6,6,gold,ink);
      break;
    case 'tank':
      b(-78,-168,156,150,'#164643');
      b(-64,-136,128,95,'#409282',base);
      r(-58,-135,15,92,'#c7faeb77');
      for(let i=0;i<11;i++)o((i*37)%95-44,-48-i*8,3+i%5,3+i%5,null,light,2);
      for(const y of [-164,-39]){b(-93,y,186,25,steel);dots(-85,y+10,9,19);}
      b(-99,-16,198,16,blue);break;
    case 'vent':
      b(-95,-169,190,163,steel);o(0,-89,81,76,ink,pale,4);
      at(c,0,-89,()=>{
        for(let k=0;k<6;k++){
          c.rotate(TAU/6);
          p([[0,0],[4,-61],[35,-54],[32,-30]],steel);
        }
        o(0,0,22,22,blue,ink);o(0,0,8,8,pale);
      });
      for(let j=-54;j<60;j+=26)r(-84,-89+j,168,4,pale);
      break;
    case 'locker':
      for(let x=-94;x<66;x+=63){
        b(x,-161,59,153,blue);
        for(let j=0;j<3;j++)r(x+9,-148+j*8,42,4,ink);
        b(x+11,-114,36,12,cream);b(x+43,-88,7,19,steel);
      }
      break;
    case 'cot':
    case 'crib':
      for(const x of [-80,80]){
        b(x-6,-123,12,112,steel);
        if(id==='cot')tire(x,-11,11);
      }
      b(-91,-120,182,89,id==='cot'?light:blue);
      b(-83,-116,45,68,cream);
      for(let j=0;j<6;j++)r(-28+j*18,-116,5,77,'#fff2d352');
      if(id==='crib'){
        for(let x=-89;x<96;x+=15)b(x,-111,5,81,cream);
        b(-96,-119,192,12,cream);b(-96,-42,192,16,cream);
      }else b(-92,-42,184,12,steel);
      break;
    case 'oak':
      for(const x of [-48,0,41])beam(2,-24,x,-107,wood,18);
      b(-14,-42,31,37,wood);r(-12,-37,6,28,oak);
      for(let i=0;i<9;i++){
        const x=66*Math.cos(i*2.7),y=-114+32*Math.sin(i*2.7);
        o(x,y,32,31,base,ink,3);o(x-5,y-6,26,22,'#697843');o(x-11,y-17,14,9,'#929953');
        if(world===PORT)for(let k=0;k<4;k++)r(x-26+k*8,y+12,3,29+(i+k)%5*6,'#a4ae89');
      }
      break;
    case 'totem':
      l([[-76,-161],[0,-110],[76,-161]],wood,14);
      p([[-69,-110],[-32,-135],[43,-124],[84,-69],[53,-14],[-17,-2],[-75,-41]],'#b8a78c',ink,5);
      o(0,-72,19,17,null,wood,6);
      at(c,0,-72,()=>{
        for(let j=0;j<4;j++){c.rotate(TAU/4);l([[-21,-42],[0,-30],[21,-42]],wood,6);r(-3,-48,6,33,wood);}
      });
      break;
    case 'diner':
      p([[-97,-11],[-97,-110],[-79,-142],[78,-142],[97,-110],[97,-11]],pale,ink,4);
      for(let i=0;i<6;i++)b(-90+i*30,-105,28,51,blue);
      for(let i=0;i<4;i++)b(-84+i*45,-76,32,20,accent);
      sign(-95,-133,190,accent);
      for(let j=0;j<4;j++)r(-92,-46+9*j,184,4,steel);
      b(24,-101,40,89,ink);b(28,-95,32,52,light);
      break;
    case 'lamp':
      b(-91,-12,182,12,ink);
      l([[-55,-12],[-55,-172],[-8,-186],[46,-156],[24,-127]],ink,12);
      o(23,-133,18,17,null,gold,6);
      p([[-30,-108],[24,-135],[81,-105],[68,-44],[-11,-44]],accent,ink,5);
      for(let x=-15;x<70;x+=31)r(x,-103,6,58,gold);
      glow(c,23,-77,66,'#ff4328c5');
      b(-33,-114,115,13,oak);b(-17,-44,93,13,oak);
      break;
    case 'clock':
      b(-58,-131,116,123,wood);crown(0,-137,83,wood);
      b(-43,-86,86,66,ink);r(-4,-91,7,41,gold);
      o(0,-47,19,16,gold);
      o(0,-122,45,40,cream,ink,5);
      for(let j=0;j<12;j++)o(Math.cos(TAU*j/12)*36,-122+Math.sin(TAU*j/12)*32,3,3,ink);
      l([[-21,-139],[0,-122],[28,-125]],ink,5);
      b(-70,-12,140,12,oak);break;
    case 'piano':
      for(const x of [-77,77])b(x,-78,10,75,wood);
      p([[-91,-71],[-82,-173],[97,-84]],'#4d2839',ink,5);
      l([[-78,-164],[78,-91]],oak,4);
      b(-98,-89,196,47,ink);
      for(let i=0;i<23;i++){
        r(-91+i*8,-76,7,28,cream);
        if(i%7!==2&&i%7!==6)r(-87+i*8,-76,6,14,ink);
      }
      for(const x of [-10,10])b(x,-39,8,23,gold);
      break;
    case 'mirror':
      b(-84,-13,168,10,wood);for(const x of [-73,72])b(x,-105,9,99,oak);
      o(0,-97,71,79,oak,ink,5);o(0,-97,60,69,blue,gold,4);
      p([[-52,-89],[12,-158],[31,-147],[-45,-64]],light,null);
      l([[-33,-51],[49,-132]],pale,7);
      for(const i of [-1,0,1])o(27*i,-165+Math.abs(i*9),8,8,gold,ink);
      break;
    case 'chair':
      b(-76,-163,152,123,accent);b(-81,-60,162,52,wood);
      for(let x=-52;x<54;x+=26)for(let y=-148;y<-81;y+=27)o(x,y+(x%52?12:0),4,4,gold);
      for(const x of [-74,74]){
        o(x,-66,21,30,accent,ink,4);b(x-7,-19,14,18,gold);
      }
      b(-59,-71,118,38,accent);break;
    case 'mast':
      b(-86,-23,106,20,steel);
      for(const x of [-61,-14])b(x,-158,9,142,accent);
      for(let y=-155;y<-36;y+=30){
        l([[-55,y],[-9,y+29]],accent,5);l([[-55,y+29],[-9,y]],accent,5);
      }
      beam(-84,-131,90,-182,accent,10);
      beam(-34,-102,56,-170,accent,6);
      r(80,-178,4,103,pale);
      l([[82,-81],[82,-67],[65,-59],[76,-47],[96,-55]],ink,8);
      b(-79,-148,65,41,accent);b(-73,-141,49,22,blue);break;
    case 'shacks':
      for(let j=0;j<2;j++){
        const x=-96+91*j,y=-132+j*25;
        b(x,y,97,-y-9,steel);
        for(let i=0;i<9;i++)r(x+i*10+4,y,4,-y-10,base);
        b(x+66,y-46,13,51,wood);
        p([[x-4,y+11],[x+36,y-15],[x+102,y+2],[x+102,y+14]],oak);
        p([[x+25,y-9],[x+62,y-5],[x+78,y+29],[x+51,y+19],[x+36,y+25]],'#4e8688');
        b(x+11,y+34,49,29,ink);dots(x+14,y+43,6,7,gold);
      }
      break;
    case 'ferry':
      b(-58,-98,114,64,pale);
      for(const x of [-41,21]){
        b(x,-156,23,60,ink);r(x,-145,23,12,accent);
      }
      b(-69,-108,135,13,cream);
      for(let x=-46;x<43;x+=24)b(x,-85,16,19,blue);
      p([[-99,-63],[97,-63],[64,-14],[-83,-14]],'#294d70',ink,4);
      l([[-94,-50],[87,-50]],pale,5);
      for(let x=-66;x<62;x+=29)o(x,-33,6,7,ink,steel);
      break;
    case 'crate':
      for(const x of [-88,-10]){
        const y=x===-88?-158:-101;
        b(x,y,99,89,oak);
        for(let i=0;i<4;i++)r(x+1,y+17*i,95,3,wood);
        beam(x+6,y+5,x+91,y+81,edge,9);beam(x+6,y+81,x+91,y+5,edge,9);
        b(x+60,y+5,25,24,cream);
      }
      break;
    case 'boxes':
      b(-97,-164,194,152,wood);
      for(let i=0;i<3;i++)for(let j=0;j<4;j++) {
        const x=-92+i*62,y=-158+j*35;
        b(x,y,58,33,'#b97743');r(x+5,y+5,46,5,ink);
        r(x+6,y+15,29,11,cream);o(x+47,y+20,4,4,ink);
      }
      break;
    case 'door':
      b(-84,-165,168,158,oak);b(-73,-157,146,29,blue);
      for(let x=-50;x<52;x+=25)r(x,-157,6,29,ink);
      b(-70,-124,140,116,wood);
      for(const x of [-58,5])for(const y of [-110,-60])b(x,y,50,40,wood,oak);
      b(56,-93,9,34,gold);o(53,-79,7,7,gold,ink);
      b(-21,-128,42,19,gold);r(-3,-124,5,11,ink);
      break;
    case 'lift':
      b(-94,-150,188,140,wood);b(-70,-126,125,116,ink);
      o(-5,-148,40,26,cream,ink,4);
      l([[-4,-139],[11,-165]],ink,4);
      b(-80,-146,145,16,oak);
      for(let x=-65;x<44;x+=21)for(const d of [0,20])
        l([[x+d,-128],[x+20-d,-70],[x+d,-13]],steel,4);
      for(const y of [-87,-65])o(76,y,8,7,gold,ink);
      break;
    case 'shutter':
      b(-92,-142,184,121,oak);
      pane(0,-37,3);
      for(const x of [-88,43]){
        b(x,-136,42,109,'#396153');
        for(let i=0;i<10;i++)r(x+4,-131+i*10,34,4,'#82ac88');
      }
      b(-100,-19,200,11,cream);
      break;
    case 'hose':
      l([[-65,-17],[-65,-159],[24,-159],[39,-15]],steel,9);
      o(-15,-81,77,66,ink);
      for(let i=1;i<=5;i++)o(-15,-81,13*i,12*i,null,accent,9);
      o(-15,-81,17,17,pale,ink);
      l([[2,-17],[71,-17],[71,-99]],accent,12);
      b(58,-110,27,42,gold);b(62,-142,19,27,steel);
      break;
    case 'cart':
      for(const x of [-60,59])tire(x,-19,16);
      b(-89,-48,176,13,pale);
      l([[52,-49],[83,-143],[100,-143]],steel,10);
      b(-88,-126,145,76,accent);
      r(-26,-116,19,54,cream);r(-50,-98,66,16,cream);
      break;
    case 'terrace':
      for(const x of [-93,0]){
        stone(c,x,-142,92,134,wood,'#a35844');
        b(x+20,-188,18,44,oak);
        p([[x-4,-126],[x+6,-165],[x+85,-165],[x+95,-126]],'#46505f');
        for(const a of [23,65])pane(x+a,-88,1,false);
        b(x+7,-71,50,58,cream);
        pane(x+31,-26,1.34);b(x+62,-70,24,60,'#2d4a3a');
      }
      break;
    case 'phone':
      o(0,-145,81,29,accent,ink,4);
      b(-83,-148,166,141,accent);b(-66,-143,132,20,cream);
      for(let x=-62;x<54;x+=43)for(let y=-115;y<-17;y+=25)b(x,y,36,19,blue);
      l([[18,-98],[-26,-98],[-26,-61],[6,-61]],ink,10);
      b(-91,-11,182,11,ink);break;
    case 'shop':
      stone(c,-93,-140,186,133,wood,oak);
      b(-83,-102,95,67,blue);b(25,-102,51,92,cream);b(33,-94,35,54,blue);
      for(let i=0;i<11;i++)b(i*18-98,-131,18,i%2?34:38,i%2?accent:cream);
      b(-92,-46,117,41,wood);
      for(let i=0;i<5;i++)o(-79+i*22,-46,11,12,i%2?'#9cb545':gold,ink);
      break;
    case 'bins':
      for(const x of [-92,-5]){
        const y=x===-92?-150:-122;
        p([[x,y],[x+92,y],[x+83,y+101],[x+8,y+101]],'#357153',ink,4);
        for(const h of [14,74])tire(x+h,y+108,9);
        b(x-4,y-8,96,23,'#528452');
        for(let j=0;j<6;j++)r(x+j*14+4,y-8,4,15,base);
        b(x+18,y+28,44,8,pale);
      }
      break;
    case 'bell':
      b(-71,-122,142,115,edge);
      p([[-88,-120],[0,-215],[88,-120]],'#567b62',ink,5);
      r(-65,-125,131,5,cream);o(0,-82,47,38,ink);
      r(-47,-81,94,53,ink);
      o(0,-45,10,9,oak);
      p([[-16,-100],[16,-100],[22,-62],[34,-48],[-34,-48],[-22,-62]],gold);
      for(const y of [-132,-28])b(-88,y,176,13,cream);
      break;
    case 'bungalow':
      clap(-90,-115,180,105,'#f99344','#964527');
      b(31,-162,20,47,accent);
      p([[-99,-97],[0,-174],[99,-97]],'#008b91',ink,5);
      l([[-96,-104],[0,-176],[96,-104]],light,7);
      b(-20,-79,41,68,accent);
      for(const x of [-55,55])pane(x,-39,1.43);
      b(-29,-18,58,12,cream);break;
    case 'palm':
      beam(-15,-9,12,-114,oak,24);
      for(let i=0;i<7;i++)r(-23+3*i,-19-11*i,20,5,wood);
      for(const [x,y] of [[-94,-157],[-93,-83],[16,-188],[90,-165],[96,-90],[-57,-50],[55,-50]]){
        const m=(x+12)/2,n=(y-117)/2;
        p([[12,-114],[m,n-39],[x,y],[m,n-3],[m-4,n+6]],'#39c877',ink,4);
        l([[12,-114],[m,n-19],[x,y]],'#d0f66f',3);
      }
      for(const x of [-17,5,27])o(x,-109,12,12,'#632e54',ink);
      break;
    case 'grill':
      for(const x of [-68,68]){beam(x,-15,0,-103,steel,8);tire(x,-14,12);}
      o(0,-107,80,54,accent,ink,4);o(0,-126,81,32,ink,pale,5);
      for(let i=-5;i<=5;i++){
        const h=28-i*i*.62;r(i*13,-126-h,4,h*2,steel);
      }
      b(73,-120,25,12,ink);break;
    case 'hedge':
      b(-88,-124,175,113,'#237543');
      for(let i=0;i<13;i++){
        const x=i*43%149-72,y=-135+i%4*29;
        o(x,y,24,27,i%2?'#5ea949':'#76c745');
        if(i%3===0){o(x,y,15,13,accent);o(x,y,6,6,gold);}
      }
      break;
    case 'mower':
      l([[29,-68],[72,-160],[96,-160]],ink,11);
      l([[29,-68],[72,-160],[96,-160]],steel,6);
      b(-56,-116,77,54,steel);b(-50,-124,67,12,ink);
      for(let i=0;i<5;i++)r(-50+i*13,-101,7,26,ink);
      b(-92,-70,158,40,accent);
      for(const x of [-69,-43,26,56])tire(x,-27,22);
      break;
    case 'float':
      o(0,-64,66,38,null,ink,54);o(0,-85,66,38,null,ink,54);
      o(0,-64,66,38,null,'#ad3f74',46);o(0,-85,66,38,null,cream,45);
      c.setLineDash([41,39]);o(0,-85,66,38,null,accent,45);c.setLineDash([]);
      l([[-68,-82],[-60,-102],[-32,-113]],'#ffffff',7);break;
    case 'spray':
      for(const x of [-84,-49,-17,22,50,92]){
        l([[0,-46],[x*.5,-133],[x,-158]],light,4);
        o(x,-163,4,6,pale);
      }
      for(let i=0;i<3;i++)o(-32,-13-i*7,53,12,null,'#23884d',6);
      b(-43,-47,86,24,'#2189d8');b(-11,-64,22,18,pale);break;
  }
}
