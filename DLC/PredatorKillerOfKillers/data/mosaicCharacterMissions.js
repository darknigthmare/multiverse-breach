export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-predator-killer-of-killers", universe: "Predator: Killer of Killers", lead: "field", recall: [2, 3],
    heroId: "viking_kok", name: "Viking Shieldmaiden",
    itemId: "kok_blooded_mark", item: { name: t("Marque de sang", "Blooded Mark") },
    source: "DLC/PredatorKillerOfKillers/data/expandedUniverses.js#viking_kok",
    sourceRefs: ["DLC/PredatorKillerOfKillers/data/expandedUniverses.js#viking_kok", "DLC/PredatorKillerOfKillers/data/expandedUniverses.js#kok_blooded_mark", "src/game/mosaicPlaceProfiles.js#Predator: Killer of Killers"],
    contentFile: "DLC/PredatorKillerOfKillers/data/mosaicCharacterMissions.js",
    title: t("Mémoire du bouclier", "Shield memory"),
    premise: t("Deux trophées partagent une marque.", "Two trophies share a mark."),
    request: t("Vérifie la piste « Entaille rituelle » et reviens me raconter ce que tu as vu.", "Check the “Ritual notch” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Balcon du bouclier ». Il faudra comparer ton constat avec la vitrine.", "Start at Shield balcony. Check your findings against the exhibit."),
    clue: t("Le sang révèle une rune.", "Blood reveals a rune."),
    site: field("scan", point(505, 285, "Entaille rituelle", "Ritual notch"),
      t("Examiner « Entaille rituelle » au repère « Balcon du bouclier ».", "Inspect the ritual notch at Shield balcony."),
      t("« Entaille rituelle » · Le relevé confirme les deux pistes.", "Ritual notch · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Mémoire du bouclier » ?", "Which lead should you follow for “Shield memory”?"),
    paths: [
      route("shield", t("Lire les origines", "Read the origins"),
        t("Itinéraire retenu. Rejoins « Berceau des lames », puis « Gradins du parterre » et termine au repère « Trophée du premier âge ».", "Route chosen. Go to Cradle of blades, then Lower stands and finish at First age trophy."),
        t("Une ancêtre répond.", "An ancestor answers."),
        point(820, 550, "Berceau des lames", "Cradle of blades"),
        point(550, 1000, "Gradins du parterre", "Lower stands"),
        point(510, 550, "Trophée du premier âge", "First age trophy")),
      route("gallery", t("Défier la tribune", "Challenge the stand"),
        t("Itinéraire retenu. Rejoins « Trophée de l’aviateur », puis « Banc de la fosse » et termine au repère « Tribune des chasseurs ».", "Route chosen. Go to Pilot trophy, then Pit benches and finish at Hunter stand."),
        t("Les chasseurs se lèvent.", "Hunters rise."),
        point(1120, 550, "Trophée de l’aviateur", "Pilot trophy"),
        point(1480, 790, "Banc de la fosse", "Pit benches"),
        point(1480, 550, "Tribune des chasseurs", "Hunter stand"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Entaille rituelle ».", "Go back and check “Ritual notch”.")]
  });
}
