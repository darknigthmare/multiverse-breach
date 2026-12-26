export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-cyberpunk-edgerunners", universe: "Cyberpunk: Edgerunners", lead: "commission", recall: [3, 1],
    heroId: "david_martinez", name: "David Martinez",
    itemId: "david_sandevistan", item: { name: t("Sandevistan militaire", "Military Sandevistan") },
    source: "DLC/CyberpunkEdgerunners/data/requestedUniverseWave.js#david_martinez",
    sourceRefs: ["DLC/CyberpunkEdgerunners/data/requestedUniverseWave.js#david_martinez", "DLC/CyberpunkEdgerunners/data/requestedUniverseWave.js#david_sandevistan", "src/game/mosaicPlaceProfiles.js#Cyberpunk: Edgerunners"],
    contentFile: "DLC/CyberpunkEdgerunners/data/mosaicCharacterMissions.js",
    title: t("Seconde volée", "Stolen second"),
    premise: t("David dépasse son reflet.", "David outruns his reflection."),
    request: t("On hésite entre « Balise de bretelle » et « Rame du viaduc ». Retrouve la bonne piste.", "We have two leads, Ramp beacon and Overpass train. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Écran de contrôle ».", "Use the exhibit to pick a lead first. Then head for Control screen."),
    clue: t("Deux horodatages divergent.", "Timestamps diverge."),
    site: field("scan", point(1300, 380, "Trame manquante", "Missing frame"),
      t("Examiner « Trame manquante » au repère « Écran de contrôle ».", "Inspect the missing frame at Control screen."),
      t("« Trame manquante » · Le relevé confirme les deux pistes.", "Missing frame · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Seconde volée » ?", "Which lead should you follow for “Stolen second”?"),
    paths: [
      route("sign", t("Baliser la sortie", "Mark the exit"),
        t("Itinéraire retenu. Rejoins « Appui du tablier », puis « Glissière de la voie basse » et termine au repère « Balise de bretelle ».", "Route chosen. Go to Deck support, then Lower road railing and finish at Ramp beacon."),
        t("Le reflet ralentit.", "The reflection slows."),
        point(1420, 550, "Appui du tablier", "Deck support"),
        point(1150, 1030, "Glissière de la voie basse", "Lower road railing"),
        point(1510, 305, "Balise de bretelle", "Ramp beacon")),
      route("train", t("Rattraper la rame", "Catch the train"),
        t("Itinéraire retenu. Rejoins « Logements du viaduc », puis « Tour de commandement » et termine au repère « Rame du viaduc ».", "Route chosen. Go to Overpass flats, then Command tower and finish at Overpass train."),
        t("David rejoint son image.", "David catches up."),
        point(505, 285, "Logements du viaduc", "Overpass flats"),
        point(820, 550, "Tour de commandement", "Command tower"),
        point(550, 1000, "Rame du viaduc", "Overpass train"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Trame manquante ».", "Go back and check “Missing frame”.")]
  });
}
