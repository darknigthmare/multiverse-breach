import { readFileSync } from 'node:fs';
import { HEROES_DB } from '../../src/game/heroes.js';
import { createPlayerHero } from '../../src/game/playerHero.js';
import { getOriginalCostumes } from '../../src/game/wardrobe.js';
import { nexusOutfitFor } from '../../src/game/nexusEditions.js';
import { motifs } from './motifs.mjs';
import { atelierFor } from './ateliers.mjs';

// Le profil décrit un support de création. Le booléen nonCombat du jeu reste
// indépendant, notamment pour les itinéraires d’évacuation et les mascottes.
const cuts = {
  armure: {
    lock: 'Garder l’armure de cette version, la tête, les optiques et le jeu des articulations. Respecter les découpes de chaque plaque.',
    nexus: ['Poser un insert d’émail ivoire sur une plaque existante', 'Suivre un seul chanfrein de la cuirasse en céramique mate', 'Doubler le bord inférieur du plastron de métal brossé'],
    cross: 'Répéter le détail sur les plats rigides et laisser les joints sombres.'
  },
  tenue: {
    lock: 'Conserver les volumes de la tenue source, la coiffure, les marques du visage et les accessoires de cette incarnation.',
    nexus: ['Border la couture extérieure de sergé graphite', 'Prendre un empiècement de toile dense dans la doublure', 'Coudre une patte de gabardine au bord du vêtement', 'Reprendre la coupe avec une bande de jacquard mat'],
    cross: 'Placer un grand rappel dans le dos et une reprise étroite dans le revers.'
  },
  civil: {
    lock: 'Respecter l’allure et la tenue quotidienne. Laisser le visage, les gestes et les objets liés au rôle parfaitement lisibles.',
    nexus: ['Glisser une étiquette de lin écru dans une couture', 'Souligner le bord de la tenue par un ruban de coton souple', 'Rabattre un petit pan de toile sur la doublure'],
    cross: 'Garder une seule bordure souple, visible pendant le geste habituel.'
  },
  créature: {
    lock: 'Garder l’espèce, l’échelle et les contours naturels. Préserver la locomotion et toutes les extrémités. Aucun habit humain.',
    nexus: ['Faire apparaître un reflet de mica au bord de la silhouette', 'Dessiner un halo de verre givré derrière la masse principale', 'Projeter une lueur d’opale sous la silhouette'],
    cross: 'Rendre la matière par un reflet de contour qui suit le déplacement sans toucher au corps.'
  },
  machine: {
    lock: 'Garder le châssis, les appuis et les optiques de cette version. Ne créer ni membre, ni pilote, ni fonction supplémentaire.',
    nexus: ['Appliquer un filet de laque sur le capot existant', 'Poser une sérigraphie sur un panneau extérieur', 'Reprendre les bords du carénage en aluminium satiné'],
    cross: 'Donner ce grain au revêtement extérieur et réserver les surfaces mobiles.'
  },
  objet: {
    lock: 'Conserver le volume, la fonction et les repères de lecture de l’objet ou du parcours. Aucun corps ajouté.',
    nexus: ['Découper un cartouche d’inventaire en laiton émaillé', 'Encadrer la présentation d’un bandeau de verre fumé', 'Poser un signet de papier gaufré au bord du cadre'],
    cross: 'Limiter le décor au cadre de présentation, hors de la zone utile.'
  },
  écho: {
    lock: 'Conserver la forme du signal, ses interruptions et sa transparence. L’écho reste sans corps supplémentaire.',
    nexus: ['Dessiner un liseré virtuel à grain de verre', 'Projeter une trame de fibres lumineuses', 'Simuler une pellicule de quartz au bord du signal'],
    cross: 'Évoquer la texture en lumière seule et ménager des vides entre les lignes.'
  },
  ensemble: {
    lock: 'Garder le nombre, les tailles relatives et la place de chaque partenaire. Chaque silhouette reste reconnaissable séparément.',
    nexus: ['Relier les poses par un ruban de lumière façon satin', 'Poser des repères jumeaux de verre dépoli dans le fond', 'Partager un cercle de métal ajouré entre les plans'],
    cross: 'Répartir la texture entre les contours des partenaires sans les fusionner.'
  },
  mascotte: {
    lock: 'Préserver les proportions stylisées, les couleurs de tête et les extrémités. Garder les traits expressifs dégagés.',
    nexus: ['Découper un fanion de feutre pour la pose d’accueil', 'Broder un médaillon de coton sur le fond de présentation', 'Épingler une cocarde de laine sur le cadre'],
    cross: 'Décliner la matière en bordure de vignette à l’échelle du personnage.'
  },
  scène: {
    lock: 'Garder le personnage de scène, sa silhouette et sa gestuelle musicale. Aucune invention sur la vie ou le visage de l’interprète.',
    nexus: ['Tisser un ruban de satin réfléchissant au revers de la tenue', 'Broder un ourlet de fil métallisé', 'Dessiner une ganse de velours au bord du costume de scène'],
    cross: 'Alterner des plages mates et brillantes qui marquent les temps forts du refrain.'
  }
};

