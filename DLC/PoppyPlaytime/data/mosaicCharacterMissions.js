export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-poppy-playtime", universe: "Poppy Playtime", lead: "field", recall: [2, 3],
    heroId: "poppy_player", name: "The Player",
    itemId: "grabpack_20", item: { name: t("GrabPack 2.0", "GrabPack 2.0") },
    source: "DLC/PoppyPlaytime/data/canonRosterWavePartA.js#poppy_player",
    sourceRefs: ["DLC/PoppyPlaytime/data/canonRosterWavePartA.js#poppy_player", "DLC/PoppyPlaytime/data/canonRosterWavePartA.js#grabpack_20", "src/game/mosaicPlaceProfiles.js#Poppy Playtime"],
    contentFile: "DLC/PoppyPlaytime/data/mosaicCharacterMissions.js",
    title: t("Jouet refusé", "Rejected toy"),
    premise: t("La chaîne refuse un jouet.", "The line rejects a toy."),
    request: t("Vérifie la piste « Roue dentée » et reviens me raconter ce que tu as vu.", "Check the “Gear wheel” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Volant de commande ». Il faudra comparer ton constat avec la vitrine.", "Start at Control wheel. Check your findings against the exhibit."),
    clue: t("Une main bleue tremble.", "A blue hand shakes."),
    site: field("recover", point(490, 550, "Roue dentée", "Gear wheel"),
      t("Récupérer « Roue dentée » au repère « Volant de commande ».", "Collect the gear wheel at Control wheel."),
      t("« Roue dentée » · Objet en main. Transporte-le jusqu’au dernier repère.", "Gear wheel · Carry this item to the last landmark."), "rotor"),
    question: t("Quelle piste suivre pour « Jouet refusé » ?", "Which lead should you follow for “Rejected toy”?"),
    paths: [
      route("line", t("Relancer la chaîne", "Restart the line"),
        t("Itinéraire retenu. Rejoins « Réservoir de billes », puis « Paire de plots » et termine au repère « Ligne Make-a-Friend ».", "Route chosen. Go to Marble tank, then Twin cones and finish at Make-a-Friend assembly line."),
        t("La peluche sourit.", "The plush smiles."),
        point(765, 325, "Réservoir de billes", "Marble tank"),
        point(550, 1000, "Paire de plots", "Twin cones"),
        point(820, 550, "Ligne Make-a-Friend", "Make-a-Friend assembly line")),
      route("depot", t("Classer le jouet", "Catalogue the toy"),
        t("Itinéraire retenu. Rejoins « Blocs empilés », puis « Cuve de rebut » et termine au repère « Dépôt des jouets ».", "Route chosen. Go to Stacked blocks, then Waste vat and finish at Toy depot."),
        t("Un carton s’agite.", "A box shakes."),
        point(1480, 550, "Blocs empilés", "Stacked blocks"),
        point(1480, 790, "Cuve de rebut", "Waste vat"),
        point(1150, 1030, "Dépôt des jouets", "Toy depot"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Roue dentée » doit arriver à destination.", "The gear wheel must reach its destination.")]
  });
}
