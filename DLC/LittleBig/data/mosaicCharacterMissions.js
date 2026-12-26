export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-little-big", universe: "Little Big", lead: "commission", recall: [3, 1],
    heroId: "ilya_prusikin_lb", name: "Ilya Ilich Prusikin",
    itemId: "littlebig_moustache", item: { name: t("Moustache de scène d’Ilich", "Ilich Stage Moustache") },
    source: "DLC/LittleBig/data/expandedUniverses.js#ilya_prusikin_lb",
    sourceRefs: ["DLC/LittleBig/data/expandedUniverses.js#ilya_prusikin_lb", "DLC/LittleBig/data/expandedUniverses.js#littlebig_moustache", "src/game/mosaicPlaceProfiles.js#Little Big"],
    contentFile: "DLC/LittleBig/data/mosaicCharacterMissions.js",
    title: t("Moustache gagnante", "Winning whiskers"),
    premise: t("La moustache gagne toujours.", "The moustache always wins."),
    request: t("On hésite entre « Pupitre du grand décompte » et « Horloge de jeu ». Retrouve la bonne piste.", "We have two leads, Final countdown podium and Game timer. Pick one to investigate."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Roue de loterie ».", "Use the exhibit to pick a lead first. Then head for Lottery wheel."),
    clue: t("Un poil magnétique.", "A magnetic hair."),
    site: field("secure", point(1510, 305, "Roue truquée", "Rigged wheel"),
      t("Sécuriser « Roue truquée » au repère « Roue de loterie ».", "Secure the rigged wheel at Lottery wheel."),
      t("« Roue truquée » · La voie est sûre. Les deux itinéraires sont praticables.", "Rigged wheel · The way is safe. Both routes are clear.")),
    question: t("Quelle piste suivre pour « Moustache gagnante » ?", "Which lead should you follow for “Winning whiskers”?"),
    paths: [
      route("buzzer", t("Recompter les points", "Recount the points"),
        t("Itinéraire retenu. Rejoins « Tabourets hauts », puis « Clavier des scores » et termine au repère « Pupitre du grand décompte ».", "Route chosen. Go to Tall stools, then Score keyboard and finish at Final countdown podium."),
        t("Match nul.", "A draw."),
        point(1280, 780, "Tabourets hauts", "Tall stools"),
        point(510, 550, "Clavier des scores", "Score keyboard"),
        point(765, 325, "Pupitre du grand décompte", "Final countdown podium")),
      route("timer", t("Chronométrer les poils", "Time the whiskers"),
        t("Itinéraire retenu. Rejoins « Pupitre fluorescent », puis « Pile d’enceintes » et termine au repère « Horloge de jeu ».", "Route chosen. Go to Fluorescent lectern, then Speaker stack and finish at Game timer."),
        t("Record facial.", "Facial record."),
        point(1300, 380, "Pupitre fluorescent", "Fluorescent lectern"),
        point(470, 1020, "Pile d’enceintes", "Speaker stack"),
        point(700, 790, "Horloge de jeu", "Game timer"))
    ],
    refused: [t("Ignorer le danger", "Ignore the danger"),
      t("Le passage par « Roue de loterie » doit rester sûr.", "The route past Lottery wheel must stay safe.")]
  });
}
