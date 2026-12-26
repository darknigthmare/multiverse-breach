export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-the-wild-thornberrys", universe: "The Wild Thornberrys", lead: "field", recall: [2, 3],
    heroId: "wild_thornberrys_eliza", name: "Eliza Thornberry",
    itemId: "wild_thornberrys_field_notebook", item: { name: t("Carnet de terrain d’Eliza", "Eliza’s Field Notebook") },
    source: "DLC/TheWildThornberrys/data/canonRosterWavePartB.js#Eliza Thornberry",
    sourceRefs: ["DLC/TheWildThornberrys/data/canonRosterWavePartB.js#Eliza Thornberry", "DLC/TheWildThornberrys/data/canonRosterWavePartB.js#Carnet de terrain d’Eliza", "src/game/mosaicPlaceProfiles.js#The Wild Thornberrys"],
    contentFile: "DLC/TheWildThornberrys/data/mosaicCharacterMissions.js",
    title: t("Voix sauvages", "Wild voices"),
    premise: t("Les herbes chuchotent.", "Grass whispers."),
    request: t("Vérifie la piste « Capsule sonore » et reviens me raconter ce que tu as vu.", "Check the “Sound capsule” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Caméra de terrain ». Il faudra comparer ton constat avec la vitrine.", "Start at Field camera. Check your findings against the exhibit."),
    clue: t("Une empreinte dessinée.", "A sketched track."),
    site: field("recover", point(700, 790, "Capsule sonore", "Sound capsule"),
      t("Récupérer « Capsule sonore » au repère « Caméra de terrain ».", "Collect the sound capsule at Field camera."),
      t("« Capsule sonore » · Objet en main. Transporte-le jusqu’au dernier repère.", "Sound capsule · Carry this item to the last landmark."), "probe"),
    question: t("Quelle piste suivre pour « Voix sauvages » ?", "Which lead should you follow for “Wild voices”?"),
    paths: [
      route("hide", t("Observer en silence", "Watch quietly"),
        t("Itinéraire retenu. Rejoins « Tente de terrain », puis « Halte du CommVee » et termine au repère « Affût de la savane ».", "Route chosen. Go to Field tent, then CommVee stop and finish at Wildlife hide."),
        t("Eliza comprend l’appel.", "Eliza understands the call."),
        point(410, 545, "Tente de terrain", "Field tent"),
        point(820, 550, "Halte du CommVee", "CommVee stop"),
        point(1300, 380, "Affût de la savane", "Wildlife hide")),
      route("range", t("Reporter les traces", "Plot tracks"),
        t("Itinéraire retenu. Rejoins « Bocaux de prélèvement », puis « Rocher des herbes » et termine au repère « Carte de terrain ».", "Route chosen. Go to Sample jars, then Grass-covered rock and finish at Survey map."),
        t("Le troupeau passe.", "The herd passes."),
        point(1150, 1030, "Bocaux de prélèvement", "Sample jars"),
        point(1380, 660, "Rocher des herbes", "Grass-covered rock"),
        point(1460, 790, "Carte de terrain", "Survey map"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Capsule sonore » doit arriver à destination.", "The sound capsule must reach its destination.")]
  });
}
