export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-charmed", universe: "Charmed", lead: "commission", recall: [3, 1],
    heroId: "prue_halliwell", name: "Prue Halliwell",
    itemId: "charmed_bos_page", item: { name: t("Page du Livre des Ombres", "Book of Shadows page") },
    source: "DLC/Charmed/data/expandedUniverses.js#prue_halliwell",
    sourceRefs: ["DLC/Charmed/data/expandedUniverses.js#prue_halliwell", "DLC/Charmed/data/expandedUniverses.js#charmed_bos_page", "src/game/mosaicPlaceProfiles.js#Charmed"],
    contentFile: "DLC/Charmed/data/mosaicCharacterMissions.js",
    title: t("Troisième reflet", "Third reflection"),
    premise: t("Mon reflet tourne le dos.", "My reflection turns away."),
    request: t("Retrouve son regard.", "Catch its eye."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Psyché du grenier ».", "Use the exhibit to pick a lead first. Then head for Dressing mirror."),
    clue: t("Un vers se lit à rebours.", "One line reads backwards."),
    site: field("recover", point(1300, 380, "Prisme d’argent", "Silver prism"),
      t("Récupérer « Prisme d’argent » au repère « Psyché du grenier ».", "Collect the silver prism at Dressing mirror."),
      t("Le reflet cache une larme.", "The reflection hides a tear."), "reflector"),
    question: t("Quelle piste suivre pour « Troisième reflet » ?", "Which lead should you follow for “Third reflection”?"),
    paths: [
      route("grimoire", t("Inverser le vers", "Reverse the line"),
        t("Itinéraire retenu. Rejoins « Paravent du grenier », puis « Flacons du grenier » et termine au repère « Pupitre du grenier ».", "Route chosen. Go to Attic screen, then Attic bottles and finish at Attic lectern."),
        t("Le reflet se retourne.", "The reflection turns back."),
        point(1460, 790, "Paravent du grenier", "Attic screen"),
        point(490, 580, "Flacons du grenier", "Attic bottles"),
        point(820, 550, "Pupitre du grenier", "Attic lectern")),
      route("chest", t("Recueillir la larme", "Catch the tear"),
        t("Itinéraire retenu. Rejoins « Vitrail du grenier », puis « Herbier suspendu » et termine au repère « Coffre à la chandelle ».", "Route chosen. Go to Stained glass, then Hanging herbs and finish at Candle chest."),
        t("Le chagrin quitte la glace.", "Grief leaves the mirror."),
        point(1120, 550, "Vitrail du grenier", "Stained glass"),
        point(550, 1000, "Herbier suspendu", "Hanging herbs"),
        point(1150, 1030, "Coffre à la chandelle", "Candle chest"))
    ],
    refused: [t("Casser la glace", "Break the mirror"),
      t("Sept ans de malheur.", "Seven years of bad luck.")]
  });
}