// Les indications d’incarnation du jeu priment sur les anciens objectifs CG.
// Les trois textes de chaque ligne sont le repère à garder, la coupe Nexus
// et son adaptation dans l’atelier hôte, dans cet ordre.
const fittings = {
  masterchief: [
    'Spartan-II de Halo 3. Conserver l’armure MJOLNIR Mark VI olive, la sous-combinaison noire, le casque fermé et la visière dorée. La cible GEN3 de l’ancien dossier CG appartient à une autre version.',
    'Clipser deux plaques ivoire sur les attaches du plastron. Un anneau cyan interrompu autour du 117 se prolonge sur l’épaule en insigne A.R.C.A. L’or de la visière reste la seule lumière chaude.',
    'À Thalassa Mnémique, descendre les courbes bathymétriques de Neris de l’épaule au plastron. La nacre bleue souligne les reliefs olive et s’interrompt devant le 117. Ni scaphandre ni remplacement de la visière.'
  ],
  player_anchor: [
    'L’Ancre garde son casque intégral à visière jaune étroite, son armure charbon et les deux pans fendus du manteau. Le gantelet cyan reste sur le bras gauche.',
    'Doubler les pans de sergé graphite. L’insigne A.R.C.A. en fil ivoire se referme en forme d’ancre lorsque le gantelet gauche rejoint la poitrine.',
    'À Méridien Creux, tracer sur chaque pan un demi-cadran en fil de laiton. La seconde absente de Bramm sépare les deux arcs et laisse la projection du gantelet intacte.'
  ],
  arca_mirelle: [
    'Chapeau noir à pointe recourbée, visage découvert, cheveux noirs et manteau sombre à filigranes or. Garder les cartes turquoise à croix claire.',
    'Reprendre le fil des Archives en broderie ivoire sous la pointe du chapeau. À chaque revers, une carte turquoise sert de repère de suture à la cellule A.R.C.A.',
    'Chez les Moires d’Aegea, partager le fil d’or du manteau en deux lignes de soie violette. Les fils divergents de Melantho encadrent une carte sans en recouvrir la croix.'
  ],
  cortana: [
    'Projection de Halo 3, silhouette translucide bleu-violet, coupe courte et circuits lumineux. Préserver sa fonction de conseil.',
    'Inscrire le cercle ouvert A.R.C.A. dans les interruptions de la projection. Une cascade cyan à grain de verre s’éteint avant le visage.',
    'À Meridian Clockwork, deux reflets d’émail tracent les aiguilles de Seraphine en arrière-plan. Les données bleues traversent le cadran sans devenir des pièces solides.'
  ],
  glados: [
    'Corps suspendu, panneaux blancs articulés et œil central. Respecter les câbles et la hauteur de suspension.',
    'Dessiner trois arcs en émail cyan sur les coques blanches. Leur alignement compose l’anneau A.R.C.A. sans changer la teinte de l’œil.',
    'À Viridienne Ultime, les nervures de Cael se déploient en laque vert feuille sur les segments de coque. Les câbles dessinent les tiges dans les intervalles noirs.'
  ],
  nyan_cat_classic: [
    'Garder la tête grise, les petites pattes, le corps de pâtisserie au glaçage rose et les six bandes droites de l’arc-en-ciel pixelisé.',
    'Détourer une fenêtre d’archive A.R.C.A. en mosaïque de verre cyan. La traînée passe devant le cadre, sans perdre une bande.',
    'Chez Mythos Primordia, une portée de cristal dépoli reprend les ondes de Nyme sous la trajectoire du chat. Conserver les pixels du glaçage rose.'
  ]
};
const anchors = {
  noble_six: 'Spartan de Halo Reach. Armure grise Mark V(B), casque fermé à visière ambrée, sous-combinaison noire.',
  kelly_087: 'Spartan-II de Halo 5. Garder l’armure blanche et grise GEN2 Hermes, le casque fermé et sa visière.',
  linda_058: 'Spartan-II de Halo 5. Préserver l’armure verte GEN2 Argus, la visière fermée et ses optiques multiples.',
  buck_odst: 'Buck dans Halo 3 ODST, en armure ODST charbon à visière opaque, avant sa conversion Spartan.',
  buck: 'Même Buck de Halo 3 ODST, armure ODST sombre et visière fermée. Cette entrée conserve son identifiant historique.',
  arbiter: 'Thel dans Halo 2. Garder la démarche digitigrade du Sangheili, ses quatre mandibules, son casque et son armure de cérémonie argentée.',
  cortana_fragment: 'Fragment de Halo 4. Préserver la coupe courte et la projection bleue interrompue, distincte de Cortana dans Halo 3.',
  arca_bastion: 'Conserver les volumes protecteurs de Bastion et la lecture frontale de sa garde dans l’Atrium.',
  miku: 'Garder les deux longues couettes turquoise et le signe 01. Respecter l’âge et les proportions de la chanteuse virtuelle.',
  chell: 'Garder les volumes de la tenue d’essai, la coiffure et les appuis de Chell. Les deux ellipses se répondent sans ouvrir de portail.',
  freeman: 'Respecter l’armure HEV, le lambda, les lunettes et la barbe de Gordon. Le visage reste découvert.',
  dogmeat: 'Conserver le port de tête, le pelage et les quatre appuis du chien. Traiter uniquement la silhouette par la lumière.'
};

