export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-house-of-the-dead", universe: "House of the Dead", lead: "field", recall: [2, 3],
    heroId: "thomas_rogan_hotd", name: "Thomas Rogan",
    itemId: "house_of_the_dead_sigil", item: { name: t("AMS EATER Custom", "AMS EATER Custom") },
    source: "DLC/HouseOfTheDead/data/expandedUniverses.js#thomas_rogan_hotd",
    sourceRefs: ["DLC/HouseOfTheDead/data/expandedUniverses.js#thomas_rogan_hotd", "DLC/HouseOfTheDead/data/loreItemOverrides.js#AMS EATER Custom", "src/game/mosaicPlaceProfiles.js#House of the Dead"],
    contentFile: "DLC/HouseOfTheDead/data/mosaicCharacterMissions.js",
    title: t("Tombe ouverte", "Open grave"),
    premise: t("Une tombe appelle Rogan.", "A grave calls Rogan."),
    request: t("Vérifie la piste « Lampe AMS » et reviens me raconter ce que tu as vu.", "Check the “AMS lamp” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Sépultures du caveau ». Il faudra comparer ton constat avec la vitrine.", "Start at Crypt tombs. Check your findings against the exhibit."),
    clue: t("La culasse porte de la terre.", "Dirt coats the slide."),
    site: field("recover", point(1460, 550, "Lampe AMS", "AMS lamp"),
      t("Récupérer « Lampe AMS » au repère « Sépultures du caveau ».", "Collect the ams lamp at Crypt tombs."),
      t("« Lampe AMS » · Objet en main. Transporte-le jusqu’au dernier repère.", "AMS lamp · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Tombe ouverte » ?", "Which lead should you follow for “Open grave”?"),
    paths: [
      route("chapel", t("Bénir le seuil", "Bless the threshold"),
        t("Itinéraire retenu. Rejoins « Croix du retour », puis « Palissade de la serre » et termine au repère « Chapelle du manoir ».", "Route chosen. Go to Grave crosses on the way back, then Greenhouse fence and finish at Manor chapel."),
        t("La voix se tait.", "Voices stop."),
        point(1480, 790, "Croix du retour", "Grave crosses on the way back"),
        point(470, 1020, "Palissade de la serre", "Greenhouse fence"),
        point(490, 550, "Chapelle du manoir", "Manor chapel")),
      route("coach", t("Allumer les phares", "Light the headlights"),
        t("Itinéraire retenu. Rejoins « Manoir Curien », puis « Monuments de la galerie » et termine au repère « Voiture du perron ».", "Route chosen. Go to Curien mansion, then Gallery monuments and finish at Porch car."),
        t("Un survivant apparaît.", "A survivor appears."),
        point(820, 550, "Manoir Curien", "Curien mansion"),
        point(505, 285, "Monuments de la galerie", "Gallery monuments"),
        point(980, 790, "Voiture du perron", "Porch car"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Lampe AMS » doit arriver à destination.", "The ams lamp must reach its destination.")]
  });
}
