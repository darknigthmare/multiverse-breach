// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "savanna-chime", universe: "Zootopia", lead: "exhibit", recall: [1, 2],
    heroId: "judy_hopps", name: "Judy Hopps",
    itemId: "zootopia_carrot_recorder",
    item: { name: t("Stylo-carotte enregistreur", "Carrot Recorder Pen"),
      inspection: t("Écouter le dernier enregistrement du stylo-carotte en vitrine.", "Play the last recording on the carrot pen in the display case.") },
    source: "DLC/Zootopia/data/canonRosterWavePartC.js#judy_hopps",
    sourceRefs: ["DLC/Zootopia/data/canonRosterWavePartC.js#judy_hopps",
      "DLC/Zootopia/data/canonRosterWavePartC.js#zootopia_carrot_recorder",
      "src/game/mosaicPlaceProfiles.js#Zootopia"],
    contentFile: "DLC/Zootopia/data/mosaicCharacterMissions.js",
    title: t("À hauteur de souris", "At mouse height"),
    premise: t("À Savanna Central, la dernière sonnerie arrive trop tard dans les files des petits voyageurs.", "At Savanna Central the final chime reaches the small passenger lanes too late."),
    request: t("À ma hauteur, tout paraît normal. Essaie d’écouter au ras du sol.", "Everything sounds fine at my height. Try listening at floor level."),
    dialogue: t("J’ai laissé mon stylo contre la plinthe pendant le départ de l’express. On entend surtout les roues.", "I left my pen against the baseboard as the express pulled out. All you can hear is wheels."),
    clue: t("Le carillon du quai résonne seulement après le bruit des portes.", "The platform chime only sounds after the doors shut."),
    site: field("repair", point(820, 550, "Haut-parleur de la rosace", "Mosaic speaker"),
      t("Replacer la grille du haut-parleur sous la rosace.", "Refit the speaker grille under the floor mosaic."),
      t("Derrière la grille, deux conduits portent les couleurs des lignes.", "Behind the grille two ducts match the colors of the train lines.")),
    question: t("Sur quelle ligne vérifier l’avance du carillon ?", "Which line should we use to check the advance warning?"),
    paths: [
      route("local", t("Suivre les points corail vers la rame locale.", "Follow the coral dots to the local train."),
        t("La sonnerie précède la fermeture des petites portes de cinq secondes.", "The chime sounds five seconds before the small doors close."),
        t("Toute la classe de musaraignes est montée dans le même wagon. Même le dernier du rang.", "The whole class of shrews got into one carriage. Even the last one in line."),
        point(765, 325, "Rosace nord", "North mosaic"),
        point(505, 285, "Plan de la gare", "Station map"),
        point(490, 580, "Rame locale", "Local train")),
      route("express", t("Tester l’annonce de correspondance sur le quai express.", "Test the transfer announcement on the express platform."),
        t("Les voyageurs entendent leur correspondance avant le départ de la rame.", "Passengers hear their connection announced before the train leaves."),
        t("La famille de hamsters a pu garder sa poussette dépliée jusqu’au bout du quai.", "The hamster family kept their stroller open all the way down the platform."),
        point(1240, 825, "Banc de la rotonde", "Rotunda bench"),
        point(1480, 550, "Guichet", "Ticket booth"),
        point(1170, 580, "Rame express", "Express train"))
    ],
    refused: [t("Augmenter le volume pour toutes les files.", "Turn up the volume for every lane."),
      t("Une sonnerie en retard le reste à plein volume.", "A late chime is still late at full volume.")]
  });
}
