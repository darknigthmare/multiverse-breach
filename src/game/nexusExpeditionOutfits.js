import manifest from './originalUniversesManifest.json' with { type: 'json' };

// Each garment fits one specific atlas. Feet are measured in the original
// 256 × 256 cell. The two points follow a seam in the SVG's 200 × 200 viewBox.
const designs = {
  nyra_vale: [239, 82, 63, 104, 75, 'Pèlerine de la Ghostline', 'Ghostline Capelet'],
  jax_rook: [239, 87, 59, 95, 44, 'Plastron des dettes effacées', 'Paid Debts Guard'],
  imani_quell: [241, 71, 55, 80, 44, 'Blouse de la clinique clandestine', 'Underground Clinic Coat'],

  elara_voss: [239, 78, 76, 100, 88, 'Grand col des routes interdites', 'Forbidden Routes Collar'],
  bram_quill: [241, 79, 95, 95, 96, 'Tablier des automates libres', 'Free Automata Apron'],
  merek_flint: [241, 45, 72, 65, 45, 'Épaulières de la Couronne brisée', 'Broken Crown Pauldrons'],

  lio_ferrante: [238, 75, 64, 83, 53, 'Gilet du premier cadran', 'First Dial Waistcoat'],
  brother_ors: [242, 67, 53, 89, 65, 'Étole des heures oubliées', 'Stole of Forgotten Hours'],

  mara_veylan: [239, 51, 46, 75, 51, 'Foulard des deux fronts', 'Scarf of Two Fronts'],
  anton_rook: [241, 38, 69, 48, 50, 'Cuirasse de la locomotive', 'Locomotive Armour'],
  ilya_cross: [242, 43, 77, 82, 82, 'Voilure de nuit', 'Night Flight Mantle'],

  celeste_ray: [239, 53, 67, 68, 56, 'Casaque du laboratoire ouvert', 'Open Laboratory Tunic'],
  nova_bell: [241, 72, 48, 94, 58, 'Combinaison de la ligne lunaire', 'Lunar Express Suit'],
  aura_7: [241, 58, 65, 68, 48, 'Carénage de secours', 'Rescue Shell'],

  nefra_balance: [238, 89, 72, 112, 75, 'Parure des Deux Vérités', 'Regalia of Two Truths'],
  khepri_sen: [240, 60, 50, 87, 46, 'Gorgerin de la Barque solaire', 'Solar Barque Gorget'],
  taset_lioness: [242, 82, 88, 93, 78, 'Mantelet des sables', 'Desert Mantle'],

  aurelia_marcellina: [240, 71, 75, 93, 83, 'Drapé du Feu civique', 'Vestments of the Civic Fire'],
  cassian_varro: [241, 58, 67, 84, 50, 'Cape de la légion dissoute', 'Disbanded Legion Cloak'],
  numa_corvinus: [242, 62, 75, 93, 86, 'Plumage des présages', 'Augur’s Plumage'],

  thaleia_naxos: [241, 75, 81, 94, 68, 'Voile de Naxos', 'Sail of Naxos'],
  melantho_seer: [241, 80, 55, 98, 67, 'Robe des futurs divergents', 'Gown of Diverging Futures'],
  doros_bronzehand: [241, 76, 73, 87, 50, 'Tablier des forges insulaires', 'Island Forge Apron'],

  eira_hrafnsdottir: [242, 58, 72, 86, 54, 'Fourrure du dernier pont', 'Last Bridge Furs'],
  sten_ulfsson: [241, 69, 71, 82, 60, 'Cape du pisteur', 'Tracker’s Cloak'],
  yrsa_rune_binder: [241, 65, 55, 95, 69, 'Tunique des racines gravées', 'Tunic of Carved Roots'],

  killa_mayu: [241, 35, 89, 92, 58, 'Poncho de la route haute', 'High Road Poncho'],
  rumi_illa: [242, 76, 80, 85, 66, 'Cuirasse de pierres jointes', 'Fitted Stone Armour'],
  sumaq_khipu: [241, 97, 54, 112, 45, 'Châle des nœuds de mémoire', 'Memory Knot Shawl'],

  rei_kagetsu: [241, 65, 49, 83, 42, 'Étole des sceaux de papier', 'Paper Seal Stole'],
  aoi_mikazuki: [241, 51, 73, 84, 53, 'Haori du croissant de lune', 'Crescent Moon Haori'],
  daichi_kurogane: [241, 58, 54, 77, 48, 'Écailles de fer rouge', 'Red Iron Scales'],

  lin_yue: [241, 76, 87, 93, 82, 'Soie des décrets célestes', 'Silk of Heavenly Decrees'],
  wei_long: [241, 54, 88, 67, 72, 'Écailles des fleuves', 'River Scales'],
  mei_zhen: [241, 69, 79, 87, 48, 'Habit des messages ancestraux', 'Ancestral Messenger Robe'],

  astra_vey: [243, 59, 69, 91, 45, 'Voûte des premières étoiles', 'Mantle of the First Stars'],
  korun_stoneborn: [243, 55, 64, 61, 39, 'Armure de la montagne-mère', 'Mother Mountain Armour'],
  nyme_first_song: [242, 65, 61, 84, 49, 'Robe des harmonies naissantes', 'Gown of Newborn Harmonies'],

  ysara_flint: [239, 75, 56, 95, 47, 'Écharpe du libre équipage', 'Free Crew Sash'],
  milo_quill: [243, 62, 53, 94, 43, 'Besace des courants impossibles', 'Impossible Currents Satchel'],
  brann_crow: [239, 54, 57, 74, 41, 'Tablier du chantier naval', 'Shipyard Apron'],

  lyra_hexwind: [238, 42, 44, 80, 54, 'Étole des Lois mêlées', 'Stole of Interwoven Laws'],
  orin_vale: [239, 62, 54, 77, 46, 'Tablier du partage', 'Apron of Plenty'],
  nessa_vire: [242, 86, 73, 100, 61, 'Plastron des runes rendues', 'Restored Rune Breastplate'],

  mercy_ash: [240, 61, 86, 96, 65, 'Cape de la passeuse', 'Ferrywoman’s Cloak'],
  azael_vorn: [243, 56, 56, 63, 30, 'Cuirasse du troisième gouffre', 'Third Pit Armour'],
  morcant_bound: [243, 57, 54, 71, 33, 'Surcot du geôlier repenti', 'Penitent Gaoler’s Surcoat'],

  seyra_tal: [241, 27, 42, 76, 64, 'Facettes des petites colonies', 'Facets of the Lesser Colonies'],
  korr_venn: [243, 60, 61, 73, 40, 'Carapace de la trêve', 'Truce Carapace'],
  ixo_9: [243, 46, 43, 84, 49, 'Interfaces du collectif Nym', 'Nym Collective Interfaces'],

  mara_ell: [239, 41, 81, 58, 55, 'Ciré de l’Institut Pelagic', 'Pelagic Institute Oilskin'],
  jonas_mire: [243, 64, 58, 85, 35, 'Ciré du phare de Greywake', 'Greywake Lighthouse Oilskin'],
  oona_vell: [242, 74, 40, 98, 52, 'Châle des cartes de rêve', 'Dream Chart Shawl'],

  aelwen_starbough: [239, 52, 61, 84, 47, 'Cape des sous-bois anciens', 'Elder Grove Cloak'],
  brokk_embervein: [243, 31, 72, 42, 49, 'Tablier du serment reforgé', 'Reforged Oath Apron'],
  goruk_ash_tusk: [243, 32, 61, 58, 29, 'Manteau du chef élu', 'Elected Chief’s Mantle'],

  elise_varenne: [243, 57, 46, 88, 38, 'Uniforme des quatre capitales', 'Four Capitals Uniform'],
  tomas_grey: [243, 61, 52, 84, 37, 'Veste des ingénieurs du Ciel', 'Sky Engineers’ Jacket'],
  safiya_nadir: [243, 62, 78, 84, 50, 'Étole des archives océaniques', 'Oceanic Archive Stole']
};

export const NEXUS_EXPEDITION_OUTFITS = Object.freeze(manifest.universes.flatMap(world =>
  world.heroes.filter(hero => Object.hasOwn(designs, hero.id)).map(hero => {
    const [baseline, x1, y1, x2, y2, fr, en] = designs[hero.id];
    const accent = [hero.secondaryColor, [x1, y1], [x2, y2]];
    return Object.freeze({
      id: 'nexus-outfit-v1:field-' + hero.id, key: hero.id, heroId: hero.id,
      heroName: hero.name, universe: world.universe, collection: 'field',
      name: { fr, en }, fieldPose: { baseline, accent, opacity: .73 },
      src: '/visuals/nexus/expedition/' + hero.id + '.svg',
      nature: 'generated-static-costume', provenance: 'original', category: 'other',
      equippable: true, canonical: false
    });
  })
));
