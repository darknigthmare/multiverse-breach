// Ten original stage districts. A footprint, its studio brief and the
// prop used both on the ground and in the atlas share one permanent id.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, cream, gold, ink, rect, line, poly, oval, glow, at, floor, stone } from './mosaicFacadeBrushes.js';

const OFFICE='Ado', SCHOOL='Another', MILL='Bella Poarch', ARCHIVE='Bible Black';
const YELLOW='Billie Eilish', SCREEN='Black Eyed Peas', COURTS='Blackpink';
const PRISM='Daft Punk', TIDE='Gorillaz', STANDS='Guns N Roses';

function district(world,{course,rings,relays,blocks,ways,brief}){
  return {
    plan(){
      return {
        flow:run(...STREET_ROUTES[world].slice(3), ...rings.map(n=>course[n])),
        sites:[site('A',...relays[0]),site('B',...relays[1])],
        landmarks:blocks.map(([id,x,y,w,h])=>block(id,id==='pass'?'gate':h>=140?'tower':'kiosk',x,y,w,h)),
        paths:[path('course',66,...course),...ways.map(([id,w,...points])=>path(id,w,...points))]
      };
    },
    sprites:Object.fromEntries(blocks.map(([id,,,,,description])=>[id,description])),
    brief,ground,prop,air
  };
}

