export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-tommy-heavenly6", universe: "Tommy Heavenly6", lead: "commission", recall: [3, 1],
    heroId: "tommy_heavenly_avatar", name: "Tommy Heavenly6",
    itemId: "tommy_heavenly_sigil", item: { name: t("Haut-de-forme gothique", "Gothic Top Hat") },
    source: "DLC/TommyHeavenly6/data/expandedUniverses.js#tommy_heavenly_avatar",
    sourceRefs: ["DLC/TommyHeavenly6/data/expandedUniverses.js#tommy_heavenly_avatar", "DLC/TommyHeavenly6/data/loreItemOverrides.js#Haut-de-forme gothique", "src/game/mosaicPlaceProfiles.js#Tommy Heavenly6"],
    contentFile: "DLC/TommyHeavenly6/data/mosaicCharacterMissions.js",
    title: t("Chapelle violette", "Violet chapel"),
    premise: t("La rosace perd un rayon.", "The rose window loses a ray."),
    request: t("On hésite entre « Oratoire du parvis » et « Coffret des rubans ». Retrouve la bonne piste.", "We have two leads, Churchyard oratory and Ribbon case. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Rosace de la chapelle ».", "Use the exhibit to pick a lead first. Then head for Chapel rose window."),
    clue: t("Le feutre scintille.", "Felt glitters."),
    site: field("recover", point(820, 550, "Bougie mauve", "Purple candle"),
      t("Récupérer « Bougie mauve » au repère « Rosace de la chapelle ».", "Collect the purple candle at Chapel rose window."),
      t("« Bougie mauve » · Objet en main. Transporte-le jusqu’au dernier repère.", "Purple candle · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Chapelle violette » ?", "Which lead should you follow for “Violet chapel”?"),
    paths: [
      route("chapel", t("Illuminer l’oratoire", "Light the oratory"),
        t("Itinéraire retenu. Rejoins « Grille de la nef », puis « Flèche du cloître » et termine au repère « Oratoire du parvis ».", "Route chosen. Go to Nave grille, then Cloister spire and finish at Churchyard oratory."),
        t("Une ombre danse.", "A shadow dances."),
        point(505, 285, "Grille de la nef", "Nave grille"),
        point(1480, 550, "Flèche du cloître", "Cloister spire"),
        point(1120, 550, "Oratoire du parvis", "Churchyard oratory")),
      route("case", t("Colorer les rubans", "Tint the ribbons"),
        t("Itinéraire retenu. Rejoins « Bouquets de la nef », puis « Ampli des vitraux » et termine au repère « Coffret des rubans ».", "Route chosen. Go to Nave bouquets, then Choir amplifier and finish at Ribbon case."),
        t("Le cercle se referme.", "The circle closes."),
        point(550, 1000, "Bouquets de la nef", "Nave bouquets"),
        point(1150, 1030, "Ampli des vitraux", "Choir amplifier"),
        point(1420, 790, "Coffret des rubans", "Ribbon case"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Bougie mauve » doit arriver à destination.", "The purple candle must reach its destination.")]
  });
}
