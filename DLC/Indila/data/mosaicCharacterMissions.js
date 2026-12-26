export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-indila", universe: "Indila", lead: "field", recall: [2, 3],
    heroId: "indila_avatar", name: "Indila Avatar",
    itemId: "indila_sigil", item: { name: t("Parapluie blanc", "White Umbrella") },
    source: "DLC/Indila/data/expandedUniverses.js#indila_avatar",
    sourceRefs: ["DLC/Indila/data/expandedUniverses.js#indila_avatar", "DLC/Indila/data/loreItemOverrides.js#Parapluie blanc", "src/game/mosaicPlaceProfiles.js#Indila"],
    contentFile: "DLC/Indila/data/mosaicCharacterMissions.js",
    title: t("Ville blanche", "White city"),
    premise: t("Paris blanchit sous l’averse.", "Paris whitens in rain."),
    request: t("Vérifie la piste « Verre dépoli » et reviens me raconter ce que tu as vu.", "Check the “Frosted glass” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Réverbère du boulevard ». Il faudra comparer ton constat avec la vitrine.", "Start at Boulevard streetlight. Check your findings against the exhibit."),
    clue: t("Une manchette se dissout.", "A headline dissolves."),
    site: field("recover", point(1300, 380, "Verre dépoli", "Frosted glass"),
      t("Récupérer « Verre dépoli » au repère « Réverbère du boulevard ».", "Collect the frosted glass at Boulevard streetlight."),
      t("« Verre dépoli » · Objet en main. Transporte-le jusqu’au dernier repère.", "Frosted glass · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Ville blanche » ?", "Which lead should you follow for “White city”?"),
    paths: [
      route("kiosk", t("Sécher les journaux", "Dry the papers"),
        t("Itinéraire retenu. Rejoins « Immeuble des balcons », puis « Immeuble du carrefour » et termine au repère « Kiosque des journaux ».", "Route chosen. Go to Building with balconies, then Corner building and finish at Newspaper kiosk."),
        t("Le nom revient.", "The name returns."),
        point(1510, 305, "Immeuble des balcons", "Building with balconies"),
        point(820, 550, "Immeuble du carrefour", "Corner building"),
        point(510, 550, "Kiosque des journaux", "Newspaper kiosk")),
      route("metro", t("Descendre au métro", "Enter the metro"),
        t("Itinéraire retenu. Rejoins « Marronnier du boulevard », puis « Présentoir à journaux » et termine au repère « Bouche de métro ».", "Route chosen. Go to Chestnut tree on the boulevard, then Newspaper rack and finish at Metro entrance."),
        t("L’encre dessine un plan.", "Ink forms a map."),
        point(1480, 550, "Marronnier du boulevard", "Chestnut tree on the boulevard"),
        point(1110, 790, "Présentoir à journaux", "Newspaper rack"),
        point(550, 1000, "Bouche de métro", "Metro entrance"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Verre dépoli » doit arriver à destination.", "The frosted glass must reach its destination.")]
  });
}
