# Production continue — checkpoint-0002

Source du jeu : `35f844eef91e562e0f9024e00399cb492e081e6f`. Les copies de ce checkpoint restent figées pendant que les journaux de travail avancent.

[Banc de revue](../../../production.html) · [Manifest complet](production.json) · [Couverture globale](coverage.json)

| Périmètre précis | Avancement |
| --- | --- |
| Registre des acteurs runtime | 4937/4937 — 100.00 % |
| Registre des quartiers | 525/525 — 100.00 % |
| Gardes candidates pour les rasters absents | 10/1469 — 0.68 % |
| Menaces originales avec nouvelle garde | 12/180 — 6.67 % |
| Héros originaux avec séquence primaire candidate | 12/60 — 20.00 % |
| Équipements séparés produits | 13/61 — 21.31 % |
| Couches candidates des familles en file | 28/304 — 9.21 % |
| Quartiers avec fidélité entière approuvée | 0/525 — 0.00 % |

79 PNG bruts issus de 79 appels réussis ; 75 propositions courantes, 1 refus, 12 appels encore en cours lors de la copie. Les corrections restent liées à leur cible. Un équipement séparé ne devient pas un personnage supplémentaire.

2 images courantes échouent au contrôle de présence d’alpha zéro. 7 sols ont un polygone mesuré sur leur PNG actuel ; ce contrôle porte sur l’appui du prototype, sans métriques, géométrie invisible ni validation de carte complète.

Les 525 noyaux Canvas présents dans le code ne constituent pas 525 quartiers approuvés en fidélité 1:1. L’ancien indicateur des quartiers conçus manuellement ne change pas de définition. Une séquence de quatre poses ne constitue pas un moveset entier.

Les 2 719 rencontres procédurales additionnelles sont regroupées en 19 archétypes partagés. Les six scènes source et leurs compagnons non combattants sont recensés séparément ; aucune arme ou fonction de combat n’est inventée pour les y faire entrer.

## Familles de décors et consignes de génération

