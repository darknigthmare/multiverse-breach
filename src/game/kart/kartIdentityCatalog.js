import { workshopProfiles, workshopMotifs } from './kartWorkshop.js';
import { UNIVERSE_KART_IDENTITIES_A, CHARACTER_KART_IDENTITIES_A } from './kartIdentityCatalogA.js';
import { UNIVERSE_KART_IDENTITIES_B, CHARACTER_KART_IDENTITIES_B } from './kartIdentityCatalogB.js';

/**
 * A vehicle reference is a design decision, never a character-role fallback.
 * Each registered universe has an explicit silhouette and readable ornaments.
 * A canonical vehicle is condensed into a one-seat racing adaptation; invented
 * vehicles are labelled as such rather than being presented as source canon.
 */
export const KART_IDENTITY_VERSION = 'universe-vehicles-v2';

const nexus = (label, model, motifs, recognition, extra = {}) => ({
  label, model, motifs, recognition,
  sourceKind: 'original-universe-design', referenceVehicle: null, sourceUrls: [],
  rationale: 'Véhicule de course original construit à partir du métier, de la silhouette et des accessoires du personnage du Nexus.',
  ...extra
});

const NEXUS_CHARACTER_IDENTITIES = {
  player_anchor: nexus('Balise d’Ancre', 'suture', ['antenna', 'runes', 'suture'], ['Plateforme de convergence', 'Balise dressée', 'Ligatures de lumière cyan']),
  arca_mirelle: nexus('Disque de Suture', 'suture-disc', ['cards', 'suture'], ['Disque noir et or', 'Garde-corps circulaire', 'Cartes holographiques cyan'], {
    color: '#17272a', accent: '#d5a342', detailColor: '#71e9f2', width: 1.55, wheelbase: 2.08,
    referenceAsset: '/sprites/generated/heroes/nexus-de-convergence/arca-mirelle-complete/arca-mirelle-kart-directions.png',
    rationale: 'Conservation du disque déjà dessiné pour Mirelle : le véhicule et ses cartes sont la référence existante du projet.'
  }),
  arca_bastion: nexus('Relève du Rempart', 'tank', ['shield', 'armor'], ['Plaques de rempart', 'Écu frontal', 'Train roulant protégé']),
  arca_nova: nexus('Battement de Nova', 'clockwork', ['clock', 'electric'], ['Anneau chronométrique', 'Mécanisme de chronomancie', 'Arcs de pulsation']),
  arca_marrow: nexus('Crochet de Marrow', 'buggy', ['chains', 'tools'], ['Châssis de récupération', 'Chaînes de remorquage', 'Outillage de ferrailleur']),
  arca_sable: nexus('Route d’Orison', 'jeep', ['scrolls', 'lanterns'], ['Train de reconnaissance', 'Cartes roulées de voyage', 'Lanternes de route']),
  arca_loom: nexus('Relais d’Ivara', 'apc', ['circuit', 'antenna'], ['Coque de relais blindée', 'Antenne de liaison', 'Pistes de signal lumineuses']),
  arca_tessera: nexus('Fenêtre de Tessera', 'crystal', ['crystals', 'gate-ring'], ['Facettes de miroir', 'Fenêtre de passage', 'Éclats de verre en périphérie']),
  arca_quillon: nexus('Pompe de Rusk', 'truck', ['tanks', 'pipes'], ['Réservoirs de pression', 'Pompe et tuyauterie', 'Plateau industriel']),
  arca_nadir: nexus('Sonde de Nadir', 'lab-pod', ['radar', 'crystals'], ['Capsule de sondage', 'Antenne parabolique', 'Cristaux de mesure']),
  arca_elyra: nexus('Prisme d’Elyra', 'crystal', ['gems', 'books'], ['Prisme central', 'Sertissages de cristal', 'Archives fixées aux flancs']),
  arca_oryn: nexus('Serment d’Oryn', 'reliquary', ['swords', 'shield'], ['Reliquaire d’acier', 'Lames de serment', 'Bouclier de garde'])
};

// The remaining campaign drivers keep their own Thread colours. Racing
// dimensions and named mesh features belong to the vehicle, never the pilot.
function racer(label, labelEn, model, motifs, recognition, wheelbase, width, extra = {}) {
  return {
    label, labelEn, model, motifs, recognition, wheelbase, width,
    color: null, accent: null, detailColor: null,
    sourceKind: 'original-universe-design', referenceVehicle: null, sourceUrls: [],
    rationale: recognition.join(' · '),
    ...extra
  };
}

