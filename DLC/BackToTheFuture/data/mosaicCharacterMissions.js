export function createCityInquiry({ t, point, field, route, contract }) {
  return contract({
    key: "trail-back-to-the-future", universe: "Back to the Future", lead: "field", recall: [2, 3],
    heroId: "marty_mcfly", name: "Marty McFly",
    itemId: "back_to_the_future_flux_capacitor", item: { name: t("Convecteur temporel", "Flux Capacitor") },
    source: "DLC/BackToTheFuture/data/canonRosterWavePartE.js#marty_mcfly",
    sourceRefs: ["DLC/BackToTheFuture/data/canonRosterWavePartE.js#marty_mcfly", "DLC/BackToTheFuture/data/canonRosterWavePartE.js#Convecteur temporel", "src/game/mosaicPlaceProfiles.js#Back to the Future"],
    contentFile: "DLC/BackToTheFuture/data/mosaicCharacterMissions.js",
    title: t("Retour avant hier", "Back before yesterday"),
    premise: t("Le parc retarde de trente ans.", "The park runs thirty years slow."),
    request: t("Vérifie la piste « Horloge de rue » et reviens me raconter ce que tu as vu.", "Check the “Street clock” lead and tell me what you saw."),
    dialogue: t("Commence par le repère « Lampadaire du parc ». Il faudra comparer ton constat avec la vitrine.", "Start at Park streetlight. Check your findings against the exhibit."),
    clue: t("1955 clignote.", "1955 flashes."),
    site: field("repair", point(1080, 1040, "Horloge de rue", "Street clock"),
      t("Réparer « Horloge de rue » au repère « Lampadaire du parc ».", "Repair the street clock at Park streetlight."),
      t("« Horloge de rue » · Le mécanisme repart.", "Street clock · The mechanism starts again.")),
    question: t("Quelle piste suivre pour « Retour avant hier » ?", "Which lead should you follow for “Back before yesterday”?"),
    paths: [
      route("car", t("Synchroniser la berline", "Sync the car"),
        t("Itinéraire retenu. Rejoins « Fleuriste », puis « Disquaire » et termine au repère « Berline de 1955 ».", "Route chosen. Go to Florist, then Record shop and finish at 1955 sedan."),
        t("Le moteur retrouve 1985.", "The engine finds 1985."),
        point(1510, 305, "Fleuriste", "Florist"),
        point(1300, 380, "Disquaire", "Record shop"),
        point(1480, 550, "Berline de 1955", "1955 sedan")),
      route("clock", t("Régler la ville", "Reset the town"),
        t("Itinéraire retenu. Rejoins « Fourgonnette du parking », puis « Bar à milkshakes » et termine au repère « Hôtel de ville ».", "Route chosen. Go to Parking lot van, then Milkshake bar and finish at City hall clock tower."),
        t("Midi sonne partout.", "Noon rings everywhere."),
        point(550, 1000, "Fourgonnette du parking", "Parking lot van"),
        point(490, 550, "Bar à milkshakes", "Milkshake bar"),
        point(765, 325, "Hôtel de ville", "City hall clock tower"))
    ],
    refused: [t("Forcer le mécanisme", "Force the mechanism"),
      t("Le mécanisme de « Lampadaire du parc » reste fragile.", "The mechanism at Park streetlight is still fragile.")]
  });
}
