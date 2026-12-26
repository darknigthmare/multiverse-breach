export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "backward-minute", universe: "Rocky Horror Picture Show", lead: "commission", recall: [3, 1],
    heroId: "frank_n_furter", name: "Frank-N-Furter",
    itemId: "rocky_horror_sigil", item: { name: t("Transducteur sonique", "Sonic transducer") },
    source: "DLC/RockyHorrorPictureShow/data/expandedUniverses.js#frank_n_furter",
    sourceRefs: ["DLC/RockyHorrorPictureShow/data/expandedUniverses.js#frank_n_furter", "src/game/heroes.js#rocky_horror_sigil", "src/game/mosaicPlaceProfiles.js#Rocky Horror Picture Show"],
    contentFile: "DLC/RockyHorrorPictureShow/data/mosaicCharacterMissions.js",
    title: t("La minute à rebours", "The backward minute"),
    premise: t("Toute la salle applaudit une minute avant le rideau.", "The audience applauds a minute before curtain time."),
    request: t("Remonte la pendule et vérifie quelle horloge suit le spectacle.", "Wind the landing clock and find which timer follows the show."),
    dialogue: t("La pièce en vitrine t’aidera à choisir ta piste. Passe ensuite par « Pendule de palier ».", "Use the exhibit to pick a lead first. Then head for Landing clock."),
    clue: t("Les aiguilles du transducteur se croisent à la minute zéro.", "The transducer needles cross at minute zero."),
    site: field("repair", point(1300, 380, "Pendule de palier", "Landing clock"),
      t("Réparer « Pendule de palier » au repère « Pendule de palier ».", "Repair the landing clock at Landing clock."),
      t("Le balancier bat de nouveau vers la droite.", "The pendulum swings to the right again.")),
    question: t("Quelle piste suivre pour « La minute à rebours » ?", "Which lead should you follow for “The backward minute”?"),
    paths: [
      route("gram", t("Écouter le gramophone", "Listen to the gramophone"),
        t("Itinéraire retenu. Rejoins « Rangée de sièges », puis « Fauteuil à oreilles » et termine au repère « Gramophone à pavillon ».", "Route chosen. Go to Row of seats, then Wing chair and finish at Horn gramophone."),
        t("Le dernier sillon annonçait le salut final.", "The last groove was announcing the final bow."),
        point(760, 780, "Rangée de sièges", "Row of seats"),
        point(1510, 305, "Fauteuil à oreilles", "Wing chair"),
        point(470, 1020, "Gramophone à pavillon", "Horn gramophone")),
      route("screen", t("Synchroniser le moniteur", "Sync the stage monitor"),
        t("Itinéraire retenu. Rejoins « Bobines jumelles », puis « Rideau du domaine » et termine au repère « Moniteur de scène ».", "Route chosen. Go to Twin coils, then Manor curtain and finish at Stage monitor."),
        t("Les applaudissements reviennent juste au bon moment.", "The applause is right on cue again."),
        point(510, 550, "Bobines jumelles", "Twin coils"),
        point(820, 550, "Rideau du domaine", "Manor curtain"),
        point(1280, 780, "Moniteur de scène", "Stage monitor"))
    ],
    refused: [t("Avancer encore la pendule", "Advance the clock again"),
      t("Une minute de plus et les saluts précéderont le spectacle.", "Another minute and the bows will come before the show.")]
  });
}
