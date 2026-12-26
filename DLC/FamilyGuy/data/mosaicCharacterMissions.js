export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-family-guy", universe: "Family Guy", lead: "commission", recall: [3, 1],
    heroId: "peter_griffin", name: "Peter Griffin",
    itemId: "family_guy_sigil", item: { name: t("Canette de bière Pawtucket", "Pawtucket Beer Can") },
    source: "DLC/FamilyGuy/data/expandedUniverses.js#peter_griffin",
    sourceRefs: ["DLC/FamilyGuy/data/expandedUniverses.js#peter_griffin", "DLC/FamilyGuy/data/loreItemOverrides.js#Canette de biere Pawtucket", "src/game/mosaicPlaceProfiles.js#Family Guy"],
    contentFile: "DLC/FamilyGuy/data/mosaicCharacterMissions.js",
    title: t("Grillade clandestine", "Secret barbecue"),
    premise: t("Le barbecue s’enfuit.", "The grill escapes."),
    request: t("On hésite entre « Pavillon familial jaune paille » et « Bosquet rond de fond de parcelle ». Retrouve la bonne piste.", "We have two leads, Pale yellow family home and Round back grove. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Barbecue boule rouge sur pieds obliques ».", "Use the exhibit to pick a lead first. Then head for Red kettle grill."),
    clue: t("La canette roule.", "The can rolls."),
    site: field("recover", point(1120, 790, "Pied de gril", "Grill leg"),
      t("Récupérer « Pied de gril » au repère « Barbecue boule rouge sur pieds obliques ».", "Collect the grill leg at Red kettle grill."),
      t("« Pied de gril » · Objet en main. Transporte-le jusqu’au dernier repère.", "Grill leg · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Grillade clandestine » ?", "Which lead should you follow for “Secret barbecue”?"),
    paths: [
      route("house", t("Rentrer le gril", "Wheel it home"),
        t("Itinéraire retenu. Rejoins « Buis court serré contre le portillon côté ouest », puis « Façade pêche tournée vers le boulevard » et termine au repère « Pavillon familial jaune paille ».", "Route chosen. Go to West gate hedge, then Peach facade and finish at Pale yellow family home."),
        t("Peter sauve le dîner.", "Peter saves dinner."),
        point(1380, 660, "Buis court serré contre le portillon côté ouest", "West gate hedge"),
        point(1300, 380, "Façade pêche tournée vers le boulevard", "Peach facade"),
        point(765, 325, "Pavillon familial jaune paille", "Pale yellow family home")),
      route("shrub", t("Improviser un pique-nique", "Have a picnic"),
        t("Itinéraire retenu. Rejoins « Haie large côté est du portillon, grosses masses arrondies en deux tons », puis « Grand bouquet de feuillage sur un tronc très court » et termine au repère « Bosquet rond de fond de parcelle ».", "Route chosen. Go to East gate hedge, then Short leafy tree and finish at Round back grove."),
        t("La fumée alerte les voisins.", "Smoke alerts neighbours."),
        point(1480, 550, "Haie large côté est du portillon, grosses masses arrondies en deux tons", "East gate hedge"),
        point(1420, 790, "Grand bouquet de feuillage sur un tronc très court", "Short leafy tree"),
        point(1510, 305, "Bosquet rond de fond de parcelle", "Round back grove"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Pied de gril » doit arriver à destination.", "The grill leg must reach its destination.")]
  });
}
