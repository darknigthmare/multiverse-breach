// Ten original backstage districts. A footprint, its studio brief and the
// prop used both on the ground and in the atlas share one permanent id.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, cream, gold, ink, rect, line, poly, oval, glow, at, floor, stone } from './mosaicFacadeBrushes.js';

const FOX='Babymetal', PAIR='Band-Maid', PINK='Bigflo & Oli', CUBE='Deadmau5';
const CELLAR='Eminem', NAVE='Ghost', MARKET='Ladybaby', RIDE='Nightwish';
const SCRAP='Skrillex', WAVE='Vocaloid';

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
  [FOX]:district(FOX,{
    course:[[87,300],[249,155],[457,78],[734,138],[918,243],[1116,130],[1357,72],[1578,148],[1740,300]],
    rings:[1,2,3,4,5],
    relays:[[249,155,'Tribune des comètes','Comet stand'],[1526,1044,'Rampe orbitale','Orbital ramp']],
    blocks:[
      ['rim',226,409,179,174,'Tribune des comètes. Deux rangs de loges noires séparés par des marches écarlates, marquise anguleuse et guirlande de lampes en étoile.'],
      ['drum',439,417,123,159,'Tambour du zénith. Grand taiko de bois rouge sang sur un chevalet noir, peau crème bordée de clous dorés et paire de baguettes en travers.'],
      ['spike',628,388,137,231,'Aiguille du couchant. Monolithe de métal bleui à pointe oblique, trois incrustations rouges en losange et flanc à arêtes de chrome.'],
      ['fox',899,444,303,145,'Porte du renard. Arche d’acier noir entre deux hautes pointes de cuivre rouge inclinées, linteau brisé souligné d’un double trait blanc et escalier de lave.'],
      ['orbit',1162,413,136,183,'Sphère céleste. Globe violet sur berceau noir, fins méridiens d’or, deux orbites elliptiques de métal et petit astre blanc en surplomb.'],
      ['pass',1327,445,129,43,'Écluse des météores. Deux demi-soleils rouges à rayons dorés se rejoignent sur une plaque d’acier. Les rentrer dans les deux piliers pour ouvrir.'],
      ['flare',1474,432,102,148,'Foyer de l’arène. Large coupe d’or aux bords relevés sur pied de fer torsadé, flamme rouge à cœur jaune vif.'],
      ['mirror',1635,402,110,197,'Aiguille du levant. Forme de lame argentée, jour en chevron noir et joint rouge entre deux pans de métal rivetés.'],
      ['gong',255,645,190,126,'Gong des orbites. Disque de bronze à centre bombé suspendu par deux liens pourpres à un portique noir, maillet à tête rouge.'],
      ['beam',1515,659,146,118,'Batterie de poursuites. Trois optiques ambrées en triangle et ailettes de protection rouges sur une rotation de métal noir.'],
      ['fan',242,924,199,115,'Éventail de la fosse. Panneau de laque écarlate déployé sur des rayons d’or, croissant d’ivoire et petit socle noir.'],
      ['comet',592,904,185,155,'Fragment de comète. Éclat de cristal en suspension au-dessus d’une couronne de débris de basalte striés de rouge et de violet.'],
      ['lift',1089,918,154,121,'Ascenseur de la fosse. Cabine rouge contre un treillis de poutrelles à croisillons, câble d’acier et rampe de diodes ambrées.'],
      ['rings',1408,928,118,117,'Trois couronnes. Anneaux lumineux verticaux de tailles différentes sur trois supports biseautés de métal sombre.'],
      ['amp',1645,910,115,91,'Caisson des gradins. Membrane de basse aux reflets violets entre deux évents triangulaires et barre de protection en acier rouge.']
    ],
    ways:[
      ['rim',68,[87,300],[87,996],[125,1044],[1710,1044],[1740,934],[1740,245]],
      ['arena',74,[87,548],[396,548],[568,559],[833,586],[1027,586],[1275,550],[1478,539],[1740,539]],
      ['fall',60,[87,792],[408,792],[575,744],[782,705],[1112,705],[1349,779],[1740,779]],
      ['halo',62,[396,548],[405,690],[560,785],[842,812],[1100,812],[1302,776],[1398,668],[1345,547]],
      ['bend',50,[349,119],[349,548]],['beat',50,[533,95],[533,559]],
      ['star',51,[726,136],[726,576],[782,705],[782,1044]],
      ['sun',54,[1116,130],[1080,269],[1080,579],[1112,705]],
      ['lock',57,[1327,80],[1327,548]],['zenith',45,[1566,143],[1566,539]],
      ['rise',51,[405,690],[408,1044]],['crossing',64,[1100,812],[1243,835],[1243,915],[1243,1044]],
      ['exit',53,[1349,779],[1526,836],[1526,1044]]
    ],
    brief:'Un chemin de crête dessine deux pointes au nord de l’arène. La porte du renard domine une fosse de basalte où les rampes se croisent en orbites. Le gong de l’ouest répond à la sphère céleste. Trois couronnes annoncent la sortie des gradins vers le sud.'
  }),
  [PAIR]:district(PAIR,{
    course:[[1740,247],[1577,247],[1383,94],[1153,94],[966,265],[769,94],[514,94],[330,256],[105,256]],
    rings:[2,3,4,5,6],
    relays:[[330,256,'Coulisse rubis','Ruby wing'],[1577,247,'Coulisse saphir','Sapphire wing']],
    blocks:[
      ['counter',235,420,176,178,'Comptoir du service. Façade de merisier à trois panneaux cerclés de laiton, étagère de tasses ivoire et comptoir en marbre noir.'],
      ['pass',406,421,120,40,'Porte du personnel. Deux battants de bois sombre à hublots ronds et plinthes de cuivre, rangés derrière leurs montants à l’ouverture.'],
      ['bass',569,429,121,160,'Basse de la coulisse. Instrument à quatre cordes, corps grenat à deux échancrures, manche crème incliné sur un support en X.'],
      ['ruby',766,447,198,130,'Estrade rubis. Plateau de bois noir à trois degrés rouges, baldaquin à franges blanches et grand baffle à tête dorée sous un projecteur rubis.'],
      ['keys',934,441,91,133,'Escalier des rappels. Touches de piano ivoire alternant avec des contremarches de bois noir entre deux rampes en laiton.'],
      ['sapphire',1104,446,202,137,'Estrade saphir. Socle en gradins bleus, rideaux plissés à feston blanc et batterie compacte à deux cymbales sous une poursuite bleue.'],
      ['guitar',1381,399,111,200,'Guitare de la coulisse. Guitare électrique bleu nuit à six cordes, plaque de protection blanche, doubles micros chromés et petite sangle pendante.'],
      ['cups',1582,422,161,152,'Vaisselier du service. Buffet noir à deux arches de verre, quatre tasses à oreille par tablette et deux boutons dorés.'],
      ['linen',255,636,207,120,'Lingère de tournée. Caisse de bois brun sur roulettes, piles de nappes blanches à bordure en dentelle et large sangle rouge.'],
      ['bell',1568,641,140,130,'Sonnette de service. Large dôme de laiton poli et tige à bouton noir sur une tablette de bois sombre à pieds tournés.'],
      ['stool',214,918,154,117,'Tabourets du comptoir. Deux sièges décalés de velours grenat et bleu, pieds noirs, arceaux de cuivre et long repose-pied.'],
      ['tray',632,914,183,120,'Desserte des loges. Chariot doré à deux étages, cloche d’argent, soucoupe et roulettes noires sous le plateau.'],
      ['set',1124,916,168,122,'Théière du service. Théière de porcelaine ivoire, bourrelet bleu et filet doré, anse haute et long bec sur nappe à carreaux.'],
      ['pedals',1412,920,155,111,'Pédalier de scène. Trois pédales rouge, noire et bleue reliées par des cordons courts à fiches dorées.'],
      ['cases',1635,909,143,122,'Étuis des instruments. Deux longs étuis noirs de formes différentes, coutures claires, attaches en métal et poignées de cuir.']
    ],
    ways:[
      ['back',65,[105,256],[105,1040],[1740,1040],[1740,247]],
      ['red',64,[105,546],[435,546],[742,546],[932,689],[1124,804],[1465,804],[1740,804]],
      ['blue',64,[1740,546],[1408,546],[1124,546],[932,689],[742,804],[447,804],[105,804]],
      ['left',60,[406,189],[406,546],[518,664],[447,804],[447,1040]],
      ['right',60,[1484,173],[1484,546],[1386,666],[1465,804],[1529,874],[1529,1040]],
      ['centre',72,[742,546],[1124,546],[1124,804],[742,804],[742,546]],
      ['ivory',42,[648,94],[648,546]],['ebony',55,[1268,94],[1268,546]],
      ['bar',47,[518,664],[742,664]],['till',47,[1124,666],[1386,666]],
      ['tables',61,[742,804],[812,861],[812,1040]],
      ['keys',57,[1124,804],[1282,837],[1282,1040]]
    ],
    brief:'Deux scènes jumelles, rideau rubis à l’ouest et rideau saphir à l’est, encadrent un escalier de piano. Leurs allées se croisent en nœud sur un damier noir et crème. De chaque côté, une boucle de service dessert le comptoir, la vaisselle et le matériel de tournée.'
  }),
  [PINK]:district(PINK,{
    course:[[89,761],[89,492],[89,267],[265,110],[549,110],[735,238],[1147,238],[1325,110],[1575,110],[1740,251]],
    rings:[0,1,2,3,4],
    relays:[[89,761,'Berge des platanes','Plane tree bank'],[1575,110,'Passage du théâtre','Theater arcade']],
    blocks:[
      ['bridge',219,424,142,146,'Pont du canal. Deux arches de maçonnerie rose, bandeaux blancs à la clef, fines balustrades et deux réverbères en fonte sombre.'],
      ['plane',419,390,131,226,'Platane de la place. Tronc pâle à plaques d’écorce, fourche basse et quatre groupes de feuilles vert olive au-dessus d’une grille de fonte.'],
      ['wing',621,428,139,155,'Aile de la place. Mur de brique rose à encadrements de pierre, hautes baies en arc et balcons en fer sous un toit de tuiles.'],
      ['capitole',903,447,311,137,'Façade du Capitole. Huit colonnes de marbre rose sous un fronton triangulaire à horloge. Arcades de brique claire, garde-corps noirs et bandeaux couleur crème.'],
      ['theatre',1188,422,159,165,'Porche du théâtre. Haut arc blanc entre deux pans de brique, affiche de spectacle rouge sans texte, vantaux vitrés et store noir.'],
      ['pass',1376,435,132,42,'Grille des coulisses. Montants en brique, barreaux noirs à fleurons de laiton et deux médaillons de cuivre. Faire glisser les vantaux derrière les montants à l’ouverture.'],
      ['zenith',1585,427,205,158,'Voûte du Zénith. Toit bas en segment de cercle, anneau de poutrelles gris zinc, portail central vitré et projecteurs roses sous la marquise.'],
      ['lock',267,641,196,121,'Écluse de la berge. Perré de briques roses, deux portes de bois en biais retenues par des barres de fonte et roue de manœuvre.'],
      ['poster',1529,648,143,125,'Colonne à affiches. Fût octogonal vert bouteille couronné de fonte, affiches superposées rose et crème aux coins déchirés.'],
      ['barge',272,926,218,122,'Péniche du canal. Coque longue bleu ardoise, cabine ivoire à petits hublots, bouée rouge et pots de fleurs sur le toit.'],
      ['market',617,908,209,127,'Marché aux violettes. Étal de bois sous une toile rose rayée d’ivoire, deux caisses de petites fleurs violettes liées de rubans.'],
      ['duo',1111,913,182,117,'Pupitre des deux voix. Deux micros décalés sur pied de métal et deux retours noirs marqués de rose de part et d’autre d’une marche.'],
      ['fountain',1416,913,170,114,'Fontaine de la place. Vasque claire en pierre à deux étages, filets d’eau turquoise et assise octogonale rose.'],
      ['bus',1645,910,125,108,'Navette du concert. Petit bus de profil à toit crème, grande vitre bleu noir et deux portes orange à montants clairs.']
    ],
    ways:[
      ['quay',68,[89,761],[89,1044],[1740,1044],[1740,245]],
      ['plane',52,[328,110],[328,550],[89,550]],['lane',45,[527,110],[527,553]],
      ['arch',53,[725,231],[725,551]],['facade',50,[1083,238],[1083,551]],
      ['passage',62,[1376,110],[1376,550]],
      ['place',86,[328,550],[707,550],[1143,550],[1740,550]],
      ['arcade',81,[89,778],[471,778],[707,805],[1143,805],[1380,778],[1740,778]],
      ['water',48,[471,550],[471,1044]],['square',64,[707,550],[707,805],[815,820],[809,898],[809,1044]],
      ['wings',64,[1143,550],[1143,805],[1270,821],[1270,895],[1270,1044]],
      ['bus',51,[1380,550],[1380,778],[1532,824],[1532,1044]],
      ['cross',58,[471,778],[707,676],[1143,676],[1380,550]]
    ],
    brief:'La grande place de briques roses relie la façade du Capitole à huit colonnes et la voûte du Zénith. Des portiques mènent au théâtre et à la navette. À l’ouest, le chemin de halage suit le canal depuis le pont jusqu’à la péniche et au marché aux violettes.'
  }),
  [CUBE]:district(CUBE,{
    course:[[1740,245],[1608,113],[1325,113],[1187,251],[913,251],[745,83],[476,83],[305,254],[92,254]],
    rings:[1,2,3,4,5],
    relays:[[1608,113,'Tour du déphasage','Phase tower'],[413,1038,'Départ des rails','Rail siding']],
    blocks:[
      ['rail',199,421,131,160,'Butoir de translation. Deux rails en aluminium profilé sous un double bloc orange rainuré, amortisseurs noirs et feux blancs.'],
      ['motor',443,409,214,182,'Moteur de rotation. Deux cylindres bleu acier sur bâti noir, grand volant orange à douze rayons et flexible d’alimentation.'],
      ['fin',659,416,107,185,'Ailette de gauche. Trois panneaux de plexiglas turquoise en décalage sur profils d’acier, diodes alignées le long des arêtes.'],
      ['cube',913,442,298,148,'Cube de lumière. Cube en équilibre sur un pivot sombre, face cyan en damier et face orange à minces nervures. L’arête blanche verticale éclaire le socle à disques concentriques.'],
      ['pivot',1189,425,135,150,'Pivot du plateau. Double anneau de rotor argenté sur axe orange, embase à six pans et goupille de sécurité visible à droite.'],
      ['riser',1410,400,110,205,'Prisme de droite. Lame verticale couleur feu traversée de fentes noires, deux crochets d’acier et trait blanc sur la tranche.'],
      ['post',1615,410,146,181,'Tour du déphasage. Superposition de cubes disjoints à arêtes orange et cyan sur un mât de suspension à haubans.'],
      ['drive',261,637,190,118,'Contrôleur des rails. Table inclinée d’aluminium, trois manettes de longueur variable et piste crantée orange.'],
      ['pass',421,650,118,45,'Verrou de la diagonale. Deux butées en chevron noir et orange entre plots en métal bleu. Rétracter chaque chevron sur son plot à l’ouverture.'],
      ['array',1562,654,169,123,'Matrice de puissance. Neuf ventilateurs de refroidissement éclairés de bleu derrière une grille à coins chromés.'],
      ['reel',223,921,195,122,'Enrouleur du moteur. Bobine d’un câble orange entre deux joues circulaires de fonte, petite poignée bleu pâle.'],
      ['cell',625,922,175,112,'Pack de secours. Quatre cellules translucides avec niveaux cyan gradués, capuchons noirs et plaque de maintenance.'],
      ['optic',1114,915,191,116,'Comparateur optique. Petit écran de deux courbes décalées orange et turquoise, boîtier anthracite et deux molettes argent.'],
      ['fader',1406,925,147,122,'Rampe de commande. Neuf glissières verticales sous témoins ambrés, curseurs blancs disposés en escalier.'],
      ['sling',1630,903,145,104,'Portique de levage. Poutrelle triangulée de métal clair, deux élingues orange formant un V et crochet massif en acier.']
    ],
    ways:[
      ['deck',59,[92,254],[92,1038],[1740,1038],[1740,245]],
      ['rotate',73,[92,549],[421,549],[758,549],[1018,793],[1364,793],[1614,793],[1740,669]],
      ['phase',73,[92,684],[204,796],[519,796],[766,549],[1120,549],[1392,549],[1740,549]],
      ['cross',70,[519,796],[1018,793],[1262,549]],
      ['lock',57,[421,549],[421,796],[413,1038]],
      ['shaft',52,[305,254],[305,549]],['in',43,[578,83],[578,549]],
      ['out',46,[739,83],[739,549]],['clear',49,[1095,251],[1095,549]],
      ['ring',52,[1325,113],[1325,549]],['power',46,[1508,113],[1508,549]],
      ['node',59,[1392,549],[1392,793],[1270,882],[1270,1038]],
      ['test',59,[766,549],[766,1038]],['service',53,[1614,793],[1522,836],[1522,1038]]
    ],
    brief:'Un plateau à glissières s’articule autour d’un cube sur pivot. Les arêtes turquoise et orange se prolongent sur les diagonales du sol et rejoignent le rail bas. Le verrou de translation coupe le passage occidental. Le comparateur, placé en retrait au sud, fait face aux deux couleurs du cube.'
  }),
  [CELLAR]:district(CELLAR,{
    course:[[101,267],[246,122],[511,122],[635,246],[925,246],[1094,77],[1429,77],[1598,246],[1740,246]],
    rings:[1,2,3,4,5],
    relays:[[246,122,'Palier du sous-sol','Basement landing'],[1356,1038,'Réserve des amplis','Amp storeroom']],
    blocks:[
      ['stair',254,408,215,196,'Descente du sous-sol. Volée de béton à rampe de tube rouillé sous un arc de brique, petit plafonnier jaune au-dessus des marches.'],
      ['poster',459,415,100,174,'Pilier des annonces. Fût de brique brune ceint de deux brides grises, affiches noir et jaune superposées, rubans décollés sans texte.'],
      ['records',617,423,95,146,'Casier des disques. Deux caisses de lait en plastique ajouré, pochettes de vinyles superposées et disque à centre turquoise.'],
      ['mic',876,447,292,142,'Micro de la cave. Un microphone argenté sur pied noir au centre d’un podium usé, câble lové à ses pieds et halo d’ambre devant une large voûte de brique sombre.'],
      ['stool',1103,435,84,133,'Tabouret vide. Assise de skaï rouge sur quatre pieds en tube d’acier reliés par un anneau, petit carnet posé sur la tranche.'],
      ['pipe',1239,410,80,183,'Colonne de chauffage. Double tube de fonte verte sur culasse rivetée, coude gris, volant de vanne rouge et manomètre encrassé.'],
      ['pass',1379,437,139,41,'Barrière de la cave. Grille en losange entre deux potelets de sécurité noirs à bandes ambre. Replier la grille en deux paquets contre les potelets à l’ouverture.'],
      ['bar',1587,425,189,164,'Comptoir du sous-sol. Bar de bois sombre à deux étagères de bouteilles en verre, évier d’inox et filet de néon turquoise sous le plateau.'],
      ['deck',237,644,227,120,'Cabine des platines. Deux disques noirs sur une caisse aux coins argentés, mélangeur de poche et casque à larges coussinets.'],
      ['booth',1575,645,204,120,'Régie du fond. Fenêtre étroite de verre fumé dans une cloison de parpaings, cadrans à aiguille et petite lampe rouge au-dessus du linteau.'],
      ['crate',251,915,215,144,'Caisses de la cave. Trois caisses de contreplaqué à coins renforcés sur un diable rouillé aux roues de caoutchouc.'],
      ['set',611,918,210,117,'Banquette des rimes. Dossier à bourrelets en skaï vert sombre, petit guéridon rond et feuille de cahier sous une lampe de métal.'],
      ['tape',1101,916,177,106,'Enregistreur à bande. Deux grandes bobines d’argent entre lesquelles circule un ruban brun, boîtier gris à boutons turquoise.'],
      ['amp',1466,907,118,114,'Ampli de la réserve. Meuble haut gainé de noir, deux grosses membranes grillagées et tête à boutons ivoire.'],
      ['vent',1650,899,121,122,'Soupirail du trottoir. Demi-fenêtre de brique à cinq barreaux et ventilateur qui reçoit la lumière froide de la rue.']
    ],
    ways:[
      ['perimeter',56,[101,267],[64,304],[64,1038],[1740,1038],[1740,246]],
      ['steps',57,[392,122],[392,536],[64,536]],
      ['curb',64,[392,536],[684,536],[761,597],[992,597],[1077,540],[1379,540],[1740,540]],
      ['floor',89,[64,774],[485,774],[626,704],[1055,704],[1197,773],[1740,773]],
      ['bar',60,[1379,196],[1379,773],[1356,1038]],
      ['left',45,[548,159],[548,536]],['wall',44,[704,246],[704,550]],
      ['right',45,[1169,77],[1169,540]],
      ['record',63,[392,536],[392,774],[479,863],[479,1038]],
      ['swing',57,[761,597],[761,704],[695,805],[790,904],[790,1038]],
      ['cue',53,[992,597],[992,704],[1060,773],[1246,773],[1246,1038]],
      ['service',62,[1560,773],[1560,1038]]
    ],
    brief:'On descend par l’ouest dans un sous-sol à voûtes de briques. La rainure d’un long câble relie les platines à la petite scène du micro. Les conduites de chauffage et les grilles bordent la salle. Une galerie derrière le bar revient vers le magnétophone par la réserve.'
  }),
  [NAVE]:district(NAVE,{
    course:[[175,285],[175,100],[588,100],[781,246],[1068,246],[1261,100],[1645,100],[1740,195],[1740,245]],
    rings:[1,2,3,4,5],
    relays:[[175,100,'Porche des cierges','Candle porch'],[1645,100,'Galerie des soufflets','Bellows gallery']],
    blocks:[
      ['porch',210,430,155,158,'Porche des cierges. Arc brisé en pierre bleu nuit sur deux colonnettes, trois flammes d’or au fond de la niche.'],
      ['pinnacle',414,355,113,216,'Pinacle de la galerie. Aiguille de calcaire gris à crochets, cerclage de bronze et trois contreforts de hauteurs différentes.'],
      ['organ',626,429,173,164,'Orgue de la nef. Sept longs tuyaux de laiton sur un buffet de chêne à panneaux sculptés, double clavier d’ivoire et pédalier.'],
      ['glass',917,444,319,151,'Vitraux de la nef. Trois lancettes rouge grenat serties de plomb, rosace à douze pétales, piles de pierre sombre et liserés dorés sous de hautes ogives.'],
      ['bell',1193,412,137,176,'Cloche du transept. Grand bourdon en bronze à battant sombre sur beffroi de bois auburn, corde rouge et roue à rayons.'],
      ['side',1403,402,111,200,'Chapelle orientale. Pignon à deux pinacles et fenêtre ogivale à large losange de verre rubis, trois marches de schiste.'],
      ['lungs',1614,413,183,187,'Soufflets de tribune. Deux grands soufflets de cuir brun en accordéon sur cadre de chêne, conduits de cuivre et levier incliné.'],
      ['font',219,652,143,128,'Fonts du vestibule. Large vasque octogonale de marbre pâle contenant une eau d’un rouge de rubis, piédouche à godrons.'],
      ['pass',373,633,133,43,'Grille du vestibule. Battants en fer forgé à pointes de lance et quintefeuilles de laiton. Ranger les lancettes contre les colonnes pour ouvrir.'],
      ['desk',1535,637,168,122,'Lutrin de chant. Livre enluminé ouvert en éventail sur un haut support de laiton avec deux bougeoirs latéraux.'],
      ['chest',251,916,206,132,'Coffre des partitions. Malle de bois noir à pentures dorées, coins patinés et partitions roulées dépassant du couvercle.'],
      ['candles',640,918,153,124,'Luminaire des processions. Sept branches ondulantes de bronze, bougies ivoire de hauteurs décalées et flammes orange.'],
      ['pew',1118,914,191,119,'Banc de la nef. Long dossier de bois à panneaux trilobés, accoudoirs sculptés et coussins grenat à bord doré.'],
      ['rood',1417,909,143,124,'Clôture du chœur. Trois arcatures de pierre ajourée, couronnées par une mince corniche et des pointes en métal.'],
      ['wheel',1651,908,119,124,'Treuil des cloches. Grande roue de bois cerclée de fer et corde de chanvre autour d’un moyeu lourd sur deux traverses.']
    ],
    ways:[
      ['arc',58,[175,285],[74,285],[74,1041],[1740,1041],[1740,245]],
      ['nave',101,[917,539],[917,1041]],['west',64,[501,539],[501,1041]],
      ['east',64,[1296,539],[1296,1041]],
      ['aisle',70,[74,539],[501,539],[917,539],[1296,539],[1740,539]],
      ['choir',65,[501,782],[917,782],[1296,782]],
      ['transept',74,[501,695],[917,695],[1296,695]],
      ['crypt',55,[373,539],[373,782],[74,782]],
      ['aisleEast',59,[1296,782],[1740,782]],
      ['choirWest',51,[307,100],[307,539]],['steps',43,[509,100],[509,539]],
      ['tapers',46,[735,211],[735,539]],['arch',46,[1101,221],[1101,539]],
      ['chancel',57,[1300,100],[1300,539]],['bell',48,[1493,100],[1493,539]],
      ['porch',60,[373,782],[501,782]],['last',54,[1533,782],[1533,1041]]
    ],
    brief:'Une nef sombre en croix s’étire vers la grande rosace grenat. Les rayons teintés traversent le dallage jusqu’au transept. L’orgue à l’ouest et la cloche à l’est encadrent les trois ogives. Deux bas-côtés mènent des soufflets et du porche des cierges aux bancs du chœur.'
  }),
  [MARKET]:district(MARKET,{
    course:[[87,285],[246,122],[464,169],[687,78],[833,222],[1037,222],[1189,80],[1394,181],[1621,108],[1740,245]],
    rings:[1,2,3,4,5],
    relays:[[246,122,'Entrée des livreurs','Delivery gate'],[1491,1040,'Retour des paniers','Basket return']],
    blocks:[
      ['mill',217,420,155,168,'Meule à riz. Deux gros disques de pierre et poignée de bois sur socle de cèdre, bol de farine à gauche.'],
      ['sacks',425,398,136,182,'Sacs de haricots. Trois sacs de jute ouverts sur des grains pourpres, liens de paille et petite pelle de bois.'],
      ['pot',627,431,151,149,'Chaudron de pâte sucrée. Grande cuve couleur miel sur four de pierre, longue spatule dans la pâte de haricot rouge.'],
      ['steam',917,444,294,141,'Étal des manjū. Deux paniers de bambou tressé empilés, petits gâteaux ronds crème et rose, nuages de vapeur sous une toile cerise à franges.'],
      ['wrap',1179,412,154,183,'Boutique des emballages. Façade de cèdre à petit toit vert, papiers fleuris ouverts en éventail et boîtes de pâtisserie à ruban.'],
      ['pass',1358,441,128,41,'Portillon des livreurs. Traverses de bambou blond entre deux lanternes de papier rouge, rabattues sur les poteaux à l’ouverture.'],
      ['tea',1567,423,204,163,'Maison de thé. Toit vert aux tuiles serrées, rideau fendu couleur matcha, claustras de bois et grande théière suspendue.'],
      ['cart',239,643,175,145,'Charrette de la meule. Coffre à joues de bois et bâche rose sur deux roues de charrette, ballots de farine à bords cousus.'],
      ['skewer',1566,646,186,133,'Brochettes du marché. Trois grands bâtons de boulettes roses, blanches et vertes sur plaque de fonte au-dessus des braises.'],
      ['basket',208,906,161,146,'Hotte du coursier. Panier de rotin à anses croisées, couvert de tissu bleu à pois blancs, petit nœud de paille.'],
      ['mochi',620,924,199,112,'Mortier à riz. Billot creusé de bois miel, pâte de riz blanche et lourd maillet à manche long posé en travers.'],
      ['cherry',1126,918,194,115,'Cerisier du marché. Branches noueuses et fleurs pâles au-dessus d’un banc de bois rouge, petites lanternes accrochées.'],
      ['box',1436,911,155,118,'Boîtes de dégustation. Trois boîtes de bambou à couvercles colorés et rubans de soie sur un présentoir carmin.'],
      ['well',1649,911,117,127,'Puits du quartier. Margelle de bois à cercles sombres, seau suspendu au rouleau et petit toit couvert de tuiles vertes.']
    ],
    ways:[
      ['rim',64,[87,285],[87,1040],[1740,1040],[1740,245]],
      ['goods',77,[87,547],[396,547],[670,569],[881,608],[1128,578],[1358,546],[1740,546]],
      ['baskets',68,[87,792],[416,792],[656,734],[930,801],[1186,734],[1433,789],[1740,789]],
      ['beans',51,[330,140],[330,547]],['stove',49,[525,144],[525,558]],
      ['mochi',54,[749,140],[749,584],[656,734],[764,821],[764,1040]],
      ['gifts',54,[1082,180],[1082,584],[1186,734],[1294,817],[1294,1040]],
      ['gate',63,[1358,163],[1358,546],[1433,789],[1558,842],[1558,1040]],
      ['lantern',61,[396,547],[416,792],[416,1040]],
      ['manju',50,[656,734],[881,608],[930,801],[1128,578]]
    ],
    brief:'De la meule au grand panier de bambou, les allées du marché suivent deux guirlandes de lanternes. La boucle des livreurs relie les ballots de farine, l’étal des manjū fumants et la boutique des emballages. Des fanions conduisent vers le puits et la maison de thé.'
  }),
  [RIDE]:district(RIDE,{
    course:[[121,265],[311,97],[579,97],[746,245],[1108,245],[1272,97],[1533,97],[1740,265]],
    rings:[1,2,3,4,5],
    relays:[[579,97,'Coulisse du cirque','Circus wing'],[1320,1043,'Loge de minuit','Midnight booth']],
    blocks:[
      ['ticket',240,425,191,166,'Guichet du manège. Kiosque rond à toiture conique rayée d’or et de bordeaux, petite fenêtre grillagée et rouleau de billets.'],
      ['tent',480,413,183,181,'Chapiteau des neiges. Deux pointes sous fanions, toile à rayures bleu nuit et ivoire, tentures rouges écartées sur le noir.'],
      ['coat',684,409,118,180,'Miroir des loges. Grande glace en pied sous couronne de givre, reflets bleus et cadre à volutes d’or sur pieds de bois.'],
      ['ride',939,442,307,145,'Manège des souvenirs. Chapiteau de cuivre et velours rouge à festons illuminés. Deux chevaux de bois blanc sculpté sur tiges dorées, plancher de bois et neige sur la corniche.'],
      ['box',1214,427,125,155,'Boîte à musique. Petit coffre bleu ouvert sur un cylindre à picots d’or et un peigne argenté, manivelle courbe à droite.'],
      ['pass',1390,413,136,41,'Cordon du cirque. Deux gros cordons de velours à glands dorés entre deux pommeaux de cristal. Les nouer autour des montants à l’ouverture.'],
      ['wheel',1589,414,203,177,'Grande roue de givre. Jante de fer bleu nuit, douze rayons dorés et nacelles rouges sur deux jambes inclinées, neige sur la jante.'],
      ['snow',225,641,140,132,'Boule à neige. Grand globe de verre bleu sur embase en laiton, petit sapin enneigé et paillettes blanches à l’intérieur.'],
      ['bells',1541,650,163,131,'Jeu de grelots. Trois grelots d’or à fentes noires suspendus à des rubans rouges sous un petit arceau de fer.'],
      ['wagon',224,916,183,118,'Roulotte du cirque. Coffre de bois bordeaux à lucarne jaune, toit incurvé couvert de poudreuse et grandes roues à rayons.'],
      ['sled',589,922,189,111,'Traîneau de tournée. Caisse de bois laqué rouge à garniture de cuivre et longs patins d’or retroussés.'],
      ['organ',1110,916,187,115,'Orgue de foire. Petits tuyaux de bois peints en bleu et or dans un buffet à fronton courbe sur chariot.'],
      ['clock',1451,917,131,129,'Horloge de minuit. Grand cadran ivoire à aiguilles jointes au sommet d’un fût bleu, pendule doré et étoiles peintes.'],
      ['lights',1658,899,94,105,'Réserve de lampions. Caisse à rayures crème et rubis pleine de boules de verre bleu, vert et or.']
    ],
    ways:[
      ['rim',60,[121,265],[84,302],[84,1043],[1740,1043],[1740,245]],
      ['arc',71,[84,546],[434,546],[707,624],[970,641],[1251,600],[1449,543],[1740,543]],
      ['sleigh',62,[84,792],[469,792],[707,721],[974,711],[1286,779],[1740,779]],
      ['round',74,[434,546],[371,647],[469,792],[857,812],[1286,779],[1396,695],[1449,543],[1033,543],[672,543],[434,546]],
      ['centre',53,[707,624],[628,687],[707,721],[974,711],[1085,668],[970,641]],
      ['booth',43,[367,97],[367,546]],['mirror',44,[603,117],[603,543]],
      ['box',44,[1126,228],[1126,543]],['rope',59,[1390,97],[1390,543]],
      ['frost',53,[469,792],[419,903],[419,1043]],['roll',57,[857,812],[739,899],[739,1043]],
      ['turn',56,[1286,779],[1320,891],[1320,1043]],['lights',54,[1569,779],[1569,1043]]
    ],
    brief:'Les traces de patins forment deux ronds de neige autour du manège. Le guichet et le grand chapiteau annoncent la piste à l’ouest. En face, la boîte à musique regarde la roue de givre. De petites rampes passent entre les roulottes et l’horloge de minuit.'
  }),
  [SCRAP]:district(SCRAP,{
    course:[[87,245],[282,245],[427,100],[623,100],[767,244],[1039,244],[1202,81],[1477,81],[1639,243],[1740,243]],
    rings:[1,2,3,4,5],
    relays:[[623,100,'Balcon du ferrailleur','Scrap dealer balcony'],[1560,1040,'Sortie des camions','Truck exit']],
    blocks:[
      ['shed',212,397,143,210,'Baraque de la casse. Tôle rouillée et toiture en pente, volet bleu à demi relevé sur un établi et fanal orange.'],
      ['crane',459,417,193,189,'Grue à aimant. Cabine jaune à vitre cassée sur chenilles, flèche de treillis en biais et gros électroaimant rouge suspendu.'],
      ['axle',662,400,99,188,'Colonne d’essieux. Trois différentiels de métal terne entre des arbres de transmission croisés, joint orange et écrous.'],
      ['tower',911,442,296,145,'Estrade des carcasses. Deux épaves écrasées bleu pétrole et rouille sous un plateau en tôle jaune, quatre haut-parleurs et deux projecteurs aux bouts des poutres.'],
      ['roof',1171,428,143,146,'Empilement de portières. Trois portières contre une grille tordue, charnières chromées et vitres étoilées de fissures.'],
      ['pass',1339,434,133,41,'Chicane de la casse. Barre de péage rayée de jaune et de noir entre deux fûts orange, relevée sur la gauche à l’ouverture.'],
      ['press',1566,431,198,150,'Compacteur. Traverse de métal jaune sur deux cylindres rouillés et piston noir au-dessus d’un bloc de carrosserie froissée.'],
      ['tyres',260,644,227,134,'Stock de pneus. Trois colonnes irrégulières de pneus noirs et jante en aluminium à cinq branches posée de biais au premier plan.'],
      ['ramp',1569,652,211,123,'Rampe de carrosserie. Long capot vert incliné sur un support en X, bande centrale jaune écaillée et phare fendu.'],
      ['pit',241,924,164,114,'Fosse de vidange. Trois fûts bleus à bandes rousses et gros bidon rouge avec son entonnoir noir.'],
      ['car',615,912,212,125,'Coupé de la cour. Coque orange sur deux piles de briques, portière absente, vitre cyan et fil pendant à la place du phare.'],
      ['hood',1122,911,174,128,'Capot de fortune. Grande tôle rouge rayée en travers, deux rétroviseurs et poignée chromée sur un chariot.'],
      ['motor',1407,920,171,115,'Bloc moteur. Six culasses, courroie et volant cranté sur palette de bois maculé d’huile.'],
      ['torch',1654,899,109,119,'Poste de soudure. Deux bouteilles de gaz sur diable à roulettes, tuyau de caoutchouc et petit chalumeau bleu.']
    ],
    ways:[
      ['loop',66,[87,245],[87,1040],[1740,1040],[1740,243]],
      ['track',78,[87,550],[432,550],[650,624],[880,555],[1101,628],[1339,550],[1740,550]],
      ['swerve',74,[87,793],[492,793],[650,711],[880,801],[1101,709],[1358,775],[1740,775]],
      ['fast',57,[432,550],[432,676],[492,793],[398,879],[398,1040]],
      ['axles',54,[650,624],[650,711]],['edge',64,[880,555],[880,801],[777,896],[777,1040]],
      ['doors',48,[1101,628],[1101,709]],['chute',59,[1358,775],[1278,860],[1278,1040]],
      ['pass',72,[1339,81],[1339,550],[1358,775]],
      ['iron',48,[320,207],[320,550]],['pivot',46,[583,100],[583,601]],
      ['hood',46,[741,217],[741,598]],['ribs',50,[1080,203],[1080,620]],
      ['gas',54,[1560,775],[1560,1040]]
    ],
    brief:'Deux pistes en dents de scie passent entre les pneus et l’estrade de métal. Les carrosseries aplaties forment un socle sous les enceintes. La flèche de la grue guide vers le garage, le compacteur et le capot incliné vers la sortie des camions.'
  }),
  [WAVE]:district(WAVE,{
    course:[[1740,289],[1593,144],[1443,82],[1170,82],[1015,237],[811,237],[656,82],[374,82],[207,149],[85,271]],
    rings:[2,3,4,5,6],
    relays:[[1593,144,'Toiture des écrans','Screen rooftop'],[374,82,'Terrasse des trains','Train terrace']],
    blocks:[
      ['train',214,419,163,170,'Quai des trains. Avant de rame argent à bande vert menthe et deux phares blancs sous un petit toit de verre.'],
      ['pass',396,416,128,42,'Passage de la gare. Deux portillons translucides turquoise à flèches blanches entre bornes de contrôle. Les ranger dans les bornes pour ouvrir.'],
      ['clock',574,426,161,149,'Horloge de la gare. Grand cadran turquoise sur tour de brique violette, antenne fine et deux éclats roses sur la corniche.'],
      ['mirai',881,444,318,143,'Écran Magical Mirai. Écran panoramique sombre à angles tronqués sur deux pylônes. Grande onde turquoise et rose en marches, pluie de petits pixels blancs et frise de diodes à la base.'],
      ['note',1170,407,146,176,'Tour des partitions. Mur rideau de verre bleu nuit, deux portées lumineuses et grandes notes roses sur une baie latérale.'],
      ['store',1414,404,138,199,'Disquaire du carrefour. Façade étroite cobalt à trois étages, lettrines abstraites rose vif et disque géant sous un auvent rayé.'],
      ['roof',1620,416,147,177,'Toit des écrans. Trois panneaux obliques de tailles différentes et antennes rouges contre une tour de fenêtres bleu pétrole.'],
      ['rail',243,643,203,120,'Balustrade de la gare. Tubes chromés devant deux grands caissons publicitaires éclairés en rose et turquoise, motifs de bulles.'],
      ['sign',1521,646,124,145,'Feu du carrefour. Fût d’aluminium, grands disques rouge et vert, horloge à segments et boîte de commande noire.'],
      ['cab',253,917,186,124,'Taxi du soir. Berline turquoise de profil aux chromes roses, toit lumineux blanc et grand vitrage bleu foncé.'],
      ['machine',609,907,169,131,'Distributeurs du parvis. Deux machines cyan et rose à rangées de canettes multicolores, fentes de retrait basses.'],
      ['piano',1101,914,154,126,'Clavier de rue. Grand synthétiseur à touches ivoire sur support en X, molettes bleues et petit afficheur rose.'],
      ['projector',1405,921,176,112,'Projecteur holographique. Plateaux circulaires noirs concentriques percés de diodes et losange de verre turquoise au-dessus du cœur.'],
      ['booth',1652,902,101,132,'Photomaton du carrefour. Cabine blanche et rose à rideau bleu nuit, fente argentée de livraison et éclairage vertical cyan.']
    ],
    ways:[
      ['street',68,[85,271],[85,1040],[1740,1040],[1740,245]],
      ['avenue',72,[85,552],[458,552],[862,558],[1308,552],[1740,552]],
      ['low',72,[85,782],[458,782],[862,778],[1308,782],[1740,782]],
      ['one',63,[458,552],[1308,782]],['two',63,[458,782],[1308,552]],
      ['mid',69,[458,668],[1308,668]],['stage',57,[862,558],[862,778],[862,1040]],
      ['entry',58,[396,82],[396,552],[458,552],[458,782],[458,1040]],
      ['west',48,[686,112],[686,556]],['east',50,[1073,179],[1073,555]],
      ['sides',50,[1308,82],[1308,552],[1308,782],[1254,837],[1254,1040]],
      ['signs',55,[1511,110],[1511,552]],
      ['exit',53,[1530,782],[1530,1040]]
    ],
    brief:'Les passages piétons rayonnent en étoile devant l’écran Magical Mirai. Une voie relie la gare au disquaire sous les reflets des panneaux de verre. La seconde retrouve le clavier et la projection du losange au sud. Deux tours aux bandes colorées ferment les diagonales du carrefour.'
  })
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

