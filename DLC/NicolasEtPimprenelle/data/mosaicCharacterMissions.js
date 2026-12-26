export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "cloud-hour", universe: "Nicolas et Pimprenelle", lead: "field", recall: [2, 3],
    heroId: "nicolas_pimprenelle_nicolas", name: "Nicolas",
    itemId: "nicolas_pimprenelle_nounours_cloud", item: { name: t("Charme du nuage de Nounours", "Nounours’s cloud charm") },
    source: "DLC/NicolasEtPimprenelle/data/expandedUniverses.js#Nicolas et Pimprenelle",
    sourceRefs: ["DLC/NicolasEtPimprenelle/data/expandedUniverses.js#Nicolas et Pimprenelle", "src/game/heroes.js#nicolas_pimprenelle_nounours_cloud", "src/game/mosaicPlaceProfiles.js#Nicolas et Pimprenelle"],
    contentFile: "DLC/NicolasEtPimprenelle/data/mosaicCharacterMissions.js",
    title: t("Les minutes dorées", "Golden minutes"),
    premise: t("La cloche sonne et le nuage passe tout droit.", "The bell rings and the cloud sails past."),
    request: t("Raccroche la cloche. J’ai peur que Nounours ne nous entende plus.", "Hang up the bell. I’m afraid Nounours can’t hear us anymore."),
    dialogue: t("Commence par le repère « Cloche du soir ». Il faudra comparer ton constat avec la vitrine.", "Start at Evening bell. Check your findings against the exhibit."),
    clue: t("Un peu de poudre dorée dessine une aiguille sur le charme.", "A tiny line of gold dust marks the charm like a clock hand."),
    site: field("repair", point(1510, 305, "Cloche du soir", "Evening bell"),
      t("Réparer « Cloche du soir » au repère « Cloche du soir ».", "Repair the evening bell at Evening bell."),
      t("Le fil tendu, la cloche tinte de nouveau.", "With the thread taut the bell chimes again.")),
    question: t("Quelle piste suivre pour « Les minutes dorées » ?", "Which lead should you follow for “Golden minutes”?"),
    paths: [
      route("moon", t("Guetter le croissant au balcon", "Watch the crescent from the balcony"),
        t("Itinéraire retenu. Rejoins « Cubes de jeu », puis « Gramophone à pavillon » et termine au repère « Balcon au croissant ».", "Route chosen. Go to Toy blocks, then Horn gramophone and finish at Crescent balcony."),
        t("Je vois un bonnet dépasser du balcon.", "I can see a cap peeking over the balcony."),
        point(1280, 780, "Cubes de jeu", "Toy blocks"),
        point(700, 790, "Gramophone à pavillon", "Horn gramophone"),
        point(765, 325, "Balcon au croissant", "Crescent balcony")),
      route("cloud", t("Suivre la poussière d’or", "Follow the gold dust"),
        t("Itinéraire retenu. Rejoins « Rangée de sièges », puis « Coussins empilés » et termine au repère « Nuage de poussière d’or ».", "Route chosen. Go to Row of seats, then Stacked cushions and finish at Golden dust cloud."),
        t("Une empreinte toute douce vient de traverser le nuage.", "A soft paw print just crossed the cloud."),
        point(1300, 380, "Rangée de sièges", "Row of seats"),
        point(990, 335, "Coussins empilés", "Stacked cushions"),
        point(510, 550, "Nuage de poussière d’or", "Golden dust cloud"))
    ],
    refused: [t("Rapporter la cloche au lit", "Take the bell to bed"),
      t("Si la cloche rentre, le nuage ne saura pas où s’arrêter.", "If we take the bell inside the cloud won’t know where to stop.")]
  });
}
