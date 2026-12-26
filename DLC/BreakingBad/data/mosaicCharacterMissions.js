export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-breaking-bad", universe: "Breaking Bad", lead: "commission", recall: [3, 1],
    heroId: "walter_white", name: "Walter White",
    itemId: "bb_blue_sample", item: { name: t("Échantillon bleu", "Blue sample") },
    source: "DLC/BreakingBad/data/expandedUniverses.js#walter_white",
    sourceRefs: ["DLC/BreakingBad/data/expandedUniverses.js#walter_white", "DLC/BreakingBad/data/expandedUniverses.js#bb_blue_sample", "src/game/mosaicPlaceProfiles.js#Breaking Bad"],
    contentFile: "DLC/BreakingBad/data/mosaicCharacterMissions.js",
    title: t("Blanc douteux", "Suspect whites"),
    premise: t("Le linge sort bleu.", "Laundry comes out blue."),
    request: t("Isole le lot.", "Isolate the batch."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Grande cuve ».", "Use the exhibit to pick a lead first. Then head for Main tank."),
    clue: t("Le sachet est intact.", "The pouch is intact."),
    site: field("secure", point(1300, 380, "Sac déchiré", "Torn bag"),
      t("Sécuriser « Sac déchiré » au repère « Grande cuve ».", "Secure the torn bag at Main tank."),
      t("Une poche fuit.", "A pocket leaks.")),
    question: t("Quelle piste suivre pour « Blanc douteux » ?", "Which lead should you follow for “Suspect whites”?"),
    paths: [
      route("trolley", t("Trier les uniformes", "Sort the uniforms"),
        t("Itinéraire retenu. Rejoins « Batterie de lavage », puis « Laveuses industrielles » et termine au repère « Chariot de blanchisserie ».", "Route chosen. Go to Row of washing machines, then Industrial washers and finish at Laundry cart."),
        t("Un stylo a coulé.", "A pen leaked."),
        point(820, 550, "Batterie de lavage", "Row of washing machines"),
        point(610, 570, "Laveuses industrielles", "Industrial washers"),
        point(550, 1000, "Chariot de blanchisserie", "Laundry cart")),
      route("launder", t("Pointer les retours", "Check returns"),
        t("Itinéraire retenu. Rejoins « Chaudière », puis « Étagère du retour » et termine au repère « Rayonnage de la laverie ».", "Route chosen. Go to Boiler, then Return shelf and finish at Laundry rack."),
        t("Un jean neuf déteint.", "New jeans bleed dye."),
        point(1120, 550, "Chaudière", "Boiler"),
        point(1150, 1030, "Étagère du retour", "Return shelf"),
        point(1480, 550, "Rayonnage de la laverie", "Laundry rack"))
    ],
    refused: [t("Expédier le linge", "Ship the laundry"),
      t("Les clients verraient tout.", "Customers would notice.")]
  });
}