export default {
  [OFFICE]:district(OFFICE,{
    course:[[79,607],[79,267],[260,104],[424,104],[578,258],[753,85],[924,256],[1113,91],[1267,245],[1455,245],[1587,113],[1740,245]],
    rings:[1,3,4,5,7],
    relays:[[260,104,'Archives de la tour ouest','West tower archives'],[1573,1040,'Rampe du dernier métro','Last train ramp']],
    blocks:[
      ['booth',214,388,144,210,'Loge de nuit. Vitrine cyan protégée par un auvent de tôle noire, horloge à pointe rouge et grand volet de sûreté à demi baissé.'],
      ['stairs',373,435,96,164,'Escalier de secours. Trois volées métalliques en zigzag, passerelles rouges et barreaux clairs entre les montants sombres.'],
      ['west',586,410,195,206,'Tour des archives. Deux retraits successifs de verre indigo parcourus de bandeaux bleus, deux antennes et porche à degrés.'],
      ['bay',866,446,297,146,'Baie graphique. Passerelle vitrée aux poutres biseautées entre deux culées. Un éclair ivoire fracture l’aplat écarlate derrière les meneaux.'],
      ['east',1164,431,218,156,'Tour du dernier bureau. Façade de verre violet à haute corniche oblique, une seule baie jaune dans les rangées de fenêtres éteintes.'],
      ['pass',1410,411,143,45,'Contrôle des ascenseurs. Deux portiques en acier sombre à témoins verticaux. Replier la double barrière de verre écarlate derrière les montants à l’ouverture.'],
      ['lifts',1604,445,181,146,'Batterie de monte-charges. Deux baies bleues surmontées de chevrons lumineux opposés et de plaques rouges émaillées.'],
      ['signal',1585,637,107,148,'Signal des coursiers. Feu de circulation rouge dans une boîte à trois optiques, sur un fin fût d’acier piqué de blanc.'],
      ['delivery',233,618,211,118,'Fourgon des bureaux. Petit utilitaire carmin de profil, nez biseauté et caisses d’archives sous une bâche marine.'],
      ['copier',236,901,175,148,'Photocopieuse du hall. Empilement de bacs ivoire, couvercle bleu relevé et ligne cyan sur la vitre.'],
      ['coffee',560,896,161,96,'Distributeur de café. Colonne rouge à vitrine bleue montrant trois étages de canettes et fente de livraison sombre.'],
      ['desk',1101,918,184,121,'Bureau après minuit. Table aux pieds de fer, lampe articulée à lumière dorée et piles de chemises cartonnées retenues par des élastiques.'],
      ['rack',1385,910,124,113,'Répartiteur du métro. Armoire à traverses noires entre deux panneaux violets, cordons de brassage en boucles et fins voyants de couleur.'],
      ['kiosk',1645,893,120,87,'Bouche du métro. Escalier entre deux garde-corps bleus, caisson blanc sur barreau rouge au-dessus des marches profondes.']
    ],
    ways:[
      ['ring',61,[79,607],[79,946],[173,1040],[1740,1040],[1740,245]],
      ['fire',44,[457,137],[457,547]],['mail',54,[698,139],[698,555]],
      ['mezzanine',60,[1037,157],[1037,556]],['badge',73,[1410,245],[1410,546]],
      ['street',68,[79,533],[450,533],[716,555],[1040,555],[1410,546],[1740,546]],
      ['lane',76,[79,785],[457,785],[693,686],[938,686],[1184,773],[1740,773]],
      ['arc',52,[457,533],[457,785],[376,866],[376,1040]],
      ['bolt',62,[698,555],[918,619],[780,701],[1038,803],[980,803],[980,1040]],
      ['rush',44,[1037,556],[1037,719],[1130,754]],
      ['dock',51,[1410,546],[1410,773],[1250,809],[1250,1040]],
      ['station',55,[1410,773],[1512,875],[1512,1040]]
    ],
    brief:'Entre deux tours de bureaux, une passerelle de verre rouge éclaire en contrebas le parvis en éclair. La tour de l’est ne garde qu’une baie jaune. Au nord, le toit en dents de scie dessert les ascenseurs. Au sud, les voies du courrier se séparent devant l’escalier du métro.'
  }),
  [SCHOOL]:district(SCHOOL,{
    course:[[97,281],[411,281],[411,100],[662,100],[662,243],[968,243],[1220,243],[1220,98],[1471,98],[1471,282],[1740,282]],
    rings:[1,2,4,5,6],
    relays:[[97,281,'Préau de l’aile des sciences','Science wing courtyard'],[1665,1036,'Vestiaire du gymnase','Gym cloakroom']],
    blocks:[
      ['glass',230,153,227,137,'Galerie des sciences. Vitrine en pin gris, fioles d’émeraude et petit appareil en laiton alignés derrière de fins croisillons.'],
      ['sink',544,181,125,94,'Lavabos du palier. Trois robinets en col de cygne au-dessus d’une auge blanche tachée de rouille et de carreaux verts fêlés.'],
      ['lockers',1570,161,133,141,'Casier des chaussures. Colonne de niches ocre à montants clairs, chaussons blancs par paires et une case vide.'],
      ['music',222,439,191,136,'Salle de musique. Deux châssis de bois vert, rideaux plissés et clavier d’un piano droit visible à travers la baie.'],
      ['pass',414,428,124,43,'Grille du préau. Deux vantaux de fer rouillé en croisillons. Replier la grille en accordéon contre les poteaux à l’ouverture.'],
      ['roll',555,431,111,113,'Présences de l’aile ouest. Cadre de bois verni, colonnes de fiches ivoire ponctuées de pastilles rouges et patère à gauche.'],
      ['landing',846,440,301,145,'Palier de la 3-3. Long châssis en bois, carreaux laiteux et porte coulissante entrouverte sur le tableau vert. Petite plaque de classe au-dessus du rail.'],
      ['empty',1115,441,121,126,'Chaise vide. Assise de bois miel sur tube de métal terne, dossier étroit et ombre portée de quatre pieds sur le parquet.'],
      ['quiet',1388,431,110,142,'Porte muette. Baie close de bois noir, vitrage dépoli en partie haute, plaque manquante révélée par une marque pâle.'],
      ['board',1591,440,185,137,'Présences de l’aile est. Mur de fiches de bois sous une traverse d’acajou, une encoche sombre au troisième rang.'],
      ['clock',241,636,104,121,'Horloge du couloir. Fût octogonal de bois à grand cadran crème, balancier de cuivre derrière une vitre étroite.'],
      ['piano',1563,655,224,121,'Piano de l’annexe. Grand meuble de laque couleur prune avec clavier découvert, pupitre ajouré et deux pédales.'],
      ['stairs',250,925,221,117,'Escalier des vestiaires. Paliers de ciment à nez de marche jaune et rampe de fer vert qui fléchit en son milieu.'],
      ['table',635,919,195,105,'Salle des professeurs. Bureau long à double caisson vert, registre ouvert et tampon à poignée rouge au coin gauche.'],
      ['cupboard',1152,920,201,108,'Armoire du couloir bas. Meuble haut et étroit de pin sombre aux portes vitrées, liasses de feuilles grisées sur quatre étagères.'],
      ['gym',1493,907,174,114,'Vestiaire sportif. Trois casiers métalliques à fentes d’aération et banc de bois bas, deux ballons rouge et blanc sous le siège.']
    ],
    ways:[
      ['west',58,[97,281],[97,1036],[1740,1036],[1740,245]],
      ['run',82,[97,555],[1740,555]],['return',82,[97,803],[1740,803]],
      ['screen',57,[411,281],[411,803],[411,1036]],['lab',57,[662,243],[662,555]],
      ['hinge',40,[1037,243],[1037,555]],['east',57,[1220,243],[1220,555],[1220,803]],
      ['niche',48,[1471,282],[1471,555]],['clock',47,[316,555],[316,803]],
      ['quiet',54,[1324,555],[1324,1036]],['middle',56,[836,555],[836,1036]],
      ['gallery',51,[411,704],[1324,704]]
    ],
    brief:'Deux ailes parallèles de parquet ciré encadrent une galerie de fenêtres dépolies. Le couloir de la 3-3 relie deux tableaux de présence différents. Une chaise vide et la trace d’une plaque absente marquent le palier. L’aile basse contourne le bureau des professeurs jusqu’au gymnase.'
  }),
  [MILL]:district(MILL,{
    course:[[1740,245],[1554,245],[1392,83],[1102,83],[951,234],[733,234],[581,82],[356,82],[192,246],[93,246]],
    rings:[1,2,3,4,5],
    relays:[[1420,111,'Passerelle des bobines','Spool gantry'],[321,1034,'Accès des teinturiers','Dye shop entrance']],
    blocks:[
      ['drum',190,404,103,158,'Tambour d’apprêt. Cuve courte à cercles de laiton, volant de fonte en étoile et trois tuyaux de couleur pastel.'],
      ['dye',383,351,165,231,'Cuves de teinture. Trois hauts cylindres translucides sur un socle riveté, liquides cyan, framboise et miel alimentés par le haut.'],
      ['arm',602,423,162,165,'Bras de montage. Épaule articulée jaune sur embase roulante, deux coudes noirs, pince ouverte au-dessus du tapis.'],
      ['line',878,443,303,143,'Chaîne des mannequins. Trois bustes de couture en bois sur tiges, gilets boutonnés rose, bleu et ivoire, convoyeur à rouleaux et rail supérieur à crochets.'],
      ['press',1172,356,167,278,'Presse à boutons. Cadre de fonte vert d’eau, gros piston de cuivre, lit d’acier zébré et boîtier de contrôle latéral.'],
      ['spool',1398,361,114,189,'Dévidoir supérieur. Paire de bobines de fil rose pâle et framboise entre quatre flasques de cuivre, guide-fil courbe.'],
      ['pass',1543,423,126,40,'Portillon de contrôle. Battants rayés en diagonale jaune et anthracite, feux suspendus aux deux extrémités. Faire rentrer les battants dans les caissons latéraux à l’ouverture.'],
      ['cage',1666,419,70,152,'Casier des rebuts. Bac grillagé de métal bleu, ressorts, boutons et petits cônes de fil derrière les mailles.'],
      ['carts',248,632,245,118,'Chariots de confection. Deux bacs verts sur roulettes noires, chargés de rouleaux de tissu assortis aux gilets.'],
      ['case',1574,642,208,129,'Poste d’emballage. Cartons bruns pliés sur un tapis de rouleaux, grande boîte ouverte aux rabats roses et étiquette blanche.'],
      ['boiler',182,894,133,164,'Chaudière de l’atelier. Grand corps de cuivre à rainures, cadran blanc à secteur rouge et serpentins latéraux.'],
      ['sample',526,927,218,110,'Table de coupe. Plateau ivoire à bord gradué, ciseaux ouverts et patrons de papier jaune sur drap framboise.'],
      ['sew',1104,918,194,115,'Poste de couture. Machine de métal bleu à grand volant, bobine supérieure et ruban rose sous le pied presseur.'],
      ['crane',1395,911,145,124,'Palan de maintenance. Chèvre à traverse boulonnée, poulie jaune et câble torsadé terminé par un crochet de cuivre.'],
      ['crate',1663,909,110,111,'Lot de livraison. Trois caisses de tôle ondulée vert pastel cerclées de bandes noires et de scellés roses.']
    ],
    ways:[
      ['service',74,[93,246],[63,276],[63,1034],[1740,1034],[1740,245]],
      ['assembly',64,[63,535],[1740,535]],['finishing',67,[63,753],[1740,753]],
      ['rail',44,[395,644],[1418,644]],['apron',45,[395,535],[395,753]],
      ['return',56,[1418,535],[1418,753]],['vats',46,[271,168],[271,535]],
      ['supply',47,[499,82],[499,535]],['hook',47,[706,207],[706,535]],
      ['pack',46,[1057,128],[1057,535]],['mill',51,[1304,83],[1304,535]],
      ['check',56,[1543,235],[1543,535]],['piston',54,[1057,535],[1057,753]],
      ['rack',61,[321,753],[321,1034]],['cut',67,[706,535],[706,1034]],
      ['cord',55,[1268,753],[1268,1034]],['dock',54,[1533,753],[1533,1034]]
    ],
    brief:'Deux convoyeurs parallèles traversent la fabrique. Le bras articulé désigne les bustes de couture habillés sur la chaîne du haut. De courtes allées de maintenance relient les cuves, la presse et les postes de couture. Les rouleaux de la seconde ligne vont vers l’emballage à l’est.'
  }),
  [ARCHIVE]:district(ARCHIVE,{
    course:[[1740,245],[1370,245],[1255,129],[1121,71],[784,71],[629,133],[519,246],[285,246],[93,402]],
    rings:[2,3,4,5,7],
    relays:[[285,246,'Pupitre des entrées','Accession desk'],[1512,794,'Index de la crypte','Crypt index']],
    blocks:[
      ['boxes',205,142,159,99,'Cotes en attente. Trois boîtes de cuir brun marquées de cartouches en laiton et empilées en quinconce dans une niche.'],
      ['index',256,451,149,118,'Fichier ancien. Dix-huit tiroirs à poignée de cuivre, étiquettes couleur os et feuillet dépassant à droite sous la corniche.'],
      ['pass',429,426,110,43,'Grille des consultations. Barreaux de fer noir à pointes de laiton, disque serti de violet au centre. Scinder le disque et rabattre chaque demi-grille sur son pilier à l’ouverture.'],
      ['oak',600,421,157,179,'Rayonnage extérieur. Deux travées sous des arcs de chêne, registres de cuir brun, une série de dos grenat à filets dorés.'],
      ['case',828,235,111,102,'Vitrine des sceaux. Couverture à large serrure sous une cloche de cristal mauve à reflets verticaux, socle de velours.'],
      ['sealed',945,444,247,141,'Escalier scellé du sous-sol. Arche de basalte veinée de mauve, marches plongeantes derrière deux chaînes croisées et grand médaillon de bronze. Rosace de verre violet au sommet.'],
      ['lamp',1172,343,58,208,'Veilleuse des réserves. Haute hampe de bronze torsadée et grosse lanterne à facettes de verre améthyste sous un chapeau pointu.'],
      ['scroll',1354,428,66,156,'Dévidoir des inventaires. Parchemin ivoire déroulé entre deux cylindres de chêne noir, lignes à l’encre et cachet carmin.'],
      ['royal',1559,413,197,173,'Rayonnage des registres. Trois tablettes à colonnettes, grands livres indigo debout entre des dos ivoire, fermoirs de cuivre et chaînette pendante.'],
      ['safe',1539,661,143,102,'Coffre des clefs. Blindage bleu nuit, pentures de bronze et barillet à trois cercles concentriques, pied de granit.'],
      ['desk',252,646,220,117,'Table de dépouillement. Plateau noir à incrustations, registre ouvert à ruban rouge et bougie basse qui éclaire le bord des pages.'],
      ['ledger',959,660,89,86,'Registre sous clé. Livre pourpre relié de deux larges brides de métal et d’une serrure dorée sur un lutrin de pierre.'],
      ['lyre',259,927,185,120,'Rayonnage des dons. Deux niches de bois sombre en ogive, livres de cuir safran séparés par un vase aux anses recourbées.'],
      ['wheel',605,927,133,117,'Roue de lecture. Grand octogone de bois à rayons, petits plateaux inclinés portant des cahiers clairs autour de la jante.'],
      ['press',1133,920,147,111,'Presse du relieur. Vis de bronze à long levier, deux forts montants de bois et bloc de papier ivoire sous la traverse.'],
      ['chest',1392,913,172,111,'Malle aux minutes. Coffre bombé de bois brun à ferrures en croisillons et écu central de métal luisant.'],
      ['bell',1662,916,92,118,'Cloche du gardien. Petite cloche en bronze patiné avec battant saillant et support arqué sur caisson de bois sombre.']
    ],
    ways:[
      ['arcade',62,[93,402],[93,952],[126,1038],[1501,1038],[1740,1017],[1740,245]],
      ['outer',71,[93,514],[312,553],[550,553],[717,649],[814,783],[1105,783],[1237,649],[1368,550],[1740,550]],
      ['vestibule',57,[429,246],[429,553],[429,789],[412,1038]],
      ['galleries',58,[93,787],[429,789],[670,789],[814,783],[1105,783],[1287,794],[1740,794]],
      ['circlet',58,[717,649],[827,557],[1095,557],[1237,649]],
      ['back',52,[712,113],[712,334],[800,334],[1073,334],[1073,71]],
      ['clave',52,[764,334],[764,609]],['chains',48,[1073,334],[1110,362],[1110,574]],
      ['porch',57,[1255,129],[1255,273],[1420,312],[1420,550],[1420,794]],
      ['press',57,[1105,783],[1258,812],[1258,903],[1258,1038]],
      ['aisle',63,[814,783],[747,876],[747,1038]],
      ['index',43,[550,553],[550,789]],['seal',46,[1512,794],[1554,839],[1554,1034]]
    ],
    brief:'Une paire d’anneaux de consultation s’ouvre autour du lutrin et de l’escalier scellé. Les dos grenat, ivoire et indigo découpent les rayonnages dans le basalte. Sous la rosace, la voie étroite de la galerie intérieure rejoint le couloir des relieurs par deux passages latéraux.'
  }),
  [YELLOW]:district(YELLOW,{
    course:[[135,757],[397,757],[397,546],[694,546],[694,262],[895,262],[895,98],[1279,98],[1279,240],[1740,240]],
    rings:[1,2,3,4,5],
    relays:[[895,98,'Retour des projecteurs','Lighting return'],[1691,1036,'Vestibule des studios','Studio lobby']],
    blocks:[
      ['fold',227,419,253,166,'Paravent de plateau. Quatre feuilles pliées jaune citron et jaune d’or, sommets découpés en accordéon et petits pieds à roulettes.'],
      ['orange',544,425,168,160,'Porte corail. Vantail uni rouge orangé au milieu d’un mur safran, large feuillure ivoire, petit bouton noir et cercle blanc sur le linteau.'],
      ['paper',512,159,167,122,'Réserve de fonds. Trois rouleaux suspendus sur bâti noir, bandes de papier blanc, pêche et jaune coupées à des hauteurs décalées.'],
      ['cube',774,142,113,146,'Cubes du studio nord. Trois caissons laqués de jaunes différents superposés de biais, angles marqués d’un filet d’ambre.'],
      ['yellow',894,446,297,138,'Cyclorama du studio jaune. Large mur de papier jaune vif recourbé au sol, barre de suspension noire et jeu de marches couleur citron montant à une ouverture blanche.'],
      ['blue',1162,371,147,238,'Porte bleue. Porte haute de cobalt dans un panneau jaune, judas rond noir et grand carré blanc peint sur le haut.'],
      ['green',1410,411,123,181,'Porte verte. Panneau vert menthe encastré dans une cloison jaune d’or, triangle blanc sous une visière épaisse et poignée sombre.'],
      ['pass',1553,414,114,42,'Rideau technique. Deux pans jaune d’or aux plis larges retenus entre poteaux blancs, trait noir au centre. Ramasser les pans contre les poteaux à l’ouverture.'],
      ['can',1668,409,65,191,'Pied de projecteur. Grande boîte de lumière carrée sur colonne noire, quatre volets à contre-jour et pied jaune à trois branches.'],
      ['roll',222,633,177,106,'Enrouleur du couloir. Cylindre de papier blanc sur axe noir et bande à bord déchiré se déroulant sur le sol jaune.'],
      ['speaker',1571,651,149,110,'Retour du plateau. Enceinte basse blanche en coin, grille à trous fins et grosse membrane noire cerclée de jaune.'],
      ['cart',239,906,214,145,'Chariot de scène. Châssis à roues de caoutchouc, escabeau en aluminium couché et deux sandows vert menthe.'],
      ['cable',611,905,222,128,'Bobine au sol. Gros câble d’alimentation noir formant plusieurs boucles, extrémité blanche à broches et petite attache orange.'],
      ['clap',1122,917,146,119,'Clap de tournage. Tablette sans texte à filets blancs sur le noir et battant à rayures jaunes relevé en diagonale.'],
      ['box',1436,920,201,128,'Malles du sas. Deux caisses de transport jaunes aux coins noirs, poignées rectangulaires en métal et serrures brillantes.']
    ],
    ways:[
      ['floor',79,[135,757],[62,757],[62,243],[313,243],[313,68],[85,68],[85,243]],
      ['lab',86,[313,243],[694,243],[694,262]],
      ['skin',60,[616,243],[616,48],[895,48],[895,98]],
      ['rig',68,[1740,240],[1740,1036],[62,1036],[62,757]],
      ['white',100,[694,546],[694,767],[1018,767],[1018,551],[1354,551],[1354,778],[1740,778]],
      ['stair',62,[1058,98],[1058,551]],
      ['door',68,[1279,240],[1279,551]],['cut',68,[1553,240],[1553,551],[1740,551]],
      ['light',54,[1354,551],[1553,551]],['duo',64,[397,546],[62,546]],
      ['arm',66,[397,757],[397,1036]],['tape',63,[1018,767],[776,767],[776,1036]],
      ['edit',57,[1018,767],[1284,767],[1284,1036]],['ramp',60,[1614,778],[1614,1036]]
    ],
    brief:'Un couloir blanc aux virages francs traverse des salles safran et citron. Les portes corail, bleue et verte se repèrent aussi au cercle, au carré et au triangle de leur linteau. Le fond incurvé s’ouvre au sommet des marches, tandis que le rideau de service relie le couloir aux projecteurs.'
  }),
  [SCREEN]:district(SCREEN,{
    course:[[170,305],[281,171],[487,79],[716,79],[958,225],[1201,79],[1452,79],[1627,168],[1740,305]],
    rings:[1,2,3,4,5],
    relays:[[487,79,'Étage du signal','Signal floor'],[1301,1036,'Cabine de mixage','Mix booth']],
    blocks:[
      ['amp',214,436,145,144,'Bloc du premier temps. Quatre caissons de métal blanc de hauteurs inégales, rainures turquoise et évents à croisillons très sombres.'],
      ['lattice',410,389,110,204,'Tour des séquences. Trois grilles carrées découpées de petites fenêtres cyan, fixées de biais autour d’une colonne de verre fumé.'],
      ['panel',626,377,183,247,'Panneaux pivotants ouest. Trois lames de verre gris sous des chants de chrome, façade cyan en biais et charnières rondes au pied.'],
      ['white',913,445,310,142,'Écran immaculé. Grand écran blanc suspendu entre des potences noires, angles détachés en petits pixels de lumière et socle de dalles turquoise.'],
      ['iris',1183,387,90,218,'Diaphragme du studio. Ouverture circulaire cyan enchâssée dans un cadre noir fendu, huit lames triangulaires en aluminium bleuté.'],
      ['mirror',1365,380,86,219,'Miroir vertical de retour. Lame d’argent biseautée, diagonales blanches dans le verre et disque de réglage noir sur la base.'],
      ['pass',1500,404,120,40,'Coupure du signal. Deux rangées de cubes blancs à cœurs cyan entre deux mâts graphite. Regrouper les cubes au sommet des mâts pour libérer le passage.'],
      ['slats',1653,421,95,147,'Volets de l’est. Cinq plaques étroites de verre opaque à inclinaisons variables sur une rampe métallique, rainures azur.'],
      ['beamA',306,643,131,105,'Projecteur ouest. Lentille bleue en biais dans une fourche chromée, une seule entaille verticale sur le bloc moteur.'],
      ['beamB',954,687,94,83,'Projecteur axial. Grande lentille blanche dirigée vers l’écran, fourche symétrique et deux repères de réglage à la base.'],
      ['beamC',1524,646,131,106,'Projecteur est. Lentille aigue-marine inclinée vers le centre et pied à couronne muni de trois entailles.'],
      ['grid',248,920,145,118,'Tapis de contrôle. Clavier carré en perspective à grosses touches blanches dont trois virent au bleu électrique.'],
      ['baffle',639,918,169,121,'Diffuseur du studio. Petits cubes décalés en profondeur, alternance de faces blanches, grises et bleu de nuit.'],
      ['meter',1116,924,166,110,'Niveau de sortie. Sept piles de voyants bleu pâle et turquoise montant à des hauteurs différentes dans un cadre blanc.'],
      ['mixer',1415,919,152,123,'Pupitre de mixage. Plateau noir biseauté de blanc à tirettes lumineuses, molettes de chrome et deux grandes jauges à aiguille.'],
      ['coil',1647,906,95,133,'Colonne d’induction. Spirale de métal blanc autour d’un tube de verre bleu, pied graphite à couronne évasée.']
    ],
    ways:[
      ['rim',68,[170,305],[90,328],[90,785],[90,1036],[1596,1036],[1740,1036],[1740,245]],
      ['inner',74,[444,682],[509,604],[678,553],[930,553],[1190,553],[1340,605],[1412,682],[1340,756],[1187,807],[930,807],[678,807],[509,756],[444,682]],
      ['input',65,[90,524],[270,541],[509,572],[509,604]],['left',64,[90,785],[509,756]],
      ['pulse',57,[444,682],[820,682],[820,553],[820,807]],
      ['right',62,[1412,682],[1077,682],[1077,553],[1077,807]],
      ['reach',56,[1340,756],[1740,799]],['feed',64,[1340,605],[1542,540],[1740,540]],
      ['control',51,[1500,103],[1500,553]],['motor',46,[1272,79],[1272,580]],
      ['screen',52,[958,225],[958,298],[1103,298],[1103,553]],
      ['mirror',48,[487,79],[487,596]],['power',46,[312,157],[312,561]],
      ['console',56,[678,807],[463,819],[437,955],[437,1036]],
      ['counter',55,[930,807],[930,1036]],['levels',54,[1187,807],[1301,911],[1301,1036]]
    ],
    brief:'Le plateau elliptique distribue trois projecteurs en éventail devant un écran blanc qui se désagrège par les angles. Les voies de réglage relient le cercle de dalles à des panneaux pivotants. En haut, un décrochement du balcon du signal fait face à la console de mixage du sud.'
  }),
  [COURTS]:district(COURTS,{
    course:[[1740,245],[1566,245],[1566,107],[1284,107],[1150,241],[957,241],[758,241],[619,102],[335,102],[335,241],[103,241]],
    rings:[2,3,4,5,6],
    relays:[[619,102,'Terrasse des gongs','Gong terrace'],[1566,245,'Cour des lanternes','Lantern court']],
    blocks:[
      ['drum',221,419,152,162,'Tambour de la cour ouest. Grand fût bordeaux à deux cercles cloutés, peau crème à motif de vague rose et support en bois sombre.'],
      ['gatehouse',508,415,228,182,'Pavillon des gongs. Deux toitures de tuiles noires et jade aux extrémités relevées, gong en bronze sous la traverse et marches de granit.'],
      ['vase',702,439,77,116,'Jarres de la terrasse. Deux vases de hauteurs différentes à col évasé, céladon à reflet blanc et fine branche de prunier.'],
      ['strings',938,441,296,151,'Scène du geomungo. Longue caisse de cithare en bois miel sur socle bordeaux, seize frettes sur une partie du bois et six cordes lumineuses roses. Petit écran de laque et corniche de tuiles au fond.'],
      ['chime',1191,428,78,144,'Carillon de bronze. Portique de laque noire sur deux plots ouvragés, cinq cloches de taille décroissante suspendues à des liens rouges.'],
      ['pass',1302,434,133,41,'Portillon de la cour. Deux claustras à entrelacs rose pâle encadrés de bois laqué, piliers à double tuile. Enrouler les claustras contre les piliers une fois ouverts.'],
      ['moon',1490,425,172,147,'Porte de lune. Ouverture circulaire découpée dans un panneau rouge sombre, jardin en ombre chinoise et toit de jade aux rives relevées.'],
      ['post',1663,395,76,165,'Grand lampion du portique. Lanterne octogonale aux pans de soie rose, franges grenat et anneau de suspension en laiton.'],
      ['lotus',269,643,210,127,'Bassin des lotus. Margelle en pierre à huit pans autour d’une eau violette, disques de feuilles vert sombre et grandes fleurs rose clair.'],
      ['tree',1565,649,202,130,'Prunier du temple. Tronc torsadé couleur encre, branches verglacées, cinq touffes de fleurs aux nuances de rose sur un banc de pierre.'],
      ['arch',207,918,164,131,'Pont de cour. Petit dos-d’âne de bois rouge sur arc de pierre grise, balustres sombres et pommeaux dorés.'],
      ['round',581,919,169,121,'Pupitre du cercle. Disque de pierre à filet rose encastré dans un cadre de bois rouge sombre sur deux pieds de basalte.'],
      ['diamond',1109,912,143,109,'Pupitre du losange. Losange de laque rose à angles dorés flottant entre deux montants noirs à semelles de pierre.'],
      ['triad',1394,914,136,135,'Pupitre du triangle. Triangle découpé en bordure de granit et souligné de rose sur un socle de laque noire.'],
      ['tiles',1647,918,125,110,'Réserve de tuiles. Tuiles de jade en demi-lunes empilées sur un chariot à petites roues de bois et liens de chanvre.']
    ],
    ways:[
      ['bank',66,[103,241],[103,1040],[1740,1040],[1740,245]],
      ['loft',55,[335,241],[335,551],[103,551]],['gong',62,[758,241],[758,562]],
      ['choir',55,[1150,241],[1123,268],[1123,562]],
      ['door',62,[1302,107],[1302,550]],['garden',42,[1606,245],[1606,538]],
      ['wall',62,[335,551],[758,562],[1123,562],[1302,550],[1740,535]],
      ['west',78,[103,778],[436,778],[436,551],[632,559],[632,778],[436,778],[436,1040]],
      ['centre',86,[758,562],[758,792],[1123,792],[1123,562]],
      ['east',66,[1302,550],[1302,776],[1414,776],[1414,550]],
      ['bridge',65,[632,692],[758,692],[1123,692],[1302,692]],
      ['circle',54,[632,778],[758,792],[758,1040]],
      ['diamond',61,[1123,792],[1269,792],[1269,1040]],
      ['triangle',61,[1269,792],[1302,776],[1414,776],[1514,776],[1514,1040]],
      ['lantern',61,[1514,776],[1740,776]]
    ],
    brief:'Trois cours en pierre sombre flottent au-dessus des bassins de lotus. Les cordes roses de la scène du geomungo se prolongent sur les ponts. Un cercle, un losange et un triangle relient en regard chaque chemin du sud à son pupitre. Les toits en tuiles de jade se soulèvent aux angles.'
  }),
  [PRISM]:district(PRISM,{
    course:[[85,320],[412,81],[673,272],[943,77],[1211,272],[1471,81],[1740,278]],
    rings:[1,2,3,4,5],
    relays:[[943,77,'Sommet du signal','Signal summit'],[943,1036,'Console des terrasses','Terrace console']],
    blocks:[
      ['bank',224,436,165,148,'Mur des basses. Six grands haut-parleurs en rangs de trois dans des caissons noirs à bord vif, couronnes en métal bleu et évents d’angle.'],
      ['pass',421,421,135,47,'Barre de lumière. Deux lames rouges en chevrons entre piliers aux flancs rayés de diodes blanches. Glisser les lames dans les piliers pour ouvrir.'],
      ['crest',590,441,125,133,'Pointe de gauche. Prisme triangulaire à trois étages de petites diodes bleu électrique, arête de biais soulignée de blanc et base ajourée.'],
      ['relay',735,411,63,113,'Colonne de phase. Six bagues argentées autour d’une hampe bleue, feu blanc en pointe et embase en trapèze.'],
      ['prism',950,437,321,155,'Pyramide de diodes. Pyramide à sommet décentré, vaste face de lumière quadrillée bleu cobalt, envers vermillon à mailles fines et arêtes blanc froid. Couronne de projecteurs au pied.'],
      ['rack',1190,431,97,135,'Baie d’alimentation. Coffret graphite à tiroirs de largeurs différentes, borniers rouges et cordons bleu électrique sur le côté.'],
      ['truncated',1383,434,110,140,'Pointe de droite. Pyramide basse privée de son sommet, rangées de diodes vermillon alternées avec de minces fentes noires.'],
      ['stack',1593,427,165,147,'Ligne suspendue. Deux grappes courbes de cinq enceintes sur une ferme argentée, membranes noires marquées d’un point bleu froid.'],
      ['laser',238,656,156,111,'Canon de lumière. Trois optiques groupées en triangle dans un berceau noir et bleu électrique, pied tournant à rainures.'],
      ['panel',1581,642,159,120,'Matrice de l’aile droite. Écran de pixels rouges en damier sur fond de tôle anthracite biseautée, diagonale blanche coupant le panneau.'],
      ['split',272,926,139,116,'Répartiteur de scène. Caisson en triangle à trois prises lumineuses de couleurs différentes et câble épais formant une boucle.'],
      ['sub',628,911,154,127,'Caisson de retour. Haut-parleur grave à membrane argent sous une couronne de diodes bleues et un second caisson couché en travers.'],
      ['deck',1099,909,178,132,'Console à deux platines. Deux disques noirs à centres rouge et bleu, molette centrale graduée et rang de tirettes aluminium.'],
      ['switch',1420,914,148,114,'Tableau de commande. Plaque sombre à trois rangées de commutateurs à levier décentrés, afficheur triangulaire et témoins vermillon.'],
      ['spare',1634,903,123,119,'Prismes de rechange. Trois pavés de plexiglas translucide à facettes cyan et rouges entre deux tasseaux de métal.']
    ],
    ways:[
      ['outside',56,[85,320],[85,1036],[1740,1036],[1740,245]],
      ['top',53,[85,320],[673,272],[1211,272],[1740,278]],
      ['first',65,[421,293],[421,555],[85,555]],['valley',45,[675,272],[673,549]],
      ['front',55,[421,555],[950,549],[1487,551],[1740,551]],
      ['red',55,[1284,272],[1284,551]],['right',50,[1487,274],[1487,551]],
      ['lower',74,[85,781],[420,781],[673,549],[950,781],[1218,551],[1487,781],[1740,781]],
      ['diodes',69,[420,781],[950,781],[1487,781]],
      ['tip',54,[950,549],[950,781]],
      ['cables',52,[420,781],[420,1036]],['console',51,[950,781],[943,1036]],
      ['tuning',49,[1487,781],[1284,810],[1284,1036]]
    ],
    brief:'La crête nord suit une ligne brisée à trois sommets. Sous la pyramide de diodes, des terrasses triangulaires imbriquées renvoient le bleu de l’ouest et le vermillon de l’est. Les arêtes blanches indiquent la diagonale praticable vers la console. L’autre accès passe entre les caissons de basses.'
  }),
  [TIDE]:district(TIDE,{
    course:[[1740,245],[1561,118],[1381,214],[1218,161],[1013,229],[839,167],[645,234],[472,114],[300,148],[116,321]],
    rings:[0,1,2,4,5],
    relays:[[472,114,'Ponton des marées','Tide jetty'],[1594,1040,'Retour des vinyles','Record landing']],
    blocks:[
      ['cabin',256,429,183,161,'Cabane du ponton. Baraque turquoise aux planches de récupération, toit de tôle corail, bouée, fenêtre ronde et radio sur l’appui.'],
      ['vinyl',465,399,123,141,'Vinyles échoués. Trois grands disques noirs à centres mandarine et menthe, à demi enfouis dans le sable rose parmi des bouchons.'],
      ['netA',655,436,142,146,'Filet des bouées. Deux mâts de bois roux inégaux tendent un filet vert contenant un flotteur orange et trois boules en verre.'],
      ['studio',911,442,267,140,'Studio sur la butte. Deux volumes de béton saumon à hublots et grand vitrage bleu, tourelle en tôle, antennes de radio et câbles pendants sur un empilement de débris colorés.'],
      ['tank',1153,403,123,193,'Château d’eau. Cuve bleu pâle à flanc rouillé, lettres effacées et échelle sur quatre pieds étayés par des croisillons.'],
      ['beach',1383,437,108,140,'Plage de débris. Bouteilles de verre vert, pneu, bouées, palmes et petite caisse jaune entassés sur deux dalles de plastique rose.'],
      ['pass',1529,420,120,40,'Barrage flottant. Corde épaisse entre deux bollards turquoise, flotteurs orange et ivoire en chapelet. Rabattre les flotteurs de part et d’autre à l’ouverture.'],
      ['mast',1657,393,83,195,'Mât à signaux. Poteau penché peint de bandes crème et rouge, quatre pavillons en tissu découpé sous le fanal.'],
      ['barge',251,638,248,129,'Barge de récupération. Coque bleue aux flancs usés, petit poste de pilotage ivoire à gauche, deux pneus suspendus et conteneurs sur le pont.'],
      ['netB',1556,640,179,128,'Filet des bouteilles. Poche pendante de cordages sous une traverse de fer rouillé, cinq bouteilles vertes et deux bidons crème.'],
      ['netC',242,924,199,116,'Filet de la barge. Large chalut posé sur trois poteaux de bois, deux pneus et un disque noir à centre rose pris dans les mailles.'],
      ['palm',599,924,155,100,'Palmier de la décharge. Long tronc bagué incliné vers le large, feuilles découpées de plastique vert, trois lampes orangées sous la couronne.'],
      ['gram',1112,919,164,124,'Tourne-disque du quai. Pavillon de laiton cabossé, plateau noir chargé d’un vinyle à étiquette cyan, manivelle et caisse en bois peint.'],
      ['dish',1406,918,139,110,'Parabole de la rive. Coupole blanche piquée de rouille orientée vers le studio sur un caisson de tôle verte, antenne oblique à boule corail.'],
      ['rope',1659,910,93,131,'Boucle du débarcadère. Cordage effiloché lové autour d’une bite de fer bleue, traverses de bois et bouée jaune accrochée au flanc.']
    ],
    ways:[
      ['bank',50,[116,321],[76,423],[76,1031],[276,1040],[1740,1040],[1740,245]],
      ['drift',62,[76,525],[411,547],[589,589],[809,559],[1108,564],[1301,603],[1512,535],[1740,549]],
      ['turn',56,[411,547],[411,742],[531,824],[758,793],[864,727],[1137,771],[1332,744],[1492,812],[1740,777]],
      ['walk',65,[76,802],[267,785],[411,742],[725,707],[864,727]],
      ['wind',52,[472,114],[370,296],[370,493],[411,547]],['first',46,[645,234],[550,306],[550,582]],
      ['bar',50,[839,167],[748,278],[750,381],[753,565]],
      ['cut',53,[1013,229],[1074,310],[1074,563]],['hose',60,[1218,161],[1274,275],[1274,598]],
      ['floats',62,[1529,135],[1529,420],[1512,535]],['sun',47,[589,589],[725,707],[758,793],[743,1040]],
      ['foley',49,[1108,564],[864,727]],['hulls',53,[1301,603],[1332,744],[1250,871],[1250,1040]],
      ['bell',49,[1492,812],[1542,877],[1542,1040]],['buoys',50,[411,742],[411,1040]]
    ],
    brief:'Des pontons de fortune relient la plage couverte de vinyles à un studio juché sur une butte de plastique. Les lattes changent de sens aux bifurcations. Trois grands filets à bouées, bouteilles et pneus entourent le bras de mer où stationne la barge. Une passerelle ondule au nord.'
  }),
  [STANDS]:district(STANDS,{
    course:[[95,338],[95,242],[288,104],[564,75],[946,75],[1321,75],[1548,103],[1740,240],[1740,338]],
    rings:[1,2,3,4,5],
    relays:[[288,104,'Virage haut','Upper bend'],[1286,1044,'Entrée des techniciens','Crew entrance']],
    blocks:[
      ['doors',219,423,166,173,'Entrée du virage. Deux arches de béton gris, volets à lames cramoisies et panneaux lumineux crème sous une toiture inclinée.'],
      ['spotA',410,407,112,191,'Rampe du virage. Pylône de treillis portant deux rangées de quatre projecteurs blancs, dernière optique d’or orientée vers la droite.'],
      ['seatsA',606,441,186,134,'Gradins du virage ouest. Rangées rouge sombre et écru en pente vers le centre, un siège doré à gauche sous un trait de lumière.'],
      ['seatsB',889,446,301,143,'Gradins des illusions. Grande tribune incurvée à deux niveaux de chaises carmin, marquise en éventail, tunnel de sortie central et siège doré au-dessus du tunnel.'],
      ['seatsC',1165,439,166,140,'Gradins du virage est. Blocs de sièges rouges séparés par un escalier blanc oblique, chaise dorée à mi-hauteur et balustrade de fer.'],
      ['pass',1327,432,108,45,'Tourniquet du stade. Colonnes de métal rouge à feux de contrôle, double grille de bras argentés. Rabattre les bras le long des montants à l’ouverture.'],
      ['spotC',1475,428,113,152,'Rampe orientale. Pylône en acier galvanisé à batterie de six projecteurs, lentille dorée sur l’angle gauche et câbles pendants.'],
      ['stand',1637,407,117,166,'Comptoir du stade. Auvent rouge et crème, bouteilles vertes, deux robinets chromés et grande caisse sur le comptoir de métal.'],
      ['pa',231,650,190,126,'Château de son. Trois colonnes de haut-parleurs noirs, grilles d’acier usées et lourds renforts aux quatre coins.'],
      ['band',1577,643,208,128,'Batterie de tournée. Grosse caisse rouge à peau noire, toms à liseré argent et deux cymbales de bronze sur trépieds de métal.'],
      ['car',251,929,218,122,'Camion de tournée. Cabine longue de métal rouge vue de côté, roues jumelées et malle noire à coins brillants sanglée sur le plateau.'],
      ['light',632,928,156,106,'Poursuite centrale. Fût de métal noir, lentille ambrée entre quatre volets, trépied large et écheveau de fils sur le côté.'],
      ['glass',1112,920,191,121,'Régie des gradins. Cabine en surplomb à grande vitre fumée inclinée, table de mixage avec rangées de voyants et deux écrans.'],
      ['amp',1414,922,132,109,'Amplificateur à lampes. Baffle gainé de noir à façade de jute dorée, tête d’ampli à boutons ivoire et trois petites lampes cuivrées.'],
      ['trunk',1641,912,134,115,'Malles de tournée. Grandes caisses noires à cornières d’aluminium, roulettes de caoutchouc et bandes de ruban rouge sans texte.']
    ],
    ways:[
      ['rim',76,[95,338],[95,878],[123,1034],[354,1044],[1574,1044],[1740,994],[1740,338]],
      ['press',71,[95,294],[329,274],[570,231],[1290,231],[1530,275],[1740,296]],
      ['pit',68,[95,572],[366,572],[492,539],[1356,539],[1481,560],[1740,560]],
      ['track',65,[95,794],[387,794],[559,817],[1187,817],[1368,779],[1740,779]],
      ['stage',54,[366,572],[366,794]],['short',60,[1327,238],[1327,539]],
      ['stairs',49,[332,272],[332,572]],['east',57,[1555,283],[1555,560]],
      ['sight',49,[716,231],[716,539]],['knee',45,[1060,231],[1060,539]],
      ['tunnel',72,[945,75],[945,231]],['steer',66,[182,182],[222,302]],
      ['door',49,[492,539],[415,663],[559,817],[431,894],[431,1044]],
      ['box',59,[1356,539],[1428,649],[1368,779],[1286,842],[1286,1044]],
      ['show',73,[887,539],[887,817],[887,1044]],['risers',58,[415,663],[1428,649]]
    ],
    brief:'Une coursive extérieure contourne la grande tribune et ses deux virages. Les tunnels étroits donnent accès à la pelouse, traversée par les câbles de la régie vitrée. Dans les trois blocs de sièges rouges, des poursuites dorées isolent une chaise au-dessus des autres.'
  })
};

