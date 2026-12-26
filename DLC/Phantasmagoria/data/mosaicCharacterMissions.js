export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-phantasmagoria", universe: "Phantasmagoria", lead: "field", recall: [2, 3],
    heroId: "phantasmagoria_adrienne_delaney_illustree", name: "Adrienne Delaney",
    itemId: "phantasmagoria_protective_talisman", item: { name: t("Talisman protecteur", "Protective Talisman") },
    source: "DLC/Phantasmagoria/data/canonRosterWavePartJ.js#Adrienne Delaney - illustree",
    sourceRefs: ["DLC/Phantasmagoria/data/canonRosterWavePartJ.js#Adrienne Delaney - illustree", "DLC/Phantasmagoria/data/canonRosterWavePartJ.js#Protective Talisman", "src/game/mosaicPlaceProfiles.js#Phantasmagoria"],
    contentFile: "DLC/Phantasmagoria/data/mosaicCharacterMissions.js",
    title: t("Portrait voilé", "Veiled portrait"),
    premise: t("Le miroir montre une chambre inconnue.", "The mirror shows an unknown room."),
    request: t("Vérifie la piste « Mèche votive » et reviens me raconter ce que tu as vu.", "Check the “Votive wick” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Miroir voilé ». Il faudra comparer ton constat avec la vitrine.", "Start at Veiled mirror. Check your findings against the exhibit."),
    clue: t("Le talisman chauffe.", "The charm warms."),
    site: field("recover", point(510, 550, "Mèche votive", "Votive wick"),
      t("Récupérer « Mèche votive » au repère « Miroir voilé ».", "Collect the votive wick at Veiled mirror."),
      t("« Mèche votive » · Objet en main. Transporte-le jusqu’au dernier repère.", "Votive wick · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Portrait voilé » ?", "Which lead should you follow for “Veiled portrait”?"),
    paths: [
      route("plan", t("Comparer le plan", "Compare plans"),
        t("Itinéraire retenu. Rejoins « Fauteuil du salon sud », puis « Bibliothèque du manoir » et termine au repère « Plan du manoir ».", "Route chosen. Go to Parlor chair, then Manor bookcase and finish at Manor floor plan."),
        t("Un mur manque.", "A wall is missing."),
        point(700, 790, "Fauteuil du salon sud", "Parlor chair"),
        point(1120, 550, "Bibliothèque du manoir", "Manor bookcase"),
        point(1150, 1030, "Plan du manoir", "Manor floor plan")),
      route("chapel", t("Bénir le miroir", "Bless the mirror"),
        t("Itinéraire retenu. Rejoins « Bibliothèque basse », puis « Cheminée de la bibliothèque » et termine au repère « Chapelle ».", "Route chosen. Go to Low bookshelf, then Library fireplace and finish at Chapel."),
        t("Adrienne retrouve son reflet.", "Adrienne finds her reflection."),
        point(505, 285, "Bibliothèque basse", "Low bookshelf"),
        point(765, 325, "Cheminée de la bibliothèque", "Library fireplace"),
        point(1510, 305, "Chapelle", "Chapel"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Mèche votive » doit arriver à destination.", "The votive wick must reach its destination.")]
  });
}
