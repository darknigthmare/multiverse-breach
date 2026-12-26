export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-haydee-safe-adaptation", universe: "Haydee — Safe Adaptation", lead: "commission", recall: [3, 1],
    heroId: "haydee_safe_green_loadout", name: "Haydee",
    itemId: "haydee_safe_green_keycard", item: { name: t("Carte verte", "Green Keycard") },
    source: "DLC/HaydeeSafeAdaptation/data/canonRosterWavePartI.js#Haydee — Green-Zone Loadout",
    sourceRefs: ["DLC/HaydeeSafeAdaptation/data/canonRosterWavePartI.js#Haydee — Green-Zone Loadout", "DLC/HaydeeSafeAdaptation/data/canonRosterWavePartI.js#Green Keycard", "src/game/mosaicPlaceProfiles.js#Haydee — Safe Adaptation"],
    contentFile: "DLC/HaydeeSafeAdaptation/data/mosaicCharacterMissions.js",
    title: t("Accès vert", "Green access"),
    premise: t("L’élévateur ignore le vert.", "The lift ignores green."),
    request: t("On hésite entre « Échelle du toit » et « Écran clinique ». Retrouve la bonne piste.", "We have two leads, Roof ladder and Clinical display. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Élévateur industriel ».", "Use the exhibit to pick a lead first. Then head for Industrial lift."),
    clue: t("Le badge clignote.", "The badge blinks."),
    site: field("repair", point(765, 325, "Bouton d’étage", "Floor button"),
      t("Réparer « Bouton d’étage » au repère « Élévateur industriel ».", "Repair the floor button at Industrial lift."),
      t("« Bouton d’étage » · Le mécanisme repart.", "Floor button · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Accès vert » ?", "Which lead should you follow for “Green access”?"),
    paths: [
      route("ladder", t("Sortir par le toit", "Leave by the roof"),
        t("Itinéraire retenu. Rejoins « Charpente métallique », puis « Grille de soufflage » et termine au repère « Échelle du toit ».", "Route chosen. Go to Steel frame, then Air vent and finish at Roof ladder."),
        t("Haydee respire.", "Haydee gets air."),
        point(1510, 305, "Charpente métallique", "Steel frame"),
        point(1300, 380, "Grille de soufflage", "Air vent"),
        point(700, 790, "Échelle du toit", "Roof ladder")),
      route("ecg", t("Relire le badge", "Rescan the card"),
        t("Itinéraire retenu. Rejoins « Ventilateur d’extraction », puis « Bobine sous tension » et termine au repère « Écran clinique ».", "Route chosen. Go to Extractor fan, then Powered coil and finish at Clinical display."),
        t("Accès rétabli.", "Access restored."),
        point(505, 285, "Ventilateur d’extraction", "Extractor fan"),
        point(470, 1020, "Bobine sous tension", "Powered coil"),
        point(1150, 1030, "Écran clinique", "Clinical display"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Élévateur industriel » reste fragile.", "The mechanism at Industrial lift is still fragile.")]
  });
}
