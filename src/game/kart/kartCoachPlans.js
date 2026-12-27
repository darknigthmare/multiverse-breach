// Original workshops only. The five 5-bit rows are read from the top left.
// Paint and gear options are independent of this permanent coachmaker's mark.
const workshops = Object.create(null);

function atelier(universe, designs) {
  for (const [id, model, fin, mark, fr, en] of designs) {
    workshops[id] = Object.freeze({ id, universe, model, fin, mark: Object.freeze(mark), fr, en });
  }
}

atelier('Nexus de Convergence', [
  ['player_anchor', 'suture', 'arrow', [4, 14, 4, 21, 14], 'Ancre fendue', 'Split anchor'],
  ['arca_mirelle', 'suture-disc', 'fold', [14, 17, 21, 17, 10], 'Boucle de suture', 'Suture loop'],
  ['arca_bastion', 'tank', 'step', [31, 17, 21, 10, 4], 'Écu du rempart', 'Rampart shield'],
  ['arca_nova', 'clockwork', 'blade', [2, 6, 14, 12, 8], 'Éclair des secondes', 'Second hand flash'],
  ['arca_marrow', 'buggy', 'chain', [6, 9, 14, 18, 12], 'Maillon libre', 'Free link'],
  ['arca_sable', 'jeep', 'reed', [12, 18, 15, 1, 7], 'Carte d’Orison', 'Orison chart'],
  ['arca_loom', 'apc', 'fan', [4, 21, 14, 4, 4], 'Antenne tissée', 'Woven aerial'],
  ['arca_tessera', 'crystal', 'fold', [27, 17, 4, 17, 27], 'Fenêtre brisée', 'Broken window'],
  ['arca_quillon', 'truck', 'valve', [4, 14, 4, 31, 17], 'Vanne du relais', 'Relay valve'],
  ['arca_nadir', 'lab-pod', 'radial', [1, 2, 14, 17, 14], 'Sonde des creux', 'Hollow probe'],
  ['arca_elyra', 'crystal', 'blade', [4, 14, 21, 14, 4], 'Prisme ouvert', 'Open prism'],
  ['arca_oryn', 'reliquary', 'sword', [4, 4, 4, 31, 4], 'Lame du serment', 'Oath blade']
]);

atelier('Thalassa Mnémique', [
  ['neris_vale', 'submarine', 'radial', [14, 17, 21, 17, 14], 'Œil du bathyscaphe', 'Bathyscaphe eye'],
  ['oryn_pell', 'submarine', 'valve', [10, 14, 4, 14, 10], 'Clef des marées', 'Tidal wrench'],
  ['sio_lume', 'submarine', 'reed', [4, 14, 27, 14, 4], 'Photophore', 'Photophore']
]);

atelier('Méridien Creux', [
  ['kael_venn', 'clockwork', 'arrow', [14, 21, 23, 17, 14], 'Seconde de cuivre', 'Copper second'],
  ['ysolde_quarz', 'crystal', 'fan', [14, 27, 21, 10, 4], 'Cristal captif', 'Captive quartz'],
  ['bramm_treize', 'truck', 'step', [31, 4, 14, 0, 31], 'Presse des heures', 'Hour press']
]);

atelier('Viridienne Ultime', [
  ['eira_solenne', 'nature', 'fan', [4, 21, 14, 21, 4], 'Fleur du midi', 'Noon flower'],
  ['cael_rhizome', 'nature', 'blade', [3, 5, 14, 20, 24], 'Nervure oblique', 'Slanted vein'],
  ['mousse_noeud', 'nature', 'radial', [14, 31, 17, 4, 14], 'Cercle des spores', 'Spore circle']
]);

atelier('Neon Requiem', [
  ['nyra_vale', 'lightcycle', 'arrow', [7, 5, 7, 4, 12], 'Clef fantôme', 'Ghost key'],
  ['jax_rook', 'muscle-car', 'step', [17, 27, 14, 4, 31], 'Mors de l’intercepteur', 'Interceptor jaws'],
  ['imani_quell', 'lab-pod', 'reed', [14, 4, 10, 31, 14], 'Fiole de néon', 'Neon vial']
]);

atelier('The Aether Crown', [
  ['elara_voss', 'biplane', 'blade', [4, 12, 14, 31, 14], 'Voile corsaire', 'Privateer sail'],
  ['bram_quill', 'biplane', 'fold', [30, 18, 31, 9, 15], 'Feuillets d’altitude', 'High folios'],
  ['merek_flint', 'biplane', 'valve', [5, 2, 8, 30, 15], 'Forge à vapeur', 'Steam forge']
]);