// Surface, route, dark edge, highlight and ambient light.
const palette={
  [OFFICE]:['#14132d','#292653','#09091a','#bf1c44','#ff4545'],
  [SCHOOL]:['#9b7955','#ae835e','#43282b','#ead899','#e6fff6'],
  [MILL]:['#56787c','#384753','#192c3c','#f3c383','#ff9b98'],
  [ARCHIVE]:['#231725','#613246','#180f1d','#a87647','#c08af2'],
  [YELLOW]:['#fec414','#fffbe8','#d39117','#ffe980','#fffbea'],
  [SCREEN]:['#122033','#2c4962','#06131f','#7ecedd','#dcfcff'],
  [COURTS]:['#251434','#615067','#191426','#d9ad97','#ff70b4'],
  [PRISM]:['#09081a','#212042','#101026','#1665fe','#8ee8ff'],
  [TIDE]:['#297e95','#aa6654','#3a3441','#f5c382','#ffd8a4'],
  [STANDS]:['#245444','#715650','#241e25','#ecb986','#ffe081']
};
const black='#0d0e1e',iron='#36354c',slate='#636681',alloy='#a6b0bd',pearl='#fffaf1';
const red='#e52c3b',pink='#ff657b',rose='#ff76bf',cyan='#7cfff4',mint='#78cabb',blue='#266cf4';
const wine='#772235',oak='#713c2d',tan='#b36b42',sand='#e2b464',brass='#a37842';
const sides=[-1,1];
function dot(c,x,y,r,tint,edge=ink,weight=3){
  oval(c,x,y,r,r,tint,edge,weight);
}
function dash(c,pts,w,tint,...segments){
  c.setLineDash(segments);line(c,pts,tint,w);c.setLineDash([]);
}
function ring(c,x,y,rx,ry,col,width=3){
  oval(c,x,y,rx,ry,null,col,width);
}
function fan(c,x,y,count,draw){
  for(let i=0;i<count;i++)at(c,x,y,()=>{c.rotate(i*TAU/count);draw(i)});
}
function beam(c,x,y,w,a,b,tint){
  poly(c,[[x-w,y],[x+w,y],[a,b]],tint,null);
}
function tile(c,x,y,w,h,tint){
  rect(c,x+1,y+1,w-2,h-2,tint);
  line(c,[[x+2,y+h-2],[x+2,y+2],[x+w-2,y+2]],'#ffffff23',2);
}
function surface(c,u,base){
  rect(c,0,0,1840,1100,base);
  if(u===OFFICE){
    // Plate glass windows below the walkway, broken by red reflections.
    for(let i=0;i<1900;i+=114)for(let j=0;j<1100;j+=132){
      floor(c,i+4,j+4,105,124,'#222044',black);
      for(let x=0;x<5;x++)for(let y=0;y<8;y++){
        const s=(i*17+j+x*7+y*13)%31;
        rect(c,i+10+x*19,j+11+y*14,16,10,s===0?'#d33a56':s<14?'#3a3473':'#171934');
      }
    }
    for(let x=60;x<2100;x+=430)line(c,[[x,0],[x-305,454],[x+28,454],[x-390,1100]],'#ff103c39',71);
  }else if(u===SCHOOL){
    for(let x=0;x<1900;x+=168)for(let y=-22;y<1100;y+=22)tile(c,x+(y%44?0:84),y,168,22,'#7749434d');
    for(let y=12;y<1100;y+=240)for(let x=12;x<1900;x+=298){
      poly(c,[[x,y],[x+207,y],[x+144,y+130],[x-63,y+130]],'#ffeca65e',null);
      for(let i=0;i<4;i++)line(c,[[x+69*i,y],[x+69*i-63,y+130]],'#21273653',8);
      line(c,[[x-31,y+65],[x+176,y+65]],'#21273653',5);
    }
    for(let y=624;y<=740;y+=116)rect(c,350,y,1171,8,'#33433993');
  }else if(u===MILL){
    for(let x=0;x<1900;x+=100)for(let y=0;y<1100;y+=100){
      tile(c,x,y,100,100,(x+y)%200?'#1636444c':'#d7e8d92c');
      for(const dx of [7,93])for(const dy of [7,93])dot(c,x+dx,y+dy,2,'#192e3d',null);
    }
    for(let i=0;i<8;i++){
      const x=339*i-250;
      for(let k=0;k<3;k++){
        const t=x+k*19,pts=[[t-80,0],[t-80,495],[t,575],[t,1130]];
        line(c,pts,ink,18);line(c,pts,[pink,mint,sand][k],12);
        dash(c,pts,17,iron,6,74);
      }
    }
  }else if(u===ARCHIVE){
    for(let x=0;x<1900;x+=86)for(let y=0;y<1100;y+=66)tile(c,x+(y%132?0:43),y,85,65,'#53414c59');
    for(let r=80;r<1020;r+=73){
      ring(c,959,660,r,r*.49,'#b6995c87',3);
      for(let i=0;i<24;i++){
        const t=i*TAU/24;
        dot(c,959+r*Math.cos(t),660+r*.49*Math.sin(t),4,brass);
      }
    }
    glow(c,960,630,395,'#ad508955');
  }else if(u===YELLOW){
    for(let x=0;x<1900;x+=264)for(let y=0;y<1100;y+=231){
      rect(c,x+4,y+3,258,226,(x+y)%5?'#ffdd364e':'#ff9a13a2');
      poly(c,[[x,y],[x+271,y],[x+206,y+48],[x+53,y+48]],'#fff48469',null);
    }
    for(const [x,y,t] of [[544,515,'#ef594b'],[1162,500,blue],[1410,520,'#61c080']]){
      beam(c,x,y,72,x+289,860,t+'97');
    }
    for(let i=0;i<3;i++)rect(c,672+i*127,505,99,259,['#ffda35','#ffe358','#ffcf22'][i]);
  }else if(u===SCREEN){
    for(let x=0;x<1840;x+=37)for(let y=0;y<1100;y+=37){
      const h=(x*5+y*3)%11;
      rect(c,x+1,y+1,33,33,h<3?'#1a2e49':'#0e1a2d');
      if(!h)rect(c,x+7,y+6,21,21,'#2baece4e');
    }
    for(let i=1;i<=16;i++)ring(c,930,677,84*i,29*i,i%3?'#6894b276':'#bdf9ffb5',i%3?2:6);
    for(let i=0;i<32;i++){
      const a=i/32*TAU;
      line(c,[[930,677],[930+1227*Math.cos(a),677+435*Math.sin(a)]],'#6198ac75',3);
    }
  }else if(u===COURTS){
    for(let i=0;i<891;i++){
      const x=(i*419+i*i*31)%1840,y=(i*137+i*i*13)%1103;
      oval(c,x,y,i%5+9,1.8,i%3?'#b485c150':'#f8bcce61');
      if(i%11===0){
        ring(c,x,y,43,12,'#ffc9df2c');
        oval(c,x,y,22,10,'#3a5960');
        for(let j=0;j<4;j++)oval(c,x+Math.sin(j*2.6)*11,y+Math.cos(j*2.6)*6,6,4,'#e585b9');
      }
    }
    for(const [x,w] of [[405,251],[722,448],[1272,175]]){
      floor(c,x,532,w,283,'#3d3347');
      for(let i=x+4;i<x+w-8;i+=40)for(let y=537;y<807;y+=43)tile(c,i,y,Math.min(w+x-i-4,40),43,'#caabac30');
    }
  }else if(u===PRISM){
    for(let i=-6;i<15;i++){
      const x=i*218;
      for(const n of sides)line(c,[[x,0],[x+n*1268,1120]],n<0?'#af193964':'#184dd36f',3);
    }
    for(let x=0;x<1850;x+=27)for(let y=0;y<1100;y+=27)rect(c,x,y,4,4,x<950?'#5187ed76':'#ed432464');
    for(let i=0;i<5;i++){
      const y=561+i*37;
      poly(c,[[690+i*41,y],[1210-i*41,y],[950,773-i*6]],i%2?'#0c1333':'#1c1029','#edfdff62',3);
    }
  }else if(u===TIDE){
    for(let i=0;i<1331;i++){
      const x=i*443%1833,y=i*179%1101;
      line(c,[[x,y],[x+14,y-4],[x+24,y+1],[x+41,y]],i%4?'#6acbc575':'#f9efa793',3);
    }
    for(const [x,y,r] of [[371,368,301],[950,402,360],[1527,461,296],[1224,904,302],[498,938,206]]){
      const coast=[[x-r,y],[x-r*.61,y-r*.46],[x+r*.34,y-r*.58],[x+r,y-r*.18],[x+r*.72,y+r*.35],[x-r*.43,y+r*.47]];
      poly(c,coast,'#ffc584','#b4fae3',22);poly(c,coast,'#eb9964','#ffd184',14);
      for(let i=0;i<122;i++)rect(c,x+Math.sin(i*81)*r*.63,y+Math.cos(i*17)*r*.26,5+i%13,3+i%7,[cream,'#b97460',mint,pink][i%4]);
    }
  }else{
    for(let x=0;x<1900;x+=106)rect(c,x,0,53,1100,'#487553');
    for(let i=0;i<9;i++)ring(c,915,567,928-28*i,547-23*i,i%2?'#5d2733':'#7b3738',24);
    for(let i=0;i<28;i++){
      const a=i/28*TAU;
      line(c,[[915+677*Math.cos(a),567+362*Math.sin(a)],[915+928*Math.cos(a),567+547*Math.sin(a)]],'#ddadaa',5);
    }
    for(const y of [578,761])dash(c,[[510,y],[1278,y]],6,cream,29,25);
  }
}

