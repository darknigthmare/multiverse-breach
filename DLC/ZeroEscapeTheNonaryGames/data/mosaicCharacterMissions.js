export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-zero-escape-the-nonary-games", universe: "Zero Escape: The Nonary Games", lead: "commission", recall: [3, 1],
    heroId: "junpei_tenmyouji", name: "Junpei Tenmyouji",
    itemId: "digital_root_watch", item: { name: t("Bracelet à racine numérique", "Digital root bracelet") },
    source: "DLC/ZeroEscapeTheNonaryGames/data/expandedUniverses.js#Zero Escape: The Nonary Games",
    sourceRefs: ["DLC/ZeroEscapeTheNonaryGames/data/expandedUniverses.js#Zero Escape: The Nonary Games", "DLC/ZeroEscapeTheNonaryGames/data/requestedUniverseWave.js#digital_root_watch", "src/game/mosaicPlaceProfiles.js#Zero Escape: The Nonary Games"],
    contentFile: "DLC/ZeroEscapeTheNonaryGames/data/mosaicCharacterMissions.js",
    title: t("Neuf à bord", "Nine aboard"),
    premise: t("Le compteur oublie un passager.", "The counter misses a passenger."),
    request: t("Vérifie la somme.", "Check the sum."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Treuil de tribord ».", "Use the exhibit to pick a lead first. Then head for Starboard winch."),
    clue: t("Un neuf inversé.", "An inverted nine."),
    site: field("scan", point(1380, 660, "Cadran à neuf dents", "Nine-tooth dial"),
      t("Examiner « Cadran à neuf dents » au repère « Treuil de tribord ».", "Inspect the nine-tooth dial at Starboard winch."),
      t("Six dents tournent.", "Six teeth turn.")),
    question: t("Quelle piste suivre pour « Neuf à bord » ?", "Which lead should you follow for “Nine aboard”?"),
    paths: [
      route("bridge", t("Relire le registre", "Read the register"),
        t("Itinéraire retenu. Rejoins « Roue de manœuvre », puis « Cheminée du paquebot » et termine au repère « Timonerie de nuit ».", "Route chosen. Go to Helm, then Ship funnel and finish at Wheelhouse at night."),
        t("Le six était un neuf.", "Six was nine."),
        point(1460, 550, "Roue de manœuvre", "Helm"),
        point(505, 285, "Cheminée du paquebot", "Ship funnel"),
        point(820, 550, "Timonerie de nuit", "Wheelhouse at night")),
      route("boat", t("Compter les gilets", "Count life jackets"),
        t("Itinéraire retenu. Rejoins « Bagages de cale », puis « Coursive vitrée » et termine au repère « Canot des passagers ».", "Route chosen. Go to Hold bags, then Glass passage and finish at Lifeboat."),
        t("Neuf gilets pour neuf joueurs.", "Nine jackets for nine players."),
        point(1150, 1030, "Bagages de cale", "Hold bags"),
        point(1480, 790, "Coursive vitrée", "Glass passage"),
        point(1120, 550, "Canot des passagers", "Lifeboat"))
    ],
    refused: [t("Partir seul", "Leave alone"),
      t("La porte exige un groupe.", "The door requires a group.")]
  });
}