atelier('Meridian Clockwork', [
  ['seraphine_meridius', 'clockwork', 'radial', [14, 21, 29, 17, 14], 'Cadran royal', 'Royal dial'],
  ['lio_ferrante', 'clockwork', 'valve', [4, 14, 27, 14, 10], 'Rouage de laiton', 'Brass gear'],
  ['brother_ors', 'reliquary', 'reed', [14, 17, 21, 14, 31], 'Châsse des heures', 'Hour shrine']
]);

atelier('Iron Tempest', [
  ['mara_veylan', 'tank', 'fan', [14, 17, 4, 14, 17], 'Appel des cendres', 'Ash signal'],
  ['anton_rook', 'train', 'step', [10, 31, 17, 14, 31], 'Traverse diesel', 'Diesel sleeper'],
  ['ilya_cross', 'biplane', 'turbine', [2, 11, 4, 26, 8], 'Gyroscope', 'Gyroscope']
]);

atelier('Helios 56', [
  ['celeste_ray', 'saucer', 'radial', [4, 14, 31, 14, 0], 'Soleil en orbite', 'Orbiting sun'],
  ['nova_bell', 'starfighter', 'turbine', [4, 14, 14, 31, 10], 'Lanceur stellaire', 'Star launcher'],
  ['aura_7', 'lab-pod', 'fold', [7, 13, 8, 13, 7], 'Lune de veille', 'Watch moon']
]);

atelier('Kemet: The Devoured Sun', [
  ['nefra_balance', 'ship', 'step', [4, 31, 21, 31, 4], 'Pesée solaire', 'Solar scales'],
  ['khepri_sen', 'beast', 'fan', [4, 27, 14, 31, 10], 'Ailes de l’aube', 'Wings of dawn'],
  ['taset_lioness', 'beast', 'sword', [21, 21, 21, 10, 4], 'Griffes d’or', 'Golden claws']
]);

atelier('Imperium Aeternum', [
  ['aurelia_marcellina', 'carriage', 'blade', [4, 6, 13, 27, 14], 'Feu du forum', 'Forum fire'],
  ['cassian_varro', 'carriage', 'sword', [30, 22, 30, 16, 16], 'Enseigne libre', 'Free standard'],
  ['numa_corvinus', 'carriage', 'reed', [3, 7, 12, 8, 16], 'Plume des augures', 'Augur quill']
]);

atelier('Aegea: War of the Moirai', [
  ['thaleia_naxos', 'ship', 'fold', [4, 14, 31, 4, 14], 'Navette des îles', 'Island shuttle'],
  ['melantho_seer', 'reliquary', 'radial', [0, 14, 21, 14, 0], 'Œil des fils', 'Eye of threads'],
  ['doros_bronzehand', 'mech', 'valve', [16, 22, 31, 31, 14], 'Main de bronze', 'Bronze hand']
]);

atelier('Nine Realms: Last Twilight', [
  ['eira_hrafnsdottir', 'apc', 'step', [27, 14, 31, 14, 27], 'Neige sur l’écu', 'Snow on the shield'],
  ['sten_ulfsson', 'ship', 'sword', [17, 27, 21, 14, 4], 'Crocs du loup', 'Wolf fangs'],
  ['yrsa_rune_binder', 'ship', 'fold', [20, 22, 31, 13, 5], 'Rune liée', 'Bound rune']
]);

atelier('Tawantinsuyu: The Split Sun', [
  ['killa_mayu', 'hoverboard', 'fan', [14, 21, 14, 0, 31], 'Soleil sur la route', 'Road sun'],
  ['rumi_illa', 'truck', 'step', [4, 14, 4, 14, 31], 'Couronne de pierre', 'Stone crown'],
  ['sumaq_khipu', 'wagon', 'chain', [31, 21, 17, 5, 1], 'Nœuds de mémoire', 'Memory knots']
]);

atelier('Yomi no Kage', [
  ['rei_kagetsu', 'wagon', 'sword', [17, 10, 4, 10, 27], 'Sabres sous la lune', 'Moon swords'],
  ['aoi_mikazuki', 'nature', 'blade', [6, 12, 8, 13, 6], 'Croissant en fleur', 'Crescent bloom'],
  ['daichi_kurogane', 'wagon', 'reed', [14, 31, 21, 31, 4], 'Lanterne de fer', 'Iron lantern']
]);