function roads(c,u,paths,[,surface,dark,edge]){
  for(const [delta,col] of [[12,dark],[6,edge],[0,surface]]){
    for(const p of paths)line(c,p.points,col,p.width+delta);
  }
  for(const {points:p,width:w,id} of paths){
    if(u===OFFICE){
      dash(c,p,w-5,'#61599692',3,29);line(c,p,'#09082290',6);
      dash(c,p,4,'#fd5169',37,12,4,81);
    }else if(u===SCHOOL){
      line(c,p,'#e3ac7f64',w-8);dash(c,p,w-7,'#5633345f',2,14);
      dash(c,p,6,'#46543b93',67,6);
    }else if(u===MILL){
      if(['assembly','finishing','rail'].includes(id)){
        dash(c,p,w-10,'#a4acac',12,6);dash(c,p,w-19,'#e0e9ce',4,14);
        line(c,p,'#18263367',9);dash(c,p,6,cream,5,49);
      }else dash(c,p,6,'#ffc563bc',13,17);
    }else if(u===ARCHIVE){
      dash(c,p,w-7,'#b38b5685',2,19);line(c,p,'#562738',w-22);
      dash(c,p,5,'#eed38891',32,12,5,12);
    }else if(u===YELLOW){
      dash(c,p,w-4,'#e4d4b8',2,84);dash(c,p,5,'#f1ae2780',8,74);
    }else if(u===SCREEN){
      dash(c,p,w-6,'#aacbdf54',21,4);
      dash(c,p,5,'#c7fdffca',5,7,5,44);
    }else if(u===COURTS){
      dash(c,p,w-2,'#413545',3,26);
      dash(c,p,w-9,'#f9ddc547',4,25);
      if(['circle','diamond','triangle','bridge'].includes(id)){
        line(c,p,'#592940',25);dash(c,p,19,'#ef87ba',2,6);
        line(c,p,'#ffe4d5',3);
      }
    }else if(u===PRISM){
      const hot=p[0][0]+p.at(-1)[0]>1850;
      dash(c,p,w-6,hot?'#b5293e':'#1552cc',4,12);
      line(c,p,black,13);dash(c,p,6,hot?'#f85e48':'#80c9ff',7,8);
    }else if(u===TIDE){
      dash(c,p,w-6,'#d49164',18,3);dash(c,p,w-14,'#5b3738',3,18);
      dash(c,p,w-26,'#d8a36d',20,1);dash(c,p,w-22,'#af6253',21,126);
    }else{
      dash(c,p,w-2,'#563d41',2,24);
      line(c,p,'#d7a98050',w-21);dash(c,p,4,'#ffecb3ca',34,30);
    }
  }
}

function centre(c,u){
  if(u===OFFICE){
    poly(c,[[736,562],[894,562],[816,639],[955,620],[730,788],[801,684],[692,688]],'#ed2034','#fff4d2',6);
    line(c,[[742,564],[849,564],[768,668],[877,650]],'#160923',8);
  }else if(u===SCHOOL){
    // A row of floor inlays with an empty space below the empty chair.
    for(let x=409;x<1350;x+=70)if(x!==1109){
      floor(c,x-11,690,22,25,'#d2b373',oak);
      rect(c,x-6,695,12,14,'#746448');
    }
  }else if(u===MILL){
    for(let i=0;i<8;i++)for(const d of sides){
      const x=471+i*117,y=d===1?754:536;
      line(c,[[x,y-20],[x+d*21,y],[x,y+20]],black,12);
      line(c,[[x,y-20],[x+d*21,y],[x,y+20]],gold,6);
    }
  }else if(u===ARCHIVE){
    for(const r of [78,98,165])ring(c,959,660,r,r*.56,'#d6a86e',3);
    for(let i=0;i<8;i++){
      const a=i*TAU/8;
      dot(c,959+165*Math.cos(a),660+93*Math.sin(a),9,'#b777bc',gold,2);
    }
  }else if(u===YELLOW){
    ring(c,544,563,20,20,'#ef594b',6);floor(c,1141,536,42,40,blue,pearl);
    poly(c,[[1410,519],[1437,561],[1383,561]],'#61c080',pearl,4);
    for(const [x,y] of [[726,578],[987,736],[1352,547],[433,681]])line(c,[[x+23,y],[x,y],[x,y+23]],black,4);
  }else if(u===SCREEN){
    for(const [x,y,t] of [[306,643,'#499dfc'],[954,687,pearl],[1524,646,cyan]]){
      beam(c,914,500,83,x,y,t+'55');line(c,[[914,500],[x,y]],t+'b2',3);
    }
    for(const r of [105,167,196])ring(c,940,666,r,r*.42,'#dbfeff8b',3);
  }else if(u===COURTS){
    for(let i=0;i<6;i++)line(c,[[791,498+i*4],[791,606+i*7],[1085,606+i*7],[1085,499+i*4]],'#ff72be8b',2);
    for(const [x,n] of [[522,0],[933,1],[1354,2]])glyph(c,x,699,n,36);
  }else if(u===PRISM){
    for(const y of [579,609,639]){
      const h=(753-y)*1.12;
      line(c,[[950-h,y],[950,753],[950+h,y]],'#d7f0ff95',4);
    }
  }else if(u===TIDE){
    for(const [x,y,r] of [[498,642,36],[896,650,47],[1145,728,27]]){
      oval(c,x,y,r,r*.61,ink,black,4);ring(c,x,y,r*.79,r*.5,slate);
      oval(c,x,y,r*.42,r*.25,pink);oval(c,x,y,4,3,cream);
    }
  }else{
    for(const [x,y,x2] of [[410,447,566],[632,935,890],[1475,426,1173]])beam(c,x2,491,34,x,y,'#fff2a654');
    for(const y of [687,694,702])line(c,[[250,646],[471,y],[823,y],[950,y+18],[1449,y-14],[1547,637]],black,3);
  }
}
function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const u=room.universe,paint=palette[u];
  c.save();
  c.translate(0,FOOT);c.beginPath();c.rect(0,0,1830,1081);c.clip();c.lineJoin='round';
  surface(c,u,paint[0]);
  roads(c,u,layout.paths.filter(p=>!p.id.startsWith('outer-')),paint);
  centre(c,u);
  for(const p of layout.landmarks){
    if(p.id==='pass'||p.id.startsWith('outer-'))continue;
    const x=p.x-p.w/2,y=p.y-p.h/2;
    rect(c,x+11,y+12,p.w,p.h,'#0e0a1e86');
    floor(c,x,y,p.w,p.h,paint[2]);
    rect(c,x+4,y+3,p.w-8,6,paint[3]+'b2');
  }
  c.restore();
}

// Elevations are authored against a 200-unit baseline. Keep the footing
// at y=0, including for hanging or sloping objects.
function wheel(c,x,y,r,t=alloy){
  dot(c,x,y,r,iron);ring(c,x,y,r-4,r-4,t,4);
  fan(c,x,y,8,()=>rect(c,-1,0,3,r-4,t));
  dot(c,x,y,r*.2,t);
}
function dial(c,x,y,r){
  dot(c,x,y,r,cream,ink,4);
  fan(c,x,y,12,()=>rect(c,-1,-r+4,3,5,ink));
  line(c,[[x+r*.5,y+r*.25],[x,y],[x-r*.17,y-r*.64]],ink,4);
  dot(c,x,y,3,red);
}
function lattice(c,x,y,w,h,t=slate){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  for(let i=-h;i<w+h;i+=19)for(const d of sides)line(c,[[x+i,y],[x+i+d*h,y+h]],t,2);
  c.restore();
}
function trellis(c,x,y,w,h,t=alloy){
  floor(c,x,y,w,h,iron);lattice(c,x,y,w,h,t);
  for(const a of [x,x+w-5])rect(c,a,y,5,h,t);
}
function slab(c,x,y,w,h,col,highlight=alloy){
  floor(c,x,y,w,h,col);rect(c,x+2,y+2,w-4,5,highlight);
  for(const a of [x+6,x+w-6])for(const b of [y+8,y+h-6])dot(c,a,b,2,highlight,null);
}
function bar(c,x,y,w,h,n,col,t=iron){
  for(let i=0;i<n;i++)floor(c,x+i*w/n,y,w/n-3,h,i%2?t:col);
}
function pane(c,x,y,w,h,glass,frame=ink){
  floor(c,x,y,w,h,frame);
  rect(c,x+4,y+4,w-8,h-8,glass);
  poly(c,[[x+6,y+5],[x+w*.74,y+5],[x+w*.23,y+h-7],[x+5,y+h-7]],'#ffffff46',null);
  rect(c,x+w-11,y+4,3,h-10,'#ffffff4d');
}
function pipe(c,points,w,t){
  line(c,points,ink,w+4);line(c,points,t,w);
  line(c,points.map(([x,y])=>[x-2,y-2]),'#ffffff65',2);
}
function feet(c,y=0,x=73,r=12){
  for(const d of sides){
    dot(c,d*x,y-r,r,black);dot(c,d*x,y-r,r*.46,alloy,slate);
  }
}
function table(c,col=oak){
  for(const x of [-80,48])slab(c,x,-54,32,53,col);
  slab(c,-96,-66,192,15,col);
}
function cable(c,x,y,r,t=ink,loops=4){
  for(let j=0;j<loops;j++)ring(c,x,y-j*4,r-j*3,(r-j*3)*.51,t,5);
}
function box(c,x,y,w,h,t=slate){
  slab(c,x,y,w,h,t);
  for(const i of [x+9,x+w-19])rect(c,i,y,10,h,iron);
  floor(c,x+w*.4,y+h*.32,w*.22,h*.23,cream);
}

