export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-despicer", universe: "Despicer", lead: "field", recall: [2, 3],
    heroId: "gordon_despiser", name: "Gordon Hauge",
    itemId: "despiser_coin", item: { name: t("Pièce d’après-vie", "Afterlife Coin") },
    source: "DLC/Despicer/data/expandedUniverses.js#gordon_despiser",
    sourceRefs: ["DLC/Despicer/data/expandedUniverses.js#gordon_despiser", "DLC/Despicer/data/expandedUniverses.js#despiser_coin", "src/game/mosaicPlaceProfiles.js#Despicer"],
    contentFile: "DLC/Despicer/data/mosaicCharacterMissions.js",
    title: t("Monnaie ardente", "Burning coin"),
    premise: t("Le péage refuse les morts.", "The toll rejects ghosts."),
    request: t("Vérifie la piste « Éclat vivant » et reviens me raconter ce que tu as vu.", "Check the “Living shard” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Grappe de cristaux ». Il faudra comparer ton constat avec la vitrine.", "Start at Crystal cluster. Check your findings against the exhibit."),
    clue: t("La pièce fond.", "The coin melts."),
    site: field("recover", point(1480, 550, "Éclat vivant", "Living shard"),
      t("Récupérer « Éclat vivant » au repère « Grappe de cristaux ».", "Collect the living shard at Crystal cluster."),
      t("« Éclat vivant » · Objet en main. Transporte-le jusqu’au dernier repère.", "Living shard · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Monnaie ardente » ?", "Which lead should you follow for “Burning coin”?"),
    paths: [
      route("crossing", t("Payer en cristal", "Pay in crystal"),
        t("Itinéraire retenu. Rejoins « Antenne orientable », puis « Charpente métallique » et termine au repère « Pont de pierre ».", "Route chosen. Go to Tracking dish, then Steel frame and finish at Stone crossing."),
        t("Le pont accepte.", "The bridge accepts."),
        point(1150, 1030, "Antenne orientable", "Tracking dish"),
        point(700, 790, "Charpente métallique", "Steel frame"),
        point(490, 550, "Pont de pierre", "Stone crossing")),
      route("coil", t("Refrapper la pièce", "Mint a new coin"),
        t("Itinéraire retenu. Rejoins « Bac à voiles », puis « Cône de lave » et termine au repère « Bobine sous tension ».", "Route chosen. Go to Sailing ferry, then Lava cone and finish at Powered coil."),
        t("Un visage sourit.", "A face smiles."),
        point(1300, 380, "Bac à voiles", "Sailing ferry"),
        point(820, 550, "Cône de lave", "Lava cone"),
        point(470, 1020, "Bobine sous tension", "Powered coil"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Éclat vivant » doit arriver à destination.", "The living shard must reach its destination.")]
  });
}
