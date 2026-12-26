export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-splice", universe: "Splice", lead: "field", recall: [2, 3],
    heroId: "elsa_splice", name: "Elsa Kast",
    itemId: "splice_gene_vial", item: { name: t("Fiole de gène hybride", "Hybrid Gene Vial") },
    source: "DLC/Splice/data/expandedUniverses.js#elsa_splice",
    sourceRefs: ["DLC/Splice/data/expandedUniverses.js#elsa_splice", "DLC/Splice/data/expandedUniverses.js#splice_gene_vial", "src/game/mosaicPlaceProfiles.js#Splice"],
    contentFile: "DLC/Splice/data/mosaicCharacterMissions.js",
    title: t("Journal d’observation", "Observation journal"),
    premise: t("Elsa cherche un souvenir.", "Elsa seeks a memory."),
    request: t("Vérifie la piste « Photo oubliée » et reviens me raconter ce que tu as vu.", "Check the “Forgotten photo” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Galerie d’observation ». Il faudra comparer ton constat avec la vitrine.", "Start at Observation gallery. Check your findings against the exhibit."),
    clue: t("Le verre reflète une date.", "Glass reflects a date."),
    site: field("scan", point(820, 550, "Photo oubliée", "Forgotten photo"),
      t("Examiner « Photo oubliée » au repère « Galerie d’observation ».", "Inspect the forgotten photo at Observation gallery."),
      t("« Photo oubliée » · Le relevé confirme les deux pistes.", "Forgotten photo · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Journal d’observation » ?", "Which lead should you follow for “Observation journal”?"),
    paths: [
      route("box", t("Retrouver l’album", "Find the album"),
        t("Itinéraire retenu. Rejoins « Serre de recherche », puis « Analyseur de signaux » et termine au repère « Malle de confinement ».", "Route chosen. Go to Research greenhouse, then Signal analyser and finish at Containment case."),
        t("Une photo manque.", "One photo missing."),
        point(410, 545, "Serre de recherche", "Research greenhouse"),
        point(1100, 680, "Analyseur de signaux", "Signal analyser"),
        point(1480, 550, "Malle de confinement", "Containment case")),
      route("lab", t("Interroger l’accueil", "Ask at reception"),
        t("Itinéraire retenu. Rejoins « Paillasse », puis « Stockage froid » et termine au repère « Pavillon du laboratoire ».", "Route chosen. Go to Lab bench, then Cold storage and finish at Laboratory wing."),
        t("Une visite est inscrite.", "A visit is logged."),
        point(550, 1000, "Paillasse", "Lab bench"),
        point(1150, 1030, "Stockage froid", "Cold storage"),
        point(1300, 380, "Pavillon du laboratoire", "Laboratory wing"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Photo oubliée ».", "Go back and check “Forgotten photo”.")]
  });
}
