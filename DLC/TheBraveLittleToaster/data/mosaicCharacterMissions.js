export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-brave-little-toaster", universe: "The Brave Little Toaster", lead: "field", recall: [2, 3],
    heroId: "toaster_brave", name: "Toaster",
    itemId: "toaster_chrome_slot", item: { name: t("Fente chromée", "Chrome Toast Slot") },
    source: "DLC/TheBraveLittleToaster/data/expandedUniverses.js#toaster_brave",
    sourceRefs: ["DLC/TheBraveLittleToaster/data/expandedUniverses.js#toaster_brave", "DLC/TheBraveLittleToaster/data/expandedUniverses.js#toaster_chrome_slot", "src/game/mosaicPlaceProfiles.js#The Brave Little Toaster"],
    contentFile: "DLC/TheBraveLittleToaster/data/mosaicCharacterMissions.js",
    title: t("Aimant contrarié", "Stubborn magnet"),
    premise: t("La grue attire nos amis.", "The crane pulls friends."),
    request: t("Vérifie la piste « Attache isolante » et reviens me raconter ce que tu as vu.", "Check the “Insulated clip” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Grue magnétique ». Il faudra comparer ton constat avec la vitrine.", "Start at Magnetic crane. Check your findings against the exhibit."),
    clue: t("Le chrome tremble.", "Chrome quivers."),
    site: field("recover", point(490, 550, "Attache isolante", "Insulated clip"),
      t("Récupérer « Attache isolante » au repère « Grue magnétique ».", "Collect the insulated clip at Magnetic crane."),
      t("« Attache isolante » · Objet en main. Transporte-le jusqu’au dernier repère.", "Insulated clip · Carry this item to the last landmark."), "brace"),
    question: t("Quelle piste suivre pour « Aimant contrarié » ?", "Which lead should you follow for “Stubborn magnet”?"),
    paths: [
      route("axle", t("Relier les roues", "Link the wheels"),
        t("Itinéraire retenu. Rejoins « Réserve sud », puis « Presse à ferraille » et termine au repère « Train de roues ».", "Route chosen. Go to South stores, then Scrap press and finish at Wheel assembly."),
        t("Le groupe roule.", "Friends roll away."),
        point(1150, 1030, "Réserve sud", "South stores"),
        point(820, 550, "Presse à ferraille", "Scrap press"),
        point(550, 1000, "Train de roues", "Wheel assembly")),
      route("chute", t("Ouvrir la benne", "Open the skip"),
        t("Itinéraire retenu. Rejoins « Tas de tôles », puis « Poste de la casse » et termine au repère « Benne de sortie ».", "Route chosen. Go to Stack of crushed cars, then Junkyard booth and finish at Exit skip."),
        t("Les appareils s’échappent.", "Appliances escape."),
        point(1510, 305, "Tas de tôles", "Stack of crushed cars"),
        point(1120, 550, "Poste de la casse", "Junkyard booth"),
        point(1460, 790, "Benne de sortie", "Exit skip"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Attache isolante » doit arriver à destination.", "The insulated clip must reach its destination.")]
  });
}
