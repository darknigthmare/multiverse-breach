// Personal adaptations by stable identity. Stage and reward IDs stay on the original arc.
const routes = {
  bioshock_rapture_tenenbaum: ['rescue', 'Le refuge des Petites Sœurs', 'Little Sisters’ sanctuary'],
  elfen_lied_kouta: ['rescue', 'Les portes de la pension', 'The inn’s doors'],
  elfen_lied_nana: ['escape', 'Le retour au foyer', 'The way home'],
  nightmare_elm_street_glen: ['escape-evidence', 'Les traces du réveil', 'Signs of waking'],
  italian_brainrot_tralalero_tralala: ['escape', 'Le slalom du rivage', 'Shoreline slalom'],
  italian_brainrot_ballerina_cappuccina: ['switches', 'La mesure du ballet', 'Ballet tempo'],
  italian_brainrot_lirili_larila: ['collect', 'Les graines du désert', 'Desert seeds'],
  prey_2006_jen: ['escape', 'Un passage dans la Sphère', 'A path through the Sphere'],
  prey_2006_enisi: ['switches', 'Les sentiers des esprits', 'Spirit paths'],
  metal_hellsinger_stolen_voice: ['collect', 'Les éclats de voix', 'Shards of a voice'],
  dead_by_daylight_dwight_fairfield: ['switches', 'La dernière alimentation', 'The last power line'],
  dead_by_daylight_meg_thomas: ['escape', 'La course vers la porte', 'The dash to the gate'],
  dead_by_daylight_claudette_morel: ['rescue', 'Des soins sous la brume', 'Care in the fog'],
  dantes_inferno_beatrice: ['rescue', 'Les âmes de la rive', 'Souls on the riverbank'],
  dantes_inferno_virgil: ['evidence', 'Les vers du passage', 'Verses of passage'],
  shadow_man_mama_nettie: ['switches', 'Les sceaux de la traversée', 'Seals of the crossing'],
  shadow_man_jaunty: ['escape', 'La voie du passeur', 'The ferryman’s path'],
  croc_beany_bird: ['collect', 'Les cristaux égarés', 'Lost crystals'],
  croc_king_rufus: ['rescue', 'Les captifs du royaume', 'Prisoners of the realm'],
  gex_agent_xtra: ['switches', 'La fréquence de secours', 'The emergency channel'],
  gex_alfred: ['evidence', 'Les dossiers de la télévision', 'Television files'],
  discipline_takurou_hayami: ['evidence', 'Le registre des heures', 'The attendance book'],
  discipline_saori_otokawa: ['escape-evidence', 'Les pages à préserver', 'Pages to preserve'],
  discipline_ruri_nonomiya: ['switches', 'L’accès aux archives', 'Archive access'],
  bible_black_taki_minase: ['evidence', 'Les fragments du registre', 'Fragments of the register'],
  bible_black_kurumi_imari: ['escape-evidence', 'La preuve à mettre à l’abri', 'Evidence in safekeeping'],
  bible_black_hiroko_takashiro: ['switches', 'La fermeture du sceau', 'Closing the seal'],
  marty_mcfly: ['escape', 'Le rendez-vous de l’horloge', 'Clock tower rendezvous'],
  emmett_brown: ['switches', 'Les relais de la foudre', 'Lightning relays'],
  jennifer_parker: ['evidence', 'Les photos contradictoires', 'Contradictory photographs'],
  soldier_of_fortune_sam_gladstone: ['evidence', 'Le dossier du renseignement', 'The intelligence file'],
  heart_of_darkness_whisky_rescue: ['rescue', 'La laisse retrouvée', 'The lost lead'],
  heart_of_darkness_amigo_evacuation: ['escape', 'Le chemin de la lumière', 'Path of light'],
  medievil_al_zalam: ['switches', 'La lanterne du guide', 'The guide’s lantern'],
  jersey_devil_hostage_rescue: ['rescue', 'Les portes des otages', 'The hostages’ doors'],
  jersey_devil_police_arrest: ['evidence', 'Le procès-verbal de Jersey', 'The Jersey report'],
  redneck_rampage_bubba_route: ['escape', 'La piste de Bubba', 'Bubba’s trail'],
  redneck_rampage_bessie_rescue: ['rescue', 'Le retour de Bessie', 'Bringing Bessie home'],
  no_mans_sky_nada: ['evidence', 'Le relevé des anomalies', 'Survey of anomalies'],
  no_mans_sky_polo: ['switches', 'Les coordonnées du portail', 'Portal coordinates'],
  beat_banger_safe_cathy: ['switches', 'La balance du studio', 'Studio sound check'],
  beat_banger_safe_zoe: ['collect', 'Les mesures perdues', 'Lost beats'],
  beat_banger_safe_elaine: ['escape', 'La sortie de scène', 'Stage exit'],
  stellar_dream_safe_captain: ['switches', 'L’oxygène de la colonie', 'Colony oxygen'],
  stellar_dream_safe_maria: ['rescue', 'Les capsules de survie', 'Survival pods'],
  stellar_dream_safe_ronda: ['evidence', 'Le relevé des éclaireurs', 'Scout report'],
  atomic_heart_tereshkova: ['switches', 'Les bornes du pavillon', 'Pavilion terminals'],
  putt_putt_putt_putt_purple_car: ['escape', 'Le détour du garage', 'The garage detour'],
  putt_putt_pep_brown_puppy: ['collect', 'Les pistes de Pep', 'Pep’s tracks'],
  putt_putt_rover_moon_rover: ['switches', 'Les relais lunaires', 'Lunar relays'],
  deponia_rufus: ['collect', 'Le tri de la décharge', 'Sorting the scrapyard'],
  deponia_goal: ['escape-evidence', 'Les données à emporter', 'Data to carry out'],
  deponia_bozo: ['escape', 'Le chenal libre', 'The open channel'],
  fear_jin_sun_kwon: ['escape-evidence', 'Les archives du laboratoire', 'Laboratory files'],
  finding_frankie_lucky_contestant: ['escape', 'La dernière passerelle', 'The final walkway'],
  finding_frankie_deputy_duck: ['rescue', 'Les coulisses du plateau', 'Behind the set'],
  finding_frankie_noob_noob: ['switches', 'La régie de secours', 'Emergency control room'],
  freddi_fish_freddi: ['evidence', 'La piste de la conque', 'The conch trail'],
  freddi_fish_luther: ['collect', 'Les indices du récif', 'Reef clues'],
  freddi_fish_cousin_calico: ['rescue', 'Le passage de la marée', 'The tidal passage'],
  hellblade_druth: ['evidence', 'Les pierres de mémoire', 'Memory stones'],
  hellblade_dillion: ['escape', 'La traversée des voix', 'A passage through voices'],
  hello_neighbor_nicky_roth: ['escape-evidence', 'La clé du sous-sol', 'The basement key'],
  hello_neighbor_aaron_peterson: ['escape', 'Les marches du grenier', 'The attic stairs'],
  hello_neighbor_quentin: ['evidence', 'Le carnet du reporter', 'The reporter’s notebook'],
  hitman_woa_diana_burnwood: ['evidence', 'Le dossier de mission', 'The mission dossier'],
  splinter_cell_anna_grim: ['switches', 'La liaison chiffrée', 'The encrypted link'],
  super_meat_boy_meat_boy: ['escape', 'Le couloir des rebonds', 'The rebound corridor'],
  super_meat_boy_bandage_girl: ['rescue', 'La plateforme de secours', 'The rescue platform'],
  super_meat_boy_brownie: ['escape', 'La course parallèle', 'The parallel race'],
  bit_trip_commander_video: ['escape', 'Le défilement des pixels', 'Scrolling pixels'],
  bit_trip_commandgirl_video: ['switches', 'Les relais du tempo', 'Tempo relays'],
  bit_trip_radbot: ['collect', 'Les notes du parcours', 'Notes along the track'],
  la_petite_histoire_de_france_francois_d_arc_1430: [
    'evidence',
    'Les chroniques de 1430',
    'Chronicles of 1430',
  ],
  la_petite_histoire_de_france_philippe_honore_de_roche_saint_pierre_1695: [
    'escape-evidence',
    'Les lettres de 1695',
    'Letters of 1695',
  ],
  la_petite_histoire_de_france_renata_plancher_1810: ['collect', 'Les souvenirs de 1810', 'Memories of 1810'],
  spy_fox_spy_fox: ['escape-evidence', 'Le rapport de la mission', 'The mission report'],
  spy_fox_monkey_penny: ['switches', 'Le canal de liaison', 'The uplink channel'],
  spy_fox_professor_quack: ['collect', 'Les pièces du laboratoire', 'Lab components'],
  turok_adon: ['switches', 'Les clés du portail', 'Keys to the portal'],
  amazing_patate_show_la_petite_patate: ['collect', 'Les accessoires du spectacle', 'Show props'],
  amazing_patate_show_la_patate_musicienne: ['switches', 'La balance du concert', 'Concert sound check'],
  amazing_patate_show_la_patate_danseuse: ['escape', 'Les marques de la danse', 'Dance marks'],
  peepoodo_safe_peepoodo_safe_mascot: ['collect', 'Les cartes de la leçon', 'Lesson cards'],
  peepoodo_safe_evelyn_safe_mascot: ['evidence', 'Le cahier des observations', 'Observation notebook'],
  peepoodo_safe_kevin_safe_mascot: ['switches', 'Les bornes du parcours', 'Trail stations'],
  les_kassos_l_assistante_sociale: ['evidence', 'Les dossiers du jour', 'Today’s cases'],
  les_kassos_serge_le_lapin_original_parody: ['escape', 'La porte du wagon', 'The carriage door'],
  les_kassos_monsieur_patatos_original_parody: ['collect', 'Le panier du studio', 'The studio basket'],
  stranger_things_joyce: ['switches', 'Les lumières de la maison', 'Lights in the house'],
  zinzins_espace_etno_polino: ['switches', 'La console du vaisseau', 'The ship’s console'],
  zinzins_espace_candy_caramella: ['escape-evidence', 'Le secret de la maison', 'The secret of the house'],
  zinzins_espace_gorgious_klatoo: ['collect', 'Les provisions du départ', 'Supplies for departure'],
  texas_chain_saw_franklin: ['escape', 'La piste du véhicule', 'The path to the vehicle'],
  friday_13th_ginny: ['escape-evidence', 'Les traces du camp', 'Traces at camp'],
  truman_show_truman_burbank: ['escape-evidence', 'La porte de l’horizon', 'The door on the horizon'],
  truman_show_sylvia_lauren_garland: ['evidence', 'Les failles du décor', 'Cracks in the set'],
  truman_show_marlon: ['switches', 'La liaison hors antenne', 'The off-air link'],
  torbahead_torbahead_reel_persona: ['escape', 'La boucle du bonjour', 'The greeting loop'],
  torbahead_daily_greeting_caption: ['collect', 'Les mots du jour', 'Words of the day'],
  torbahead_community_remix_curator: ['switches', 'Le montage collectif', 'The community edit'],
};

