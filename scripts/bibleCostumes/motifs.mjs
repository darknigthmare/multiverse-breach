// Un motif de conception par identifiant de jeu. Un motif peut évoquer un rôle,
// une scène ou une forme. Il ne certifie pas la ressemblance du portrait.
// La coupe ne change ni l’espèce ni le statut de combat de la fiche.
export const motifs = {
  player_anchor: ["armure", "projection cyan du gantelet gauche"],

  // Nexus de Convergence
  arca_mirelle: ["tenue", "fil de suture et trèfle de cartes"],
  arca_bastion: ["armure", "arc de l’Atrium"],
  arca_nova: ["tenue", "grille de parallaxe"],
  arca_marrow: ["armure", "cœur de creuset"],
  arca_sable: ["tenue", "rose des passages"],
  arca_loom: ["tenue", "boucle de fil de laiton"],
  arca_tessera: ["tenue", "éclat de vitrail"],
  arca_quillon: ["tenue", "ruban de registre"],
  arca_nadir: ["tenue", "courbe de sonde"],
  arca_elyra: ["tenue", "deux ailes de papier"],
  arca_oryn: ["tenue", "plaques de noms"],

  // Gears of War
  marcus: ["armure", "cran d’engrenage et nœud de bandana"],
  dom: ["armure", "deux maillons de fraternité"],
  cole: ["armure", "cercle de stade"],
  baird: ["armure", "double verre de mécanicien"],
  anya_stroud: ["armure", "canal de transmission"],
  hoffman_cog: ["armure", "insigne de commandement"],
  carmine_cog: ["armure", "rainures de casque"],
  kait_diaz: ["armure", "pendentif à deux faces"],

  // Halo
  masterchief: ["armure", "anneau brisé et 117"],
  arbiter: ["armure", "ogive de cérémonie"],
  johnson: ["tenue", "galon de vétéran"],
  cortana: ["écho", "cascade de données bleues"],
  noble_six: ["armure", "six entailles du Noble"],
  buck_odst: ["armure", "capsule de largage"],
  kelly_087: ["armure", "trois foulées du 087"],
  linda_058: ["armure", "fil de mire du 058"],
  cortana_fragment: ["écho", "pixel cyan en suspension"],
  buck: ["armure", "constellation de l’escouade Alpha"],

  // Alien
  ripley: ["tenue", "orbite du Nostromo"],
  hicks: ["armure", "plaque de section"],
  bishop: ["civil", "circuit de diagnostic"],
  dallas_alien: ["tenue", "cap de remorquage"],
  parker_alien: ["tenue", "joint de machine"],
  lambert_alien: ["tenue", "route stellaire"],
  newt_aliens: ["civil", "étoile de veilleuse"],
  ash_alien: ["civil", "fiche scientifique"],
  amanda_ripley: ["tenue", "fréquence du Sébastopol"],

  // Predator
  predator: ["armure", "feuille de jungle ajourée"],
  city_hunter: ["armure", "pavage de métropole"],
  dutch: ["tenue", "camouflage de feuillage"],
  anna_predator: ["civil", "sentier de forêt"],
  billy_predator: ["tenue", "empreinte de piste"],
  mac_predator: ["tenue", "écume de chaleur"],
  harrigan_predator: ["tenue", "badge de Los Angeles"],
  greyback_yautja: ["armure", "anneau d’ancien"],
  naru: ["tenue", "trace de pas dans les herbes"],
  harrigan_p2_core: ["tenue", "plan de ruelles"],
  royce_predators_core: ["tenue", "parachute déployé"],

  // Resident Evil
  leon: ["tenue", "écusson de Raccoon City"],
  jill: ["tenue", "étoile de béret"],
  wesker: ["tenue", "verres noirs en miroir"],
  chris_redfield: ["tenue", "crête de l’unité spéciale"],
  claire_redfield: ["tenue", "aile de motard"],
  ada_wong: ["tenue", "ruban rouge noué"],
  rebecca_chambers: ["civil", "feuille de soin"],
  barry_burton: ["tenue", "médaillon de famille"],
  carlos_oliveira: ["tenue", "boucle de treuil"],

  // Silent Hill
  pyramidhead: ["créature", "triangle de métal oxydé"],
  james_s: ["tenue", "lettre dans la brume"],
  heather: ["tenue", "lapin de manège"],
  harry_mason: ["tenue", "carte de rues lacunaires"],
  alessa_gillespie: ["écho", "sept lignes de cendre"],
  maria_sh2: ["tenue", "papillon de nuit"],
  cybil_bennett: ["tenue", "insigne de patrouille"],
  claudia_wolf: ["tenue", "clocher de l’ordre"],

  // Dino Crisis
  regina: ["tenue", "mèche rouge et alvéole"],
  dylan: ["armure", "feuille fossile du TRAT"],
  rick_dc: ["civil", "console d’Ibis"],
  gail_dc: ["tenue", "code du SORT"],
  paula_dc2: ["civil", "branche temporelle"],
  dr_kirk: ["civil", "éprouvette de Third Energy"],
  david_dc2: ["tenue", "empreinte d’Edward City"],
  david_folk_dc2: ["tenue", "balise du convoi perdu"],

  // The Matrix
  neo: ["tenue", "code en chute"],
  trinity: ["tenue", "courbe de moto"],
  morpheus: ["tenue", "verres ronds réfléchissants"],
  agent_smith: ["tenue", "série de copies"],
  niobe_matrix: ["tenue", "sillage du Logos"],
  tank_matrix: ["civil", "prise de liaison"],
  oracle_matrix: ["civil", "spirale de biscuit"],
  niobe: ["tenue", "virage d’aéroglisseur"],
  link_matrix: ["civil", "fiche de connexion"],
  seraph: ["tenue", "aile de portier"],

  // Stargate
  oneill: ["tenue", "chevron terrestre"],
  tealc: ["tenue", "symbole frontal Jaffa"],
  sam_carter: ["tenue", "diagramme de vortex"],
  daniel_jackson: ["civil", "cartouche de traduction"],
  hammond_sgc: ["civil", "anneau du commandement"],
  vala_mal_doran: ["tenue", "pièce de contrebande"],
  cam_mitchell: ["tenue", "ailes du SGC"],
  hammond: ["civil", "grille de briefing"],
  cameron_mitchell: ["tenue", "orbite du F-302"],
  bratac: ["tenue", "fronton du maître Jaffa"],

  // Half-Life
  freeman: ["armure", "lambda ambre du HEV"],
  barney: ["armure", "badge de vigile"],
  shephard: ["armure", "écusson HECU"],
  alyx_vance: ["tenue", "câble multibrin"],
  eli_vance: ["civil", "articulation d’atelier"],
  kleiner: ["civil", "verres du laboratoire"],
  vortigaunt_ally: ["créature", "iris vortigaunt"],
  dog_hl2: ["machine", "rotule de récupération"],

  // Portal
  chell: ["tenue", "ellipses jumelles"],
  atlas: ["machine", "sphère à iris bleu"],
  pbody: ["machine", "ovale à iris orange"],
  glados: ["machine", "segments de suspension"],
  wheatley: ["machine", "cœur de personnalité"],
  cave_johnson: ["civil", "gel d’essai"],
  caroline_portal: ["civil", "dossier de direction"],
  doug_rattmann: ["civil", "cube dessiné au mur"],
  glados_core: ["objet", "œil de pomme de terre"],
  cave_johnson_echo: ["écho", "onde d’enregistrement"],

  // Metal Gear
  snake: ["tenue", "nœud de bandana"],
  raiden: ["armure", "facettes de cyborg"],
  otacon: ["civil", "lunettes de laboratoire"],
  meryl_mgs: ["tenue", "écusson d’unité"],
  liquid_snake: ["tenue", "deux hélices jumelles"],
  the_boss_mgs: ["tenue", "suture sinueuse"],
  ocelot_mgs: ["tenue", "étoile d’éperon"],
  gray_fox: ["armure", "œilleton de renard"],
  big_boss: ["tenue", "bandeau de vétéran"],

  // Payday
  dallas: ["tenue", "masque étoilé"],
  wolf_pd: ["tenue", "loup dissymétrique"],
  hoxton: ["tenue", "masque fêlé"],
  chains_pd: ["tenue", "maillons de masque"],
  houston_pd: ["tenue", "drapeau de clown"],
  clover_pd: ["tenue", "trèfle à quatre feuilles"],
  bain_pd: ["écho", "onde de coordination"],

  // Vocaloid
  miku: ["scène", "couettes turquoise et 01"],
  rin: ["scène", "grand nœud blanc"],
  luka: ["scène", "boucle rose et or"],
  len: ["scène", "mèche en pointe jaune"],
  meiko: ["scène", "micro sur fond rouge"],
  kaito: ["scène", "pli d’écharpe bleue"],
  gumi: ["scène", "lunettes sur fond vert"],

  // Yu-Gi-Oh
  yugi: ["tenue", "pyramide du Puzzle"],
  kaiba: ["tenue", "trois profils de dragon"],
  joey: ["tenue", "œil de dragon rouge"],
  tea_ygo: ["tenue", "pas de danse"],
  bakura_ygo: ["tenue", "anneau du Millénium"],
  mai_ygo: ["tenue", "plume de harpie"],
  pegasus_ygo: ["tenue", "œil de carte"],
  atem: ["tenue", "cartouche du Pharaon"],
  tea_gardner: ["tenue", "amitié tracée en cercle"],
  mai_valentine: ["tenue", "éventail de cartes"],

  // Guilty Gear
  solbadguy: ["tenue", "boucle de feu"],
  ky: ["tenue", "croix d’éclair"],
  may_gg: ["tenue", "ancre de marine"],
  dizzy_gg: ["tenue", "ailes opposées"],
  millia_gg: ["tenue", "mèche en ruban"],
  axl_gg: ["tenue", "horloge à contretemps"],
  baiken_gg: ["tenue", "pétale et bandeau"],
  baiken: ["tenue", "cicatrice sur fleur"],
  millia_rage: ["tenue", "spirale de chevelure"],

  // BlazBlue
  ragna: ["tenue", "cran de grimoire"],
  jin: ["tenue", "cristal de givre"],
  noel: ["tenue", "béret à galons"],
  rachel_bb: ["tenue", "parasol à volants"],
  hazama_bb: ["tenue", "serpent sous chapeau"],
  tsubaki_bb: ["tenue", "page à sceau"],
  hakumen_bb: ["armure", "masque blanc sans yeux"],
  rachel_alucard: ["tenue", "chauve-souris de salon"],
  hakumen: ["armure", "perles de l’unité blanche"],
  hazama: ["tenue", "chaîne en S"],

  // Slender Man
  survivor: ["civil", "page de forêt"],
  masky: ["tenue", "ovale de masque"],
  hoody: ["tenue", "capuche en négatif"],
  kate_slender: ["civil", "note manuscrite"],
  lauren_slender: ["civil", "cadre de caméra"],
  charlie_slender: ["civil", "branche calcinée"],
  charlie_matheson: ["écho", "silhouette entre deux pins"],

  // Chucky
  andy: ["civil", "boîte de jouet"],
  tiffany: ["tenue", "broche de mariée"],
  glen: ["mascotte", "deux mèches de poupée"],
  kyle_chucky: ["civil", "visière de casquette"],
  nica_chucky: ["civil", "roue étoilée"],
  jake_chucky: ["civil", "assemblage de sculpture"],
  nica_pierce: ["civil", "rayon de fauteuil"],
  jake_wheeler: ["civil", "visage de bric-à-brac"],
  tiffany_human_bride: ["tenue", "bouquet sous voile"],
  tiffany_human_wedding: ["tenue", "dentelle noire"],
  tiffany_human_all_black_1998: ["tenue", "rose ton sur ton"],
  tiffany_voluptuous_original_au: ["tenue", "perle de cérémonie"],
  tiffany_leather_jacket_bride_1998: ["mascotte", "revers de cuir sur dentelle"],
  tiffany_dark_haired_wedding_belle_au: ["mascotte", "mèche sombre sur voile"],
  tiffany_burned_bald_damage_au: ["mascotte", "craquelure de porcelaine"],
  tiffany_human_two_piece_bikini_au: ["tenue", "double bande de plage"],
  tiffany_doll_two_piece_bikini_au: ["mascotte", "rayure de poupée de plage"],
  tiffany_street_siren_au: ["tenue", "néon de rue"],
  tiffany_synthetic_companion_doll_au: ["mascotte", "charnière de résine"],
  tiffany_leather_mistress_au: ["tenue", "attache de cuir mat"],
  tiffany_street_siren_doll_au: ["mascotte", "éclat de lampadaire"],
  tiffany_synthetic_companion_doll_form_au: ["mascotte", "joint moulé en résine"],
  tiffany_leather_mistress_doll_au: ["mascotte", "boucle de cuir miniature"],
  jennifer_tilly_seed: ["scène", "bobine de tournage"],
  jennifer_tilly_seed_glamour: ["scène", "étoile de première"],

  // Hellraiser
  kirsty: ["tenue", "cube à volets"],
  female_cenobite: ["créature", "ligne de col verticale"],
  butterball: ["créature", "cercle de verre sombre"],
  pinhead: ["créature", "quadrillage régulier"],
  chatterer: ["créature", "zigzag de mâchoire"],
  julia_cotton: ["tenue", "miroir de salon"],
  joey_summerskill: ["civil", "ruban de reportage"],
  riley_mckendry: ["tenue", "cube à étages"],
  the_priest_2022: ["créature", "rosace de géométrie pâle"],

  // Mass Effect
  shepard: ["armure", "double bande N7"],
  garrus: ["armure", "profil de visière turienne"],
  liara: ["tenue", "arc de données asari"],
  tali: ["armure", "filigrane de capuche quarienne"],
  wrex: ["armure", "crête de krogan"],
  ashley_williams: ["armure", "galon de l’Alliance"],
  mordin: ["civil", "éprouvette de généticien"],

  // Fallout
  valtweller: ["tenue", "couture d’abri"],
  paladin: ["armure", "rivets de confrérie"],
  nick_v: ["tenue", "revers de détective"],
  dogmeat: ["créature", "empreinte canine"],
  piper_wright: ["civil", "feuille de journal"],
  preston_garvey: ["tenue", "étoile des Miliciens"],
  boone_fnv: ["tenue", "pli de béret rouge"],
  courier_six: ["tenue", "sixième cachet de courrier"],
  lone_wanderer: ["tenue", "piste du vagabond"],

  // Doom
  doomslayer: ["armure", "glyphe de la Praetor"],
  hayden: ["machine", "châssis angulaire"],
  doom_marine: ["armure", "écu de l’UAC"],
  vega_doom: ["écho", "flux du noyau"],
  night_sentinel: ["armure", "écusson de sentinelle"],
  doom_marine_classic: ["armure", "découpe de casque classique"],
  vega: ["écho", "orbite de calcul"],
  betrayer_doom: ["armure", "sceau brisé des sentinelles"],

  // Harry Potter
  harry: ["tenue", "éclair et verres ronds"],
  hermione: ["tenue", "pages de bibliothèque"],
  ron: ["tenue", "cavalier d’échecs"],
  harry_potter: ["tenue", "vif d’or en vol"],
  hermione_granger: ["tenue", "retourneur en sablier"],
  ron_weasley: ["tenue", "motif de tricot familial"],
  dumbledore: ["tenue", "demi-lunes jumelles"],
  sirius_black: ["tenue", "empreinte de grand chien"],
  snape: ["tenue", "feuille de potion"],
  voldemort: ["tenue", "spirale serpentine"],
  neville: ["tenue", "pousse de mandragore"],

  // Star Wars
  luke: ["tenue", "soleils de Tatooine"],
  vader: ["armure", "panneau de plastron noir"],
  han_solo: ["tenue", "rail de cargo"],
  ahsoka_padawan: ["tenue", "chevrons de padawan"],
  ahsoka_adult: ["tenue", "marques blanches de Togruta"],
  aayla_secura: ["tenue", "courbe de lekku"],
  darth_revan: ["armure", "masque à ligne rouge"],
  darth_talon: ["tenue", "volute écarlate"],
  leia_organa: ["tenue", "spirales jumelles"],
  obi_wan: ["tenue", "pli de robe Jedi"],
  yoda: ["tenue", "petite branche de Dagobah"],
  darth_maul: ["tenue", "pointes de couronne"],
  leia: ["tenue", "tresse de sénatrice"],
  obiwan: ["tenue", "barbe en pointe"],
  ahsoka: ["tenue", "triangles de Mandalore"],

  // Le Cinquième Element
  korben: ["tenue", "damier de taxi"],
  leeloo: ["tenue", "bande orange du cinquième élément"],
  ruby_rhod: ["scène", "onde de micro et taches"],
  zorg: ["tenue", "mèche asymétrique"],
  cornelius: ["civil", "cercle des éléments"],
  munro_fifth: ["tenue", "insigne de flotte"],
  vito_cornelius: ["civil", "rouleau de prophétie"],
  diva_plavalaguna: ["scène", "note bleue d’opéra"],
  david_fifth: ["civil", "quatre pierres en carré"],

  // Scary Movie
  cindy: ["tenue", "combiné de téléphone"],
  shorty: ["tenue", "volute de comédie"],
  brenda_meeks: ["tenue", "cadre de cinéma"],
  ray_wilkins: ["tenue", "maillot d’équipe"],
  doofy: ["tenue", "badge décalé"],
  gail_hailstorm: ["civil", "micro de reportage"],

  // Dead Space
  isaac: ["armure", "nervures du RIG"],
  carver: ["armure", "sillons d’armure rouge"],
  ellie: ["tenue", "lunette de pilotage"],
  nicole_brennan: ["civil", "feuille de consultation"],
  zach_hammond: ["armure", "module de sécurité"],
  kendra_daniels: ["civil", "écran d’interface"],
  hammond_ds: ["armure", "badge de l’Ishimura"],

  // Rick & Morty
  rick: ["tenue", "spirale de portail"],
  morty: ["tenue", "disque jaune du duo"],
  summer: ["tenue", "écran de poche"],
  birdperson: ["mascotte", "plume d’épaule"],
  beth_smith: ["civil", "empreinte de sabot"],
  mr_meeseeks: ["mascotte", "bouton bleu"],
  jerry_smith: ["civil", "cravate de bureau"],
  space_beth: ["armure", "orbite dissidente"],

  // Digital Circus
  pomni: ["mascotte", "quartiers de bonnet bicolore"],
  jax: ["mascotte", "oreilles de lapin"],
  caine: ["mascotte", "éclat de sourire"],
  ragatha: ["mascotte", "bouton cousu"],
  kinger: ["objet", "tour d’échiquier"],
  gangle: ["objet", "deux masques sur ruban"],
  zooble: ["objet", "formes dépareillées"],

  // Digimon
  taichi: ["ensemble", "soleil du courage"],
  matt: ["ensemble", "crête de l’amitié"],
  izzy: ["ensemble", "aile de scarabée"],
  sora_biyomon: ["ensemble", "plume de l’amour"],
  mimi_palmon: ["ensemble", "fleur de sincérité"],
  joe_gomamon: ["ensemble", "vague de fiabilité"],
  kari_gatomon: ["ensemble", "étoile de lumière"],
  tk_patamon: ["ensemble", "ailes de l’espoir"],

  // Rosario + Vampire
  tsukune: ["tenue", "fermoir de rosaire"],
  kurumu: ["tenue", "ailes de nuit"],
  tsukune_aono: ["tenue", "carnet de lycée"],
  yukari_rv: ["tenue", "pointe de chapeau"],
  mizore_rv: ["tenue", "flocon en losange"],
  gin_rv: ["tenue", "empreinte de loup"],
  mizore_shirayuki: ["tenue", "cristal de neige"],
  yukari_sendo: ["tenue", "étoile de sorcière"],
  gin_morioka: ["tenue", "lune de journal"],

  // Negima
  negi: ["tenue", "cahier de professeur"],
  asuna: ["tenue", "clochettes jumelles"],
  evangeline: ["tenue", "croissant de glace"],
  konoka_negima: ["civil", "fleur de soin"],
  setsuna_negima: ["tenue", "plume blanche"],
  nodoka_negima: ["civil", "pages du journal"],
  konoka_konoe: ["civil", "broderie du sanctuaire"],
  setsuna_sakurazaki: ["tenue", "aile du sabre"],
  kotaro_inugami_hero: ["tenue", "oreilles canines"],

  // Ghost in the Shell
  motoko: ["tenue", "tracé de plongeon optique"],
  batou: ["tenue", "double lentille"],
  togusa: ["tenue", "insigne de la Section 9"],
  aramaki: ["civil", "arbre de commandement"],
  saito_gits: ["tenue", "œil d’interface"],
  ishikawa_gits: ["civil", "grille de données"],
  tachikoma: ["machine", "pattes articulées bleues"],
  tachikoma_unit: ["machine", "dôme de mémoire collective"],

  // Mad Max
  max: ["tenue", "route à l’horizon"],
  furiosa: ["tenue", "joint de prothèse"],
  nux: ["tenue", "volant rayonnant"],
  toast_mm: ["civil", "compte de ravitaillement"],
  capable_mm: ["civil", "étoffe du convoi"],
  chumbucket_mm: ["tenue", "roue de mécanicien"],
  goose_mm: ["tenue", "blason de route"],
  feral_kid: ["civil", "courbe de boomerang"],
  praetorian_jack: ["tenue", "grille de cabine"],

  // Unreal
  unreal_1998_gina: ["armure", "éclat de prison orbitale"],
  unreal_1998_dante: ["armure", "faille de Na Pali"],
  unreal_1998_kurgan: ["armure", "roc en suspension"],

  // Saw
  adam_stanheight: ["civil", "négatif de photo"],
  lawrence_gordon: ["civil", "plis de blouse"],
  detective_tapp: ["tenue", "fil de l’enquête"],

  // Solar Opposites
  korvo_solar: ["mascotte", "panneau de vaisseau"],
  terry_solar: ["mascotte", "imprimé de banlieue"],
  yumyulack_solar: ["mascotte", "grille du Mur"],
  jesse_solar: ["mascotte", "petite pousse extraterrestre"],

  // Siren Head
  siren_head: ["créature", "pavillons de sirène"],
  long_horse: ["créature", "courbe de crinière"],
  cartoon_cat: ["créature", "sourire de cartoon"],

  // Discworld
  rincewind_dw: ["tenue", "pointe de chapeau usée"],
  vimes_dw: ["tenue", "écu du Guet"],
  granny_dw: ["tenue", "balai penché"],
  twoflower_dw: ["civil", "icône de voyage"],
  death_dw: ["créature", "sablier bleu"],
  vetinari_dw: ["civil", "grille d’échecs"],
  nanny_ogg_dw: ["tenue", "note de taverne"],

  // Joker New 52
  joker_n52: ["tenue", "sourire décousu"],
  harley_n52: ["tenue", "losanges bicolores"],
  batman_n52: ["armure", "aile dentelée"],

  // The Batman Who Laughs
  batman_laughs: ["armure", "couronne de pointes"],
  grim_knight: ["armure", "chauve-souris tactique"],
  red_death: ["armure", "éclair dans la nuit"],

  // Kaamelott
  arthur_kaamelott: ["tenue", "médaillon de la Table ronde"],
  perceval_kaamelott: ["tenue", "dés de taverne"],
  karadoc_kaamelott: ["tenue", "miche en quartiers"],
  leodagan_kaamelott: ["tenue", "rempart de Carmélide"],
  guenievre_kaamelott: ["civil", "couronne de fleurs"],
  lancelot_kaamelott: ["tenue", "plume du chevalier blanc"],
  merlin_kaamelott: ["tenue", "feuille de druide"],
  bohort_kaamelott: ["tenue", "lys de Gaunes"],

  // Prometheus
  shaw_prometheus: ["civil", "carte stellaire de fouille"],
  david8_prometheus: ["civil", "huit de synthétique"],
  janek_prometheus: ["tenue", "commande de passerelle"],

  // Aliens
  hicks_aliens: ["armure", "plaque du Sulaco"],
  vasquez_aliens: ["armure", "bandeau écarlate"],
  bishop_aliens: ["civil", "circuit de navette"],
  ripley_aliens: ["tenue", "cadre du chargeur"],
  newt_hadley: ["civil", "tête de poupée"],
  hudson_aliens: ["armure", "écran de mouvement"],
  apone_aliens: ["armure", "insigne de sergent"],

  // Alien 3
  ripley_a3: ["tenue", "écu du site pénitentiaire"],
  dillon_a3: ["civil", "croix de veille"],
  morse_a3: ["tenue", "tracé de fonderie"],

  // Alien Resurrection
  ripley8: ["tenue", "double boucle du huit"],
  call_resurrection: ["civil", "joint de synthétique"],
  christie_resurrection: ["tenue", "sangle de contrebandier"],

  // Alien: Covenant
  daniels_covenant: ["tenue", "plan de colonie"],
  walter_covenant: ["civil", "rosace de diagnostic"],
  tennessee_covenant: ["tenue", "bord de chapeau de pilote"],

  // Alien: Romulus
  rain_romulus: ["tenue", "lueur de départ"],
  andy_romulus: ["civil", "voyant du module"],
  tyler_romulus: ["tenue", "carte de station"],

  // Predator 2
  harrigan_p2: ["tenue", "insigne urbain"],
  city_hunter_p2: ["armure", "résille urbaine"],
  keyes_p2: ["tenue", "code de chambre froide"],

  // Predators
  royce_predators: ["tenue", "empreinte de parachute"],
  berserker_predator: ["armure", "mandibule de masque"],
  hanzo_predators: ["tenue", "pli de duel"],

  // The Predator
  quinn_predator: ["tenue", "plaque de détachement"],
  casey_predator: ["civil", "schéma d’étude"],
  fugitive_predator: ["armure", "fracture de masque"],

  // Prey
  naru_prey: ["tenue", "herbe de prairie"],
  taabe_prey: ["tenue", "course de cavalerie"],
  feral_predator: ["armure", "face d’os"],

  // Predator: Killer of Killers
  viking_kok: ["armure", "écu scandinave"],
  ninja_kok: ["tenue", "pli d’ombre"],
  pilot_kok: ["tenue", "ailes de pilote"],

  // Predator: Badlands
  dek_badlands: ["armure", "marque de clan inachevée"],
  thia_badlands: ["civil", "circuit de terrain"],
  badlands_scout: ["tenue", "piste aride"],

  // Alien vs Predator
  lex_avp: ["tenue", "corde de glace"],
  scar_avp: ["armure", "incision rituelle"],
  sebastian_avp: ["civil", "pierre gravée"],

  // Aliens vs Predator: Requiem
  wolf_avpr: ["armure", "double trace de traque"],
  dallas_avpr: ["tenue", "clé de ville"],
  kelly_avpr: ["tenue", "insigne de pilote"],

  // Dungeon Meshi
  laios_meshi: ["armure", "coquille de donjon"],
  marcille_meshi: ["tenue", "tresse d’elfe"],
  senshi_meshi: ["mascotte", "marmite de nain"],
  chilchuck_meshi: ["tenue", "clé de serrure"],
  falin_meshi: ["civil", "plume de soin"],
  izutsumi_meshi: ["tenue", "oreilles félines"],

  // Noob
  sparadrap_noob: ["civil", "pansement en croix"],
  gloglo_noob: ["tenue", "sac de crédits"],
  omega_zell_noob: ["tenue", "éclat de classement"],

  // Rammstein
  till_lindemann: ["scène", "souffle au micro"],
  richard_kruspe: ["scène", "cordes rouges"],
  paul_landers: ["scène", "rythme carré"],
  oliver_riedel: ["scène", "basse grave"],
  christoph_schneider: ["scène", "double battement"],
  flake_lorenz: ["scène", "clavier en escalier"],

  // System of a Down
  serj_tankian: ["scène", "onde vocale brisée"],
  daron_malakian: ["scène", "accord décalé"],
  shavo_odadjian: ["scène", "ligne de basse"],
  john_dolmayan: ["scène", "roulements croisés"],

  // Rob Zombie
  rob_zombie: ["scène", "bobine de cinéma macabre"],
  mike_riggs: ["scène", "cordes striées"],
  rob_blasko_nicholson: ["scène", "basse de scène"],
  ginger_fish: ["scène", "battement spectral"],

  // Daft Punk
  thomas_bangalter: ["scène", "visière argentée horizontale"],
  guy_manuel: ["scène", "visière dorée bombée"],
  stella_interstella: ["scène", "étoile de basse stellaire"],
  shep_interstella: ["scène", "sillage de poursuite"],

  // Oliver Tree
  oliver_tree: ["scène", "coupe au bol en arc"],
  turbo_oliver_tree: ["scène", "roue de trottinette"],
  cowboy_tears_oliver: ["scène", "larme sous chapeau"],

  // Hazbin Hotel
  hazbin_hotel_charlie_morningstar: ["mascotte", "clé de réception"],
  hazbin_hotel_vaggie: ["mascotte", "croix et ruban"],
  hazbin_hotel_angel_dust: ["mascotte", "constellation à six branches"],

  // Splice
  elsa_splice: ["civil", "double hélice de laboratoire"],
  clive_splice: ["civil", "lamelle de microscope"],
  dren_splice: ["créature", "aile hybride repliée"],

  // Police Squad
  frank_drebin: ["tenue", "badge incliné"],
  ed_hocken: ["tenue", "dossier de brigade"],
  nordberg: ["tenue", "semelle de patrouille"],

  // Breaking Bad
  walter_white: ["tenue", "chapeau à bord court"],
  jesse_pinkman: ["tenue", "bonnet côtelé"],
  mike_ehrmantraut: ["tenue", "horloge de guet"],
  saul_goodman: ["tenue", "cravate en zigzag"],

  // Stargate Atlantis
  sheppard_sga: ["tenue", "écusson de Pégase"],
  mckay_sga: ["civil", "circuit de cité"],
  teyla_sga: ["tenue", "arabesque athosienne"],
  ronon_dex: ["tenue", "angle de coureur"],
  elizabeth_weir: ["civil", "sceau de négociation"],
  carson_beckett: ["civil", "pouls de médecin"],

  // Stargate Universe
  rush_sgu: ["civil", "équation du Destinée"],
  young_sgu: ["tenue", "galon de bord"],
  greer_sgu: ["tenue", "boucle de sécurité"],
  chloe_sgu: ["civil", "hublot stellaire"],
  matt_scott_sgu: ["tenue", "ailes de navette"],
  eli_wallace_sgu: ["civil", "grille de calcul"],

  // Stargate Infinity
  gus_bonner: ["tenue", "écusson de patrouille"],
  stacey_bonner: ["tenue", "carte de porte"],
  ecgab_infinity: ["créature", "points d’orbite"],

  // The Brave Little Toaster
  toaster_brave: ["objet", "deux fentes argentées"],
  lampy_brave: ["objet", "pli d’abat-jour"],
  kirby_brave: ["objet", "boucle de tuyau"],

  // Evolution
  ira_kane: ["civil", "chaîne de cellules"],
  harry_block: ["civil", "courbe géologique"],
  wayne_green: ["tenue", "emblème de pompier"],

  // Evolution: The Animated Series
  ira_evo_anim: ["civil", "chromosome en aplats"],
  harry_evo_anim: ["civil", "strates en couleurs"],
  gassie_evo_anim: ["créature", "bulle de mutation"],

  // Early Edition
  gary_hobson: ["civil", "date du lendemain"],
  marissa_clark: ["civil", "ligne en relief"],
  chuck_fishman: ["civil", "pli de journal"],

  // Charmed
  prue_halliwell: ["tenue", "triangle de mouvement"],
  piper_halliwell: ["tenue", "horloge figée"],
  phoebe_halliwell: ["tenue", "œil de prémonition"],
  prue_charmed: ["tenue", "silhouette dédoublée"],
  paige_charmed: ["tenue", "traînée d’orbes"],
  leo_charmed: ["civil", "ailes de guérison"],

  // Buffy the Vampire Slayer
  buffy_summers: ["tenue", "croix de cimetière"],
  willow_rosenberg: ["tenue", "page de grimoire"],
  giles_buffy: ["civil", "tranche de bibliothèque"],
  xander_buffy: ["tenue", "planche de menuiserie"],
  angel_buffy: ["tenue", "aile de nuit"],
  willow_buffy: ["tenue", "arbre de sortilège"],
  spike_buffy: ["tenue", "mèche platine"],

  // Attack on Titan
  eren_yeager: ["tenue", "clé de sous-sol"],
  mikasa_ackerman: ["tenue", "pli d’écharpe rouge"],
  armin_arlert: ["tenue", "carte des côtes"],
  levi_aot: ["tenue", "nœud de cravate blanche"],
  hange_aot: ["civil", "verres d’observation"],
  erwin_aot: ["tenue", "écu du bataillon"],

  // Death Note
  light_yagami: ["civil", "page de carnet"],
  l_lawliet: ["civil", "morceau de sucre"],
  misa_amane: ["scène", "croix de dentelle"],
  misa_dn: ["scène", "ruban de scène"],
  ryuk_dn: ["créature", "pomme suspendue"],
  near_dn: ["civil", "pièce de puzzle"],

  // Cells at Work!
  red_blood_cell: ["civil", "disque rouge de livraison"],
  white_blood_cell: ["tenue", "casquette numérotée"],
  platelet_cells: ["ensemble", "pavés de réparation"],
  red_blood_cell_courier_ae3803: ["civil", "flèche de transport"],
  white_blood_cell_long_hair: ["tenue", "mèche blanche allongée"],
  white_blood_cell_short_hair: ["tenue", "éclat blanc court"],
  neutrophil_u1146_combat: ["tenue", "écusson U-1146"],
  platelet_squad_leader: ["civil", "fanion de chantier"],
  macrophage_cleaner: ["tenue", "pli de tablier"],

  // Inuyashiki
  ichiro_inuyashiki: ["armure", "charnière dorsale"],
  hiro_shishigami: ["armure", "facettes de projection"],
  mari_inuyashiki: ["civil", "portée de dessin"],

  // Borderlands
  lilith_borderlands: ["tenue", "aile de sirène"],
  mordecai_borderlands: ["tenue", "plume de rapace"],
  claptrap_borderlands: ["machine", "roue unique bordée de jaune"],
  roland_bl: ["armure", "insigne de commandant"],
  mordecai_bl: ["tenue", "serre en plongée"],
  brick_bl: ["tenue", "poing en relief"],
  tiny_tina_bl: ["tenue", "rouage de lapin"],

  // VelociPastor
  doug_velocipastor: ["tenue", "col et griffe fossile"],
  carol_velocipastor: ["civil", "empreinte de forêt"],
  frankie_velocipastor: ["tenue", "écaille de cabaret"],

  // Rubber
  robert_rubber: ["objet", "sillon de pneu"],
  sheriff_rubber: ["tenue", "étoile du désert"],
  spectator_rubber: ["civil", "jumelles de spectateur"],

  // From
  boyd_from: ["tenue", "talisman de seuil"],
  tabitha_from: ["civil", "fenêtre de maison"],
  jade_from: ["tenue", "nœud de symbole"],

  // Uzumaki
  kirie_uzumaki: ["civil", "boucle de cheveux"],
  shuichi_uzumaki: ["civil", "spirale inversée"],
  azami_uzumaki: ["écho", "vortex effacé"],

  // Toxic Avenger
  toxie_avenger: ["créature", "frange de serpillière"],
  sara_toxic: ["civil", "onde de voix"],
  tromaville_cop: ["tenue", "badge de Tromaville"],

  // Exit 8
  commuter_exit8: ["civil", "huit en perspective"],
  sign_watcher_exit8: ["civil", "flèche de sortie"],
  corridor_runner_exit8: ["civil", "dallage en fuite"],

  // Hell House LLC
  alex_hellhouse: ["civil", "façade de maison hantée"],
  sara_hellhouse: ["civil", "clé de chambre"],
  paul_hellhouse: ["civil", "viseur de caméra"],

  // Sausage Party
  frank_sausage: ["objet", "boucle de condiment"],
  brenda_bun: ["objet", "deux arches de pain"],
  barry_sausage: ["objet", "petit pli d’emballage"],

  // Spermageddon
  simen_spermageddon: ["créature", "virgule de cellule"],
  cumilla_spermageddon: ["créature", "arc de nage"],
  body_guard_cell: ["créature", "membrane en bouclier"],

  // Spy x Family
  loid_forger: ["tenue", "revers de couverture"],
  yor_forger: ["tenue", "rose épineuse"],
  anya_forger: ["civil", "étoile d’école"],
  bond_spy: ["créature", "patte de prémonition"],
  fiona_spy: ["tenue", "cristal sous couverture"],
  yuri_spy: ["tenue", "rosace d’inspection"],

  // Terrifier
  sienna_terrifier: ["armure", "aile de costume"],
  victoria_terrifier: ["civil", "miroir fendu"],
  jonathan_terrifier: ["civil", "carnet de dessins"],

  // Zak et Crysta
  crysta_ferngully: ["mascotte", "ailes de feuille"],
  zak_ferngully: ["tenue", "goutte de sève"],
  batty_ferngully: ["créature", "oreille de chauve-souris"],

  // Richard au pays des livres magiques
  richard_pagemaster: ["civil", "carte de bibliothèque"],
  adventure_book: ["objet", "dos de livre pirate"],
  fantasy_book: ["objet", "tranche de conte étoilée"],

  // Les Visiteurs du Futur
  visiteur_futur: ["tenue", "courbe temporelle brisée"],
  raph_visiteur: ["civil", "minute de retard"],
  constance_visiteur: ["civil", "branche de futur"],

  // Tenacious D
  jb_tenacious: ["scène", "médiator en flamme"],
  kg_tenacious: ["scène", "rosace acoustique"],
  lee_tenacious: ["scène", "billet de concert"],

  // M3GAN
  gemma_m3gan: ["civil", "rouage de conception"],
  cady_m3gan: ["civil", "bracelet de compagnie"],
  bruce_robot: ["machine", "pivot de bras"],

  // Camera Cafe
  jean_claude_camera: ["civil", "gobelet et cravate"],
  herve_camera: ["civil", "bulletin syndical"],
  maeva_camera: ["civil", "touche de secrétariat"],

  // Samantha Oups!
  samantha_oups: ["scène", "nœud de sketch"],
  chantal_oups: ["scène", "virgule de réplique"],
  voisine_oups: ["scène", "porte entrouverte"],

  // Les Chevaliers du Fiel
  municipal_agent_fiel: ["scène", "bande municipale"],
  brigadier_fiel: ["scène", "galon comique"],
  mairie_fiel: ["scène", "tampon de mairie"],

  // Noelle Perna
  mado_perna: ["scène", "boucle de scène niçoise"],
  cafe_nice_regular: ["scène", "soucoupe de café"],
  theater_stagehand: ["scène", "cordon de rideau"],

  // War of the Worlds
  ray_wotw: ["tenue", "grue de chantier"],
  rachel_wotw: ["civil", "arc de berceuse"],
  robbie_wotw: ["civil", "gouttière de route"],

  // Ghostbusters
  venkman_gb: ["tenue", "insigne spectral"],
  stantz_gb: ["tenue", "trace de vapeur"],
  zeddemore_gb: ["tenue", "fantôme au miroir"],
  spengler_gb: ["civil", "aiguille de détection"],
  janine_gb: ["civil", "combiné du standard"],
  dana_barrett_gb: ["civil", "volute de violoncelle"],
  louis_tully_gb: ["civil", "grille de comptable"],

  // Onechanbara
  aya_onechanbara: ["tenue", "pétales sur bord de chapeau"],
  saki_onechanbara: ["tenue", "nœud de sabre"],
  reiko_onechanbara: ["tenue", "visage de brume"],

  // Kung Pow
  chosen_one_kungpow: ["tenue", "sceau d’élu"],
  woah_kungpow: ["tenue", "cercle de maître"],
  ling_kungpow: ["tenue", "éclat de cri"],

  // Despicer
  gordon_despiser: ["tenue", "chaînon de cauchemar"],
  maggie_despiser: ["civil", "vitre de souvenir"],
  afterlife_guard: ["tenue", "portail de l’au-delà"],

  // How to Make a Monster
  sol_howmonster: ["tenue", "grille de modélisation"],
  bug_howmonster: ["tenue", "pixel parasite"],
  hardcore_howmonster: ["tenue", "facette de monstre"],

  // Repo! The Genetic Opera
  shilo_repo: ["scène", "papillon de scène"],
  repo_man: ["armure", "couture d’opéra"],
  blind_mag: ["scène", "œil de cantatrice"],

  // Tremors
  val_tremors: ["tenue", "empreinte de Perfection"],
  earl_tremors: ["tenue", "poussière en chevrons"],
  burt_tremors: ["tenue", "carte sismique"],

  // Elvira
  elvira_mistress: ["scène", "toile de nuit"],
  gonk_elvira: ["créature", "museau de familier"],
  mansion_handyman: ["tenue", "clé de coulisse"],

  // Skyline
  jarrod_skyline: ["tenue", "halo bleu de fenêtre"],
  elaine_skyline: ["civil", "ligne de fuite"],
  rose_skyline: ["tenue", "éclat extraterrestre"],

  // The Ring
  rachel_ring: ["civil", "anneau de cassette"],
  aiden_ring: ["civil", "cercle de dessin"],
  noah_ring: ["civil", "rémanence vidéo"],

  // The Grudge
  karen_grudge: ["civil", "seuil de maison"],
  detective_nakagawa: ["tenue", "trace d’inspection"],
  aubrey_grudge: ["civil", "volet de grenier"],

  // Heavy Metal 2000
  julie_hm2000: ["armure", "éclat de métal stellaire"],
  odin_hm2000: ["tenue", "rune de voyage"],
  zeek_hm2000: ["créature", "empreinte cosmique"],

  // Killer Tomatoes from Outer Space
  wilbur_tomatoes: ["tenue", "écu de potager"],
  tara_tomatoes: ["tenue", "fleur de tomate"],
  ft_tomato: ["créature", "tomate duveteuse"],

  // Planete Hurlante
  hendricksson_screamers: ["tenue", "galon de Sirius"],
  ace_screamers: ["tenue", "insigne de recrue"],
  jessica_screamers: ["tenue", "pli de désert mécanique"],

  // Sharknado
  fin_sharknado: ["tenue", "aileron de tempête"],
  april_sharknado: ["tenue", "spirale de cyclone"],
  nova_sharknado: ["tenue", "étoile de tornade"],

  // Godzilla The Animated Series
  nick_tatopoulos_tas: ["civil", "empreinte de reptile"],
  elsie_chapman_tas: ["civil", "écaille sous loupe"],
  godzilla_jr_tas: ["créature", "crête de reptile géant"],

  // Pee-wee
  peewee_herman: ["scène", "nœud papillon rouge"],
  chairry_playhouse: ["objet", "coussin de fauteuil"],
  cowboy_curtis: ["scène", "étoile de rodéo"],

  // Malcolm in the Middle
  malcolm_wilkerson: ["civil", "grille de logique"],
  lois_malcolm: ["civil", "ticket de caisse"],
  reese_malcolm: ["civil", "fouet de cuisine"],

  // Tanya the Evil
  tanya_degurechaff: ["tenue", "insigne de vol"],
  viktoriya_serebryakov: ["tenue", "paire de lunettes aériennes"],
  weiss_203rd: ["tenue", "formation en pointe"],

  // Virus
  kit_foster_virus: ["tenue", "barre de navire"],
  steve_baker_virus: ["tenue", "engrenage de cale"],
  nadia_virus: ["civil", "onde satellite"],

  // House of the Dead
  thomas_rogan_hotd: ["tenue", "insigne de manoir"],
  g_hotd: ["tenue", "lettre G en angles"],
  sophie_hotd: ["civil", "fiche de recherche"],

  // House of the Dead 2
  james_taylor_hotd2: ["tenue", "carte de lagune"],
  gary_stewart_hotd2: ["tenue", "éclat du canal"],
  amy_crystal_hotd2: ["tenue", "feuille de mission AMS"],

  // House of the Dead 3
  lisa_rogan_hotd3: ["tenue", "empreinte familiale"],
  g_hotd3: ["tenue", "G patiné de vétéran"],
  dan_taylor_hotd3: ["tenue", "arbre de laboratoire"],

  // Toy Soldiers
  tin_commander: ["objet", "galon d’étain"],
  plastic_gunner: ["objet", "moulage de plastique"],
  windup_sapper: ["objet", "clé à ressort"],

  // Shaun of the Dead
  shaun_sotd: ["tenue", "badge d’employé"],
  ed_sotd: ["tenue", "manette de salon"],
  liz_sotd: ["tenue", "silhouette du pub"],

  // Puppet Master
  blade_puppet: ["mascotte", "bord de chapeau miniature"],
  pinhead_puppet: ["mascotte", "maille de pull"],
  six_shooter_puppet: ["mascotte", "étoile à six rayons"],

  // Chicken Run
  ginger_chickenrun: ["mascotte", "nœud de foulard vert"],
  rocky_chickenrun: ["mascotte", "plume de cascadeur"],
  fowler_chickenrun: ["mascotte", "ailes de vétéran"],

  // Another
  mei_misaki: ["civil", "cache-œil de poupée"],
  kouichi_sakakibara: ["civil", "cahier de classe"],
  tatsuji_chibiki: ["civil", "tranche de registre"],

  // Gunnm
  gally_gunnm: ["armure", "goutte sous l’œil"],
  ido_gunnm: ["civil", "schéma de prothèse"],
  yugo_gunnm: ["tenue", "câble vers Zalem"],

  // Battle Royale
  shuya_nanahara: ["tenue", "corde de guitare"],
  noriko_nakagawa: ["civil", "message plié"],
  kazuo_kiriyama: ["tenue", "motif de hasard"],

  // Spawn
  al_simmons_spawn: ["armure", "chaîne et cape dentelée"],
  cogliostro_spawn: ["tenue", "pli de vieux manteau"],
  sam_twitch_spawn: ["ensemble", "deux badges de détectives"],

  // Pingu
  pingu: ["créature", "bec en pavillon"],
  pinga: ["créature", "petite coquille"],
  roby_pingu: ["créature", "nageoire de phoque"],

  // Linkin Park
  chester_lp: ["scène", "oscillation de voix"],
  mike_lp: ["scène", "syllabes en mesure"],
  mr_hahn_lp: ["scène", "sillon de platine"],

  // Moonwalker
  moonwalker_hero: ["scène", "chapeau et semelle en glissé"],
  annie_moonwalker: ["civil", "étoile de ruelle"],
  club_dancer_moonwalker: ["scène", "pas de club"],

  // Michael Jackson
  mj_performer: ["scène", "gant de scène en éclats"],
  rhythm_guard_mj: ["scène", "cadence en carrés"],
  stage_light_mj: ["scène", "faisceau de projecteur"],

  // The Thing
  macready_thing: ["tenue", "bord de chapeau polaire"],
  childs_thing: ["tenue", "givre de station"],
  blair_thing: ["civil", "cellules divisées"],

  // Evil Dead
  ash_williams: ["tenue", "manche bleue déchirée"],
  annie_knowby: ["civil", "fragment de traduction"],
  henry_red_ed: ["armure", "écu écarlate"],
  pablo_evil_dead: ["tenue", "symbole de talisman"],
  kelly_evil_dead: ["tenue", "contour de magasin"],
  ruby_evil_dead: ["tenue", "page de seuil"],

  // Die Antwoord
  ninja_da: ["scène", "barres de parole"],
  yolandi_da: ["scène", "frange en marches"],
  dj_hi_tek_da: ["scène", "onde électronique"],

  // Chappie
  chappie_ai: ["machine", "oreilles de métal"],
  deon_chappie: ["civil", "curseur de code"],
  yolandi_chappie: ["scène", "nœud d’adoption"],

  // Gremlins
  gizmo_gremlins: ["créature", "oreilles de mogwaï"],
  billy_peltzer: ["civil", "boîte à rayures"],
  kate_gremlins: ["civil", "lumière de guirlande"],

  // Rocky Horror Picture Show
  frank_n_furter: ["scène", "perles de théâtre"],
  janet_rhps: ["scène", "bouquet sous pluie"],
  rocky_rhps: ["scène", "étoile de création"],

  // Les Inconnus
  inconnus_trio: ["scène", "trois micros croisés"],
  bernard_inconnus: ["scène", "ardoise de sketch"],
  didier_inconnus: ["scène", "rideau de parodie"],

  // RRRrrrr!!!
  pierre_rrr: ["scène", "peigne de chef"],
  guy_rrr: ["scène", "galet de piste"],
  chef_cheveux_sales: ["scène", "mèche emmêlée"],

  // La Cite de la Peur
  odile_deray: ["scène", "affiche de festival"],
  simon_jeremi: ["scène", "pellicule de projection"],
  serge_karamazov: ["scène", "pas de garde du corps"],

  // Defiance
  nolan_defiance: ["tenue", "badge de frontière"],
  irisa_defiance: ["tenue", "trace irathienne"],
  datak_tarr: ["tenue", "blason castithan"],

  // Mars Attacks
  byron_mars: ["tenue", "gant de boxe"],
  ritchie_mars: ["civil", "disque de vinyle"],
  nathalie_mars: ["scène", "micro de télévision"],

  // Dandadan
  momo_ayase: ["tenue", "boucles d’oreilles en disques"],
  oken_dandadan: ["tenue", "monture ronde et éclair"],
  aira_dandadan: ["tenue", "ruban de pirouette"],
  jiji_dandadan: ["tenue", "vague de maison hantée"],
  seiko_dandadan: ["tenue", "lunettes de médium"],
  turbo_granny_cat: ["objet", "patte levée de porte-bonheur"],

  // Baby Cart
  ogami_itto: ["tenue", "roue de landau"],
  daigoro_babycart: ["civil", "petite fleur de route"],
  azami_assassin: ["tenue", "pli du sentier"],

  // Cloverfield
  rob_cloverfield: ["civil", "passerelle urbaine"],
  hud_cloverfield: ["civil", "horodatage de caméra"],
  marlena_cloverfield: ["civil", "éclat de fête"],

  // The Collector
  arkin_collector: ["tenue", "clé de passage"],
  elena_collector: ["civil", "fenêtre éclairée"],
  lucello_collector: ["tenue", "galon d’intervention"],

  // H2G2
  arthur_dent_h2g2: ["tenue", "pli de serviette"],
  ford_prefect: ["tenue", "page du Guide"],
  trillian_h2g2: ["tenue", "orbite du Cœur en Or"],

  // Les Tuche
  jeff_tuche: ["scène", "rayure de frite"],
  cathy_tuche: ["scène", "étoile de loterie"],
  coincoin_tuche: ["civil", "cahier de calcul"],

  // Iron Sky
  renate_ironsky: ["civil", "lune de classe"],
  james_ironsky: ["tenue", "écusson de mission lunaire"],
  sasha_ironsky: ["tenue", "écran de campagne"],

  // REC
  angela_vidal: ["civil", "micro d’immeuble"],
  manu_rec: ["tenue", "insigne de secours"],
  pablo_rec: ["civil", "cadre d’enregistrement"],

  // Sinister
  ellison_sinister: ["civil", "bobine domestique"],
  tracy_sinister: ["civil", "cadre de famille"],
  deputy_so_and_so: ["civil", "carnet d’adjoint"],

  // Les Visiteurs
  godefroy_visiteurs: ["armure", "blason de Montmirail"],
  jacquouille: ["tenue", "poche de passage"],
  beatrice_visiteurs: ["civil", "branche de famille"],

  // Kazaam
  kazaam_genie: ["scène", "onde de radiocassette"],
  max_kazaam: ["civil", "vœu plié"],
  malik_kazaam: ["tenue", "grille de musique"],

  // Voyage de Chihiro
  chihiro_ogino: ["civil", "nœud du tablier"],
  haku_spirited: ["tenue", "écaille de rivière"],
  lin_spirited: ["civil", "étiquette des bains"],

  // Meet the Feebles
  heidi_feebles: ["mascotte", "plume de music-hall"],
  wynyard_feebles: ["mascotte", "mèche de coulisse"],
  robert_feebles: ["mascotte", "nœud de spectacle"],

  // Roger Rabbit
  roger_rabbit: ["mascotte", "pois de bretelles"],
  eddie_valiant: ["tenue", "revers de privé"],
  jessica_rabbit: ["scène", "volute de jazz"],

  // Starship Troopers
  starship_troopers_1997_johnny_rico: ["armure", "blason de Klendathu"],
  starship_troopers_1997_dizzy_flores: ["armure", "rangée de l’avant-poste"],
  starship_troopers_1997_carmen_ibanez: ["tenue", "aile de navette"],

  // Banlieue 13
  leito_b13: ["tenue", "corniche de parkour"],
  damien_b13: ["tenue", "badge de couverture"],
  lola_b13: ["tenue", "plan du quartier"],

  // House of 1000 Corpses
  baby_firefly: ["tenue", "étincelle de luciole"],
  otis_driftwood: ["tenue", "portrait de famille"],
  captain_spaulding: ["tenue", "losange de clown"],

  // Overlord Anime
  ainz_overlord: ["créature", "orbe de nécromancien"],
  albedo_overlord: ["tenue", "aile noire en éventail"],
  demiurge_overlord: ["tenue", "monture d’intendant"],

  // SCP Foundation
  mtf_commander_scp: ["armure", "onze chevrons"],
  researcher_scp: ["civil", "dossier de confinement"],
  scp_999_echo: ["créature", "bulle orange de réconfort"],

  // Spoof Movie
  spoof_survivor: ["tenue", "carré de cendre"],
  parody_detective: ["tenue", "chaîne du quartier"],
  slapstick_fighter: ["tenue", "cercle de parole"],

  // Metal Gear Rising
  raiden_mgr: ["armure", "mâchoire de métal"],
  blade_wolf_mgr: ["machine", "queue de loup mécanique"],
  jetstream_sam: ["armure", "éclair de duel"],
  armstrong_mgr: ["tenue", "écailles de nanomachine"],
  mistral_mgr: ["armure", "bras en éventail"],
  monsoon_mgr: ["armure", "corps en segments"],

  // BioShock
  bioshock_rapture_jack: ["tenue", "chaînons du poignet"],
  bioshock_rapture_tenenbaum: ["civil", "perle de sauvetage"],
  bioshock_rapture_bouncer: ["armure", "rosace de hublots"],

  // Twisted Metal
  sweet_tooth_tm: ["tenue", "masque de clown ardent"],
  outlaw_tm: ["machine", "damier de gyrophare"],
  roadkill_tm: ["machine", "tôle de route"],

  // Spider: The Video Game
  cyber_spider_kelly: ["machine", "huit pattes en circuit"],
  cyber_spider_flamethrower: ["machine", "toile de braise"],
  cyber_spider_electro_beam: ["machine", "toile en éclair"],

  // Tomba
  tomba_hero: ["tenue", "crête rose"],
  charles_tomba: ["créature", "main de singe"],
  tabby_tomba: ["tenue", "ruban de quête"],

  // Final Fantasy VII
  cloud_ff7: ["tenue", "épaulière à rivets"],
  tifa_ff7: ["tenue", "poing ganté"],
  aerith_ff7: ["tenue", "fleur et ruban"],
  barret_ff7: ["tenue", "joint d’avant-bras"],
  redxiii_ff7: ["créature", "flamme de queue"],
  yuffie_ff7: ["tenue", "étoile de ninja"],
  vincent_ff7: ["tenue", "revers de cape rouge"],

  // Final Fantasy VIII
  squall_ff8: ["tenue", "lion de pendentif"],
  rinoa_ff8: ["tenue", "ailes peintes"],
  quistis_ff8: ["tenue", "monture de verre"],
  seifer_ff8: ["tenue", "croix sur manteau"],
  laguna_ff8: ["tenue", "page de reporter"],
  zell_ff8: ["tenue", "zigzag de joue"],
  selphie_ff8: ["tenue", "bretelles de voyage"],
  irvine_ff8: ["tenue", "bord de chapeau large"],

  // Final Fantasy XIII
  lightning_ff13: ["tenue", "éclair de cristal"],
  fang_ff13: ["tenue", "croc de Gran Pulse"],
  vanille_ff13: ["tenue", "chapelet de perles"],
  snow_ff13: ["tenue", "maille de bonnet"],
  sazh_ff13: ["tenue", "petit poussin"],
  hope_ff13: ["tenue", "courbe de retour"],

  // Final Fantasy XV
  noctis_ff15: ["tenue", "couronne de Lucis"],
  gladiolus_ff15: ["tenue", "plume de rempart"],
  ignis_ff15: ["tenue", "verres et couverts"],
  lunafreya_ff15: ["civil", "fleur d’Oracle"],
  prompto_ff15: ["tenue", "cadre de cliché"],
  ardyn_ff15: ["tenue", "bord de feutre"],
  cor_ff15: ["tenue", "galon royal"],

  // Crash Bandicoot
  crash_bandicoot: ["mascotte", "tourbillon de mangue"],
  coco_bandicoot: ["mascotte", "écran de portable"],
  aku_aku: ["objet", "plumes de masque"],

  // Tomb Raider
  lara_croft_tr: ["tenue", "anneau de relique"],
  winston_tr: ["civil", "plateau d’argent"],
  jonah_tr: ["tenue", "ligne de côte"],

  // Tekken
  yoshimitsu_tekken: ["armure", "masque de samouraï"],
  true_ogre_tekken: ["créature", "aile et serpent"],
  gon_tekken: ["créature", "petite queue de dinosaure"],

  // Spyro
  spyro_spyro: ["créature", "cornes de dragon violet"],
  spyro_sparx: ["créature", "ailes de libellule"],
  spyro_hunter: ["mascotte", "taches de guépard"],

  // Rayman
  rayman_rayman: ["mascotte", "anneau sans membres"],
  rayman_globox: ["créature", "goutte de pluie"],
  rayman_barbara: ["tenue", "aile de casque"],

  // Croc
  croc_hero: ["mascotte", "sac de crocodile"],
  gobbo_chief: ["mascotte", "touffe de Gobbo"],
  beany_bird: ["créature", "petit bec"],

  // Parasite Eve
  aya_brea: ["tenue", "double hélice cellulaire"],
  daniel_dollis: ["tenue", "badge de partenaire"],
  maeda_pe: ["civil", "fiole de chercheur"],

  // Oddworld
  oddworld_abe_possession: ["mascotte", "lèvres cousues"],
  oddworld_munch_telecommande: ["créature", "roue et antenne"],
  oddworld_stranger_live_ammo: ["mascotte", "chapeau de chasseur"],

  // Legacy of Kain
  legacy_of_kain_kain: ["tenue", "croc de vampire"],
  legacy_of_kain_raziel: ["créature", "aile déchirée"],
  legacy_of_kain_vorador: ["créature", "arabesque de cour"],

  // Rugrats
  tommy_pickles: ["civil", "petit tournevis de jouet"],
  chuckie_finster: ["civil", "lunettes violettes"],
  angelica_pickles: ["civil", "deux rubans de couettes"],

  // Guitar Hero
  guitar_hero_avatar: ["scène", "manche à cinq touches"],
  judy_nails: ["scène", "ongle de médiator"],
  axel_steel: ["scène", "accord d’acier"],

  // Disenchantment
  bean_disenchantment: ["tenue", "couronne de travers"],
  elfo_disenchantment: ["mascotte", "pointe d’oreille verte"],
  luci_disenchantment: ["créature", "queue en flèche noire"],

  // The Simpsons
  homer_simpson: ["tenue", "anneau de beignet"],
  bart_simpson: ["civil", "planche à roulettes"],
  lisa_simpson: ["civil", "note de saxophone"],
  marge_simpsons: ["tenue", "perles et haute boucle"],
  lisa_simpsons: ["civil", "étoile à huit pointes"],
  maggie_simpsons: ["civil", "nœud de tétine"],
  ned_flanders: ["tenue", "moustache et tricot"],

  // Futurama
  fry_futurama: ["tenue", "boîte à pizza"],
  leela_futurama: ["tenue", "œil de cyclope"],
  bender_futurama: ["machine", "antenne et cylindre"],
  amy_futurama: ["tenue", "orbite martienne"],
  hermes_futurama: ["tenue", "grille de formulaires"],
  zoidberg_futurama: ["mascotte", "pince de crustacé"],

  // Big Mouth
  maury_hm: ["créature", "corne en spirale"],
  connie_hm: ["créature", "boucle de fourrure"],
  shame_wizard_hm: ["écho", "ombre de cape"],

  // Family Guy
  peter_griffin: ["tenue", "verres ronds et bouton"],
  stewie_griffin: ["civil", "ovale de ballon"],
  brian_griffin: ["mascotte", "médaillon de collier"],

  // American Dad
  stan_smith: ["tenue", "revers d’agence"],
  roger_alien: ["mascotte", "silhouette de perruque"],
  hayley_smith: ["tenue", "signe de bandeau"],

  // Killzone
  sev_killzone: ["armure", "chevron ISA"],
  rico_killzone: ["armure", "plaque de section lourde"],
  echo_killzone: ["armure", "visière bicolore"],

  // Yakuza
  kiryu_yakuza: ["tenue", "dragon de revers"],
  majima_yakuza: ["tenue", "cache-œil et serpent"],
  ichiban_yakuza: ["tenue", "poisson remontant le courant"],
  saejima_yakuza: ["tenue", "tigre en marche"],
  akiyama_yakuza: ["tenue", "billet plié"],

  // Soul Calibur
  nightmare_sc: ["armure", "œil sur acier sombre"],
  siegfried_sc: ["armure", "crête de chevalier"],
  ivy_sc: ["tenue", "lierre en segments"],

  // The Last of Us
  ellie_tlou: ["tenue", "feuille et papillon"],
  joel_tlou: ["tenue", "cordes de guitare usée"],
  tess_tlou: ["tenue", "carte de troc"],
  tommy_tlou: ["tenue", "fer de cheval"],
  dina_tlou2: ["tenue", "bracelet de voyage"],
  abby_tlou2: ["tenue", "tresse serrée"],

  // LittleBigPlanet
  sackboy_lbp: ["mascotte", "fermeture de toile"],
  sackgirl_lbp: ["mascotte", "nœud de laine"],
  toggle_lbp: ["mascotte", "deux carrés inégaux"],

  // Counter-Strike
  counter_strike_sas: ["armure", "masque rond d’exercice"],
  counter_strike_gign: ["armure", "visière bombée d’équipe"],
  counter_strike_fbi: ["armure", "badge de simulation"],

  // Left 4 Dead
  zoey_l4d: ["tenue", "liseré de veste rouge"],
  bill_l4d: ["tenue", "pli de béret vert"],
  ellis_l4d: ["tenue", "casquette d’atelier"],
  coach_l4d: ["tenue", "écusson d’entraîneur"],
  rochelle_l4d: ["tenue", "micro de presse"],
  nick_l4d: ["tenue", "revers clair taché"],

  // Team Fortress 2
  team_fortress_2_scout: ["tenue", "écouteur et vitesse"],
  team_fortress_2_soldier: ["armure", "bord de casque bas"],
  team_fortress_2_medic: ["civil", "croix de soin rouge"],

  // Lost Planet 2
  lost_planet_2_snow_pirate_gunner: ["armure", "cristal thermique"],
  lost_planet_2_jungle_pirate_scout: ["armure", "feuille de jungle humide"],
  lost_planet_2_ex_nevec_defector: ["armure", "emblème NEVEC fendu"],

  // Seaman
  seaman_oracle: ["créature", "branchies parlantes"],
  aquarium_keeper: ["civil", "bulle d’aquarium"],
  frogman_seaman: ["créature", "empreinte palmée"],

  // Jet Set Radio
  jet_set_radio_beat_casque_vert: ["scène", "courbe de casque vert"],
  jet_set_radio_gum_tenue_verte: ["scène", "goutte de peinture verte"],
  jet_set_radio_corn_bonnet_et_veste: ["scène", "maille de bonnet et rail"],

  // Dynamite Duke
  dynamite_duke: ["armure", "rotule bionique"],
  arcade_commando_duke: ["armure", "jeton de borne"],
  intel_duke: ["civil", "grille de renseignement"],

  // Altered Beast
  centurion_ab: ["armure", "écu de centurion"],
  werewolf_ab: ["créature", "croissant de transformation"],
  zeus_ab: ["écho", "foudre de réveil"],

  // Streets of Rage
  axel_sor: ["tenue", "poignet en flammes"],
  blaze_sor: ["tenue", "éclair rouge de rue"],
  adam_sor: ["tenue", "pas de boxe"],

  // Cool Spot
  cool_spot: ["objet", "disque rouge à lunettes"],
  bubble_spot: ["objet", "cercle de bulle"],
  lifeguard_spot: ["tenue", "bouée de plage"],

  // Earthworm Jim
  earthworm_jim: ["armure", "ver en combinaison blanche"],
  peter_puppy: ["créature", "petite patte de chiot"],
  princess_whats_her_name: ["tenue", "aile de princesse"],

  // Ecco the Dolphin
  ecco_dolphin: ["créature", "étoiles frontales du dauphin"],
  atlantean_ecco: ["objet", "rune atlante"],
  orca_echo: ["écho", "aileron d’orque"],

  // Flashback
  conrad_flashback: ["tenue", "facette de mémoire"],
  ian_flashback: ["civil", "écran d’ami"],
  agent_flashback: ["tenue", "écusson clandestin"],

  // Ristar
  ristar_hero: ["mascotte", "étoile à bras souples"],
  star_handle: ["objet", "poignée étoilée"],
  planet_guardian_ristar: ["écho", "orbite protectrice"],

  // Splatterhouse
  rick_splatterhouse: ["tenue", "masque de terreur"],
  jennifer_splatterhouse: ["civil", "fenêtre du manoir"],
  terror_mask: ["objet", "fentes de masque"],

  // Woodruff
  woodruff_hero: ["mascotte", "mèche du temps"],
  professor_azimuth: ["civil", "cadran savant"],
  master_boozook: ["mascotte", "spirale de sage"],

  // Skibidi
  cameraman_skibidi: ["machine", "cadre d’objectif"],
  speakerman_skibidi: ["machine", "cercles de haut-parleur"],
  tvman_skibidi: ["machine", "mire télévisée"],

  // Squid Game
  gi_hun_squid: ["tenue", "numéro 456"],
  sae_byeok_squid: ["tenue", "numéro 067"],
  ali_squid: ["tenue", "numéro 199"],

  // La Casa de Papel
  professor_casa: ["tenue", "plan quadrillé"],
  tokyo_casa: ["tenue", "masque sur pli rouge"],
  nairobi_casa: ["tenue", "empreinte de billet"],

  // Skrillex
  skrillex_avatar: ["scène", "chute de fréquence"],
  bass_rider_skrillex: ["scène", "onde grave ascendante"],
  laser_dj_skrillex: ["scène", "éclair de console"],

  // Gorillaz
  "2d_gorillaz": ["scène", "double orbite sombre"],
  noodle_gorillaz: ["scène", "nouille en corde"],
  russel_gorillaz: ["scène", "percussion circulaire"],

  // Indila
  indila_avatar: ["scène", "feuille dans le vent"],
  danse_echo: ["écho", "pas de valse"],
  mini_world_spirit: ["écho", "globe miniature"],

  // Secret of Monkey Island
  guybrush_threepwood: ["tenue", "nœud de pirate novice"],
  elaine_marley: ["tenue", "sceau de gouverneur"],
  stan_monkey: ["tenue", "carreaux en trompe-l’œil"],

  // Zombies Ate My Neighbors
  zeke_zamn: ["tenue", "lunettes en relief"],
  julie_zamn: ["tenue", "casquette de banlieue"],
  neighbor_rescue: ["civil", "maison sous étoile"],

  // Wrong Turn
  jessie_wrongturn: ["tenue", "sentier de montagne"],
  chris_wrongturn: ["tenue", "carrefour de forêt"],
  carly_wrongturn: ["civil", "balise de détour"],

  // Kyary Pamyu Pamyu
  kyary_avatar: ["scène", "bonbon en spirale"],
  ponpon_dancer: ["scène", "paumes en rythme"],
  fashion_spirit_kyary: ["écho", "nœud géant stylisé"],

  // Karune Cal
  karune_cal_avatar: ["machine", "ossature stylisée"],
  calcium_endoskeleton: ["machine", "charnière de calcium"],
  chibi_cal_san: ["mascotte", "petite boucle de robot"],

  // Sub Urban
  sub_urban_avatar: ["scène", "mobile de berceau"],
  cradles_echo: ["écho", "balancement de rêve"],
  freak_dancer_sub: ["scène", "pas de foire"],

  // Billie Eilish
  billie_avatar: ["scène", "courbe de voix basse"],
  neon_shadow_billie: ["écho", "contre-jour néon"],
  whisper_beat_billie: ["écho", "souffle en pointillé"],

  // Bella Poarch
  bella_poarch_avatar: ["scène", "cœur de mécanique"],
  doll_guard_bella: ["mascotte", "joint de poupée de scène"],
  inferno_dancer_bella: ["scène", "flamme de piste"],

  // Man with a Mission
  mwam_avatar: ["scène", "museau de masque blanc"],
  dj_santa_monica: ["scène", "sillon de meute"],
  rock_commando_mwam: ["scène", "griffe de cordes"],

  // Guns N Roses
  gnr_frontman: ["scène", "rose de scène"],
  slash_avatar: ["scène", "haut-de-forme et corde"],
  jungle_drummer_gnr: ["scène", "frappe de jungle"],

  // Band-Maid
  bandmaid_avatar: ["scène", "tablier plissé de scène"],
  guitar_maid: ["scène", "dentelle à six cordes"],
  drum_maid: ["scène", "caisse à galons"],

  // Bring Me the Horizon
  bmth_avatar: ["scène", "glitch de voix"],
  amo_signal: ["écho", "cœur fractal"],
  mosh_guard_bmth: ["scène", "cercle de foule"],

  // Blackpink
  blackpink_avatar: ["ensemble", "deux tons de scène"],
  pink_venom_dancer: ["scène", "ruban de venin rose"],
  blink_guard: ["scène", "étoile clignotante"],

  // Lil Nas X
  lilnasx_avatar: ["scène", "arc de Montero"],
  star_walkin_echo: ["écho", "empreinte étoilée"],
  rodeo_guard: ["scène", "lasso de danse"],

  // Eminem
  eminem_avatar: ["scène", "miroir de refrain"],
  stan_echo: ["écho", "enveloppe de fan"],
  detroit_cipher: ["scène", "rimes sur grille"],

  // Atarashii Gakko
  atarashii_unit: ["ensemble", "plis de chorégraphie"],
  school_dancer_ag: ["scène", "pas synchronisé"],
  megaphone_ag: ["écho", "cône de voix"],

  // Queen Bee
  queen_bee_avatar: ["scène", "couronne en alvéoles"],
  honey_dancer_qb: ["scène", "goutte de miel"],
  velvet_signal_qb: ["écho", "onde de velours"],

  // Ghost
  papa_emeritus: ["scène", "mitre de spectacle"],
  nameless_ghoul: ["scène", "masque de chœur"],
  sister_imperator: ["scène", "voile de coulisse"],

  // Babymetal
  babymetal_unit: ["ensemble", "oreilles de renard en rythme"],
  fox_god_signal: ["écho", "queue de renard lumineuse"],
  kami_band_guard: ["scène", "cadence de chœur"],

  // Ladybaby
  ladybaby_unit: ["ensemble", "nœud sur accord grave"],
  idol_guard_ladybaby: ["scène", "étoile d’idole"],
  metal_cute_signal: ["écho", "cœur dentelé"],

  // Bigflo & Oli
  bigflo_oli_unit: ["ensemble", "deux micros de Toulouse"],
  toulouse_crowd: ["ensemble", "vague de public"],
  verse_guard_bfo: ["scène", "barre de couplet"],

  // Little Big
  ilya_prusikin_lb: ["scène", "roue de refrain"],
  sonya_tayurskaya_lb: ["scène", "pas de danse décalé"],
  danny_zuckerman_lb: ["scène", "motif de contretemps"],
  viktor_sibrinin_lb: ["scène", "triangle de scène"],

  // The Weeknd
  weeknd_avatar: ["scène", "néon rouge nocturne"],
  neon_driver_weeknd: ["scène", "virage sous néon"],
  starboy_echo: ["écho", "reflet d’étoile"],

  // Hoshi
  hoshi_avatar: ["scène", "constellation de refrain"],
  parapluie_echo: ["écho", "baleines de parapluie"],
  coeur_guard_hoshi: ["scène", "cœur en éclats"],

  // Ado
  ado_avatar: ["scène", "rose bleue en ombre"],
  uta_echo_ado: ["écho", "note de chanson"],
  rebellion_dancer_ado: ["scène", "pas de révolte"],

  // ASMRZ
  asmrz_avatar: ["scène", "syllabes en boucle"],
  whisper_operator: ["scène", "billet de rythme"],
  microphone_guard: ["scène", "micro de proximité"],

  // Lady Gaga
  gaga_avatar: ["scène", "facette de scène"],
  little_monster_guard: ["scène", "petite griffe"],
  chromatica_dancer: ["scène", "cercle chromatique"],

  // Within Temptation
  within_temptation_avatar: ["scène", "arc symphonique"],
  angelic_guitar_wt: ["objet", "cordes ailées"],
  cathedral_drum_wt: ["objet", "voûte de percussion"],

  // Nightwish
  nightwish_avatar: ["scène", "roue de manège"],
  opera_voice_nightwish: ["écho", "portée d’opéra"],
  metal_ship_nightwish: ["objet", "voiles métalliques"],

  // Ultra Vomit
  ultravomit_avatar: ["scène", "grimace de refrain"],
  parody_riffer_uv: ["scène", "corde parodique"],
  blast_joke_uv: ["scène", "frappe comique"],

  // PSY
  psy_avatar: ["scène", "lunettes de scène"],
  gangnam_dancer: ["scène", "pas de cheval"],
  kpop_crowd_psy: ["ensemble", "vague de danse"],

  // Tommy Heavenly6
  tommy_heavenly_avatar: ["scène", "croissant gothique"],
  goth_candy_echo: ["écho", "sucre en spirale"],
  punk_bunny_guard: ["mascotte", "oreilles de lapin punk"],

  // Black Eyed Peas
  bep_unit: ["ensemble", "quatuor de pulsations"],
  boom_dancer_bep: ["scène", "pas de basse"],
  party_signal_bep: ["écho", "confettis de piste"],

  // Shaka Ponk
  shaka_ponk_avatar: ["ensemble", "accord de singe"],
  goz_signal: ["écho", "museau numérique"],
  punk_drum_shaka: ["objet", "battement punk"],

  // Shakira
  shakira_avatar: ["scène", "onde de danse"],
  she_wolf_echo: ["écho", "croissant de louve"],
  waka_guard: ["scène", "pas collectif"],

  // Deadmau5
  deadmau5_avatar: ["scène", "deux disques de casque"],
  edm_grid_mouse: ["mascotte", "souris en LED"],
  laser_sync_mau5: ["écho", "rayons synchrones"],

  // Cthulhu
  investigator_cthulhu: ["civil", "angle impossible"],
  deep_one_hybrid: ["créature", "branchies de récif"],
  miskatonic_scholar: ["civil", "sceau de bibliothèque"],

  // Necronomicon
  occult_reader_necro: ["civil", "page interdite"],
  deadite_scribe: ["créature", "écriture inversée"],
  ritual_guard_necro: ["tenue", "cercle de rituel"],

  // Re-Animator
  herbert_west: ["civil", "fiole verte de laboratoire"],
  dan_cain: ["civil", "tracé de pouls"],
  megan_halsey: ["civil", "silhouette de campus"],

  // Digimon Celestial Rift
  angewomon_digi: ["tenue", "aile et casque ailé"],
  lady_devimon_digi: ["tenue", "aile obscure"],
  beelzemon_digi: ["tenue", "roue de moto"],
  darcmon_digi: ["tenue", "plume de guide"],

  // Aural Vampire
  exo_chika_av: ["scène", "crocs de scène"],
  raveman_av: ["scène", "masque de cabine"],
  wu_chy_av: ["scène", "accord de nuit"],
  higuchuuhei_av: ["scène", "battement fluorescent"],
  zen_av: ["scène", "fréquence grave"],
  izu_av: ["scène", "étoile de clavier"],

  // Buckethead
  buckethead_avatar: ["scène", "seau et masque de scène"],
  death_cube_k_echo: ["écho", "cube sonore"],
  pike_riff_signal: ["écho", "ligne de guitare"],

  // Korn
  korn_avatar: ["scène", "nœud de scène"],
  seven_string_riff: ["écho", "sept cordes parallèles"],
  bagpipe_signal: ["écho", "souffle de cornemuse"],

  // Marilyn Manson
  manson_avatar: ["scène", "projecteur fêlé"],
  mechanical_animal: ["machine", "rouage animal"],
  pale_emperor_echo: ["écho", "couronne pâle"],

  // Silent Hill f
  hinako_shf: ["tenue", "pétale écarlate"],
  shu_iwai_shf: ["tenue", "carnet de voisinage"],
  rinko_nishida_shf: ["tenue", "nœud de camaraderie"],
  sakuko_igarashi_shf: ["tenue", "pli de sanctuaire"],

  // The Lord of the Rings
  aragorn_lotr: ["tenue", "étoile des rôdeurs"],
  gandalf_lotr: ["tenue", "pointe de chapeau gris"],
  legolas_lotr: ["tenue", "feuille elfique"],
  gimli_lotr: ["armure", "tresse de nain"],

  // Titanfall 2
  jack_cooper_tf2: ["armure", "visière de pilote"],
  bt_7274_tf2: ["machine", "œil unique du Titan"],
  sarah_briggs_tf2: ["tenue", "écu de la milice"],

  // Pirates of the Caribbean
  jack_sparrow_potc: ["tenue", "rose de compas"],
  elizabeth_swann_potc: ["tenue", "pièce de pirate"],
  will_turner_potc: ["tenue", "étincelle de forge"],

  // Them!
  ben_peterson_them: ["tenue", "empreinte de fourmi"],
  pat_medford_them: ["civil", "antenne sous loupe"],
  robert_graham_them: ["tenue", "carte de désert"],

  // Cyberpunk
  v_cyberpunk: ["tenue", "piste de circuit"],
  johnny_silverhand_cp: ["écho", "main argentée"],
  panam_palmer_cp: ["tenue", "roue de nomade"],

  // The Creator
  joshua_taylor_creator: ["tenue", "rotule de membre artificiel"],
  alphie_creator: ["machine", "arc de tête synthétique"],
  harun_creator: ["machine", "encoche de simulant"],

  // Day of the Dead
  sarah_bowman_dotd: ["civil", "grille de laboratoire"],
  john_dotd: ["tenue", "hélice de refuge"],
  bill_mcdemott_dotd: ["civil", "onde radio"],

  // Night of the Living Dead
  ben_nold: ["tenue", "planches de ferme"],
  barbra_nold: ["civil", "fenêtre de refuge"],
  tom_nold: ["tenue", "piste de ferme"],

  // Land of the Dead
  riley_denbo_lotd: ["tenue", "grille du convoi"],
  slack_lotd: ["tenue", "croix de ruelle"],
  charlie_lotd: ["tenue", "empreinte de remorque"],

  // Zombi
  peter_west_zombi: ["civil", "carnet de reporter"],
  anne_bowles_zombi: ["civil", "île en négatif"],
  brian_hull_zombi: ["tenue", "cordage de pont"],

  // Terminator
  terminator_sarah_connor: ["tenue", "ligne de fuite temporelle"],
  terminator_kyle_reese: ["tenue", "éclair temporel"],
  t800_protector_t2: ["machine", "reflet rouge sous lunettes"],

  // RoboCop
  alex_murphy_robocop: ["armure", "visière en fente de Detroit"],
  robocop_anne_lewis: ["tenue", "écusson de partenaire à Detroit"],
  robocop_warren_reed: ["tenue", "galon de commissariat"],

  // The Dark Knight
  batman_tdk: ["armure", "ailes noires segmentées"],
  jim_gordon_tdk: ["tenue", "monture de commissaire"],
  lucius_fox_tdk: ["civil", "plan de prototype"],

  // Kill Bill
  beatrix_kiddo_kb: ["tenue", "double ligne jaune"],
  hattori_hanzo_kb: ["civil", "sceau de forge"],
  kill_bill_pai_mei: ["tenue", "mèche de barbe blanche"],

  // Rocky
  rocky_balboa: ["tenue", "gant de boxe en relief"],
  apollo_creed: ["tenue", "étoile de ring"],
  adrian_balboa: ["civil", "cristal de patinoire"],

  // Rambo
  john_rambo: ["tenue", "bandeau en pointe"],
  sam_trautman: ["tenue", "insigne de mentor"],
  co_bao: ["tenue", "tracé du fleuve"],

  // Commando
  john_matrix_commando: ["tenue", "sangle de montagne"],
  cindy_commando: ["civil", "ailes de ligne"],
  general_kirby_commando: ["tenue", "étoile de général"],

  // The Silence of the Lambs
  clarice_starling: ["tenue", "cocon et badge"],
  jack_crawford_sotl: ["tenue", "plan d’enquête"],
  barney_matthews_sotl: ["civil", "clé de veille"],

  // The Da Vinci Code
  robert_langdon_dvc: ["civil", "suite de symboles"],
  sophie_neveu_dvc: ["civil", "crypte de chiffres"],
  bezu_fache_dvc: ["tenue", "rose de piste"],

  // Evil Dead (2013)
  mia_allen_ed2013: ["tenue", "arbre de cabane"],
  david_allen_ed2013: ["tenue", "empreinte de seuil"],
  eric_ed2013: ["civil", "page déchiffrée"],

  // Ash vs Evil Dead
  ash_williams_aveds: ["tenue", "boucle de manche mécanique"],
  pablo_bolivar_aveds: ["tenue", "amulette du passeur"],
  kelly_maxwell_aveds: ["tenue", "coude de veste"],

  // Zorro
  diego_de_la_vega_zorro: ["tenue", "Z de maître"],
  alejandro_murrieta_zorro: ["tenue", "masque de relève"],
  elena_montera_zorro: ["tenue", "rose de duel"],

  // Fantomas
  commissaire_juve_fantomas: ["tenue", "képi de commissaire"],
  fandor_fantomas: ["civil", "colonne de presse"],
  helene_fantomas: ["civil", "pellicule de reportage"],

  // Men in Black
  agent_j_mib: ["tenue", "lunettes neuves"],
  agent_k_mib: ["tenue", "verres noirs patinés"],
  agent_l_mib: ["civil", "scan extraterrestre"],

  // 28 Days Later
  jim_28dl: ["tenue", "plan de Londres vide"],
  selena_28dl: ["tenue", "courbe de survie"],
  hannah_28dl: ["civil", "petite balise de route"],

  // Home Alone
  kevin_mccallister: ["civil", "schéma de maison"],
  old_man_marley: ["civil", "flocon de trottoir"],
  kate_mccallister: ["civil", "billet de retour"],

  // Last Action Hero
  jack_slater_lah: ["tenue", "étoile de policier de cinéma"],
  danny_madigan_lah: ["civil", "ticket doré"],
  whiskers_lah: ["mascotte", "moustaches animées"],

  // Minions
  kevin_minions: ["mascotte", "touffe de chef"],
  stuart_minions: ["mascotte", "monocle rond"],
  bob_minions: ["mascotte", "deux yeux dépareillés"],

  // Lilo & Stitch
  stitch_626: ["créature", "deux oreilles crantées"],
  lilo_pelekai: ["civil", "fleur et appareil photo"],
  nani_pelekai: ["civil", "vague de famille"],

  // Ben 10
  ben_tennyson: ["tenue", "cadran de l’Omnitrix"],
  gwen_tennyson: ["tenue", "étoile de mana"],
  kevin_levin: ["tenue", "textures absorbées"],

  // Sonic
  sonic_hedgehog: ["mascotte", "pics de vitesse bleus"],
  miles_tails_prower: ["mascotte", "deux queues en hélice"],
  knuckles_echidna: ["mascotte", "poing à deux pointes"],

  // Avatar (Na'vi)
  jake_sully_avatar: ["tenue", "points de lumière na’vi"],
  neytiri_avatar: ["tenue", "fil de perles de forêt"],
  kiri_avatar: ["tenue", "nervure de racine"],

  // Ice Age
  manny_iceage: ["créature", "défenses courbes"],
  sid_iceage: ["créature", "griffe de paresseux"],
  diego_iceage: ["créature", "deux crocs de glace"],

  // Stan Helsing
  stan_helsing: ["tenue", "étiquette de vidéo"],
  nadine_helsing: ["tenue", "guirlande de parodie"],
  teddy_helsing: ["tenue", "épaulette de parodie"],

  // Superhero Movie
  rick_riker_sm: ["tenue", "paire d’ailes de héros"],
  trey_sm: ["tenue", "cadre de copain"],
  jill_johnson_sm: ["civil", "nœud de lycée"],

  // Assassin's Creed
  ezio_auditore_ac: ["tenue", "bec de capuche"],
  desmond_miles_ac: ["tenue", "grille de mémoire"],
  kassandra_ac: ["armure", "plume d’aigle"],

  // The Big Bang Theory
  sheldon_cooper_tbbt: ["civil", "formule d’atome"],
  leonard_hofstadter_tbbt: ["civil", "verres de physicien"],
  penny_tbbt: ["civil", "étoile de casting"],

  // Minecraft
  steve_minecraft: ["tenue", "pavé de pioche"],
  alex_minecraft: ["tenue", "carré cuivré"],
  villager_librarian_mc: ["mascotte", "livre en pixels"],

  // The Smurfs
  papa_smurf: ["mascotte", "bonnet rouge"],
  smurfette: ["mascotte", "boucle blonde"],
  hefty_smurf: ["mascotte", "cœur de costaud"],

  // Tintin
  tintin_hero: ["tenue", "houppette en virgule"],
  captain_haddock: ["tenue", "ancre au col de marin"],
  professor_calculus: ["civil", "pendule de savant"],

  // Asterix & Obelix
  asterix_gaul: ["tenue", "ailes de casque"],
  obelix_gaul: ["tenue", "rayures de menhir"],
  getafix_gaul: ["civil", "feuille de gui"],

  // Zootopia
  judy_hopps: ["mascotte", "écusson aux longues oreilles"],
  nick_wilde: ["mascotte", "cravate de renard"],
  chief_bogo: ["mascotte", "cornes de commandant"],

  // Inside Out
  joy_insideout: ["mascotte", "étoile de mémoire jaune"],
  sadness_insideout: ["mascotte", "larme bleue et lunettes"],
  anger_insideout: ["mascotte", "flamme rouge de cravate"],

  // The Conjuring
  lorraine_warren: ["civil", "médaillon de vision"],
  ed_warren: ["civil", "bande magnétique"],
  carolyn_perron: ["civil", "silhouette de maison"],

  // Insidious
  josh_lambert: ["civil", "lanterne du lointain"],
  elise_rainier: ["civil", "voile de médium"],
  renai_lambert: ["civil", "clavier de piano"],

  // Mad Max: Fury Road
  max_rockatansky_fr: ["tenue", "mors de masque"],
  furiosa_fr: ["tenue", "charnière de bras mécanique"],
  nux_fr: ["tenue", "cercle de volant"],

  // John Wick
  john_wick: ["tenue", "bouton de costume sombre"],
  caine_jw: ["tenue", "courbe de canne"],
  bowery_king_jw: ["tenue", "plume de pigeon"],

  // Spy Kids
  carmen_cortez: ["tenue", "montre d’espionne"],
  juni_cortez: ["tenue", "lunettes de poche"],
  gregorio_cortez: ["tenue", "valise d’agent"],

  // The Mummy
  rick_oconnell_mummy: ["tenue", "courroie de fouilles"],
  evelyn_carnahan_mummy: ["civil", "tranche de livre antique"],
  ardeth_bay_mummy: ["tenue", "étoile des gardiens"],

  // Universal Soldier
  luc_deveraux_us: ["armure", "code de soldat"],
  veronica_roberts_us: ["civil", "objectif de journaliste"],
  maggie_us: ["civil", "clé de mémoire"],

  // The Purge
  the_purge_2013_james_sandin: ["tenue", "plan de résidence"],
  the_purge_2013_mary_sandin: ["civil", "volet de maison"],
  the_purge_2013_zoey_sandin: ["civil", "lueur de fenêtre"],

  // The Expendables
  barney_ross_exp: ["tenue", "écusson usé d’escouade"],
  lee_christmas_exp: ["tenue", "plume de béret"],
  gunner_jensen_exp: ["tenue", "chevrons de convoi"],

  // Blade Runner
  rick_deckard_br: ["tenue", "origami de licorne"],
  rachael_br: ["civil", "reflet de souvenir"],
  k_br2049: ["tenue", "cheval de bois"],

  // Ghosts of Mars
  melanie_ballard_gom: ["tenue", "étoile de colonie"],
  desolation_williams_gom: ["tenue", "rail de poussière rouge"],
  bashira_kincaid_gom: ["tenue", "écusson de patrouille martienne"],

  // Small Soldiers
  archer_gorgonite: ["mascotte", "écu de Gorgonite"],
  alan_abernathy_ss: ["civil", "étagère de jouets"],
  christy_fimple_ss: ["civil", "vitrine miniature"],

  // Heart Eyes
  ally_mccabe_he: ["civil", "cœur en carte postale"],
  jay_simmonds_he: ["civil", "boucle de rendez-vous"],
  monica_he: ["civil", "enveloppe de fête"],

  // Chainsaw Man
  denji_chainsaw: ["tenue", "anneau de tirette"],
  power_blood_fiend: ["tenue", "deux cornes rouges"],
  aki_hayakawa: ["tenue", "nœud de queue haute"],

  // Cyberpunk: Edgerunners
  david_martinez: ["tenue", "veste à éclats jaunes"],
  lucy_edgerunners: ["tenue", "orbite de lune"],
  rebecca_edgerunners: ["tenue", "deux mèches turquoise"],

  // Demon Slayer
  tanjiro_kamado: ["tenue", "damier vert et noir"],
  nezuko_kamado: ["tenue", "fleur de chanvre rose"],
  zenitsu_agatsuma: ["tenue", "triangles de foudre"],

  // Parasyte
  shinichi_migi: ["ensemble", "œil en paume"],
  satomi_murano: ["civil", "tresse de souvenir"],
  mamoru_uda: ["ensemble", "profil de mâchoire"],

  // Steins;Gate
  rintaro_okabe: ["tenue", "cadran de laboratoire"],
  kurisu_makise: ["tenue", "cravate et rouage"],
  itaru_hashida: ["tenue", "touches entrelacées"],

  // Zero Escape: The Nonary Games
  junpei_tenmyouji: ["tenue", "bracelet du neuf"],
  akane_kurashiki: ["tenue", "feuille de trèfle temporel"],
  sigma_klim: ["tenue", "lettre grecque sur écran"],

  // JoJo's Bizarre Adventure
  jotaro_kujo: ["tenue", "chaîne de casquette"],
  joseph_joestar: ["tenue", "vrille de vigne"],
  giorno_giovanna: ["tenue", "coccinelles dorées"],

  // Rurouni Kenshin
  kenshin_himura: ["tenue", "croix de joue"],
  kaoru_kamiya: ["tenue", "ruban de dojo"],
  sanosuke_sagara: ["tenue", "signe de veste"],

  // Tokyo Ghoul
  ken_kaneki: ["tenue", "masque à fermeture"],
  touka_kirishima: ["tenue", "aile unique"],
  koutarou_amon: ["tenue", "sceau d’inspecteur"],

  // Cowboy Bebop
  spike_spiegel: ["tenue", "pli de costume bleu"],
  faye_valentine: ["tenue", "carte de casino"],
  jet_black: ["tenue", "joint de bras mécanique"],

  // Dragon Ball Z
  goku_dbz: ["tenue", "cercle de tenue orange"],
  vegeta_dbz: ["armure", "plastron saiyan"],
  piccolo_dbz: ["tenue", "pli de turban blanc"],

  // Elfen Lied
  elfen_lied_lucy: ["tenue", "deux petites cornes"],
  elfen_lied_kouta: ["civil", "toit de refuge"],
  elfen_lied_nana: ["civil", "rubans de paix"],

  // Fullmetal Alchemist
  edward_elric: ["tenue", "joint d’automail"],
  alphonse_elric: ["armure", "sceau dans l’armure vide"],
  roy_mustang: ["tenue", "cercle de flamme"],

  // Gantz
  kei_kurono: ["armure", "points noirs du costume"],
  masaru_kato: ["armure", "arc de protection"],
  reika_shimohira: ["armure", "reflet de scène"],

  // Psycho-Pass
  akane_tsunemori: ["tenue", "courbe de coefficient"],
  shinya_kogami: ["tenue", "silhouette de limier"],
  nobuchika_ginoza: ["tenue", "barre de lunettes"],

  // Mashle
  mash_burnedead: ["tenue", "chou à la crème"],
  finn_ames: ["tenue", "plume de dortoir"],
  lance_crown: ["tenue", "pendentif et gravité"],

  // Solo Leveling
  sung_jinwoo: ["tenue", "ombre de couronne"],
  cha_haein: ["tenue", "éclat du chasseur"],
  yoo_jinho: ["armure", "écu de compagnon"],

  // Frieren: Beyond Journeys End
  frieren_elf: ["tenue", "boucle d’oreille rouge"],
  fern_mage: ["tenue", "étoile de grimoire"],
  stark_warrior: ["tenue", "cicatrice et courage"],

  // Deadman Wonderland
  ganta_igarashi: ["tenue", "éclat rouge de prison"],
  shiro_deadman: ["tenue", "spirale de sucre"],
  senji_kiyomasa: ["tenue", "aile de corbeau"],

  // Devilman
  akira_fudo: ["tenue", "aile de démon"],
  miki_makimura: ["civil", "ligne de piste"],
  miko_kuroda: ["tenue", "foulée dédoublée"],

  // Neon Genesis Evangelion
  shinji_ikari: ["ensemble", "corne violette de l’unité 01"],
  asuka_langley: ["ensemble", "double optique rouge du 02"],
  rei_ayanami: ["ensemble", "œil central du 00"],

  // Naruto
  naruto_uzumaki_young: ["tenue", "spirale et moustaches"],
  sasuke_uchiha_young: ["tenue", "éventail du clan"],
  sakura_haruno_young: ["tenue", "fleur de cerisier"],

  // Naruto Shippuden
  naruto_six_paths: ["tenue", "spirale du retour"],
  sasuke_rinnegan: ["tenue", "nœud de corde"],
  kakashi_war: ["tenue", "feuille sur bandeau incliné"],

  // Boruto: Naruto Next Generations
  boruto_uzumaki: ["tenue", "éclair de génération"],
  sarada_uchiha: ["tenue", "lunettes rouges du clan"],
  mitsuki_boruto: ["tenue", "boucle de serpent"],

  // Boruto: Two Blue Vortex
  boruto_tbv: ["tenue", "double tourbillon"],
  sarada_tbv: ["tenue", "soleil et lunettes"],
  kawaki_tbv: ["tenue", "diagonale de marque"],

  // One Punch Man
  saitama_opm: ["tenue", "pli de cape blanche"],
  genos_opm: ["machine", "joint de bras cybernétique"],
  tatsumaki_opm: ["tenue", "vortex de boucles vertes"],

  // Sword Art Online: Gun Gale Online
  sinon_ggo: ["tenue", "écharpe de terrain virtuel"],
  kirito_ggo: ["tenue", "mèche longue d’avatar"],
  llenn_ggo: ["tenue", "oreilles de bonnet rose"],

  // Sword Art Online
  kirito_sao: ["tenue", "bord de manteau noir"],
  asuna_sao: ["tenue", "croix de guilde"],
  klein_sao: ["tenue", "bandeau rouge noué"],

  // Les Aventures de Saturnin
  saturnin_duck: ["créature", "empreintes de caneton"],
  police_dog_saturnin: ["créature", "patte de patrouille"],
  professor_popof: ["civil", "loupe de professeur"],

  // MagiC JacK
  magic_jack_ginolin: ["tenue", "éclat de tour de magie"],
  max_rage_ginolin: ["tenue", "vague de colère"],
  sapiens_witness: ["civil", "carnet de témoin"],

  // Teen Titans
  robin_tt: ["tenue", "masque de meneur"],
  cyborg_tt: ["armure", "œil cybernétique"],
  raven_tt: ["tenue", "gemme de capuche"],
  starfire_tt: ["tenue", "étoile verte"],
  beast_boy_tt: ["tenue", "empreinte changeante"],

  // Godzilla
  godzilla_1954: ["créature", "plaques dorsales de 1954"],
  godzilla_millennium: ["créature", "épines de Millennium"],
  legendary_godzilla: ["créature", "relief dorsal de 2019"],

  // A Nightmare on Elm Street
  nightmare_elm_street_nancy_thompson: ["civil", "numéro de porte 1428"],
  nightmare_elm_street_kristen_parker: ["civil", "seuil de rêve"],
  nightmare_elm_street_glen: ["civil", "onde de réveil"],

  // Thalassa Mnémique
  neris_vale: ["tenue", "courbe de mémoire abyssale"],
  oryn_pell: ["armure", "hublot de casque à poignée"],
  sio_lume: ["tenue", "capuche en vague"],

  // Méridien Creux
  kael_venn: ["tenue", "seconde manquante"],
  ysolde_quarz: ["tenue", "pendule de quartz"],
  bramm_treize: ["armure", "treize crans du rempart"],

  // Viridienne Ultime
  eira_solenne: ["tenue", "graine stellaire"],
  cael_rhizome: ["tenue", "ramure de cape"],
  mousse_noeud: ["machine", "nœud de mousse"],

  // Neon Requiem
  nyra_vale: ["tenue", "courbe de la Ghostline"],
  jax_rook: ["armure", "ligne de dette effacée"],
  imani_quell: ["civil", "pouls de clinique"],

  // The Aether Crown
  elara_voss: ["tenue", "rose des routes interdites"],
  bram_quill: ["tenue", "pignon de tablier"],
  merek_flint: ["armure", "couronne de chaudière"],

  // Meridian Clockwork
  seraphine_meridius: ["tenue", "aiguille de l’Heure franche"],
  lio_ferrante: ["tenue", "premier cadran"],
  brother_ors: ["tenue", "pli d’étole monastique"],

  // Iron Tempest
  mara_veylan: ["tenue", "double ligne de front"],
  anton_rook: ["armure", "roue de locomotive"],
  ilya_cross: ["tenue", "pli de voile nocturne"],

  // Helios 56
  celeste_ray: ["civil", "courbe du laboratoire"],
  nova_bell: ["tenue", "orbite de ligne lunaire"],
  aura_7: ["machine", "feu de secours ivoire"],

  // Kemet: The Devoured Sun
  nefra_balance: ["tenue", "plateaux de la balance"],
  khepri_sen: ["armure", "barque solaire"],
  taset_lioness: ["tenue", "crinière de sable"],

  // Imperium Aeternum
  aurelia_marcellina: ["tenue", "flamme civique"],
  cassian_varro: ["armure", "enseigne de légion"],
  numa_corvinus: ["tenue", "plume de présage"],

  // Aegea: War of the Moirai
  thaleia_naxos: ["tenue", "voile de Naxos"],
  melantho_seer: ["tenue", "ligne de destin bifurquée"],
  doros_bronzehand: ["tenue", "empreinte de forge en bronze"],

  // Nine Realms: Last Twilight
  eira_hrafnsdottir: ["tenue", "entrelacs du dernier pont"],
  sten_ulfsson: ["tenue", "piste de loup"],
  yrsa_rune_binder: ["tenue", "racines de runes"],

  // Tawantinsuyu: The Split Sun
  killa_mayu: ["tenue", "chemin de crête"],
  rumi_illa: ["armure", "joints de pierres"],
  sumaq_khipu: ["tenue", "cordes de mémoire nouées"],

  // Yomi no Kage
  rei_kagetsu: ["tenue", "sceau de papier plié"],
  aoi_mikazuki: ["tenue", "croissant du haori"],
  daichi_kurogane: ["tenue", "écaille de fer rouge"],

  // Mandate of Nine Heavens
  lin_yue: ["tenue", "rouleau de décret"],
  wei_long: ["armure", "écaille de fleuve"],
  mei_zhen: ["tenue", "pli de message ancestral"],

  // Mythos Primordia
  astra_vey: ["tenue", "constellation primitive"],
  korun_stoneborn: ["créature", "arête de pierre mère"],
  nyme_first_song: ["scène", "onde du premier chant"],

  // The Crownless Sea
  ysara_flint: ["tenue", "nœud du libre équipage"],
  milo_quill: ["tenue", "carte de courants contraires"],
  brann_crow: ["tenue", "assemblage de chantier naval"],

  // Aetherion: Seven Laws of Magic
  lyra_hexwind: ["tenue", "sept lois croisées"],
  orin_vale: ["tenue", "fiole de partage"],
  nessa_vire: ["armure", "rune restituée"],

  // Infernum: Nine Pits
  mercy_ash: ["tenue", "courbe de passeuse"],
  azael_vorn: ["armure", "cornes du troisième gouffre"],
  morcant_bound: ["armure", "maillon de geôlier"],

  // Ilyr Concordat
  seyra_tal: ["créature", "facette d’Auralith"],
  korr_venn: ["créature", "relief de carapace Draxid"],
  ixo_9: ["machine", "interface Nym"],

  // The Drowned Testament
  mara_ell: ["civil", "lettre de l’Institut Pelagic"],
  jonas_mire: ["tenue", "lueur du phare de Greywake"],
  oona_vell: ["tenue", "carte de rêve pliée"],

  // Valedor: The Shattered Crown
  aelwen_starbough: ["tenue", "feuille des anciens sous-bois"],
  brokk_embervein: ["tenue", "nœud du serment reforgé"],
  goruk_ash_tusk: ["tenue", "défense de cendre"],

  // Aevum Fracture
  elise_varenne: ["tenue", "sceau des quatre capitales"],
  tomas_grey: ["armure", "charpente du Ciel"],
  safiya_nadir: ["tenue", "rouleau des archives océaniques"],

  // Poppy Playtime
  poppy_player: ["tenue", "paire de mains de jouet"],
  poppy_doll: ["mascotte", "boucle de poupée rousse"],
  kissy_missy: ["créature", "ruban de peluche rose"],

  // Plants vs. Zombies
  pvz_peashooter: ["créature", "tube de pousse"],
  pvz_sunflower: ["créature", "couronne de pétales"],
  pvz_wallnut: ["créature", "coque de noix"],

  // Happy Wheels
  hw_wheelchair_guy: ["tenue", "roue de fauteuil"],
  hw_business_guy: ["tenue", "roue de bureau"],
  hw_irresponsible_dad: ["tenue", "pédale de vélo"],

  // Marble Hornets
  mh_jay_merrick: ["civil", "bande de caméra"],
  mh_tim_wright: ["civil", "masque blanc lisse"],
  mh_jessica_locke: ["civil", "photo manquante"],

  // The Horribly Slow Murderer
  ginosaji_jack: ["civil", "cuillère répétée"],
  ginosaji_mystic: ["civil", "pictogramme de prophétie"],
  ginosaji_doctor: ["civil", "courbe de patience"],

  // Sartorius Stedim Biotech
  sartorius_aseptic_operator: ["civil", "pli de blouse blanche"],
  sartorius_process_technician: ["civil", "diagramme de production"],
  sartorius_quality_controller: ["civil", "coche de qualité"],

  // Trololo
  trololo_eduard_khil: ["scène", "ruban de vocalise télévisée"],
  trololo_tv_orchestra: ["ensemble", "pupitres télévisés"],
  trololo_audience_chorus: ["ensemble", "refrain sans paroles"],

  // Rick Astley
  rick_astley_rick: ["scène", "micro sur pied"],
  rick_astley_live_band: ["ensemble", "portée de concert"],
  rick_astley_audience_chorus: ["ensemble", "vague de refrain"],

  // Nyan Cat
  nyan_cat_classic: ["créature", "traînée arc-en-ciel et glaçage"],
  nyan_cat_supernyan: ["créature", "étoile de vol"],
  nyan_cat_zombienyan: ["créature", "traînée de pixels pâles"],

  // Mr. Bean
  mr_bean_bean: ["tenue", "cravate et ourson"],
  mr_bean_teddy: ["objet", "deux boutons de tissu"],
  mr_bean_irma: ["civil", "carte de rendez-vous"],

  // Famille Pirate
  famille_pirate_victor: ["tenue", "ancre de famille"],
  famille_pirate_lucile: ["tenue", "rose des vents domestique"],
  famille_pirate_scampi: ["tenue", "petit pavillon pirate"],

  // The Wild Thornberrys
  wild_thornberrys_eliza: ["civil", "lunettes de naturaliste"],
  wild_thornberrys_darwin: ["mascotte", "main de chimpanzé"],
  wild_thornberrys_donnie: ["civil", "empreinte des bois"],

  // Téléchat
  telechat_groucha: ["mascotte", "patte de chat de plateau"],
  telechat_lola: ["mascotte", "plume de présentatrice"],
  telechat_leguman: ["mascotte", "masque de légume"],

  // Nicolas et Pimprenelle
  nicolas_pimprenelle_nicolas: ["civil", "lune de chambre"],
  nicolas_pimprenelle_pimprenelle: ["civil", "étoile de sommeil"],
  nicolas_pimprenelle_gros_nounours: ["mascotte", "patte d’ours en peluche"],

  // Le Donjon de Naheulbeuk
  naheulbeuk_ranger: ["tenue", "encoche de carte"],
  naheulbeuk_magicienne: ["tenue", "page de sort"],
  naheulbeuk_nain: ["mascotte", "tresse de barbe de donjon"],

  // Les Aventuriers du Survivaure
  survivaure_bleuten: ["tenue", "badge du Survivaure"],
  survivaure_johnson: ["tenue", "galon de bord usé"],
  survivaure_rasmusen: ["tenue", "pignon de réparation"],

  // Adoprixtoxis
  adoprixtoxis_gloomy: ["tenue", "courbe de sauvetage orbital"],
  adoprixtoxis_kellogs: ["civil", "cadran savant de bord"],
  adoprixtoxis_krote: ["machine", "signal de robot"],

  // Reflets d’Acide
  reflets_acide_wrandrall: ["tenue", "éclat d’héritage"],
  reflets_acide_zehirmahnn: ["tenue", "flamme élémentaire"],
  reflets_acide_zarakai: ["mascotte", "écu de nain en relief"],

  // Unreal Tournament
  unreal_tournament_malcom: ["armure", "rang de champion"],
  unreal_tournament_brock: ["armure", "épaulière d’arène"],
  unreal_tournament_lauren: ["armure", "blason de tournoi"],

  // Sanctum
  sanctum_skye_autumn: ["armure", "aile de tour"],
  sanctum_sweet_autumn: ["armure", "courbe du noyau"],
  sanctum_simo: ["machine", "numéro 025-58"],

  // Goat Simulator
  goat_simulator_pilgor: ["créature", "cornes de Pilgor"],
  goat_simulator_tall_goat: ["créature", "long cou tacheté"],
  goat_simulator_tony_shark: ["créature", "nageoire décalée"],

  // Quake
  quake_franchise_ranger: ["armure", "rune de passage"],
  quake_franchise_bitterman: ["armure", "sillon de capsule"],
  quake_franchise_matthew_kane: ["armure", "circuit strogg"],

  // Like a Dragon
  like_a_dragon_kazuma_kiryu: ["tenue", "dragon de costume gris"],
  like_a_dragon_ichiban_kasuga: ["tenue", "poisson du héros"],
  like_a_dragon_goro_majima: ["tenue", "serpent du bandeau"],

  // Italian Brainrot
  italian_brainrot_tralalero_tralala: ["créature", "baskets de requin"],
  italian_brainrot_ballerina_cappuccina: ["objet", "anse de tasse en danse"],
  italian_brainrot_lirili_larila: ["créature", "pas de cactus"],

  // Prey (2006)
  prey_2006_tommy_tawodi: ["tenue", "anneau de la Sphère"],
  prey_2006_jen: ["civil", "néon du bar"],
  prey_2006_enisi: ["écho", "courbe de guide spirituel"],

  // Beyond Good & Evil
  beyond_good_evil_jade: ["tenue", "diaphragme de photo"],
  beyond_good_evil_peyj: ["mascotte", "groin et mécanique"],
  beyond_good_evil_double_h: ["armure", "badge de Hillys"],

  // Metal: Hellsinger
  metal_hellsinger_unknown: ["créature", "ailes en mesure"],
  metal_hellsinger_paz: ["objet", "crâne de tempo"],
  metal_hellsinger_stolen_voice: ["écho", "silence entre deux notes"],

  // Dead by Daylight
  dead_by_daylight_dwight_fairfield: ["civil", "cravate de bureau froissée"],
  dead_by_daylight_meg_thomas: ["civil", "foulée de relais"],
  dead_by_daylight_claudette_morel: ["civil", "feuille de botaniste"],

  // Dante's Inferno
  dantes_inferno_dante: ["armure", "croix de pèlerin"],
  dantes_inferno_beatrice: ["écho", "lueur de mémoire"],
  dantes_inferno_virgil: ["écho", "vers de guide"],

  // Shadow Man
  shadow_man_michael_leroi: ["tenue", "masque des deux mondes"],
  shadow_man_mama_nettie: ["civil", "médaillon de passage"],
  shadow_man_jaunty: ["créature", "profil de serpent"],

  // Croc: Legend of the Gobbos
  croc_croc: ["mascotte", "fermoir de sac de voyage"],
  croc_beany_bird: ["créature", "plume de secours"],
  croc_king_rufus: ["mascotte", "couronne de Gobbo"],

  // Gex
  gex_gex: ["mascotte", "lunettes de gecko"],
  gex_agent_xtra: ["civil", "liaison de mission"],
  gex_alfred: ["mascotte", "nœud de majordome"],

  // NieR
  yorha_2b: ["tenue", "bordure noire de bandeau"],
  yorha_9s: ["tenue", "carré de scanner"],
  yorha_a2: ["tenue", "frange de tissu usé"],

  // Discipline: The Record of a Crusade
  discipline_takurou_hayami: ["civil", "page de parcours"],
  discipline_saori_otokawa: ["civil", "pli de registre scolaire"],
  discipline_ruri_nonomiya: ["civil", "sceau de dialogue"],

  // Bible Black
  bible_black_taki_minase: ["civil", "signet de livre fermé"],
  bible_black_kurumi_imari: ["civil", "feuille de carnet"],
  bible_black_hiroko_takashiro: ["civil", "cadre de tableau"],

  // Hotline Miami
  hotline_miami_jacket: ["tenue", "masque de coq"],
  hotline_miami_biker: ["tenue", "visière de motard"],
  hotline_miami_richter: ["tenue", "oreilles de masque gris"],

  // Warhammer 40,000: Space Marine
  space_marine_titus: ["armure", "plaque de capitaine"],
  space_marine_sidonus: ["armure", "galons de vétéran"],
  space_marine_leandros: ["armure", "sceau de compagnie"],

  // Back to the Future
  marty_mcfly: ["civil", "gilet et piste de roulettes"],
  emmett_brown: ["civil", "éclair d’horloge"],
  jennifer_parker: ["civil", "photo de retour"],

  // The Walking Dead — Telltale
  walking_dead_telltale_lee_everett: ["tenue", "bouton de chemise usé"],
  clementine_final_season: ["tenue", "casquette au D"],
  walking_dead_telltale_kenny: ["tenue", "visière de marin"],

  // Horizon Zero Dawn
  horizon_zero_dawn_aloy: ["tenue", "tresse et éclat du Focus"],
  horizon_zero_dawn_varl: ["tenue", "nœud des Nora"],
  horizon_zero_dawn_erend: ["armure", "cercle de forge oseram"],

  // Soldier of Fortune
  soldier_of_fortune_john_mullins: ["tenue", "insigne de terrain"],
  soldier_of_fortune_hawk_parsons: ["tenue", "aile de faucon"],
  soldier_of_fortune_sam_gladstone: ["civil", "carnet de liaison"],

  // Extreme Ghostbusters
  extreme_ghostbusters_kylie_griffin: ["tenue", "spire de lecture spectrale"],
  extreme_ghostbusters_eduardo_rivera: ["tenue", "onde de capture"],
  extreme_ghostbusters_garrett_miller: ["tenue", "roue de fauteuil en étoile"],

  // Heart of Darkness
  heart_of_darkness_andy: ["tenue", "casque de rêve"],
  heart_of_darkness_whisky_rescue: ["créature", "patte de chien sauvée"],
  heart_of_darkness_amigo_evacuation: ["créature", "silhouette d’évacuation"],

  // Rival Schools
  rival_schools_batsu: ["tenue", "bandeau de lycée"],
  rival_schools_hinata: ["tenue", "éclat de soleil"],
  rival_schools_kyosuke: ["tenue", "double reflet de lunettes"],

  // MediEvil
  sir_daniel_fortesque: ["armure", "orbite de chevalier"],
  medievil_kiya: ["tenue", "amulette de reine"],
  medievil_al_zalam: ["écho", "spirale de guide"],

  // Jersey Devil
  jersey_devil_jersey_devil: ["mascotte", "ailes de ville"],
  jersey_devil_hostage_rescue: ["objet", "balise de secours"],
  jersey_devil_police_arrest: ["machine", "itinéraire du commissariat"],

  // Goemon's Great Adventure
  goemons_great_adventure_goemon: ["tenue", "mèche bleue en spirale"],
  goemons_great_adventure_ebisumaru: ["tenue", "nœud de foulard blanc"],
  goemons_great_adventure_yae: ["tenue", "sillage de fleur"],

  // MDK
  mdk_kurt_hectic: ["armure", "casque en pointe étirée"],
  max_mdk: ["mascotte", "multiples pattes mécaniques"],
  mdk_dr_hawkins: ["civil", "diagramme de laboratoire"],

  // Tail Concerto
  tail_concerto_waffle: ["mascotte", "écusson de chien pilote"],
  tail_concerto_alicia: ["mascotte", "oreilles de pirate féline"],
  tail_concerto_cyan: ["mascotte", "traînée du ciel"],

  // Redneck Rampage
  redneck_rampage_leonard: ["tenue", "traces de salopette en ferme"],
  redneck_rampage_bubba_route: ["objet", "porte de sortie"],
  redneck_rampage_bessie_rescue: ["créature", "silhouette de sauvetage"],

  // Hexen
  hexen_baratus: ["armure", "sceau de guerrier"],
  hexen_parias: ["tenue", "vitrail de clerc"],
  hexen_daedolon: ["tenue", "glyphe du mage"],

  // Duke Nukem
  duke_nukem: ["tenue", "verres noirs et atome"],
  duke_nukem_captain_dylan: ["tenue", "galon de capitaine EDF"],
  duke_nukem_edf_trooper: ["armure", "plaque EDF"],

  // Marathon
  marathon_classic_security_officer: ["armure", "marque de sécurité UESC"],
  marathon_classic_robert_blake: ["tenue", "écusson de résistance"],
  marathon_classic_sphtkr_defender: ["créature", "arc de défense S’pht’Kr"],

  // Crypt of the NecroDancer
  crypt_necrodancer_cadence: ["tenue", "cœur de crypte"],
  crypt_necrodancer_melody: ["tenue", "cordes de luth d’or"],
  crypt_necrodancer_aria: ["tenue", "temps unique de danse"],

  // Subverse — Safe Galactic Rebellion
  subverse_safe_rebellion_captain: ["tenue", "cap du Mary Celeste"],
  subverse_safe_rebellion_demi: ["machine", "circuit de passerelle"],
  subverse_safe_rebellion_lily: ["civil", "orbite de recherche"],

  // No Man's Sky
  no_mans_sky_traveller: ["armure", "facette rouge de l’Atlas"],
  no_mans_sky_nada: ["machine", "anneau de l’Anomalie"],
  no_mans_sky_polo: ["mascotte", "cercle de spécialiste"],

  // Natural Selection 2
  natural_selection_2_marine: ["armure", "plaque bleue du front"],
  natural_selection_2_jetpack_marine: ["armure", "double traînée de vol"],
  natural_selection_2_exosuit: ["armure", "charnière d’exosquelette"],

  // Nemesis — Awaken Realms
  nemesis_awaken_realms_soldier: ["armure", "voyant de coursive"],
  nemesis_awaken_realms_scientist: ["civil", "empreinte d’analyse"],
  nemesis_awaken_realms_scout: ["tenue", "pas silencieux du vaisseau"],

  // Unreal Tournament 2004
  unreal_tournament_2004_gorge: ["armure", "bloc de champion 2004"],
  unreal_tournament_2004_sapphire: ["armure", "facettes d’arène"],
  unreal_tournament_2004_frostbite: ["armure", "cristal du tournoi"],

  // Angels Fall First
  angels_fall_first_ula_rifleman: ["armure", "chevron ULA"],
  angels_fall_first_ula_pilot: ["armure", "aile de transport"],
  angels_fall_first_ula_commander: ["tenue", "carte de flotte"],

  // Beat Banger — Safe Rhythm Studio
  beat_banger_safe_cathy: ["mascotte", "onde de table de mixage"],
  beat_banger_safe_zoe: ["mascotte", "grille de micro"],
  beat_banger_safe_elaine: ["mascotte", "cadran de régie"],

  // Doom Sweeper — Safe Apocalypse
  doom_sweeper_safe_yamato: ["tenue", "écusson de route"],
  doom_sweeper_safe_roche: ["tenue", "parachute de ravitaillement"],
  doom_sweeper_safe_armored_van: ["machine", "panneau usé de fourgon"],

  // Stellar Dream — Safe Colony Mission
  stellar_dream_safe_captain: ["civil", "hublot de colonie"],
  stellar_dream_safe_maria: ["civil", "orbite de reconnaissance"],
  stellar_dream_safe_ronda: ["civil", "carte de premier contact"],

  // Absolver: Downfall
  absolver_downfall_windfall: ["tenue", "masque au souffle"],
  absolver_downfall_khalt: ["tenue", "masque à onde dense"],
  absolver_downfall_forsaken: ["tenue", "masque à angle brisé"],

  // Agony
  agony_2018_nimrod_soul: ["écho", "fil de fumée"],
  agony_2018_martyr_vessel: ["créature", "sceau de caverne"],
  agony_2018_demon_vessel: ["armure", "plaque de démon"],

  // Atomic Heart
  atomic_heart_p3: ["tenue", "gantelet et polymère"],
  atomic_heart_granny_zina: ["tenue", "étoile de jardin"],
  atomic_heart_tereshkova: ["machine", "ovale de robot blanc"],

  // Bendy and the Ink Machine
  bendy_ink_machine_henry: ["tenue", "trait de plume sépia"],
  bendy_ink_machine_boris: ["mascotte", "oreilles de loup d’encre"],
  bendy_ink_machine_allison: ["tenue", "auréole de dessin"],

  // Putt-Putt
  putt_putt_putt_putt_purple_car: ["machine", "phare de voiture violette"],
  putt_putt_pep_brown_puppy: ["créature", "patte de chiot brun"],
  putt_putt_rover_moon_rover: ["machine", "roue de véhicule lunaire"],

  // Borderlands 2
  borderlands_2_maya_phaselock: ["tenue", "anneau de suspension"],
  borderlands_2_zer0_decepti0n: ["armure", "zéro de visière"],
  borderlands_2_salvador_gunzerking: ["tenue", "double marque de cadence"],

  // BRINK
  brink_resistance_medic: ["civil", "croix de conteneur"],
  brink_resistance_engineer: ["tenue", "pignon de chantier"],
  brink_resistance_operative: ["tenue", "façade de tour"],

  // Brütal Legend
  brutal_legend_eddie_riggs: ["scène", "cordes de métal"],
  brutal_legend_ophelia: ["tenue", "vague de la mer Noire"],
  brutal_legend_lars_halford: ["tenue", "écusson de scène"],

  // Buckshot Roulette
  buckshot_roulette_challenger_adult_20_closed_jacket: ["civil", "tableau de probabilités"],
  buckshot_roulette_spotter_adult_20_utility_coat: ["civil", "repère de score"],
  buckshot_roulette_technician_adult_20_coveralls: ["civil", "damier de probabilités"],

  // Choo-Choo Charles
  choo_choo_charles_archivist: ["tenue", "carte de rails"],
  choo_choo_charles_paul: ["tenue", "traverse de mine"],
  choo_choo_charles_sgt_flint: ["tenue", "écusson du pont"],

  // Crysis
  crysis_nomad: ["armure", "fibre de nanocombinaison"],
  crysis_prophet: ["armure", "sphère de Lingshan"],
  crysis_psycho: ["armure", "alvéole de porteur"],

  // Cuphead
  cuphead_cuphead: ["mascotte", "paille rayée rouge"],
  cuphead_mugman: ["mascotte", "anse et paille bleue"],
  cuphead_ms_chalice: ["mascotte", "deux anses dorées"],

  // Daikatana
  daikatana_hiro_miyamoto: ["tenue", "ligne de temps 2455"],
  daikatana_mikiko_ebihara: ["tenue", "arche de l’Acropole"],
  daikatana_superfly_johnson: ["tenue", "silhouette de San Francisco"],

  // Dark Souls
  dark_souls_chosen_undead: ["armure", "anneau de feu"],
  dark_souls_solaire: ["armure", "soleil souriant"],
  dark_souls_siegmeyer: ["armure", "plaques en oignon"],

  // Dead Rising
  dead_rising_frank_west: ["tenue", "obturateur de presse"],
  dead_rising_chuck_greene: ["tenue", "écusson de course"],
  dead_rising_nick_ramos: ["tenue", "clé de mécanicien"],

  // Deponia
  deponia_rufus: ["civil", "engrenage de Kuvaq"],
  deponia_goal: ["civil", "cartouche de mémoire"],
  deponia_bozo: ["civil", "ancre de ferraille"],

  // Deus Ex
  deus_ex_adam_jensen: ["tenue", "tempes augmentées"],
  deus_ex_faridah_malik: ["tenue", "aile de pilote de Hengsha"],
  deus_ex_alex_vega: ["tenue", "tracé de liaison"],

  // Devil May Cry
  devil_may_cry_dante: ["tenue", "revers écarlate"],
  devil_may_cry_nero: ["tenue", "joint de bras"],
  devil_may_cry_lady: ["tenue", "deux iris contrastés"],

  // The Backrooms — Kane Pixels
  backrooms_kane_a_sync_researcher: ["civil", "carré de couloir jaune"],
  backrooms_kane_missing_cameraperson: ["civil", "cadre de caméra perdue"],
  backrooms_kane_threshold_technician: ["civil", "ligne du Seuil"],

  // Evolve
  evolve_markov: ["armure", "courbe de traque"],
  evolve_val: ["civil", "croix de piste"],
  evolve_maggie: ["tenue", "empreinte de compagnon"],

  // E.Y.E: Divine Cybermancy
  eye_divine_culter_dei_operative: ["armure", "sceau du Culter Dei"],
  eye_divine_the_mentor: ["tenue", "capuche de temple"],
  eye_divine_dutch: ["armure", "circuit de New Eden"],

  // F.E.A.R.
  fear_point_man: ["armure", "intervalle de perception"],
  fear_jin_sun_kwon: ["civil", "trace de laboratoire"],
  fear_douglas_holiday: ["armure", "galon de sortie"],

  // Finding Frankie
  finding_frankie_lucky_contestant: ["civil", "obstacle de parcours"],
  finding_frankie_deputy_duck: ["mascotte", "bec de mascotte"],
  finding_frankie_noob_noob: ["mascotte", "étoile de jeu télévisé"],

  // Freddi Fish
  freddi_fish_freddi: ["créature", "écaille de détective"],
  freddi_fish_luther: ["créature", "petite bulle verte"],
  freddi_fish_cousin_calico: ["créature", "tache de récif"],

  // GTFO
  gtfo_woods: ["armure", "cercle de groupe"],
  gtfo_dauda: ["armure", "tracé de réacteur"],
  gtfo_hackett: ["armure", "point d’extraction"],

  // HAWKEN
  hawken_crt_recruit: ["machine", "profil du CR-T"],
  hawken_assault_pilot: ["armure", "silhouette de châssis d’assaut"],
  hawken_technician_pilot: ["armure", "rotule de châssis technique"],

  // Haydee — Safe Adaptation
  haydee_safe_green_loadout: ["armure", "accès vert"],
  haydee_safe_red_loadout: ["armure", "ligne de secteur rouge"],
  haydee_safe_blue_loadout: ["armure", "sortie bleue"],

  // Hellblade: Senua’s Sacrifice
  hellblade_senua: ["tenue", "tresses et reflet de pont"],
  hellblade_druth: ["écho", "parole de mémoire"],
  hellblade_dillion: ["écho", "reflet de rivage"],

  // Hello Neighbor
  hello_neighbor_nicky_roth: ["civil", "fenêtre du voisin"],
  hello_neighbor_aaron_peterson: ["civil", "clé du souvenir"],
  hello_neighbor_quentin: ["civil", "page de reportage"],

  // HITMAN — World of Assassination
  hitman_woa_agent_47: ["tenue", "cravate rouge sobre"],
  hitman_woa_diana_burnwood: ["civil", "dossier de liaison"],
  hitman_woa_lucas_grey: ["tenue", "signe de l’ombre"],

  // Tom Clancy’s Splinter Cell
  splinter_cell_sam_fisher: ["tenue", "trois lentilles vertes"],
  splinter_cell_anna_grim: ["civil", "onde de liaison distante"],
  splinter_cell_isaac_briggs: ["tenue", "bande d’intervention"],

  // Super Meat Boy
  super_meat_boy_meat_boy: ["mascotte", "carré de course"],
  super_meat_boy_bandage_girl: ["mascotte", "ruban de pansement"],
  super_meat_boy_brownie: ["mascotte", "cube de poursuite"],

  // BIT.TRIP
  bit_trip_commander_video: ["écho", "traînée de pixels"],
  bit_trip_commandgirl_video: ["écho", "pulsation de course"],
  bit_trip_radbot: ["machine", "mesure de robot"],

  // Interstellar Marines
  interstellar_marines_marine_rifleman_armure_ito: ["armure", "blason de l’ITO"],
  interstellar_marines_marine_medic_soutien: ["armure", "balise de soutien"],
  interstellar_marines_marine_recon_capteurs: ["armure", "courbe de capteurs"],

  // Killer Instinct
  killer_instinct_jago_epee: ["tenue", "rayures de tigre"],
  killer_instinct_orchid_tonfas: ["tenue", "éclat d’orchidée"],
  killer_instinct_t_j_combo_boxe: ["tenue", "gants de boxeur"],

  // Killing Floor 2
  killing_floor_2_mr_foster_masque_a_gaz: ["tenue", "deux filtres de masque"],
  killing_floor_2_ana_larive_punk_violette: ["tenue", "mèche punk violette"],
  killing_floor_2_dj_scully_dj_masque: ["scène", "casque de mixage"],

  // Magicka
  magicka_blue_wizard_foudre: ["tenue", "éclair bleu de mage"],
  magicka_red_wizard_feu: ["tenue", "flamme rouge de mage"],
  magicka_yellow_wizard_froid: ["tenue", "flocon jaune de mage"],

  // Max Payne 2
  max_payne_2_max_payne_bullet_time: ["tenue", "aiguille au ralenti"],
  max_payne_2_mona_sax_sniper: ["tenue", "silhouette de fête foraine"],
  max_payne_2_jim_bravura_enquete: ["tenue", "dossier d’inspection"],

  // Metal Slug
  metal_slug_marco_rossi: ["tenue", "bandeau de poussière"],
  metal_slug_tarma_roving: ["tenue", "lunettes de convoi"],
  metal_slug_eri_kasamoto: ["tenue", "écu de mission finale"],

  // Mirror's Edge
  mirrors_edge_faith_connors_gant_rouge: ["civil", "gant rouge en élan"],
  mirrors_edge_celeste_runner_sombre: ["civil", "ligne de messagère"],
  mirrors_edge_kate_connors_soutien: ["civil", "fenêtre de soutien"],

  // Overgrowth
  overgrowth_turner_lapin_brun: ["mascotte", "oreilles de lapin brun"],
  overgrowth_sky_lapine_grise: ["mascotte", "oreilles de lapine grise"],
  overgrowth_sun_lapine_doree: ["mascotte", "oreilles de lapine dorée"],

  // Palworld
  palworld_lamball: ["créature", "boucle de laine ronde"],
  palworld_cattiva: ["créature", "oreille de chat rose"],
  palworld_lifmunk: ["créature", "touffe de feuille verte"],

  // Phantasmagoria
  phantasmagoria_adrienne_delaney_illustree: ["civil", "clé du manoir"],
  phantasmagoria_harriet_illustree: ["civil", "porte de pièce secrète"],
  phantasmagoria_malcolm_wyrmshadow_illustre: ["civil", "sceau de chapelle"],

  // Sam & Max
  sam_and_max_sam_deduction: ["mascotte", "cravate de détective"],
  sam_and_max_max_chaos: ["créature", "oreilles de chaos"],
  sam_and_max_sybil_pandemik_expertise: ["civil", "plaque de cabinet"],

  // Postal
  postal_postal_dude_classic: ["tenue", "lunettes de Paradise"],
  postal_postal_dude_apocalypse_weekend: ["tenue", "ticket de week-end"],
  postal_postal_dude_brain_damaged: ["tenue", "spirale de rêve déformé"],

  // PUBG
  pubg_assault_survivor: ["civil", "cercle de survie"],
  pubg_scout_survivor: ["civil", "courbe de parcours"],
  pubg_medic_survivor: ["civil", "croix du dernier cercle"],

  // La Petite Histoire de France
  la_petite_histoire_de_france_francois_d_arc_1430: ["civil", "enseigne de taverne 1430"],
  la_petite_histoire_de_france_philippe_honore_de_roche_saint_pierre_1695: ["civil", "fauteuil de salon 1695"],
  la_petite_histoire_de_france_renata_plancher_1810: ["civil", "clé d’auberge 1810"],

  // Halloween
  halloween_2018_laurie_strode_survivante: ["tenue", "fenêtre de Haddonfield"],
  halloween_2018_karen_nelson_defense: ["tenue", "écu de refuge familial"],
  halloween_2018_allyson_nelson_evasion: ["tenue", "route de sortie"],

  // Red Faction
  red_faction_parker_mineur_rebelle: ["tenue", "trace de mineur"],
  red_faction_eos_resistance: ["tenue", "emblème de révolte"],
  red_faction_alec_mason_demolition: ["tenue", "bloc de roche martienne"],

  // Remember Me
  remember_me_nilin_chasseuse_de_memoires: ["tenue", "fragment de mémoire"],
  remember_me_edge_liaison_errorist: ["écho", "signal Errorist"],
  remember_me_bad_request_infiltration: ["tenue", "pli de souvenir effacé"],

  // R.E.P.O.
  repo_orange_semibot: ["machine", "poignée de transport orange"],
  repo_blue_semibot: ["machine", "capteur de tri bleu"],
  repo_green_semibot: ["machine", "décompte vert"],

  // Wolfenstein
  wolfenstein_machinegames_b_j_blazkowicz: ["tenue", "marque de résistance"],
  wolfenstein_machinegames_anya_oliwa: ["civil", "fiche de liaison"],
  wolfenstein_machinegames_set_roth: ["civil", "schéma d’inventeur"],

  // Rock of Ages
  rock_of_ages_sisyphus: ["tenue", "rocher de pente"],
  rock_of_ages_atlas: ["tenue", "globe porté"],
  rock_of_ages_elpenor: ["tenue", "arche de course"],

  // Serious Sam
  serious_sam_sam_stone: ["tenue", "disque de soleil de Karnak"],
  serious_sam_hellfire: ["tenue", "courbe de flamme"],
  serious_sam_kenny: ["tenue", "trace de Sibérie"],

  // Skullgirls
  skullgirls_parasoul: ["tenue", "arceau de parapluie"],
  skullgirls_big_band: ["armure", "pavillon de cuivre"],
  skullgirls_beowulf: ["tenue", "pli de chaise de ring"],

  // The Forest
  the_forest_eric_leblanc: ["tenue", "carte de grotte"],
  the_forest_co_op_survivor_a: ["tenue", "corde d’expédition"],
  the_forest_co_op_survivor_b: ["tenue", "fenêtre de laboratoire"],

  // Spy Fox
  spy_fox_spy_fox: ["mascotte", "revers de renard"],
  spy_fox_monkey_penny: ["mascotte", "combiné de liaison"],
  spy_fox_professor_quack: ["mascotte", "bec de savant"],

  // Squirrel with a Gun
  squirrel_with_a_gun_squirrel_pistol_build: ["créature", "courbe de gland solitaire"],
  squirrel_with_a_gun_squirrel_smg_build: ["créature", "série de petits glands"],
  squirrel_with_a_gun_squirrel_shotgun_build: ["créature", "grand gland en arc"],

  // SUPERHOT
  superhot_hotswitch_build: ["écho", "échange de silhouettes"],
  superhot_charge_build: ["écho", "ligne de charge"],
  superhot_recall_build: ["écho", "arc de rappel"],

  // The Ball
  the_ball_unnamed_archaeologist: ["tenue", "empreinte de sphère"],
  the_ball_ball_push_configuration: ["objet", "cercle en expansion"],
  the_ball_ball_pull_configuration: ["objet", "cercle en contraction"],

  // The Binding of Isaac: Rebirth
  binding_of_isaac_rebirth_isaac: ["civil", "larme de cave"],
  binding_of_isaac_rebirth_magdalene: ["civil", "cœur de soin"],
  binding_of_isaac_rebirth_cain: ["civil", "pièce de chance"],

  // The Darkness
  the_darkness_jackie_estacado: ["tenue", "tentacule en ombre"],
  the_darkness_jenny_romano_soutien: ["civil", "reflet de métro"],
  the_darkness_johnny_powell_soutien: ["civil", "page de recherche"],

  // The Surge
  the_surge_warren: ["armure", "cadre d’exosquelette"],
  the_surge_irina_beckett: ["armure", "joint de soutien"],
  the_surge_sally_ai_support: ["écho", "voix du Noyau"],

  // Turok
  turok_tal_set_turok: ["tenue", "contour de jungle"],
  turok_joshua_fireseed_turok: ["tenue", "portail de lignée"],
  turok_adon: ["civil", "symbole de guide"],

  // Wallace & Gromit
  wallace_gromit_wallace: ["civil", "tricot d’inventeur"],
  wallace_gromit_gromit: ["créature", "oreille de mécanicien"],
  wallace_gromit_wendolene_ramsbottom: ["civil", "pelote de laine"],

  // Worms
  worms_boggy_b: ["créature", "cratère de jouet"],
  worms_spadge: ["créature", "drapeau de fort"],
  worms_clagnut: ["créature", "mouton miniature"],

  // The Amazing Patate Show
  amazing_patate_show_la_petite_patate: ["mascotte", "petit refrain de patate"],
  amazing_patate_show_la_patate_musicienne: ["mascotte", "note de répétition"],
  amazing_patate_show_la_patate_danseuse: ["mascotte", "volant de flamenco"],

  // Helluva Boss
  helluva_boss_blitzo: ["mascotte", "courbe de corne"],
  helluva_boss_moxxie: ["mascotte", "petit nœud de bureau"],
  helluva_boss_millie: ["mascotte", "étoile de moisson"],

  // Murder Drones
  murder_drones_uzi_doorman: ["machine", "écran violet de drone"],
  murder_drones_serial_designation_n: ["machine", "visière de série N"],
  murder_drones_v: ["machine", "aile articulée"],

  // Gushing over Magical Girls — Safe Adult Reinterpretation
  gushing_magical_girls_safe_magenta_adult: ["tenue", "étoile de mana magenta"],
  gushing_magical_girls_safe_azure_adult: ["tenue", "vague de mana azur"],
  gushing_magical_girls_safe_sulfur_adult: ["tenue", "cristal de mana jaune"],

  // Peepoodo — Safe Educational Adaptation
  peepoodo_safe_peepoodo_safe_mascot: ["mascotte", "bulle d’émotion"],
  peepoodo_safe_evelyn_safe_mascot: ["mascotte", "feuille de jardin"],
  peepoodo_safe_kevin_safe_mascot: ["mascotte", "fanion de tolérance"],

  // Les Kassos
  les_kassos_l_assistante_sociale: ["civil", "pile de dossiers"],
  les_kassos_serge_le_lapin_original_parody: ["mascotte", "oreilles de salle d’attente"],
  les_kassos_monsieur_patatos_original_parody: ["mascotte", "pomme de terre de médiation"],

  // Marvel Zombies — MCU Animation
  marvel_zombies_mcu_ms_marvel: ["tenue", "éclair de bracelet"],
  marvel_zombies_mcu_kate_bishop: ["tenue", "pli de ruban violet"],
  marvel_zombies_mcu_blade_knight: ["armure", "croissant de nuit"],

  // Stranger Things
  stranger_things_eleven: ["tenue", "cercle de Hawkins"],
  stranger_things_jim_hopper: ["tenue", "badge de shérif"],
  stranger_things_joyce: ["civil", "guirlande de lettres"],

  // Invincible
  invincible_invincible: ["tenue", "visière en masque jaune"],
  invincible_atom_eve: ["tenue", "orbite de matière"],
  invincible_robot: ["machine", "plaque de commande"],

  // Wakfu
  wakfu_yugo: ["tenue", "oreilles de capuche"],
  wakfu_amalia_sheran_sharm: ["tenue", "feuille sadida"],
  wakfu_sir_percedal_of_sadlygrove: ["tenue", "sourire de gardien"],

  // Oggy et les Cafards
  oggy_cockroaches_oggy: ["mascotte", "moustaches de cuisine"],
  oggy_cockroaches_jack: ["mascotte", "couvercle de barbecue"],
  oggy_cockroaches_olivia: ["mascotte", "patte de jardin"],

  // Les Zinzins de l’espace
  zinzins_espace_etno_polino: ["mascotte", "hublot de grenier"],
  zinzins_espace_candy_caramella: ["mascotte", "plumeau de maison"],
  zinzins_espace_gorgious_klatoo: ["mascotte", "placard de réserve"],

  // The Texas Chain Saw Massacre
  texas_chain_saw_sally_hardesty: ["civil", "route de l’aube"],
  texas_chain_saw_franklin: ["civil", "roue de fauteuil de voyage"],
  texas_chain_saw_jerry: ["civil", "carte de campagne"],

  // Friday the 13th
  friday_13th_alice_hardy: ["civil", "clé de chalet"],
  friday_13th_tommy_jarvis: ["civil", "silhouette de pin"],
  friday_13th_ginny: ["civil", "anneau du lac"],

  // The Truman Show
  truman_show_truman_burbank: ["civil", "soleil de Seahaven"],
  truman_show_sylvia_lauren_garland: ["civil", "photo déchirée"],
  truman_show_marlon: ["civil", "pont de studio"],

  // Torbahead
  torbahead_torbahead_reel_persona: ["scène", "boucle de salutation"],
  torbahead_daily_greeting_caption: ["objet", "bande de sous-titres"],
  torbahead_community_remix_curator: ["scène", "piste de montage"],
};
