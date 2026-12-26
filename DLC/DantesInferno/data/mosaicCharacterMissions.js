export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-dantes-inferno", universe: "Dante's Inferno", lead: "commission", recall: [3, 1],
    heroId: "dantes_inferno_dante", name: "Dante",
    itemId: "dantes_inferno_deaths_scythe", item: { name: t("Faux de Death", "Death’s Scythe") },
    source: "DLC/DantesInferno/data/canonRosterWavePartD.js#Dante",
    sourceRefs: ["DLC/DantesInferno/data/canonRosterWavePartD.js#Dante", "DLC/DantesInferno/data/canonRosterWavePartD.js#Faux de Death", "src/game/mosaicPlaceProfiles.js#Dante's Inferno"],
    contentFile: "DLC/DantesInferno/data/mosaicCharacterMissions.js",
    title: t("Passage dû", "Fare due"),
    premise: t("Un mort manque à l’appel.", "One soul is missing."),
    request: t("On hésite entre « Barque de l’Achéron » et « Brasier des degrés ». Retrouve la bonne piste.", "We have two leads, Acheron boat and Stair pyre. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Vasque de l’embarcadère ».", "Use the exhibit to pick a lead first. Then head for Landing basin."),
    clue: t("La faux désigne l’eau.", "The scythe points downriver."),
    site: field("recover", point(765, 325, "Flamme votive", "Votive flame"),
      t("Récupérer « Flamme votive » au repère « Vasque de l’embarcadère ».", "Collect the votive flame at Landing basin."),
      t("« Flamme votive » · Objet en main. Transporte-le jusqu’au dernier repère.", "Votive flame · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Passage dû » ?", "Which lead should you follow for “Fare due”?"),
    paths: [
      route("ferry", t("Éclairer la barque", "Light the boat"),
        t("Itinéraire retenu. Rejoins « Défenses de l’est », puis « Crête du gouffre » et termine au repère « Barque de l’Achéron ».", "Route chosen. Go to Eastern defences, then Chasm ridge and finish at Acheron boat."),
        t("Le rameur s’arrête.", "The rower stops."),
        point(1480, 550, "Défenses de l’est", "Eastern defences"),
        point(1300, 380, "Crête du gouffre", "Chasm ridge"),
        point(490, 550, "Barque de l’Achéron", "Acheron boat")),
      route("embers", t("Raviver le brasier", "Feed the fire"),
        t("Itinéraire retenu. Rejoins « Évents de la lave », puis « Seuil de la descente » et termine au repère « Brasier des degrés ».", "Route chosen. Go to Lava vents, then Gateway to the descent and finish at Stair pyre."),
        t("Une âme répond.", "A soul answers."),
        point(550, 1000, "Évents de la lave", "Lava vents"),
        point(990, 335, "Seuil de la descente", "Gateway to the descent"),
        point(1150, 1030, "Brasier des degrés", "Stair pyre"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Flamme votive » doit arriver à destination.", "The votive flame must reach its destination.")]
  });
}
