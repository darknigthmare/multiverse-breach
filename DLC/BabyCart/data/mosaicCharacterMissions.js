export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-baby-cart", universe: "Baby Cart", lead: "commission", recall: [3, 1],
    heroId: "ogami_itto", name: "Ogami Itto",
    itemId: "baby_cart_sigil", item: { name: t("Chariot de Daigoro", "Daigoro's Cart") },
    source: "DLC/BabyCart/data/expandedUniverses.js#ogami_itto",
    sourceRefs: ["DLC/BabyCart/data/expandedUniverses.js#ogami_itto", "DLC/BabyCart/data/loreItemOverrides.js#Chariot de Daigoro", "src/game/mosaicPlaceProfiles.js#Baby Cart"],
    contentFile: "DLC/BabyCart/data/mosaicCharacterMissions.js",
    title: t("Roue du gué", "Ford wheel"),
    premise: t("Le chariot penche.", "The cart tilts."),
    request: t("On hésite entre « Moulin du gué » et « Auberge de rive ». Retrouve la bonne piste.", "We have two leads, Old mill by the ford and Riverside inn. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Remise des voyageurs ».", "Use the exhibit to pick a lead first. Then head for Travellers’ shed."),
    clue: t("Un rayon manque.", "One spoke is missing."),
    site: field("recover", point(1480, 550, "Essieu de bois", "Wooden axle"),
      t("Récupérer « Essieu de bois » au repère « Remise des voyageurs ».", "Collect the wooden axle at Travellers’ shed."),
      t("« Essieu de bois » · Objet en main. Transporte-le jusqu’au dernier repère.", "Wooden axle · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Roue du gué » ?", "Which lead should you follow for “Ford wheel”?"),
    paths: [
      route("mill", t("Tailler un rayon", "Carve a spoke"),
        t("Itinéraire retenu. Rejoins « Joncs du gué », puis « Écurie du relais » et termine au repère « Moulin du gué ».", "Route chosen. Go to Ford reeds, then Relay stable and finish at Old mill by the ford."),
        t("Le gué devient praticable.", "The ford opens."),
        point(990, 335, "Joncs du gué", "Ford reeds"),
        point(505, 285, "Écurie du relais", "Relay stable"),
        point(820, 550, "Moulin du gué", "Old mill by the ford")),
      route("inn", t("Porter Daigoro", "Carry Daigoro"),
        t("Itinéraire retenu. Rejoins « Borne du col », puis « Rocher des remous » et termine au repère « Auberge de rive ».", "Route chosen. Go to Mountain pass marker, then Eddy rock and finish at Riverside inn."),
        t("L’enfant dort au sec.", "The child sleeps dry."),
        point(1510, 305, "Borne du col", "Mountain pass marker"),
        point(1110, 790, "Rocher des remous", "Eddy rock"),
        point(1300, 380, "Auberge de rive", "Riverside inn"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Essieu de bois » doit arriver à destination.", "The wooden axle must reach its destination.")]
  });
}