function monitor(c,x,y,r,t){
  dot(c,x,y,r,black,iron,4);ring(c,x,y,r-6,r-6,t,3);
  dot(c,x,y,r*.54,iron);dot(c,x,y,r*.34,t);
  oval(c,x-r*.13,y-r*.16,r*.14,r*.07,pearl);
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
function band(c,x,y,r,t){
  at(c,x,y,()=>{
    slab(c,-51,-53,102,106,black,slate);
    monitor(c,0,0,43,t);
  },r/50);
}
function record(c,x,y,r,t){
  dot(c,x,y,r,black);
  ring(c,x,y,r*.84,r*.84,iron);ring(c,x,y,r*.64,r*.64,iron);
  line(c,[[x+r*.34,y-r*.36],[x+r*.71,y-r*.6]],alloy,3);
  dot(c,x,y,r*.36,t);dot(c,x,y,3,cream,null);
}
function spotlight(c,x,y,r,col){
  dot(c,x,y,r,black,alloy,3);dot(c,x,y,r*.77,col);
  dot(c,x-r*.23,y-r*.31,r*.29,pearl,null);glow(c,x,y,r*1.7,col+'87');
}

const violet='#854ac4',rust='#be582f',jade='#38605a';
const palette={
  [FOX]:['#140f27','#33203b','#0a091a','#da3636','#ff8469'],
  [PAIR]:['#3a2229','#532b42','#17121c','#dac592','#ffedb9'],
  [PINK]:['#a45548','#deae79','#542f3a','#fae0b6','#ffe9b0'],
  [CUBE]:['#0b1322','#233852','#060915','#28bec7','#affdfa'],
  [CELLAR]:['#362322','#57413b','#201622','#97613f','#fbb16c'],
  [NAVE]:['#151526','#512130','#161321','#b8895a','#fb6354'],
  [MARKET]:['#aa6057','#d8a267','#522b37','#ffe1a0','#fff2da'],
  [RIDE]:['#415578','#677697','#272648','#c7f5fa','#ffe3aa'],
  [SCRAP]:['#754a32','#866343','#331b22','#efa635','#ffcd57'],
  [WAVE]:['#171637','#31284d','#0d0e26','#787ab4','#60f8ef']
};

function surface(c,u,base){
  rect(c,0,0,1830,1090,base);
  if(u===FOX){
    for(let i=0;i<1230;i++){
      const x=i*419%1841,y=(i*41+i*i)%1103;
      rect(c,x,y,2+i%4,2+i%4,i%5?'#9995ed89':'#ffb771');
      if(i%4===0)glow(c,x,y,14,'#9758f652');
    }
    for(let i=0;i<14;i++)ring(c,907,677,79*i,35*i,i%2?'#da214d99':'#8c72bc83',2);
  }else if(u===PAIR){
    for(let i=0;i<26;i++)for(let j=0;j<16;j++)tile(c,i*73,j*73,73,73,(i+j)%2?'#e4d4b8':'#39303d');
    for(let i=0;i<23;i++){
      const x=i*82;
      oval(c,x,0,49,121,wine,gold);oval(c,x,1073,49,92,ink,gold);
    }
    floor(c,470,534,926,281,'#5e3b39',gold);lattice(c,487,548,887,252,'#dab68542');
  }else if(u===PINK){
    for(let j=0;j<30;j++)for(let i=0;i<27;i++)tile(c,i*77-(j%2)*37,j*38,77,38,(i+j)%3?'#ae6757aa':'#d28874');
    const canal=[[220,-20],[230,300],[252,663],[233,1094]];
    line(c,canal,cream,237);line(c,canal,'#34797a',214);
    for(let i=0;i<184;i++)rect(c,142+i*29%157,i*311%1080,24,3,'#83c3b9');
    for(let y=545;y<820;y+=48)for(let x=650;x<1264;x+=48)tile(c,x,y,48,48,'#d7ad91');
  }else if(u===CUBE){
    for(let j=0;j<2;j++)for(let i=-12;i<30;i++){
      const x=i*91,d=j?-1:1;
      line(c,[[x,0],[x+d*1180,1110]],j?'#43748795':'#9651378c',3);
      if(!(i%5))dash(c,[[x,0],[x+d*1180,1110]],7,j?cyan:rust,7,160);
    }
    for(let y=0;y<1100;y+=91)line(c,[[0,y],[1840,y]],'#d2f9ff40',2);
  }else if(u===CELLAR){
    for(let x=0;x<1830;x+=131)for(let y=0;y<1100;y+=107)tile(c,x,y,131,107,'#231719');
    for(const x of [324,747,1296,1659]){
      const points=[[x,0],[x,510],[x+69,565],[x+69,1130]];
      pipe(c,points,14,jade);dash(c,points,23,iron,7,62);
    }
    glow(c,876,567,437,'#ee6944ae');
  }else if(u===NAVE){
    for(let i=0;i<21;i++)for(let j=0;j<13;j++){
      const x=i*89,y=j*89;
      poly(c,[[x-42,y],[x,y-42],[x+42,y],[x,y+42]],iron,'#746570');
      dot(c,x+44,y+44,9,'#a99679',black);
    }
    for(let x=243;x<1800;x+=264){
      beam(c,x-176,942,116,x,312,'#d222514a');
      beam(c,x-132,895,43,x,317,'#ff836740');
    }
  }else if(u===MARKET){
    for(let y=0;y<1100;y+=31)for(let x=0;x<1860;x+=177)tile(c,x-54*(y%2),y,177,31,'#632c368a');
    for(let j=0;j<4;j++)for(let i=0;i<31;i++){
      const x=27+i*61,y=83+j*293+31*Math.cos(i*.55);
      rect(c,x,y-36,3,33,ink);oval(c,x,y,14,20,(i+j)%2?red:cream,oak);
      rect(c,x-11,y+17,22,4,ink);glow(c,x,y,43,'#ffb7795e');
    }
  }else if(u===RIDE){
    for(let i=0;i<438;i++){
      const x=(i*521+i*i*23)%1837,y=(i*149+i*i*47)%1097;
      oval(c,x,y,31+i%42,12+i%14,'#badaf543');
      rect(c,x,y,6,6,pearl);
    }
    for(let r=1;r<8;r++)ring(c,902,680,r*116,r*46,'#9bcbec91',5);
  }else if(u===SCRAP){
    for(let i=0;i<1150;i++){
      const x=i*373%1831,y=i*317%1103;
      oval(c,x,y,i%23+6,i%12+5,i%2?'#31252a48':'#d69d6247');
      if(i%8===0)ring(c,x,y,14,10,'#2514228a',6);
    }
    for(let x=-560;x<1900;x+=282)for(const d of sides)dash(c,[[x+d*28,0],[x+630+d*28,1100]],19,'#2a19263f',6,6);
  }else{
    for(let i=0;i<52;i++)for(let j=0;j<15;j++){
      const x=i*38,y=j*76;
      tile(c,x,y,38,76,'#352754');
      rect(c,x+4,y+3,4,55,(j+i)%2?'#45bde75c':'#f079b872');
    }
    floor(c,428,538,929,275,'#272947');
    for(const x of [234,699,1247,1589])glow(c,x,440,275,x%2?'#c954af88':'#33b8d687');
  }
}
function roads(c,u,paths,[,surface,dark,edge]){
  for(const [delta,col] of [[13,dark],[6,edge],[0,surface]])for(const p of paths)line(c,p.points,col,p.width+delta);
  for(const {id,points:p,width:w} of paths){
    if(u===FOX){
      line(c,p,'#8e2341',9);dash(c,p,5,'#ff966b',22,37);
      dash(c,p,w-7,'#eb695557',4,31);
    }else if(u===PAIR){
      const tint=id==='red'?wine:id==='blue'?'#255295':'#362337';
      line(c,p,tint,w-8);dash(c,p,6,sand,4,26);
    }else if(u===PINK){
      dash(c,p,w-6,'#ad534a95',3,29);line(c,p,'#fff2bde9',5);
    }else if(u===CUBE){
      const light=['phase','node','in','deck','ring','power','service','test'].includes(id)?'#ff8437':cyan;
      dash(c,p,w-5,'#62829d83',3,27);line(c,p,black,20);line(c,p,light,6);
    }else if(u===CELLAR){
      dash(c,p,w-6,'#704f39',14,3);dash(c,p,4,'#c38353',29,41);
    }else if(u===NAVE){
      dash(c,p,w-6,'#a63a47',22,5);line(c,p,'#742435',w-19);dash(c,p,5,sand,5,45);
    }else if(u===MARKET){
      dash(c,p,w-8,'#ad5749ac',3,19);dash(c,p,7,'#fff093c1',21,10,5,10);
    }else if(u===RIDE){
      line(c,p,'#a5c5e1',w-15);line(c,p,'#677697',w-25);dash(c,p,9,pearl,4,53);
    }else if(u===SCRAP){
      line(c,p,'#4e3037a3',38);line(c,p,surface,16);
      dash(c,p,w-10,'#d3a87557',6,18);dash(c,p,8,gold,26,38);
    }else if(['one','two','mid','stage'].includes(id))dash(c,p,w-9,'#ebe2dfcf',18,12);
    else dash(c,p,4,'#8be5efcc',24,18);
  }
}
function centre(c,u){
  if(u===FOX){
    for(const d of sides)line(c,[[920,741],[920+d*170,621],[920+d*84,764],[920,799]],red,12);
    ring(c,920,676,196,89,'#ffdfaa91',3);
  }else if(u===PAIR){
    for(let x=0;x<13;x++){
      const p=799+x*20;floor(c,p,667,20,69,cream);
      if(x%7!==2&&x%7!==6)rect(c,p+15,668,10,41,black);
    }
  }else if(u===PINK){
    ring(c,909,675,104,75,'#bd6557',4);
    for(let i=0;i<12;i++){
      const t=TAU*i/12;
      dot(c,909+104*Math.cos(t),675+75*Math.sin(t),8,gold,brass);
    }
  }else if(u===CUBE){
    for(let y=571;y<650;y+=19)line(c,[[732,y],[912,y+93],[1092,y]],y%2?cyan:rust,5);
  }else if(u===CELLAR){
    line(c,[[235,637],[394,706],[505,707],[672,650],[756,672],[875,623],[875,510]],black,7);
    oval(c,875,607,129,50,'#ffc07957');
  }else if(u===NAVE){
    ring(c,917,695,109,66,sand,5);
    for(let i=0;i<12;i++)oval(c,917+66*Math.cos(i*TAU/12),695+35*Math.sin(i*TAU/12),22,14,wine,brass);
  }else if(u===MARKET){
    for(let i=0;i<11;i++)oval(c,700+i*43,686+22*Math.sin(i),14,11,i%2?cream:pink,oak);
  }else if(u===RIDE){
    for(let j=0;j<3;j++)ring(c,892,681,159+j*18,53+j*8,cream,3);
  }else if(u===SCRAP){
    for(let x=524;x<=1294;x+=102)line(c,[[x,631],[x+29,660],[x,689]],gold,8);
  }else{
    oval(c,862,667,123,53,'#242444',rose,5);ring(c,862,667,110,45,cyan,3);for(let i=-9;i<=9;i++){const h=11+20*Math.sin(i*.68);rect(c,858+i*10,667-h,7,h*2,i<0?cyan:rose)}
  }
}

function steps(c,n,t,h=12){
  for(let i=0;i<n;i++)slab(c,-59-i*7,-(n-i)*h,118+i*14,h,t);
}
function fox(c,id){
  const copper='#d8532f',hot='#ff6725';
  if(id==='fox'){
    for(const d of sides){
      const shape=[[-2,-28],[d*11,-115],[d*93,-187],[d*75,-70],[d*97,-17]];
      poly(c,shape,iron,black,6);
      poly(c,[[d*23,-117],[d*86,-174],[d*67,-92],[d*47,-72]],copper,black,4);
      poly(c,[[d*35,-114],[d*79,-160],[d*59,-113]],wine,null);
      line(c,[[d*80,-21],[d*60,-81],[d*70,-109],[0,-137]],red,12);
      line(c,[[d*56,-35],[d*49,-93],[0,-121]],pearl,4);
      for(let j=0;j<4;j++)rect(c,d*(71+j*5)-2,-70+j*14,5,7,sand);
    }
    poly(c,[[-45,-44],[-40,-91],[0,-110],[40,-91],[45,-44]],black);
    poly(c,[[-25,-126],[0,-159],[25,-126],[0,-102]],hot,ink,4);
    steps(c,4,wine);for(let i=1;i<=4;i++)rect(c,-61,-11*i,122,4,hot);
  }else if(id==='rim'){
    for(let i=0;i<2;i++){
      floor(c,-86,-63-i*57,172,54,iron);
      for(let x=-74;x<80;x+=26)floor(c,x,-48-i*57,21,32,black);
      rect(c,-91,-20-i*57,182,8,red);
    }
    poly(c,[[-99,-113],[7,-158],[99,-113]],wine);
    for(let i=-4;i<=4;i++)dot(c,i*21,-145+Math.abs(i)*7,5,gold);
  }else if(id==='spike'||id==='mirror'){
    const left=id==='spike';
    poly(c,[[-78,-4],[-61,-126],[31,-191],[79,-4]],left?iron:alloy,black,6);
    line(c,[[-60,-7],[-46,-117],[26,-165],[56,-5]],left?alloy:red,7);
    if(left)for(let y=-33;y>-140;y-=36)poly(c,[[-19,y],[0,y-18],[19,y],[0,y+14]],red);
    else line(c,[[-41,-73],[0,-38],[44,-79]],black,12);
  }else if(id==='gong'||id==='drum'){
    for(const x of [-85,72])floor(c,x,-159,15,155,black);
    floor(c,-95,-168,190,17,iron);
    dot(c,0,-88,78,wine);dot(c,0,-88,62,id==='gong'?brass:cream,sand,5);
    fan(c,0,-88,16,()=>dot(c,0,-70,4,gold,null));
    if(id==='gong'){
      dot(c,0,-88,27,gold,brass);pipe(c,[[-80,-14],[17,-95]],7,oak);dot(c,17,-95,13,red);
    }else for(const d of sides)pipe(c,[[d*54,-44],[-d*58,-116]],7,sand);
  }else if(id==='flare'){
    floor(c,-23,-73,46,71,iron);lattice(c,-24,-74,48,72,gold);
    poly(c,[[-96,-91],[-35,-48],[35,-48],[96,-91]],brass);
    for(const n of [1,.61])at(c,0,-81,()=>{
      poly(c,[[-42,0],[-60,-60],[-14,-39],[20,-119],[29,-52],[58,-71],[38,0]],n===1?red:gold,null);
    },n);
  }else if(id==='orbit'||id==='rings'){
    floor(c,-77,-29,154,26,black);
    if(id==='orbit'){
      dot(c,0,-94,65,violet);ring(c,0,-94,27,64,gold,3);
      for(const d of sides)at(c,0,-93,()=>{c.rotate(d*.42);ring(c,0,0,97,26,sand,5)});
      dot(c,62,-149,13,pearl);glow(c,61,-149,34,'#fff6bbc5');
    }else for(let i=-1;i<=1;i++)ring(c,i*58,-74,30,i?48:71,i?red:gold,8);
  }else if(id==='beam'){
    slab(c,-72,-40,144,36,black);
    for(const x of [-42,0,42])spotlight(c,x,x?-61:-124,38,gold);
  }else if(id==='fan'){
    for(let j=-5;j<=5;j++)at(c,0,-6,()=>{
      c.rotate(j*.23);poly(c,[[0,0],[-13,-96],[13,-96]],wine,sand,3);rect(c,-12,-81,24,7,cream);
    });
    floor(c,-57,-22,114,19,black);
  }else if(id==='comet'){
    for(let i=0;i<14;i++)dot(c,Math.sin(i)*75,-19-Math.cos(i)*8,13,i%2?iron:wine);
    poly(c,[[-43,-122],[25,-173],[54,-110],[0,-45]],violet,pink,5);
    line(c,[[-29,-115],[32,-111],[0,-45],[2,-144]],cream,4);
  }else if(id==='lift'){
    for(const x of [-87,62])trellis(c,x,-143,26,137);
    slab(c,-59,-101,118,92,red);bar(c,-48,-91,100,51,4,iron,slate);
    for(let x=-49;x<54;x+=16)dot(c,x,-23,5,gold);
  }else{
    slab(c,-96,-125,192,122,iron);monitor(c,0,-64,57,violet);
    for(const x of [-78,69])rect(c,x,-114,9,94,red);
  }
}

function cup(c,x,y){
  ring(c,x+10,y-4,9,7,gold);
  oval(c,x,y,13,11,cream,ink);oval(c,x,y-6,13,4,oak,pearl);
}
function pair(c,id){
  if(id==='ruby'||id==='sapphire'){
    const ruby=id==='ruby',t=ruby?'#ca2946':'#215fc2';
    floor(c,-91,-147,182,118,black);
    for(const d of sides){
      poly(c,[[d*48,-147],[d*87,-139],[d*90,-23],[d*62,-23],[d*70,-71]],t);
      rect(c,d*76-7,-69,16,7,gold);
    }
    rect(c,-96,-153,192,17,t);
    for(let i=-5;i<=5;i++)oval(c,i*16,-136,12,8,pearl,ink);
    spotlight(c,0,-138,15,t);beam(c,0,-31,68,0,-133,t+'9a');
    if(ruby){
      slab(c,-46,-100,92,69,iron,gold);
      for(const x of [-21,21])monitor(c,x,-62,21,sand);
      for(let i=-3;i<=3;i++)dot(c,i*11,-90,3,cream,null);
    }else{
      dot(c,0,-61,32,t,alloy,5);
      for(const x of [-44,44]){
        rect(c,x,-97,4,63,alloy);oval(c,x,-101,24,6,gold,ink);
      }
    }
    steps(c,3,t);
  }else if(id==='keys'){
    for(let j=0;j<8;j++){
      const x=-49-j*6,y=-136+17*j;
      floor(c,x,y,-2*x,17,cream);if(j%3)rect(c,x,y,46,14,black);
    }
    for(const d of sides)pipe(c,[[d*92,-12],[d*92,-49],[d*58,-162]],7,sand);
  }else if(id==='bass'||id==='guitar'){
    const bass=id==='bass';
    for(const d of sides)line(c,[[65*d,-10],[-33*d,-80]],ink,8);
    at(c,-11,-58,()=>{
      c.rotate(bass ? .39 : -.29);
      const t=bass?wine:blue;
      oval(c,0,11,46,39,t,ink);for(const d of sides)oval(c,d*25,-22,18,24,t,ink);
      floor(c,-10,-134,20,133,sand);floor(c,-17,-148,34,32,oak);
      oval(c,8,1,18,27,cream);
      for(let i=0;i<(bass?4:6);i++)rect(c,-8+i*3,-127,1,144,alloy);
      for(const y of [-12,8])rect(c,-13,y,26,6,black);
    });
  }else if(id==='counter'||id==='cups'){
    const counter=id==='counter';
    floor(c,-91,-126,182,121,oak);
    for(const x of [-43,41]){
      dot(c,x,-115,39,black);
      for(let j=0;j<(counter?1:3);j++){
        floor(c,x-40,-116+37*j,80,34,black);
        for(const a of [-20,14])cup(c,x+a,-100+37*j);
      }
      dot(c,x,-12,6,gold);
    }
    if(counter){
      floor(c,-99,-76,198,12,black);bar(c,-87,-57,177,49,3,wine,oak);
      for(const x of [-89,-29,27,83])rect(c,x,-56,6,48,sand);
    }
  }else if(id==='stool'){
    for(const x of [-48,48]){
      for(const d of sides)floor(c,x+26*d,-101,8,99,black);
      ring(c,x,-47,34,12,brass,5);
      oval(c,x,-105,45,19,x<0?wine:blue,gold,5);
    }
  }else if(id==='bell'||id==='set'||id==='tray'){
    const tray=id==='tray';
    if(tray){
      feet(c);for(const x of [-78,71])floor(c,x,-112,7,87,sand);
      for(const y of [-36,-74])floor(c,-88,y,176,10,brass);cup(c,53,-94);
    }else table(c,oak);
    if(id==='set'){
      ring(c,38,-110,36,28,gold,9);poly(c,[[-41,-85],[-87,-132],[-47,-118],[0,-106]],pearl);
      oval(c,0,-110,51,37,cream,ink);rect(c,-47,-114,95,9,blue);dot(c,0,-150,11,gold);
    }else{
      const x=tray?-23:0;
      oval(c,x,-78,tray?45:68,51,tray?alloy:brass,ink);
      dot(c,x,-138,13,black);oval(c,x-15,-105,12,6,pearl);
      floor(c,x-62,-77,123,15,black);
    }
  }else if(id==='linen'){
    feet(c);box(c,-90,-81,180,52,oak);
    for(let i=0;i<5;i++)floor(c,-73+i*3,-92-i*9,134,10,pearl);
    rect(c,-21,-131,18,100,red);
  }else if(id==='pedals'){
    floor(c,-98,-97,196,90,black);
    for(let i=0;i<3;i++){
      const x=-87+i*60;slab(c,x,-118,52,97,[red,iron,blue][i]);
      dot(c,x+26,-90,10,gold);floor(c,x+8,-71,36,35,black);
    }
  }else{
    for(const x of [-41,43]){
      floor(c,x-29,x<0?-135:-157,58,x<0?126:147,black,sand);
      for(const y of [-114,-43])rect(c,x-25,y,49,7,alloy);
      rect(c,x+28,-86,8,31,oak);
    }
  }
}

function mic(c,x,y,h){
  floor(c,x-4,y-h,8,h,iron);oval(c,x,y,23,5,black);
  line(c,[[x-9,y-h+5],[x+17,y-h-8]],black,10);
  oval(c,x+14,y-h-9,11,8,alloy,ink);
  rect(c,x+8,y-h-14,12,3,cream);
}
function town(c,id){
  const blush='#e49b7b',wall='#a14e45',water='#459bb4';
  if(id==='capitole'||id==='wing'||id==='theatre'){
    const capitole=id==='capitole';
    stone(c,-93,-126,186,121,wall,blush);
    for(let i=0;i<5;i++){
      const x=-72+i*36;
      dot(c,x,-34,14,ink,cream,3);rect(c,x-13,-34,26,29,ink);
      for(const y of [-115,-79])pane(c,x-11,y,22,25,'#4a495d',cream);
    }
    for(const y of [-126,-84,-52])rect(c,-97,y,194,5,cream);
    if(capitole){
      for(let j=0;j<8;j++){
        const x=-84+j*24;
        floor(c,x-5,-133,10,119,'#f3a899',wall);
        for(const y of [-131,-21])rect(c,x-8,y,16,8,cream);
      }
      poly(c,[[-98,-131],[0,-174],[98,-131]],blush,cream,6);
      dial(c,0,-141,21);rect(c,-96,-10,192,9,cream);
    }else if(id==='theatre'){
      dot(c,0,-73,52,ink,cream,9);floor(c,-53,-73,106,65,black);
      for(const x of [-47,1])pane(c,x,-61,46,57,'#497592');
      floor(c,-28,-108,56,35,red);floor(c,-65,-74,130,10,black);
    }else{
      poly(c,[[-102,-127],[-62,-158],[72,-158],[102,-127]],rust);
      lattice(c,-90,-66,180,22,ink);
    }
  }else if(id==='zenith'){
    oval(c,0,-57,94,83,slate,ink,5);
    floor(c,-96,-90,192,83,iron);trellis(c,-96,-89,192,26);
    for(let x=-81;x<82;x+=28)pane(c,x,-61,25,53,water);
    ring(c,0,-95,97,26,alloy,7);
    for(let x=-71;x<=73;x+=24)dot(c,x,-66,6,pink);
  }else if(id==='bridge'||id==='lock'){
    stone(c,-96,-81,192,80,wall,blush);
    if(id==='bridge')for(const x of [-45,45]){
      dot(c,x,-19,35,water,cream,5);rect(c,x-33,-19,66,21,water);
      rect(c,x,-141,7,56,black);dot(c,x+3,-145,12,gold);
      lattice(c,-91,-111,182,32,iron);
    }else{
      bar(c,-82,-103,167,95,11,oak,tan);
      for(const d of sides)line(c,[[d*85,-88],[0,-26]],iron,11);
      wheel(c,0,-75,29,black);
    }
  }else if(id==='plane'){
    floor(c,-77,-19,154,16,ink);lattice(c,-76,-18,151,15,alloy);
    for(const d of sides)pipe(c,[[0,-19],[-5,-79],[d*59,-127]],22,sand);
    for(let i=0;i<28;i++)dot(c,Math.sin(i*12)*68,-139+Math.cos(i*17)*32,28,i%2?'#617943':'#93ab4c',jade,1);
  }else if(id==='poster'){
    slab(c,-69,-135,138,130,jade);
    for(let i=0;i<3;i++)at(c,-65+i*42,-111,()=>{c.rotate(i*.2-.2);floor(c,0,0,45,79,i%2?pink:cream);dot(c,25,20,12,wall)});
    oval(c,0,-136,90,18,jade,ink);
  }else if(id==='barge'){
    poly(c,[[-97,-64],[99,-64],[69,-11],[-74,-11]],slate);
    floor(c,-65,-108,129,46,cream);for(let x=-46;x<61;x+=28)dot(c,x,-86,10,water);
    ring(c,33,-47,16,16,red,9);oval(c,0,-9,94,5,cyan);
    for(let x=-56;x<1;x+=17)dot(c,x,-113,8,pink);
  }else if(id==='market'){
    table(c);bar(c,-97,-149,196,47,10,cream,pink);
    for(let i=0;i<21;i++)dot(c,Math.sin(i*11)*73,-80+Math.cos(i*8)*13,9,violet);
  }else if(id==='duo'){
    floor(c,-94,-29,188,28,wall);
    for(const x of [-48,48]){mic(c,x,-31,x<0?86:111);band(c,x,-32,23,pink)}
  }else if(id==='fountain'){
    floor(c,-12,-116,24,112,cream);
    for(let i=0;i<2;i++){
      const w=i?52:95,y=i?-97:-22;
      oval(c,0,y,w,22,cream,wall);oval(c,0,y-6,w-12,12,water);
    }
    for(const x of [-38,-25,27,42])rect(c,x,-96,4,73,cyan);
  }else{
    feet(c);slab(c,-95,-126,190,103,rust,cream);pane(c,-91,-109,181,49,ink);
    for(const x of [-69,37])pane(c,x,-111,40,82,slate);
  }
}

function diamond(c,x,y,r,t){
  poly(c,[[x-r,y],[x,y-r],[x+r,y],[x,y+r]],t,pearl,3);
}
function littleCube(c,x,y,s){
  at(c,x,y,()=>{
    poly(c,[[-48,-13],[0,-40],[48,-14],[0,9]],slate,alloy);
    poly(c,[[-48,-13],[0,9],[0,60],[-48,36]],jade,cyan);
    poly(c,[[48,-14],[0,9],[0,60],[48,36]],wine,rust);
  },s);
}
function cube(c,id){
  const orange='#ff822d',teal='#2be5dd';
  if(id==='cube'){
    for(let i=0;i<4;i++)oval(c,0,-13-i*7,81-i*9,13,iron,i%2?orange:cyan);
    floor(c,-11,-70,22,32,slate);
    poly(c,[[-89,-177],[8,-212],[92,-167],[0,-111]],iron,pearl,4);
    poly(c,[[-89,-177],[0,-111],[0,-34],[-89,-83]],jade,teal,5);
    poly(c,[[0,-111],[92,-167],[92,-91],[0,-34]],'#94432b',orange,5);
    for(let i=0;i<10;i++){
      line(c,[[i*9,-106-i*5.5],[i*9,-39-i*5.6]],i%2?gold:orange,4);
      for(let j=0;j<8;j++)rect(c,-87+i*8.6,-168+6*i+j*10,6,6,(i+j)%3?teal:blue);
    }
    line(c,[[8,-208],[0,-111],[0,-33]],pearl,6);
    glow(c,0,-85,45,'#ebffff87');
  }else if(id==='rail'){
    for(const x of [-57,32]){
      slab(c,x,-138,25,137,iron);slab(c,x-24,-85,68,66,orange);
      for(let j=0;j<4;j++)rect(c,x-15,-69+j*11,48,3,black);
      dot(c,x+11,-97,14,pearl);
    }
  }else if(id==='motor'||id==='reel'){
    slab(c,-91,-46,182,45,iron);
    for(const x of [-68,7])slab(c,x,-129,60,101,id==='motor'?alloy:orange);
    if(id==='motor')wheel(c,0,-85,62,orange);
    else {cable(c,0,-78,86,orange,7);wheel(c,-24,-87,53,iron)}
  }else if(id==='fin'||id==='riser'){
    for(let i=0;i<3;i++){
      const x=-86+i*59,y=-164+i*28;
      poly(c,[[x,-13],[x,y],[x+49,y-21],[x+49,-15]],id==='fin'?teal:orange);
      dash(c,[[x+12,y],[x+12,-19]],7,pearl,6,6);
      for(let a=y+8;a<-24;a+=20)rect(c,x+23,a,21,6,black);
    }
  }else if(id==='post'){
    trellis(c,-21,-163,42,161);for(let i=0;i<3;i++)littleCube(c,i%2?29:-25,-51-i*57,.95);
  }else if(id==='pivot'){
    slab(c,-90,-44,180,40,iron);floor(c,-27,-134,54,112,orange);
    for(const y of [-86,-121])ring(c,0,y,83,25,alloy,12);rect(c,30,-68,65,11,cyan);
  }else if(id==='array'){
    slab(c,-94,-133,188,131,iron);
    for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)wheel(c,i*57,-26-j*41,21,teal);
  }else if(id==='optic'){
    slab(c,-92,-130,184,129,slate);floor(c,-81,-117,162,72,black);
    for(const d of sides){
      line(c,Array.from({length:41},(_,j)=>[-79+4*j,-81+25*Math.sin(j*.33+d)]),d<0?cyan:orange,4);
      dot(c,d*58,-22,13,alloy);
    }
  }else if(id==='sling'){
    for(const d of sides){
      trellis(c,d*77-10,-131,20,128);
      line(c,[[d*73,-116],[0,-42]],orange,9);
    }
    trellis(c,-98,-146,196,28);
    pipe(c,[[0,-42],[-14,-21],[6,-8],[24,-25]],11,alloy);
  }else{
    slab(c,-96,-131,192,126,iron);
    const n=id==='cell'?4:id==='drive'?3:9;
    for(let i=0;i<n;i++){
      const x=-84+i*171/n,y=-99+i*76/n;
      floor(c,x,-118,151/n,98,black);
      if(id==='cell')rect(c,x,y,37,-y-21,teal);
      else {
        rect(c,x+57/n,y,5,-y-12,alloy);
        slab(c,x,y,146/n,14,id==='drive'?orange:pearl);
        dot(c,x+58/n,-113,5,orange);
      }
    }
  }
}

