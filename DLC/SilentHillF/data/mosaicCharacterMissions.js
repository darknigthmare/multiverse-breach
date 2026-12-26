export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-silent-hill-f", universe: "Silent Hill f", lead: "commission", recall: [3, 1],
    heroId: "hinako_shf", name: "Hinako Shimizu",
    itemId: "silent_hill_f_naginata", item: { name: t("Naginata de Hinako", "Hinako’s naginata") },
    source: "DLC/SilentHillF/data/expandedUniverses.js#hinako_shf",
    sourceRefs: ["DLC/SilentHillF/data/expandedUniverses.js#hinako_shf", "DLC/SilentHillF/data/expandedUniverses.js#Naginata de Hinako", "src/game/mosaicPlaceProfiles.js#Silent Hill f"],
    contentFile: "DLC/SilentHillF/data/mosaicCharacterMissions.js",
    title: t("Encre de lys", "Lily ink"),
    premise: t("Les fleurs écrivent mon nom.", "Flowers spell my name."),
    request: t("Retrouve l’expéditeur.", "Trace the sender."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Talus aux lys ».", "Use the exhibit to pick a lead first. Then head for Lily bank."),
    clue: t("Du pollen sur la hampe.", "Pollen coats the shaft."),
    site: field("scan", point(550, 1000, "Lettre fleurie", "Flowered letter"),
      t("Examiner « Lettre fleurie » au repère « Talus aux lys ».", "Inspect the flowered letter at Lily bank."),
      t("Une enveloppe bat sous les pétales.", "An envelope pulses beneath the petals.")),
    question: t("Quelle piste suivre pour « Encre de lys » ?", "Which lead should you follow for “Lily ink”?"),
    paths: [
      route("bell", t("Faire tinter la cloche", "Ring the bell"),
        t("Itinéraire retenu. Rejoins « Maison du linge », puis « Haie du sanctuaire » et termine au repère « Cloche des offrandes ».", "Route chosen. Go to Laundry house, then Shrine hedge and finish at Offering bell."),
        t("Ma propre voix répond.", "My own voice answers."),
        point(1120, 550, "Maison du linge", "Laundry house"),
        point(1300, 380, "Haie du sanctuaire", "Shrine hedge"),
        point(1510, 305, "Cloche des offrandes", "Offering bell")),
      route("post", t("Retourner le courrier", "Return the letter"),
        t("Itinéraire retenu. Rejoins « Maison des bains », puis « Massif des cèdres » et termine au repère « Maison du courrier ».", "Route chosen. Go to Bathhouse, then Cedar grove and finish at Post house."),
        t("Mon adresse figure au dos.", "My address is on the back."),
        point(820, 550, "Maison des bains", "Bathhouse"),
        point(410, 545, "Massif des cèdres", "Cedar grove"),
        point(505, 285, "Maison du courrier", "Post house"))
    ],
    refused: [t("Cueillir les lys", "Pick the lilies"),
      t("Les tiges serrent déjà.", "The stems already tighten.")]
  });
}
