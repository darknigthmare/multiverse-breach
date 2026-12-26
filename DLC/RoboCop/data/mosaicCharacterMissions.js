export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-robo-cop", universe: "RoboCop", lead: "exhibit", recall: [1, 2],
    heroId: "alex_murphy_robocop", name: "Alex Murphy / RoboCop",
    itemId: "robocop_auto9", item: { name: t("Auto-9", "Auto-9") },
    source: "DLC/RoboCop/data/expandedUniverses.js#RoboCop",
    sourceRefs: ["DLC/RoboCop/data/expandedUniverses.js#RoboCop", "DLC/RoboCop/data/wardrobeOfficialR14.js#Auto-9", "src/game/mosaicPlaceProfiles.js#RoboCop"],
    contentFile: "DLC/RoboCop/data/mosaicCharacterMissions.js",
    title: t("Arrêt d’urgence", "Emergency stop"),
    premise: t("Le pont avance sans ordre.", "The bridge moves without orders."),
    request: t("Protège les ouvriers.", "Protect the workers."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Pont de coulée ».", "The display case holds a clue. Look for Casting bridge as well."),
    clue: t("Limaille dans la culasse.", "Filings in the slide."),
    site: field("repair", point(1100, 550, "Frein magnétique", "Magnetic brake"),
      t("Réparer « Frein magnétique » au repère « Pont de coulée ».", "Repair the magnetic brake at Casting bridge."),
      t("Un aimant attire les rails.", "A magnet pulls the rails.")),
    question: t("Quelle piste suivre pour « Arrêt d’urgence » ?", "Which lead should you follow for “Emergency stop”?"),
    paths: [
      route("trolley", t("Lester le chariot", "Add ballast"),
        t("Itinéraire retenu. Rejoins « Tour de chauffe », puis « Stock de bobines » et termine au repère « Wagonnet à scories ».", "Route chosen. Go to Heating tower, then Coil yard and finish at Slag cart."),
        t("Le pont ralentit.", "The bridge slows down."),
        point(1480, 550, "Tour de chauffe", "Heating tower"),
        point(1150, 1030, "Stock de bobines", "Coil yard"),
        point(1480, 790, "Wagonnet à scories", "Slag cart")),
      route("stack", t("Consigner le four", "Lock out the furnace"),
        t("Itinéraire retenu. Rejoins « Silo du faisceau ouest », puis « Four de maintien » et termine au repère « Haut fourneau ».", "Route chosen. Go to West silo, then Holding furnace and finish at Blast furnace."),
        t("Les équipes évacuent en sécurité.", "Crews evacuate safely."),
        point(410, 545, "Silo du faisceau ouest", "West silo"),
        point(765, 325, "Four de maintien", "Holding furnace"),
        point(505, 285, "Haut fourneau", "Blast furnace"))
    ],
    refused: [t("Ignorer l’appel", "Ignore the call"),
      t("Servir le public.", "Serve the public.")]
  });
}
