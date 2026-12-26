export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-ash-vs-evil-dead", universe: "Ash vs Evil Dead", lead: "field", recall: [2, 3],
    heroId: "ash_williams_aveds", name: "Ash Williams",
    itemId: "ash_vs_evil_dead_boomstick", item: { name: t("Boomstick d’Ash", "Ash’s boomstick") },
    source: "DLC/AshVsEvilDead/data/expandedUniverses.js#ash_williams_aveds",
    sourceRefs: ["DLC/AshVsEvilDead/data/expandedUniverses.js#ash_williams_aveds", "DLC/AshVsEvilDead/data/expandedUniverses.js#Boomstick d Ash", "src/game/mosaicPlaceProfiles.js#Ash vs Evil Dead"],
    contentFile: "DLC/AshVsEvilDead/data/mosaicCharacterMissions.js",
    title: t("Le plein de trop", "One tank too many"),
    premise: t("La pompe rigole quand je paie.", "The pump laughs when I pay."),
    request: t("Vérifie ce qu’elle avale.", "Check what it feeds on."),
    dialogue: t("Commence par le repère « Pompe du relais ». Il faudra comparer ton constat avec la vitrine.", "Start at Roadside pump. Check your findings against the exhibit."),
    clue: t("Un ticket dépasse de la crosse.", "A receipt sticks out of the stock."),
    site: field("repair", point(490, 550, "Compteur d’essence", "Fuel gauge"),
      t("Réparer « Compteur d’essence » au repère « Pompe du relais ».", "Repair the fuel gauge at Roadside pump."),
      t("La pompe facture des âmes.", "The pump charges by the soul.")),
    question: t("Quelle piste suivre pour « Le plein de trop » ?", "Which lead should you follow for “One tank too many”?"),
    paths: [
      route("trailer", t("Contester la note", "Dispute the bill"),
        t("Itinéraire retenu. Rejoins « Clôture du terrain », puis « Abri de fortune » et termine au repère « Caravane sur cales ».", "Route chosen. Go to Lot fence, then Makeshift shelter and finish at Trailer on blocks."),
        t("La caravane recrache la monnaie.", "The trailer spits out change."),
        point(1420, 790, "Clôture du terrain", "Lot fence"),
        point(700, 790, "Abri de fortune", "Makeshift shelter"),
        point(820, 550, "Caravane sur cales", "Trailer on blocks")),
      route("drum-south", t("Rendre les consignes", "Return the empties"),
        t("Itinéraire retenu. Rejoins « Baraque du gérant », puis « Berline du relais » et termine au repère « Fûts du dépôt ».", "Route chosen. Go to Manager’s shack, then Roadside sedan and finish at Depot drums."),
        t("Les fûts libèrent trois clients.", "The drums release three customers."),
        point(1510, 305, "Baraque du gérant", "Manager’s shack"),
        point(980, 790, "Berline du relais", "Roadside sedan"),
        point(1080, 1040, "Fûts du dépôt", "Depot drums"))
    ],
    refused: [t("Faire crédit", "Open a tab"),
      t("Elle réclamerait mon autre main.", "She’d want my other hand.")]
  });
}
