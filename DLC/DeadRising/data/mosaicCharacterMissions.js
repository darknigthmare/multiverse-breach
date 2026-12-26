export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-dead-rising", universe: "Dead Rising", lead: "exhibit", recall: [1, 2],
    heroId: "dead_rising_frank_west", name: "Frank West",
    itemId: "dead_rising_camera", item: { name: t("Appareil photo", "Camera") },
    source: "DLC/DeadRising/data/wardrobeOfficialR12.js#dead_rising_frank_west",
    sourceRefs: ["DLC/DeadRising/data/wardrobeOfficialR12.js#dead_rising_frank_west", "DLC/DeadRising/data/canonRosterWavePartH.js#Camera", "src/game/mosaicPlaceProfiles.js#Dead Rising"],
    contentFile: "DLC/DeadRising/data/mosaicCharacterMissions.js",
    title: t("Cliché urgent", "Urgent shot"),
    premise: t("La foule cache un survivant.", "Crowds hide a survivor."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Escalier mécanique de Willamette ».", "Help me understand what is happening near Willamette escalator."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Escalier mécanique de Willamette ».", "The display case holds a clue. Look for Willamette escalator as well."),
    clue: t("Une manche dépasse.", "A sleeve protrudes."),
    site: field("scan", point(765, 325, "Reflet mobile", "Moving reflection"),
      t("Examiner « Reflet mobile » au repère « Escalier mécanique de Willamette ».", "Inspect the moving reflection at Willamette escalator."),
      t("« Reflet mobile » · Le relevé confirme les deux pistes.", "Moving reflection · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Cliché urgent » ?", "Which lead should you follow for “Urgent shot”?"),
    paths: [
      route("map", t("Afficher la sortie", "Show the exit"),
        t("Itinéraire retenu. Rejoins « Vitrine de prêt-à-porter », puis « Jardinière du hall » et termine au repère « Plan de la sortie ».", "Route chosen. Go to Clothing display, then Lobby planter and finish at Exit map."),
        t("Il rejoint Frank.", "He joins Frank."),
        point(505, 285, "Vitrine de prêt-à-porter", "Clothing display"),
        point(980, 790, "Jardinière du hall", "Lobby planter"),
        point(550, 1000, "Plan de la sortie", "Exit map")),
      route("diner", t("Fouiller les tables", "Search the tables"),
        t("Itinéraire retenu. Rejoins « Disquaire du balcon », puis « Comptoir du bassin » et termine au repère « Restaurant du mail ».", "Route chosen. Go to Balcony record shop, then Food stand by the pool and finish at Mall diner."),
        t("Un cuisinier répond.", "A cook answers."),
        point(1480, 550, "Disquaire du balcon", "Balcony record shop"),
        point(1460, 790, "Comptoir du bassin", "Food stand by the pool"),
        point(1100, 550, "Restaurant du mail", "Mall diner"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Reflet mobile ».", "Go back and check “Moving reflection”.")]
  });
}
