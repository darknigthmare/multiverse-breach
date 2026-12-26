export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-heart-of-darkness", universe: "Heart of Darkness", lead: "exhibit", recall: [1, 2],
    heroId: "heart_of_darkness_andy", name: "Andy",
    itemId: "heart_of_darkness_homemade_ship", item: { name: t("Vaisseau artisanal d’Andy", "Andy’s Homemade Ship") },
    source: "DLC/HeartOfDarkness/data/canonRosterWavePartF.js#Andy",
    sourceRefs: ["DLC/HeartOfDarkness/data/canonRosterWavePartF.js#Andy", "DLC/HeartOfDarkness/data/canonRosterWavePartF.js#Vaisseau artisanal d’Andy", "src/game/mosaicPlaceProfiles.js#Heart of Darkness"],
    contentFile: "DLC/HeartOfDarkness/data/mosaicCharacterMissions.js",
    title: t("Éclipse canine", "Canine eclipse"),
    premise: t("Un aboiement vient du ciel.", "Barking comes from above."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Veilleuse ».", "Help me understand what is happening near Nightlight."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Veilleuse ».", "The display case holds a clue. Look for Nightlight as well."),
    clue: t("Des poils sur le siège.", "Fur on the seat."),
    site: field("recover", point(1110, 790, "Veilleuse ailée", "Winged light"),
      t("Récupérer « Veilleuse ailée » au repère « Veilleuse ».", "Collect the winged light at Nightlight."),
      t("« Veilleuse ailée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Winged light · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Éclipse canine » ?", "Which lead should you follow for “Canine eclipse”?"),
    paths: [
      route("sun", t("Éclairer l’éclipse", "Light the eclipse"),
        t("Itinéraire retenu. Rejoins « Galets chauds », puis « Hutte aux plumes » et termine au repère « Balcon de l’éclipse ».", "Route chosen. Go to Sun-warmed pebbles, then Feather hut and finish at Eclipse balcony."),
        t("Une ombre remue la queue.", "A shadow wags."),
        point(470, 1020, "Galets chauds", "Sun-warmed pebbles"),
        point(610, 570, "Hutte aux plumes", "Feather hut"),
        point(990, 335, "Balcon de l’éclipse", "Eclipse balcony")),
      route("lantern", t("Réveiller le veilleur", "Wake the watchman"),
        t("Itinéraire retenu. Rejoins « Plume de roche », puis « Corbeille à fanion » et termine au repère « Maison du veilleur ».", "Route chosen. Go to Stone feather, then Flag basket and finish at Watchman’s house."),
        t("Il indique une piste.", "He points ahead."),
        point(720, 750, "Plume de roche", "Stone feather"),
        point(1510, 305, "Corbeille à fanion", "Flag basket"),
        point(1300, 380, "Maison du veilleur", "Watchman’s house"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Veilleuse ailée » doit arriver à destination.", "The winged light must reach its destination.")]
  });
}
