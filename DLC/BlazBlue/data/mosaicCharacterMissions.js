export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-blaz-blue", universe: "BlazBlue", lead: "commission", recall: [3, 1],
    heroId: "ragna", name: "Ragna the Bloodedge",
    itemId: "idea_engine", item: { name: t("Cœur d'Idea Engine", "Idea Engine Core") },
    source: "DLC/BlazBlue/data/heroes.js#ragna",
    sourceRefs: ["DLC/BlazBlue/data/heroes.js#ragna", "DLC/BlazBlue/data/heroes.js#idea_engine", "src/game/mosaicPlaceProfiles.js#BlazBlue"],
    contentFile: "DLC/BlazBlue/data/mosaicCharacterMissions.js",
    title: t("Lune de rechange", "Spare moon"),
    premise: t("Minuit revient à l’aube.", "Midnight returns at dawn."),
    request: t("On hésite entre « Bassin des lunes » et « Chapelle du couchant ». Retrouve la bonne piste.", "We have two leads, Moon pool and Sunset chapel. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Coupe d’eau bleue ».", "Use the exhibit to pick a lead first. Then head for Blue water bowl."),
    clue: t("Le cœur bat deux fois.", "The heart beats twice."),
    site: field("scan", point(1100, 680, "Reflet bleu", "Blue reflection"),
      t("Examiner « Reflet bleu » au repère « Coupe d’eau bleue ».", "Inspect the blue reflection at Blue water bowl."),
      t("« Reflet bleu » · Le relevé confirme les deux pistes.", "Blue reflection · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Lune de rechange » ?", "Which lead should you follow for “Spare moon”?"),
    paths: [
      route("pool", t("Compter les lunes", "Count moons"),
        t("Itinéraire retenu. Rejoins « Pavillon de minuit », puis « If de droite » et termine au repère « Bassin des lunes ».", "Route chosen. Go to Midnight pavilion, then Right yew and finish at Moon pool."),
        t("Une lune reste immergée.", "One moon remains submerged."),
        point(820, 550, "Pavillon de minuit", "Midnight pavilion"),
        point(410, 545, "If de droite", "Right yew"),
        point(1150, 1030, "Bassin des lunes", "Moon pool")),
      route("chapel", t("Fermer la chapelle", "Seal the chapel"),
        t("Itinéraire retenu. Rejoins « Massif aux roses », puis « Clocheton du levant » et termine au repère « Chapelle du couchant ».", "Route chosen. Go to Rose bed, then Eastern bell tower and finish at Sunset chapel."),
        t("L’aube reprend sa course.", "Dawn resumes its course."),
        point(1300, 380, "Massif aux roses", "Rose bed"),
        point(1510, 305, "Clocheton du levant", "Eastern bell tower"),
        point(505, 285, "Chapelle du couchant", "Sunset chapel"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Reflet bleu ».", "Go back and check “Blue reflection”.")]
  });
}
