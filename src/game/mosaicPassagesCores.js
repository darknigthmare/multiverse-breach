// Passage districts. Each plate couples a physical footprint to the sprite
// it supplies to the street, the illustrated map and the offline atelier.
import { path, block, run, site } from './mosaicStreetPlans.js';
import { STREET_ROUTES } from './mosaicStreetRoutes.js';
import { MOSAIC_PERSON_FOOT_OFFSET as FOOT } from './mosaicCityRuntime.js';
import { drawBiomeGround } from './mosaicBiomeGround.js';
import { TAU, cream, gold, ink, rect, line, poly, oval, glow, at, floor, stone } from './mosaicFacadeBrushes.js';

const ADAL='Absolver: Downfall', FORD='Baby Cart', SCHOOL='Battle Royale';
const CLUB='Devilman', STALLS="Goemon's Great Adventure", WRECK='Hellblade: Senua’s Sacrifice';
const SNOW='Kill Bill', KYOTO='Rurouni Kenshin', SPIRAL='Uzumaki';

function district(world,{course,rings,relays,blocks,ways,brief}){
  return {
    plan(){
      return {
        flow:run(...STREET_ROUTES[world].slice(3), ...rings.map(n=>course[n])),
        sites:[site('A',...relays[0]),site('B',...relays[1])],
        landmarks:blocks.map(([id,x,y,w,h])=>block(id,id==='pass'?'gate':h>=140?'tower':'kiosk',x,y,w,h)),
        paths:[path('course',68,...course),...ways.map(([id,w,...points])=>path(id,w,...points))]
      };
    },
    sprites:Object.fromEntries(blocks.map(([id,,,,,description])=>[id,description])),
    brief,ground,prop,air
  };
}

