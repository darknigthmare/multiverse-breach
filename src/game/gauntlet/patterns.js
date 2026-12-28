// Longitudinal sections of the raised side guards. Heights run from
// knuckles to wrist. The tool, cuffs, colours and workshop stamp are separate.
const drawings = Object.create(null);

function series(universe, rows) {
  for (const [id, curve, inset, fr, en] of rows) {
    drawings[id] = Object.freeze({id, universe, curve, inset, fr, en});
  }
}

series('Nexus de Convergence', [
  ['player_anchor', '743151347', 'fluke', 'Ancre à deux pattes', 'Twin flukes'],
  ['arca_mirelle', '135242531', 'seam', 'Suture du Voile', 'Veil stitch'],
  ['arca_bastion', '125667652', 'wall', 'Rempart de l’Atrium', 'Atrium bulwark'],
  ['arca_nova', '121371251', 'beam', 'Ping de Trame', 'Weave ping'],
  ['arca_marrow', '753201456', 'tooth', 'Sceau tranché', 'Severed seal'],
  ['arca_sable', '122357532', 'dial', 'Balise d’Orison', 'Orison beacon'],
  ['arca_loom', '362526362', 'seam', 'Ligne de vie', 'Lifeline'],
  ['arca_tessera', '163502471', 'prism', 'Deux éclats contradictoires', 'Two conflicting shards'],
  ['arca_quillon', '315555513', 'folio', 'Contre-registre', 'Counter-ledger'],
  ['arca_nadir', '754202457', 'beam', 'Couloir de la Ligne sûre', 'Safe line channel'],
  ['arca_elyra', '141605141', 'prism', 'Glyphe de refus', 'Glyph of refusal'],
  ['arca_oryn', '722252227', 'tooth', 'Garde de la Route X', 'Route X guard']
]);