const CAMPAIGN_KART_IDENTITIES = {
  nyra_vale: racer('Passe-clé Ghostline', 'Ghostline Keyrunner', 'lightcycle',
    ['circuit', 'neon', 'cards'], ['Châssis étroit de coursière', 'Pistes de mémoire', 'Cartes de clés dérobées'], 2.25, 1.36),
  elara_voss: racer('Corsaire des quartiers bas', 'Lower Borough Corsair', 'biplane',
    ['steam', 'sail', 'helm'], ['Aile simple du port aérien', 'Voile de course', 'Barre de la capitaine'], 2.15, 1.69, { variant: 'monoplane' }),
  thaleia_naxos: racer('Navette de Naxos', 'Naxos Shuttle', 'ship',
    ['sail', 'suture', 'star'], ['Proue de navigatrice', 'Fil rompu des Moires', 'Étoile de cap'], 2.16, 1.61),
  melantho_seer: racer('Orbite inachevée', 'Unfinished Orbit', 'reliquary',
    ['eye-sigil', 'clock', 'scrolls'], ['Écrin de l’oracle', 'Temps divergents', 'Rouleaux de prophéties'], 1.85, 1.52),
  doros_bronzehand: racer('Atelier des îles', 'Island Workshop', 'mech',
    ['tools', 'gears', 'armor'], ['Pattes d’automate', 'Trousse de réparation', 'Protections de bronze'], 1.92, 1.84),
  eira_hrafnsdottir: racer('Dernière travée', 'Last Span', 'apc',
    ['shield', 'runes', 'snow'], ['Porte-bouclier du pont', 'Traverses runiques', 'Plaques prises par le givre'], 2.21, 1.89),
  killa_mayu: racer('Relais de la route haute', 'High Road Relay', 'hoverboard',
    ['sun', 'scrolls', 'feathers'], ['Plateforme de messagère', 'Soleil de relais', 'Plumes de route'], 1.91, 1.39),
  rumi_illa: racer('Assise des quatre voies', 'Four Roads Keystone', 'truck',
    ['blocks', 'tools', 'sun'], ['Plateau de maçonne', 'Pierres emboîtées', 'Outils du rempart'], 2.28, 1.92),
  sumaq_khipu: racer('Nœud des archives', 'Archive Knot', 'wagon',
    ['suture', 'gems', 'scrolls'], ['Caisse des registres', 'Liens entre les quartiers', 'Pierres de compte'], 1.98, 1.63),
  lyra_hexwind: racer('Marge des sept lois', 'Margin of Seven Laws', 'book',
    ['runes', 'crystals', 'gate-ring'], ['Grimoire ouvert', 'Loi gravée', 'Cercle de franchissement'], 1.96, 1.67),
  orin_vale: racer('Cornue itinérante', 'Travelling Retort', 'cauldron',
    ['bottles', 'pipes', 'gems'], ['Cuve de transmutation', 'Fioles à redistribuer', 'Circuit de décantation'], 1.86, 1.58),
  nessa_vire: racer('Contresceau', 'Counterseal', 'motorbike',
    ['armor', 'runes', 'swords'], ['Cadre de chevalière', 'Inscription du verrou', 'Lames de rupture'], 2.14, 1.39),
  mercy_ash: racer('Bac des affranchis', 'Freed Souls Ferry', 'ship',
    ['lanterns', 'scrolls', 'chains'], ['Bac de la passeuse', 'Lanternes de sortie', 'Contrats annulés'], 2.03, 1.62),
  azael_vorn: racer('Échappée du troisième gouffre', 'Third Pit Breakout', 'muscle-car',
    ['horns', 'fire', 'exhaust'], ['Capot bas et large', 'Cornes du transfuge', 'Échappements de soufre'], 2.27, 1.81),
  morcant_bound: racer('Contrepoids du geôlier', 'Warden’s Counterweight', 'tank',
    ['chains', 'shield', 'tracks'], ['Chenilles du geôlier', 'Chaînes assumées', 'Écu de protection'], 2.18, 1.95),
  seyra_tal: racer('Balance des colonies', 'Colonies in Balance', 'saucer',
    ['ring', 'crystals', 'solar-panels'], ['Plateau de gravité', 'Couronne auralith', 'Panneaux en équilibre'], 1.89, 1.82),
  korr_venn: racer('Rempart de couvée', 'Brood Rampart', 'mech',
    ['armor', 'shield', 'thrusters'], ['Train articulé draxid', 'Plastron de couvée', 'Propulseurs latéraux'], 2.12, 1.91),
  ixo_9: racer('Chœur mobile Nym', 'Nym Roaming Choir', 'lab-pod',
    ['antenna', 'radar', 'circuit'], ['Capsule de dialogue', 'Relais de voix Nym', 'Réseau de liaison'], 1.87, 1.51),
};

