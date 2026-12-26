export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-buckshot-roulette", universe: "Buckshot Roulette", lead: "exhibit", recall: [1, 2],
    heroId: "buckshot_roulette_challenger_adult_20_closed_jacket", name: "Challenger",
    itemId: "buckshot_roulette_magnifier", item: { name: t("Loupe", "Magnifier") },
    source: "DLC/BuckshotRoulette/data/canonRosterWavePartH.js#Challenger — adult 20+, closed jacket",
    sourceRefs: ["DLC/BuckshotRoulette/data/canonRosterWavePartH.js#Challenger — adult 20+, closed jacket", "DLC/BuckshotRoulette/data/canonRosterWavePartH.js#Magnifier", "src/game/mosaicPlaceProfiles.js#Buckshot Roulette"],
    contentFile: "DLC/BuckshotRoulette/data/mosaicCharacterMissions.js",
    title: t("Mise silencieuse", "Silent wager"),
    premise: t("La table fait grimper le volume.", "The table raises the volume."),
    request: t("Aide-moi à comprendre ce qui se passe près de « Vumètre du club ».", "Help me understand what is happening near Club meter."),
    dialogue: t("La vitrine garde un indice. Cherche aussi le repère « Vumètre du club ».", "The display case holds a clue. Look for Club meter as well."),
    clue: t("La loupe révèle un fil.", "The glass reveals a wire."),
    site: field("scan", point(1120, 550, "Aiguille du club", "Club needle"),
      t("Examiner « Aiguille du club » au repère « Vumètre du club ».", "Inspect the club needle at Club meter."),
      t("« Aiguille du club » · Le relevé confirme les deux pistes.", "Club needle · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Mise silencieuse » ?", "Which lead should you follow for “Silent wager”?"),
    paths: [
      route("case", t("Ouvrir la mallette", "Open the case"),
        t("Itinéraire retenu. Rejoins « Portique de scène », puis « Accès aux loges » et termine au repère « Mallette rigide ».", "Route chosen. Go to Stage rig, then Dressing room entrance and finish at Hard case."),
        t("Un émetteur trahit le jeu.", "A transmitter gives the game away."),
        point(1420, 550, "Portique de scène", "Stage rig"),
        point(470, 1020, "Accès aux loges", "Dressing room entrance"),
        point(700, 790, "Mallette rigide", "Hard case")),
      route("table", t("Surveiller le tapis", "Watch the felt"),
        t("Itinéraire retenu. Rejoins « Régie de réserve », puis « Enceinte de scène » et termine au repère « Table du club ».", "Route chosen. Go to Backup mixing console, then Stage speaker and finish at Club table."),
        t("La mise actionne un capteur.", "The stake triggers a sensor."),
        point(1480, 790, "Régie de réserve", "Backup mixing console"),
        point(505, 285, "Enceinte de scène", "Stage speaker"),
        point(765, 325, "Table du club", "Club table"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Aiguille du club ».", "Go back and check “Club needle”.")]
  });
}