series('Thalassa Mnémique', [
  ['neris_vale', '136764212', 'dial', 'Pavillon du sonar mnémique', 'Mnemonic sonar bell'],
  ['oryn_pell', '753335551', 'fluke', 'Étrave de pression', 'Pressure prow'],
  ['sio_lume', '241523162', 'reed', 'Écho découpé', 'Split echo']
]);
series('Méridien Creux', [
  ['kael_venn', '742116321', 'tooth', 'Revers de minute', 'Minute riposte'],
  ['ysolde_quarz', '234575432', 'seam', 'Œil du fil chronal', 'Chronal thread eye'],
  ['bramm_treize', '245545542', 'wall', 'Bouclier des arriérés', 'Arrears shield']
]);
series('Viridienne Ultime', [
  ['eira_solenne', '153474351', 'leaf', 'Corolle de photosphère', 'Photosphere corolla'],
  ['cael_rhizome', '732154321', 'leaf', 'Biseau de greffe', 'Grafting bevel'],
  ['mousse_noeud', '253151352', 'bead', 'Spores en symbiose', 'Symbiotic spores']
]);
series('Neon Requiem', [
  ['nyra_vale', '711143421', 'beam', 'Clef de mémoire Ghostline', 'Ghostline memory key'],
  ['jax_rook', '666544322', 'wall', 'Carbone de récupération', 'Salvaged carbon'],
  ['imani_quell', '142666241', 'bead', 'Nacelle des implants', 'Implant cradle']
]);
series('The Aether Crown', [
  ['elara_voss', '123456721', 'fluke', 'Voile des quartiers bas', 'Lower district sail'],
  ['bram_quill', '442145621', 'dial', 'Clef de l’automate libre', 'Free automaton key'],
  ['merek_flint', '226663445', 'wall', 'Piston de la grande chaudière', 'Great boiler piston']
]);
series('Meridian Clockwork', [
  ['seraphine_meridius', '712345432', 'dial', 'Échappement des minutes libres', 'Free minute escapement'],
  ['lio_ferrante', '515252516', 'tooth', 'Dent de réglage', 'Tuning tooth'],
  ['brother_ors', '753222357', 'reed', 'Battant des heures perdues', 'Lost hour clapper']
]);
series('Iron Tempest', [
  ['mara_veylan', '126124171', 'beam', 'Antenne de l’ordre zéro', 'Order zero aerial'],
  ['anton_rook', '445156511', 'wall', 'Traverse du train blindé', 'Armoured train sleeper'],
  ['ilya_cross', '764210345', 'fluke', 'Hélice de nuit', 'Night propeller']
]);
series('Helios 56', [
  ['celeste_ray', '134676431', 'dial', 'Couronne gamma', 'Gamma corona'],
  ['nova_bell', '654321372', 'beam', 'Comète de Tomorrowville', 'Tomorrowville comet'],
  ['aura_7', '355676553', 'prism', 'Dôme de sauvegarde', 'Safeguard dome']
]);
series('Kemet: The Devoured Sun', [
  ['nefra_balance', '253171352', 'bead', 'Balance des deux vérités', 'Scales of the two truths'],
  ['khepri_sen', '164545461', 'leaf', 'Élytres du scarabée d’aube', 'Dawn scarab wings'],
  ['taset_lioness', '714162421', 'tooth', 'Crinière du midi', 'Noon mane']
]);
series('Imperium Aeternum', [
  ['aurelia_marcellina', '154273651', 'leaf', 'Flamme civique', 'Civic flame'],
  ['cassian_varro', '655464556', 'wall', 'Ligne sans empereur', 'Leaderless line'],
  ['numa_corvinus', '146352421', 'reed', 'Penne des deux horizons', 'Feather of two horizons']
]);
series('Aegea: War of the Moirai', [
  ['thaleia_naxos', '621111246', 'seam', 'Fil du retour', 'Thread of return'],
  ['melantho_seer', '153626351', 'prism', 'Quatrième choix', 'Fourth choice'],
  ['doros_bronzehand', '155665532', 'dial', 'Matrice des cent boucliers', 'Hundred shield die']
]);
series('Nine Realms: Last Twilight', [
  ['eira_hrafnsdottir', '655444556', 'wall', 'Pont de Midgard', 'Midgard span'],
  ['sten_ulfsson', '721404127', 'tooth', 'Crocs du pisteur', 'Tracker fangs'],
  ['yrsa_rune_binder', '617121716', 'seam', 'Issue entre les racines', 'Path between roots']
]);
series('Tawantinsuyu: The Split Sun', [
  ['killa_mayu', '123665421', 'fluke', 'Relais de la route haute', 'High road relay'],
  ['rumi_illa', '225557733', 'wall', 'Pierres sans mortier', 'Dry stone courses'],
  ['sumaq_khipu', '361452173', 'bead', 'Nœuds des noms retrouvés', 'Knots of recovered names']
]);
series('Yomi no Kage', [
  ['rei_kagetsu', '412345671', 'folio', 'Calendrier des cent esprits', 'Hundred spirit calendar'],
  ['aoi_mikazuki', '753211136', 'fluke', 'Croissant des trois miroirs', 'Three mirror crescent'],
  ['daichi_kurogane', '146464641', 'wall', 'Ferrure de la parade nocturne', 'Night parade fitting']
]);
series('Mandate of Nine Heavens', [
  ['lin_yue', '723364231', 'reed', 'Pinceau de cinabre', 'Cinnabar brush'],
  ['wei_long', '643214653', 'fluke', 'Cornes des fleuves réunis', 'Horns of the joined rivers'],
  ['mei_zhen', '354676453', 'folio', 'Tablettes du retour', 'Tablets of return']
]);
series('Mythos Primordia', [
  ['astra_vey', '145272541', 'prism', 'Astrolabe de l’Avant-Monde', 'Before-world astrolabe'],
  ['korun_stoneborn', '123377531', 'wall', 'Strates de la première montagne', 'First mountain strata'],
  ['nyme_first_song', '214271562', 'reed', 'Cordes du premier chant', 'First song strings']
]);
series('The Crownless Sea', [
  ['ysara_flint', '765422234', 'fluke', 'Sabord sans pavillon', 'Flagless gunport'],
  ['milo_quill', '142373241', 'dial', 'Compas des courants impossibles', 'Compass of impossible currents'],
  ['brann_crow', '556765443', 'wall', 'Varangue du pont inférieur', 'Lower deck timber']
]);
series('Aetherion: Seven Laws of Magic', [
  ['lyra_hexwind', '765313567', 'folio', 'Feuillets des sept lois', 'Leaves of the seven laws'],
  ['orin_vale', '136662441', 'bead', 'Flacons du partage', 'Shared catalyst flasks'],
  ['nessa_vire', '761357121', 'tooth', 'Septième verrou brisé', 'Broken seventh lock']
]);
series('Infernum: Nine Pits', [
  ['mercy_ash', '753120154', 'seam', 'Maillon des sans-contrat', 'Uncontracted link'],
  ['azael_vorn', '642716254', 'tooth', 'Scories du troisième gouffre', 'Third pit slag'],
  ['morcant_bound', '452641524', 'bead', 'Chaînes du geôlier', 'Jailer’s chains']
]);
series('Ilyr Concordat', [
  ['seyra_tal', '164373461', 'prism', 'Cristal des cinq peuples', 'Five peoples crystal'],
  ['korr_venn', '662552661', 'wall', 'Six appuis draxid', 'Six Draxid braces'],
  ['ixo_9', '162535261', 'bead', 'Nœuds du chœur Nym', 'Nym choir nodes']
]);
series('The Drowned Testament', [
  ['mara_ell', '231676132', 'beam', 'Lampe de fréquence Pelagic', 'Pelagic frequency lamp'],
  ['jonas_mire', '754222244', 'fluke', 'Griffe du quai de Greywake', 'Greywake quay hook'],
  ['oona_vell', '115724151', 'dial', 'Boussole du rivage absent', 'Compass of the missing shore']
]);
series('Valedor: The Shattered Crown', [
  ['aelwen_starbough', '723534221', 'leaf', 'Empennage des sept royaumes', 'Seven kingdoms fletching'],
  ['brokk_embervein', '655116664', 'wall', 'Enclume des serments', 'Oath anvil'],
  ['goruk_ash_tusk', '741232147', 'tooth', 'Défenses des clans', 'Clan tusks']
]);
series('Aevum Fracture', [
  ['elise_varenne', '161717161', 'folio', 'Façades des quatre capitales', 'Four capital façades'],
  ['tomas_grey', '664433211', 'wall', 'Échafaud de dépose', 'Dismantling scaffold'],
  ['safiya_nadir', '123704531', 'prism', 'Sources contradictoires', 'Conflicting sources']
]);

export function gauntletPattern(item) {
  const pattern = drawings[item?.heroId];
  if (!pattern || pattern.universe !== item.universe || item.sourceLocked || item.sourceSceneId
    || item.id !== 'nexus-crossing-v1:' + pattern.id + (item.guest ? ':cross' : ':home')) return null;
  return pattern;
}
