export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-magi-cjac-k", universe: "MagiC JacK", lead: "commission", recall: [3, 1],
    heroId: "magic_jack_ginolin", name: "MagiC JacK",
    itemId: "magicjack_judge_hammer", item: { name: t("Marteau de juge MagiC JacK", "MagiC JacK Judges Hammer") },
    source: "DLC/MagiCJacK/data/requestedUniverseWave.js#magic_jack_ginolin",
    sourceRefs: ["DLC/MagiCJacK/data/requestedUniverseWave.js#magic_jack_ginolin", "DLC/MagiCJacK/data/requestedUniverseWave.js#magicjack_judge_hammer", "src/game/mosaicPlaceProfiles.js#MagiC JacK"],
    contentFile: "DLC/MagiCJacK/data/mosaicCharacterMissions.js",
    title: t("Verdict mobile", "Moving verdict"),
    premise: t("Le témoin change de version.", "The witness recants."),
    request: t("On hésite entre « Banc des témoins » et « Registres de l’ouest ». Retrouve la bonne piste.", "We have two leads, Witness stand and West side ledgers. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Greffe des dossiers ».", "Use the exhibit to pick a lead first. Then head for Court records desk."),
    clue: t("Deux coups de marteau.", "Two gavel blows."),
    site: field("scan", point(1510, 305, "Jugement plié", "Folded ruling"),
      t("Examiner « Jugement plié » au repère « Greffe des dossiers ».", "Inspect the folded ruling at Court records desk."),
      t("« Jugement plié » · Le relevé confirme les deux pistes.", "Folded ruling · The reading confirms both leads.")),
    question: t("Quelle piste suivre pour « Verdict mobile » ?", "Which lead should you follow for “Moving verdict”?"),
    paths: [
      route("stand", t("Réentendre le témoin", "Rehear the witness"),
        t("Itinéraire retenu. Rejoins « Balustrade du fond », puis « Tribune latérale » et termine au repère « Banc des témoins ».", "Route chosen. Go to Rear railing, then Side gallery and finish at Witness stand."),
        t("La date change.", "Dates shift."),
        point(1460, 790, "Balustrade du fond", "Rear railing"),
        point(1120, 550, "Tribune latérale", "Side gallery"),
        point(820, 550, "Banc des témoins", "Witness stand")),
      route("files-west", t("Ouvrir les registres", "Check the registers"),
        t("Itinéraire retenu. Rejoins « Pile des audiences », puis « Banquette de l’allée » et termine au repère « Registres de l’ouest ».", "Route chosen. Go to Stack of case files, then Aisle bench and finish at West side ledgers."),
        t("Un jugement manquait.", "A ruling was missing."),
        point(1380, 660, "Pile des audiences", "Stack of case files"),
        point(1150, 1030, "Banquette de l’allée", "Aisle bench"),
        point(700, 790, "Registres de l’ouest", "West side ledgers"))
    ],
    refused: [t("Inventer une mesure", "Invent a reading"),
      t("Retourne vérifier la piste « Jugement plié ».", "Go back and check “Folded ruling”.")]
  });
}