function basement(c,id){
  const concrete='#70606a',brick='#974c37';
  if(id==='mic'||id==='stair'||id==='vent'){
    stone(c,-93,-115,186,112,ink,brick);
    dot(c,0,-103,82,brick,ink,5);dot(c,0,-100,66,black);
    rect(c,-65,-100,130,95,black);
    for(let i=0;i<9;i++){
      const a=i/8*Math.PI;
      line(c,[[66*Math.cos(a),-100-66*Math.sin(a)],[80*Math.cos(a),-100-80*Math.sin(a)]],ink,3);
    }
    if(id==='mic'){
      oval(c,0,-23,91,21,oak,black,4);oval(c,0,-28,81,18,tan);
      beam(c,0,-29,69,10,-155,'#ffb93492');
      line(c,[[10,-174],[10,-151]],alloy,3);spotlight(c,10,-148,12,gold);
      mic(c,0,-31,79);cable(c,34,-26,24,ink,2);
      glow(c,13,-114,57,'#ffb72374');
    }else if(id==='stair'){
      steps(c,7,concrete,14);
      for(const d of sides)pipe(c,[[d*85,-7],[d*86,-39],[d*59,-138]],9,rust);
      dot(c,0,-131,12,gold);
    }else{
      wheel(c,0,-81,54,mint);for(let x=-46;x<49;x+=23)rect(c,x,-161,8,157,iron);
    }
  }else if(id==='poster'){
    stone(c,-80,-154,160,151,oak,brick);
    for(let j=0;j<4;j++)at(c,-55+j*16,-123+j*18,()=>{
      c.rotate(Math.cos(j*7));floor(c,-12,-15,69,61,j%2?gold:black);
      rect(c,1,-7,34,13,j%2?black:cream);
    });
    for(const y of [-150,-19])slab(c,-87,y,174,11,slate);
  }else if(id==='records'){
    for(let x=-80;x<65;x+=33)floor(c,x,-120+Math.cos(x)*14,61,65,x%2?mint:sand);
    record(c,0,-90,51,cyan);
    for(const x of [-89,1]){
      floor(c,x,-75,87,73,jade);lattice(c,x,-75,87,73,black);
    }
  }else if(id==='stool'){
    for(const x of [-63,-33,34,69])floor(c,x,-97,8,92,iron);
    ring(c,0,-44,67,16,alloy,6);oval(c,0,-99,86,24,red,ink);
    floor(c,-37,-117,84,21,cream);
  }else if(id==='pipe'){
    for(const x of [-45,25])pipe(c,[[x,-11],[x,-143],[x+33,-165]],29,jade);
    wheel(c,10,-61,47,red);dial(c,-32,-132,34);
  }else if(id==='bar'){
    floor(c,-95,-149,190,144,oak);
    for(let j=0;j<2;j++)for(let i=0;i<9;i++){
      const x=-85+i*19,y=-130+j*37;
      rect(c,x,y,14,24,i%3?jade:brass);rect(c,x+3,y-9,6,11,cream);
    }
    bar(c,-90,-62,180,59,12,oak,tan);
    slab(c,-101,-76,202,15,alloy);rect(c,-96,-61,192,6,cyan);
  }else if(id==='deck'||id==='tape'){
    slab(c,-97,-119,194,115,id==='deck'?black:slate);
    for(const x of [-47,47]){
      if(id==='deck')record(c,x,-76,41,cyan);
      else wheel(c,x,-76,41,alloy);
    }
    if(id==='tape')line(c,[[-62,-49],[-26,-23],[26,-23],[62,-49]],oak,5);
    else ring(c,-3,-41,24,31,alloy,5);
    for(let i=-3;i<4;i++)rect(c,i*18,-19,8,8,cyan);
  }else if(id==='booth'){
    stone(c,-96,-127,192,123,iron,concrete);pane(c,-84,-103,168,59,jade);
    for(const x of [-57,53])dial(c,x,-42,23);
    spotlight(c,0,-115,15,red);
  }else if(id==='crate'){
    feet(c);for(let j=0;j<3;j++)box(c,-81+j%2*14,-52-j*41,147,40,tan);
  }else if(id==='set'){
    slab(c,-92,-111,129,109,jade);bar(c,-88,-100,120,51,7,jade,iron);
    floor(c,51,-42,13,39,tan);oval(c,53,-50,48,13,tan,ink);
    floor(c,28,-62,36,13,cream);pipe(c,[[77,-61],[77,-111],[51,-113]],5,iron);spotlight(c,49,-111,14,gold);
  }else{
    for(const y of [-46,-131])band(c,0,y,43,slate);
    slab(c,-62,-189,125,18,black);
    for(let i=-3;i<=3;i++)dot(c,i*13,-180,5,cream);
  }
}

