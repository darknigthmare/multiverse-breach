export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-bring-me-the-horizon", universe: "Bring Me the Horizon", lead: "exhibit", recall: [1, 2],
    heroId: "bmth_avatar", name: "Post-Human Vocalist",
    itemId: "bring_me_horizon_sigil", item: { name: t("Pendentif Sempiternal", "Sempiternal Pendant") },
    source: "DLC/BringMeTheHorizon/data/expandedUniverses.js#bmth_avatar",
    sourceRefs: ["DLC/BringMeTheHorizon/data/expandedUniverses.js#bmth_avatar", "DLC/BringMeTheHorizon/data/loreItemOverrides.js#Pendentif Sempiternal", "src/game/mosaicPlaceProfiles.js#Bring Me the Horizon"],
    contentFile: "DLC/BringMeTheHorizon/data/mosaicCharacterMissions.js",
    title: t("Poumon de métal", "Metal lung"),
    premise: t("Une salle respire à contretemps.", "A ward breathes offbeat."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Ventilateur d’extraction ».", "Help me understand what is happening near Extractor fan."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Ventilateur d’extraction ».", "The display case holds a clue. Look for Extractor fan as well."),
    clue: t("Le pendentif vibre par cycles.", "The pendant vibrates in cycles."),
    site: field("repair", point(1300, 380, "Ventilateur clinique", "Clinical fan"),
      t("Réparer « Ventilateur clinique » au repère « Ventilateur d’extraction ».", "Repair the clinical fan at Extractor fan."),
      t("« Ventilateur clinique » · Le mécanisme repart.", "Clinical fan · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Poumon de métal » ?", "Which lead should you follow for “Metal lung”?"),
    paths: [
      route("ecg", t("Caler le moniteur", "Sync the monitor"),
        t("Itinéraire retenu. Rejoins « Charpente métallique », puis « Accumulateurs » et termine au repère « Écran clinique ».", "Route chosen. Go to Steel frame, then Power cells and finish at Clinical display."),
        t("Le pouls se stabilise.", "The pulse settles."),
        point(470, 1020, "Charpente métallique", "Steel frame"),
        point(490, 550, "Accumulateurs", "Power cells"),
        point(820, 550, "Écran clinique", "Clinical display")),
      route("coil", t("Délester la bobine", "Unload the coil"),
        t("Itinéraire retenu. Rejoins « Girophares », puis « Conduites verticales » et termine au repère « Bobine sous tension ».", "Route chosen. Go to Warning lights, then Upright pipes and finish at Powered coil."),
        t("L’air circule librement.", "Air circulates freely."),
        point(1460, 790, "Girophares", "Warning lights"),
        point(1510, 305, "Conduites verticales", "Upright pipes"),
        point(1150, 1030, "Bobine sous tension", "Powered coil"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Ventilateur d’extraction » reste fragile.", "The mechanism at Extractor fan is still fragile.")]
  });
}