function office(c,id){
  const glass='#24266a',sky='#578ddf';
  if(id==='west'||id==='east'){
    const left=id==='west',h=left?232:201;
    floor(c,-86,-h+57,172,h-57,black);
    if(left){
      floor(c,-64,-h+23,128,56,black);floor(c,-44,-h,88,43,iron);
      for(const x of [-25,19])line(c,[[x,-h],[x,-257]],sky,4);
      dot(c,-25,-256,4,red);
    }else{
      poly(c,[[-85,-h+60],[86,-h-12],[86,-h+62]],glass);
      line(c,[[-95,-h+56],[94,-h-17]],red,7);
    }
    for(let i=0;i<6;i++)for(let j=0;j<7;j++){
      const x=-79+i*27,y=-h+60+j*(h-93)/7,lit=!left&&i===4&&j===3;
      rect(c,x,y,23,(h-93)/7-3,lit?gold:i%2?glass:'#35356b');
      rect(c,x,y,15,3,lit?pearl:sky);
      if(lit)glow(c,x+11,y+5,28,'#ffb73193');
    }
    for(const x of [-30,1])pane(c,x,-35,31,34,glass);
    rect(c,-90,-40,180,4,left?sky:red);
  }else if(id==='bay'){
    for(const x of [-98,75])slab(c,x,-139,23,136,iron,sky);
    poly(c,[[-99,-112],[-85,-152],[96,-133],[96,-28],[-95,-46]],'#c5153c',black,7);
    for(let j=0;j<6;j++)rect(c,-89,-114+j*10,175,3,'#ff747988');
    poly(c,[[-70,-132],[34,-123],[-11,-96],[68,-103],[-46,-38],[2,-84],[-64,-76]],pearl);
    line(c,[[-84,-120],[-45,-104],[-34,-120]],black,7);
    for(let i=0;i<6;i++)rect(c,-86+i*34,-140+i*3,5,97,black);
    line(c,[[-88,-147],[97,-129]],pink,5);
    line(c,[[-99,-33],[99,-12]],black,10);
    for(let i=-80;i<90;i+=16)rect(c,i,-29+i*.1,9,3,red);
  }else if(id==='booth'){
    slab(c,-82,-120,164,119,glass);
    pane(c,-75,-108,151,82,sky);
    for(let j=0;j<5;j++)floor(c,-79,-114+j*9,158,8,iron);
    floor(c,-98,-131,196,18,black);dial(c,0,-135,27);
  }else if(id==='stairs'){
    for(const x of [-87,78])floor(c,x,-157,11,154,slate);
    for(let i=0;i<3;i++){
      floor(c,-97,-11-i*50,194,10,red);
      for(let j=0;j<9;j++){
        const x=(j-4)*16*(i%2?1:-1),y=-11-50*i-5.5*j;
        floor(c,x-9,y,18,5,alloy);rect(c,x,y-18,3,18,sky);
      }
    }
  }else if(id==='lifts'){
    for(const x of [-90,4]){
      slab(c,x,-137,86,135,iron);bar(c,x+7,-99,75,97,2,sky,glass);
      const h=x<0?-1:1;
      line(c,[[x+26,-119],[x+42,-118+11*h],[x+57,-119]],red,7);
    }
  }else if(id==='signal'){
    floor(c,-9,-157,18,157,slate);slab(c,-44,-169,88,126,iron);
    for(let i=0;i<3;i++)dot(c,0,-144+i*40,18,i?glass:red);
    glow(c,0,-143,60,'#ff2929ac');slab(c,-45,-16,90,16,iron);
  }else if(id==='delivery'){
    feet(c,0,60,21);slab(c,-96,-83,126,53,glass);
    for(const x of [-89,-30])box(c,x,-72,47,37,tan);
    poly(c,[[28,-92],[72,-92],[99,-53],[99,-25],[28,-25]],red,ink,4);
    pane(c,38,-80,39,33,sky);
  }else if(id==='copier'){
    slab(c,-75,-105,150,99,alloy,pearl);
    for(const y of [-73,-44])slab(c,-65,y,131,23,slate);
    floor(c,-90,-113,180,12,cyan);poly(c,[[-88,-116],[-63,-148],[76,-148],[89,-116]],glass);
  }else if(id==='coffee'){
    slab(c,-74,-163,148,161,red);
    for(const y of [-146,-112,-78])bar(c,-59,y,118,28,8,cream,sky);
    floor(c,-41,-36,82,19,ink);
  }else if(id==='desk'){
    table(c,iron);
    for(let i=0;i<5;i++)floor(c,-59+i*4,-74-i*9,76,8,i%2?cream:sand);
    line(c,[[66,-66],[75,-110],[18,-144],[1,-124]],sky,8);
    poly(c,[[-23,-111],[0,-132],[18,-111]],gold);
    glow(c,-8,-101,60,'#ffe3899f');
  }else if(id==='rack'){
    slab(c,-82,-139,164,137,glass);
    for(let i=0;i<6;i++){
      slab(c,-68,-130+20*i,136,14,black);
      rect(c,-58,-126+i*20,13,5,i%2?red:cyan);
    }
    for(const x of [0,20,40])ring(c,x,-78,9,42,x?red:blue,5);
  }else{
    floor(c,-93,-83,186,81,black);
    for(let i=0;i<6;i++)rect(c,-42-i*7,-72+i*12,84+i*14,5,slate);
    for(const x of [-87,79])floor(c,x,-141,8,139,blue);
    floor(c,-95,-145,190,30,pearl);rect(c,-94,-120,188,7,red);
  }
}

function school(c,id){
  const green='#37594c',chalk='#dce7bf';
  if(id==='landing'||id==='quiet'){
    const quiet=id==='quiet';
    floor(c,-90,-153,180,149,oak);
    if(!quiet){
      pane(c,-84,-125,101,63,chalk);
      for(let x=-70;x<18;x+=24)rect(c,x,-122,5,58,oak);
      floor(c,14,-132,63,128,black);
      floor(c,22,-100,51,60,green);
      for(const y of [-86,-77,-68])rect(c,38,y,30,2,cream);
    }
    const x=quiet?-60:64,w=quiet?120:27;
    floor(c,x,-124,w,121,tan);
    pane(c,x+4,-114,w-8,54,chalk);
    rect(c,x+5,-58,5,19,ink);
    for(const y of [-149,-13])floor(c,-99,y,198,9,green);
    if(quiet)rect(c,-24,-138,46,8,cream);
    else{
      floor(c,7,-154,64,26,cream);
      for(let i=0;i<2;i++){
        const a=16+31*i;
        line(c,[[a,-149],[a+10,-149],[a+10,-134],[a,-134]],green,3);
        rect(c,a,-143,10,3,green);
      }
      rect(c,35,-143,9,3,green);
    }
  }else if(id==='board'||id==='roll'||id==='glass'||id==='cupboard'||id==='lockers'){
    slab(c,-92,-149,184,147,oak,tan);
    for(let y=0;y<4;y++)for(let j=0;j<6;j++){
      const x=-84+j*29,h=-138+y*33;
      floor(c,x,h,26,29,green);
      if(id==='glass'){
        rect(c,x+4,h+10,18,16,j%2?mint:sand);rect(c,x+10,h+5,7,9,pearl);
      }else if(id==='cupboard'){
        for(let i=0;i<4;i++)rect(c,x+2,h+8+5*i,22,3,cream);
      }else if(!(id==='board'&&j===2&&y===2)&&!(id==='lockers'&&!j&&!y)){
        if(id==='lockers'){
          oval(c,x+8,h+17,4,9,pearl);oval(c,x+18,h+17,4,9,pearl);
        }else{
          rect(c,x+2,h+2,21,24,cream);
          dot(c,x+12,h+10,4,id==='roll'?red:oak,null);rect(c,x+5,h+19,13,2,tan);
        }
      }
    }
    if(id==='glass'||id==='cupboard'){
      for(const x of [-83,2]){rect(c,x,-140,82,131,'#aee2e732');line(c,[[x+3,-128],[x+3,-11],[x+80,-11],[x+80,-128]],tan,4)}
    }
  }else if(id==='empty'){
    for(const x of [-72,-43,37,66])floor(c,x,-71,9,69,iron);
    for(const x of [-41,52])floor(c,x,-142,8,90,green);
    poly(c,[[-84,-52],[-49,-84],[67,-84],[88,-52]],sand,oak,5);
    floor(c,-55,-142,124,39,tan);rect(c,-53,-137,117,6,sand);
    floor(c,-82,-52,168,10,tan);
  }else if(id==='clock'){
    floor(c,-48,-131,96,129,oak);pane(c,-27,-91,54,76,green);
    rect(c,-3,-100,6,63,gold);dot(c,0,-36,19,gold);
    dot(c,0,-132,62,tan);dial(c,0,-132,51);
  }else if(id==='music'||id==='piano'){
    if(id==='music'){
      pane(c,-96,-161,192,151,chalk,green);
      for(const x of [-90,66])bar(c,x,-154,30,112,4,wine,oak);
    }
    slab(c,-81,-103,162,100,'#492333',tan);
    if(id==='piano')lattice(c,-65,-96,130,38,tan);
    for(let x=-83;x<79;x+=11){
      floor(c,x,-54,10,26,pearl);
      if(x%4)rect(c,x-4,-54,7,14,black);
    }
    for(const x of [-17,9])rect(c,x,-13,8,10,gold);
  }else if(id==='sink'){
    floor(c,-97,-121,194,107,green);
    lattice(c,-97,-121,194,107,mint);
    for(let x=-65;x<=65;x+=65){
      pipe(c,[[x-9,-50],[x-9,-96],[x+13,-96],[x+13,-81]],8,alloy);
      floor(c,x-31,-57,62,49,pearl);oval(c,x,-50,24,7,slate);
    }
  }else if(id==='stairs'){
    for(let j=0;j<6;j++){
      floor(c,-53-j*8,-103+j*17,106+j*16,16,slate);rect(c,-53-j*8,-103+j*17,106+j*16,4,gold);
    }
    for(const d of sides)pipe(c,[[d*93,-5],[d*93,-63],[d*67,-118],[d*53,-159]],6,green);
  }else if(id==='table'){
    table(c,green);floor(c,-20,-94,86,28,cream);rect(c,22,-92,2,23,tan);
    floor(c,-68,-81,27,13,ink);dot(c,-54,-91,12,red);
  }else{
    for(const x of [-90,-29,32]){
      slab(c,x,-140,58,130,green);
      for(let i=0;i<3;i++)rect(c,x+9,-128+i*7,38,4,black);
    }
    floor(c,-91,-51,182,14,tan);
    for(const x of [-34,34]){dot(c,x,-19,18,pearl);ring(c,x,-19,8,18,red,4)}
  }
}

function mill(c,id){
  const copper='#cd743c',heavy='#274454',peach='#ffc9ae';
  if(id==='line'){
    trellis(c,-98,-157,196,17,copper);
    for(let i=0;i<3;i++){
      const col=[pink,mint,cream][i],x=i*61-61;
      rect(c,x-1,-143,3,23,black);
      ring(c,x,-124,6,6,sand);
      floor(c,x-3,-110,6,77,copper);
      floor(c,x-19,-39,38,7,heavy);
      // Wooden tailor's blocks on turntables, each with a buttoned waistcoat.
      floor(c,x-7,-114,14,18,sand);
      at(c,x,-101,()=>{
        poly(c,[[-21,4],[-6,-2],[6,-2],[21,4],[12,24],[18,43],[-17,43],[-12,23]],col);
        line(c,[[-8,2],[0,17],[9,2]],pearl,3);
        rect(c,-1,18,2,24,ink);
        for(let j=0;j<3;j++)dot(c,4,22+j*8,2,brass,null);
      });
    }
    slab(c,-97,-32,194,30,heavy,copper);
    for(let i=-84;i<88;i+=21)dot(c,i,-16,9,alloy);
  }else if(id==='drum'||id==='boiler'||id==='dye'){
    const triple=id==='dye';
    for(let i=0;i<(triple?3:1);i++){
      const x=triple?i*62-62:0,w=triple?24:67,b=id==='boiler'?copper:mint;
      pipe(c,[[x,-105],[x,-158],[x+25,-158]],12,copper);
      floor(c,x-w,-124,w*2,120,b);
      if(triple)rect(c,x-w+4,-62-i*19,2*w-8,57+i*19,[cyan,pink,sand][i]);
      oval(c,x,-125,w,15,b,ink);
      rect(c,x-w*.65,-119,8,105,'#ffffff8e');
      for(const y of [-114,-17])slab(c,x-w-5,y,w*2+10,12,brass);
      if(!triple){
        for(const d of sides)pipe(c,[[d*54,-89],[d*87,-89],[d*87,-53],[d*61,-53]],13,d===1?pink:mint);
        if(id==='drum')wheel(c,0,-59,36,heavy);else dial(c,0,-61,38);
      }
    }
  }else if(id==='arm'){
    slab(c,-99,-30,196,28,heavy);wheel(c,-61,-50,28,gold);
    pipe(c,[[-62,-48],[-35,-155],[61,-111]],29,gold);
    for(const [x,y] of [[-35,-155],[61,-111]]){
      dot(c,x,y,20,heavy);dot(c,x,y,8,cream);
    }
    for(const d of sides)pipe(c,[[61,-106],[61+d*30,-81],[61+d*18,-61]],8,alloy);
  }else if(id==='press'||id==='crane'){
    for(const x of [-84,66])slab(c,x,-142,18,138,id==='press'?mint:gold);
    slab(c,-94,-157,188,28,heavy);
    if(id==='press'){
      floor(c,-31,-129,62,47,copper);slab(c,-67,-93,135,27,mint);
      slab(c,-98,-36,196,33,heavy);
      for(let x=-78;x<79;x+=25)line(c,[[x,-28],[x-11,-9]],gold,10);
      slab(c,63,-117,35,43,heavy);dot(c,80,-91,8,pink);
    }else{
      wheel(c,0,-118,29,gold);line(c,[[0,-118],[0,-55]],iron,8);
      pipe(c,[[0,-62],[-15,-47],[-12,-24],[10,-20],[21,-37]],10,copper);
    }
  }else if(id==='spool'){
    for(const x of [-45,45]){
      floor(c,x-29,-111,58,98,x<0?pink:peach);
      for(let y=-104;y<-19;y+=7)rect(c,x-26,y,52,2,wine);
      for(const y of [-122,-16])oval(c,x,y,42,12,copper,ink);
      dot(c,x,-123,6,heavy);
    }
    line(c,[[45,-115],[77,-153],[97,-110]],pearl,4);
  }else if(id==='carts'||id==='cage'){
    for(let j=0;j<(id==='carts'?2:1);j++)at(c,id==='carts'?-49+j*99:0,0,()=>{
      feet(c,0,52,15);
      floor(c,-91,-93,182,68,mint);
      for(let i=0;i<4;i++){
        const x=i*41-61;
        floor(c,x-15,-147+8*(i%2),30,58,[cyan,sand,cream,pink][i]);dot(c,x,-142+8*(i%2),14,peach);
      }
      if(id==='cage')lattice(c,-92,-149,184,121,heavy);
    },id==='carts'?.55:1);
  }else if(id==='crate'){
    for(const [x,y] of [[-43,-113],[-91,-55],[4,-55]])box(c,x,y,87,52,mint);
  }else if(id==='case'){
    slab(c,-95,-36,190,33,heavy);
    for(let x=-84;x<94;x+=21)dot(c,x,-17,9,alloy);
    box(c,-84,-82,62,44,tan);box(c,-15,-104,96,66,sand);
    poly(c,[[-15,-104],[-49,-125],[18,-133],[31,-104],[70,-124],[95,-124],[80,-104]],pink);
  }else if(id==='sample'){
    table(c,mint);floor(c,-93,-126,186,63,pink);
    poly(c,[[-83,-121],[-34,-112],[-9,-82],[-85,-75]],cream);
    for(const d of sides){
      ring(c,57,-95+d*13,10,9,iron,5);line(c,[[50,-95+d*9],[-6,-95-d*17]],alloy,6);
    }
    for(let x=-86;x<=87;x+=8)rect(c,x,-70,3,6,black);
  }else{
    table(c,heavy);floor(c,-59,-125,121,23,mint);floor(c,21,-128,40,67,mint);
    wheel(c,58,-103,26,heavy);
    floor(c,-15,-149,20,23,pink);rect(c,-51,-110,5,45,alloy);
    line(c,[[-80,-70],[0,-70],[0,-18]],pink,14);
  }
}

