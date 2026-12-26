export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-gushing-over-magical-girls-safe-adult-reinterpretation", universe: "Gushing over Magical Girls — Safe Adult Reinterpretation", lead: "field", recall: [2, 3],
    heroId: "gushing_magical_girls_safe_magenta_adult", name: "Magia Magenta",
    itemId: "gushing_magical_girls_safe_transformation_star", item: { name: t("Étoile de transformation", "Transformation Star") },
    source: "DLC/GushingOverMagicalGirlsSafeAdultReinterpretation/data/canonRosterWavePartL.js#Magia Magenta — Adult 20+ Reinterpretation",
    sourceRefs: ["DLC/GushingOverMagicalGirlsSafeAdultReinterpretation/data/canonRosterWavePartL.js#Magia Magenta — Adult 20+ Reinterpretation", "DLC/GushingOverMagicalGirlsSafeAdultReinterpretation/data/canonRosterWavePartL.js#Transformation Star", "src/game/mosaicPlaceProfiles.js#Gushing over Magical Girls — Safe Adult Reinterpretation"],
    contentFile: "DLC/GushingOverMagicalGirlsSafeAdultReinterpretation/data/mosaicCharacterMissions.js",
    title: t("Étoile gymnique", "Gym star"),
    premise: t("L’étoile perd une branche.", "The star loses a point."),
    request: t("Vérifie la piste « Éclat prismatique » et reviens me raconter ce que tu as vu.", "Check the “Prism shard” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Miroir à ampoules ». Il faudra comparer ton constat avec la vitrine.", "Start at Bulb mirror. Check your findings against the exhibit."),
    clue: t("Un ruban scintille.", "A ribbon sparkles."),
    site: field("recover", point(700, 790, "Éclat prismatique", "Prism shard"),
      t("Récupérer « Éclat prismatique » au repère « Miroir à ampoules ».", "Collect the prism shard at Bulb mirror."),
      t("« Éclat prismatique » · Objet en main. Transporte-le jusqu’au dernier repère.", "Prism shard · Carry this item to the last landmark."), "reflector"),
    question: t("Quelle piste suivre pour « Étoile gymnique » ?", "Which lead should you follow for “Gym star”?"),
    paths: [
      route("ribbon", t("Tracer une boucle", "Trace a loop"),
        t("Itinéraire retenu. Rejoins « Cible d’exercice », puis « Escalier à sept marches » et termine au repère « Rubans de gymnastique ».", "Route chosen. Go to Training target, then Seven steps and finish at Gym ribbons."),
        t("Le motif se ferme.", "The pattern closes."),
        point(505, 285, "Cible d’exercice", "Training target"),
        point(1150, 1030, "Escalier à sept marches", "Seven steps"),
        point(820, 550, "Rubans de gymnastique", "Gym ribbons")),
      route("light", t("Croiser les spots", "Cross the beams"),
        t("Itinéraire retenu. Rejoins « Casiers ventilés », puis « Médaille d’or » et termine au repère « Rampe de trois spots ».", "Route chosen. Go to Vented lockers, then Gold medal and finish at Triple spotlight."),
        t("L’étoile se reforme.", "The star returns."),
        point(1480, 550, "Casiers ventilés", "Vented lockers"),
        point(1300, 380, "Médaille d’or", "Gold medal"),
        point(470, 1020, "Rampe de trois spots", "Triple spotlight"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Éclat prismatique » doit arriver à destination.", "The prism shard must reach its destination.")]
  });
}