function lancet(c,x,y,w,h,t){
  poly(c,[[x-w,y],[x-w,y-h*.72],[x-w*.68,y-h*.86],[x,y-h],[x+w*.68,y-h*.86],[x+w,y-h*.72],[x+w,y]],t,alloy,4);
  line(c,[[x,y-h],[x,y]],ink,3);
  lattice(c,x-w+2,y-h*.65,2*w-4,h*.63,black);
}
function candle(c,x,y,h){
  floor(c,x-4,y-h,8,h,cream);
  oval(c,x,y-h-11,6,12,gold);glow(c,x,y-h-10,23,'#ffc251a9');
}
function nave(c,id){
  const ruby='#b62141',rock='#545267';
  if(id==='glass'||id==='side'||id==='porch'){
    const main=id==='glass';
    poly(c,[[-86,-3],[-86,-138],[0,-203],[86,-138],[86,-3]],iron,ink,5);
    for(const x of [-89,73]){
      stone(c,x,-142,16,138,iron,rock);poly(c,[[x-5,-138],[x+7,-185],[x+22,-138]],rock);
    }
    if(main){
      for(const x of [-46,0,46])lancet(c,x,-33,19,x?92:100,ruby);
      dot(c,0,-156,44,black,brass);
      fan(c,0,-156,12,()=>oval(c,0,-25,7,15,red,brass,2));
      dot(c,0,-156,13,gold,cream);glow(c,0,-145,67,'#fc104289');
    }else{
      lancet(c,0,-29,54,132,id==='side'?ruby:black);
      if(id==='side')diamond(c,0,-86,32,red);
      else for(const x of [-29,0,29])candle(c,x,-35,x?43:67);
    }
    steps(c,3,rock,9);
  }else if(id==='pinnacle'){
    for(const d of [-1,0,1]){
      const x=d*56,y=d?-77:-155;
      stone(c,x-28,y,56,-y-5,iron,rock);
      poly(c,[[x-33,y],[x,y-58],[x+32,y]],alloy);rect(c,x-34,y,68,9,brass);
    }
  }else if(id==='organ'||id==='pew'){
    slab(c,-92,-81,184,78,oak,tan);
    if(id==='organ'){
      for(let j=-3;j<=3;j++){
        const x=j*25-10,y=-186+Math.abs(j)*19;
        slab(c,x,y,20,-y-76,brass,gold);rect(c,x+3,y+15,14,6,ink);
      }
      for(const y of [-61,-38])bar(c,-69,y,138,17,14,cream,pearl);
    }else{
      for(const x of [-55,0,55])lancet(c,x,-43,24,65,wine);
      floor(c,-92,-38,184,17,ruby);for(const x of [-97,83])floor(c,x,-74,15,69,tan);
    }
  }else if(id==='bell'||id==='wheel'){
    for(const x of [-81,70])floor(c,x,-145,15,142,tan);
    floor(c,-91,-145,185,18,oak);
    if(id==='bell'){
      dot(c,0,-43,19,brass);poly(c,[[-69,-51],[-39,-71],[-31,-118],[29,-118],[44,-67],[69,-51]],brass,gold,4);
      wheel(c,70,-122,27,tan);rect(c,82,-118,6,103,red);
    }else{wheel(c,0,-71,69,tan);cable(c,0,-65,38,cream)}
  }else if(id==='lungs'){
    for(const y of [-133,-69]){
      floor(c,-83,y,167,61,oak);for(let j=0;j<4;j++)line(c,[[-75,y+9+j*14],[76,y+39+j*4]],tan,7);
    }
    pipe(c,[[-66,-10],[-87,-152],[27,-189]],11,brass);
  }else if(id==='font'){
    stone(c,-55,-76,110,71,iron,alloy);
    oval(c,0,-87,96,39,cream,ink);oval(c,0,-95,77,23,ruby,gold);
  }else if(id==='desk'){
    floor(c,-37,-105,74,101,brass);
    for(const x of [-68,0])floor(c,x,-115,66,57,cream);
    for(const x of [-84,84])candle(c,x,-19,97);
  }else if(id==='chest'){
    for(const x of [-49,-27,46])floor(c,x,-98+x*.31,18,64,cream);
    box(c,-90,-76,180,73,black);
  }else if(id==='candles'){
    floor(c,-49,-27,98,25,brass);
    for(let i=-3;i<=3;i++){
      pipe(c,[[0,-19],[i*26,-53],[i*26,-76]],7,brass);candle(c,i*26,-77,73-Math.abs(i)*11);
    }
  }else{
    for(const x of [-59,0,59])lancet(c,x,-14,29,106,rock);
    floor(c,-95,-23,190,19,alloy);
  }
}

