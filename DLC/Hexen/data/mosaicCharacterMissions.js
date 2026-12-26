export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-hexen", universe: "Hexen", lead: "commission", recall: [3, 1],
    heroId: "hexen_baratus", name: "Baratus",
    itemId: "hexen_quietus", item: { name: t("Quietus", "Quietus") },
    source: "DLC/Hexen/data/signatureSourceWave2.js#hexen_baratus",
    sourceRefs: ["DLC/Hexen/data/signatureSourceWave2.js#hexen_baratus", "DLC/Hexen/data/signatureSourceWave2.js#Quietus", "src/game/mosaicPlaceProfiles.js#Hexen"],
    contentFile: "DLC/Hexen/data/mosaicCharacterMissions.js",
    title: t("Portail trouble", "Clouded portal"),
    premise: t("La nuit masque les portes.", "Night veils gates."),
    request: t("On hésite entre « Seuil lunaire » et « Portail stellaire ». Retrouve la bonne piste.", "We have two leads, Moon threshold and Star portal. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Veilleuse ».", "Use the exhibit to pick a lead first. Then head for Vigil lamp."),
    clue: t("Quietus reflète un astre.", "Quietus reflects a star."),
    site: field("recover", point(1380, 660, "Lentille sacrée", "Sacred lens"),
      t("Récupérer « Lentille sacrée » au repère « Veilleuse ».", "Collect the sacred lens at Vigil lamp."),
      t("« Lentille sacrée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sacred lens · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Portail trouble » ?", "Which lead should you follow for “Clouded portal”?"),
    paths: [
      route("moon", t("Capter la lune", "Catch moonlight"),
        t("Itinéraire retenu. Rejoins « Vasque rituelle », puis « Seuil épineux » et termine au repère « Seuil lunaire ».", "Route chosen. Go to Ritual basin, then Thorn threshold and finish at Moon threshold."),
        t("Le seuil blanchit.", "The gate whitens."),
        point(1480, 550, "Vasque rituelle", "Ritual basin"),
        point(1150, 1030, "Seuil épineux", "Thorn threshold"),
        point(505, 285, "Seuil lunaire", "Moon threshold")),
      route("star", t("Viser les étoiles", "Trace the stars"),
        t("Itinéraire retenu. Rejoins « Puits des reflets », puis « Autel aux cierges » et termine au repère « Portail stellaire ».", "Route chosen. Go to Mirror well, then Candle altar and finish at Star portal."),
        t("Le portail s’aligne.", "The portal aligns."),
        point(1460, 790, "Puits des reflets", "Mirror well"),
        point(550, 1000, "Autel aux cierges", "Candle altar"),
        point(820, 550, "Portail stellaire", "Star portal"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lentille sacrée » doit arriver à destination.", "The sacred lens must reach its destination.")]
  });
}
