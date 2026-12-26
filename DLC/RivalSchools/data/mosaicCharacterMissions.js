export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-rival-schools", universe: "Rival Schools", lead: "exhibit", recall: [1, 2],
    heroId: "rival_schools_batsu", name: "Batsu Ichimonji",
    itemId: "rival_schools_taiyo_gloves", item: { name: t("Gants rouges de Batsu", "Batsu’s Red Gloves") },
    source: "DLC/RivalSchools/data/canonRosterWavePartF.js#Batsu Ichimonji",
    sourceRefs: ["DLC/RivalSchools/data/canonRosterWavePartF.js#Batsu Ichimonji", "DLC/RivalSchools/data/canonRosterWavePartF.js#Gants rouges de Batsu", "src/game/mosaicPlaceProfiles.js#Rival Schools"],
    contentFile: "DLC/RivalSchools/data/mosaicCharacterMissions.js",
    title: t("Derby contesté", "Disputed derby"),
    premise: t("Taiyo perd un point.", "Taiyo loses a point."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Panneau ouest ».", "Help me understand what is happening near West board."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Panneau ouest ».", "The display case holds a clue. Look for West board as well."),
    clue: t("Craie sur les gants.", "Chalk on gloves."),
    site: field("scan", point(410, 545, "Score effacé", "Erased score"),
      t("Examiner « Score effacé » au repère « Panneau ouest ».", "Inspect the erased score at West board."),
      t("« Score effacé » · Le relevé confirme les deux pistes.", "Erased score · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Derby contesté » ?", "Which lead should you follow for “Disputed derby”?"),
    paths: [
      route("stand", t("Écouter les supporters", "Ask the fans"),
        t("Itinéraire retenu. Rejoins « Réserve du club », puis « Cage d’exercice » et termine au repère « Tribune est ».", "Route chosen. Go to Club stores, then Practice cage and finish at East stands."),
        t("La tribune confirme.", "Fans confirm."),
        point(1150, 1030, "Réserve du club", "Club stores"),
        point(1450, 790, "Cage d’exercice", "Practice cage"),
        point(1480, 550, "Tribune est", "East stands")),
      route("standB", t("Compter les tours", "Count laps"),
        t("Itinéraire retenu. Rejoins « Bâtiment de Taiyo High », puis « Cage de hand » et termine au repère « Tribune des coureurs ».", "Route chosen. Go to Taiyo High classroom wing, then Handball goal and finish at Runner stands."),
        t("Batsu égalise.", "Batsu ties."),
        point(820, 550, "Bâtiment de Taiyo High", "Taiyo High classroom wing"),
        point(1340, 580, "Cage de hand", "Handball goal"),
        point(550, 1000, "Tribune des coureurs", "Runner stands"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Score effacé ».", "Go back and check “Erased score”.")]
  });
}