function basket(c,x,y,w,h){
  floor(c,x-w,y-h,w*2,h,sand);lattice(c,x-w,y-h,w*2,h,tan);
  oval(c,x,y-h,w,13,tan,ink,3);ring(c,x,y-h,w-3,11,cream,3);
  rect(c,x-w,y-5,w*2,4,oak);
}
function bun(c,x,y,r,t){
  oval(c,x,y,r,r*.79,t,oak,2);oval(c,x-r*.25,y-r*.36,r*.29,r*.12,pearl);
}
function market(c,id){
  const petal='#ff9fb2',leaf='#68b584';
  if(id==='steam'){
    for(const x of [-89,79])floor(c,x,-167,11,162,oak);
    floor(c,-98,-178,196,45,wine);
    bar(c,-94,-157,190,20,10,pink,red);
    for(let i=-5;i<5;i++)oval(c,9+i*19,-139,10,6,cream);
    for(let j=0;j<2;j++)basket(c,0,-6-j*34,74-j*6,33);
    for(let i=-3;i<4;i++)bun(c,i*18,-83+Math.abs(i)*3,14,i%2?petal:cream);
    for(const x of [-28,0,28])bun(c,x,-101,16,x?cream:petal);
    for(let j=0;j<3;j++)line(c,[[-37+j*39,-109],[-41+j*39,-120],[-35+j*39,-131]],'#fff9e9c0',5);
  }else if(id==='tea'||id==='wrap'){
    floor(c,-87,-114,174,108,oak);bar(c,-79,-105,161,96,10,tan,cream);
    templeRoof(c,-128,1);
    if(id==='tea'){
      bar(c,-74,-118,151,64,5,jade,leaf);
      ring(c,2,-86,34,41,black,7);oval(c,1,-74,31,24,ink);
      poly(c,[[-26,-65],[-54,-92],[-28,-84]],ink);
      rect(c,-12,-103,24,8,gold);
    }else{
      for(let j=-3;j<=3;j++)at(c,0,-24,()=>{
        c.rotate(j*.32);floor(c,-17,-92,34,77,j%2?red:petal);
        dot(c,0,-71,7,cream,null);
      });
      for(const x of [-49,2])box(c,x,-39,48,37,red);
    }
  }else if(id==='mill'||id==='mochi'){
    const rice=id==='mill',t=rice?alloy:sand;
    slab(c,-75,-48,150,44,oak);
    floor(c,-88,-99,176,73,t);oval(c,0,-101,88,26,t,ink);
    if(rice){
      rect(c,-86,-64,172,8,iron);floor(c,33,-146,11,45,tan);
      oval(c,-59,-31,39,22,tan);oval(c,-59,-39,36,13,pearl);
    }else{
      oval(c,0,-102,62,18,pearl,oak);
      at(c,0,-138,()=>{c.rotate(-.27);floor(c,-87,-9,171,15,oak);floor(c,-65,-29,41,58,sand)});
    }
  }else if(id==='sacks'||id==='basket'||id==='cart'){
    if(id==='cart'){
      for(const x of [-61,61])wheel(c,x,-27,28,tan);
      box(c,-90,-102,180,69,oak);oval(c,0,-111,85,23,petal);
    }else if(id==='basket'){
      ring(c,0,-104,58,51,oak,7);basket(c,0,-7,84,86);
      oval(c,0,-106,71,26,blue,ink);for(let i=-3;i<4;i++)dot(c,i*18,-104+Math.sin(i*9)*14,4,cream);
    }else for(const [x,y] of [[0,-96],[-48,-59],[44,-55]]){
      oval(c,x,y,44,48,sand,ink);oval(c,x,y-25,39,19,wine);
      for(let i=0;i<17;i++)dot(c,x+Math.sin(i*4)*27,y-25+Math.cos(i*23)*12,4,red,oak,1);
    }
  }else if(id==='pot'){
    stone(c,-76,-46,152,45,iron,slate);oval(c,0,-79,84,49,brass);
    oval(c,0,-99,84,25,wine,gold,5);pipe(c,[[9,-91],[67,-169]],12,tan);
  }else if(id==='skewer'){
    slab(c,-96,-39,192,34,wine);
    for(let i=-1;i<=1;i++)at(c,i*39,-29,()=>{
      c.rotate(i*.28);rect(c,-3,-120,7,115,tan);
      for(let j=0;j<3;j++)bun(c,0,-31-j*36,21,[leaf,cream,petal][j]);
    });
  }else if(id==='cherry'){
    floor(c,-93,-41,186,25,red);
    for(const x of [-56,0,68]){
      pipe(c,[[0,-42],[-14,-89],[x,-125]],12,oak);
      for(let i=0;i<12;i++)dot(c,x+Math.sin(i*6)*32,-144+Math.cos(i*8)*26,14,i%3?petal:cream,null);
      oval(c,x,-90,10,15,red,ink);
    }
  }else if(id==='box'){
    slab(c,-92,-38,184,32,red);
    for(let j=-1;j<2;j++){box(c,j*58-26,-113,53,71,[leaf,pink,sand][j+1]);rect(c,j*58-4,-115,8,79,cream)}
  }else{
    basket(c,0,-4,86,52);for(const x of [-76,64])floor(c,x,-133,13,122,tan);
    templeRoof(c,-131,1);rect(c,-2,-123,4,44,black);basket(c,0,-67,32,23);
  }
}

