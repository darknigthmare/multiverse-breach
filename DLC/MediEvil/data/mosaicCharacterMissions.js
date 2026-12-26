export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-medi-evil", universe: "MediEvil", lead: "field", recall: [2, 3],
    heroId: "sir_daniel_fortesque", name: "Sir Daniel Fortesque",
    itemId: "medievil_dans_sword", item: { name: t("Épée large de Dan", "Dan’s Broadsword") },
    source: "DLC/MediEvil/data/canonRosterWavePartF.js#sir_daniel_fortesque",
    sourceRefs: ["DLC/MediEvil/data/canonRosterWavePartF.js#sir_daniel_fortesque", "DLC/MediEvil/data/canonRosterWavePartF.js#Épée large de Dan", "src/game/mosaicPlaceProfiles.js#MediEvil"],
    contentFile: "DLC/MediEvil/data/mosaicCharacterMissions.js",
    title: t("Réveil osseux", "Bony awakening"),
    premise: t("Dan oublie sa mâchoire.", "Dan forgets his jaw."),
    request: t("Vérifie la piste « Cierge vert » et reviens me raconter ce que tu as vu.", "Check the “Green candle” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Sarcophage entrouvert ». Il faudra comparer ton constat avec la vitrine.", "Start at Half-open sarcophagus. Check your findings against the exhibit."),
    clue: t("Une dent sur la lame.", "A tooth on steel."),
    site: field("recover", point(820, 550, "Cierge vert", "Green candle"),
      t("Récupérer « Cierge vert » au repère « Sarcophage entrouvert ».", "Collect the green candle at Half-open sarcophagus."),
      t("« Cierge vert » · Objet en main. Transporte-le jusqu’au dernier repère.", "Green candle · Carry this item to the last landmark."), "lamp"),
    question: t("Quelle piste suivre pour « Réveil osseux » ?", "Which lead should you follow for “Bony awakening”?"),
    paths: [
      route("crypt", t("Éclairer la crypte", "Light the crypt"),
        t("Itinéraire retenu. Rejoins « Chêne du caveau », puis « Deux stèles du creux » et termine au repère « Crypte penchée ».", "Route chosen. Go to Vault oak, then Hollow stones and finish at Leaning crypt."),
        t("Un sourire attend.", "A smile awaits."),
        point(505, 285, "Chêne du caveau", "Vault oak"),
        point(1150, 1030, "Deux stèles du creux", "Hollow stones"),
        point(1120, 550, "Crypte penchée", "Leaning crypt")),
      route("graves", t("Interroger les oubliés", "Ask the forgotten souls"),
        t("Itinéraire retenu. Rejoins « Enclos des caveaux », puis « Épine du portillon » et termine au repère « Carré des oubliés ».", "Route chosen. Go to Crypt yard, then Briar by the gate and finish at Forgotten plot."),
        t("Les tombes claquent.", "Graves chatter."),
        point(1460, 550, "Enclos des caveaux", "Crypt yard"),
        point(1480, 790, "Épine du portillon", "Briar by the gate"),
        point(550, 1000, "Carré des oubliés", "Forgotten plot"))
    ],
    refused: [t("Laisser l’objet ici", "Leave the item here"),
      t("« Cierge vert » doit arriver à destination.", "The green candle must reach its destination.")]
  });
}
