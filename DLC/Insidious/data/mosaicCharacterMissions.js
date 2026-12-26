export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-insidious", universe: "Insidious", lead: "commission", recall: [3, 1],
    heroId: "josh_lambert", name: "Josh Lambert",
    itemId: "insidious_gas_lantern", item: { name: t("Lanterne à gaz du Lointain", "Further Gas Lantern") },
    source: "DLC/Insidious/data/expandedUniverses.js#josh_lambert",
    sourceRefs: ["DLC/Insidious/data/expandedUniverses.js#josh_lambert", "DLC/Insidious/data/expandedUniverses.js#Lanterne a gaz du Lointain", "src/game/mosaicPlaceProfiles.js#Insidious"],
    contentFile: "DLC/Insidious/data/mosaicCharacterMissions.js",
    title: t("Fauteuil vide", "Empty chair"),
    premise: t("Une ombre berce le vide.", "A shadow rocks nothing."),
    request: t("On hésite entre « Petit lit de l’ombre » et « Seuil des Lambert ». Retrouve la bonne piste.", "We have two leads, Crib in the shadows and Lambert family doorway. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Lanterne du fauteuil ».", "Use the exhibit to pick a lead first. Then head for Armchair lantern."),
    clue: t("La lanterne vacille.", "The lantern flickers."),
    site: field("recover", point(470, 1020, "Flamme bleue", "Blue flame"),
      t("Récupérer « Flamme bleue » au repère « Lanterne du fauteuil ».", "Collect the blue flame at Armchair lantern."),
      t("« Flamme bleue » · Objet en main. Transporte-le jusqu’au dernier repère.", "Blue flame · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Fauteuil vide » ?", "Which lead should you follow for “Empty chair”?"),
    paths: [
      route("crib-east", t("Veiller au chevet", "Keep a vigil"),
        t("Itinéraire retenu. Rejoins « Veilleuse des combles », puis « Piano abandonné » et termine au repère « Petit lit de l’ombre ».", "Route chosen. Go to Attic nightlight, then Abandoned piano and finish at Crib in the shadows."),
        t("L’enfant soupire.", "The child sighs."),
        point(1150, 1030, "Veilleuse des combles", "Attic nightlight"),
        point(1300, 380, "Piano abandonné", "Abandoned piano"),
        point(1480, 790, "Petit lit de l’ombre", "Crib in the shadows")),
      route("threshold", t("Éclairer le retour", "Light the way home"),
        t("Itinéraire retenu. Rejoins « Pendule de la famille », puis « Lueur de la chambre » et termine au repère « Seuil des Lambert ».", "Route chosen. Go to Family clock, then Bedroom glow and finish at Lambert family doorway."),
        t("Josh retrouve le seuil.", "Josh finds home."),
        point(505, 285, "Pendule de la famille", "Family clock"),
        point(510, 760, "Lueur de la chambre", "Bedroom glow"),
        point(820, 550, "Seuil des Lambert", "Lambert family doorway"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Flamme bleue » doit arriver à destination.", "The blue flame must reach its destination.")]
  });
}