function bound(c,x,y,w,h,t){
  floor(c,x,y,w,h,t);
  for(const d of [4,h-9])rect(c,x+1,y+d,w-2,4,sand);
  rect(c,x+2,y+7,2,h-15,'#ffffff4d');
}
function seal(c,x,y,r){
  dot(c,x,y,r,brass);dot(c,x,y,r*.75,wine,sand);
  dot(c,x,y-3,r*.28,black,null);rect(c,x-r*.13,y-3,r*.26,r*.6,black);
}
function archive(c,id){
  const amethyst='#ab65bc',dark='#462734',leaf='#deae6e';
  if(id==='sealed'){
    stone(c,-89,-118,178,116,dark,slate);
    dot(c,0,-111,80,slate,ink,6);
    for(let i=0;i<9;i++){
      const a=i/8*Math.PI;
      line(c,[[58*Math.cos(a),-111-58*Math.sin(a)],[80*Math.cos(a),-111-80*Math.sin(a)]],ink,3);
    }
    dot(c,0,-99,57,black);floor(c,-57,-105,114,103,black);
    for(let i=0;i<7;i++)rect(c,-23-5*i,-80+i*11,46+10*i,6,slate);
    dot(c,0,-150,38,dark,brass);
    fan(c,0,-150,8,()=>oval(c,0,-18,6,13,amethyst,ink));
    dot(c,0,-150,8,cream);
    for(const d of sides){
      line(c,[[-66*d,-105],[66*d,-12]],black,10);
      dash(c,[[-66*d,-105],[66*d,-12]],5,sand,6,3);
    }
    seal(c,0,-60,23);
  }else if(id==='oak'||id==='lyre'||id==='royal'){
    for(const x of [-45,45]){
      dot(c,x,-117,45,oak);dot(c,x,-117,34,black);
      floor(c,x-42,-121,84,119,dark);
      for(let j=0;j<3;j++)for(let i=0;i<5;i++){
        const h=32-(i*7+j)%9;
        const t=id==='royal'?[iron,cream,'#3a3670']:id==='lyre'?[tan,leaf,brass]:[wine,oak,'#913338'];
        bound(c,x-37+i*15,-8-38*j-h,13,h,t[(i+j)%3]);
      }
    }
    for(let i=0;i<4;i++)floor(c,-96,-8-i*38,192,6,oak);
    if(id==='lyre'){
      for(const d of sides)ring(c,d*19,-48,13,18,sand,4);
      oval(c,0,-34,19,29,brass,ink);floor(c,-15,-71,30,16,leaf);
    }else dash(c,[[-85,-95],[-14,-64],[69,-99]],5,cream,6,4);
  }else if(id==='index'){
    for(let i=0;i<6;i++)for(let j=0;j<3;j++){
      const x=i*31-92,y=j*41-125;
      slab(c,x,y,28,39,oak,brass);rect(c,x+4,y+11,20,9,cream);rect(c,x+9,y+26,10,4,sand);
    }
  }else if(id==='boxes'){
    for(let j=0;j<3;j++)box(c,-87+24*(j%2),-46-j*43,145,41,oak);
  }else if(id==='chest'||id==='safe'){
    if(id==='chest')oval(c,0,-88,88,40,oak,ink);
    box(c,-88,-99,176,96,id==='safe'?iron:oak);
    for(const d of sides)line(c,[[d*80,-91],[-d*80,-10]],brass,7);
    if(id==='safe')wheel(c,0,-55,38,brass);else seal(c,0,-55,21);
  }else if(id==='case'||id==='ledger'){
    stone(c,-88,-43,176,42,dark,slate);
    if(id==='case')oval(c,0,-99,83,79,'#aa68d287',amethyst,5);
    floor(c,-67,-130,134,85,wine);
    for(const x of [-48,33])rect(c,x,-130,16,85,brass);
    seal(c,0,-87,27);
    if(id==='case')line(c,[[-58,-76],[-61,-126],[-38,-153]],cream,4);
  }else if(id==='lamp'||id==='bell'){
    floor(c,-80,-23,160,20,dark);floor(c,-10,-130,20,113,brass);
    if(id==='lamp'){
      for(let i=0;i<7;i++)line(c,[[-15,-96+i*10],[15,-103+i*10]],leaf,5);
      poly(c,[[-55,-122],[0,-173],[55,-122],[41,-77],[-42,-77]],amethyst,brass,6);
      poly(c,[[-65,-127],[0,-176],[65,-127]],brass);glow(c,0,-102,65,'#c287fec2');
    }else{
      ring(c,0,-83,67,65,leaf,8);dot(c,0,-39,15,sand);
      poly(c,[[-59,-51],[-34,-74],[-24,-118],[24,-118],[34,-74],[59,-51]],brass);
    }
  }else if(id==='scroll'){
    floor(c,-72,-136,144,117,cream);for(const y of [-139,-23])slab(c,-90,y,180,21,oak,brass);
    for(let i=0;i<7;i++)rect(c,-52,-105+i*9,68+(i*19)%35,3,oak);
    dot(c,29,-42,15,wine);
  }else if(id==='wheel'){
    floor(c,-67,-24,134,24,dark);wheel(c,0,-80,73,brass);
    fan(c,0,-80,8,()=>floor(c,-17,-77,34,20,cream));
  }else if(id==='press'){
    for(const x of [-81,64])floor(c,x,-125,17,121,oak);
    floor(c,-12,-145,24,91,brass);floor(c,-92,-123,184,18,oak);
    floor(c,-65,-43,130,34,cream);floor(c,-70,-61,140,21,tan);floor(c,-66,-156,132,12,brass);
  }else{
    table(c,oak);for(const x of [-56,0])floor(c,x,-103,54,47,cream);
    for(let j=0;j<5;j++)for(const x of [-50,7])rect(c,x,-97+j*7,42,2,oak);
    rect(c,-4,-74,8,42,red);
    floor(c,68,-113,14,47,sand);oval(c,75,-122,5,14,pearl);glow(c,75,-129,51,'#ffc177bc');
  }
}

function monitor(c,x,y,r,t){
  dot(c,x,y,r,black,iron,4);ring(c,x,y,r-6,r-6,t,3);
  dot(c,x,y,r*.54,iron);dot(c,x,y,r*.34,t);
  oval(c,x-r*.13,y-r*.16,r*.14,r*.07,pearl);
}
function yellow(c,id){
  const sun='#ffc909',light='#fff161',ochre='#cd7d0f';
  if(id==='yellow'){
    floor(c,-98,-148,196,142,sun,ochre);
    for(let i=0;i<8;i++)rect(c,-94,-89+i*11,188,11,i%2?light:'#ffdf25');
    rect(c,-91,-123,104,75,sun);rect(c,-97,-145,194,5,light);
    rect(c,12,-133,63,89,pearl);
    poly(c,[[-98,-143],[-77,-119],[-77,-24],[-98,-5]],'#ef941c',null);
    poly(c,[[76,-130],[97,-143],[97,-8],[76,-47]],light,null);
    for(let i=0;i<5;i++){
      const x=-59+i*16,y=-19-i*16;
      poly(c,[[x,y],[x+65,y],[x+81,y-16],[x+16,y-16]],light,ochre);
      rect(c,x,y,66,15,i%2?'#e79215':'#faae13');
    }
    floor(c,-103,-160,206,11,black);
    for(const x of [-84,-69,54,69])rect(c,x,-163,8,24,iron);
  }else if(['orange','blue','green'].includes(id)){
    const col=id==='blue'?blue:id==='orange'?'#ff4a38':'#51bd82';
    slab(c,-93,-151,186,149,sun,light);
    floor(c,-68,-145,136,142,pearl,ochre);floor(c,-58,-136,116,129,col);
    if(id==='orange')dot(c,0,-103,19,pearl,null);
    else if(id==='blue')rect(c,-19,-119,38,38,pearl);
    else poly(c,[[-24,-83],[0,-123],[24,-83]],pearl,null);
    dot(c,38,-57,8,black);rect(c,30,-61,5,4,pearl);
    floor(c,-98,-152,196,9,light,ochre);
  }else if(id==='fold'){
    feet(c);
    for(let i=0;i<4;i++){
      const x=-96+48*i;
      poly(c,[[x,-137],[x+48,-149],[x+48,-13],[x,-6]],i%2?light:sun,ochre,3);
      rect(c,x+3,-128,3,118,pearl);
    }
  }else if(id==='paper'){
    for(const x of [-86,76])floor(c,x,-147,10,142,black);
    for(let i=0;i<3;i++){
      const y=-140+34*i;
      floor(c,-97,y,194,13,iron);floor(c,-72+i*8,y,139-i*16,51+i*10,[pearl,'#ffb394',sun][i]);
    }
  }else if(id==='cube'){
    for(let i=0;i<3;i++){
      const x=i%2?-44:-83,y=-44-i*48;
      floor(c,x,y,121,43,i%2?light:sun,ochre);
      poly(c,[[x,y],[x+26,y-11],[x+145,y-11],[x+121,y]],cream,ochre);
      poly(c,[[x+121,y],[x+145,y-11],[x+145,y+29],[x+121,y+43]],ochre,ochre);
    }
  }else if(id==='can'){
    for(let x=-81;x<82;x+=81)line(c,[[0,-82],[x,-6]],iron,10);
    floor(c,-69,-154,138,84,black);floor(c,-58,-143,116,62,pearl);
    for(const d of sides)poly(c,[[d*68,-150],[d*94,-169],[d*90,-53],[d*68,-74]],iron);
    glow(c,0,-106,108,'#ffde5993');
  }else if(id==='roll'){
    for(const x of [-86,74])floor(c,x,-95,12,93,ink);
    floor(c,-98,-105,196,20,black);
    poly(c,[[-68,-118],[59,-118],[58,-57],[94,-19],[54,-26],[22,-8],[-46,-22],[-68,-69]],pearl);
    floor(c,-74,-118,151,35,cream);oval(c,-71,-100,10,19,pearl,ink);
  }else if(id==='speaker'){
    poly(c,[[-95,-6],[-68,-113],[68,-113],[95,-6]],pearl);
    lattice(c,-68,-108,135,90,alloy);monitor(c,0,-59,51,sun);
  }else if(id==='cart'){
    feet(c);slab(c,-97,-36,194,16,sun);
    for(const y of [-95,-42])floor(c,-92,y,184,9,alloy);
    for(let x=-68;x<85;x+=30)floor(c,x,-85,8,43,alloy);
    for(const x of [-44,39])rect(c,x,-99,11,78,mint);
  }else if(id==='cable'){
    cable(c,-11,-51,80,black,7);line(c,[[68,-61],[99,-45],[86,-16],[26,-16]],black,8);
    floor(c,12,-24,36,19,pearl);rect(c,-39,-105,16,24,red);
  }else if(id==='clap'){
    floor(c,-91,-105,182,104,black);
    for(let y=-77;y<-13;y+=22)rect(c,-83,y,167,3,pearl);
    at(c,-88,-101,()=>{c.rotate(-.27);floor(c,0,-22,184,23,black);
      for(let x=14;x<181;x+=25)line(c,[[x,-20],[x-11,0]],sun,12)});
  }else{
    box(c,-90,-118,144,63,sun);box(c,-61,-55,142,53,sun);
  }
}

function screen(c,id){
  const ice='#c4f6ff',chrome='#7792ae',glass='#214671';
  if(id==='white'){
    for(const x of [-96,79])trellis(c,x,-182,18,176,alloy);
    slab(c,-92,-149,184,120,ice,pearl);
    rect(c,-88,-144,176,109,pearl);
    for(let i=0;i<34;i++){
      const x=(i%2?1:-1)*(57+(i*7)%46),y=-171+(i*17)%65;
      rect(c,x,y,6+i%9,8+i%6,[pearl,ice,black,chrome][i%4]);
    }
    for(let x=-85;x<87;x+=18)floor(c,x,-23,18,19,x%5?cyan:pearl);
    rect(c,-80,-141,150,99,pearl);
  }else if(id==='panel'||id==='slats'||id==='mirror'){
    const n=id==='mirror'?1:id==='panel'?3:5;
    floor(c,-93,-21,186,17,chrome);
    for(let i=0;i<n;i++){
      const x=-81+(i+.5)*162/n,w=65/n,h=-112-i*17;
      at(c,x,-20,()=>{
        c.rotate((i-n*.5)*.064);
        pane(c,-w,h,2*w,-h,n===5?ice:n===1?alloy:cyan);
        line(c,[[-w,h],[w,h],[-w,h+35]],pearl,5);
        dot(c,0,6,9,ink,pearl,3);
      });
    }
  }else if(id==='amp'||id==='lattice'||id==='baffle'){
    if(id==='lattice'){
      pane(c,-13,-164,26,159,glass);
      for(let i=0;i<3;i++)at(c,(i%2?26:-26),-35-i*52,()=>{
        c.rotate(i%2?.28:-.24);pane(c,-42,-35,84,70,cyan);
        lattice(c,-39,-34,78,68,ink);
      });
    }else if(id==='baffle'){
      for(let i=0;i<6;i++)for(let j=0;j<4;j++){
        const x=i*31-93,y=-129+j*31;
        slab(c,x,y,31,31,[pearl,chrome,glass,ice][(j+i*3)%4],ice);
      }
    }else for(let i=0;i<4;i++){
      const x=-91+i*46,y=-141+19*(i*3%4);
      slab(c,x,y,42,-y,pearl);rect(c,x+8,y+13,26,8,cyan);
      floor(c,x+6,-65,30,51,glass);lattice(c,x+6,-65,30,51,chrome);
    }
  }else if(id==='iris'){
    slab(c,-91,-142,182,139,black);
    dot(c,0,-86,88,cyan);dot(c,0,-86,77,black);
    fan(c,0,-86,8,()=>poly(c,[[0,-74],[54,-53],[-4,-28],[-32,-11]],chrome));
    dot(c,0,-86,24,cyan);
  }else if(id.startsWith('beam')){
    const dir=id==='beamA'?1:id==='beamB'?0:-1;
    slab(c,-77,-48,154,42,glass,chrome);
    for(let j=0;j<2-dir;j++)rect(c,-11*(1-dir)+22*j,-37,8,26,cyan);
    for(const d of sides)pipe(c,[[d*41,-49],[d*86,-78],[d*77,-114]],12,alloy);
    at(c,0,-101,()=>{
      c.rotate(dir*.45);
      slab(c,-48,-43,96,79,chrome);
      monitor(c,0,-21,51,[cyan,pearl,blue][dir+1]);
      glow(c,0,-33,87,'#a4fcffb1');
    });
  }else if(id==='grid'||id==='mixer'){
    slab(c,-93,-125,186,123,iron);
    if(id==='grid')for(let j=0;j<4;j++)for(let x=0;x<5;x++){
      floor(c,x*35-85,-113+26*j,31,23,(j+x*7)%6?pearl:blue);
    }
    else{
      for(const x of [-46,46])dial(c,x,-98,31);
      for(let i=0;i<9;i++){
        rect(c,-77+i*19,-68,4,57,pearl);floor(c,-81+i*19,-67+i*7%40,12,9,cyan);
      }
    }
  }else if(id==='meter'){
    slab(c,-93,-122,186,119,pearl);
    for(let i=0;i<7;i++){
      floor(c,-84+i*24,-113,23,99,glass);
      for(let j=0;j<4+(i*7)%6;j++)rect(c,-82+i*24,-21-10*j,18,6,j>6?ice:cyan);
    }
  }else{
    slab(c,-34,-151,68,143,blue,ice);
    for(let y=-133;y<-26;y+=16)ring(c,0,y,63,13,pearl,5);
    slab(c,-89,-34,178,31,ink);
  }
}

