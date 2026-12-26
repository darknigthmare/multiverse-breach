export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-splatterhouse", universe: "Splatterhouse", lead: "exhibit", recall: [1, 2],
    heroId: "rick_splatterhouse", name: "Rick Taylor",
    itemId: "splatterhouse_sigil", item: { name: t("Masque de terreur", "Terror Mask") },
    source: "DLC/Splatterhouse/data/expandedUniverses.js#rick_splatterhouse",
    sourceRefs: ["DLC/Splatterhouse/data/expandedUniverses.js#rick_splatterhouse", "DLC/Splatterhouse/data/loreWorldBossOverrides.js#Terror Mask", "src/game/mosaicPlaceProfiles.js#Splatterhouse"],
    contentFile: "DLC/Splatterhouse/data/mosaicCharacterMissions.js",
    title: t("Maison bicolore", "Two-tone house"),
    premise: t("Le masque change de couleur.", "The mask changes colour."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Chandelier haut ».", "Help me understand what is happening near High candlestick."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Chandelier haut ».", "The display case holds a clue. Look for High candlestick as well."),
    clue: t("Le vitrail respire.", "The window breathes."),
    site: field("recover", point(410, 545, "Bougie noire", "Black candle"),
      t("Récupérer « Bougie noire » au repère « Chandelier haut ».", "Collect the black candle at High candlestick."),
      t("« Bougie noire » · Objet en main. Transporte-le jusqu’au dernier repère.", "Black candle · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Maison bicolore » ?", "Which lead should you follow for “Two-tone house”?"),
    paths: [
      route("window", t("Traverser le rouge", "Cross the red light"),
        t("Itinéraire retenu. Rejoins « Candélabre occidental », puis « Orgue du manoir West » et termine au repère « Vitrail rouge ».", "Route chosen. Go to West candelabra, then West Mansion organ and finish at Red window."),
        t("Rick sent la colère.", "Rick feels rage."),
        point(550, 1000, "Candélabre occidental", "West candelabra"),
        point(990, 335, "Orgue du manoir West", "West Mansion organ"),
        point(610, 570, "Vitrail rouge", "Red window")),
      route("glass", t("Choisir le froid", "Choose the cold light"),
        t("Itinéraire retenu. Rejoins « Candélabre oriental », puis « Puits de la crypte » et termine au repère « Vitrail froid ».", "Route chosen. Go to East candelabra, then Crypt well and finish at Cold window."),
        t("Le masque se calme.", "The mask calms."),
        point(1150, 1030, "Candélabre oriental", "East candelabra"),
        point(1420, 790, "Puits de la crypte", "Crypt well"),
        point(1300, 380, "Vitrail froid", "Cold window"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Bougie noire » doit arriver à destination.", "The black candle must reach its destination.")]
  });
}