export default {
  [ADAL]:district(ADAL,{
    course:[[180,245],[180,101],[481,101],[625,245],[805,245],[903,147],[1093,147],[1191,245],[1335,245],[1487,93],[1628,93],[1740,205],[1740,245]],
    rings:[1,3,5,8,10],
    relays:[[180,101,'Table des serments','Oath stone'],[1286,1040,'Fosse de l’ascenseur','Lift pit']],
    blocks:[
      ['drum',191,414,127,162,'Fût effondré. Tambour de grès en gradins, assises brisées par une entaille sombre et mousse sur la tranche.'],
      ['mine',463,401,214,177,'Embrasure de mine. Ogive de roche jaune taillée, échafaudage à contrefiches et deux rails qui plongent dans la nuit.'],
      ['cairn',740,434,100,147,'Cairn de la Guidance. Blocs en équilibre sous un losange ajouré, rubans safran au vent.'],
      ['bridge',958,441,263,145,'Pont de la Guidance. Trois arches de pierre ocre portées par deux piles, degrés cassés et plantes retombantes au parapet.'],
      ['arch',1208,423,115,158,'Arc en ruine. Départ d’arcade brisé, bandeau sculpté triangulaire et fissure oblique à la base.'],
      ['idol',1427,430,121,147,'Stèle de l’ascension. Pierre dressée, losanges superposés à cœur turquoise et joint doré entre les registres.'],
      ['pass',1559,423,120,42,'Treuil des mines. Tambours en pierre, chaînes noircies et battant de bronze fendu. Ouvert, garder les extrémités de chaîne.'],
      ['pier',1672,430,78,165,'Pilier de rive. Fût octogonal court, joints dorés, corniche asymétrique couronnée de végétation.'],
      ['plaza',268,638,232,112,'Dallage suspendu. Tablette de grès à marches superposées, chevron poli sur l’arête et coins noyés sous la mousse.'],
      ['well',1542,647,168,137,'Puits de pierre. Margelle octogonale moussue, rai bleu en profondeur et échelle de bronze.'],
      ['brazier',270,924,98,124,'Brasier rituel. Coupe de cuivre sur socle biseauté et gerbe de flammes d’ambre.'],
      ['seat',661,921,188,121,'Gradins des guetteurs. Trois degrés à joints irréguliers, frise de triangles mordorés et pousses rampantes.'],
      ['marker',1128,924,128,98,'Autel du gué. Prisme enchâssé dans un petit piédestal ceint de métal patiné.'],
      ['cage',1440,935,177,106,'Cage de descente. Portique de charpente usée avec roue de cuivre, câbles jumelés et puits rectangulaire.']
    ],
    ways:[
      ['cliff',64,[180,245],[75,350],[75,942],[173,1040],[1740,1040],[1740,245]],
      ['steps',92,[75,554],[625,554],[824,596],[1092,596],[1335,551],[1740,551]],
      ['shaft',52,[321,101],[321,554]],['propylaea',72,[625,245],[625,554]],
      ['ledge',48,[805,245],[805,592]],['other',48,[1093,147],[1120,273],[1120,591]],
      ['tower',68,[1335,245],[1335,551]],['lift',64,[1559,93],[1559,551]],
      ['octagon',84,[625,554],[518,686],[617,803],[1059,803],[1190,693],[1092,596]],
      ['altar',62,[824,596],[824,803],[824,1040]],
      ['south',77,[75,779],[426,779],[518,686],[824,717],[1190,693],[1286,789],[1740,789]],
      ['arena',54,[426,779],[426,1040]],['pit',50,[1335,551],[1286,789],[1286,1040]]
    ],
    brief:'Un chemin haut en gradins surplombe la falaise d’Adal. Le pont percé de trois arches domine le parvis octogonal, avec un accès aux mines par l’ouest et un treuil en raccourci à l’est. Au sud, gradins et cage de descente suivent la ligne de la faille.'
  }),
  [FORD]:district(FORD,{
    course:[[104,890],[104,514],[104,218],[255,106],[499,148],[666,237],[832,198],[961,198],[1128,250],[1439,111],[1588,111],[1740,245]],
    rings:[0,1,2,4,6],
    relays:[[104,890,'Roue de la berge','River wheel'],[1588,111,'Remise du col','Hilltop shed']],
    blocks:[
      ['cedar',226,346,110,175,'Cèdre de la levée. Branches vert sombre sur trois niveaux, racines sur motte terreuse et corde de paille autour du tronc.'],
      ['pass',366,398,127,41,'Barre de péage. Deux montants de bois sombre et longue perche en bambou ligaturée. Redresser la perche sur le montant de gauche à l’ouverture.'],
      ['stable',558,408,192,161,'Écurie du relais. Même pente de chaume des deux côtés, deux boxes ouverts sur le foin et longues mangeoires en bois.'],
      ['mill',808,445,180,146,'Moulin du gué. Grande roue à rayons et palettes mouillées contre un mur d’auberge en bois, petite fenêtre au-dessus de la roue.'],
      ['reeds',1056,427,94,132,'Joncs du gué. Touffe vert amande aux panicules cuivrées émergeant d’une nappe d’eau claire parmi les cailloux.'],
      ['inn',1198,428,162,165,'Auberge de rive. Toit de chaume débordant, cloisons en papier ivoire, porte ouverte et petite lanterne de terre cuite.'],
      ['shed',1492,445,190,136,'Remise des voyageurs. Pignon à deux pans, clayettes de séchage et deux paniers tressés posés dans l’ombre.'],
      ['sign',1665,375,65,112,'Borne du col. Poteau de bois taillé, deux flèches inégales avec anneau de corde et pied calé par des roches.'],
      ['ferry',292,626,235,106,'Bac du passeur. Barque plate vue de biais, bancs transversaux, perche en diagonale et plots d’amarrage.'],
      ['stones',1564,652,171,126,'Îlot à hérons. Dos de roches grises groupées, reflets vert bleuté et quelques roseaux sur le bord.'],
      ['cart',319,902,222,115,'Charrette de la rive. Deux grandes roues à rayons sombres, plateau en lattes chargé de ballots de riz liés par des cordes.'],
      ['basket',652,915,131,109,'Vannerie du relais. Deux hottes de fibres naturelles contre une petite claie de bambou.'],
      ['boulder',1114,908,127,101,'Rocher des remous. Strates gris bleu, trois joncs et remous clairs au pied de la roche.'],
      ['pine',1393,914,162,131,'Pin des voyageurs. Couronne en plateaux irréguliers et branche basse ployée au-dessus de pierres de berge.']
    ],
    ways:[
      ['road',78,[104,890],[254,1040],[1580,1040],[1740,880],[1740,245]],
      ['bank',76,[104,514],[410,524],[690,581],[882,592],[1014,550],[1347,555],[1740,568]],
      ['ford',102,[104,788],[398,788],[578,728],[758,728],[992,811],[1230,765],[1450,786],[1740,786]],
      ['wheels',55,[366,127],[366,523]],['river',60,[666,237],[690,581],[758,728],[831,911],[831,1040]],
      ['cross',70,[961,198],[956,448],[1014,550],[1128,668],[1230,765],[1270,872],[1270,1040]],
      ['pump',48,[1347,153],[1347,555],[1450,786],[1560,904],[1560,1040]],
      ['ferry',62,[458,537],[510,750],[510,1040]],
      ['weir',56,[410,524],[578,728]],['skiff',53,[882,592],[758,728]],
      ['silt',53,[882,592],[992,811]],['stream',50,[1347,555],[1128,668]]
    ],
    brief:'La grande piste ocre longe la roue du moulin puis descend vers le gué. Une traversée de pierres plates coupe la rivière en biais. Les rampes du bac et du moulin desservent la rive occidentale, tandis que le chemin oriental passe sous les pins du relais.'
  }),
  [SCHOOL]:district(SCHOOL,{
    course:[[180,245],[180,98],[430,98],[430,245],[684,245],[684,98],[952,98],[952,245],[1208,245],[1208,98],[1480,98],[1480,245],[1740,245]],
    rings:[1,3,5,7,10],
    relays:[[180,98,'Cour des drapeaux','Flag court'],[1130,722,'Banc de touche','Sideline bench']],
    blocks:[
      ['mesh',233,425,228,127,'Clôture du stade. Grillages losangés vert sombre entre quatre poteaux délavés, plaque à bandes obliques.'],
      ['loud',463,419,111,128,'Sirènes du préau. Haut-parleurs gris sur poteau gainé, petit boîtier de diffusion avec diode rouge.'],
      ['gym',636,424,136,137,'Gymnase. Bardage pâle, demi-cylindre rouillé en toiture et étroite claire-voie sous la corniche.'],
      ['school',930,438,355,158,'École d’Okishima. Grand corps de béton craquelé à deux étages, séries de fenêtres vert d’eau, horloge au-dessus du vestibule et lourdes portes vitrées.'],
      ['sector',1214,417,123,136,'Borne de quadrillage. Plan de l’île en vert délavé sous une grille numérotée par points, avec un carré rouge allumé et un fanal.'],
      ['fence',1432,435,146,153,'Mur de la cour. Soubassement gris et grillage de treillis, pancarte jaune frappée de trois barres noires.'],
      ['pass',1585,415,129,40,'Portillon de service. Portes grillagées à losanges, fanal de contrôle et deux rails rouges qui se rétractent derrière les jambages.'],
      ['post',1680,444,42,155,'Mirador de grillage. Haut montant étroit en acier galvanisé, boîtier vert et deux balises rouges au sommet.'],
      ['rack',210,647,208,120,'Râtelier à vélos. Arceaux d’acier vides en rangs sous un auvent de tôle ondulée, montants verts.'],
      ['bleachers',1555,652,238,136,'Tribunes de la cour. Rangées de bois clair à ossature verte, garde-corps latéraux et marche d’accès.'],
      ['nets',258,927,218,145,'Cage du terrain. Cadre blanc écaillé, filet en carreaux et petite ombre bleutée sous la barre.'],
      ['kits',675,930,181,125,'Caisses de dotation. Caisses militaires vert olive à fermoirs d’acier, marquées d’un losange orange et de flèches.'],
      ['tires',1107,925,196,116,'Pneus d’exercice. Arceaux de caoutchouc ocre, bleu et rouge à moitié enterrés dans une bande de sable ratissée.'],
      ['bench',1430,926,189,102,'Banc de la cour. Trois lames de bois usées sur deux pieds béton, thermos et petit sac laissés sur l’assise.']
    ],
    ways:[
      ['perimeter',56,[180,245],[64,245],[64,1040],[1740,1040],[1740,245]],
      ['yard',78,[64,548],[1740,548]],['field',86,[64,785],[1740,785]],
      ['gym',49,[377,98],[377,548]],['aisle',45,[551,245],[551,548]],
      ['entry',75,[728,98],[728,548]],['grid',48,[1130,245],[1130,548]],
      ['signal',51,[1321,98],[1321,548]],['gate',55,[1585,245],[1585,548]],
      ['lanes',53,[377,548],[377,785],[463,871],[463,1040]],
      ['bounds',60,[1321,548],[1321,1040]],['track',50,[551,548],[551,722],[1130,722],[1130,548]],
      ['half',68,[840,548],[840,1040]],['finish',43,[551,722],[551,1040]]
    ],
    brief:'Une cour couleur terre battue distribue les bâtiments de l’école. La façade à horloge fait face au demi-terrain de sport. Les lignes du quadrillage mènent aux haut-parleurs et à la borne des secteurs, puis reviennent par le grillage oriental et les gradins.'
  }),
  [CLUB]:district(CLUB,{
    course:[[180,245],[96,161],[555,161],[695,301],[821,175],[1009,175],[1190,86],[1418,86],[1532,200],[1740,200],[1740,476],[1740,812]],
    rings:[4,6,8,10,11],
    relays:[[96,161,'Façade en sursis','Last standing façade'],[1370,1040,'Fourgon du son','Sound van']],
    blocks:[
      ['shell',221,413,183,187,'Façade éventrée. Béton noirci, fenêtres en damier cyan et cassure en escalier laissant dépasser des fers tordus.'],
      ['booth',473,418,157,148,'Cabine du portier. Vitrage violet et long tube cramoisi horizontal sous un auvent en béton, téléphone jaune au comptoir.'],
      ['sub',658,450,121,136,'Caisson de basses. Deux cônes de haut-parleur en métal sombre avec liseré incandescent rouge et coins rivetés.'],
      ['club',901,438,242,146,'Entrée du Sabbat. Bouches de lumière concentriques anguleuses en fuchsia, rouge et violet, linteau noir fracturé en dents, portes d’acier entrebâillées.'],
      ['desk',1156,410,151,154,'Régie du club. Plateau sombre aux deux platines mauves, vumètres turquoise et petit pupitre en tôle nervurée.'],
      ['truss',1392,416,107,171,'Mât d’éclairage. Poutres triangulées noires portant deux spots rouges et un magenta sur fond d’éclats bleus.'],
      ['pass',1525,431,119,42,'Rideau de l’accès technique. Cassettes de métal noir soulignées par un V de néon. À l’ouverture les deux pans glissent sous les poteaux périphériques.'],
      ['tower',1651,417,99,172,'Immeuble des loges. Haute lame de béton aux baies violettes, gaine latérale et sommet brisé hérissé d’antennes.'],
      ['rubble',279,637,216,135,'Gravats de la rue. Dalles percées, pans de grille pliés et poutre noire en biais entre des débris rose cendre.'],
      ['steps',1557,647,186,126,'Escalier de secours. Plis de métal ardoise et lignes lumineuses au sol, balustrades massives terminées par des diodes rouges.'],
      ['taxi',275,921,224,116,'Taxi abandonné. Caisse de tôle jaune en vue latérale, habitacle noir aux reflets violets, petite enseigne sans texte sur le toit.'],
      ['spill',597,912,109,91,'Balise renversée. Balise de chantier jaune et noire en travers de deux câbles qui s’enroulent sur le béton.'],
      ['cases',1122,929,163,113,'Malles de tournée. Caisses noires à cornières claires, poignées renforcées et traces de peinture fluo.'],
      ['van',1518,904,219,101,'Fourgon de régie. Carrosserie gris prune, toit bosselé, portière arrière ouverte sur deux câbles rose vif.']
    ],
    ways:[
      ['night',64,[96,161],[71,282],[71,954],[157,1040],[1610,1040],[1740,910],[1740,812]],
      ['verge',68,[71,537],[417,537],[540,590],[748,558],[1054,558],[1212,605],[1434,538],[1740,538]],
      ['stalls',52,[354,161],[354,537]],['power',53,[555,161],[576,321],[576,584]],
      ['ramp',52,[695,301],[748,354],[748,558]],['side',61,[1009,175],[1054,274],[1054,558]],
      ['backstage',53,[1190,86],[1268,215],[1268,586]],['service',60,[1525,193],[1525,538]],
      ['fracture',77,[71,795],[553,795],[794,687],[922,761],[1155,701],[1369,774],[1740,774]],
      ['horn',71,[540,590],[620,696],[922,761],[1212,605]],
      ['lance',60,[748,558],[922,761],[820,910],[820,1040]],['teeth',52,[1054,558],[794,687],[553,795],[453,895],[453,1040]],
      ['bus',53,[1434,538],[1369,774],[1276,877],[1276,1040]]
    ],
    brief:'Un V de néon marque la descente vers le club du Sabbat. Les basses se lisent sur les dalles fracturées à l’arrivée. Une voie de service passe derrière les projecteurs avant de rejoindre les ruines des immeubles et le boulevard des véhicules.'
  }),
  [STALLS]:district(STALLS,{
    course:[[180,245],[332,93],[501,93],[660,252],[812,100],[998,100],[1150,252],[1316,86],[1484,254],[1588,150],[1645,150],[1740,245]],
    rings:[1,3,5,6,8],
    relays:[[1316,86,'Toit des fanions','Pennant roof'],[329,1040,'Départ des barges','Barge landing']],
    blocks:[
      ['gatehouse',245,406,142,171,'Porche des lanternes. Bois laqué rouge et tuiles azur à pans relevés au-dessus d’une file de lampions jaunes.'],
      ['pass',393,402,139,42,'Passage des marchands. Passage barré par trois battants de bois illustrés de disques jaunes. Coulisser les battants derrière les grandes lanternes à l’ouverture.'],
      ['fish',556,433,143,133,'Poissonnerie du soir. Toiture bleu vif, rideau découpé couleur pêche et panier de poissons aux reflets argentés.'],
      ['tea',747,431,132,130,'Maison du thé vert. Grande théière verte peinte sur le pignon, rideaux fanés et théière à anse sur le comptoir.'],
      ['stall',979,440,217,145,'Échoppe du crépuscule. Pignon vermillon en éventail, deux grosses lanternes rondes et brochettes de trois mochis colorés sous un auvent à rayures.'],
      ['tower',1223,430,116,123,'Beffroi du marché. Deux étages de toits turquoise, cloche d’or suspendue à la traverse et longue corde de chanvre.'],
      ['fan',1438,422,146,153,'Échoppe aux éventails. Rideaux mandarine et pourpre, grand éventail à nervures rayonnantes et présentoir titubant.'],
      ['kite',1642,428,117,131,'Porte-cerfs-volants. Losanges d’étoffe tendus sur des baguettes claires, queues multicolores au-dessus du comptoir.'],
      ['drum',298,639,145,130,'Tambour de rue. Cylindre laqué, peau claire à clous noirs, piédestal bleu et deux baguettes croisées.'],
      ['fireworks',1549,647,193,118,'Feux du festival. Bouquet de tubes rouges à bagues dorées et bâtonnets couronnés de fleurs stylisées en papier.'],
      ['boat',203,923,167,122,'Barque du marché. Coque à extrémités relevées, voile roulée à bandes, rame laquée et ballots orange.'],
      ['rice',700,921,128,127,'Sacs de riz. Pyramide de sacs de paille jaune vif, cercles de corde et rubans rouges aux extrémités.'],
      ['ice',1116,915,131,117,'Chariot de glace. Petite roue et caisson indigo, bol géant de glace pilée nappée de sirop fraise.'],
      ['goldfish',1448,939,179,93,'Bassin des poissons rouges. Bassine turquoise cerclée de corde, virgules orange et petite épuisette posée au bord.']
    ],
    ways:[
      ['canal',60,[180,245],[88,337],[88,1040],[1740,1040],[1740,245]],
      ['parade',86,[88,543],[450,543],[660,597],[856,543],[1123,543],[1321,597],[1531,543],[1740,543]],
      ['arcade',51,[393,93],[393,543]],['west',51,[660,252],[660,597]],['tea',47,[812,100],[856,241],[856,543]],
      ['dango',49,[1150,252],[1123,315],[1123,543]],['east',50,[1316,86],[1321,597]],['fans',52,[1588,150],[1541,277],[1541,543]],
      ['wave',83,[88,792],[447,792],[661,704],[821,791],[1004,704],[1255,791],[1740,791]],
      ['fold',57,[450,543],[447,792],[512,857],[512,1040]],['rays',51,[660,597],[821,791],[1123,543]],
      ['central',57,[856,543],[821,791],[830,1040]],['show',56,[1321,597],[1255,791],[1255,1040]],
      ['boat',48,[329,792],[329,1040]],['aquarium',48,[1622,791],[1622,1040]]
    ],
    brief:'Le chemin en dents de scie des enseignes rejoint une rue de parade en éventail. Les brochettes de l’échoppe centrale dominent les croisements de lanternes. La rampe ouest aboutit au départ des barges, puis un chemin de halage dessert le bassin des poissons rouges.'
  }),
  [WRECK]:district(WRECK,{
    course:[[180,245],[288,137],[442,88],[638,145],[740,247],[918,258],[1096,247],[1267,132],[1462,98],[1624,159],[1740,245],[1740,553]],
    rings:[1,3,5,7,9],
    relays:[[442,88,'Rocher des corbeaux','Raven rock'],[1740,553,'Feu de marée','Tide fire']],
    blocks:[
      ['rock',188,387,149,190,'Récif de l’anse. Pointes de basalte inclinées en lames noires, veines grises et remous d’écume en contrebas.'],
      ['mast',377,403,84,151,'Mât brisé. Pieu fendu portant un pan de voile brique, cordages rompus pendant au-dessus des galets.'],
      ['ribs',551,399,188,168,'Membrures de l’épave. Squelette de bois courbé sur le flanc, traverses noircies et couple manquant au milieu de l’arc.'],
      ['ship',922,438,331,148,'Épave de l’anse. Longue coque fendue aux étraves effilées, bordage goudronné, boucliers délavés et mât incliné avec lambeaux de voile.'],
      ['beacon',1198,440,132,142,'Feu des brisants. Haut trépied lié par une corde, brasero en fer et flamme orange dressée dans le vent.'],
      ['lintel',1388,412,105,159,'Seuil des roches. Deux pierres fendues portant un linteau penché, taches de lichen et nœuds de corde suspendus.'],
      ['pass',1512,425,131,42,'Écluse des épaves. Deux pieux goudronnés tiennent une chaîne de fer massive. Une fois ouverte la chaîne retombe le long des poteaux.'],
      ['cairn',1637,395,93,163,'Borne de la rive. Pierres plates superposées, piquet blanchi et fil de laine noué à mi-hauteur.'],
      ['raft',306,621,234,119,'Radeau échoué. Rondins inégaux liés par du chanvre, aviron en diagonale et petit rouleau de cuir.'],
      ['hull',1571,658,213,122,'Proue de l’est. Courbe du bordage rongé par les vagues et tôle martelée en écailles, algues au ras de la quille.'],
      ['oars',254,934,169,96,'Faisceau de rames. Rames claires et noires, deux cordons de chanvre et pelle manquante sur le bois du dessus.'],
      ['stake',641,914,85,125,'Balise de grève. Bois flotté dressé sur un éboulis, deux traverses et chapelet de galets percés.'],
      ['net',1092,921,178,122,'Séchage des filets. Filet brun détendu, deux montants grossiers et série de flotteurs rouge brun.'],
      ['cliff',1419,920,155,117,'Falaise de l’estran. Trois piliers de schiste de hauteurs différentes et ressac oblique sous une saillie rocheuse.']
    ],
    ways:[
      ['shore',58,[180,245],[70,290],[70,925],[185,1040],[1550,1040],[1740,880],[1740,553]],
      ['wash',84,[70,524],[447,512],[694,597],[894,566],[1098,580],[1308,527],[1740,553]],
      ['tide',48,[288,137],[302,516]],['sand',65,[638,145],[699,308],[694,597]],
      ['sea',54,[1096,247],[1110,345],[1110,574]],['slate',50,[1267,132],[1308,527]],
      ['chain',60,[1512,116],[1512,540]],
      ['surf',91,[70,876],[412,790],[695,728],[906,789],[1070,718],[1352,800],[1740,761]],
      ['pebbles',54,[447,512],[483,772],[383,1040]],
      ['rack',45,[694,597],[695,728],[820,910],[820,1040]],
      ['cross',68,[894,566],[906,789],[820,910]],['foam',48,[1098,580],[1070,718]],
      ['keel',60,[1308,527],[1352,800],[1246,906],[1246,1040]],
      ['dock',52,[1550,781],[1550,1040]]
    ],
    brief:'Deux langues de galets suivent l’anse en croissant. Une coque ouverte sert de repère central entre les membrures occidentales et le feu du rivage. Les épaves de l’est resserrent le passage jusqu’à une chaîne que l’on peut contourner par le basalte.'
  }),
  [SNOW]:district(SNOW,{
    course:[[180,245],[346,245],[439,152],[661,152],[747,238],[877,108],[1070,108],[1198,236],[1493,236],[1631,98],[1740,207],[1740,245]],
    rings:[2,4,6,8,9],
    relays:[[439,152,'Jardin du givre','Frost garden'],[1511,781,'Pierre de lune','Moon stone']],
    blocks:[
      ['hedge',233,425,183,156,'Haie givrée. Trois masses taillées en coussins de feuilles bleu sombre sous des plaques de poudreuse.'],
      ['pass',414,408,133,44,'Portillon de bambou. Demi-portes en bambou clair, nouées de liens indigo et coiffées de neige. Rentrer les panneaux à l’ouverture.'],
      ['grove',579,425,158,160,'Bambouseraie. Fûts segmentés vert sauge, fines feuilles bleu nuit et petits monticules de neige.'],
      ['lantern',725,462,68,95,'Lanterne du bassin. Pierre grise, base évasée, chapeau enneigé et lumière ambrée par une ouverture carrée.'],
      ['pond',936,437,259,155,'Bassin des Feuilles bleues. Anneau irrégulier de pierres blanches, eau d’outremer parcourue de reflets lunaires et deux feuilles flottantes.'],
      ['sluice',1189,441,143,146,'Fontaine basculante. Long tube de bambou sur pivot au-dessus d’une auge de pierre, fil d’eau ponctué de glace.'],
      ['porch',1438,432,208,169,'Pavillon du jardin. Claustras de bois noir et panneaux de papier crème sous un toit bleu sombre frangé de neige.'],
      ['plum',1654,414,102,171,'Prunier du mur. Tronc torsadé d’encre, fleurs de corail et barres de neige sur les branches.'],
      ['rocks',285,640,224,112,'Rocaille enneigée. Trois rochers bas à facettes bleues et plateaux blancs sur lit de gravier.'],
      ['bamboo',1530,649,171,126,'Clôture tressée. Lattes de bambou blond, diagonales et ligatures, tiges dépassant la traverse neigeuse.'],
      ['lamp',281,926,86,125,'Lanterne du passage. Haute lampe de jardin en pierre bleue à fût carré, petite flamme et large toit chargé de neige.'],
      ['rake',701,925,169,121,'Potager de pierres. Gravier pâle ratissé en ovales, deux galets givrés et petit râteau de bambou.'],
      ['stump',1151,908,113,116,'Tabouret de jardin. Tronçon de souche aux veines apparentes, plateau de bois et tasse bleu pâle.'],
      ['tree',1446,927,146,136,'Pin d’hiver. Tronc incliné ponctué de branches épaisses en plateaux bleus, poudre blanche déposée à chaque étage.']
    ],
    ways:[
      ['wall',58,[180,245],[90,335],[90,940],[190,1040],[1650,1040],[1740,950],[1740,245]],
      ['snow',69,[90,548],[414,548],[663,593],[828,566],[1097,566],[1307,547],[1740,547]],
      ['hedge',55,[414,177],[414,548]],['ice',49,[747,238],[738,335],[790,394],[790,573]],
      ['run',47,[1070,108],[1097,242],[1097,566]],['lamp',48,[1307,236],[1307,547]],
      ['porch',55,[1631,98],[1580,300],[1580,547]],
      ['garden',63,[90,781],[424,781],[670,731],[820,730],[952,775],[1276,732],[1511,781],[1740,781]],
      ['zigzag',47,[414,548],[502,618],[502,765],[579,841],[579,1040]],
      ['moon',59,[828,566],[737,653],[820,730],[1020,671],[1097,566]],
      ['rake',46,[820,730],[890,817],[890,1040]],['frost',53,[1307,547],[1276,732],[1276,1040]],
      ['bend',46,[1511,781],[1610,880],[1610,1040]]
    ],
    brief:'Un bassin de pierres enneigées tient le centre du jardin. Des plates-bandes de bambou filtrent le passage ouest, le pavillon se rejoint par la sente de l’est. Les pas japonais se séparent au niveau du bassin et mènent au pin et à la rocaille du sud.'
  }),
  [KYOTO]:district(KYOTO,{
    course:[[180,245],[180,176],[528,176],[528,93],[932,93],[932,217],[1309,217],[1309,119],[1740,119],[1740,245],[1740,579],[1740,830]],
    rings:[2,4,6,9,10],
    relays:[[528,93,'Cour des étoffes','Dyers’ yard'],[1449,1040,'Boucle du tram','Tram loop']],
    blocks:[
      ['workshop',215,383,207,216,'Atelier des teinturiers. Étroite maison de bois aux poutres foncées, longues bandes d’indigo à sécher à l’étage et devanture en claies.'],
      ['shop',462,414,135,150,'Boutique de papier. Deux niveaux de cloisons blanches, toit gris, étal de rouleaux de papier noués de rouge et d’ocre.'],
      ['kura',707,426,205,172,'Grenier de plâtre. Pignon blanc, soubassement noir à joints diagonaux, lucarne bardée et double porte aux pentures cuivrées.'],
      ['lanes',1010,439,279,145,'Maisons de la rue Meiji. Deux façades mitoyennes en bois à lattes fines, rideaux safran et bleu nuit sous des toits de tuiles grises décalés.'],
      ['clock',1231,420,100,150,'Horloge publique. Tour élancée en briques d’argile, cadran rond crème à aiguilles noires et flèche de métal bleu.'],
      ['paper',1432,439,158,165,'Imprimerie. Façade bordeaux, fenêtres à croisillons, tableau d’affichage de feuilles sans texte sous le toit.'],
      ['pass',1572,423,110,48,'Barrière de ruelle. Grille à fines lattes sombres entre lanternes de papier carmin. À l’ouverture les lattes coulissent sous les lanternes.'],
      ['store',1670,427,70,153,'Remise en bout de rue. Mur de lattes patiné, courte lucarne à volet et une lanterne rouge à la corniche.'],
      ['bridge',236,649,246,127,'Pont à balustrade. Tablier de bois légèrement arqué à lattes transversales et deux rangs de potelets coiffés de cuivre.'],
      ['rickshaw',1555,651,199,112,'Pousse-pousse. Caisse laquée noire sur grande roue à rayons, capote repliée de toile ocre et deux brancards.'],
      ['box',192,911,84,108,'Boîte du courrier. Fût de métal carmin, chapeau bombé, fente sombre et base de fonte évasée.'],
      ['barrels',535,923,133,116,'Fûts de la brasserie. Tonneaux cerclés de corde sur deux niveaux, étiquettes à motif de feuille de ginkgo.'],
      ['rack',1121,925,151,108,'Étal d’ombrelles. Ombrelles nervurées en papier vermillon et ambre, présentées en quinconce dans une caisse.'],
      ['stop',1574,899,123,98,'Arrêt du tram. Auvent métallique sur deux mâts, petit banc de bois, panneau rond bleu et disque horaire.']
    ],
    ways:[
      ['canal',51,[180,245],[67,245],[67,1040],[1740,1040],[1740,830]],
      ['shops',91,[67,559],[932,559],[1309,579],[1740,579]],
      ['alley',51,[363,176],[363,559]],['courtyard',54,[563,93],[563,559]],
      ['store',50,[843,93],[843,559]],['paper',54,[1322,119],[1322,579]],
      ['passage',52,[1572,119],[1572,579]],
      ['tram',88,[67,767],[510,767],[1309,767],[1740,801]],
      ['dyer',53,[439,559],[439,767],[335,871],[335,1040]],['west',51,[685,559],[685,1040]],
      ['centre',65,[843,559],[843,1040]],['east',53,[1265,577],[1265,1040]],
      ['stop',52,[1449,778],[1449,1040]],['lane',49,[685,695],[843,695],[1265,695]]
    ],
    brief:'Rue commerçante aux devantures profondes, reliées par de longues ruelles au quartier des teinturiers. La rangée de maisons de bois laisse place à une horloge en briques. L’axe du tram longe le canal, traverse le parvis et rejoint le terminus et son pousse-pousse.'
  }),
  [SPIRAL]:district(SPIRAL,{
    course:[[180,245],[396,87],[641,99],[814,226],[998,269],[1186,219],[1335,98],[1513,91],[1677,157],[1740,245],[1740,546]],
    rings:[0,2,4,6,8],
    relays:[[1513,91,'Balcon des fumées','Smoke balcony'],[544,1040,'Boucle des canots','Boathouse loop']],
    blocks:[
      ['jetty',225,429,189,150,'Jetée déformée. Planches vert de gris, pieux de hauteurs inégales et filet de pêche enroulé sur lui-même.'],
      ['smoke',502,413,159,153,'Cheminée du crématorium. Fût de brique violette sur toit sombre, panache de fumée enroulé vers la gauche.'],
      ['pool',743,438,158,144,'Étang à reflets. Bande de rochers lavande, eau vert bouteille et filet de lumière qui s’enfonce en spirale dans l’onde.'],
      ['tower',961,438,179,153,'Phare de Kurouzu. Tour d’ivoire à bandes spiralées lie-de-vin, galerie noire, grande lentille ambre et toiture conique.'],
      ['row',1193,452,169,135,'Maison longue. Charpente brune qui se courbe vers le pignon, volets de bois refermés et faîtière verte.'],
      ['pass',1368,447,126,40,'Portillon du phare. Barreaux de fer sombre s’enroulant autour de disques violets. Les volutes pivotent vers les montants à l’ouverture.'],
      ['stack',1506,430,123,169,'Falaise de coquilles. Empilement de strates d’ardoise et deux grandes coquilles fossiles sur la paroi.'],
      ['post',1655,407,83,115,'Grosse bouée. Cylindre marine à bande d’ocre rouge, corde en colimaçon autour du pied et feu orange.'],
      ['twist',259,633,179,129,'Maison de pêcheur. Murs ocre pâle, pignon tordu, fenêtre en œil-de-bœuf spiralée et tuile mauve qui ondule vers le sol.'],
      ['dinghy',1536,646,186,133,'Canot en cale. Coque sombre inclinée, mât tronqué et cordage épais en spirale sur la proue.'],
      ['shell',327,925,167,128,'Coquille de la grève. Grande conque nacrée à spire vert céladon, côtes fendues et roches d’estran.'],
      ['reel',688,913,141,108,'Treuil du port. Grand tambour à rayons sur bâti rouillé et câble noir formant un nœud de boucle.'],
      ['wharf',1137,926,182,133,'Entrepôt du bassin. Toit ondulé aux bords relevés, fenêtre jaune incurvée et rang de planches gris sale.'],
      ['whirl',1446,907,154,109,'Remous de l’est. Crête écumeuse en spirale au milieu de rochers piqués d’algues noires.']
    ],
    ways:[
      ['sea',63,[180,245],[73,402],[73,881],[209,1040],[1510,1040],[1740,810],[1740,546]],
      ['ring',81,[73,548],[566,548],[798,569],[1245,569],[1360,656],[1231,776],[649,776],[527,681],[692,606],[1110,619],[1165,693],[1001,717],[855,668]],
      ['quay',52,[396,87],[369,216],[369,548]],['fumes',51,[641,99],[621,335],[621,552]],
      ['watch',48,[814,226],[843,331],[843,569]],['lamp',51,[1186,219],[1087,303],[1087,569]],
      ['lock',57,[1335,98],[1368,239],[1368,546],[1740,546]],
      ['buoy',47,[1599,126],[1599,546]],['basin',66,[73,751],[423,751],[527,681]],
      ['pool',62,[369,548],[423,751],[544,872],[544,1040]],
      ['step',58,[843,569],[889,698],[820,830],[820,1040]],
      ['estuary',63,[1368,546],[1360,656],[1475,794],[1740,810]],
      ['dock',51,[1360,656],[1305,861],[1305,1040]],['rope',52,[1567,800],[1567,983]]
    ],
    brief:'Le phare rayé domine une longue rue qui se replie deux fois en colimaçon autour du bassin de Kurouzu. Un détour par les maisons de pêcheurs contourne le portillon de fer. Les pontons déformés, les tourbillons du rivage et la fumée répondent aux enroulements du sol.'
  })
};

