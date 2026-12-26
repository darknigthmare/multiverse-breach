export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-italian-brainrot", universe: "Italian Brainrot", lead: "field", recall: [2, 3],
    heroId: "italian_brainrot_tralalero_tralala", name: "Tralalero Tralala",
    itemId: "italian_brainrot_generic_blue_trainers", item: { name: t("Baskets bleues génériques", "Generic Blue Trainers") },
    source: "DLC/ItalianBrainrot/data/canonRosterWavePartD.js#Tralalero Tralala",
    sourceRefs: ["DLC/ItalianBrainrot/data/canonRosterWavePartD.js#Tralalero Tralala", "DLC/ItalianBrainrot/data/canonRosterWavePartD.js#Baskets bleues génériques", "src/game/mosaicPlaceProfiles.js#Italian Brainrot"],
    contentFile: "DLC/ItalianBrainrot/data/mosaicCharacterMissions.js",
    title: t("Course montée", "Edited race"),
    premise: t("Les baskets dépassent le film.", "Shoes outrun film."),
    request: t("Vérifie la piste « Bobine bleue » et reviens me raconter ce que tu as vu.", "Check the “Blue reel” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Caméra à bobines ». Il faudra comparer ton constat avec la vitrine.", "Start at Twin-reel camera. Check your findings against the exhibit."),
    clue: t("Trois semelles visibles.", "Three visible soles."),
    site: field("recover", point(470, 1020, "Bobine bleue", "Blue reel"),
      t("Récupérer « Bobine bleue » au repère « Caméra à bobines ».", "Collect the blue reel at Twin-reel camera."),
      t("« Bobine bleue » · Objet en main. Transporte-le jusqu’au dernier repère.", "Blue reel · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Course montée » ?", "Which lead should you follow for “Edited race”?"),
    paths: [
      route("projector", t("Projeter plus vite", "Project faster"),
        t("Itinéraire retenu. Rejoins « Platine double », puis « Arcades de la place » et termine au repère « Écran de projection ».", "Route chosen. Go to Twin decks, then Plaza arches and finish at Projection screen."),
        t("Le requin suit.", "The shark follows."),
        point(820, 550, "Platine double", "Twin decks"),
        point(1300, 380, "Arcades de la place", "Plaza arches"),
        point(1510, 305, "Écran de projection", "Projection screen")),
      route("spool", t("Remonter la course", "Recut the race"),
        t("Itinéraire retenu. Rejoins « Disque sur console », puis « Escalier à sept marches » et termine au repère « Bobines de montage ».", "Route chosen. Go to Console record, then Seven steps and finish at Editing spools."),
        t("Le départ gagne.", "The start wins."),
        point(1150, 1030, "Disque sur console", "Console record"),
        point(700, 790, "Escalier à sept marches", "Seven steps"),
        point(505, 285, "Bobines de montage", "Editing spools"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Bobine bleue » doit arriver à destination.", "The blue reel must reach its destination.")]
  });
}
