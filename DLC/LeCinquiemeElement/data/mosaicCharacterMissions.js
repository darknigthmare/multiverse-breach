export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-le-cinquieme-element", universe: "Le Cinquième Element", lead: "field", recall: [2, 3],
    heroId: "korben", name: "Korben Dallas",
    itemId: "element_stones", item: { name: t("Pierres des Éléments", "Four Element Stones") },
    source: "DLC/LeCinquiemeElement/data/heroes.js#korben",
    sourceRefs: ["DLC/LeCinquiemeElement/data/heroes.js#korben", "DLC/LeCinquiemeElement/data/heroes.js#element_stones", "src/game/mosaicPlaceProfiles.js#Le Cinquième Element"],
    contentFile: "DLC/LeCinquiemeElement/data/mosaicCharacterMissions.js",
    title: t("Verre élémentaire", "Elemental glass"),
    premise: t("Une pierre reste froide.", "One stone stays cold."),
    request: t("Vérifie la piste « Prisme de feu » et reviens me raconter ce que tu as vu.", "Check the “Fire prism” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Hublot en feu ». Il faudra comparer ton constat avec la vitrine.", "Start at Burning porthole. Check your findings against the exhibit."),
    clue: t("La flamme cherche un accord.", "Fire seeks a chord."),
    site: field("recover", point(1120, 550, "Prisme de feu", "Fire prism"),
      t("Récupérer « Prisme de feu » au repère « Hublot en feu ».", "Collect the fire prism at Burning porthole."),
      t("« Prisme de feu » · Objet en main. Transporte-le jusqu’au dernier repère.", "Fire prism · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Verre élémentaire » ?", "Which lead should you follow for “Elemental glass”?"),
    paths: [
      route("piano", t("Tester le piano", "Try the piano"),
        t("Itinéraire retenu. Rejoins « Bar de la salle », puis « Scène du grand salon » et termine au repère « Piano laqué aubergine ».", "Route chosen. Go to Hall bar, then Grand salon stage and finish at Purple piano."),
        t("La pierre frémit.", "The stone quivers."),
        point(1480, 550, "Bar de la salle", "Hall bar"),
        point(820, 550, "Scène du grand salon", "Grand salon stage"),
        point(490, 550, "Piano laqué aubergine", "Purple piano")),
      route("harp", t("Pincer la harpe", "Pluck the harp"),
        t("Itinéraire retenu. Rejoins « Petit clavier du pont inférieur », puis « Coupe de parade sur piédouche carmin » et termine au repère « Harpe triangulaire d’or ».", "Route chosen. Go to Lower keyboard, then Crimson trophy and finish at Golden harp."),
        t("Korben voit quatre rayons.", "Korben sees four beams."),
        point(1150, 1030, "Petit clavier du pont inférieur", "Lower keyboard"),
        point(720, 750, "Coupe de parade sur piédouche carmin", "Crimson trophy"),
        point(550, 1000, "Harpe triangulaire d’or", "Golden harp"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Prisme de feu » doit arriver à destination.", "The fire prism must reach its destination.")]
  });
}
