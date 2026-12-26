export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-puppet-master", universe: "Puppet Master", lead: "field", recall: [2, 3],
    heroId: "blade_puppet", name: "Blade",
    itemId: "puppet_master_toulon_formula", item: { name: t("Formule d’animation de Toulon", "Toulon Animation Formula") },
    source: "DLC/PuppetMaster/data/expandedUniverses.js#blade_puppet",
    sourceRefs: ["DLC/PuppetMaster/data/expandedUniverses.js#blade_puppet", "DLC/PuppetMaster/data/canonRosterWavePartC.js#Formule d’animation de Toulon", "src/game/mosaicPlaceProfiles.js#Puppet Master"],
    contentFile: "DLC/PuppetMaster/data/mosaicCharacterMissions.js",
    title: t("Fil sans main", "Handless thread"),
    premise: t("Les fils marchent seuls.", "Strings walk alone."),
    request: t("Vérifie la piste « Épingle animée » et reviens me raconter ce que tu as vu.", "Check the “Moving pin” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Vitrine des fils ». Il faudra comparer ton constat avec la vitrine.", "Start at String display. Check your findings against the exhibit."),
    clue: t("La formule frémit.", "The formula quivers."),
    site: field("recover", point(1480, 550, "Épingle animée", "Moving pin"),
      t("Récupérer « Épingle animée » au repère « Vitrine des fils ».", "Collect the moving pin at String display."),
      t("« Épingle animée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Moving pin · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Fil sans main » ?", "Which lead should you follow for “Handless thread”?"),
    paths: [
      route("stage", t("Ramener à l’atelier", "Return to the workshop"),
        t("Itinéraire retenu. Rejoins « Valise », puis « Horloge de vestibule » et termine au repère « Atelier de Toulon ».", "Route chosen. Go to Suitcase, then Entrance clock and finish at Toulon’s workshop."),
        t("Blade reprend vie.", "Blade awakens."),
        point(1150, 1030, "Valise", "Suitcase"),
        point(765, 325, "Horloge de vestibule", "Entrance clock"),
        point(820, 550, "Atelier de Toulon", "Toulon’s workshop")),
      route("paint", t("Peindre les yeux", "Paint the eyes"),
        t("Itinéraire retenu. Rejoins « Aile des chambres », puis « Hall de l’hôtel » et termine au repère « Table de peinture ».", "Route chosen. Go to Guest wing, then Hotel lobby and finish at Painting table."),
        t("Une paupière cligne.", "An eyelid blinks."),
        point(1300, 380, "Aile des chambres", "Guest wing"),
        point(410, 545, "Hall de l’hôtel", "Hotel lobby"),
        point(550, 1000, "Table de peinture", "Painting table"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Épingle animée » doit arriver à destination.", "The moving pin must reach its destination.")]
  });
}