// Earth, road, verge, rim, first paint, glass.
const colours={
  [ADAL]:['#506545','#b68d59','#493942','#ffe098','#ab693a','#7ff3d8'],
  [FORD]:['#889452','#c79965','#664431','#ffe09b','#81412f','#9fcd9b'],
  [SCHOOL]:['#92634a','#bb9164','#675549','#fcebd0','#287574','#b8e3cc'],
  [CLUB]:['#120f29','#38223c','#17091f','#c82a66','#a81b52','#ff5187'],
  [STALLS]:['#593261','#a64a48','#371f49','#ffbe55','#d62a39','#ffec76'],
  [WRECK]:['#1a3840','#746555','#201e27','#afc8bf','#7b3932','#ffc67b'],
  [SNOW]:['#cfdeef','#8ea8c3','#52638a','#f7fdff','#31446a','#f8f5db'],
  [KYOTO]:['#846047','#bf986f','#48303a','#edd09b','#8b3732','#ffdb87'],
  [SPIRAL]:['#344853','#776780','#282539','#c4b8ac','#713451','#f6af65']
};
const white='#fbfaf4', deep='#121528', blue='#337a9f', cyan='#60eee3', vermilion='#d63942';
const bark='#60312a', cedar='#a5623c', reed='#e5c073', ash='#657081', iron='#353449', sky='#9bdade';
const sides=[-1,1];
function spiral(c,x,y,rx,ry,col,thick,loops=2.2){
  const pts=[];
  for(let i=0;i<95;i++){
    const scale=1-i/96, theta=i/95*loops*TAU;
    pts.push([x+rx*scale*Math.cos(theta),y+ry*scale*Math.sin(theta)]);
  }
  line(c,pts,col,thick);
}