| Lieu / continuité | Plans produits | Sol candidat mesuré | Consigne exacte et sources |
| --- | --- | --- | --- |
| Cell Games — dalle dans la plaine / Dragon Ball Z manga, Cell Games Arena northwest of Central City, before destruction. Arena geometry from official investigation File003; anime color vocabulary from original Dragon Ball Z Piroshiki episode still.  | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-cell-games-retake` |
| Ishimura — atelier et rail suspendu / Dead Space remake (2023), publisher screenshot4, workshop with suspended circular rail. Exact deck/room name pending. | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-ishimura-workshop` |
| Raccoon City — hall principal du RPD / Resident Evil2 remake (2019), Raccoon Police Department main hall, publisher screenshot1. | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-rpd-main-hall` |
| Sas octogonal — salle des combinaisons / Alien: Isolation (2014), publisher screenshot5, octagonal passage and spacesuit storage. Precise ship/level attribution pending; do not assert Sevastopol or Nostromo without further source. | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-spacesuit-airlock` |
| Terres désolées — épave d’avion / Mad Max videogame (2015), publisher screenshot2, desert outpost beside wrecked airliner fuselage. Local map name pending; this is not a Fury Road film location. | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-wrecked-airliner-outpost` |
| Zeffo — village sous la brume / Star Wars Jedi: Fallen Order (2019), publisher screenshot14, stone village view associated with Zeffo. Exact sub-area name pending; do not substitute Bogano. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-zeffo-village-view` |
| Cité17 — place et Citadelle / Half-Life2, current publisher screenshots1/12 of City17 plaza, original Source architecture (2024 game update screenshots). | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-city17-square` |
| Aperture — chambre délabrée avec sortie / Portal2 (2011), publisher screenshot5, damaged white-panel exit room and suspended observation/elevator cylinder. Chamber number pending. | 4/4 | Oui, surface visible seulement | [Registre figé](stages.json) : `continuous-stage-dilapidated-exit-chamber` |
| UAC — passerelles de la fonderie / DOOM (2016), publisher screenshot9, industrial foundry interior; exact level checkpoint pending. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-foundry-gantries` |
| NaPali — tour et porte de pierre / Unreal Gold publisher screenshot9, classic Unreal stone gate/tower under magenta sky. Exact original map name pending; distinct from Vortex Rikers. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-stone-gate-tower` |
| Poudlard — hall du blason / Hogwarts Legacy (2023), publisher screenshot0, interior stair hall with monumental school crest; exact official room label pending. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-hogwarts-crest-hall` |
| Porte des étoiles — plateforme de Timekeepers / Stargate: Timekeepers (2024), publisher screenshot10, active gate platform in snowy alien base. This is not SGC or Atlantis; exact mission location pending. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-timekeepers-gate-platform` |
| La Paroisse — pont routier / Left4Dead2 (2009), The Parish bridge finale, publisher screenshot8, bridge span visible from vehicle roofs. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-parish-bridge` |
| Illium — terrasse au couchant / MassEffect2 (2010), publisher screenshot2, Illium/Nos Astra skyline panorama. Exact terrace connectivity outside frame pending. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-ilium-sunset-terrace` |
| Domaine Baker — hall principal / ResidentEvil7 Biohazard (2017), publisher screenshot2, Baker main-house entrance hall. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-baker-main-hall` |
| Ibis — galerie de contrôle / DinoCrisis (1999), original low-poly graphics in 2026 PC release, publisher screenshot2, elevated industrial control gallery. Exact room label pending. | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-stage-ibi-control-gallery` |
| Bazar de la Ligne-Pluie / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-neon_rainline_bazaar` |
| Coffre mémoriel Helix / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-neon_helix_memory_vault` |
| Cathédrale OMNIA / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-neon_omnia_cathedral` |
| Pont du Marché de Cuivre / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-aether_coppermarket` |
| Fonderie de la Couronne / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-aether_crown_foundry` |
| Quai du Moteur-Léviathan / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-aether_leviathan_dock` |
| Place aux Mille Cadrans / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-meridian_thousand_dials` |
| Atelier de l’Astrarium / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-meridian_astrarium` |
| Face intérieure de la Grande Horloge / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-meridian_grand_clock` |
| Tranchées de la Ligne-Cendre / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-iron_ashline_trenches` |
| Aérodrome Zephyr / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-iron_zephyr_airfield` |
| Pont moteur de Moloch / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-iron_moloch_engine` |
| Exposition Tomorrowville / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-helios_tomorrowville_expo` |
| Silo lunaire 7 / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-helios_lunar_silo_7` |
| Cœur de HELIO-1 / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-helios_reactor_core` |
| Salle des Deux Vérités / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-kemet_hall_two_truths` |
| Temple de l’Éclipse Rouge / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-kemet_temple_eclipse` |
| Barque solaire dans la Douât / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-kemet_solar_barque_duat` |
| Forum des Quatre Époques / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-roman_forum_four_eras` |
| Siège du Feu Vestal / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-roman_vestal_fire_siege` |
| Porte Bifrons / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-roman_janus_gate` |
| Labyrinthe Vivant / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-greek_living_labyrinth` |
| Falaise des Reflets / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-greek_gorgon_cliff` |
| Métier des Moires en Tempête / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-greek_moirai_storm` |
| Ruines du Bifröst / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-norse_bifrost_ruins` |
| Racines rongées d’Yggdrasil / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-norse_yggdrasil_roots` |
| Mer-Anneau de Midgard / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-norse_midgard_ring_sea` |
| Qhapaq Ñan des Falaises / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-inca_qhapaq_nan_cliffs` |
| Temple du Soleil Fendu / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-inca_qorikancha_split_sun` |
| Puits solaire d’Uku Pacha / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-inca_uku_pacha_sunwell` |
| Forêt des Torii inversés / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-japan_torii_forest` |
| Archive Onmyō des Cent Noms / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-japan_onmyo_archive` |
| Escalier de Yomi / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-japan_yomi_stair` |
| Cité des Lanternes sans Ombre / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-china_lantern_city` |
| Bureau des Dix Mille Rouleaux / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-china_bureau_scrolls` |
| Porte-dragon du Neuvième Ciel / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-china_ninth_heaven_gate` |
| Temple avant les Dieux / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-primordia_first_temple` |
| Mer Sans Rivage / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-primordia_shoreless_sea` |
| Archive des Mythes à Naître / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-primordia_archive_unborn` |
| Port Sans Pavillon / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-pirate_port_no_flag` |
| Cimetière du Calme Mort / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-pirate_dead_calm_graveyard` |
| Maelström du Kraken Sans Couronne / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-pirate_kraken_maelstrom` |
| Bibliothèque des Sorts Vivants / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-magic_living_library` |
| Académie des Sept Lois / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-magic_seven_law_academy` |
| Cercle Blanc de l’Exception / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-magic_blank_circle` |
| Marché des Contrats Brûlants / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-hell_market_contracts` |
| Gouffre des Auditeurs / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-hell_pit_auditors` |
| Salle du Trône Rouge / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-hell_red_throne` |
| Assemblée orbitale d’Ilyr / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-alien_orbital_concordat` |
| Lune vivante Nym / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-alien_nym_living_moon` |
| Treillis de l’Architecte Pâle / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-alien_pale_lattice` |
| Port de Greywake à marée basse / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-lovecraft_greywake_harbor` |
| Observatoire des Angles Impossibles / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-lovecraft_impossible_observatory` |
| Basilique sous la Marée / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-lovecraft_abyssal_basilica` |
| Carrefour de la Cité Libre / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-fantasy_crossroads_free_city` |
| Pic Creux du Dragon / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-fantasy_hollow_peak` |
| Trône aux Sept Fragments / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-fantasy_shattered_throne` |
| Capitale aux Quatre Minuits / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-uchronia_four_midnights` |
| Ministère de l’Histoire Correcte / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-uchronia_ministry_correct_history` |
| Moteur de l’Histoire Unique / Original manifest/sourceCanonV2 | 0/4 | À mesurer | [Registre figé](stages.json) : `continuous-oc-stage-uchronia_one_history_engine` |

