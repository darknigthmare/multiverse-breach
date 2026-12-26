export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-natural-selection2", universe: "Natural Selection 2", lead: "commission", recall: [3, 1],
    heroId: "natural_selection_2_marine", name: "Frontiersman Marine",
    itemId: "natural_selection_2_pulse_grenade", item: { name: t("Grenade à impulsion", "Pulse Grenade") },
    source: "DLC/NaturalSelection2/data/canonRosterWavePartG.js#Frontiersman Marine",
    sourceRefs: ["DLC/NaturalSelection2/data/canonRosterWavePartG.js#Frontiersman Marine", "DLC/NaturalSelection2/data/canonRosterWavePartG.js#Pulse Grenade", "src/game/mosaicPlaceProfiles.js#Natural Selection 2"],
    contentFile: "DLC/NaturalSelection2/data/mosaicCharacterMissions.js",
    title: t("Tram infesté", "Infested tram"),
    premise: t("La voie respire.", "The track breathes."),
    request: t("On hésite entre « Réserve d’air » et « Tram immobilisé ». Retrouve la bonne piste.", "We have two leads, Air tanks and Stalled tram. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Nid au sol ».", "Use the exhibit to pick a lead first. Then head for Ground nest."),
    clue: t("Des spores collent.", "Spores cling."),
    site: field("secure", point(550, 1000, "Grille envahie", "Overgrown grate"),
      t("Sécuriser « Grille envahie » au repère « Nid au sol ».", "Secure the overgrown grate at Ground nest."),
      t("« Grille envahie » · La voie est sûre. Les deux itinéraires sont praticables.", "Overgrown grate · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Tram infesté » ?", "Which lead should you follow for “Infested tram”?"),
    paths: [
      route("tanks", t("Sauver l’air", "Save the air supply"),
        t("Itinéraire retenu. Rejoins « Panneau des départs », puis « Poste de relève » et termine au repère « Réserve d’air ».", "Route chosen. Go to Departures board, then Shift station and finish at Air tanks."),
        t("La réserve tient.", "The reserve holds."),
        point(1300, 380, "Panneau des départs", "Departures board"),
        point(1510, 305, "Poste de relève", "Shift station"),
        point(1480, 790, "Réserve d’air", "Air tanks")),
      route("coach", t("Fermer la rame", "Seal the train"),
        t("Itinéraire retenu. Rejoins « Banc du quai », puis « Ruche du quai » et termine au repère « Tram immobilisé ».", "Route chosen. Go to Platform bench, then Platform hive and finish at Stalled tram."),
        t("Le quai reste libre.", "Platforms stay clear."),
        point(1110, 790, "Banc du quai", "Platform bench"),
        point(510, 550, "Ruche du quai", "Platform hive"),
        point(820, 550, "Tram immobilisé", "Stalled tram"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Nid au sol » doit rester sûr.", "The route past Ground nest must stay safe.")]
  });
}