function horse(c,x){
  at(c,x,-62,()=>{
    if(x>0)c.scale(-1,1);
    floor(c,-3,-69,6,98,gold);
    for(const d of sides)line(c,[[d*20,-1],[d*29,10],[d*23,22]],pearl,7);
    oval(c,0,-7,29,14,cream,ink);
    poly(c,[[-24,-1],[-32,-22],[-45,-23],[-36,-42],[-19,-35],[-6,-15]],pearl);
    dot(c,-31,-32,3,black,null);
    poly(c,[[25,-14],[40,-9],[45,13],[33,2]],sand);
    rect(c,-11,-22,23,12,wine);
  },.87);
}
function pennant(c,x,y){
  floor(c,x-2,y-35,5,39,brass);poly(c,[[x,y-35],[x+36,y-25],[x,y-14]],red);
}
function circus(c,id){
  const frost='#a7eaff',night='#284363';
  if(id==='ride'){
    floor(c,-82,-120,164,92,night);
    for(let i=-3;i<=3;i++)rect(c,i*24-2,-123,5,81,brass);
    for(let i=-4;i<=4;i++){
      const x=i*21;
      poly(c,[[0,-185],[x-11,-135],[x+11,-135]],i%2?wine:cream,brass,2);
      oval(c,x,-133,13,14,red,brass);
      dot(c,x,-132,5,cream);
    }
    line(c,[[-99,-135],[-60,-140],[-39,-135],[36,-140],[98,-137]],pearl,6);
    pennant(c,0,-183);
    horse(c,-43);horse(c,43);
    oval(c,0,-23,95,21,brass,ink);
    for(let x=-78;x<83;x+=17)dot(c,x,-20,5,cream,null);
    oval(c,0,-37,95,13,wine,sand);
  }else if(id==='tent'||id==='ticket'){
    const tent=id==='tent';
    bar(c,-85,-101,171,98,9,tent?night:wine,cream);
    for(const x of tent?[-45,42]:[0]){
      const w=tent?11:21;
      for(let i=-4;i<5;i++)poly(c,[[x,-159],[x+i*w-w/2,-91],[x+i*w+w/2,-91]],i%2?cream:tent?night:wine);
      pennant(c,x,-158);
    }
    if(tent)poly(c,[[-62,-5],[-16,-89],[13,-89],[57,-5]],black,red,7);
    else{pane(c,-56,-81,112,59,night);lattice(c,-55,-80,110,57,gold);floor(c,-62,-41,122,9,brass)}
  }else if(id==='wheel'){
    for(const d of sides)pipe(c,[[d*67,-3],[0,-110]],11,night);
    dot(c,0,-111,13,brass);ring(c,0,-111,87,87,frost,7);
    for(let i=0;i<12;i++){
      const x=87*Math.cos(i*TAU/12),y=-111+87*Math.sin(i*TAU/12);
      line(c,[[0,-111],[x,y]],gold,4);floor(c,x-11,y,22,18,red);
      dot(c,x,y,5,cream);
    }
  }else if(id==='coat'){
    for(const x of [-54,49])floor(c,x,-72,9,71,brass);
    oval(c,0,-98,78,83,alloy,gold,7);oval(c,-14,-103,48,68,frost,cream);
    for(let j=-3;j<=3;j++)dot(c,j*18,-169+j*j*2,12,pearl,null);
  }else if(id==='snow'){
    slab(c,-74,-39,148,37,brass);
    dot(c,0,-97,75,night,frost,6);
    for(let j=0;j<3;j++)poly(c,[[-47+j*6,-51-j*24],[0,-101-j*24],[47-j*6,-51-j*24]],pearl,jade);
    for(let i=0;i<26;i++)dot(c,Math.sin(i*7)*58,-93+Math.cos(i*6)*42,3,frost,null);
  }else if(id==='bells'){
    ring(c,0,-70,91,81,night,11);
    for(const x of [-56,0,56]){
      const y=x?-72:-39;
      rect(c,x-6,-135,12,135+y,red);dot(c,x,y,31,gold);rect(c,x-3,y-11,6,37,ink);
    }
  }else if(id==='wagon'||id==='sled'||id==='organ'){
    const wagon=id==='wagon',sled=id==='sled';
    if(!sled)for(const x of [-58,58])wheel(c,x,-23,23,brass);
    else line(c,[[-83,-11],[85,-11],[95,-39]],gold,8);
    slab(c,-88,-114,176,81,wagon?wine:sled?red:night,gold);
    if(wagon){pane(c,-33,-93,66,46,gold);oval(c,0,-118,96,18,pearl,ink)}
    if(sled)ring(c,0,-72,58,24,gold,5);
    if(id==='organ')for(let j=-4;j<=4;j++)slab(c,j*17-6,-146+Math.abs(j)*12,13,92-Math.abs(j)*12,brass,gold);
  }else if(id==='clock'){
    floor(c,-49,-133,98,125,night);
    rect(c,-3,-89,7,69,brass);dot(c,0,-35,16,gold);
    dot(c,0,-142,63,cream,brass,6);fan(c,0,-142,12,()=>rect(c,-2,-57,4,8,ink));
    rect(c,-3,-188,6,49,ink);dot(c,0,-142,6,red);
  }else if(id==='box'){
    slab(c,-88,-124,151,119,night,brass);floor(c,-75,-94,124,39,brass);
    for(let j=0;j<12;j++){rect(c,j*9-68,-89+j%4*7,4,6,gold);rect(c,j*9-68,-57,5,31,alloy)}
    pipe(c,[[57,-57],[84,-57],[84,-95]],7,gold);
  }else{
    bar(c,-90,-79,181,75,7,red,cream);
    for(let i=0;i<9;i++)dot(c,i*19-77,-94+10*Math.sin(i),14,[blue,gold,mint][i%3]);
  }
}

