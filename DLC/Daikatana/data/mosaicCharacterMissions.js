export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-daikatana", universe: "Daikatana", lead: "field", recall: [2, 3],
    heroId: "daikatana_hiro_miyamoto", name: "Hiro Miyamoto",
    itemId: "daikatana_daikatana", item: { name: t("Daikatana", "Daikatana") },
    source: "DLC/Daikatana/data/canonRosterWavePartH.js#Hiro Miyamoto",
    sourceRefs: ["DLC/Daikatana/data/canonRosterWavePartH.js#Hiro Miyamoto", "DLC/Daikatana/data/canonRosterWavePartH.js#Daikatana", "src/game/mosaicPlaceProfiles.js#Daikatana"],
    contentFile: "DLC/Daikatana/data/mosaicCharacterMissions.js",
    title: t("Gel temporel", "Time frost"),
    premise: t("Hier dégèle.", "Yesterday thaws."),
    request: t("Vérifie la piste « Joint cryogénique » et reviens me raconter ce que tu as vu.", "Check the “Cryo seal” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Sas de décontamination ». Il faudra comparer ton constat avec la vitrine.", "Start at Decontamination airlock. Check your findings against the exhibit."),
    clue: t("Le givre vieillit.", "Frost ages."),
    site: field("secure", point(1460, 550, "Joint cryogénique", "Cryo seal"),
      t("Sécuriser « Joint cryogénique » au repère « Sas de décontamination ».", "Secure the cryo seal at Decontamination airlock."),
      t("« Joint cryogénique » · La voie est sûre. Les deux itinéraires sont praticables.", "Cryo seal · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Gel temporel » ?", "Which lead should you follow for “Time frost”?"),
    paths: [
      route("pod", t("Isoler le témoin", "Isolate the control"),
        t("Itinéraire retenu. Rejoins « Poste de contrôle », puis « Galerie cryogénique » et termine au repère « Échantillon isolé ».", "Route chosen. Go to Checkpoint, then Cryogenic gallery and finish at Isolated sample."),
        t("Demain reste intact.", "Tomorrow stays intact."),
        point(1480, 790, "Poste de contrôle", "Checkpoint"),
        point(820, 550, "Galerie cryogénique", "Cryogenic gallery"),
        point(550, 1000, "Échantillon isolé", "Isolated sample")),
      route("bottles", t("Dater la glace", "Date the ice"),
        t("Itinéraire retenu. Rejoins « Relais électrique », puis « Soupape du retour » et termine au repère « Baie de prélèvement ».", "Route chosen. Go to Power relay, then Return valve and finish at Sampling bay."),
        t("Hiro retrouve son époque.", "Hiro finds his era."),
        point(1110, 790, "Relais électrique", "Power relay"),
        point(410, 545, "Soupape du retour", "Return valve"),
        point(505, 285, "Baie de prélèvement", "Sampling bay"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Sas de décontamination » doit rester sûr.", "The route past Decontamination airlock must stay safe.")]
  });
}
