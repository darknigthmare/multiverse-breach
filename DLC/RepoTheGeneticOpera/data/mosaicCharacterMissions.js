export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "opera-letter", universe: "Repo! The Genetic Opera", lead: "field", recall: [2, 3],
    heroId: "shilo_repo", name: "Shilo Wallace",
    itemId: "repo_zydrate", item: { name: t("Fiole de Zydrate", "Zydrate vial") },
    source: "DLC/RepoTheGeneticOpera/data/expandedUniverses.js#shilo_repo",
    sourceRefs: ["DLC/RepoTheGeneticOpera/data/expandedUniverses.js#shilo_repo", "DLC/RepoTheGeneticOpera/data/expandedUniverses.js#repo_zydrate", "src/game/mosaicPlaceProfiles.js#Repo! The Genetic Opera"],
    contentFile: "DLC/RepoTheGeneticOpera/data/mosaicCharacterMissions.js",
    title: t("La loge interdite", "The forbidden box"),
    premise: t("Un billet sans nom donne accès à toutes les loges.", "One unsigned ticket admits its bearer to every box."),
    request: t("Porte l’invitation à la personne qui connaît ce motif.", "Take the invitation to whoever knows that pattern."),
    dialogue: t("Commence par le repère « Malle renforcée ». Il faudra comparer ton constat avec la vitrine.", "Start at Reinforced trunk. Check your findings against the exhibit."),
    clue: t("Trois losanges gravés entourent le goulot.", "Three engraved diamonds ring the neck."),
    site: field("recover", point(470, 1020, "Invitation sans nom", "Unsigned invitation"),
      t("Récupérer « Invitation sans nom » au repère « Malle renforcée ».", "Collect the unsigned invitation at Reinforced trunk."),
      t("Les trois losanges apparaissent aussi au dos du billet.", "The ticket bears the same three diamonds on the back."), "probe"),
    question: t("Quelle piste suivre pour « La loge interdite » ?", "Which lead should you follow for “The forbidden box”?"),
    paths: [
      route("boxes", t("Remettre le billet aux loges", "Deliver the ticket to the boxes"),
        t("Itinéraire retenu. Rejoins « Rangée de sièges », puis « Masque de scène » et termine au repère « Trois loges des héritiers ».", "Route chosen. Go to Row of seats, then Stage mask and finish at Heirs’ three boxes."),
        t("Une loge est restée vide pour ma mère.", "One box was kept empty for my mother."),
        point(1300, 380, "Rangée de sièges", "Row of seats"),
        point(1510, 305, "Masque de scène", "Stage mask"),
        point(765, 325, "Trois loges des héritiers", "Heirs’ three boxes")),
      route("organ", t("Laisser le billet au grand orgue", "Leave the ticket at the organ"),
        t("Itinéraire retenu. Rejoins « Bobines jumelles », puis « Cor de fosse » et termine au repère « Grand orgue de scène ».", "Route chosen. Go to Twin coils, then Orchestra horn and finish at Stage organ."),
        t("Une adresse était cachée entre deux touches.", "An address lay between two keys."),
        point(1280, 780, "Bobines jumelles", "Twin coils"),
        point(700, 790, "Cor de fosse", "Orchestra horn"),
        point(490, 550, "Grand orgue de scène", "Stage organ"))
    ],
    refused: [t("Déchirer l’invitation", "Tear up the invitation"),
      t("Sans ce papier, les loges resteront fermées.", "Without this paper the boxes will stay locked.")]
  });
}
