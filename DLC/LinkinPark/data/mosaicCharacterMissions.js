export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-linkin-park", universe: "Linkin Park", lead: "field", recall: [2, 3],
    heroId: "chester_lp", name: "Chester Echo",
    itemId: "linkin_park_sigil", item: { name: t("Plaque du soldat Hybrid", "Hybrid Soldier Tag") },
    source: "DLC/LinkinPark/data/expandedUniverses.js#chester_lp",
    sourceRefs: ["DLC/LinkinPark/data/expandedUniverses.js#chester_lp", "DLC/LinkinPark/data/loreItemOverrides.js#Plaque du soldat Hybrid", "src/game/mosaicPlaceProfiles.js#Linkin Park"],
    contentFile: "DLC/LinkinPark/data/mosaicCharacterMissions.js",
    title: t("Nom de pierre", "Stone name"),
    premise: t("La gorge avale un nom.", "The canyon swallows a name."),
    request: t("Vérifie la piste « Drapeau hybride » et reviens me raconter ce que tu as vu.", "Check the “Hybrid flag” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Tablette des lits secs ». Il faudra comparer ton constat avec la vitrine.", "Start at Dry riverbed tablet. Check your findings against the exhibit."),
    clue: t("La plaque vibre.", "The tag vibrates."),
    site: field("beacon", point(1120, 550, "Drapeau hybride", "Hybrid flag"),
      t("Poser « Drapeau hybride » au repère « Tablette des lits secs ».", "Place the hybrid flag at Dry riverbed tablet."),
      t("« Drapeau hybride » · Le signal est visible depuis les deux chemins.", "Hybrid flag · The signal is visible from both paths.")),
    question: t("Quelle piste suivre pour « Nom de pierre » ?", "Which lead should you follow for “Stone name”?"),
    paths: [
      route("monument", t("Graver le monument", "Engrave the monument"),
        t("Itinéraire retenu. Rejoins « Schistes érodés », puis « Souche du lit sec » et termine au repère « Monument de pierre ».", "Route chosen. Go to Weathered shale, then Stump in the dry riverbed and finish at Stone monument."),
        t("Les lettres demeurent.", "Letters endure."),
        point(510, 550, "Schistes érodés", "Weathered shale"),
        point(1150, 1030, "Souche du lit sec", "Stump in the dry riverbed"),
        point(820, 550, "Monument de pierre", "Stone monument")),
      route("arch", t("Appeler sous l’arche", "Call beneath the arch"),
        t("Itinéraire retenu. Rejoins « Faille de grès », puis « Corniche de schiste » et termine au repère « Arche de la gorge ».", "Route chosen. Go to Sandstone fissure, then Shale ledge and finish at Gorge arch."),
        t("L’écho répond.", "Echo answers."),
        point(550, 1000, "Faille de grès", "Sandstone fissure"),
        point(1480, 790, "Corniche de schiste", "Shale ledge"),
        point(1480, 550, "Arche de la gorge", "Gorge arch"))
    ],
    refused: [t("Masquer le signal", "Hide the signal"),
      t("Les témoins doivent voir le signal de « Tablette des lits secs ».", "Witnesses need to see the signal from Dry riverbed tablet.")]
  });
}
