export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-ring", universe: "The Ring", lead: "commission", recall: [3, 1],
    heroId: "rachel_ring", name: "Rachel Keller",
    itemId: "ring_cursed_vhs", item: { name: t("Copie VHS maudite", "Cursed VHS copy") },
    source: "DLC/TheRing/data/expandedUniverses.js#rachel_ring",
    sourceRefs: ["DLC/TheRing/data/expandedUniverses.js#rachel_ring", "DLC/TheRing/data/featuredUniversePacks.js#ring_cursed_vhs", "src/game/mosaicPlaceProfiles.js#The Ring"],
    contentFile: "DLC/TheRing/data/mosaicCharacterMissions.js",
    title: t("Sept anneaux", "Seven rings"),
    premise: t("La vidéo montre un arbre.", "The video shows a tree."),
    request: t("Date la prise.", "Date the shot."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Chêne du puits ».", "Use the exhibit to pick a lead first. Then head for Oak by the well."),
    clue: t("Une image saute.", "One frame skips."),
    site: field("scan", point(765, 325, "Écorce gravée", "Carved bark"),
      t("Examiner « Écorce gravée » au repère « Chêne du puits ».", "Inspect the carved bark at Oak by the well."),
      t("Sept entailles fraîches.", "Seven fresh cuts.")),
    question: t("Quelle piste suivre pour « Sept anneaux » ?", "Which lead should you follow for “Seven rings”?"),
    paths: [
      route("barn", t("Comparer la charpente", "Compare rafters"),
        t("Itinéraire retenu. Rejoins « Écurie du ranch », puis « Cyprès de la grange » et termine au repère « Grange des Morgan ».", "Route chosen. Go to Ranch stable, then Barn cypress and finish at Morgan barn."),
        t("La grange précède le puits.", "The barn predates the well."),
        point(505, 285, "Écurie du ranch", "Ranch stable"),
        point(1510, 305, "Cyprès de la grange", "Barn cypress"),
        point(1300, 380, "Grange des Morgan", "Morgan barn")),
      route("stalls", t("Retrouver la caméra", "Trace the camera"),
        t("Itinéraire retenu. Rejoins « Fourrage sur roues », puis « Brise-vent du rivage » et termine au repère « Remise de la plage ».", "Route chosen. Go to Hay cart, then Shore windbreak and finish at Beach shed."),
        t("La prise date de demain.", "The shot is dated tomorrow."),
        point(490, 580, "Fourrage sur roues", "Hay cart"),
        point(1150, 1030, "Brise-vent du rivage", "Shore windbreak"),
        point(1460, 790, "Remise de la plage", "Beach shed"))
    ],
    refused: [t("Rembobiner", "Rewind"),
      t("Le téléphone sonne déjà.", "The phone already rings.")]
  });
}