## Images produites et défauts ouverts

| Cible | Fichier natif | Contrat et historique |
| --- | --- | --- |
| Psycho Mantis — combat guard | [PNG](../../../assets/continuous/missing/metal-gear-psycho-mantis-memory-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-metal-gear-psycho-mantis-memory` |
| Clubber Lang — combat guard | [PNG](../../../assets/continuous/missing/rocky-clubber-lang-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-rocky-clubber-lang` |
| Glory — combat guard | [PNG](../../../assets/continuous/missing/buffy-the-vampire-slayer-glory-godling-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-buffy-the-vampire-slayer-glory-godling` |
| I-No — combat guard | [PNG](../../../assets/continuous/missing/guilty-gear-i-no-temporal-witch-attempt02-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-guilty-gear-i-no-temporal-witch` |
| DIO — combat guard | [PNG](../../../assets/continuous/missing/jojo-s-bizarre-adventure-dio-the-world-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-jojo-s-bizarre-adventure-dio-the-world` |
| Ivan Drago — combat guard | [PNG](../../../assets/continuous/missing/rocky-ivan-drago-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-rocky-ivan-drago` |
| Momoshiki Otsutsuki — combat guard | [PNG](../../../assets/continuous/missing/boruto-naruto-next-generations-momoshiki-otsutsuki-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-boruto-naruto-next-generations-momoshiki-otsutsuki` |
| Gargamel — combat guard | [PNG](../../../assets/continuous/missing/the-smurfs-gargamel-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-the-smurfs-gargamel` |
| Rastapopoulos — combat guard | [PNG](../../../assets/continuous/missing/tintin-rastapopoulos-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-tintin-rastapopoulos` |
| Robert the tire — combat guard | [PNG](../../../assets/continuous/missing/rubber-robert-the-killer-tire-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-rubber-robert-the-killer-tire` |
| Helix Warden — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-helix_warden-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-helix_warden` |
| Debt Repossession Drone — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-debt_repossession_drone-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-debt_repossession_drone` |
| Neuro-Hound — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-neuro_hound-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-neuro_hound` |
| Ad-Skin Assassin — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-ad_skin_assassin-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-ad_skin_assassin` |
| Memory Husk — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-memory_husk-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-memory_husk` |
| Director Soren Vey — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-director_soren_vey-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-director_soren_vey` |
| Choir of Mirrors — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-choir_of_mirrors-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-choir_of_mirrors` |
| Chrome Saint K-0 — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-chrome_saint_k_0-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-chrome_saint_k_0` |
| OMNIA, Citymind of Nadir-9 — combat guard | [PNG](../../../assets/continuous/missing/oc-neon_requiem-omnia_citymind_of_nadir_9-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-neon_requiem-omnia_citymind_of_nadir_9` |
| Brass Constable — combat guard | [PNG](../../../assets/continuous/missing/oc-aether_crown-brass_constable-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-aether_crown-brass_constable` |
| Coalbound Golem — combat guard | [PNG](../../../assets/continuous/missing/oc-aether_crown-coalbound_golem-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-aether_crown-coalbound_golem` |
| Aether Mite Swarm — combat guard | [PNG](../../../assets/continuous/missing/oc-aether_crown-aether_mite_swarm-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](missing-actors.json) : `continuous-missing-oc-aether_crown-aether_mite_swarm` |
| Nyra Vale | [PNG](../../../assets/continuous/combat-families/nyra_vale/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-nyra_vale-primary-sequence` |
| Nyra Vale — compact handheld cyberdeck | [PNG](../../../assets/continuous/combat-families/nyra_vale/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-nyra_vale-primary-equipment` |
| Seraphine Meridius | [PNG](../../../assets/continuous/combat-families/seraphine_meridius/combat-primary-sequence-attempt02.png) | Alpha zéro absent ; défaut technique ouvert.  [Journal](combat-families.json) : `ccf-seraphine_meridius-primary-sequence` |
| Seraphine Meridius — brass clockwork spring rapier | [PNG](../../../assets/continuous/combat-families/seraphine_meridius/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-seraphine_meridius-primary-equipment` |
| Aurelia Marcellina | [PNG](../../../assets/continuous/combat-families/aurelia_marcellina/combat-primary-sequence-attempt02.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-aurelia_marcellina-primary-sequence` |
| Aurelia Marcellina — gold-tipped ritual spear with red ribbons | [PNG](../../../assets/continuous/combat-families/aurelia_marcellina/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-aurelia_marcellina-primary-equipment` |
| Cassian Varro | [PNG](../../../assets/continuous/combat-families/cassian_varro/combat-primary-sequence-attempt02.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-cassian_varro-primary-sequence` |
| Cassian Varro — short Roman gladius | [PNG](../../../assets/continuous/combat-families/cassian_varro/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-cassian_varro-primary-equipment` |
| Numa Corvinus | [PNG](../../../assets/continuous/combat-families/numa_corvinus/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-numa_corvinus-primary-sequence` |
| Numa Corvinus — gold armillary augur staff | [PNG](../../../assets/continuous/combat-families/numa_corvinus/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-numa_corvinus-primary-equipment` |
| Frère Ors | [PNG](../../../assets/continuous/combat-families/brother_ors/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-brother_ors-primary-sequence` |
| Frère Ors — two-handed clockwork hammer | [PNG](../../../assets/continuous/combat-families/brother_ors/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-brother_ors-primary-equipment` |
| Lio Ferrante | [PNG](../../../assets/continuous/combat-families/lio_ferrante/combat-primary-sequence.png) | Alpha zéro absent ; défaut technique ouvert.  [Journal](combat-families.json) : `ccf-lio_ferrante-primary-sequence` |
| Lio Ferrante — brass clockwork handheld emitter | [PNG](../../../assets/continuous/combat-families/lio_ferrante/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-lio_ferrante-primary-equipment` |
| Melantho l’Inachevée | [PNG](../../../assets/continuous/combat-families/melantho_seer/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-melantho_seer-primary-sequence` |
| Melantho l’Inachevée — laurel-topped oracle staff | [PNG](../../../assets/continuous/combat-families/melantho_seer/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-melantho_seer-primary-equipment` |
| Thaleia de Naxos | [PNG](../../../assets/continuous/combat-families/thaleia_naxos/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-thaleia_naxos-primary-sequence` |
| Thaleia de Naxos — straight Greek sword | [PNG](../../../assets/continuous/combat-families/thaleia_naxos/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-thaleia_naxos-primary-equipment` |
| Doros Main-de-Bronze | [PNG](../../../assets/continuous/combat-families/doros_bronzehand/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-doros_bronzehand-primary-sequence` |
| Doros Main-de-Bronze — rectangular bronze smith hammer | [PNG](../../../assets/continuous/combat-families/doros_bronzehand/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-doros_bronzehand-primary-equipment` |
| Ixo-9 | [PNG](../../../assets/continuous/combat-families/ixo_9/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-ixo_9-primary-sequence` |
| Ixo-9 — one independent Nym swarm node drone | [PNG](../../../assets/continuous/combat-families/ixo_9/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-ixo_9-primary-equipment` |
| Seyra Tal | [PNG](../../../assets/continuous/combat-families/seyra_tal/combat-primary-sequence.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-seyra_tal-primary-sequence` |
| Seyra Tal — crystal-tipped polearm | [PNG](../../../assets/continuous/combat-families/seyra_tal/primary-equipment-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-seyra_tal-primary-equipment` |
| Cassian Varro — scutum indépendant | [PNG](../../../assets/continuous/combat-families/cassian_varro/secondary-shield-isolated.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](combat-families.json) : `ccf-cassian_varro-secondary-shield` |
| Cell Games — dalle dans la plaine / sky | [PNG](../../../assets/continuous/stages/continuous-stage-cell-games-retake-sky-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-cell-games-retake-sky` |
| Cell Games — dalle dans la plaine / distant-terrain | [PNG](../../../assets/continuous/stages/continuous-stage-cell-games-retake-distant-terrain-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-cell-games-retake-distant-terrain` |
| Cell Games — dalle dans la plaine / walkable-platform | [PNG](../../../assets/continuous/stages/continuous-stage-cell-games-retake-walkable-platform-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-cell-games-retake-walkable-platform` |
| Cell Games — dalle dans la plaine / stone-prop | [PNG](../../../assets/continuous/stages/continuous-stage-cell-games-retake-stone-prop-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-cell-games-retake-stone-prop` |
| Ishimura — atelier et rail suspendu / architecture | [PNG](../../../assets/continuous/stages/continuous-stage-ishimura-workshop-architecture-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-ishimura-workshop-architecture` |
| Ishimura — atelier et rail suspendu / ground | [PNG](../../../assets/continuous/stages/continuous-stage-ishimura-workshop-ground-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-ishimura-workshop-ground` |
| Ishimura — atelier et rail suspendu / worktable | [PNG](../../../assets/continuous/stages/continuous-stage-ishimura-workshop-worktable-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-ishimura-workshop-worktable` |
| Ishimura — atelier et rail suspendu / overhead-rail | [PNG](../../../assets/continuous/stages/continuous-stage-ishimura-workshop-overhead-rail-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-ishimura-workshop-overhead-rail` |
| Raccoon City — hall principal du RPD / architecture | [PNG](../../../assets/continuous/stages/continuous-stage-rpd-main-hall-architecture-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-rpd-main-hall-architecture` |
| Raccoon City — hall principal du RPD / ground | [PNG](../../../assets/continuous/stages/continuous-stage-rpd-main-hall-ground-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-rpd-main-hall-ground` |
| Raccoon City — hall principal du RPD / reception-desk | [PNG](../../../assets/continuous/stages/continuous-stage-rpd-main-hall-reception-desk-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-rpd-main-hall-reception-desk` |
| Raccoon City — hall principal du RPD / goddess-statue | [PNG](../../../assets/continuous/stages/continuous-stage-rpd-main-hall-goddess-statue-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-rpd-main-hall-goddess-statue` |
| Sas octogonal — salle des combinaisons / architecture | [PNG](../../../assets/continuous/stages/continuous-stage-spacesuit-airlock-architecture-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-spacesuit-airlock-architecture` |
| Sas octogonal — salle des combinaisons / ground | [PNG](../../../assets/continuous/stages/continuous-stage-spacesuit-airlock-ground-candidate.png) | Central trapezoidal equipment block is baked into the ground PNG despite separate equipment layer; current floor is unsuitable as an independent unobstructed floor. Original candidate preserved. [Journal](stages.json) : `continuous-stage-spacesuit-airlock-ground` |
| Sas octogonal — salle des combinaisons / equipment | [PNG](../../../assets/continuous/stages/continuous-stage-spacesuit-airlock-equipment-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-spacesuit-airlock-equipment` |
| Sas octogonal — salle des combinaisons / suit-locker | [PNG](../../../assets/continuous/stages/continuous-stage-spacesuit-airlock-suit-locker-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-spacesuit-airlock-suit-locker` |
| Terres désolées — épave d’avion / sky | [PNG](../../../assets/continuous/stages/continuous-stage-wrecked-airliner-outpost-sky-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-wrecked-airliner-outpost-sky` |
| Terres désolées — épave d’avion / distant-wreck | [PNG](../../../assets/continuous/stages/continuous-stage-wrecked-airliner-outpost-distant-wreck-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-wrecked-airliner-outpost-distant-wreck` |
| Terres désolées — épave d’avion / ground | [PNG](../../../assets/continuous/stages/continuous-stage-wrecked-airliner-outpost-ground-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-wrecked-airliner-outpost-ground` |
| Terres désolées — épave d’avion / burning-barrel | [PNG](../../../assets/continuous/stages/continuous-stage-wrecked-airliner-outpost-burning-barrel-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-wrecked-airliner-outpost-burning-barrel` |
| Cité17 — place et Citadelle / sky | [PNG](../../../assets/continuous/stages/continuous-stage-city17-square-sky-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-city17-square-sky` |
| Cité17 — place et Citadelle / architecture | [PNG](../../../assets/continuous/stages/continuous-stage-city17-square-architecture-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-city17-square-architecture` |
| Cité17 — place et Citadelle / ground | [PNG](../../../assets/continuous/stages/continuous-stage-city17-square-ground-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-city17-square-ground` |
| Cité17 — place et Citadelle / obelisk | [PNG](../../../assets/continuous/stages/continuous-stage-city17-square-obelisk-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-city17-square-obelisk` |
| Aperture — chambre délabrée avec sortie / architecture | [PNG](../../../assets/continuous/stages/continuous-stage-dilapidated-exit-chamber-architecture-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-dilapidated-exit-chamber-architecture` |
| Aperture — chambre délabrée avec sortie / ground | [PNG](../../../assets/continuous/stages/continuous-stage-dilapidated-exit-chamber-ground-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-dilapidated-exit-chamber-ground` |
| Aperture — chambre délabrée avec sortie / exit-door | [PNG](../../../assets/continuous/stages/continuous-stage-dilapidated-exit-chamber-exit-door-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-dilapidated-exit-chamber-exit-door` |
| Aperture — chambre délabrée avec sortie / suspended-cylinder | [PNG](../../../assets/continuous/stages/continuous-stage-dilapidated-exit-chamber-suspended-cylinder-candidate.png) | Revue détaillée et approbation 1:1 encore nécessaires. [Journal](stages.json) : `continuous-stage-dilapidated-exit-chamber-suspended-cylinder` |

Les journaux contiennent les prompts exacts, les références réellement utilisées, les reçus de génération, les limites de continuité, les anciens fichiers et les tentatives conservées. Un refus ferme le sujet concerné ; les sources non qualifiées restent en attente.
