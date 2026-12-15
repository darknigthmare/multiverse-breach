// Les hôtes sont des univers du catalogue. On rapproche deux motifs de coupe,
// jamais les capacités ni le corps des personnages. Les couleurs servent aux
// échantillons de matière de la proposition, sans valeur de nuancier officiel.
export const ateliers = {
  marée: ['Thalassa Mnémique', 'Cartes de plongée', 'des courbes de profondeur de Neris', 'nacre bleue', '#183759', '#65D6DF'],
  horloge: ['Méridien Creux', 'Seconde absente', 'du cadran incomplet de Bramm Treize', 'laiton satiné', '#453334', '#F3BB63'],
  jardin: ['Viridienne Ultime', 'Graines stellaires', 'des ramifications de Cael Rhizome', 'fibres de feuille vernies', '#13483C', '#B4E55D'],
  néon: ['Neon Requiem', 'Clinique de nuit', 'de la ligne de pouls de la clinique d’Imani', 'fibre optique rose', '#382047', '#FF8DC9'],
  vapeur: ['The Aether Crown', 'Couronne de vapeur', 'de la chaudière ronde de Merek Flint', 'cuivre repoussé', '#342533', '#F69757'],
  cadran: ['Meridian Clockwork', 'Heure franche', 'des aiguilles croisées de Seraphine', 'émail de cadran', '#381B44', '#E3BC77'],
  train: ['Iron Tempest', 'Sur les rails', 'des roues de la locomotive d’Anton', 'acier bleui', '#2D414E', '#EC9E5A'],
  lune: ['Helios 56', 'Ligne lunaire', 'des arcs de la ligne lunaire de Nova Bell', 'céramique ivoire', '#304956', '#EB6050'],
  soleil: ['Kemet: The Devoured Sun', 'Barque solaire', 'du disque de la barque de Khepri-Sen', 'or brossé', '#183349', '#FFD479'],
  foyer: ['Imperium Aeternum', 'Feu civique', 'de la flamme des drapés d’Aurelia', 'verre rubis', '#561D35', '#F0BF79'],
  fil: ['Aegea: War of the Moirai', 'Destins séparés', 'des fils divergents de Melantho', 'soie violette', '#312349', '#E2A8FF'],
  rune: ['Nine Realms: Last Twilight', 'Racines gravées', 'des nœuds de runes d’Yrsa', 'argent gravé', '#234251', '#B4E1F7'],
  nœud: ['Tawantinsuyu: The Split Sun', 'Route haute', 'des cordons de mémoire de Sumaq', 'laine ocre tressée', '#562C49', '#FFC052'],
  papier: ['Yomi no Kage', 'Sceaux au clair de lune', 'du croissant du haori d’Aoi', 'papier laqué', '#2C264F', '#F48F92'],
  fleuve: ['Mandate of Nine Heavens', 'Reflets du fleuve', 'des écailles fluviales de Wei Long', 'soie moirée jade', '#103E45', '#8AF2C7'],
  chant: ['Mythos Primordia', 'Premier chant', 'des ondes de la voix de Nyme', 'cristal dépoli', '#403054', '#B398FF'],
  mer: ['The Crownless Sea', 'Équipage libre', 'des nœuds de l’écharpe d’Ysara', 'lin de voile', '#17364A', '#E79D67'],
  lois: ['Aetherion: Seven Laws of Magic', 'Sept lois', 'des sept lignes de l’étole de Lyra', 'encre violette irisée', '#37205B', '#AB8EFF'],
  cendre: ['Infernum: Nine Pits', 'Troisième gouffre', 'des maillons du surcot de Morcant', 'fer noirci', '#441C2A', '#FA8666'],
  facette: ['Ilyr Concordat', 'Traité de lumière', 'des facettes de cristal de Seyra Tal', 'quartz dichroïque', '#203854', '#82F5EF'],
  phare: ['The Drowned Testament', 'Veille de Greywake', 'du faisceau du phare de Jonas Mire', 'toile cirée', '#1B303D', '#F9D998'],
  forge: ['Valedor: The Shattered Crown', 'Serment reforgé', 'des fragments de la couronne de Valedor', 'bronze martelé', '#4E2732', '#E9B157'],
  livres: ['Aevum Fracture', 'Atlas océanique', 'des cartes des archives de Safiya', 'papier bleui', '#292D4D', '#A9C6FF']
};

// Affinités graphiques. Conserver un second choix si l’acteur vient du monde cible.
const affinities = [
  [/voix|sonore|chant|micro |note |portée|onde|opéra/, 'chant néon fil'],
  [/plume|soleil|disque|oiseau|ailes|pétale/, 'soleil papier fleuve'],
  [/rose|arbre|feuille|fleur|racine|forêt|herbe|patte/, 'jardin rune nœud'],
  [/eau|vague|océan|mer |flot|rivière|nageoire|écaille/, 'marée fleuve mer'],
  [/ancre|phare|port|marin|nœud|navire|tresse|voile/, 'mer nœud phare'],
  [/spirale|horloge|sablier|temps|montre|heure|date/, 'horloge cadran fil'],
  [/carte|livre|page|note|journal|lettre|sceau|registre|dessin/, 'livres papier lois'],
  [/éclat|lumière|miroir|verre|cristal|vitrine|œil|iris/, 'facette phare néon'],
  [/roue|pignon|engrenage|route|chaîne|métal|plaque/, 'train vapeur forge'],
  [/orbite|planète|étoile|lune|espace|vaisseau|aile/, 'lune soleil cadran'],
  [/flamme|feu|étincelle|cendre|démon|crâne/, 'cendre foyer forge'],
  [/circuit|pixel|signe|écran|console|éclair/, 'néon facette horloge']
];
const byKind = {
  armure: 'forge train vapeur', scène: 'chant néon cadran', tenue: 'fil foyer nœud papier',
  mascotte: 'nœud lois jardin', civil: 'livres néon phare', machine: 'vapeur facette train',
  objet: 'forge cadran lune', créature: 'jardin marée rune', ensemble: 'fil nœud chant', écho: 'lois facette chant'
};
const destinations = {
  masterchief: 'marée', player_anchor: 'horloge', arca_mirelle: 'fil', arca_bastion: 'forge',
  arca_nova: 'lune', noble_six: 'train', kelly_087: 'lune', linda_058: 'facette', arbiter: 'forge',
  cortana: 'cadran', cortana_fragment: 'fil', chell: 'lune', glados: 'jardin', doomslayer: 'cendre',
  nyan_cat_classic: 'chant', freeman: 'néon', ripley: 'phare', marcus: 'vapeur', miku: 'chant'
};
export function atelierFor(actor, kind, motif, index) {
  const preferred = destinations[actor.id];
  if (preferred) return ateliers[preferred];
  const options = (affinities.find(([pattern]) => pattern.test(motif))?.[1] || byKind[kind])
    .split(' ').map(key => ateliers[key]).filter(([name]) => name !== actor.universe);
  return options[index % options.length];
}