function glyph(c,x,y,n,r){
  dot(c,x,y,r+8,ink,sand,4);
  if(!n)ring(c,x,y,r*.79,r*.79,rose,6);
  else if(n===1)poly(c,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]],wine,rose,6);
  else poly(c,[[x-r,y+r*.65],[x,y-r],[x+r,y+r*.65]],wine,rose,6);
}
function templeRoof(c,y,s){
  at(c,0,y,()=>{
    poly(c,[[-102,-21],[-73,-17],[-31,-41],[0,-53],[31,-41],[73,-17],[102,-21],[86,-5],[53,3],[-53,3],[-86,-5]],'#214955');
    for(let i=-8;i<=8;i++){
      const x=i*8,y=-46+Math.abs(i)*3;
      line(c,[[x,y],[x*1.41,-5]],'#598576',3);
      dot(c,x*1.41,-5,3,sand,null);
    }
    line(c,[[-104,-21],[-85,-4],[-44,4],[44,4],[85,-4],[104,-21]],gold,3);
    rect(c,-67,6,134,6,wine);
    for(const x of [-80,75]){rect(c,x,-4,4,30,brass);oval(c,x+2,24,7,9,rose)}
  },s);
}
function lotus(c,x,y,r){
  fan(c,x,y,7,()=>oval(c,0,-r*.52,r*.32,r*.5,rose,wine,1));
  dot(c,x,y,r*.28,cream,null);
}
function courts(c,id){
  const jade='#386464',ruby='#ac234d';
  if(id==='strings'){
    floor(c,-86,-124,172,113,wine);
    lattice(c,-83,-123,166,108,'#d15e79');
    for(let i=-2;i<=2;i++)floor(c,i*36-5,-122,10,113,black);
    templeRoof(c,-128,1);
    floor(c,-95,-37,190,33,ruby);
    line(c,[[-99,-5],[99,-5]],gold,6);
    at(c,0,-60,()=>{
      c.rotate(-.08);
      floor(c,-99,-29,198,62,oak);
      rect(c,-93,-24,185,51,sand);
      for(let i=0;i<16;i++)rect(c,-56+i*5,-17,2,23,ink);
      for(let i=0;i<6;i++){
        const y=-18+i*8;
        rect(c,-94,y,186,3,rose);
        dot(c,85,y,2,cream,null);
      }
      for(let i=0;i<3;i++)rect(c,48+i*9,8,4,18,ink);
    });
    glow(c,0,-62,86,'#fc409849');
  }else if(id==='gatehouse'||id==='moon'){
    const gate=id==='gatehouse';
    floor(c,-80,-121,160,119,gate?ink:wine);
    for(const x of [-82,66])slab(c,x,-122,16,114,ruby,brass);
    if(gate){
      dot(c,0,-66,46,brass,sand,5);dot(c,0,-66,34,oak,brass);dot(c,0,-66,13,gold);
      floor(c,-60,-165,120,54,wine);lattice(c,-55,-166,110,52,rose);
      templeRoof(c,-167,.79);
    }else{
      dot(c,0,-60,55,'#ce6387',ink,6);
      for(const d of sides){
        line(c,[[0,-6],[d*31,-43],[d*23,-85]],black,7);
        line(c,[[d*31,-43],[d*46,-56]],ink,5);
      }
      dot(c,8,-80,14,cream);
    }
    templeRoof(c,-115,.99);
    for(let i=0;i<3;i++)floor(c,-62-12*i,-32+11*i,124+24*i,10,slate);
  }else if(id==='drum'){
    for(const d of sides)floor(c,d*57-7,-69,14,65,oak);
    dot(c,0,-87,82,wine);dot(c,0,-87,65,cream,brass,5);
    fan(c,0,-87,18,()=>dot(c,0,-74,4,sand,null));
    ring(c,0,-87,49,49,rose,7);
    line(c,[[-44,-78],[-22,-98],[24,-78],[43,-97]],ruby,9);
  }else if(id==='chime'){
    for(const x of [-90,79])slab(c,x,-148,13,143,ink);
    floor(c,-98,-148,196,14,wine);
    for(let i=0;i<5;i++){
      const x=i*32-64,y=-41-11*i;
      rect(c,x-2,-136,4,y+107,red);
      poly(c,[[x-15,y],[x-8,y-31],[x+8,y-31],[x+15,y]],brass);dot(c,x,y+3,4,gold);
    }
  }else if(id==='post'){
    floor(c,-63,-23,126,21,ink);floor(c,-7,-163,14,154,brass);
    ring(c,0,-146,24,23,sand,6);
    poly(c,[[-38,-128],[39,-128],[68,-103],[68,-68],[36,-40],[-38,-40],[-68,-69],[-68,-102]],rose,ink,5);
    for(let x=-32;x<42;x+=16)rect(c,x,-128,4,87,ruby);
    for(const x of [-38,0,38])rect(c,x,-40,4,28,wine);
    glow(c,0,-84,94,'#ffecaa8c');
  }else if(id==='vase'||id==='tree'){
    if(id==='vase'){
      for(const x of [-43,41]){
        const y=x<0?-66:-36;
        oval(c,x,y,46,-y,jade,ink);
        floor(c,x-26,y*2-21,52,31,mint);rect(c,x-18,y,9,19,cream);
      }
      line(c,[[41,-87],[23,-117],[74,-150]],ink,7);lotus(c,62,-141,21);
    }else{
      stone(c,-89,-20,178,19,iron,slate);
      for(const [x,y] of [[-72,-113],[-11,-157],[64,-136],[-39,-132],[52,-77]]){
        line(c,[[0,-23],[-22,-49],[3,-83],[x,y]],ink,11);
        line(c,[[0,-31],[-14,-49],[9,-81],[x,y]],pearl,3);
        for(let i=0;i<10;i++)lotus(c,x+22*Math.sin(i*37),y+17*Math.cos(i*26),10);
      }
    }
  }else if(id==='lotus'){
    oval(c,0,-55,99,53,slate,ink,4);oval(c,0,-59,80,40,'#472747',alloy,5);
    for(const x of [-45,12,56]){
      const y=x===12?-75:-53;
      oval(c,x,y,24,12,jade);lotus(c,x-10,y-10,15);
    }
  }else if(id==='arch'){
    for(let i=-5;i<=5;i++){
      const y=i*i*2.7;
      floor(c,i*17-8,y-92,17,28,slate);floor(c,i*17-4,y-133,8,42,ruby);
      dot(c,i*17,y-135,6,gold);
      if(i>-5)line(c,[[i*17-17,y-i*5.4-120],[i*17,y-120]],red,7);
    }
  }else if(id==='tiles'){
    feet(c);slab(c,-92,-48,184,19,oak);
    for(let y=-66;y>-135;y-=22)for(let x=-69;x<70;x+=46){
      oval(c,x,y,24,15,jade,ink);ring(c,x,y,15,8,mint);
    }
    for(const x of [-48,48])rect(c,x,-129,7,82,sand);
  }else{
    stone(c,-93,-24,186,22,ink,slate);
    for(const x of [-70,58])floor(c,x,-128,12,109,wine);
    glyph(c,0,-89,id==='round'?0:id==='diamond'?1:2,54);
  }
}

function band(c,x,y,r,t){
  at(c,x,y,()=>{
    slab(c,-51,-53,102,106,black,slate);
    monitor(c,0,0,43,t);
  },r/50);
}
function prism(c,id){
  const laser='#428dff',flame='#ff4039';
  if(['prism','crest','truncated'].includes(id)){
    const large=id==='prism',cut=id==='truncated',top=large?213:152,n=large?17:10;
    const a=large?12:-9;
    poly(c,[[-99,-12],[a,-top],[98,-12]],black);
    for(let j=0;j<n;j++){
      if(cut&&j<3)continue;
      const t=(j+.6)/n,h=(top-19)/n,y=-top+t*(top-20);
      for(let i=-j;i<=j;i++){
        const x=a*(1-t)+i*91/n;
        rect(c,x-2,y,large?4:7,h-2,i===0||Math.abs(i)===j?pearl:i<0&&!cut?laser:flame);
      }
    }
    if(cut){
      floor(c,-35,-114,59,12,flame);
      for(let y=-94;y<-18;y+=18)rect(c,-61,y,122,4,black);
    }else{
      line(c,[[-98,-14],[a,-top],[98,-14]],pearl,4);line(c,[[a,-top],[22,-14]],cyan,4);
      glow(c,a,-top,52,'#d7f3ff99');
    }
    slab(c,-99,-22,198,22,black);
    for(let x=-84;x<90;x+=21)dot(c,x,-10,6,x<0?cyan:flame);
  }else if(id==='bank'){
    for(let j=0;j<2;j++)for(let i=-1;i<=1;i++)band(c,i*64,-35-j*69,32,laser);
  }else if(id==='stack'){
    trellis(c,-98,-178,196,25);
    for(const d of sides)for(let i=0;i<5;i++)band(c,d*(63-i*i),-137+i*29,15,slate);
  }else if(id==='relay'){
    pane(c,-39,-154,78,132,blue);
    for(let y=-32;y>-157;y-=22)slab(c,-55,y,110,9,alloy,pearl);
    poly(c,[[-91,0],[-46,-33],[46,-33],[91,0]],slate);
    dot(c,0,-151,22,pearl);
  }else if(id==='rack'){
    slab(c,-83,-143,151,141,black);
    for(let i=0;i<4;i++){
      slab(c,-77,-133+32*i,141-i*9,28,iron);
      rect(c,-64,-121+32*i,14,8,flame);
    }
    for(const x of [49,61])ring(c,x,-72,23,62,laser,6);
  }else if(id==='laser'){
    floor(c,-80,-46,160,41,black);
    for(const [x,y] of [[0,-120],[-45,-59],[45,-59]])monitor(c,x,y,40,cyan);
  }else if(id==='panel'){
    slab(c,-96,-125,192,120,black);
    for(let x=0;x<13;x++)for(let y=0;y<8;y++)rect(c,-89+x*14,-113+y*13,10,10,(x+y)%2?flame:wine);
    line(c,[[-89,-13],[92,-113]],pearl,6);
  }else if(id==='split'){
    poly(c,[[-99,-21],[0,-157],[99,-21]],iron);
    for(let i=0;i<3;i++)monitor(c,(i-1)*42,i===1?-96:-48,23,[laser,pearl,flame][i]);
    cable(c,26,-24,41,black,3);
  }else if(id==='sub'){
    band(c,-24,-71,62,alloy);
    fan(c,-24,-71,21,()=>dot(c,0,-54,5,blue,null));
    slab(c,18,-48,78,45,black);lattice(c,20,-42,70,37,slate);
  }else if(id==='deck'){
    slab(c,-99,-127,198,124,iron);
    for(const d of sides){
      const x=d*56;
      dot(c,x,-81,39,black,alloy);dot(c,x,-81,14,d<0?laser:flame);
      for(let j=-2;j<3;j++)rect(c,x+j*13,-32,7,18,alloy);
    }
    dial(c,0,-25,19);rect(c,-2,-113,4,61,pearl);
  }else if(id==='switch'){
    slab(c,-93,-128,186,124,iron);
    for(let y=-81;y<-19;y+=27)for(let x=-76;x<82;x+=28){
      dot(c,x,y,9,black);line(c,[[x,y],[x+4,y-13]],alloy,5);
    }
    poly(c,[[-24,-99],[0,-127],[24,-99]],red);
  }else{
    for(let i=-1;i<2;i++){
      const x=i*55,y=i===0?-153:-97;
      poly(c,[[x-31,-7],[x-26,y],[x+28,y+28],[x+26,-7]],i<0?blue:flame);
      line(c,[[x+22,y+35],[x-21,-18],[x+23,-18]],pearl,4);
    }
    floor(c,-98,-29,196,22,iron);
  }
}

function record(c,x,y,r,t){
  dot(c,x,y,r,black);
  ring(c,x,y,r*.84,r*.84,iron);ring(c,x,y,r*.64,r*.64,iron);
  line(c,[[x+r*.34,y-r*.36],[x+r*.71,y-r*.6]],alloy,3);
  dot(c,x,y,r*.36,t);dot(c,x,y,3,cream,null);
}
function tide(c,id){
  const marine='#254369',coral='#ff835e',sea='#269495',green='#62b86b';
  if(id==='studio'){
    for(let i=0;i<46;i++){
      const x=Math.sin(i*93)*(87-i*.38),y=-9-i*1.14;
      const t=[marine,mint,wine,coral,gold][i%5];if(i%3===0)oval(c,x,y,15,7,t,ink);else floor(c,x-9,y,22,10,t);
    }
    slab(c,-76,-113,144,61,coral);
    for(let i=0;i<5;i++)dot(c,-57+23*i,-83,9,cyan,marine);
    slab(c,-65,-178,104,68,'#ffb88d',cream);
    pane(c,-56,-166,89,37,marine);rect(c,-13,-164,4,36,ink);
    floor(c,42,-160,36,95,marine);bar(c,42,-172,37,20,6,mint,sea);
    oval(c,60,-172,22,10,coral,ink);
    for(const x of [-37,12,65]){
      const y=x===-37?-221:-204;
      line(c,[[x,-176],[x,y]],ink,4);
      line(c,[[x-12,y+7],[x+11,y+4]],ink,3);
      dot(c,x,y,4,cream);
    }
    line(c,[[-37,-205],[-9,-190],[31,-187],[64,-204],[83,-118],[74,-79]],ink,2);
    rect(c,-83,-55,157,6,cream);
  }else if(id==='cabin'){
    bar(c,-82,-103,166,99,10,sea,mint);
    poly(c,[[-100,-99],[-69,-134],[54,-140],[98,-110]],coral);
    for(let x=-80;x<40;x+=13)line(c,[[x,-104],[x+17,-131]],wine,3);
    dot(c,26,-61,30,marine,cream,6);rect(c,-16,-31,76,6,sand);
    ring(c,-53,-52,22,22,cream,13);ring(c,-53,-52,22,22,red,7);
    floor(c,47,-50,25,20,coral);rect(c,52,-61,2,14,ink);
  }else if(id.startsWith('net')){
    const greenNet=id==='netA',bottles=id==='netB';
    for(const x of [-86,75])slab(c,x,-109+(x<0?14:-32),14,109-(x<0?14:-32),bottles?iron:tan,sand);
    if(bottles){
      floor(c,-96,-126,192,15,tan);
      for(let i=0;i<7;i++)at(c,-60+20*i,-69+i*7%25,()=>{
        c.rotate(Math.sin(i)*.45);
        floor(c,-7,-24,14,42,i%3?green:cream);floor(c,-4,-34,8,11,green);
      });
    }else if(greenNet){
      dot(c,3,-58,36,coral);for(const x of [-51,-26,45])dot(c,x,-56,16,cyan);
    }else{
      floor(c,-8,-123,15,120,tan);record(c,0,-59,37,pink);
      for(const x of [-45,42])ring(c,x,-53,28,28,ink,18);
    }
    const bag=[[-87,-94],[-17,-83],[83,-124],[71,-54],[29,-18],[-18,-9],[-69,-33]];
    poly(c,bag,'#07444332',marine,6);
    c.save();c.clip();lattice(c,-85,-129,170,133,greenNet?mint:cream);c.restore();
  }else if(id==='barge'){
    poly(c,[[-98,-69],[98,-69],[77,-12],[-82,-12]],marine,ink,5);
    floor(c,-78,-124,68,57,cream);pane(c,-70,-116,51,27,sea);
    rect(c,-75,-150,5,26,black);floor(c,-85,-131,85,11,coral);
    for(const x of [-2,39])box(c,x,-106,39,35,x<0?tan:mint);
    rect(c,-96,-64,192,9,coral);
    for(const x of [-45,44])ring(c,x,-42,19,19,ink,13);
    oval(c,0,-11,91,7,cyan);oval(c,10,-10,70,4,sea);
  }else if(id==='vinyl'||id==='beach'){
    oval(c,0,-22,96,23,'#f9a687',ink);
    if(id==='vinyl'){
      for(const [x,y,t] of [[-45,-62,coral],[45,-74,mint],[15,-51,coral]])record(c,x,y,46,t);
    }else{
      ring(c,-26,-68,41,41,black,23);
      box(c,15,-69,69,55,gold);
      ring(c,46,-101,23,23,coral,14);
      for(const x of [-71,-9]){floor(c,x,-78,18,59,green);floor(c,x+3,-93,12,23,mint)}
    }
    oval(c,0,-19,89,14,'#ffc188');
    for(let i=-6;i<6;i++)dot(c,i*13,-14+i*i%9,4,[coral,mint,cream][Math.abs(i)%3],null);
  }else if(id==='tank'){
    trellis(c,-61,-111,122,108,tan);
    floor(c,-82,-140,164,76,mint);oval(c,0,-139,82,17,cyan,ink);
    for(const x of [-68,-57,-31,9])rect(c,x,-109,6,18+x%19,tan);
    for(const x of [36,61])rect(c,x,-151,5,142,iron);
    for(let y=-141;y<-8;y+=13)rect(c,37,y,25,3,iron);
  }else if(id==='mast'){
    at(c,0,-8,()=>{
      c.rotate(.13);
      bar(c,-15,-153,31,151,3,red,cream);
      for(let i=0;i<4;i++){
        const d=i%2?1:-1,y=-138+i*29;
        poly(c,[[0,y],[86*d,y+17],[0,y+23]],[gold,green,coral,mint][i]);
      }
      dot(c,0,-161,14,gold);
    });
  }else if(id==='palm'){
    pipe(c,[[-54,-9],[-43,-67],[-4,-148]],19,oak);
    dash(c,[[-54,-9],[-43,-67],[-4,-148]],18,tan,9,3);
    for(let i=0;i<7;i++)at(c,-5,-146,()=>{
      c.rotate(-1.92+i*.64);
      poly(c,[[0,0],[-13,-46],[-4,-54],[-16,-65],[0,-90],[21,-62],[8,-58],[24,-45]],i%2?green:sea);
    });
    for(const x of [-29,-3,19])dot(c,x,-128,12,coral);
    oval(c,-39,-9,58,8,coral);
  }else if(id==='gram'){
    box(c,-80,-49,159,44,sea);oval(c,0,-54,70,18,ink);
    oval(c,2,-54,24,7,cyan);pipe(c,[[52,-57],[52,-81],[21,-87]],7,cream);
    poly(c,[[31,-84],[48,-104],[84,-146],[-18,-178],[-46,-104]],sand);
    oval(c,-15,-134,55,43,brass,gold,5);oval(c,-8,-128,37,25,oak);
  }else if(id==='dish'){
    box(c,-84,-45,168,41,sea);pipe(c,[[38,-38],[16,-110]],14,slate);
    at(c,0,-103,()=>{
      c.rotate(-.43);
      oval(c,0,0,48,73,cream,ink,4);oval(c,-4,-4,36,55,alloy);
      line(c,[[2,-52],[-51,-26],[1,36]],iron,5);dot(c,-51,-25,13,coral);
    });
  }else{
    bar(c,-88,-57,177,49,6,tan,oak);
    floor(c,-41,-117,82,99,marine);oval(c,0,-117,56,15,sea,ink);
    cable(c,0,-36,84,sand,6);ring(c,-41,-95,34,32,gold,12);
  }
}