function painted(c,pts,dashes,col,w){
  c.setLineDash(dashes);
  line(c,pts,col,w);
  c.setLineDash([]);
}

function swept(c,x,y,w,h,tint){
  oval(c,x,y,w,h,tint);
  for(let i=0;i<6;i++)oval(c,x+Math.sin(i*15)*w*.77,y+Math.cos(i*15)*h*.72,w*.46,h*.36,tint);
}

function stream(c,points,width,surface){
  line(c,points,'#304a54',width+20);
  line(c,points,'#dadbaf',width+13);
  line(c,points,surface,width);
  for(let i=0;i<7;i++){
    const d=(i-3)*width/8;
    painted(c,points.map(([x,y])=>[x+d,y]),[16+i*8,43+i*7,4,36],'#d2fff45a',3);
  }
}
function terrain(c,u,base){
  rect(c,0,0,1840,1100,base);
  if(u===CLUB||u===KYOTO||u===STALLS){
    const step=u===KYOTO?75:u===CLUB?120:63;
    for(let i=0;i<1840;i+=step)for(let j=0;j<1100;j+=step){
      rect(c,i+2,j+2,step-4,step-4,(i/step+j/step)%2?'#ffffff0d':'#12091a28');
      line(c,[[i,j+step],[i,j],[i+step,j]],'#ffe5cb24',2);
      if(u===STALLS)oval(c,i+step/2,j+step/2,11,11,null,'#ffc15635',3);
      if(u===CLUB&&(i/step*7+j/step)%4===1)line(c,[[i+3,j+84],[i+55,j+55],[i+47,j+28],[i+90,j+2]],'#bf315857',3);
    }
  }
  if(u===WRECK||u===SPIRAL){
    const sea=u===WRECK?'#74bfb3':'#ccb2d9';
    for(let i=0;i<1040;i++){
      const x=i*659%1831,y=i*193%1103;
      line(c,[[x,y],[x+10,y-4],[x+19,y],[x+36,y-2]],sea+(i%5?'52':'91'),2);
    }
    if(u===SPIRAL){
      for(const [x,y,w] of [[1097,364,71],[240,935,116],[895,680,191],[1603,800,102],[407,177,154]]){
        spiral(c,x,y,w,w*.69,'#b2d8be62',9,3);
      }
    }else{
      line(c,[[0,502],[419,431],[652,562],[1140,573],[1631,384],[1840,401]],'#d6e0d275',95);
      line(c,[[0,502],[419,431],[652,562],[1140,573],[1631,384],[1840,401]],'#3e6361',76);
    }
  }else if(u===SCHOOL){
    for(let x=45;x<1800;x+=210)rect(c,x,0,2,1092,'#443e3666');
    for(let y=36;y<1100;y+=173)rect(c,0,y,1840,2,'#e4be8875');
    rect(c,450,560,846,280,'#6a8454');
    for(let i=0;i<5;i++)rect(c,450+i*170,560,82,280,'#c7da7836');
  }else if(u===ADAL){
    for(let i=0;i<50;i++)swept(c,(i*757)%1801,(i*281)%1053,50+i%122,67,'#273b3380');
    stream(c,[[905,-10],[961,380],[961,532],[715,805],[721,1130]],189,'#439588');
  }else if(u===FORD){
    stream(c,[[800,0],[943,332],[870,646],[924,785],[718,1150]],272,'#558e92');
    for(let i=0;i<44;i++)swept(c,(i*479)%1817,(i*73)%1045,36+i%55,26,'#dde4932f');
  }else if(u===SNOW){
    for(let i=0;i<65;i++)swept(c,(i*437)%1808,(i*172)%1045,63+i%55,32,'#ecfbff84');
    stream(c,[[974,-10],[940,406],[1096,651],[1210,1148]],99,'#526f9d');
  }else if(u===KYOTO){
    stream(c,[[194,-10],[194,1110]],121,'#468887');
  }
  for(let i=0;i<1317;i++){
    const x=(i*629+i*i*23)%1829,y=(i*131+i*i*7)%1087;
    rect(c,x,y,2+i%9,2+i%4,i%3?'#1a0c232a':'#ffe1ac5c');
    if(i%11===1&&(u===ADAL||u===FORD))line(c,[[x-5,y-7],[x,y],[x+3,y-11]],'#def88491',3);
  }
}

function roads(c,u,paths,[,surface,edge,trim]){
  for(const [w,col] of [[10,edge],[4,trim],[0,surface]]){
    for(const p of paths)line(c,p.points,col,p.width+w);
  }
  for(const {points:p,width:w,id} of paths){
    if(u===ADAL){
      painted(c,p,[2,23],'#63453489',w-4);
      painted(c,p,[2,23],'#ffda904f',w-10);
      line(c,p,'#84564085',2);
    }else if(u===FORD){
      if(id==='ford'){
        line(c,p,'#508088',w-3);
        painted(c,p,[38,6],'#334e56',w-12);
        painted(c,p,[34,10],'#b8ab89',w-17);
        painted(c,p,[4,40],'#ffebc579',w-17);
      }else{
        line(c,p,'#8e624466',27);line(c,p,surface,18);
        painted(c,p,[6,21],'#ebd79f65',33);
      }
    }else if(u===SCHOOL){
      painted(c,p,[19,10],'#ffffd57b',3);
      if(id==='course')painted(c,p,[7,25],'#d64835',8);
    }else if(u===CLUB){
      line(c,p,'#5d2453',w-12);line(c,p,'#2e1635',w-18);
      painted(c,p,[44,128,12,16,12,16],'#ff3680ce',5);
    }else if(u===STALLS){
      painted(c,p,[21,5],'#da704c75',w-7);
      painted(c,p,[6,33],'#ffe067ac',7);
    }else if(u===WRECK){
      painted(c,p,[11,6,6,12],'#998f7866',w-6);
      if(id==='keel'||id==='rack'||id==='sea')painted(c,p,[12,3],'#473934',w-3);
    }else if(u===SNOW){
      painted(c,p,[36,7],'#4f5c80',w-9);
      painted(c,p,[33,10],'#adbbd1',w-16);
      painted(c,p,[6,37],'#ffffff80',w-26);
    }else if(u===KYOTO){
      if(id==='tram'){
        painted(c,p,[5,14],'#624333',w-23);
        line(c,p,ink,39);line(c,p,'#bebdc1',36);line(c,p,'#73544a',28);
      }else painted(c,p,[2,24],'#5930337f',w-4);
    }else{
      painted(c,p,[3,22],'#423857b1',w-2);
      painted(c,p,[12,8],'#eceb9d85',3);
    }
  }
}

function plaza(c,u){
  if(u===SCHOOL){
    for(const offset of [0,19]){
      c.strokeStyle='#ffecbe';c.lineWidth=4;
      c.strokeRect(463+offset,578+offset,807-2*offset,244-2*offset);
    }
    for(const [x,y] of [[837,701],[837,604],[837,800]])oval(c,x,y,y===701?77:14,y===701?61:15,null,'#ffecbe',4);
    rect(c,835,582,4,236,'#ffecbe');
    for(const x of [541,1189])rect(c,x,582,3,237,'#ffecbe');
  }
  if(u===CLUB){
    for(let n=0;n<3;n++)line(c,[[737+29*n,553],[903,696-29*n],[1064-29*n,553]],['#ce155c','#fa4e62','#ff9290'][n],6);
    for(let x=637;x<1156;x+=12)rect(c,x,767,5,-11-19*(Math.sin(x*.98)+1),'#f2496577');
  }
  if(u===WRECK){
    for(let i=0;i<8;i++){
      const x=681+i*55;
      const y=610+Math.cos(i*.9)*43;
      line(c,[[x,y-6],[x+13,y+4],[x+20,y-5],[x+39,y+6]],'#eff4dfbd',3);
    }
  }
  if(u===SPIRAL){
    spiral(c,900,676,95,34,cream,3,2.4);
    for(const [x,y] of [[355,749],[1329,708],[828,913]])spiral(c,x,y,28,21,cream,3);
  }
  if(u===STALLS){
    // Paper fan painted on the junction, with the ribs pointing at the stalls.
    at(c,822,799,()=>{
      c.scale(1.42,.84);
      fan(c,0,0,1.04,'#8c2336');
    });
  }
  if(u===ADAL){
    const x=831,y=715;
    poly(c,[[x-88,y-18],[x-44,y-54],[x+44,y-54],[x+88,y-18],
      [x+88,y+18],[x+44,y+54],[x-44,y+54],[x-88,y+18]],'#736043',gold,4);
    for(let i=0;i<8;i++){
      const m=i*Math.PI/4;
      at(c,x+Math.cos(m)*49,y+Math.sin(m)*31,()=>{
        c.rotate(m);
        poly(c,[[-21,0],[0,-9],[22,0],[0,9]],i%2?gold:cream);
      });
    }
  }
}

function ground(c,room,layout){
  drawBiomeGround(c,room,layout);
  const u=room.universe,paint=colours[u];
  c.save();
  c.translate(0,FOOT);c.beginPath();c.rect(0,0,1830,1081);c.clip();c.lineJoin='round';
  terrain(c,u,paint[0]);
  roads(c,u,layout.paths.filter(p=>!p.id.startsWith('outer-')),paint);
  plaza(c,u);
  for(const p of layout.landmarks){
    if(p.id==='pass'||p.id.startsWith('outer-'))continue;
    const x=p.x-p.w/2,y=p.y-p.h/2;
    rect(c,x+12,y+10,p.w,p.h,'#110e23a1');
    floor(c,x,y,p.w,p.h,paint[2]);
    rect(c,x+3,y+3,p.w-6,5,paint[3]+'78');
  }
  c.restore();
}