const jobs = {
  armure: 'Garde des seuils', scène: 'Scène de la Cité', écho: 'Veille des signaux', objet: 'Inventaire des passages',
  ensemble: 'Accueil des délégations', machine: 'Atelier mobile', créature: 'Observatoire vivant',
  mascotte: 'Relais de quartier', civil: 'Bureau des témoins'
};
const duties = { hacker: 'Lecture de Trame', tactical: 'Cartographie', horror: 'Veille du Voile', slayer: 'Escorte', marine: 'Garde des passages' };
const indexOf = id => [...id].reduce((n, ch) => (Math.imul(n, 31) + ch.charCodeAt(0)) >>> 0, 7);

export function dossiers() {
  const snapshot = new URL('../../docs/cg/roster-fidelity-bible-2026-10-18.json', import.meta.url);
  const archives = new Map(JSON.parse(readFileSync(snapshot)).subjects.map(s => [s.characterId, s]));
  return [createPlayerHero(), ...HEROES_DB].map(actor => {
    const { id, name, universe } = actor;
    const [kind, motif] = motifs[id];
    const cut = cuts[kind];
    const index = indexOf(id);
    const [host, title, detail, material, base, trim] = atelierFor(actor, kind, motif, index >>> 5);
    const model = nexusOutfitFor(actor)?.name.fr || getOriginalCostumes(actor).find(c => c.designMethod === 'CHARACTER_SPECIFIC_BRIEF')?.name.fr;
    const job = actor.nonCombat ? 'Accueil et orientation' : jobs[kind] || duties[actor.category] || 'Relais de terrain';
    const lock = anchors[id] || cut.lock;
    const finish = cut.nexus[index % cut.nexus.length];
    const marks = [
      'Inscrire « ' + motif + ' » dans le cercle ouvert d’A.R.C.A. Un trait cyan rejoint la couleur d’origine.',
      'Réserver en creux le motif « ' + motif + ' ». Deux arcs cyan forment le sceau d’A.R.C.A. autour du vide.',
      'Dédoubler le motif « ' + motif + ' » en graphite et cyan. La moitié claire complète le cercle d’A.R.C.A.',
      'Décaler « ' + motif + ' » sous le sceau d’A.R.C.A. et prolonger une seule de ses lignes en cyan.'
    ];
    const nexus = finish + '. ' + marks[(index >>> 9) % marks.length];
    const cross = 'Reprendre « ' + motif + ' » au rythme ' + detail + '. ' + cut.cross;
    const [keep, field, guest] = fittings[id] || [lock, nexus, cross];
    const source = archives.get(id);
    if (!source || source.universe !== universe) throw Error('Vérifier le lien CG de ' + id);
    return {
      id, name, universe, kind, motif, keep, field, guest, job, host, title, model, material,
      trial: Boolean(actor.nonCombat), partial: source.qualificationStatus === 'identity-or-visual-locks-incomplete',
      origin: actor.primaryColor.toUpperCase(), accent: actor.secondaryColor.toUpperCase(), base, trim
    };
  });
}