function spotlight(c,x,y,r,col){
  dot(c,x,y,r,black,alloy,3);dot(c,x,y,r*.77,col);
  dot(c,x-r*.23,y-r*.31,r*.29,pearl,null);glow(c,x,y,r*1.7,col+'87');
}
function stands(c,id){
  const burgundy='#92243b',signal='#ffbf27';
  if(id.startsWith('seats')){
    const large=id==='seatsB',west=id==='seatsA',dir=west?1:-1;
    const rows=large?6:5;
    for(let j=rows-1;j>=0;j--){
      const y=-18-j*21;
      for(let i=-5;i<6;i++){
        const x=i*17,h=y+(large?-i*i*.45:dir*i*4);
        const lit=j===3&&i===(large?0:west?-2:1);
        floor(c,x-9,h,19,17,slate);
        if(large&&Math.abs(i)<=1&&j<3){rect(c,x-9,h,19,19,black);continue}
        if(!large&&i===dir*(j-2)){rect(c,x-8,h+1,17,5,cream);continue}
        const t=lit?signal:j===2?cream:j%2?burgundy:red;
        floor(c,x-7,h-8,14,13,t);rect(c,x-7,h+7,14,5,t);
        if(lit){
          glow(c,x,h,42,'#ffbc17e5');
          floor(c,x-10,h-14,20,18,gold,pearl);rect(c,x-10,h+7,20,5,pearl);
          beam(c,x,h,18,x+dir*27,-159,'#fff18070');
        }
      }
    }
    if(large){
      trellis(c,-95,-166,190,20);
      for(let i=-4;i<=4;i++)poly(c,[[i*21-12,-165],[i*21+12,-165],[i*20,-191+i*i]],i%2?cream:burgundy);
    }else for(const y of [-27,-14])line(c,[[-92,y-dir*18],[92,y+dir*18]],alloy,4);
  }else if(id==='spotA'||id==='spotC'){
    const left=id==='spotA',w=left?4:3;
    trellis(c,-28,-133,56,131);floor(c,-93,-168,186,86,black);
    for(let j=0;j<w*2;j++){
      const x=(j%w-(w-1)/2)*44,y=-145+(j>=w?40:0);
      spotlight(c,x,y,19,j===(left?w*2-1:w)?signal:cream);
    }
    slab(c,-61,-22,122,22,slate);
  }else if(id==='doors'){
    for(const x of [-46,46]){
      dot(c,x,-88,44,slate);floor(c,x-43,-91,86,89,slate);
      floor(c,x-31,-81,62,81,burgundy);
      for(let y=-73;y<-4;y+=11)rect(c,x-30,y,60,3,ink);
      rect(c,x-23,-107,46,16,cream);
    }
    poly(c,[[-101,-145],[93,-118],[93,-98],[-101,-126]],alloy);
  }else if(id==='glass'){
    slab(c,-88,-97,176,91,slate);
    poly(c,[[-94,-119],[92,-119],[81,-54],[-75,-54]],'#294456',black,5);
    for(const x of [-65,13]){
      pane(c,x,-107,54,33,mint);
      for(let i=0;i<8;i++)rect(c,x+8*i,-48,5,6,i%2?red:cyan);
    }
    trellis(c,-96,-133,192,16);
    for(let x=-72;x<75;x+=9)rect(c,x,-34,6,22,ink);
    rect(c,-12,-145,6,13,red);
  }else if(id==='light'){
    for(const x of [-82,0,82])pipe(c,[[0,-91],[x,-6]],9,slate);
    floor(c,-78,-142,143,80,black);spotlight(c,0,-103,45,signal);
    for(const d of sides)poly(c,[[d*53,-146],[d*92,-128],[d*58,-72]],iron);
    cable(c,54,-21,38,black,3);
  }else if(id==='band'){
    for(const x of [-71,73]){
      floor(c,x-4,-126,8,123,alloy);oval(c,x,-123,35,7,brass,gold,3);
      floor(c,x-25,-76,50,53,red);oval(c,x,-76,25,9,pearl);
    }
    for(const x of [-29,22]){floor(c,x-19,-115,42,44,burgundy);oval(c,x,-115,21,6,alloy)}
    dot(c,-1,-50,51,black,alloy,6);dot(c,-23,-39,8,iron);
  }else if(id==='car'){
    feet(c,0,67,21);rect(c,-90,-41,183,16,red);
    box(c,-94,-114,112,78,black);
    floor(c,24,-132,54,102,red);pane(c,34,-121,42,47,mint);floor(c,33,-79,65,56,red);
    dot(c,-17,-21,19,black);dot(c,-17,-21,9,alloy);
  }else if(id==='stand'){
    slab(c,-83,-134,166,130,burgundy);
    pane(c,-72,-102,144,65,black);
    for(let x=-59;x<27;x+=19){rect(c,x,-67,12,28,mint);rect(c,x+3,-78,5,13,mint)}
    for(const x of [39,53])rect(c,x,-81,6,42,alloy);
    bar(c,-94,-151,188,42,9,cream,red);floor(c,-94,-42,188,12,alloy);
  }else if(id==='pa'){
    for(let i=-1;i<2;i++)for(let j=0;j<(i?2:3);j++)band(c,i*62,-33-62*j,30,alloy);
  }else if(id==='amp'){
    slab(c,-89,-114,178,111,black);floor(c,-76,-99,152,85,brass);
    lattice(c,-74,-95,147,77,oak);
    slab(c,-65,-142,130,28,ink);for(let i=-4;i<5;i++)dot(c,i*13,-127,4,pearl,null);
    for(const x of [-31,0,31])oval(c,x,-146,8,13,tan,gold,2);
  }else{
    feet(c);box(c,-91,-84,182,65,black);box(c,-81,-129,109,45,iron);
    rect(c,-68,-66,31,9,red);rect(c,-18,-117,32,9,red);
  }
}

function gate(c,u,opened){
  const wood=u===ARCHIVE||u===COURTS||u===TIDE;
  for(const d of sides){
    const x=d*86;
    slab(c,x-13,-85,26,82,wood?oak:u===STANDS?red:u===YELLOW?pearl:iron);
    if(u===COURTS)at(c,x,-86,()=>templeRoof(c,0,.29));
    else if(u===TIDE)oval(c,x,-86,19,10,mint,ink);
    else if(u===ARCHIVE)seal(c,x,-86,19);
    else if(u===PRISM){
      for(let j=0;j<5;j++)rect(c,x-8,-74+j*14,16,6,j%2?pearl:blue);
    }else if(u!==YELLOW&&u!==SCHOOL){
      const t=opened?cyan:red;
      floor(c,x-9,-84,18,31,t);glow(c,x,-70,33,t+'7b');
    }
    if(!opened)continue;
    if(u===SCHOOL||u===COURTS)lattice(c,x-12,-74,24,57,u===SCHOOL?alloy:rose);
    else if(u===TIDE)for(let i=0;i<5;i++)dot(c,x,-70+13*i,8,i%2?cream:pink);
    else if(u===YELLOW)bar(c,x-17,-112,34,106,4,gold,'#ffe542');
    else if(u===SCREEN)for(let i=0;i<4;i++)floor(c,x-10,-109-i*14,20,13,i%2?pearl:cyan);
    else if(u===STANDS)for(const dx of [-5,5])rect(c,x+dx,-44,4,43,alloy);
  }
  if(opened)return;
  if(u===OFFICE){
    for(const x of [-75,3])pane(c,x,-62,72,57,red);
  }else if(u===SCHOOL||u===COURTS){
    const paper=u===COURTS;
    for(const x of [-74,2]){
      floor(c,x,-73,72,66,paper?wine:'#4f3939');
      lattice(c,x,-73,72,66,paper?rose:alloy);
    }
  }else if(u===MILL){
    floor(c,-80,-54,160,40,black);
    for(let i=-54;i<82;i+=26)line(c,[[i,-52],[i-20,-17]],gold,14);
  }else if(u===ARCHIVE){
    for(let x=-70;x<=70;x+=14){
      floor(c,x-3,-67,6,63,iron);poly(c,[[x-7,-65],[x,-85],[x+7,-65]],brass);
    }
    rect(c,-83,-50,166,9,alloy);seal(c,0,-41,21);
  }else if(u===YELLOW){
    bar(c,-79,-112,162,108,14,gold,'#ffe542');rect(c,-3,-111,6,108,black);
  }else if(u===SCREEN){
    for(let y=-62;y<-10;y+=27)for(let x=-73;x<65;x+=25){
      floor(c,x,y,23,22,pearl);rect(c,x+5,y+5,14,12,cyan);
    }
  }else if(u===PRISM){
    for(const d of sides)line(c,[[d*77,-64],[d*8,-41],[d*77,-13]],red,12);
  }else if(u===TIDE){
    line(c,[[-85,-64],[0,-24],[85,-64]],sand,8);
    for(let i=-4;i<=4;i++)dot(c,i*17,-24-Math.abs(i)*8,11,i%2?cream:'#ff795a');
  }else{
    for(const d of sides)for(const r of sides)pipe(c,[[d*76,-45],[d*3,-45+r*23]],8,alloy);
  }
}

const paint={
  [OFFICE]:office,[SCHOOL]:school,[MILL]:mill,[ARCHIVE]:archive,[YELLOW]:yellow,
  [SCREEN]:screen,[COURTS]:courts,[PRISM]:prism,[TIDE]:tide,[STANDS]:stands
};

function elevation(c,u,item){
  c.lineJoin='round';
  c.scale(item.w/200,item.id==='pass' ? .83 : Math.min(1.2,(item.h+33)/151));
  if(item.id==='pass')gate(c,u,item.opened);
  else paint[u](c,item.id);
}

// Atlas and scene canvases have different lifetimes. Keep their pixel
// buffers independent, and never cache a player fade or an animation.
const scenes=new WeakMap();
function prop(c,room,item,time,{player,reducedMotion=false}={}){
  const u=room.universe,base=item.y+item.h/2,t=reducedMotion?0:time;
  c.save();
  c.translate(item.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-item.x)<item.w/2+17)c.globalAlpha*=.38;
  let cache=scenes.get(c);
  if(!cache){cache=new Map();scenes.set(c,cache)}
  const key=u+'/'+item.id+(item.opened?'/open':'');
  let buffer=cache.get(key);
  if(!buffer&&c.canvas?.ownerDocument){
    buffer=c.canvas.ownerDocument.createElement('canvas');
    buffer.width=Math.ceil(Math.max(160,item.w)/2)+60;
    buffer.height=186;
    const brush=buffer.getContext('2d');
    brush.scale(.5,.5);brush.translate(buffer.width,340);
    elevation(brush,u,item);cache.set(key,buffer);
  }
  if(buffer){
    c.imageSmoothingEnabled=false;
    c.drawImage(buffer,-buffer.width,-340,2*buffer.width,372);
  }else elevation(c,u,item);
  const id=item.id;
  if(u===PRISM&&id==='prism'){
    for(let i=0;i<9;i++)glow(c,-134+i*34,-12,16+6*Math.cos(3*t-i),i<4?'#8ec9ffbc':'#ffb289cf');
  }else if(u===OFFICE&&id==='bay'){
    glow(c,-35,-98,61+17*Math.sin(2*t),'#ff717870');
  }else if(u===ARCHIVE&&id==='sealed'){
    glow(c,0,-171,41+8*Math.sin(2*t),'#cd76ff8d');
  }else if(u===COURTS&&id==='strings'){
    for(let i=0;i<3;i++)glow(c,-108+i*85,-80-i*6,28+9*Math.sin(i+3*t),'#ff7bce92');
  }else if(u===MILL&&id==='line'){
    for(let i=-2;i<3;i++)glow(c,32*i,-17,9+4*Math.sin(2*t+i),'#e1fffba0');
  }else if(u===SCREEN&&id==='white'){
    for(let i=0;i<8;i++){
      const n=(t*18+i*19)%72;
      rect(c,(i%2?1:-1)*(110+14*Math.sin(i+n*.06)),-147-n,7,7,'#c7ffff92');
    }
  }else if(u===TIDE&&id==='studio'){
    glow(c,-49,-251,17+11*Math.sin(2*t),'#ff533ec0');
  }else if(u===STANDS&&id==='seatsB'){
    glow(c,0,-100,33+12*Math.sin(2*t),'#ffe2789b');
  }
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}){
  const u=room.universe,t=reducedMotion?0:time;
  c.save();c.translate(0,FOOT);
  if(u===STANDS||u===SCREEN){
    for(const x of [349,878,1519]){
      const aim=x===878?904:x<878?515:1215;
      beam(c,aim+28*Math.sin(t*.8+x),516,58,x,814,u===STANDS?'#ffe89a2d':'#cefbff3e');
    }
  }else if(u===YELLOW){
    for(let i=0;i<5;i++)line(c,[[160+i*380,70],[440+i*380+27*Math.sin(t),1036]],'#fff97626',84);
  }
  const col=palette[u][4];
  for(let i=0;i<52;i++){
    const x=94+i*169%1651+26*Math.sin(i+t*.9),y=1031-(i*139+18*t)%930;
    if(u===COURTS)oval(c,x,1072-y,4,2,rose);
    else if(u===TIDE)line(c,[[x,y],[x+18,y-3],[x+31,y+1]],'#e8ffea8b',3);
    else if(u===OFFICE)line(c,[[x,y],[x+6,y-21]],'#acceff84',2);
    else if(u===ARCHIVE||u===PRISM)glow(c,x,y,10,col+'ae');
    else rect(c,x,y,2+i%4,2+i%4,col+'bf');
  }
  c.restore();
}