function wreck(c,y,t){
  at(c,0,y,()=>{
    poly(c,[[-89,-13],[-84,-36],[-52,-43],[-29,-74],[43,-68],[62,-39],[90,-29],[90,-6],[-60,-3]],t,ink,4);
    poly(c,[[-39,-44],[-22,-68],[36,-61],[56,-41]],'#49798b');
    rect(c,-3,-64,6,24,iron);rect(c,-77,-27,146,6,alloy);
    for(const x of [-55,54]){dot(c,x,-11,15,black);dot(c,x,-11,8,iron)}
  });
}
function scrap(c,id){
  const paint='#e97423',scrap='#486968';
  if(id==='tower'){
    wreck(c,-3,scrap);wreck(c,-63,rust);
    slab(c,-101,-123,202,18,gold);
    for(let i=0;i<4;i++)band(c,-67+i*45,-147,21,i%2?gold:alloy);
    for(const d of sides){
      floor(c,d*93-4,-163,8,47,iron);
      spotlight(c,d*90,-176,14,cream);
    }
    for(let x=-90;x<95;x+=22)line(c,[[x,-120],[x-10,-106]],black,7);
  }else if(id==='crane'){
    for(let x=-68;x<50;x+=30)wheel(c,x,-20,19,iron);
    slab(c,-92,-77,137,47,gold);pane(c,-83,-131,72,61,'#457584',brass);
    line(c,[[-75,-126],[-34,-85],[-39,-104],[-16,-78]],cream,2);
    at(c,-24,-65,()=>{c.rotate(.61);trellis(c,-10,-174,23,176,gold)});
    rect(c,74,-202,5,111,black);
    floor(c,51,-105,47,28,red);floor(c,42,-81,61,9,alloy);
  }else if(id==='shed'){
    bar(c,-86,-126,173,124,14,rust,oak);
    poly(c,[[-95,-121],[-86,-158],[99,-122]],iron);
    floor(c,-63,-89,125,83,black);
    for(let y=-111;y<-54;y+=10)floor(c,-69,y,138,9,blue);
    floor(c,-51,-25,92,12,tan);spotlight(c,0,-130,15,gold);
  }else if(id==='axle'){
    for(const d of sides)pipe(c,[[d*68,-8],[-d*68,-145]],13,iron);
    for(const y of [-35,-78,-125]){
      slab(c,-78,y,156,15,alloy);dot(c,0,y+7,27,iron);dot(c,0,y+7,10,paint);
    }
  }else if(id==='roof'){
    lattice(c,-92,-145,184,126,iron);
    for(let i=0;i<3;i++)at(c,-81+i*51,-8,()=>{
      c.rotate(i*.26-.29);
      floor(c,0,-108,66,103,[paint,slate,scrap][i]);pane(c,4,-100,56,48,'#30657d');
      line(c,[[10,-63],[31,-81],[39,-70],[58,-94]],pearl,3);
      rect(c,39,-42,18,4,alloy);
    });
  }else if(id==='press'){
    for(const x of [-86,62])slab(c,x,-143,24,140,rust);
    floor(c,-23,-127,46,71,black);slab(c,-98,-157,196,32,gold);
    wreck(c,-5,slate);slab(c,-75,-77,150,26,black);
    for(let x=-57;x<69;x+=24)line(c,[[x,-76],[x-18,-53]],gold,9);
  }else if(id==='tyres'){
    for(let i=-1;i<=1;i++)for(let j=0;j<(i?3:5);j++){
      const x=i*59+Math.cos(i+j)*4,y=-11-j*26;
      floor(c,x-29,y-19,58,21,black);oval(c,x,y-19,29,9,iron,black,4);
    }
    wheel(c,25,-40,38,alloy);
  }else if(id==='ramp'||id==='hood'){
    const ramp=id==='ramp';
    if(!ramp)feet(c);
    for(const d of sides)pipe(c,[[d*66,-16],[-d*67,-95]],9,iron);
    at(c,0,-74,()=>{
      c.rotate(ramp?-.47:.12);
      slab(c,-86,-35,172,75,ramp?scrap:red);
      if(ramp){
        rect(c,-80,-4,159,12,gold);spotlight(c,-62,0,17,cream);
      }else{
        line(c,[[-77,0],[-13,-12],[21,7],[73,-19]],alloy,3);
        for(const x of [-79,64])oval(c,x,-39,19,11,slate,ink);
      }
    });
  }else if(id==='pit'){
    for(const x of [-62,-4,61]){
      slab(c,x-24,-103,48,96,blue,rust);
      for(const y of [-88,-29])rect(c,x-27,y,54,9,rust);
    }
    floor(c,-78,-65,61,61,red);poly(c,[[-71,-101],[-23,-101],[-51,-64]],ink);
  }else if(id==='car'){
    for(const x of [-84,29])stone(c,x,-54,49,49,oak,rust);
    wreck(c,-43,paint);floor(c,-6,-92,40,42,black);
    line(c,[[-80,-70],[-91,-47],[-81,-36]],black,5);
  }else if(id==='motor'){
    bar(c,-94,-29,189,25,9,oak,tan);
    slab(c,-74,-95,148,64,iron);
    for(let i=-3;i<3;i++)slab(c,20*i,-121,17,35,slate);
    wheel(c,39,-77,41,alloy);
  }else{
    feet(c);for(const x of [-41,13])slab(c,x-21,-128,45,103,x<0?rust:blue);
    cable(c,26,-67,57);line(c,[[32,-49],[77,-139]],slate,11);oval(c,79,-151,9,20,cyan);
  }
}