// Front elevation brushes use a 200-unit plate. Variation in depth is kept
// separate from the footprint so small items can still be found on the map.
function disc(c,x,y,r,tint,edge=ink,weight=3){
  oval(c,x,y,r,r,tint,edge,weight);
}
function wheel(c,x,y,r,col){
  disc(c,x,y,r,'#30202b',ink,4);
  disc(c,x,y,r-4,'#382731',col,6);
  for(let i=0;i<10;i++)at(c,x,y,()=>{
    c.rotate(i*TAU/10);rect(c,-2,0,4,r-7,col);
  });
  disc(c,x,y,r*.2,col);disc(c,x,y,r*.08,ink);
}
function lamp(c,x,y,col,scale=1){
  at(c,x,y,()=>{
    rect(c,-3,-26,6,26,ink);
    oval(c,0,0,18,26,col,ink,3);
    for(let i=-16;i<=17;i+=8)rect(c,-15,i,30,2,ink+'91');
    rect(c,-6,-17,4,27,'#fff7c77d');
    for(const i of [-23,21])floor(c,-10,i,20,4,iron);
    rect(c,-2,25,4,11,gold);
  },scale);
}
function shoji(c,x,y,w,h,tint){
  floor(c,x,y,w,h,ink);
  for(let i=2;i<w-3;i+=10)for(let j=1;j<h-4;j+=12){
    rect(c,x+i,y+j,Math.min(w-2-i,8),Math.min(h-j-2,10),tint);
  }
}
function roof(c,x,y,w,col,snow=false){
  at(c,x,y,()=>{
    poly(c,[[-100,0],[-86,-11],[-64,-39],[64,-39],[86,-11],[100,0],[70,6],[-70,6]],col,ink,4);
    for(let i=-64;i<=64;i+=8){
      line(c,[[i,-36],[i*1.35,-4]],'#fff9cd61',3);
      line(c,[[i+3,-36],[i*1.35+3,-4]],ink+'9f',2);
    }
    rect(c,-70,-41,140,5,snow?white:ink);
    line(c,[[-105,-9],[-91,-2],[-61,2],[61,2],[91,-2],[105,-9]],snow?white:ink,snow?8:5);
    if(snow)poly(c,[[-86,-10],[-64,-39],[64,-39],[81,-16],[55,-22],[27,-14],[4,-23],[-36,-11],[-67,-18]],white,null);
  },w/200);
}
function shop(c,accent,paper,tiles,high=false,snow=false){
  floor(c,-89,high?-147:-106,178,high?142:101,bark);
  if(high){
    shoji(c,-81,-142,162,36,paper);roof(c,0,-147,199,tiles);
    floor(c,-85,-115,170,7,accent);
  }
  shoji(c,-81,-72,162,58,paper);
  for(const x of [-89,-39,33,83])floor(c,x,-86,7,83,cedar);
  floor(c,-29,-73,58,66,ink);
  for(let i=-25;i<=17;i+=11)rect(c,i,-70,8,59,accent);
  rect(c,-90,-8,180,8,cedar);
  roof(c,0,-90,205,tiles,snow);
  for(let i=-31;i<=16;i+=16){
    floor(c,i,-81,14,24,accent);
    rect(c,i+5,-72,5,7,cream);
  }
}
function stones(c,col,shade){
  for(const [x,y,w,h] of [[-53,-14,41,33],[51,-18,45,24],[0,-30,43,65],[-28,-11,28,24],[29,-12,33,31]]){
    poly(c,[[x-w,y],[x-w*.77,y-h*.8],[x-w*.28,y-h],[x+w*.48,y-h*.96],[x+w,y-h*.4],[x+w*.97,y+5],[x-w*.5,y+7]],shade);
    poly(c,[[x-w*.77,y-h*.8],[x-w*.28,y-h],[x+w*.48,y-h*.96],[x+w*.69,y-h*.72],[x-w*.25,y-h*.63]],col,null);
  }
}
function reeds(c,x,y,tint){
  for(let i=-3;i<=3;i++){
    const h=65+Math.cos(i*15)*24;
    line(c,[[x,y],[x+i*11,y-h]],tint,4);
    oval(c,x+i*11,y-h,3,8,reed);
  }
}
function pine(c,snow=false){
  poly(c,[[-25,0],[-8,-53],[-29,-123],[-11,-155],[11,-92],[63,-137],[16,-71],[5,-29],[34,0]],bark,ink,4);
  for(const [x,y,w] of [[-49,-71,50],[55,-111,40],[-24,-150,54],[19,-176,41]]){
    swept(c,x,y,w,19,'#193533');
    swept(c,x,y-7,w*.93,13,snow?'#31556e':'#587542');
    swept(c,x,y-15,w*.8,8,snow?white:'#90a557');
  }
}
function ember(c,x,y){
  at(c,x,y,()=>{
    glow(c,0,-40,78,'#ff842f98');
    poly(c,[[-29,3],[-38,-36],[-22,-21],[-15,-57],[9,-90],[8,-58],[24,-39],[34,-51],[32,-14],[17,5]],'#ef5426');
    poly(c,[[-15,-1],[-13,-30],[3,-55],[7,-29],[20,-17],[11,-1]],gold,null);
    oval(c,0,-7,11,18,cream);
  });
}
function adal(c,id){
  const sand='#d2a351', shade='#82533a', moss='#769443';
  function lip(x,y,w){
    floor(c,x,y,w,12,sand);rect(c,x,y,w,3,cream);
    for(let i=0;i<w-9;i+=12)poly(c,[[x+i+1,y+4],[x+i+10,y+4],[x+i+5,y+10]],shade,null);
  }
  function leaves(x,y,n){
    for(let i=0;i<n;i++){
      const len=i*13%31;
      rect(c,x+6*i,y,6,len,'#4c733e');oval(c,x+6*i,y+len,4,6,moss);
    }
  }
  if(id==='bridge'||id==='mine'){
    const mine=id==='mine';
    stone(c,-96,-113,192,103,shade,sand);
    for(const x of mine?[0]:[-62,0,62]){
      const r=mine?53:22,h=mine?53:45;
      for(const [d,tint] of [[8,ink],[5,cream],[1,ink],[-3,mine?deep:'#246661']]){
        disc(c,x,-h,r+d,tint,tint,1);
        rect(c,x-r-d,-h,(r+d)*2,h-7,tint);
      }
      if(!mine)for(let y=-35;y<-8;y+=11)rect(c,x-12+(y%3)*3,y,23,3,cyan);
    }
    lip(-102,-119,204);
    for(const x of [-92,-46,0,46,92]){
      stone(c,x-9,-145,18,24,shade,sand);
      floor(c,x-10,-149,21,5,cream);
      if(!mine&&x!==92)rect(c,x+10,-134,27,5,shade);
    }
    if(mine){
      for(const d of sides){
        line(c,[[d*41,0],[d*21,-47]],ash,7);
        floor(c,d*62-5,-119,10,114,bark);
        line(c,[[d*62,-64],[d*24,-114]],cedar,9);
      }
      floor(c,-76,-118,152,8,cedar);
    }
    leaves(-81,-109,6);leaves(41,-111,6);leaves(-35,-115,4);
  }else if(id==='plaza'||id==='seat'){
    for(let i=0;i<4;i++){
      stone(c,-94+10*i,-34-i*25,188-20*i,25,shade,sand);
      lip(-97+10*i,-39-i*25,194-20*i);
    }
    if(id==='plaza')line(c,[[-45,-104],[0,-78],[45,-104]],cream,7);
    leaves(-79,-34,5);leaves(33,-59,7);
  }else if(id==='well'){
    stone(c,-84,-68,168,59,shade,sand);
    oval(c,0,-66,86,42,sand,ink,4);
    oval(c,0,-66,60,27,'#0c3942',cream,4);oval(c,0,-60,48,18,'#319597',cyan);
    for(const x of [-26,21])floor(c,x,-75,6,75,reed);
    for(let i=-66;i<0;i+=16)floor(c,-24,i,50,5,reed);leaves(53,-39,6);
  }else if(id==='cage'){
    floor(c,-94,-29,188,28,deep);
    for(const d of sides){
      floor(c,d*74-6,-135,12,126,bark);
      line(c,[[d*74,-74],[d*20,-131]],cedar,8);
      rect(c,d*27,-122,5,113,ash);
    }
    floor(c,-88,-138,176,12,cedar);wheel(c,0,-111,32,gold);
  }else{
    const low=['brazier','marker','drum'].includes(id);
    stone(c,-70,low?-83:-139,140,low?70:126,shade,sand);
    lip(-91,-19,182);lip(-87,low?-93:-149,174);
    if(id==='cairn'||id==='idol'||id==='marker'){
      const y=low?-102:-160;
      for(const [r,tint] of [[52,ink],[43,gold],[34,shade],[19,id==='cairn'?deep:cyan]])
        poly(c,[[0,y-r],[r,y],[0,y+r],[-r,y]],tint,null);
      if(id==='cairn')line(c,[[0,y+35],[28,y+63],[16,y+91],[40,y+110]],gold,12);
    }else if(id==='brazier'){
      poly(c,[[-70,-123],[70,-123],[32,-82],[-32,-82]],cedar);
      ember(c,0,-119);
    }else if(id==='arch'){
      poly(c,[[-81,-147],[-74,-177],[-32,-203],[40,-216],[21,-184],[10,-145]],sand);
      line(c,[[11,-135],[-16,-60],[2,-64],[-17,-19]],ink,6);
    }else if(id==='drum')line(c,[[-20,-92],[6,-49],[-4,-52],[7,-7]],ink,8);
    leaves(24,low?-91:-148,8);
  }
}

function skiff(c,col,canvas){
  poly(c,[[-100,-70],[-56,-51],[68,-57],[100,-79],[81,-19],[56,-5],[-66,-5]],col,ink,5);
  for(let i=0;i<3;i++)line(c,[[-92+i*6,-57+i*13],[-34,-42+i*13],[48,-43+i*13],[91-i*6,-65+i*15]],bark,4);
  for(let i=-66;i<81;i+=27)rect(c,i,-39,4,4,cream);
  if(canvas){
    floor(c,-56,-115,16,67,bark);
    for(let i=0;i<6;i++)floor(c,-62+21*i,-104,22,32,i%2?white:vermilion);
    floor(c,-68,-72,139,8,bark);
  }else for(let i=-59;i<=59;i+=29)floor(c,i,-72,12,24,cedar);
  line(c,[[-86,-11],[78,-104]],cream,5);line(c,[[-87,-9],[-58,-26]],reed,13);
}
function baskets(c,x,y,scale){
  at(c,x,y,()=>{
    poly(c,[[-56,-72],[56,-72],[38,0],[-38,0]],reed);
    for(let i=-64;i<0;i+=8)rect(c,-39+i/5,i,78-i*.4,3,cedar);
    for(let i=-42;i<45;i+=14)line(c,[[i,-73],[i*.73,-1]],bark,3);
    oval(c,0,-72,57,15,bark,ink,3);oval(c,0,-71,48,10,cedar,reed,3);
  },scale);
}
function ford(c,id){
  switch(id){
    case 'cedar':case 'pine':
      pine(c);if(id==='cedar')for(let i=-37;i<-24;i+=4)rect(c,-21,i,40,2,reed);
      break;
    case 'ferry':case 'boat':
      skiff(c,cedar,id==='boat');break;
    case 'stable':case 'mill':case 'inn':case 'shed':
      shop(c,id==='inn'?'#406968':bark,cream,'#aa8041');
      for(let x=-83;x<=79;x+=7)rect(c,x,-94,4,10+(x*x%17),reed);
      if(id==='mill'){
        wheel(c,-12,-72,62,cedar);
        for(let i=0;i<12;i++)at(c,-12,-72,()=>{
          c.rotate(i*TAU/12);
          floor(c,-10,52,20,11,reed);
        });
      }else if(id==='stable'){
        for(const x of [-77,9]){
          floor(c,x,-76,67,70,deep);floor(c,x-5,-27,76,20,cedar);
          for(let i=0;i<65;i+=4)rect(c,x+i,-24-i%13,3,10+i%13,reed);
        }
      }else if(id==='inn')lamp(c,56,-47,vermilion);
      else{
        baskets(c,-33,-2,.81);baskets(c,42,-5,.68);
      }
      break;
    case 'reeds':case 'stones':case 'boulder':
      oval(c,0,-17,109,20,blue,sky,4);
      if(id!=='reeds')stones(c,'#abb6a2','#495867');
      for(const d of sides)reeds(c,d*59,-9,'#7f9647');
      if(id==='reeds')reeds(c,0,-22,'#adc25a');
      break;
    case 'cart':
      floor(c,-83,-60,166,18,bark);
      baskets(c,-24,-48,.91);
      baskets(c,43,-51,.69);
      wheel(c,-62,-27,29,cedar);wheel(c,62,-27,29,cedar);
      break;
    case 'basket':case 'rice':
      baskets(c,2,-52,.98);baskets(c,-49,-9,.85);baskets(c,41,-5,.84);
      if(id==='rice')for(const x of [-49,41])rect(c,x-4,-67,8,58,vermilion);
      break;
    case 'sign':
      floor(c,-11,-147,22,144,bark);
      for(const d of sides)at(c,0,d<0?-115:-77,()=>{
        c.scale(d,1);
        poly(c,[[-75,-15],[49,-15],[98,0],[49,16],[-75,16]],cedar);
        rect(c,-58,-4,102,7,reed);
      });
      at(c,0,0,()=>stones(c,'#b49a7e',ash),.47);
      break;
  }
}

