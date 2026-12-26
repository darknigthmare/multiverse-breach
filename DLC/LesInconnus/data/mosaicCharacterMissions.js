export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-les-inconnus", universe: "Les Inconnus", lead: "commission", recall: [3, 1],
    heroId: "inconnus_trio", name: "Pascal Legitimus",
    itemId: "les_inconnus_sigil", item: { name: t("Fiche de sketch", "Sketch Cue Card") },
    source: "DLC/LesInconnus/data/expandedUniverses.js#inconnus_trio",
    sourceRefs: ["DLC/LesInconnus/data/expandedUniverses.js#inconnus_trio", "DLC/LesInconnus/data/loreItemOverrides.js#Fiche de sketch", "src/game/mosaicPlaceProfiles.js#Les Inconnus"],
    contentFile: "DLC/LesInconnus/data/mosaicCharacterMissions.js",
    title: t("Mire surprise", "Test surprise"),
    premise: t("Le sketch passe sans image.", "The sketch lacks pictures."),
    request: t("On hésite entre « Bobines de pellicule » et « Téléviseur à mire ». Retrouve la bonne piste.", "We have two leads, Film reels and Test card TV. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Caméra à bobines ».", "Use the exhibit to pick a lead first. Then head for Twin-reel camera."),
    clue: t("Le texte rit seul.", "The script laughs alone."),
    site: field("recover", point(1300, 380, "Bobine comique", "Comedy reel"),
      t("Récupérer « Bobine comique » au repère « Caméra à bobines ».", "Collect the comedy reel at Twin-reel camera."),
      t("« Bobine comique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Comedy reel · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Mire surprise » ?", "Which lead should you follow for “Test surprise”?"),
    paths: [
      route("film", t("Revoir les rushes", "Review footage"),
        t("Itinéraire retenu. Rejoins « Rampe de trois spots », puis « Poste à poignée » et termine au repère « Bobines de pellicule ».", "Route chosen. Go to Triple spotlight, then Portable stereo and finish at Film reels."),
        t("La caméra filme le plafond.", "The camera films ceilings."),
        point(1510, 305, "Rampe de trois spots", "Triple spotlight"),
        point(700, 790, "Poste à poignée", "Portable stereo"),
        point(1150, 1030, "Bobines de pellicule", "Film reels")),
      route("tv", t("Remplacer la mire", "Replace the test card"),
        t("Itinéraire retenu. Rejoins « Bureau de service », puis « Canapé sur roulettes » et termine au repère « Téléviseur à mire ».", "Route chosen. Go to Service desk, then Wheeled sofa and finish at Test card TV."),
        t("Pascal salue enfin.", "Pascal finally waves."),
        point(470, 1020, "Bureau de service", "Service desk"),
        point(490, 550, "Canapé sur roulettes", "Wheeled sofa"),
        point(765, 325, "Téléviseur à mire", "Test card TV"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Bobine comique » doit arriver à destination.", "The comedy reel must reach its destination.")]
  });
}
