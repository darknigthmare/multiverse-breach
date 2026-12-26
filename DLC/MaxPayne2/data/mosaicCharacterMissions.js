export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-max-payne2", universe: "Max Payne 2", lead: "commission", recall: [3, 1],
    heroId: "max_payne_2_max_payne_bullet_time", name: "Max Payne",
    itemId: "max_payne_2_painkillers", item: { name: t("Antidouleurs", "Painkillers") },
    source: "DLC/MaxPayne2/data/canonRosterWavePartJ.js#Max Payne - Bullet Time",
    sourceRefs: ["DLC/MaxPayne2/data/canonRosterWavePartJ.js#Max Payne - Bullet Time", "DLC/MaxPayne2/data/canonRosterWavePartJ.js#Painkillers", "src/game/mosaicPlaceProfiles.js#Max Payne 2"],
    contentFile: "DLC/MaxPayne2/data/mosaicCharacterMissions.js",
    title: t("Cœur ralenti", "Slow heart"),
    premise: t("Le couloir ralentit.", "The corridor slows."),
    request: t("On hésite entre « Dossier mural » et « Lit du service ». Retrouve la bonne piste.", "We have two leads, Wall file and Ward bed. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Moniteur cardiaque ».", "Use the exhibit to pick a lead first. Then head for Heart monitor."),
    clue: t("Une dose manque.", "One dose missing."),
    site: field("scan", point(1100, 550, "Tracé cardiaque", "Heart trace"),
      t("Examiner « Tracé cardiaque » au repère « Moniteur cardiaque ».", "Inspect the heart trace at Heart monitor."),
      t("« Tracé cardiaque » · Le relevé confirme les deux pistes.", "Heart trace · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Cœur ralenti » ?", "Which lead should you follow for “Slow heart”?"),
    paths: [
      route("chart", t("Lire le dossier", "Read the file"),
        t("Itinéraire retenu. Rejoins « Poste de garde », puis « Attente de nuit » et termine au repère « Dossier mural ».", "Route chosen. Go to Nurses’ station, then Night waiting room and finish at Wall file."),
        t("Minuit revient.", "Midnight returns."),
        point(765, 325, "Poste de garde", "Nurses’ station"),
        point(550, 1000, "Attente de nuit", "Night waiting room"),
        point(520, 570, "Dossier mural", "Wall file")),
      route("bed", t("Vérifier le lit", "Check the bed"),
        t("Itinéraire retenu. Rejoins « Meuble de soins », puis « Collecteur » et termine au repère « Lit du service ».", "Route chosen. Go to Supply cabinet, then Steel waste bin and finish at Ward bed."),
        t("Le malade respire.", "The patient breathes."),
        point(1380, 660, "Meuble de soins", "Supply cabinet"),
        point(1480, 550, "Collecteur", "Steel waste bin"),
        point(1150, 1030, "Lit du service", "Ward bed"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Tracé cardiaque ».", "Go back and check “Heart trace”.")]
  });
}