function diamondMesh(c,x,y,w,h,tint){
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  for(let i=-h;i<w+h;i+=23)for(const d of sides)line(c,[[x+i,y],[x+i+d*h,y+h]],tint,2);
  c.restore();
}
function clock(c,x,y,r){
  disc(c,x,y,r,cream,ink,5);
  for(let i=0;i<12;i++)at(c,x,y,()=>{
    c.rotate(TAU*i/12);rect(c,-1,-r+3,3,5,ink);
  });
  line(c,[[x-r*.5,y+r*.3],[x,y],[x+r*.17,y-r*.61]],ink,4);
}
function school(c,id){
  const paint='#367874', facade='#cbbb88';
  if(id==='school'||id==='gym'){
    if(id==='gym')oval(c,0,-108,97,46,'#9b6152',ink,4);
    floor(c,-94,-113,188,109,facade);
    for(let i=-88;i<90;i+=18)for(const y of [-96,-58]){
      floor(c,i,y,13,28,paint);rect(c,i+2,y,9,10,'#b9dcc3');rect(c,i,y+15,13,2,ink);
    }
    floor(c,-98,-123,196,10,paint);floor(c,-93,-15,186,10,ash);
    if(id==='school'){
      floor(c,-29,-138,58,124,'#e1cf9d');floor(c,-33,-146,66,8,paint);
      at(c,0,-103,()=>{c.scale(.67,1);clock(c,0,0,25);});
      shoji(c,-20,-65,40,60,paint);
      floor(c,-39,-72,78,10,paint);
      line(c,[[-70,-60],[-57,-26],[-47,-20],[-55,-9]],bark,2);
    }
  }else if(id==='loud'){
    floor(c,-7,-142,14,140,ash);
    for(const d of sides){
      poly(c,[[0,-118],[91*d,-150],[91*d,-64],[0,-80]],'#aaa697');
      oval(c,88*d,-108,16,42,iron,white,3);
    }
    floor(c,-29,-78,58,49,paint);disc(c,14,-63,6,vermilion);
  }else if(id==='sector'||id==='post'){
    floor(c,-10,-134,20,128,ash);
    if(id==='sector'){
      floor(c,-80,-145,160,119,paint);
      poly(c,[[-58,-90],[-48,-131],[4,-115],[35,-119],[67,-77],[26,-45],[-19,-59],[-40,-51]],'#b1ac64');
      for(let x=-61;x<80;x+=24)rect(c,x,-138,2,104,cream);
      for(let y=-115;y<-30;y+=24)rect(c,-77,y,152,2,cream);
      floor(c,12,-90,22,21,vermilion);
    }else floor(c,-49,-120,98,74,paint);
    floor(c,-26,-151,52,8,iron);disc(c,0,-164,13,vermilion);
  }else if(id==='bleachers'||id==='bench'){
    for(const x of [-78,69])floor(c,x,-94,9,88,paint);
    for(let n=0;n<4;n++){
      const y=-15-n*23;
      floor(c,-95,y,190,17,n%2?reed:cedar);rect(c,-93,y,187,5,'#ffecb388');
    }
    if(id==='bench'){
      floor(c,54,-58,11,40,vermilion);floor(c,-57,-48,42,26,paint);
    }
  }else if(id==='kits'){
    for(const [x,y] of [[-45,-61],[-90,-4],[2,-4]]){
      floor(c,x,y-54,89,53,'#646342');
      rect(c,x,y-41,89,8,iron);
      for(const dx of [9,70])floor(c,x+dx,y-46,8,16,ash);
      poly(c,[[x+45,y-39],[x+56,y-28],[x+45,y-17],[x+34,y-28]],'#ef9345');
    }
  }else if(id==='tires'){
    for(const [i,t] of [gold,blue,vermilion].entries()){
      oval(c,-66+66*i,-38,28,51,null,ink,16);
      oval(c,-66+66*i,-38,28,51,null,t,10);
    }
    floor(c,-102,-38,204,36,facade);
  }else{
    const t=id==='nets'?white:paint;
    for(const x of [-94,87])floor(c,x,-128,8,125,t);
    floor(c,-100,-129,200,9,t);
    if(id==='rack'){
      for(let i=-72;i<80;i+=28)oval(c,i,-33,12,31,null,ash,7);
      floor(c,-98,-122,196,33,paint);
      for(let i=-95;i<96;i+=8)rect(c,i,-120,3,27,'#ffffff50');
    }else{
      diamondMesh(c,-89,-118,177,106,id==='nets'?white:'#9cddc6');
      if(id!=='nets'){
        stone(c,-98,-31,196,25,iron,ash);
        floor(c,-34,-96,68,42,gold);
        for(const x of [-21,0,21])line(c,[[x-9,-55],[x+9,-96]],ink,10);
      }
    }
  }
}

function club(c,id){
  const neon='#ff3686', plum='#643251', scarlet='#ff533f';
  if(id==='club'){
    floor(c,-99,-151,198,150,deep);
    for(let i=0;i<5;i++){
      const x=89-i*14;
      const shape=[[-x,-6],[-x,-91+i*6],[0,-142+i*14],[x,-91+i*6],[x,-6]];
      line(c,shape,['#602158',neon,'#ad195d',scarlet,'#ff8366'][i],9);
      line(c,shape,'#ffd3ce',2);
    }
    for(const d of sides){
      poly(c,[[98*d,-141],[59*d,-121],[51*d,-86],[88*d,-111]],plum);
      poly(c,[[27*d,-3],[27*d,-58],[7*d,-48],[7*d,-10]],iron);
      rect(c,14*d,-42,2,23,scarlet);
    }
    for(let i=0;i<4;i++)floor(c,-27-5*i,-16+4*i,54+10*i,3,plum);
  }else if(id==='shell'||id==='tower'){
    floor(c,-85,-171,170,165,iron);
    for(let j=0;j<4;j++)for(let i=0;i<5;i++){
      const t=(i+3*j)%4===1?(id==='shell'?cyan:neon):deep;
      floor(c,-76+i*32,-150+j*38,22,28,t);
    }
    for(let i=0;i<5;i++){
      rect(c,-83+i*32,-164-i*9,8,50,iron);
      line(c,[[-70+i*31,-161],[-76+i*32,-177-i*12]],ink,4);
    }
    poly(c,[[-86,-161],[-9,-161],[-37,-128],[-31,-112],[-85,-64]],deep,plum,5);
    floor(c,64,-184,14,174,ash);
  }else if(id==='sub'){
    floor(c,-71,-153,142,148,iron);
    for(const y of [-111,-41]){
      for(const [w,color] of [[43,ink],[38,neon],[34,deep],[26,plum],[13,ink],[6,scarlet]])oval(c,0,y,w,w*.77,color);
    }
    for(const x of [-66,58])for(const y of [-147,-17])rect(c,x,y,8,8,ash);
  }else if(id==='desk'){
    floor(c,-100,-129,200,125,deep);
    for(let i=-85;i<92;i+=16){
      rect(c,i,-120,9,42,plum);rect(c,i,-82,9,-(i*i%28+9),cyan);
    }
    for(const x of [-53,53]){
      disc(c,x,-43,37,iron,neon,3);disc(c,x,-43,21,plum);disc(c,x,-43,7,neon);
      line(c,[[x+22,-69],[x+10,-46]],cream,4);
    }
  }else if(id==='truss'){
    for(const x of [-61,56])floor(c,x,-180,8,169,ash);
    for(let j=0;j<3;j++){
      const y=-147+j*54;
      line(c,[[-59,y-28],[59,y+28],[59,y-28],[-59,y+28]],ash,6);
      disc(c,j%2?34:-34,y,28,iron);
      disc(c,j%2?34:-34,y,17,j===1?neon:scarlet);
    }
  }else if(id==='booth'){
    floor(c,-80,-137,160,132,iron);shoji(c,-68,-106,136,68,'#6a4477');
    floor(c,-95,-147,190,20,plum);rect(c,-91,-139,182,7,neon);
    floor(c,-87,-46,174,13,plum);floor(c,33,-70,24,24,gold);floor(c,24,-75,43,9,gold);
  }else if(id==='rubble'){
    stones(c,ash,iron);diamondMesh(c,-38,-98,110,37,plum);
    line(c,[[-88,-19],[83,-85]],deep,17);line(c,[[-88,-16],[83,-83]],neon,3);
  }else if(id==='spill'){
    spiral(c,-10,-44,80,40,ink,7);
    at(c,0,-18,()=>{
      c.rotate(1.05);floor(c,-17,-100,34,105,gold);
      for(let y=-95;y<0;y+=31)rect(c,-16,y,33,12,ink);
    });
  }else if(id==='steps'){
    for(let y=-119;y<-7;y+=18){
      floor(c,-83,y,166,16,iron);rect(c,-81,y,162,5,neon);
    }
    for(const x of [-96,83])floor(c,x,-144,14,138,ash);
  }else if(id==='cases'){
    for(const [x,y] of [[-80,-63],[-99,-4],[0,-4]]){
      floor(c,x,y-54,96,54,iron,ash);rect(c,x,y-45,96,3,neon);
      floor(c,x+25,y-31,46,9,ash);rect(c,x+30,y-29,36,6,deep);
    }
  }else{
    const taxi=id==='taxi',col=taxi?gold:'#926274';
    floor(c,-95,-77,190,54,col);
    poly(c,[[-81,-77],[-73,taxi?-106:-126],[43,taxi?-106:-126],[73,-77]],col);
    floor(c,-66,-101,60,22,plum);floor(c,2,-101,42,22,deep);
    for(const x of [-64,54]){disc(c,x,-23,18,deep);disc(c,x,-23,9,ash);}
    if(taxi)floor(c,-34,-117,29,9,gold);
    else {floor(c,-97,-119,36,92,deep);spiral(c,-68,-27,38,21,neon,3);}
    rect(c,82,-66,12,15,cream);
  }
}

function fan(c,x,y,r,tint){
  at(c,x,y,()=>{
    for(let i=-4;i<=4;i++)at(c,0,0,()=>{
      c.rotate(i*.27);
      poly(c,[[0,0],[-13,-86],[13,-86]],i%2?tint:cream,bark,2);
      rect(c,-13,-86,26,10,i%2?gold:vermilion);
    });
    disc(c,0,0,8,gold);
  },r);
}
function stalls(c,id){
  if(id==='boat'||id==='rice')ford(c,id);
  else if(id==='gatehouse'||id==='tower'){
    for(const x of [-70,59])floor(c,x,-137,13,132,vermilion);
    roof(c,0,-111,209,blue);
    if(id==='tower'){
      floor(c,-63,-163,126,37,vermilion);
      roof(c,0,-161,173,blue);
      oval(c,0,-81,48,29,gold,ink,4);
      floor(c,-45,-84,90,44,gold);floor(c,-55,-46,110,11,reed);
      rect(c,-5,-35,11,34,cream);
    }else for(const x of [-43,0,43])lamp(c,x,-71,gold);
  }else if(id==='goldfish'){
    oval(c,0,-45,96,44,bark,ink,4);
    oval(c,0,-67,96,43,'#2fb7d2',reed,6);
    for(const x of [-48,0,47]){
      oval(c,x,-62+x*.3,14,9,vermilion);
      poly(c,[[x-11,-64+x*.3],[x-24,-77+x*.3],[x-23,-50+x*.3]],gold);
    }
    disc(c,21,-90,26,'#d7f0ff66',cream);
    line(c,[[36,-66],[89,-18]],gold,7);
  }else if(id==='drum'){
    for(const x of [-42,28])floor(c,x,-54,16,50,blue);
    oval(c,0,-93,86,63,vermilion,ink,4);
    oval(c,0,-100,75,53,cream,ink,4);
    for(let i=0;i<17;i++)disc(c,66*Math.cos(i*TAU/17),-100+44*Math.sin(i*TAU/17),4,ink);
    for(const d of sides)line(c,[[-49*d,-126],[53*d,-34]],cedar,8);
  }else if(id==='fireworks'){
    for(let i=-2;i<=2;i++)at(c,i*27,-10,()=>{
      c.rotate(.19*i);floor(c,-16,-96,32,96,vermilion);rect(c,-16,-85,32,9,gold);
      for(let j=0;j<7;j++)disc(c,19*Math.cos(j*TAU/7),-124+17*Math.sin(j*TAU/7),9,i%2?gold:'#e67da2');
      disc(c,0,-124,12,cream);
    });
  }else if(id==='ice'){
    floor(c,-86,-77,172,54,blue);
    wheel(c,-48,-26,21,reed);wheel(c,48,-26,21,reed);
    poly(c,[[-41,-76],[-69,-119],[69,-119],[41,-76]],cyan);
    swept(c,0,-124,44,31,white);swept(c,0,-141,42,21,'#fd6a7e');
  }else{
    const paint=id==='tea'?'#719842':id==='kite'?'#874390':vermilion;
    shop(c,paint,gold,id==='stall'?vermilion:blue);
    floor(c,-95,-38,190,35,paint);floor(c,-99,-44,198,9,reed);
    if(id==='stall'){
      for(const d of sides)lamp(c,81*d,-74,gold,1.3);
      for(let i=-1;i<=1;i++)at(c,i*32,-44,()=>{
        c.rotate(i*.16);rect(c,-2,-90,4,91,bark);
        for(let j=0;j<3;j++)disc(c,0,-18-24*j,13,['#96c257',cream,'#f57f95'][j]);
      });
      fan(c,0,-128,.65,vermilion);
    }else if(id==='kite'){
      for(const x of [-59,0,59]){
        line(c,[[x,-95],[x+14,-79],[x-12,-48]],gold,4);
        poly(c,[[x,-158],[x+32,-126],[x,-88],[x-32,-126]],x===0?cyan:gold);
        rect(c,x-1,-150,3,54,vermilion);
      }
    }else if(id==='fish'){
      baskets(c,0,-37,1.2);
      for(const x of [-39,4,35]){oval(c,x,-110,22,13,sky,ink,3);disc(c,x+8,-112,4,ink);}
    }else if(id==='fan')fan(c,0,-46,1.23,'#d0417e');
    else{
      disc(c,0,-84,45,null,reed,10);
      poly(c,[[-43,-67],[-82,-87],[-61,-55],[-23,-44]],paint);
      oval(c,0,-72,48,31,paint,ink,3);
      floor(c,-31,-101,62,7,reed);
      disc(c,0,-110,8,gold);
      oval(c,0,-117,12,8,paint);
    }
  }
}

