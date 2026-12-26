export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-solo-leveling", universe: "Solo Leveling", lead: "field", recall: [2, 3],
    heroId: "sung_jinwoo", name: "Sung Jinwoo",
    itemId: "kasaka_dagger", item: { name: t("Croc empoisonné de Kasaka", "Kasakas Venom Fang") },
    source: "DLC/SoloLeveling/data/requestedUniverseWave.js#sung_jinwoo",
    sourceRefs: ["DLC/SoloLeveling/data/requestedUniverseWave.js#sung_jinwoo", "DLC/SoloLeveling/data/requestedUniverseWave.js#kasaka_dagger", "src/game/mosaicPlaceProfiles.js#Solo Leveling"],
    contentFile: "DLC/SoloLeveling/data/mosaicCharacterMissions.js",
    title: t("Niveau d’ombre", "Shadow level"),
    premise: t("Une ombre refuse l’appel.", "One shadow refuses summons."),
    request: t("Vérifie la piste « Cristal nocturne » et reviens me raconter ce que tu as vu.", "Check the “Night crystal” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Cristal des profondeurs ». Il faudra comparer ton constat avec la vitrine.", "Start at Deep crystal. Check your findings against the exhibit."),
    clue: t("Le croc luit.", "The fang glows."),
    site: field("recover", point(1150, 1030, "Cristal nocturne", "Night crystal"),
      t("Récupérer « Cristal nocturne » au repère « Cristal des profondeurs ».", "Collect the night crystal at Deep crystal."),
      t("« Cristal nocturne » · Objet en main. Transporte-le jusqu’au dernier repère.", "Night crystal · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Niveau d’ombre » ?", "Which lead should you follow for “Shadow level”?"),
    paths: [
      route("altar", t("Offrir le cristal", "Offer the crystal"),
        t("Itinéraire retenu. Rejoins « Pierre du brasier », puis « Brasier du premier seuil » et termine au repère « Autel du croissant ».", "Route chosen. Go to Brazier stone, then First brazier and finish at Crescent altar."),
        t("L’armée se rassemble.", "The army gathers."),
        point(1380, 660, "Pierre du brasier", "Brazier stone"),
        point(490, 550, "Brasier du premier seuil", "First brazier"),
        point(820, 550, "Autel du croissant", "Crescent altar")),
      route("door", t("Ouvrir le seuil", "Open the threshold"),
        t("Itinéraire retenu. Rejoins « Pierre des marches », puis « Brasier du second seuil » et termine au repère « Second seuil ».", "Route chosen. Go to Runestone by the steps, then Second brazier and finish at Second threshold."),
        t("L’ombre avance.", "The shadow advances."),
        point(1480, 550, "Pierre des marches", "Runestone by the steps"),
        point(1100, 550, "Brasier du second seuil", "Second brazier"),
        point(1300, 380, "Second seuil", "Second threshold"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cristal nocturne » doit arriver à destination.", "The night crystal must reach its destination.")]
  });
}