atelier('Mandate of Nine Heavens', [
  ['lin_yue', 'dragon', 'reed', [4, 14, 21, 14, 10], 'Lanterne du palais', 'Palace lantern'],
  ['wei_long', 'dragon', 'blade', [17, 17, 10, 14, 4], 'Cornes du fleuve', 'River horns'],
  ['mei_zhen', 'carriage', 'step', [14, 31, 4, 31, 14], 'Sceau du bureau', 'Bureau seal']
]);

atelier('Mythos Primordia', [
  ['astra_vey', 'crystal', 'radial', [4, 31, 14, 10, 17], 'Étoile des origines', 'First star'],
  ['korun_stoneborn', 'beast', 'step', [4, 14, 27, 17, 31], 'Mont primordial', 'Primal mountain'],
  ['nyme_first_song', 'nature', 'reed', [7, 5, 5, 29, 24], 'Première note', 'First note']
]);

atelier('The Crownless Sea', [
  ['ysara_flint', 'ship', 'sword', [14, 31, 17, 21, 31], 'Coffre des écumes', 'Sea chest'],
  ['milo_quill', 'ship', 'fold', [21, 31, 21, 31, 21], 'Grille du cartographe', 'Chart grid'],
  ['brann_crow', 'ship', 'radial', [10, 4, 14, 21, 4], 'Œil du guetteur', 'Lookout eye']
]);

atelier('Aetherion: Seven Laws of Magic', [
  ['lyra_hexwind', 'book', 'fold', [17, 27, 21, 21, 14], 'Livre des lois', 'Book of laws'],
  ['orin_vale', 'cauldron', 'valve', [14, 10, 10, 17, 31], 'Cornue de voyage', 'Travel retort'],
  ['nessa_vire', 'motorbike', 'arrow', [4, 6, 31, 12, 4], 'Contresceau de route', 'Road counterseal']
]);

atelier('Infernum: Nine Pits', [
  ['mercy_ash', 'ship', 'chain', [14, 17, 16, 21, 10], 'Chaîne ouverte', 'Unbound chain'],
  ['azael_vorn', 'muscle-car', 'turbine', [17, 17, 21, 27, 14], 'Fournaise jumelle', 'Twin furnace'],
  ['morcant_bound', 'tank', 'chain', [14, 17, 31, 27, 31], 'Verrou de fosse', 'Pit lock']
]);

atelier('Ilyr Concordat', [
  ['seyra_tal', 'saucer', 'blade', [3, 14, 21, 14, 24], 'Anneau du pacte', 'Pact ring'],
  ['korr_venn', 'mech', 'turbine', [14, 21, 31, 10, 4], 'Écu de couvée', 'Brood shield'],
  ['ixo_9', 'lab-pod', 'reed', [21, 21, 31, 4, 14], 'Chœur de veille', 'Watch choir']
]);

atelier('The Drowned Testament', [
  ['mara_ell', 'submarine', 'fan', [14, 21, 31, 21, 17], 'Cloche des profondeurs', 'Deep bell'],
  ['jonas_mire', 'submarine', 'step', [18, 30, 4, 15, 9], 'Conduites jumelles', 'Twin pipes'],
  ['oona_vell', 'submarine', 'fold', [4, 10, 17, 0, 21], 'Voix sous les eaux', 'Drowned voices']
]);

atelier('Valedor: The Shattered Crown', [
  ['aelwen_starbough', 'nature', 'arrow', [2, 5, 14, 20, 8], 'Flèche de feuille', 'Leaf arrow'],
  ['brokk_embervein', 'minecart', 'valve', [4, 10, 31, 14, 31], 'Enclume ardente', 'Burning anvil'],
  ['goruk_ash_tusk', 'wagon', 'sword', [17, 17, 17, 27, 4], 'Défenses de cendre', 'Ash tusks']
]);

atelier('Aevum Fracture', [
  ['elise_varenne', 'clockwork', 'fold', [31, 10, 4, 10, 31], 'Sablier des archives', 'Archive hourglass'],
  ['tomas_grey', 'jeep', 'fan', [17, 4, 14, 4, 17], 'Quatre minuits', 'Four midnights'],
  ['safiya_nadir', 'lab-pod', 'turbine', [1, 14, 20, 14, 1], 'Orbite du temps', 'Time orbit']
]);

export function coachPlan(spec) {
  if (!spec || spec.sourceLocked || spec.sourceSceneId
    || spec.vehicleIdentity?.sourceKind !== 'original-universe-design') return null;
  const plan = workshops[spec.heroId];
  return plan && spec.universe === plan.universe && spec.vehicleIdentity.model === plan.model ? plan : null;
}
