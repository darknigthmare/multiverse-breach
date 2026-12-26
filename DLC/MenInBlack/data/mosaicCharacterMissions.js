export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-men-in-black", universe: "Men in Black", lead: "commission", recall: [3, 1],
    heroId: "agent_j_mib", name: "Agent J",
    itemId: "men_in_black_noisy_cricket", item: { name: t("Noisy Cricket", "Noisy Cricket") },
    source: "DLC/MenInBlack/data/expandedUniverses.js#agent_j_mib",
    sourceRefs: ["DLC/MenInBlack/data/expandedUniverses.js#agent_j_mib", "DLC/MenInBlack/data/expandedUniverses.js#Noisy Cricket", "src/game/mosaicPlaceProfiles.js#Men in Black"],
    contentFile: "DLC/MenInBlack/data/mosaicCharacterMissions.js",
    title: t("Correspondance orbitale", "Orbital transfer"),
    premise: t("Un bagage change de planète.", "A suitcase keeps changing planets."),
    request: t("Retrouve sa destination.", "Find its destination."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Lecteur de laissez-passer ».", "Use the exhibit to pick a lead first. Then head for Pass scanner."),
    clue: t("Étiquette en alphabet stellaire.", "A stellar alphabet tag."),
    site: field("beacon", point(1480, 790, "Balise douanière", "Customs beacon"),
      t("Poser « Balise douanière » au repère « Lecteur de laissez-passer ».", "Place the customs beacon at Pass scanner."),
      t("Le code désigne deux étages.", "The code names two floors.")),
    question: t("Quelle piste suivre pour « Correspondance orbitale » ?", "Which lead should you follow for “Orbital transfer”?"),
    paths: [
      route("pods", t("Réserver une capsule", "Book a transit pod"),
        t("Itinéraire retenu. Rejoins « Tableau des vols », puis « Planisphère suspendu sur un faisceau bleuté » et termine au repère « Deux capsules de transit aux coins très arrondis ».", "Route chosen. Go to Departures board, then Floating globe and finish at Transit pods."),
        t("Direction Saturne, quai trois.", "Saturn bound from bay three."),
        point(990, 335, "Tableau des vols", "Departures board"),
        point(765, 325, "Planisphère suspendu sur un faisceau bleuté", "Floating globe"),
        point(1300, 380, "Deux capsules de transit aux coins très arrondis", "Transit pods")),
      route("lift", t("Renvoyer à l’accueil", "Return to reception"),
        t("Itinéraire retenu. Rejoins « Caméra de sécurité sur tige blanche », puis « Banc de trois places compactes » et termine au repère « Ascenseur de la centrale ».", "Route chosen. Go to Security camera, then Three-seat bench and finish at Headquarters lift."),
        t("Un touriste reprend sa valise.", "A tourist claims the case."),
        point(1080, 1040, "Caméra de sécurité sur tige blanche", "Security camera"),
        point(550, 1000, "Banc de trois places compactes", "Three-seat bench"),
        point(505, 285, "Ascenseur de la centrale", "Headquarters lift"))
    ],
    refused: [t("Ouvrir la valise", "Open the case"),
      t("Elle a des dents.", "It has teeth.")]
  });
}