function wreck(c,id){
  if(id==='ship'||id==='hull'){
    if(id==='ship'){
      line(c,[[0,-46],[-20,-164]],ink,12);
      line(c,[[-88,-63],[-18,-151],[60,-63]],reed,2);
      line(c,[[-55,-132],[52,-150]],cedar,6);
      for(let i=0;i<6;i++)poly(c,[[-46+i*16,-131-i*2.7],[-31+i*16,-134-i*2.7],[-12+i*16,-86-i*9],[-27+i*16,-79-i*7]],i%2?'#b9b499':'#86403a');
    }
    poly(c,[[-99,-112],[-76,-72],[-19,-68],[0,-49],[3,-68],[68,-71],[98,-107],[84,-40],[54,-7],[-68,-7],[-88,-51]],'#744a38',ink,4);
    for(let y=-44;y<-13;y+=9)line(c,[[-78,y-11],[-54,y],[56,y],[73,y-10]],'#302334',4);
    if(id==='ship')for(let x=-66;x<=67;x+=26){
      oval(c,x,-55,13,20,x%4?ash:'#874637',deep,3);
      oval(c,x,-55,4,6,reed,ink,2);
    }else for(let i=0;i<4;i++)line(c,[[i*18-21,-52],[i*18-29,-27],[i*18-2,-4]],'#788541',7);
  }else if(id==='ribs'){
    for(let i=0;i<7;i++){
      if(i===2)continue;
      const x=-73+i*25;
      line(c,[[x-20,-98],[x,-110],[x+17,-62],[x+11,-18],[x-22,-10]],ink,14);
      line(c,[[x-20,-98],[x,-110],[x+17,-62],[x+11,-18],[x-22,-10]],cedar,8);
    }
    floor(c,-96,-77,192,11,bark);
  }else if(id==='beacon'){
    for(let i=-1;i<=1;i++)line(c,[[i*63,0],[-i*13,-100]],bark,17);
    ember(c,0,-97);
    poly(c,[[-65,-109],[65,-109],[31,-69],[-31,-69]],iron);
    rect(c,-54,-99,108,5,gold);
  }else if(id==='raft'||id==='oars'){
    for(let i=-4;i<5;i++)at(c,0,-62,()=>{
      c.rotate(id==='raft'?-.27:.34);
      floor(c,-84,i*12-5,168,10,i%2?bark:cedar);
      if(id==='oars'&&i%2===0)oval(c,61,i*12,32,7,reed,ink);
    });
    for(const x of [-47,47])rect(c,x,-124,6,120,reed);
  }else if(id==='net'){
    for(const x of [-80,68])floor(c,x,-126,14,125,bark);
    diamondMesh(c,-73,-93,141,74,reed);
    for(let i=-4;i<5;i++)disc(c,i*17,-80-i*i,8,'#973f3c');
  }else if(id==='mast'||id==='stake'){
    poly(c,[[-31,0],[-17,-89],[-36,-181],[-7,-155],[17,-170],[30,0]],bark);
    if(id==='mast')poly(c,[[-12,-147],[79,-121],[47,-85],[50,-104],[-7,-110]],'#b24c42');
    for(let j=0;j<3;j++)line(c,[[-63,-91-j*11],[64,-105-j*11]],reed,6);
    at(c,0,0,()=>stones(c,ash,iron),.65);
  }else{
    if(id==='lintel'){
      for(const x of [-74,43])stone(c,x,-125,39,120,iron,ash);
      line(c,[[-94,-122],[97,-150]],iron,34);line(c,[[-92,-128],[90,-154]],ash,10);
      for(const x of [-63,42])line(c,[[x,-143],[x-11,-79]],reed,5);
    }else if(id==='cairn'){
      floor(c,-7,-158,14,153,'#b39874');
      for(let i=0;i<5;i++)oval(c,0,-18-i*26,86-i*16,18,i%2?ash:iron,ink);
      rect(c,-27,-145,67,7,'#ad4236');
    }else{
      for(let i=-2;i<=2;i++){
        const x=i*31,y=-165+i*i*19;
        poly(c,[[x-27,-17],[x-6,y],[x+31,y+38],[x+21,-8]],iron);
        poly(c,[[x-27,-17],[x-6,y],[x+10,y+19]],ash);
      }
      oval(c,0,-14,103,10,'#cee3de');oval(c,10,-10,79,6,'#608c8a');
    }
  }
}

function snow(c,id){
  const indigo='#2b4570',ice='#a6c1df',sage='#8aab91',pink='#fb456f';
  if(id==='tree')pine(c,true);
  else if(id==='porch')shop(c,indigo,cream,indigo,false,true);
  else if(id==='grove'||id==='bamboo'){
    const grove=id==='grove';
    for(let i=-4;i<=4;i++)at(c,i*20,-8,()=>{
      const h=grove?150+Math.sin(i*12)*29:104+8*Math.cos(i*3);
      c.rotate(grove?i*.046:0);
      floor(c,-7,-h,14,h,grove?sage:reed);
      rect(c,-5,-h,4,h,cream);
      for(let y=-20;y>-h;y-=30)rect(c,-9,y,18,4,indigo);
      if(grove)for(const d of sides)poly(c,[[0,-h+26],[11*d,-h-3],[54*d,-h-13],[21*d,-h+11]],indigo);
    });
    if(!grove){
      for(const s of sides)line(c,[[-85*s,-90],[85*s,-12]],bark,5);
      floor(c,-96,-85,192,14,cedar);
      for(let x=-80;x<=80;x+=20)rect(c,x-4,-86,8,18,indigo);
    }
    swept(c,0,grove?-9:-87,81,8,white);
  }else if(id==='pond'){
    oval(c,0,-59,98,57,indigo,ink,4);
    for(let i=0;i<20;i++){
      const a=i/20*TAU,x=92*Math.cos(a),y=-60+52*Math.sin(a);
      oval(c,x,y,18,14,ice,indigo);
      oval(c,x-2,y-5,16,10,white);
    }
    oval(c,13,-70,24,19,cream);glow(c,13,-70,54,'#fefbdc80');
    for(let i=0;i<12;i++)rect(c,-24+Math.sin(i*17)*13,-87+i*5,54+23*Math.sin(i),3,i%3?indigo:sky);
    for(const s of sides)oval(c,s*47,-52+s*10,8,3,pink);
  }else if(id==='lamp'||id==='lantern'){
    const y=id==='lamp'?-111:-90;
    stone(c,-77,-27,154,25,indigo,ice);stone(c,-25,y,50,-y-21,ash,ice);
    stone(c,-65,y,130,65,indigo,ice);
    floor(c,-32,y+13,64,40,gold);glow(c,0,y+32,77,'#ffc55499');
    for(const x of [-19,13])rect(c,x,y+12,6,43,ink);
    roof(c,0,y,200,indigo,true);disc(c,0,y-51,18,ice);
  }else if(id==='plum'){
    for(const s of sides){
      const pts=[[0,-5],[-8,-43],[24*s,-69],[73*s,-85],[85*s,-117]];
      line(c,pts,ink,15);line(c,pts.slice(2),white,4);
      line(c,[[s*24,-69],[s*38,-127],[s*15,-160]],ink,8);
      for(let i=0;i<27;i++)disc(c,s*(46+Math.sin(i*2)*44),-115+Math.cos(i*17)*43,6,i%4?pink:white,bark,1);
    }
    swept(c,0,-7,57,10,white);
  }else if(id==='sluice'){
    stone(c,-86,-36,172,33,ash,ice);oval(c,0,-34,86,17,ice,indigo);oval(c,1,-33,64,11,blue);
    floor(c,-30,-124,15,104,sage);line(c,[[56,-72],[56,-29]],sky,5);
    at(c,-22,-96,()=>{c.rotate(.36);floor(c,-68,-11,159,22,sage);rect(c,-67,-9,156,6,cream);disc(c,0,0,7,bark)});
  }else if(id==='stump'){
    floor(c,-73,-59,146,52,bark);
    for(let x=-68;x<70;x+=16)rect(c,x,-58,7,48,cedar);
    oval(c,0,-59,74,21,reed,bark);spiral(c,0,-59,63,18,bark,2);
    floor(c,1,-92,40,36,ice);oval(c,21,-92,20,7,sage,white);
  }else{
    if(id==='rake'){
      for(let r=98;r>10;r-=11)oval(c,0,-46,r,r*.49,white,ice);
      line(c,[[-58,-19],[83,-85]],cedar,6);
      for(let i=0;i<5;i++)rect(c,-70+i*6,-35,4,26,bark);
    }
    for(let i=-1;i<=1;i++){
      const y=i===0?-90:-66;
      swept(c,i*54,y/2,36,-y/2,id==='hedge'?indigo:ash);
      swept(c,i*54,y*.9,36,17,white);
    }
  }
}

function kyoto(c,id){
  const brick='#a2432c', navy='#2b3c58';
  if(id==='lanes'){
    c.scale(.49,1);
    at(c,-102,0,()=>shop(c,gold,cream,ash,true));
    at(c,96,0,()=>shop(c,navy,reed,iron));
  }else if(id==='workshop'||id==='shop'||id==='paper'){
    shop(c,id==='paper'?vermilion:navy,cream,ash,id!=='paper');
    if(id==='workshop')for(let x=-75;x<75;x+=26){
      floor(c,x,-143,21,85,navy);rect(c,x+3,-75,15,4,white);
    }else if(id==='shop')for(let x=-80;x<0;x+=16){
      floor(c,x,-40,15,39,cream);rect(c,x,-24,14,6,x%32?vermilion:gold);
    }else for(let i=0;i<4;i++)floor(c,33+i%2*22,-56+Math.floor(i/2)*26,21,24,cream);
  }else if(id==='kura'){
    poly(c,[[-88,-5],[-88,-115],[0,-167],[88,-115],[88,-5]],white,ink,4);
    line(c,[[-101,-106],[0,-169],[101,-106]],navy,12);
    floor(c,-88,-42,176,37,iron);diamondMesh(c,-87,-41,174,36,ash);
    shoji(c,-28,-130,56,28,ash);
    for(const x of [-48,0]){
      floor(c,x,-87,48,85,bark);
      for(const y of [-76,-24])rect(c,x+3,y,42,7,cedar);
    }
  }else if(id==='clock'){
    floor(c,-64,-165,128,161,brick);
    for(let j=0;j<12;j++)for(let i=0;i<4;i++)rect(c,-61+i*29+j%2*8,-155+j*12,26,10,'#c76341');
    for(const y of [-166,-60,-14])floor(c,-75,y,150,13,reed);
    poly(c,[[-82,-166],[0,-211],[82,-166]],navy);clock(c,0,-112,41);
    shoji(c,-23,-43,46,31,navy);
  }else if(id==='bridge'){
    for(let i=-8;i<=8;i++)floor(c,i*11-6,-90+i*i*.35,12,65,cedar);
    for(const y of [-86,-22]){
      for(let i=-3;i<=3;i++){
        const x=i*30,h=y+i*i*2;
        floor(c,x-5,h-33,11,38,bark);disc(c,x,h-36,7,reed);
      }
      line(c,[[-91,y-7],[-48,y-21],[0,y-26],[48,y-21],[91,y-7]],brick,8);
    }
  }else if(id==='rickshaw'){
    poly(c,[[-88,-107],[-68,-46],[6,-46],[14,-83],[-50,-83]],deep);
    fan(c,-52,-81,.54,reed);
    for(const y of [-42,-52])line(c,[[-59,y],[96,y+18]],bark,5);
    wheel(c,-36,-46,45,iron);
  }else if(id==='box'){
    stone(c,-72,-19,144,19,iron,ash);
    floor(c,-52,-136,104,121,vermilion);
    oval(c,0,-136,64,19,vermilion,ink);floor(c,-38,-113,76,15,deep);
    rect(c,-22,-79,44,28,white);
  }else if(id==='barrels'){
    for(const [x,y] of [[0,-96],[-48,-36],[48,-36]]){
      floor(c,x-42,y-34,84,66,reed);
      oval(c,x,y-34,42,9,cream,cedar);
      for(const d of sides)rect(c,x-45,y+22*d,90,6,bark);
      fan(c,x,y+12,.33,vermilion);
    }
  }else if(id==='rack'){
    for(const [x,y,t] of [[0,-108,gold],[-52,-62,brick],[53,-59,vermilion]]){
      rect(c,x-4,y,8,-y,bark);wheel(c,x,y,45,t);
      for(let i=0;i<16;i++)at(c,x,y,()=>{c.rotate(i*TAU/16);poly(c,[[0,0],[-9,-44],[9,-44]],t,cream,1)});
    }
    floor(c,-89,-23,178,22,cedar);
  }else if(id==='stop'){
    for(const x of [-78,55])floor(c,x,-129,12,126,iron);
    floor(c,-96,-133,190,17,ash);
    floor(c,-70,-41,122,16,cedar);disc(c,62,-104,30,blue,white);
    clock(c,-72,-89,24);
  }else{
    floor(c,-81,-103,162,100,bark);
    for(let x=-73;x<76;x+=15)rect(c,x,-100,9,96,cedar);
    shoji(c,-66,-90,68,34,ash);roof(c,0,-110,200,iron);lamp(c,61,-85,vermilion);
  }
}

