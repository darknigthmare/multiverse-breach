export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-famille-pirate", universe: "Famille Pirate", lead: "field", recall: [2, 3],
    heroId: "famille_pirate_victor", name: "Victor Mac Bernik",
    itemId: "famille_pirate_victor_sabre", item: { name: t("Sabre tordu de Victor", "Victor’s bent cutlass") },
    source: "DLC/FamillePirate/data/expandedUniverses.js#Famille Pirate",
    sourceRefs: ["DLC/FamillePirate/data/expandedUniverses.js#Famille Pirate", "DLC/FamillePirate/data/canonRosterWavePartB.js#Sabre tordu de Victor", "src/game/mosaicPlaceProfiles.js#Famille Pirate"],
    contentFile: "DLC/FamillePirate/data/mosaicCharacterMissions.js",
    title: t("Prise du jour", "Catch of the day"),
    premise: t("Mon butin sent la sardine.", "My loot smells fishy."),
    request: t("Repêche ma fortune.", "Fish out my fortune."),
    dialogue: t("Commence par le repère « Coffres des filets ». Il faudra comparer ton constat avec la vitrine.", "Start at Net chests. Check your findings against the exhibit."),
    clue: t("Des écailles sur la lame.", "Scales on the blade."),
    site: field("recover", point(1480, 790, "Crochet de coffre", "Chest hook"),
      t("Récupérer « Crochet de coffre » au repère « Coffres des filets ».", "Collect the chest hook at Net chests."),
      t("Le crochet tire au large.", "The hook pulls seaward."), "brace"),
    question: t("Quelle piste suivre pour « Prise du jour » ?", "Which lead should you follow for “Catch of the day”?"),
    paths: [
      route("cabin", t("Remonter les filets", "Haul the nets"),
        t("Itinéraire retenu. Rejoins « Comptoir du grog », puis « Maison de l’équipage » et termine au repère « Cabane des pêcheurs ».", "Route chosen. Go to Grog counter, then Crew quarters and finish at Fishing hut."),
        t("Un doublon par poisson !", "One doubloon per fish!"),
        point(510, 550, "Comptoir du grog", "Grog counter"),
        point(765, 325, "Maison de l’équipage", "Crew quarters"),
        point(1150, 1030, "Cabane des pêcheurs", "Fishing hut")),
      route("light", t("Guetter les reflets", "Watch for glints"),
        t("Itinéraire retenu. Rejoins « Bosquet de cocotiers », puis « Poissonnerie du quai » et termine au repère « Phare de l’anse ».", "Route chosen. Go to Coconut grove, then Quayside fish shop and finish at Cove lighthouse."),
        t("Le coffre échoue à marée basse.", "The chest washes up at low tide."),
        point(550, 1000, "Bosquet de cocotiers", "Coconut grove"),
        point(1120, 550, "Poissonnerie du quai", "Quayside fish shop"),
        point(1510, 305, "Phare de l’anse", "Cove lighthouse"))
    ],
    refused: [t("Partager le butin", "Split the loot"),
      t("Avant les impôts ?", "Before taxes?")]
  });
}
