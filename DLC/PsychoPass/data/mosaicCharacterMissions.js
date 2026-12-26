export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-psycho-pass", universe: "Psycho-Pass", lead: "field", recall: [2, 3],
    heroId: "akane_tsunemori", name: "Akane Tsunemori",
    itemId: "dominator_psychopass", item: { name: t("Dominator", "Dominator") },
    source: "DLC/PsychoPass/data/expandedUniverses.js#Psycho-Pass",
    sourceRefs: ["DLC/PsychoPass/data/expandedUniverses.js#Psycho-Pass", "DLC/PsychoPass/data/requestedUniverseWave.js#dominator_psychopass", "src/game/mosaicPlaceProfiles.js#Psycho-Pass"],
    contentFile: "DLC/PsychoPass/data/mosaicCharacterMissions.js",
    title: t("Teinte témoin", "Control hue"),
    premise: t("Deux relevés accusent le même passant.", "Two scans flag the same passerby."),
    request: t("Vérifie les heures.", "Check the timestamps."),
    dialogue: t("Commence par le repère « Terminal individuel ». Il faudra comparer ton constat avec la vitrine.", "Start at Personal terminal. Check your findings against the exhibit."),
    clue: t("Le viseur hésite.", "The sight flickers."),
    site: field("scan", point(510, 760, "Relevé de stress", "Stress record"),
      t("Examiner « Relevé de stress » au repère « Terminal individuel ».", "Inspect the stress record at Personal terminal."),
      t("Un relevé précède sa naissance.", "One reading predates his birth.")),
    question: t("Quelle piste suivre pour « Teinte témoin » ?", "Which lead should you follow for “Control hue”?"),
    paths: [
      route("drones", t("Comparer les drones", "Compare drone logs"),
        t("Itinéraire retenu. Rejoins « Console de Sibyl », puis « Tour du bureau » et termine au repère « Drones de surveillance ».", "Route chosen. Go to Sibyl console, then Bureau tower and finish at Patrol drones."),
        t("Un drone rejoue une archive.", "One drone replays archived footage."),
        point(820, 550, "Console de Sibyl", "Sibyl console"),
        point(1510, 305, "Tour du bureau", "Bureau tower"),
        point(1080, 1040, "Drones de surveillance", "Patrol drones")),
      route("glass", t("Afficher la silhouette", "Display the outline"),
        t("Itinéraire retenu. Rejoins « Siège de supervision », puis « Boîtier de sûreté » et termine au repère « Vitrine holographique oblique ».", "Route chosen. Go to Supervisor seat, then Safety case and finish at Holographic display."),
        t("Le reflet faussait la mesure.", "A reflection skewed the reading."),
        point(700, 790, "Siège de supervision", "Supervisor seat"),
        point(1460, 790, "Boîtier de sûreté", "Safety case"),
        point(510, 550, "Vitrine holographique oblique", "Holographic display"))
    ],
    refused: [t("Prononcer la peine", "Pass sentence"),
      t("Le doute subsiste.", "Doubt remains.")]
  });
}