export const UNIVERSE_KART_IDENTITIES = Object.freeze({
  ...UNIVERSE_KART_IDENTITIES_A, ...UNIVERSE_KART_IDENTITIES_B
});

export const HISTORICAL_KART_IDENTITIES = Object.freeze({
  ...CHARACTER_KART_IDENTITIES_A, ...CHARACTER_KART_IDENTITIES_B,
  ...NEXUS_CHARACTER_IDENTITIES, ...CAMPAIGN_KART_IDENTITIES
});

export const CHARACTER_KART_IDENTITIES = Object.freeze(workshopProfiles(HISTORICAL_KART_IDENTITIES));
const modelSizes = {
  warthog: [2.18, 1.84, 0.38], narcissus: [2.04, 1.72, 0.27], ghost: [2.08, 1.72, 0.27],
  banshee: [2.04, 1.74, 0.27], mako: [2.18, 1.84, 0.35], 'x-wing': [2.15, 1.68, 0.28],
  'tie-fighter': [1.9, 1.7, 0.28], falcon: [1.86, 1.76, 0.28], 'puddle-jumper': [2.0, 1.68, 0.28],
  lightcycle: [2.12, 1.35, 0.33], motorbike: [2.12, 1.35, 0.33],
  tank: [2.0, 1.88, 0.35], apc: [2.15, 1.84, 0.36], truck: [2.16, 1.82, 0.35],
  ship: [2.08, 1.68, 0.29], submarine: [2.1, 1.6, 0.29], biplane: [2.06, 1.64, 0.29],
  carriage: [1.94, 1.74, 0.35], wagon: [1.94, 1.74, 0.35], stage: [2.0, 1.8, 0.32]
};

const webUrls = values => [...new Set(values.filter(value => typeof value === 'string' && /^https?:\/\//.test(value)))];

/** Null is intentional: a newly added universe must receive a design entry. */
export function getKartVehicleIdentity(hero) {
  if (!hero?.id || !hero.universe) return null;
  const universeDesign = UNIVERSE_KART_IDENTITIES[hero.universe];
  const characterDesign = CHARACTER_KART_IDENTITIES[hero.id];
  if (!universeDesign && !characterDesign) return null;
  const design = { ...universeDesign, ...characterDesign };
  if(design.fit && !design.fit.edition){
    design.motifs=workshopMotifs(design.fit.body,universeDesign?.motifs);
    design.label=design.recognition[0]+' · '+hero.name;
    design.labelEn=design.recognitionEn[0]+' · '+hero.name;
    design.color=hero.primaryColor;
    design.accent=hero.secondaryColor;
    design.detailColor=hero.weaponColor;
  }
  // Structural variants belong to a particular body. A character replacing
  // a duel disk with a dragon must not inherit the disk's geometry modifier.
  if (characterDesign?.model && characterDesign.model !== universeDesign?.model
    && !Object.hasOwn(characterDesign, 'variant')) design.variant = null;
  const [wheelbase, width, wheelRadius] = modelSizes[design.model] || [2.0, 1.68, 0.32];
  const vehicleUrls = webUrls([...(universeDesign?.sourceUrls || []), ...(characterDesign?.sourceUrls || [])]);
  const sourceUrls = webUrls([
    ...vehicleUrls,
    hero.referenceUrl, ...(hero.referenceUrls || [])
  ]);
  return Object.freeze({
    ...design,
    id: `kart-design:${characterDesign ? hero.id : hero.universe}`,
    designScope: characterDesign ? 'character-specific' : 'universe-shared',
    sourceIncarnation: hero.incarnation || '',
    sourceAnchor: hero.visualAnchor || '',
    motifs: Object.freeze([...new Set(design.motifs || [])]),
    recognition: Object.freeze([...(design.recognition || [])]),
    sourceUrls: Object.freeze(sourceUrls),
    referenceScope: vehicleUrls.length ? 'vehicle-and-universe-references' : 'existing-universe-anchor',
    dimensions: Object.freeze({
      wheelbase: design.wheelbase || wheelbase, width: design.width || width,
      wheelRadius: design.wheelRadius || wheelRadius, nose: design.nose || 0.78, fin: design.fin || 0.4
    }),
    adaptation: design.fit && !design.fit.edition ? 'Original Nexus track chassis with personal racing hardware.' : 'Single-seat racing proportions and open cockpit; source silhouette and visual cues retained.',
    reviewStatus: 'recognizable-adaptation-awaiting-individual-visual-review',
    modelVersion: design.fit ? 'nexus-workshop-v3' : KART_IDENTITY_VERSION
  });
}
