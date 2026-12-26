export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "missing-indigo", universe: "Nyan Cat", lead: "exhibit", recall: [1, 2],
    heroId: "nyan_cat_classic", name: "Nyan Cat",
    itemId: "nyan_cat_rainbow_booster", item: { name: t("Propulseur arc-en-ciel", "Rainbow booster") },
    source: "DLC/NyanCat/data/expandedUniverses.js#Nyan Cat",
    sourceRefs: ["DLC/NyanCat/data/expandedUniverses.js#Nyan Cat", "src/game/heroes.js#nyan_cat_rainbow_booster", "src/game/mosaicPlaceProfiles.js#Nyan Cat"],
    contentFile: "DLC/NyanCat/data/mosaicCharacterMissions.js",
    title: t("Entre bleu et violet", "Between blue and violet"),
    premise: t("La traîne de pixels perd une couleur à chaque boucle.", "The pixel trail loses a colour each lap."),
    request: t("Guide le prisme jusqu’à la trace indigo.", "Guide the prism back to the indigo trail."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Triade de gemmes ».", "The display case holds a clue. Look for Gem trio as well."),
    clue: t("Le propulseur émet six reflets et une ombre.", "The booster casts six reflections and one shadow."),
    site: field("recover", point(410, 545, "Prisme indigo", "Indigo prism"),
      t("Récupérer « Prisme indigo » au repère « Triade de gemmes ».", "Collect the indigo prism at Gem trio."),
      t("L’ombre devient un petit triangle indigo.", "The shadow becomes a little indigo triangle."), "reflector"),
    question: t("Quelle piste suivre pour « Entre bleu et violet » ?", "Which lead should you follow for “Between blue and violet”?"),
    paths: [
      route("prism", t("Refermer la traîne colorée", "Rejoin the rainbow trail"),
        t("Itinéraire retenu. Rejoins « Lune rayée », puis « Nuage de pixels » et termine au repère « Traîne arc-en-ciel ».", "Route chosen. Go to Striped moon, then Pixel cloud and finish at Rainbow trail."),
        t("Les sept bandes filent en parallèle.", "Seven stripes race along side by side."),
        point(1150, 1030, "Lune rayée", "Striped moon"),
        point(1480, 550, "Nuage de pixels", "Pixel cloud"),
        point(820, 550, "Traîne arc-en-ciel", "Rainbow trail")),
      route("comet", t("Éclairer les marches de la comète", "Light the comet steps"),
        t("Itinéraire retenu. Rejoins « Capsule de la nébuleuse », puis « Observatoire orbital » et termine au repère « Comète à marches ».", "Route chosen. Go to Nebula capsule, then Orbital observatory and finish at Staircase comet."),
        t("Chaque marche a retrouvé sa teinte.", "Every step has its own shade again."),
        point(1510, 305, "Capsule de la nébuleuse", "Nebula capsule"),
        point(1300, 380, "Observatoire orbital", "Orbital observatory"),
        point(1450, 790, "Comète à marches", "Staircase comet"))
    ],
    refused: [t("Masquer la bande manquante", "Hide the missing stripe"),
      t("Il faut retrouver les sept couleurs pour suivre la piste.", "We need all seven colours to follow the trail.")]
  });
}