function spiralTown(c,id){
  const plum='#703449',sea='#2b666b',lilac='#b798af',foam='#add8bf';
  if(id==='tower'){
    stones(c,lilac,iron);
    poly(c,[[-62,-5],[-32,-159],[32,-159],[62,-5]],cream,ink,5);
    for(let i=0;i<3;i++){
      const w=60-i*8,y=-7-i*42;
      poly(c,[[-w,y],[-w+4,y-22],[-10,y-34],[w-10,y-52],[w-6,y-29],[3,y-10]],plum,null);
      line(c,[[-w+7,y-14],[1,y-26],[w-12,y-43]],'#a45050',3);
    }
    poly(c,[[32,-158],[62,-5],[36,-5],[22,-158]],'#2a27353f',null);
    floor(c,-14,-47,28,40,deep);disc(c,-1,-50,8,iron);
    floor(c,-40,-207,80,49,ink);floor(c,-33,-201,66,34,gold);
    for(const x of [-21,16])rect(c,x,-203,5,39,bark);
    poly(c,[[-52,-205],[1,-240],[54,-205]],plum,ink,5);
    floor(c,-57,-163,114,11,ink);
    for(let x=-54;x<60;x+=18)rect(c,x,-179,3,23,deep);
    rect(c,-56,-180,112,3,deep);disc(c,0,-184,14,white,reed);
    glow(c,0,-184,87,'#ffec92c2');
  }else if(id==='smoke'){
    stone(c,-16,-162,68,124,ink,plum);floor(c,-25,-167,88,17,iron);
    floor(c,-89,-53,178,51,iron);shoji(c,-58,-36,116,26,reed);roof(c,0,-64,192,deep);
    spiral(c,-23,-181,62,38,'#271a35',19);
    spiral(c,-23,-181,62,38,lilac,6);
  }else if(id==='jetty'){
    for(let i=-5;i<=5;i++)floor(c,i*17-8,-88+i*i,17,80,sea);
    diamondMesh(c,-61,-74,114,57,foam);spiral(c,0,-47,59,32,reed,5);
    for(const x of [-82,-64,66]){
      const y=-135+Math.sin(x)*27;
      floor(c,x,y,18,-y-10,bark);oval(c,x+9,y,9,6,reed,ink);
    }
  }else if(id==='pool'||id==='whirl'){
    stones(c,lilac,ink);oval(c,0,-49,97,51,sea,ink,4);
    for(let i=0;i<14;i++){
      const a=i/14*TAU;
      oval(c,90*Math.cos(a),-48+48*Math.sin(a),12,8,id==='pool'?lilac:ink,iron);
    }
    spiral(c,-3,-44,81,39,foam,id==='pool'?3:10,3.8);
    if(id==='whirl')spiral(c,9,-59,65,57,cream,6,1.3);
  }else if(id==='stack'||id==='shell'){
    if(id==='stack'){
      for(let i=5;i>0;i--){
        const w=i*11+39,y=i*31-165;
        poly(c,[[-w,y],[-w+9,y-21],[w-13,y-48],[w,y-7],[-w+20,y+8]],ash);
        line(c,[[-w+9,y-20],[w-14,y-45]],lilac,5);
        if(i%2===0)spiral(c,i===2?14:-36,y-14,24,22,cream,4);
      }
    }else{
      stones(c,lilac,iron);
      disc(c,-4,-70,66,cream);
      for(let i=0;i<24;i++)at(c,-4,-70,()=>{
        c.rotate(i*TAU/24);line(c,[[1,-64],[7,-52],[8,-35]],lilac,4);
      });
      spiral(c,-4,-70,67,65,sea,9,2.1);
    }
  }else if(id==='dinghy'){
    floor(c,-41,-142,15,99,bark);skiff(c,iron,false);
    spiral(c,44,-56,37,35,reed,5,3);
  }else if(id==='post'){
    floor(c,-60,-111,120,94,deep);rect(c,-59,-91,118,36,plum);
    oval(c,0,-110,60,14,sea,deep);spiral(c,0,-27,80,22,reed,5);
    lamp(c,0,-137,gold);glow(c,0,-137,68,'#ff761baa');
  }else if(id==='reel'){
    floor(c,-88,-36,176,35,plum);wheel(c,-27,-74,66,cedar);
    spiral(c,-27,-74,48,45,ink,7,3.1);spiral(c,59,-40,32,32,deep,8);
  }else{
    const twist=id==='twist',row=id==='row';
    poly(c,[[-87,-4],[-85,-91],[-8,-141],[86,-96],[95,-4]],twist?reed:row?bark:ash,ink,4);
    for(let x=-81;x<86;x+=14)line(c,[[x,-4],[x+6,-48],[x+3,-87]],iron,5);
    if(twist){disc(c,6,-65,33,deep);spiral(c,6,-65,30,30,foam,4)}
    else if(row)for(const x of [-60,-2])shoji(c,x,-70,56,48,cedar);
    else poly(c,[[-54,-65],[-9,-57],[47,-68],[53,-39],[-9,-28],[-50,-41]],gold,ink,5);
    for(let i=0;i<4;i++){
      const x=-92-i*2,y=-87-i*12;
      const pts=[[x,y-8],[x+15,y+2],[-38,y-4],[14,y-22],[64,y-8],[93,y+(twist?32:-14)]];
      line(c,pts,ink,16);line(c,pts,twist?lilac:row?sea:iron,11);
    }
    spiral(c,-46,-140,23,22,twist?ink:foam,5);
  }
}

function gate(c,u,opened){
  const wood=u===FORD||u===KYOTO||u===STALLS||u===SNOW;
  for(const s of sides){
    const x=86*s;
    if(u===ADAL)stone(c,x-18,-101,36,99,iron,cedar);
    else{
      floor(c,x-12,-95,24,92,wood?bark:iron);
      floor(c,x-16,-96,32,11,wood?reed:ash);
    }
    if(u===STALLS||u===KYOTO)lamp(c,x,-80,vermilion,1.2);
    if(u===SNOW)swept(c,x,-98,20,7,white);
    if(u===SPIRAL||u===ADAL)disc(c,x,-65,17,u===ADAL?gold:'#8847b1');
    if(u===CLUB||u===SCHOOL){
      const light=opened?cyan:vermilion;
      rect(c,x-8,-84,16,25,light);glow(c,x,-71,34,light+'bb');
    }
    if(u===WRECK||u===ADAL)for(let i=0;i<(opened?6:9);i++){
      const r=i/9;
      oval(c,opened?x:x*(1-r),-65+(opened?58*r:38*r*(2-r)),i%2?7:10,i%2?8:4,iron,ash,3);
    }
    if(u===SPIRAL)spiral(c,s*(opened?88:41),-47,opened?14:44,42,'#ba8ee3',6);
  }
  if(opened){
    if(u===FORD)floor(c,-98,-182,14,172,reed);
    return;
  }
  if(u===ADAL){
    for(const x of [-63,3])floor(c,x,-71,60,64,cedar);
  }else if(u===FORD){
    floor(c,-95,-52,189,16,reed);
    for(let i=-72;i<=72;i+=24)rect(c,i,-54,5,20,bark);
  }else if(u===SCHOOL){
    diamondMesh(c,-76,-76,152,76,ash);
    for(const y of [-70,-12])floor(c,-76,y,152,8,vermilion);
  }else if(u===CLUB){
    for(let x=-70;x<=60;x+=22)floor(c,x,-80,20,77,deep);
    line(c,[[-71,-64],[0,-19],[71,-64]],'#ff367c',7);
  }else if(u===STALLS){
    for(const x of [-46,0,46]){
      floor(c,x-21,-74,42,71,cedar);disc(c,x,-38,14,gold);
    }
  }else if(u===SNOW||u===KYOTO){
    for(let i=-70;i<=70;i+=14)floor(c,i-5,-70,10,69,u===SNOW?reed:bark);
    for(const y of [-61,-19])rect(c,-77,y,154,6,iron);
    if(u===SNOW)swept(c,0,-71,66,6,white);
  }
}

const painters={
  [ADAL]:adal,[FORD]:ford,[SCHOOL]:school,[CLUB]:club,[STALLS]:stalls,
  [WRECK]:wreck,[SNOW]:snow,[KYOTO]:kyoto,[SPIRAL]:spiralTown
};

function paint(c,u,item){
  c.lineJoin='round';
  c.scale(item.w/200,item.id==='pass'?.8:Math.min(1.25,(item.h+25)/150));
  if(item.id==='pass')gate(c,u,item.opened);
  else painters[u](c,item.id);
}

const galleries=new WeakMap();
function prop(c,room,item,time,{player}={}){
  const u=room.universe,base=item.y+item.h/2;
  c.save();
  c.translate(item.x,base+FOOT);
  if(player&&player.y<base&&player.y>base-286&&Math.abs(player.x-item.x)<item.w/2+17)c.globalAlpha*=.38;
  let cache=galleries.get(c);
  if(!cache){cache=new Map();galleries.set(c,cache)}
  const key=u+'/'+item.id+(item.opened?'/open':'');
  let buffer=cache.get(key);
  if(!buffer&&c.canvas?.ownerDocument){
    buffer=c.canvas.ownerDocument.createElement('canvas');
    buffer.width=Math.ceil(Math.max(160,item.w)/2)+60;
    buffer.height=184;
    const brush=buffer.getContext('2d');
    brush.scale(.5,.5);brush.translate(buffer.width,340);
    paint(brush,u,item);cache.set(key,buffer);
  }
  if(buffer){
    c.imageSmoothingEnabled=false;
    c.drawImage(buffer,-buffer.width,-340,2*buffer.width,368);
  }else paint(c,u,item);
  c.restore();
}

function air(c,room,layout,time,{reducedMotion=false}={}){
  const u=room.universe,t=reducedMotion?0:time,fall=u===SNOW||u===KYOTO||u===SCHOOL;
  const col=u===SNOW?white:u===KYOTO?'#ffd67d':colours[u][5];
  c.save();c.translate(0,FOOT);c.globalAlpha*=.7;
  for(let i=0;i<(u===SNOW?138:48);i++){
    const x=68+(i*371+23*Math.sin(i+t))%1675;
    const y=fall?80+(i*137+t*38)%960:1040-(i*137+t*22)%960;
    if(u===WRECK||u===FORD)oval(c,x,y,7+Math.sin(t+i)*4,1,col);
    else if(u===SPIRAL)spiral(c,x,y,5,4,col,1);
    else if(u===CLUB||u===STALLS||u===ADAL){
      glow(c,x,y,13,col);rect(c,x-2,y-2,4,4,white);
    }else if(u===SNOW)oval(c,x,y,1+i%3,1+i%3,white);
    else line(c,[[x,y],[x+6*Math.cos(t+i),y+5]],col,4);
  }
  c.restore();
}