const objectives = {
  rescue: [
    'Ouvre les mécanismes puis rejoins la personne à sauver.',
    'Release the mechanisms, then reach the person in need.',
  ],
  escape: [
    'Franchis les balises dans l’ordre pour atteindre la sortie.',
    'Pass the markers in order to reach the exit.',
  ],
  'escape-evidence': [
    'Recueille les preuves avant de rejoindre la sortie.',
    'Collect the evidence before reaching the exit.',
  ],
  evidence: [
    'Rassemble les indices et valide le dossier au terminal.',
    'Gather the clues and submit the file at the terminal.',
  ],
  switches: ['Active tous les relais du parcours.', 'Activate every relay along the route.'],
  collect: ['Récupère les objets dispersés sur le parcours.', 'Recover the objects scattered along the route.'],
};

export function personalTrialFor(hero) {
  if (!hero.nonCombat || !Object.hasOwn(routes, hero.id)) return {};
  const [type, fr, en] = routes[hero.id];
  const title = { fr: hero.name + ' · ' + fr, en: hero.name + ' · ' + en };
  const objective = { fr: objectives[type][0], en: objectives[type][1] };
  const nonCombatTrial = {
    id: 'personal-' + hero.id,
    universe: hero.universe,
    type,
    title,
    objective,
    targetCount: type === 'escape-evidence' || type === 'collect' ? 5 : 4,
    orderedObjects: type === 'escape',
    source: 'personal-archive',
  };
  const intro = {
    fr:
      'A.R.C.A. confie à ' +
      hero.name +
      ' une traversée de la Trame « ' +
      hero.universe +
      ' ». ' +
      objective.fr,
    en:
      'A.R.C.A. entrusts ' +
      hero.name +
      ' with a passage through the ' +
      hero.universe +
      ' Thread. ' +
      objective.en,
  };
  const outro = {
    fr:
      'Le témoignage de ' +
      hero.name +
      ' rejoint les Archives sous le titre « ' +
      fr +
      ' ». Le passage reste ouvert.',
    en: 'The Archives now hold the testimony of ' + hero.name + ' under “' + en + '”. The route remains open.',
  };
  return {
    title,
    mode: 'Smash',
    bossName: null,
    nonCombatTrial,
    intro,
    outro,
    finalePolicy: { policy: 'nonCombatFinal', nonCombat: true, objective, nonCombatTrial },
    missions: [
      { fr: 'Retrouve le parcours « ' + fr + ' ».', en: 'Find the route “' + en + '”.' },
      objective,
      {
        fr: 'Termine le parcours avant la fin du temps imparti.',
        en: 'Complete the route before the timer expires.',
      },
    ],
  };
}
