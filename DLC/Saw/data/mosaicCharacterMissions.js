export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-saw", universe: "Saw", lead: "field", recall: [2, 3],
    heroId: "adam_stanheight", name: "Adam Stanheight",
    itemId: "bear_trap", item: { name: t("Clé de Piège à Ours", "Reverse Bear Trap Key") },
    source: "DLC/Saw/data/loreAccuratePacks.js#adam_stanheight",
    sourceRefs: ["DLC/Saw/data/loreAccuratePacks.js#adam_stanheight", "DLC/Saw/data/heroes.js#bear_trap", "src/game/mosaicPlaceProfiles.js#Saw"],
    contentFile: "DLC/Saw/data/mosaicCharacterMissions.js",
    title: t("Dernière seconde", "Last second"),
    premise: t("Le temps s’écoule au sol.", "Time drains away."),
    request: t("Vérifie la piste « Voyant rouge » et reviens me raconter ce que tu as vu.", "Check the “Red indicator” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Minuterie du sous-sol ». Il faudra comparer ton constat avec la vitrine.", "Start at Basement timer. Check your findings against the exhibit."),
    clue: t("La clé ruisselle.", "The key drips."),
    site: field("recover", point(765, 325, "Voyant rouge", "Red indicator"),
      t("Récupérer « Voyant rouge » au repère « Minuterie du sous-sol ».", "Collect the red indicator at Basement timer."),
      t("« Voyant rouge » · Objet en main. Transporte-le jusqu’au dernier repère.", "Red indicator · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Dernière seconde » ?", "Which lead should you follow for “Last second”?"),
    paths: [
      route("floor", t("Éclairer la trappe", "Light the hatch"),
        t("Itinéraire retenu. Rejoins « Conduites basses », puis « Seau du débarras » et termine au repère « Trappe du caniveau ».", "Route chosen. Go to Lower pipes, then Storage bucket and finish at Drain hatch."),
        t("Adam distingue une sortie.", "Adam spots an exit."),
        point(490, 580, "Conduites basses", "Lower pipes"),
        point(550, 1000, "Seau du débarras", "Storage bucket"),
        point(1150, 1030, "Trappe du caniveau", "Drain hatch")),
      route("drain", t("Suivre le filet", "Follow the trickle"),
        t("Itinéraire retenu. Rejoins « Double douche », puis « Réservoir sous pression » et termine au repère « Avaloir de la rigole ».", "Route chosen. Go to Twin shower, then Pressure tank and finish at Gutter drain."),
        t("Une lueur persiste.", "One glow remains."),
        point(505, 285, "Double douche", "Twin shower"),
        point(1300, 380, "Réservoir sous pression", "Pressure tank"),
        point(1420, 790, "Avaloir de la rigole", "Gutter drain"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Voyant rouge » doit arriver à destination.", "The red indicator must reach its destination.")]
  });
}
