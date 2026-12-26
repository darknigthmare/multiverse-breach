export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-big-mouth", universe: "Big Mouth", lead: "commission", recall: [3, 1],
    heroId: "maury_hm", name: "Maury the Hormone Monster",
    itemId: "hm_pillow", item: { name: t("Oreiller de monstre hormonal", "Hormone Monster Pillow") },
    source: "DLC/BigMouth/data/expandedUniverses.js#maury_hm",
    sourceRefs: ["DLC/BigMouth/data/expandedUniverses.js#maury_hm", "DLC/BigMouth/data/expandedUniverses.js#hm_pillow", "src/game/mosaicPlaceProfiles.js#Big Mouth"],
    contentFile: "DLC/BigMouth/data/mosaicCharacterMissions.js",
    title: t("Réveil collectif", "Mass awakening"),
    premise: t("Le gymnase ronfle.", "The gym snores."),
    request: t("On hésite entre « Rang de fauteuils » et « Cloche de la cour ». Retrouve la bonne piste.", "We have two leads, Row of seats and Courtyard bell. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Casiers ventilés ».", "Use the exhibit to pick a lead first. Then head for Vented lockers."),
    clue: t("Du duvet déborde.", "Down spills out."),
    site: field("beacon", point(510, 550, "Fanion de sieste", "Nap flag"),
      t("Poser « Fanion de sieste » au repère « Casiers ventilés ».", "Place the nap flag at Vented lockers."),
      t("« Fanion de sieste » · Le signal est visible depuis les deux chemins.", "Nap flag · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Réveil collectif » ?", "Which lead should you follow for “Mass awakening”?"),
    paths: [
      route("seats", t("Organiser la sieste", "Set a nap time"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Panier à filet » et termine au repère « Rang de fauteuils ».", "Route chosen. Go to Seven steps, then Basketball hoop and finish at Row of seats."),
        t("Maury dort assis.", "Maury sleeps upright."),
        point(700, 790, "Escalier à sept marches", "Seven steps"),
        point(1150, 1030, "Panier à filet", "Basketball hoop"),
        point(1460, 790, "Rang de fauteuils", "Row of seats")),
      route("bell", t("Sonner la récré", "Ring for recess"),
        t("Itinéraire retenu. Rejoins « Portes du gymnase », puis « Rayons de manuels » et termine au repère « Cloche de la cour ».", "Route chosen. Go to Gym doors, then Handbook shelves and finish at Courtyard bell."),
        t("Les paniers tremblent.", "Hoops shake."),
        point(765, 325, "Portes du gymnase", "Gym doors"),
        point(1510, 305, "Rayons de manuels", "Handbook shelves"),
        point(1120, 550, "Cloche de la cour", "Courtyard bell"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Casiers ventilés ».", "Witnesses need to see the signal from Vented lockers.")]
  });
}
