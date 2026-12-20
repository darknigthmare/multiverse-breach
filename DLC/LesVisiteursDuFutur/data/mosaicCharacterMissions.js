// Local inquiry in the City reconstruction. The exhibit stays in its case.
export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "paris-last-train", universe: "Les Visiteurs du Futur", lead: "exhibit", recall: [2, 1],
    heroId: "raph_visiteur", name: "Raph",
    itemId: "vdf_beacon",
    item: { name: t("Balise temporelle", "Temporal Beacon"),
      inspection: t("Comparer les deux dates projetées par la balise temporelle en vitrine.", "Compare the two dates projected by the temporal beacon in the display.") },
    source: "DLC/LesVisiteursDuFutur/data/expandedUniverses.js#raph_visiteur",
    sourceRefs: ["DLC/LesVisiteursDuFutur/data/expandedUniverses.js#raph_visiteur",
      "DLC/LesVisiteursDuFutur/data/expandedUniverses.js#vdf_beacon",
      "src/game/mosaicPlaceProfiles.js#Les Visiteurs du Futur"],
    contentFile: "DLC/LesVisiteursDuFutur/data/mosaicCharacterMissions.js",
    title: t("Le dernier métro d’hier", "Yesterday’s last train"),
    premise: t("Sur le boulevard de 2555, une rame fantôme prend des voyageurs à un arrêt condamné depuis des siècles.", "On a boulevard in 2555 a phantom train is picking up passengers at a station sealed centuries ago."),
    request: t("Mon ticket est encore valable hier. C’est normal, ça ?", "My ticket is still valid yesterday. Is that normal?"),
    dialogue: t("J’ai composté le billet une fois. Le deuxième trou vient d’apparaître tout seul.", "I punched my ticket once. A second hole just appeared on its own."),
    clue: t("Les deux dates s’écartent d’un jour à chaque ouverture de la porte du futur.", "The dates drift another day apart whenever the future gate opens."),
    site: field("recover", point(820, 550, "Poinçon de contrôle", "Ticket punch"),
      t("Détacher le poinçon de la porte temporelle.", "Detach the ticket punch from the time gate."),
      t("L’aiguille oscille entre la dernière rame du passé et le premier départ de la Brigade.", "The needle swings between the last train of the past and the Brigade’s first departure."), "probe"),
    question: t("Quel horaire inscrire sur le quai ?", "Which timetable belongs on the platform?"),
    paths: [
      route("metro", t("Rétablir l’heure de fermeture de la station.", "Restore the station’s closing time."),
        t("Le poinçon marque la fermeture sur le dernier billet et le quai fantôme se vide.", "The punch stamps the closing time on the last ticket and the phantom platform empties."),
        t("J’ai raté le dernier métro. Ça ne m’avait jamais fait autant plaisir.", "I missed the last train. I’ve never been so happy about that."),
        point(560, 580, "Vestige métallique", "Metal ruin"),
        point(505, 285, "Ancien boulevard", "Old boulevard"),
        point(410, 545, "Bouche de métro", "Subway entrance")),
      route("brigade", t("Synchroniser le quai avec la Brigade.", "Sync the platform with the Brigade."),
        t("L’horloge ramène les voyageurs au même arrêt, tous à la même date.", "The clock brings the passengers back to the same stop, all on the same date."),
        t("Le contrôleur veut me faire payer cinq siècles de retard. Tu peux témoigner ?", "The inspector wants to charge me for being five centuries late. Will you back me up?"),
        point(1170, 580, "Façade éventrée", "Broken facade"),
        point(1380, 570, "Abri de la Brigade", "Brigade shelter"),
        point(1480, 790, "Horloge de contrôle", "Master clock"))
    ],
    refused: [t("Composter encore une fois le billet de Raph.", "Punch Raph’s ticket one more time."),
      t("Un troisième trou s’esquisse déjà sur le papier.", "A third hole is already taking shape on the paper.")]
  });
}