function city(c,id){
  const glass='#293269',t='#07d7c8';
  if(id==='mirai'){
    for(const x of [-88,68])trellis(c,x,-169,20,168);
    poly(c,[[-98,-131],[-82,-148],[81,-148],[98,-133],[98,-37],[88,-25],[-88,-25],[-98,-36]],black,t,5);
    for(let i=0;i<88;i++)rect(c,-89+i*71%174,-142+i*57%108,2,2,i%5?glass:pearl);
    for(let d=-1;d<=1;d+=2){
      const pts=[];
      for(let i=0;i<19;i++){
        const x=i*9-83,y=-89+Math.round(4*Math.sin(i*.65+d))*10;
        pts.push([x,y],[x+9,y]);rect(c,x,y+3,4,12,d<0?'#512f5f':'#266992');
      }
      line(c,pts,d<0?rose:cyan,5);
    }
    slab(c,-83,-21,166,19,glass);
    for(let i=-7;i<=7;i++)rect(c,i*11-3,-18,6,12,i%2?rose:cyan);
  }else if(id==='clock'||id==='note'||id==='store'||id==='roof'){

    if(id==='clock')stone(c,-67,-140,134,137,ink,'#714697');
    else{
      floor(c,-81,-169,162,165,glass);
      for(let i=0;i<6;i++)for(let j=0;j<7;j++)rect(c,i*26-76,j*22-161,21,17,(j+i)%2?'#256bab':black);
    }
    for(const x of [-57,53]){rect(c,x,-189,5,71,ink);dot(c,x+2,-187,5,red)}
    if(id==='clock'){
      dot(c,0,-94,65,t);dial(c,0,-94,53);
      rect(c,-73,-164,146,12,rose);
    }else if(id==='store'){
      record(c,0,-102,52,rose);bar(c,-93,-52,186,28,10,rose,cyan);
    }else if(id==='note'){
      for(const y of [-134,-67]){
        for(let j=0;j<5;j++)rect(c,-77,y+j*8,152,2,cyan);
        const x=y===-134?-29:24;
        oval(c,x,y+22,25,14,rose,ink);floor(c,x+16,y-34,12,57,rose);
      }
    }else for(let i=-1;i<=1;i++)at(c,25*i,-86+i*45,()=>{
      c.rotate(i*.25);pane(c,-61,-20,122,42,i?cyan:rose);
    });
  }else if(id==='train'){
    slab(c,-84,-129,168,122,alloy,pearl);pane(c,-74,-113,148,58,glass);
    for(const x of [-57,57])spotlight(c,x,-33,12,pearl);
    rect(c,-84,-64,168,12,t);
    poly(c,[[-96,-128],[-59,-158],[72,-158],[96,-128]],cyan);
  }else if(id==='rail'){
    for(const x of [-90,0]){
      pane(c,x,-117,85,90,x?rose:t);for(let i=0;i<3;i++)ring(c,x+25+i*14,-57-i*20,13,13,pearl);
    }
    for(const x of [-77,-3,72])floor(c,x,-76,8,71,alloy);
    floor(c,-94,-72,188,12,alloy);
  }else if(id==='sign'){
    floor(c,-14,-169,28,163,slate);
    slab(c,-88,-138,176,68,ink);spotlight(c,-43,-106,33,red);spotlight(c,41,-106,33,t);
    slab(c,-47,-76,94,42,black);bar(c,-38,-69,76,27,7,cyan,ink);
  }else if(id==='cab'){
    wreck(c,-12,t);rect(c,-79,-39,143,6,rose);
    for(const x of [-49,54])wheel(c,x,-21,20,alloy);
    floor(c,-23,-107,46,26,cream);
  }else if(id==='machine'){
    for(const x of [-90,1]){
      slab(c,x,-153,87,150,x?rose:t);
      for(let i=0;i<3;i++)bar(c,x+7,-137+i*31,75,25,6,pearl,i?blue:gold);
      floor(c,x+16,-37,55,17,black);
    }
  }else if(id==='piano'){
    for(const d of sides)pipe(c,[[d*66,-6],[-d*65,-76]],9,slate);
    slab(c,-97,-126,194,61,iron);bar(c,-90,-97,182,32,14,pearl,cream);
    for(let x=-71;x<=75;x+=18)rect(c,x,-101,7,19,black);
    rect(c,13,-113,39,9,rose);dot(c,-53,-111,9,blue);
  }else if(id==='projector'){
    for(let i=0;i<3;i++)oval(c,0,-17-i*12,94-i*9,15,black,t,3);
    diamond(c,0,-104,46,t);glow(c,0,-103,78,'#71f9ffbc');
  }else{
    slab(c,-84,-154,168,152,pearl,rose);
    bar(c,-64,-122,92,116,7,glass,iron);
    rect(c,43,-123,19,71,t);rect(c,34,-47,39,11,ink);
  }
}

function gate(c,u,opened){
  for(const d of sides){
    const x=d*86;
    if(u===PINK||u===NAVE)stone(c,x-13,-91,26,89,iron,u===PINK?'#e19074':alloy);
    else if(u===SCRAP){
      slab(c,x-17,-89,34,87,rust);
      for(const y of [-70,-25])rect(c,x-18,y,36,9,gold);
    }else{
      const wood=u===PAIR||u===MARKET;
      slab(c,x-12,-91,24,89,wood?oak:iron);
      if(u===RIDE)dot(c,x,-91,17,cyan,brass);
      else if(u===MARKET)oval(c,x,-85,19,30,red,ink);
      else if(u===CELLAR)for(const y of [-68,-26])rect(c,x-11,y,22,10,gold);
      else if(!wood)rect(c,x-6,-71,12,54,opened?cyan:red);
    }
    if(!opened)continue;
    if(u===RIDE)cable(c,x,-51,20,sand,3);
    if(u===CELLAR||u===NAVE)lattice(c,x-12,-68,24,57,alloy);
    if(u===SCRAP&&d<0)floor(c,x-6,-178,12,123,gold);
    if(u===MARKET)for(let y=-52;y<-9;y+=8)rect(c,x-15,y,30,6,sand);
  }
  if(opened)return;
  if(u===FOX){
    floor(c,-76,-76,152,69,iron);
    dot(c,0,-45,42,wine,gold);fan(c,0,-45,12,()=>rect(c,-2,10,5,31,gold));
    rect(c,-3,-88,6,83,black);
  }else if(u===PAIR||u===WAVE){
    for(const x of [-71,3]){
      if(u===PAIR){
        floor(c,x,-91,68,87,oak);dot(c,x+34,-64,21,black,brass);rect(c,x,-14,68,9,sand);
      }else{
        pane(c,x,-73,68,70,mint);
        line(c,[[x+15,-27],[x+33,-49],[x+52,-27]],pearl,6);
      }
    }
  }else if(u===CUBE){
    for(const d of sides){
      const shape=[[d*77,-69],[d*13,-45],[d*77,-12]];
      line(c,shape,black,22);line(c,shape,'#ff852a',11);
    }
  }else if(u===PINK||u===NAVE){
    for(let i=-5;i<=5;i++){
      floor(c,i*14-3,-67,6,61,iron);
      poly(c,[[i*14-7,-62],[i*14,-83],[i*14+7,-62]],gold);
    }
    floor(c,-88,-53,176,7,iron);
    for(const x of [-37,37]){
      dot(c,x,-42,15,brass);
      if(u===NAVE)fan(c,x,-42,5,()=>dot(c,0,-10,5,gold,null));
    }
  }else if(u===CELLAR){
    lattice(c,-74,-74,148,69,alloy);
    for(const y of [-73,-11])floor(c,-77,y,154,9,iron);
  }else if(u===MARKET){
    for(const y of [-65,-34])slab(c,-91,y,182,14,tan,sand);
    for(let x=-64;x<76;x+=28)rect(c,x,-69,5,54,oak);
  }else if(u===SCRAP){
    floor(c,-93,-69,183,25,black);
    for(let x=-76;x<91;x+=24)line(c,[[x,-68],[x-11,-45]],gold,13);
  }else{
    for(const d of sides){
      line(c,[[0,-42],[d*34,-25],[d*84,-74]],gold,12);
      line(c,[[0,-42],[d*34,-25],[d*84,-74]],red,7);
    }
    dot(c,0,-42,11,gold);
  }
}
const paint={
  [FOX]:fox,[PAIR]:pair,[PINK]:town,[CUBE]:cube,[CELLAR]:basement,
  [NAVE]:nave,[MARKET]:market,[RIDE]:circus,[SCRAP]:scrap,[WAVE]:city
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
  if(u===FOX&&id==='fox')glow(c,0,-152,42+7*Math.sin(t*2),'#ff4328ac');
  if(u===PAIR&&(id==='ruby'||id==='sapphire')){
    const left=id==='ruby';
    glow(c,0,-141,43+9*Math.sin(2*t+(left?0:Math.PI)),left?'#fe4c6bac':'#77b6ffba');
  }
  if(u===CUBE&&id==='cube')glow(c,0,-111+54*Math.sin(t),25,'#effffff2');
  if(u===MARKET&&id==='steam'){
    for(let i=0;i<5;i++){
      const n=(t*29+i*14)%70;
      oval(c,-48+i*23+5*Math.sin(i+t),-127-n,4+n*.1,5+n*.12,'#fff5dc72');
    }
  }
  if(u===WAVE&&id==='mirai'){
    for(let i=0;i<13;i++)glow(c,-106+i*18,-18,8+4*Math.sin(i-t*4),i%2?'#ff8bdfb5':'#88fdfdaf');
  }
  c.restore();
}
function air(c,room,layout,time,{reducedMotion=false}={}){
  const u=room.universe,t=reducedMotion?0:time,fall=u===RIDE||u===PINK||u===MARKET;
  const col=palette[u][4];
  c.save();c.translate(0,FOOT);
  if(u===WAVE||u===PAIR||u===NAVE||u===CELLAR){
    for(const d of sides){
      beam(c,880+d*(188+119*Math.cos(t*.8)),872,105,866+d*79,428,u===WAVE?'#5cfff32c':u===NAVE?'#ff213441':'#ffe99b31');
    }
  }
  for(let i=0;i<(u===RIDE?145:51);i++){
    const x=87+i*387%1641+15*Math.sin(i+t),y=(i*139+28*t)%1010;
    if(fall)oval(c,x,58+y,2+i%4,u===RIDE?3:2,u===RIDE?pearl:i%3?cream:pink);
    else if(u===SCRAP||u===CUBE)line(c,[[x,1037-y],[x+8,1027-y]],col+'97',2);
    else if(u===FOX||u===CELLAR)glow(c,x,1034-y,10,col+'b1');
    else rect(c,x,1030-y,4,4,col+'ab');
  }
  c.restore();
}
