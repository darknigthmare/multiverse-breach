export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-discipline-the-record-of-acrusade", universe: "Discipline: The Record of a Crusade", lead: "field", recall: [2, 3],
    heroId: "discipline_takurou_hayami", name: "Takurou Hayami",
    itemId: "discipline_archive_key", item: { name: t("Clé d’accès aux archives", "Archive Access Key") },
    source: "DLC/DisciplineTheRecordOfACrusade/data/disciplineSprites.js#discipline_takurou_hayami",
    sourceRefs: ["DLC/DisciplineTheRecordOfACrusade/data/disciplineSprites.js#discipline_takurou_hayami", "DLC/DisciplineTheRecordOfACrusade/data/canonRosterWavePartE.js#Clé d’accès aux archives", "src/game/mosaicPlaceProfiles.js#Discipline: The Record of a Crusade"],
    contentFile: "DLC/DisciplineTheRecordOfACrusade/data/mosaicCharacterMissions.js",
    title: t("Cachet absent", "Missing stamp"),
    premise: t("Une archive manque.", "An archive vanished."),
    request: t("Vérifie la piste « Encre sèche » et reviens me raconter ce que tu as vu.", "Check the “Dry ink” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Tampon à poignée ». Il faudra comparer ton constat avec la vitrine.", "Start at Hand stamp. Check your findings against the exhibit."),
    clue: t("La clé porte un numéro.", "A numbered key."),
    site: field("scan", point(1120, 550, "Encre sèche", "Dry ink"),
      t("Examiner « Encre sèche » au repère « Tampon à poignée ».", "Inspect the dry ink at Hand stamp."),
      t("« Encre sèche » · Le relevé confirme les deux pistes.", "Dry ink · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Cachet absent » ?", "Which lead should you follow for “Missing stamp”?"),
    paths: [
      route("files", t("Inspecter les tiroirs", "Check the drawers"),
        t("Itinéraire retenu. Rejoins « Rayons de manuels », puis « Guichet vitré » et termine au repère « Armoires à tiroirs ».", "Route chosen. Go to Handbook shelves, then Glazed counter and finish at Filing drawers."),
        t("Le dossier est inversé.", "The file is reversed."),
        point(1510, 305, "Rayons de manuels", "Handbook shelves"),
        point(820, 550, "Guichet vitré", "Glazed counter"),
        point(505, 285, "Armoires à tiroirs", "Filing drawers")),
      route("board", t("Lire les avis", "Read the notices"),
        t("Itinéraire retenu. Rejoins « Escalier à sept marches », puis « Fronton du manoir » et termine au repère « Panneau d’affichage ».", "Route chosen. Go to Seven steps, then Mansion pediment and finish at Notice board."),
        t("Un ancien prêt explique l’absence du dossier.", "An old loan explains the missing file."),
        point(700, 790, "Escalier à sept marches", "Seven steps"),
        point(1150, 1030, "Fronton du manoir", "Mansion pediment"),
        point(470, 1020, "Panneau d’affichage", "Notice board"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Encre sèche ».", "Go back and check “Dry ink”.")]
  });
}
